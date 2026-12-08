/**
 * notification-service
 *  - Consumes notification commands from RabbitMQ (queue bound to exchange `notifications`).
 *    Messages that fail processing are dead-lettered to `notifications.dead`.
 *  - Persists each notification and pushes it in real time through the Socket.IO Redis
 *    emitter: it publishes into the Redis adapter channel, so whichever gateway replica holds
 *    the user's WebSocket delivers it.
 */
import express, { NextFunction, Request, Response } from 'express';
import amqp from 'amqplib';
import Redis from 'ioredis';
import { Emitter } from '@socket.io/redis-emitter';
import { Pool } from 'pg';

const PORT = Number(process.env.PORT ?? 4004);
const EXCHANGE = 'notifications';
const DLX = 'notifications.dlx';
const QUEUE = 'notification-service.inbox';
const DEAD_QUEUE = 'notifications.dead';

const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const redis = new Redis(process.env.REDIS_URL ?? 'redis://redis:6379');
const io = new Emitter(redis);

interface NotificationMsg {
  id: string;
  userId: number;
  type: string;
  title: string;
  body: string;
  bookingId?: number;
  createdAt: string;
}

async function migrate() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS notifications (
      id         UUID PRIMARY KEY,
      user_id    INTEGER NOT NULL,
      type       TEXT NOT NULL,
      title      TEXT NOT NULL,
      body       TEXT NOT NULL,
      booking_id INTEGER,
      read       BOOLEAN NOT NULL DEFAULT false,
      created_at TIMESTAMPTZ NOT NULL DEFAULT now()
    );
    CREATE INDEX IF NOT EXISTS notifications_user_idx ON notifications (user_id, created_at DESC);`);
}

const toDto = (r: any) => ({
  id: r.id,
  userId: r.user_id,
  type: r.type,
  title: r.title,
  body: r.body,
  bookingId: r.booking_id,
  read: r.read,
  createdAt: r.created_at,
});

async function handle(msg: NotificationMsg) {
  if (!msg.id || !msg.userId || !msg.title) throw new Error('Malformed notification');
  // Primary key on the message id makes redelivery idempotent.
  const { rows } = await pool.query(
    `INSERT INTO notifications (id, user_id, type, title, body, booking_id, created_at)
     VALUES ($1, $2, $3, $4, $5, $6, $7) ON CONFLICT (id) DO NOTHING RETURNING *`,
    [msg.id, msg.userId, msg.type, msg.title, msg.body, msg.bookingId ?? null, msg.createdAt],
  );
  if (rows[0]) io.to(`user:${msg.userId}`).emit('notification', toDto(rows[0]));
}

async function startConsumer() {
  const conn = await amqp.connect(process.env.RABBITMQ_URL ?? 'amqp://rabbitmq');
  const ch = await conn.createChannel();
  await ch.assertExchange(EXCHANGE, 'topic', { durable: true });
  await ch.assertExchange(DLX, 'fanout', { durable: true });
  await ch.assertQueue(DEAD_QUEUE, { durable: true });
  await ch.bindQueue(DEAD_QUEUE, DLX, '');
  await ch.assertQueue(QUEUE, { durable: true, deadLetterExchange: DLX });
  await ch.bindQueue(QUEUE, EXCHANGE, 'notify.#');
  await ch.prefetch(10);

  await ch.consume(QUEUE, async (m) => {
    if (!m) return;
    try {
      await handle(JSON.parse(m.content.toString()));
      ch.ack(m);
    } catch (err) {
      console.error('[notification] failed, dead-lettering:', (err as Error).message);
      ch.nack(m, false, false);
    }
  });
  conn.on('close', () => {
    console.error('[notification] RabbitMQ connection closed, exiting so the container restarts');
    process.exit(1);
  });
  console.log(`[notification] consuming ${QUEUE}`);
}

const app = express();
app.use(express.json({ limit: '10kb' }));

app.get('/health', (_req, res) => res.json({ status: 'ok' }));

app.get('/notifications', async (req, res, next) => {
  try {
    const { rows } = await pool.query(
      'SELECT * FROM notifications WHERE user_id = $1 ORDER BY created_at DESC LIMIT 50',
      [Number(req.query.userId)],
    );
    res.json(rows.map(toDto));
  } catch (err) {
    next(err);
  }
});

app.post('/notifications/read-all', async (req, res, next) => {
  try {
    await pool.query('UPDATE notifications SET read = true WHERE user_id = $1', [Number(req.body.userId)]);
    res.status(204).end();
  } catch (err) {
    next(err);
  }
});

app.post('/notifications/:id/read', async (req, res, next) => {
  try {
    const { rowCount } = await pool.query('UPDATE notifications SET read = true WHERE id = $1 AND user_id = $2', [
      req.params.id,
      Number(req.body.userId),
    ]);
    res.status(rowCount ? 204 : 404).end();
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
      console.log(`[notification] waiting for ${name} (${attempt}): ${(err as Error).message}`);
      await new Promise((r) => setTimeout(r, 3000));
    }
  }
}

async function main() {
  await retry('postgres', migrate);
  await retry('rabbitmq', startConsumer);
  app.listen(PORT, () => console.log(`[notification] listening on :${PORT}`));
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
