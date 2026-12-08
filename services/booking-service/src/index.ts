/**
 * booking-service — the booking lifecycle (PENDING → ACCEPTED/REJECTED → COMPLETED, or CANCELLED).
 *  - Calls catalog-service (sync HTTP) for the craftsman's rate.
 *  - Calls the quote-fn FaaS function (AWS Lambda) to price the job.
 *  - Sends user-facing notifications as commands through RabbitMQ (exchange `notifications`).
 *  - Publishes domain events to Kafka (topic `booking-events`) for analytics/catalog.
 */
import { randomUUID } from 'crypto';
import express, { NextFunction, Request, Response } from 'express';
import amqp from 'amqplib';
import { Kafka, logLevel, Partitioners, Producer } from 'kafkajs';
import { Pool, types } from 'pg';
import { z } from 'zod';

const PORT = Number(process.env.PORT ?? 4003);
const CATALOG_URL = process.env.CATALOG_URL ?? 'http://catalog-service:4002';
const QUOTE_FN_URL =
  process.env.QUOTE_FN_URL ?? 'http://quote-fn:8080/2015-03-31/functions/function/invocations';
const TOPIC = 'booking-events';
const EXCHANGE = 'notifications';

// Keep DATE columns as 'YYYY-MM-DD' strings instead of timezone-shifted JS Dates.
types.setTypeParser(1082, (v) => v);
const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const kafka = new Kafka({
  clientId: 'booking-service',
  brokers: (process.env.KAFKA_BROKERS ?? 'kafka:9092').split(','),
  logLevel: logLevel.WARN,
});
let producer: Producer;
let channel: amqp.ConfirmChannel;

type Status = 'PENDING' | 'ACCEPTED' | 'REJECTED' | 'COMPLETED' | 'CANCELLED';

interface BookingRow {
  id: number;
  client_id: number;
  client_name: string;
  craftsman_id: number;
  craftsman_name: string;
  trade: string;
  city: string;
  description: string;
  scheduled_for: string;
  hours: string;
  urgent: boolean;
  estimate: Quote;
  status: Status;
  created_at: string;
  updated_at: string;
}

interface Quote {
  currency: string;
  labour: number;
  weekendSurcharge: number;
  urgentSurcharge: number;
  calloutFee: number;
  vat: number;
  total: number;
}

const toDto = (r: BookingRow) => ({
  id: r.id,
  clientId: r.client_id,
  clientName: r.client_name,
  craftsmanId: r.craftsman_id,
  craftsmanName: r.craftsman_name,
  trade: r.trade,
  city: r.city,
  description: r.description,
  scheduledFor: r.scheduled_for,
  hours: Number(r.hours),
  urgent: r.urgent,
  estimate: r.estimate,
  status: r.status,
  createdAt: r.created_at,
  updatedAt: r.updated_at,
});

async function migrate() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS bookings (
      id             SERIAL PRIMARY KEY,
      client_id      INTEGER NOT NULL,
      client_name    TEXT NOT NULL,
      craftsman_id   INTEGER NOT NULL,
      craftsman_name TEXT NOT NULL,
      trade          TEXT NOT NULL,
      city           TEXT NOT NULL,
      description    TEXT NOT NULL,
      scheduled_for  DATE NOT NULL,
      hours          NUMERIC(5,1) NOT NULL,
      urgent         BOOLEAN NOT NULL DEFAULT false,
      estimate       JSONB NOT NULL,
      status         TEXT NOT NULL DEFAULT 'PENDING',
      created_at     TIMESTAMPTZ NOT NULL DEFAULT now(),
      updated_at     TIMESTAMPTZ NOT NULL DEFAULT now()
    );
    CREATE INDEX IF NOT EXISTS bookings_client_idx ON bookings (client_id);
    CREATE INDEX IF NOT EXISTS bookings_craftsman_idx ON bookings (craftsman_id);`);
}

// ---- integrations ------------------------------------------------------------
class HttpError extends Error {
  constructor(public status: number, message: string) {
    super(message);
  }
}

async function getCraftsman(id: number) {
  const res = await fetch(`${CATALOG_URL}/craftsmen/${id}`);
  if (res.status === 404) throw new HttpError(404, 'Craftsman not found');
  if (!res.ok) throw new HttpError(502, 'Catalog service unavailable');
  return (await res.json()) as { id: number; name: string; trade: string; city: string; hourlyRate: number };
}

/** Invokes the quote function through the AWS Lambda invoke API. */
async function getQuote(input: { hourlyRate: number; hours: number; scheduledFor: string; urgent: boolean }) {
  const res = await fetch(QUOTE_FN_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(input),
  });
  if (res.status >= 500) throw new HttpError(502, 'Quote function unavailable');
  const out = await res.json();
  // The Lambda invoke API returns the handler's {statusCode, body} envelope as-is;
  // a Lambda Function URL unwraps it into a plain HTTP response.
  const [statusCode, body] =
    typeof out?.body === 'string' ? [out.statusCode as number, JSON.parse(out.body)] : [res.status, out];
  if (statusCode !== 200) throw new HttpError(400, body.error ?? 'Quote rejected');
  return body as Quote;
}

function notify(userId: number, type: string, title: string, body: string, bookingId: number) {
  const msg = { id: randomUUID(), userId, type, title, body, bookingId, createdAt: new Date().toISOString() };
  channel.publish(EXCHANGE, `notify.${type.toLowerCase()}`, Buffer.from(JSON.stringify(msg)), {
    persistent: true,
    contentType: 'application/json',
    messageId: msg.id,
  });
}

async function emit(type: string, b: BookingRow, extra: Record<string, unknown> = {}) {
  const event = {
    eventId: randomUUID(),
    type,
    occurredAt: new Date().toISOString(),
    bookingId: b.id,
    clientId: b.client_id,
    craftsmanId: b.craftsman_id,
    trade: b.trade,
    city: b.city,
    status: b.status,
    total: b.estimate.total,
    ...extra,
  };
  // Keyed by booking id → all events of one booking land on the same partition, in order.
  await producer.send({ topic: TOPIC, messages: [{ key: String(b.id), value: JSON.stringify(event) }] });
}

// ---- HTTP ------------------------------------------------------------------
const app = express();
app.use(express.json({ limit: '20kb' }));

app.get('/health', (_req, res) => res.json({ status: 'ok' }));

const quoteSchema = z.object({
  craftsmanId: z.number().int().positive(),
  hours: z.number().positive().max(200),
  scheduledFor: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  urgent: z.boolean().default(false),
});

app.post('/quote', async (req, res, next) => {
  try {
    const q = quoteSchema.parse(req.body);
    const c = await getCraftsman(q.craftsmanId);
    res.json(await getQuote({ hourlyRate: c.hourlyRate, hours: q.hours, scheduledFor: q.scheduledFor, urgent: q.urgent }));
  } catch (err) {
    next(err);
  }
});

const createSchema = quoteSchema.extend({
  clientId: z.number().int().positive(),
  clientName: z.string().min(1),
  description: z.string().min(5).max(1000),
});

app.post('/bookings', async (req, res, next) => {
  try {
    const b = createSchema.parse(req.body);
    if (b.clientId === b.craftsmanId) throw new HttpError(400, 'You cannot book yourself');
    const c = await getCraftsman(b.craftsmanId);
    const quote = await getQuote({ hourlyRate: c.hourlyRate, hours: b.hours, scheduledFor: b.scheduledFor, urgent: b.urgent });
    const { rows } = await pool.query<BookingRow>(
      `INSERT INTO bookings (client_id, client_name, craftsman_id, craftsman_name, trade, city,
                             description, scheduled_for, hours, urgent, estimate)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11) RETURNING *`,
      [b.clientId, b.clientName, c.id, c.name, c.trade, c.city, b.description, b.scheduledFor, b.hours, b.urgent, quote],
    );
    const booking = rows[0];
    notify(
      c.id,
      'BOOKING_CREATED',
      'New booking request',
      `${b.clientName} requested ${b.hours}h on ${b.scheduledFor} (est. ${quote.total} ${quote.currency}).`,
      booking.id,
    );
    await emit('BookingCreated', booking);
    res.status(201).json(toDto(booking));
  } catch (err) {
    next(err);
  }
});

app.get('/bookings', async (req, res, next) => {
  try {
    const userId = Number(req.query.userId);
    const column = req.query.role === 'craftsman' ? 'craftsman_id' : 'client_id';
    const { rows } = await pool.query<BookingRow>(
      `SELECT * FROM bookings WHERE ${column} = $1 ORDER BY created_at DESC LIMIT 100`,
      [userId],
    );
    res.json(rows.map(toDto));
  } catch (err) {
    next(err);
  }
});

app.get('/bookings/:id', async (req, res, next) => {
  try {
    const { rows } = await pool.query<BookingRow>('SELECT * FROM bookings WHERE id = $1', [Number(req.params.id)]);
    if (!rows[0]) throw new HttpError(404, 'Booking not found');
    res.json(toDto(rows[0]));
  } catch (err) {
    next(err);
  }
});

// Allowed transitions and who may perform them.
const TRANSITIONS: Record<Status, Partial<Record<Status, 'client' | 'craftsman'>>> = {
  PENDING: { ACCEPTED: 'craftsman', REJECTED: 'craftsman', CANCELLED: 'client' },
  ACCEPTED: { COMPLETED: 'craftsman', CANCELLED: 'client' },
  REJECTED: {},
  COMPLETED: {},
  CANCELLED: {},
};

const statusSchema = z.object({
  status: z.enum(['ACCEPTED', 'REJECTED', 'COMPLETED', 'CANCELLED']),
  actorId: z.number().int().positive(),
});

app.patch('/bookings/:id/status', async (req, res, next) => {
  const client = await pool.connect();
  try {
    const { status, actorId } = statusSchema.parse(req.body);
    await client.query('BEGIN');
    const { rows } = await client.query<BookingRow>('SELECT * FROM bookings WHERE id = $1 FOR UPDATE', [
      Number(req.params.id),
    ]);
    const current = rows[0];
    if (!current) throw new HttpError(404, 'Booking not found');

    const actorRole = actorId === current.craftsman_id ? 'craftsman' : actorId === current.client_id ? 'client' : null;
    if (!actorRole) throw new HttpError(403, 'Not your booking');
    const allowedBy = TRANSITIONS[current.status][status];
    if (!allowedBy) throw new HttpError(409, `Cannot go from ${current.status} to ${status}`);
    if (allowedBy !== actorRole) throw new HttpError(403, `Only the ${allowedBy} can set ${status}`);

    const updated = await client.query<BookingRow>(
      'UPDATE bookings SET status = $1, updated_at = now() WHERE id = $2 RETURNING *',
      [status, current.id],
    );
    await client.query('COMMIT');
    const booking = updated.rows[0];

    const recipient = actorRole === 'craftsman' ? booking.client_id : booking.craftsman_id;
    const actorName = actorRole === 'craftsman' ? booking.craftsman_name : booking.client_name;
    notify(
      recipient,
      `BOOKING_${status}`,
      `Booking #${booking.id} ${status.toLowerCase()}`,
      `${actorName} marked booking #${booking.id} (${booking.trade}, ${booking.scheduled_for}) as ${status.toLowerCase()}.`,
      booking.id,
    );
    await emit('BookingStatusChanged', booking, { previousStatus: current.status });
    res.json(toDto(booking));
  } catch (err) {
    await client.query('ROLLBACK').catch(() => undefined);
    next(err);
  } finally {
    client.release();
  }
});

app.use((err: unknown, _req: Request, res: Response, _next: NextFunction) => {
  if (err instanceof z.ZodError) return res.status(400).json({ error: 'Validation failed', details: err.issues });
  if (err instanceof HttpError) return res.status(err.status).json({ error: err.message });
  console.error(err);
  res.status(500).json({ error: 'Internal error' });
});

// ---- startup -----------------------------------------------------------------
async function retry(name: string, fn: () => Promise<void>) {
  for (let attempt = 1; ; attempt++) {
    try {
      return await fn();
    } catch (err) {
      if (attempt >= 30) throw err;
      console.log(`[booking] waiting for ${name} (${attempt}): ${(err as Error).message}`);
      await new Promise((r) => setTimeout(r, 3000));
    }
  }
}

async function connectRabbit() {
  const conn = await amqp.connect(process.env.RABBITMQ_URL ?? 'amqp://rabbitmq');
  channel = await conn.createConfirmChannel();
  await channel.assertExchange(EXCHANGE, 'topic', { durable: true });
  conn.on('close', () => {
    console.error('[booking] RabbitMQ connection closed, exiting so the container restarts');
    process.exit(1);
  });
}

async function connectKafka() {
  const admin = kafka.admin();
  await admin.connect();
  await admin.createTopics({ topics: [{ topic: TOPIC, numPartitions: 3, replicationFactor: 1 }] });
  await admin.disconnect();
  producer = kafka.producer({ createPartitioner: Partitioners.DefaultPartitioner });
  await producer.connect();
}

async function main() {
  await retry('postgres', migrate);
  await retry('rabbitmq', connectRabbit);
  await retry('kafka', connectKafka);
  app.listen(PORT, () => console.log(`[booking] listening on :${PORT}`));
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
