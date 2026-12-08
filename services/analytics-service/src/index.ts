/**
 * analytics-service — builds a read model from the `booking-events` Kafka stream.
 * Runs in its own consumer group and replays from the beginning, so a fresh instance
 * (or a wiped database) rebuilds every statistic from the event log.
 */
import express, { NextFunction, Request, Response } from 'express';
import { Kafka, logLevel } from 'kafkajs';
import { Pool, PoolClient } from 'pg';

const PORT = Number(process.env.PORT ?? 4005);
const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const kafka = new Kafka({
  clientId: 'analytics-service',
  brokers: (process.env.KAFKA_BROKERS ?? 'kafka:9092').split(','),
  logLevel: logLevel.WARN,
});

interface BookingEvent {
  eventId: string;
  type: 'BookingCreated' | 'BookingStatusChanged';
  occurredAt: string;
  bookingId: number;
  craftsmanId: number;
  trade: string;
  city: string;
  status: string;
  previousStatus?: string;
  total: number;
}

async function migrate() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS processed_events (
      event_id   UUID PRIMARY KEY,
      type       TEXT NOT NULL,
      booking_id INTEGER NOT NULL,
      payload    JSONB NOT NULL,
      occurred_at TIMESTAMPTZ NOT NULL
    );
    CREATE TABLE IF NOT EXISTS counters (
      dimension TEXT NOT NULL,
      key       TEXT NOT NULL,
      value     NUMERIC NOT NULL DEFAULT 0,
      PRIMARY KEY (dimension, key)
    );`);
}

async function bump(db: PoolClient, dimension: string, key: string, by: number) {
  await db.query(
    `INSERT INTO counters (dimension, key, value) VALUES ($1, $2, $3)
     ON CONFLICT (dimension, key) DO UPDATE SET value = counters.value + EXCLUDED.value`,
    [dimension, key, by],
  );
}

/** Applies one event exactly once: the processed_events insert and counter updates share a transaction. */
async function apply(e: BookingEvent) {
  const db = await pool.connect();
  try {
    await db.query('BEGIN');
    const { rowCount } = await db.query(
      `INSERT INTO processed_events (event_id, type, booking_id, payload, occurred_at)
       VALUES ($1, $2, $3, $4, $5) ON CONFLICT DO NOTHING`,
      [e.eventId, e.type, e.bookingId, e, e.occurredAt],
    );
    if (rowCount === 0) {
      await db.query('ROLLBACK');
      return; // duplicate delivery
    }
    if (e.type === 'BookingCreated') {
      await bump(db, 'total', 'bookings', 1);
      await bump(db, 'status', 'PENDING', 1);
      await bump(db, 'trade', e.trade, 1);
      await bump(db, 'city', e.city, 1);
      await bump(db, 'pipeline', 'RON', e.total);
    } else if (e.type === 'BookingStatusChanged') {
      if (e.previousStatus) await bump(db, 'status', e.previousStatus, -1);
      await bump(db, 'status', e.status, 1);
      // Pipeline = value of bookings still open (PENDING/ACCEPTED). Any terminal state leaves it.
      if (['COMPLETED', 'REJECTED', 'CANCELLED'].includes(e.status)) await bump(db, 'pipeline', 'RON', -e.total);
      if (e.status === 'COMPLETED') await bump(db, 'revenue', 'RON', e.total);
    }
    await db.query('COMMIT');
  } catch (err) {
    await db.query('ROLLBACK');
    throw err;
  } finally {
    db.release();
  }
}

async function startConsumer() {
  const consumer = kafka.consumer({ groupId: 'analytics-service' });
  await consumer.connect();
  await consumer.subscribe({ topic: 'booking-events', fromBeginning: true });
  await consumer.run({
    eachMessage: async ({ partition, message }) => {
      const event = JSON.parse(message.value?.toString() ?? '{}') as BookingEvent;
      await apply(event);
      console.log(`[analytics] p${partition}@${message.offset} ${event.type} booking=${event.bookingId}`);
    },
  });
}

const app = express();

app.get('/health', (_req, res) => res.json({ status: 'ok' }));

app.get('/stats', async (_req, res, next) => {
  try {
    const { rows } = await pool.query<{ dimension: string; key: string; value: string }>('SELECT * FROM counters');
    const pick = (dim: string) =>
      Object.fromEntries(rows.filter((r) => r.dimension === dim).map((r) => [r.key, Number(r.value)]));
    const recent = await pool.query(
      'SELECT payload FROM processed_events ORDER BY occurred_at DESC LIMIT 15',
    );
    res.json({
      totalBookings: pick('total').bookings ?? 0,
      byStatus: pick('status'),
      byTrade: pick('trade'),
      byCity: pick('city'),
      pipelineRon: pick('pipeline').RON ?? 0,
      revenueRon: pick('revenue').RON ?? 0,
      recentEvents: recent.rows.map((r) => r.payload),
    });
  } catch (err) {
    next(err);
  }
});

app.use((err: unknown, _req: Request, res: Response, _next: NextFunction) => {
  console.error(err);
  res.status(500).json({ error: 'Internal error' });
});

async function retry(name: string, fn: () => Promise<void>) {
  for (let attempt = 1; ; attempt++) {
    try {
      return await fn();
    } catch (err) {
      if (attempt >= 30) throw err;
      console.log(`[analytics] waiting for ${name} (${attempt}): ${(err as Error).message}`);
      await new Promise((r) => setTimeout(r, 3000));
    }
  }
}

async function main() {
  await retry('postgres', migrate);
  app.listen(PORT, () => console.log(`[analytics] listening on :${PORT}`));
  await retry('kafka', startConsumer);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
