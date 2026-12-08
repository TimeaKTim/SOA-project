/**
 * auth-service — owns user accounts and issues JWT access tokens.
 * Internal only: reachable from the gateway over the private docker network.
 */
import express, { NextFunction, Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { Pool } from 'pg';
import { z } from 'zod';

const PORT = Number(process.env.PORT ?? 4001);
const JWT_SECRET = process.env.JWT_SECRET ?? 'dev-secret-change-me';
const JWT_TTL = process.env.JWT_TTL ?? '8h';

const pool = new Pool({ connectionString: process.env.DATABASE_URL });
// Real hash used when the email is unknown, so login timing doesn't reveal which emails exist.
const DUMMY_HASH = bcrypt.hashSync('not-a-real-password', 10);

type Role = 'client' | 'craftsman';
interface UserRow {
  id: number;
  email: string;
  name: string;
  role: Role;
  password_hash: string;
}

const publicUser = (u: UserRow) => ({ id: u.id, email: u.email, name: u.name, role: u.role });

const signToken = (u: UserRow) =>
  jwt.sign({ sub: String(u.id), name: u.name, email: u.email, role: u.role }, JWT_SECRET, {
    expiresIn: JWT_TTL,
    issuer: 'mesteri-auth',
    audience: 'mesteri-api',
  } as jwt.SignOptions);

// Demo accounts. Ids are fixed so catalog-service can seed matching craftsman profiles.
const SEED_USERS: Array<{ id: number; email: string; name: string; role: Role }> = [
  { id: 1, email: 'ana@demo.ro', name: 'Ana Popescu', role: 'client' },
  { id: 2, email: 'ion@demo.ro', name: 'Ion Ionescu', role: 'craftsman' },
  { id: 3, email: 'maria@demo.ro', name: 'Maria Dumitru', role: 'craftsman' },
  { id: 4, email: 'vasile@demo.ro', name: 'Vasile Stan', role: 'craftsman' },
  { id: 5, email: 'elena@demo.ro', name: 'Elena Marin', role: 'craftsman' },
  { id: 6, email: 'george@demo.ro', name: 'George Pop', role: 'craftsman' },
];

async function migrate() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS users (
      id            SERIAL PRIMARY KEY,
      email         TEXT UNIQUE NOT NULL,
      name          TEXT NOT NULL,
      role          TEXT NOT NULL CHECK (role IN ('client', 'craftsman')),
      password_hash TEXT NOT NULL,
      created_at    TIMESTAMPTZ NOT NULL DEFAULT now()
    )`);
  const hash = await bcrypt.hash('demo1234', 10);
  for (const u of SEED_USERS) {
    await pool.query(
      `INSERT INTO users (id, email, name, role, password_hash) VALUES ($1, $2, $3, $4, $5)
       ON CONFLICT DO NOTHING`,
      [u.id, u.email, u.name, u.role, hash],
    );
  }
  await pool.query(`SELECT setval('users_id_seq', GREATEST((SELECT MAX(id) FROM users), 1))`);
}

const registerSchema = z.object({
  email: z.string().email().max(120).transform((s) => s.toLowerCase()),
  name: z.string().min(2).max(80),
  password: z.string().min(8).max(100),
  role: z.enum(['client', 'craftsman']),
});
const loginSchema = z.object({
  email: z.string().email().transform((s) => s.toLowerCase()),
  password: z.string().min(1),
});

const app = express();
app.use(express.json({ limit: '20kb' }));

app.get('/health', (_req, res) => res.json({ status: 'ok' }));

app.post('/register', async (req, res, next) => {
  try {
    const body = registerSchema.parse(req.body);
    const hash = await bcrypt.hash(body.password, 10);
    const { rows } = await pool.query<UserRow>(
      `INSERT INTO users (email, name, role, password_hash) VALUES ($1, $2, $3, $4)
       ON CONFLICT (email) DO NOTHING RETURNING *`,
      [body.email, body.name, body.role, hash],
    );
    if (!rows[0]) return res.status(409).json({ error: 'Email already registered' });
    res.status(201).json({ token: signToken(rows[0]), user: publicUser(rows[0]) });
  } catch (err) {
    next(err);
  }
});

app.post('/login', async (req, res, next) => {
  try {
    const body = loginSchema.parse(req.body);
    const { rows } = await pool.query<UserRow>('SELECT * FROM users WHERE email = $1', [body.email]);
    const user = rows[0];
    const ok = await bcrypt.compare(body.password, user?.password_hash ?? DUMMY_HASH);
    if (!user || !ok) return res.status(401).json({ error: 'Invalid email or password' });
    res.json({ token: signToken(user), user: publicUser(user) });
  } catch (err) {
    next(err);
  }
});

app.get('/users/:id', async (req, res, next) => {
  try {
    const { rows } = await pool.query<UserRow>('SELECT * FROM users WHERE id = $1', [Number(req.params.id)]);
    if (!rows[0]) return res.status(404).json({ error: 'User not found' });
    res.json(publicUser(rows[0]));
  } catch (err) {
    next(err);
  }
});

app.use((err: unknown, _req: Request, res: Response, _next: NextFunction) => {
  if (err instanceof z.ZodError) return res.status(400).json({ error: 'Validation failed', details: err.issues });
  console.error(err);
  res.status(500).json({ error: 'Internal error' });
});

async function main() {
  for (let attempt = 1; ; attempt++) {
    try {
      await migrate();
      break;
    } catch (err) {
      if (attempt >= 30) throw err;
      console.log(`[auth] waiting for postgres (${attempt})...`);
      await new Promise((r) => setTimeout(r, 2000));
    }
  }
  app.listen(PORT, () => console.log(`[auth] listening on :${PORT}`));
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
