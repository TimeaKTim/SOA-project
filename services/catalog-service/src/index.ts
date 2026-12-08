/**
 * catalog-service — craftsman profiles (trade, city, hourly rate).
 *  - Reads are served cache-aside from Redis.
 *  - Consumes `booking-events` from Kafka (own consumer group) to keep `jobs_done` up to date.
 */
import express, { NextFunction, Request, Response } from 'express';
import Redis from 'ioredis';
import { Kafka, logLevel } from 'kafkajs';
import { Pool } from 'pg';
import { z } from 'zod';

const PORT = Number(process.env.PORT ?? 4002);
const CACHE_TTL = Number(process.env.CACHE_TTL_SECONDS ?? 60);

const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const redis = new Redis(process.env.REDIS_URL ?? 'redis://redis:6379');
const kafka = new Kafka({
  clientId: 'catalog-service',
  brokers: (process.env.KAFKA_BROKERS ?? 'kafka:9092').split(','),
  logLevel: logLevel.WARN,
});

interface CraftsmanRow {
  user_id: number;
  name: string;
  trade: string;
  city: string;
  hourly_rate: string;
  bio: string;
  rating: string;
  jobs_done: number;
}

const toDto = (r: CraftsmanRow) => ({
  id: r.user_id,
  name: r.name,
  trade: r.trade,
  city: r.city,
  hourlyRate: Number(r.hourly_rate),
  bio: r.bio,
  rating: Number(r.rating),
  jobsDone: r.jobs_done,
});

const SEED = [
  [2, 'Ion Ionescu', 'Plumber', 'București', 80, 'Bathroom and kitchen installations, leak repairs, boiler hookups.', 4.8],
  [3, 'Maria Dumitru', 'Electrician', 'Cluj-Napoca', 90, 'Authorised ANRE electrician — panels, rewiring, smart home.', 4.9],
  [4, 'Vasile Stan', 'Carpenter', 'Iași', 70, 'Custom furniture, doors, wooden floors and roofs.', 4.6],
  [5, 'Elena Marin', 'Painter', 'București', 60, 'Interior painting, decorative plaster, wallpaper.', 4.7],
  [6, 'George Pop', 'Tiler', 'Timișoara', 75, 'Ceramic and natural stone tiling for bathrooms and terraces.', 4.5],
] as const;

async function migrate() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS craftsmen (
      user_id     INTEGER PRIMARY KEY,
      name        TEXT NOT NULL,
      trade       TEXT NOT NULL,
      city        TEXT NOT NULL,
      hourly_rate NUMERIC(10,2) NOT NULL,
      bio         TEXT NOT NULL DEFAULT '',
      rating      NUMERIC(2,1) NOT NULL DEFAULT 0,
      jobs_done   INTEGER NOT NULL DEFAULT 0,
      updated_at  TIMESTAMPTZ NOT NULL DEFAULT now()
    )`);
  for (const [id, name, trade, city, rate, bio, rating] of SEED) {
    await pool.query(
      `INSERT INTO craftsmen (user_id, name, trade, city, hourly_rate, bio, rating)
       VALUES ($1, $2, $3, $4, $5, $6, $7) ON CONFLICT DO NOTHING`,
      [id, name, trade, city, rate, bio, rating],
    );
  }
}

// ---- cache helpers ---------------------------------------------------------
// List results are keyed by a version number; bumping the version invalidates every
// cached list at once without having to SCAN for keys.
const LIST_VERSION_KEY = 'catalog:list:version';
const itemKey = (id: number) => `catalog:craftsman:${id}`;

async function cached<T>(key: string, load: () => Promise<T>, res: Response): Promise<T> {
  const hit = await redis.get(key);
  if (hit) {
    res.setHeader('X-Cache', 'HIT');
    return JSON.parse(hit) as T;
  }
  const value = await load();
  await redis.set(key, JSON.stringify(value), 'EX', CACHE_TTL);
  res.setHeader('X-Cache', 'MISS');
  return value;
}

async function invalidate(id: number) {
  await Promise.all([redis.del(itemKey(id)), redis.incr(LIST_VERSION_KEY)]);
}

// ---- HTTP ------------------------------------------------------------------
const app = express();
app.use(express.json({ limit: '20kb' }));

app.get('/health', (_req, res) => res.json({ status: 'ok' }));

app.get('/craftsmen', async (req, res, next) => {
  try {
    const trade = String(req.query.trade ?? '');
    const city = String(req.query.city ?? '');
    const q = String(req.query.q ?? '').toLowerCase();
    const version = (await redis.get(LIST_VERSION_KEY)) ?? '0';
    const key = `catalog:list:v${version}:${trade}:${city}:${q}`;
    const list = await cached(key, async () => {
      const { rows } = await pool.query<CraftsmanRow>(
        `SELECT * FROM craftsmen
         WHERE ($1 = '' OR trade = $1) AND ($2 = '' OR city = $2)
           AND ($3 = '' OR lower(name || ' ' || bio || ' ' || trade) LIKE '%' || $3 || '%')
         ORDER BY rating DESC, name`,
        [trade, city, q],
      );
      return rows.map(toDto);
    }, res);
    res.json(list);
  } catch (err) {
    next(err);
  }
});

app.get('/facets', async (_req, res, next) => {
  try {
    const facets = await cached('catalog:facets', async () => {
      const trades = await pool.query<{ trade: string }>('SELECT DISTINCT trade FROM craftsmen ORDER BY trade');
      const cities = await pool.query<{ city: string }>('SELECT DISTINCT city FROM craftsmen ORDER BY city');
      return { trades: trades.rows.map((r) => r.trade), cities: cities.rows.map((r) => r.city) };
    }, res);
    res.json(facets);
  } catch (err) {
    next(err);
  }
});

app.get('/craftsmen/:id', async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    const item = await cached(itemKey(id), async () => {
      const { rows } = await pool.query<CraftsmanRow>('SELECT * FROM craftsmen WHERE user_id = $1', [id]);
      return rows[0] ? toDto(rows[0]) : null;
    }, res);
    if (!item) return res.status(404).json({ error: 'Craftsman not found' });
    res.json(item);
  } catch (err) {
    next(err);
  }
});

const profileSchema = z.object({
  name: z.string().min(2).max(80),
  trade: z.string().min(2).max(40),
  city: z.string().min(2).max(60),
  hourlyRate: z.number().positive().max(10000),
  bio: z.string().max(500).default(''),
});

app.put('/craftsmen/:id', async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    const p = profileSchema.parse(req.body);
    const { rows } = await pool.query<CraftsmanRow>(
      `INSERT INTO craftsmen (user_id, name, trade, city, hourly_rate, bio)
       VALUES ($1, $2, $3, $4, $5, $6)
       ON CONFLICT (user_id) DO UPDATE SET
         name = EXCLUDED.name, trade = EXCLUDED.trade, city = EXCLUDED.city,
         hourly_rate = EXCLUDED.hourly_rate, bio = EXCLUDED.bio, updated_at = now()
       RETURNING *`,
      [id, p.name, p.trade, p.city, p.hourlyRate, p.bio],
    );
    await Promise.all([invalidate(id), redis.del('catalog:facets')]);
    res.json(toDto(rows[0]));
  } catch (err) {
    next(err);
  }
});

app.use((err: unknown, _req: Request, res: Response, _next: NextFunction) => {
  if (err instanceof z.ZodError) return res.status(400).json({ error: 'Validation failed', details: err.issues });
  console.error(err);
  res.status(500).json({ error: 'Internal error' });
});

// ---- Kafka consumer ----------------------------------------------------------
async function startConsumer() {
  const consumer = kafka.consumer({ groupId: 'catalog-service' });
  await consumer.connect();
  await consumer.subscribe({ topic: 'booking-events', fromBeginning: false });
  await consumer.run({
    eachMessage: async ({ message }) => {
      const event = JSON.parse(message.value?.toString() ?? '{}');
      if (event.type === 'BookingStatusChanged' && event.status === 'COMPLETED') {
        await pool.query('UPDATE craftsmen SET jobs_done = jobs_done + 1 WHERE user_id = $1', [event.craftsmanId]);
        await invalidate(event.craftsmanId);
        console.log(`[catalog] craftsman ${event.craftsmanId} completed booking ${event.bookingId}`);
      }
    },
  });
}

async function retry(name: string, fn: () => Promise<void>) {
  for (let attempt = 1; ; attempt++) {
    try {
      return await fn();
    } catch (err) {
      if (attempt >= 30) throw err;
      console.log(`[catalog] waiting for ${name} (${attempt}): ${(err as Error).message}`);
      await new Promise((r) => setTimeout(r, 3000));
    }
  }
}

async function main() {
  await retry('postgres', migrate);
  app.listen(PORT, () => console.log(`[catalog] listening on :${PORT}`));
  await retry('kafka', startConsumer);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
