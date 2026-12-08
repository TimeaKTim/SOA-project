/**
 * gateway — the only HTTP entry point behind nginx. Runs as several stateless replicas.
 *  - Exposes the public REST API under /api, secured with JWT bearer tokens + role checks.
 *  - Orchestrates the internal microservices (auth, catalog, booking, notification, analytics).
 *  - Hosts Socket.IO for server push. The Redis adapter makes rooms span all replicas, so a
 *    notification emitted anywhere reaches the user whichever replica holds their socket.
 */
import http from 'http';
import os from 'os';
import express, { NextFunction, Request, Response } from 'express';
import helmet from 'helmet';
import { rateLimit } from 'express-rate-limit';
import { RedisStore, type RedisReply } from 'rate-limit-redis';
import jwt from 'jsonwebtoken';
import Redis from 'ioredis';
import { Server } from 'socket.io';
import { createAdapter } from '@socket.io/redis-adapter';
import { z } from 'zod';

const PORT = Number(process.env.PORT ?? 3000);
const JWT_SECRET = process.env.JWT_SECRET ?? 'dev-secret-change-me';
const INSTANCE = os.hostname();
const SERVICES = {
  auth: process.env.AUTH_URL ?? 'http://auth-service:4001',
  catalog: process.env.CATALOG_URL ?? 'http://catalog-service:4002',
  booking: process.env.BOOKING_URL ?? 'http://booking-service:4003',
  notification: process.env.NOTIFICATION_URL ?? 'http://notification-service:4004',
  analytics: process.env.ANALYTICS_URL ?? 'http://analytics-service:4005',
};
type ServiceName = keyof typeof SERVICES;

const redisUrl = process.env.REDIS_URL ?? 'redis://redis:6379';
const redis = new Redis(redisUrl);

// ---- auth ------------------------------------------------------------------
interface AuthUser {
  id: number;
  name: string;
  email: string;
  role: 'client' | 'craftsman';
}
declare global {
  namespace Express {
    interface Request {
      user?: AuthUser;
    }
  }
}

function verifyToken(token: string): AuthUser {
  const p = jwt.verify(token, JWT_SECRET, {
    issuer: 'mesteri-auth',
    audience: 'mesteri-api',
    algorithms: ['HS256'],
  }) as jwt.JwtPayload;
  return { id: Number(p.sub), name: p.name, email: p.email, role: p.role };
}

function authenticate(req: Request, res: Response, next: NextFunction) {
  const header = req.headers.authorization ?? '';
  const [scheme, token] = header.split(' ');
  if (scheme !== 'Bearer' || !token) {
    return res.status(401).set('WWW-Authenticate', 'Bearer').json({ error: 'Missing bearer token' });
  }
  try {
    req.user = verifyToken(token);
    next();
  } catch {
    res.status(401).set('WWW-Authenticate', 'Bearer error="invalid_token"').json({ error: 'Invalid or expired token' });
  }
}

const requireRole = (role: AuthUser['role']) => (req: Request, res: Response, next: NextFunction) =>
  req.user?.role === role ? next() : res.status(403).json({ error: `Only ${role}s can do this` });

// ---- downstream calls ------------------------------------------------------------
class UpstreamError extends Error {
  constructor(public status: number, public body: unknown) {
    super(`upstream ${status}`);
  }
}

async function call<T = unknown>(service: ServiceName, path: string, init: { method?: string; body?: unknown } = {}) {
  let res: globalThis.Response;
  try {
    res = await fetch(SERVICES[service] + path, {
      method: init.method ?? 'GET',
      headers: init.body !== undefined ? { 'Content-Type': 'application/json' } : undefined,
      body: init.body !== undefined ? JSON.stringify(init.body) : undefined,
      signal: AbortSignal.timeout(8000),
    });
  } catch {
    throw new UpstreamError(503, { error: `${service} service unavailable` });
  }
  const text = await res.text();
  const data = text ? JSON.parse(text) : null;
  if (!res.ok) throw new UpstreamError(res.status, data);
  return { data: data as T, headers: res.headers };
}

const wrap =
  (fn: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction) =>
    fn(req, res).catch(next);

// ---- app ---------------------------------------------------------------------
const app = express();
app.set('trust proxy', 1); // nginx sits in front; use X-Forwarded-For for client IPs
app.disable('x-powered-by');
app.use(helmet());
app.use(express.json({ limit: '50kb' }));
app.use((_req, res, next) => {
  res.setHeader('X-Instance', INSTANCE); // shows which replica served the request
  next();
});

// Rate limits are kept in Redis so they hold across all gateway replicas.
const limiterStore = (prefix: string) =>
  new RedisStore({
    prefix,
    sendCommand: (command: string, ...args: string[]) => redis.call(command, ...args) as Promise<RedisReply>,
  });
const apiLimiter = rateLimit({
  windowMs: 60_000,
  limit: 300,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  store: limiterStore('rl:api:'),
});
const authLimiter = rateLimit({
  windowMs: 15 * 60_000,
  limit: 20,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  store: limiterStore('rl:auth:'),
  message: { error: 'Too many login attempts, try again later' },
});

const api = express.Router();
api.use(apiLimiter);

api.get('/health', (_req, res) => res.json({ status: 'ok', instance: INSTANCE }));

// Public auth endpoints
api.post('/auth/register', authLimiter, wrap(async (req, res) => {
  const { data } = await call<{ token: string; user: AuthUser }>('auth', '/register', { method: 'POST', body: req.body });
  res.status(201).json(data);
}));
api.post('/auth/login', authLimiter, wrap(async (req, res) => {
  const { data } = await call('auth', '/login', { method: 'POST', body: req.body });
  res.json(data);
}));

// Everything below requires a valid JWT
api.use(authenticate);

api.get('/me', (req, res) => res.json(req.user));

api.get('/craftsmen', wrap(async (req, res) => {
  const qs = new URLSearchParams(req.query as Record<string, string>).toString();
  const { data, headers } = await call('catalog', `/craftsmen?${qs}`);
  res.setHeader('X-Cache', headers.get('x-cache') ?? 'n/a');
  res.json(data);
}));
api.get('/craftsmen/facets', wrap(async (_req, res) => res.json((await call('catalog', '/facets')).data)));
api.get('/craftsmen/:id', wrap(async (req, res) => {
  const { data, headers } = await call('catalog', `/craftsmen/${Number(req.params.id)}`);
  res.setHeader('X-Cache', headers.get('x-cache') ?? 'n/a');
  res.json(data);
}));
api.put('/craftsmen/me', requireRole('craftsman'), wrap(async (req, res) => {
  const { data } = await call('catalog', `/craftsmen/${req.user!.id}`, { method: 'PUT', body: req.body });
  res.json(data);
}));

const quoteBody = z.object({
  craftsmanId: z.number().int().positive(),
  hours: z.number().positive(),
  scheduledFor: z.string(),
  urgent: z.boolean().optional(),
});
api.post('/quotes', wrap(async (req, res) => {
  const body = quoteBody.parse(req.body);
  res.json((await call('booking', '/quote', { method: 'POST', body })).data);
}));

api.post('/bookings', requireRole('client'), wrap(async (req, res) => {
  const body = quoteBody.extend({ description: z.string() }).parse(req.body);
  // Identity always comes from the token, never from the request body.
  const { data } = await call('booking', '/bookings', {
    method: 'POST',
    body: { ...body, clientId: req.user!.id, clientName: req.user!.name },
  });
  res.status(201).json(data);
}));
api.get('/bookings', wrap(async (req, res) => {
  const { data } = await call('booking', `/bookings?userId=${req.user!.id}&role=${req.user!.role}`);
  res.json(data);
}));
api.get('/bookings/:id', wrap(async (req, res) => {
  const { data } = await call<{ clientId: number; craftsmanId: number }>('booking', `/bookings/${Number(req.params.id)}`);
  if (data.clientId !== req.user!.id && data.craftsmanId !== req.user!.id) {
    return res.status(404).json({ error: 'Booking not found' });
  }
  res.json(data);
}));
api.patch('/bookings/:id/status', wrap(async (req, res) => {
  const { status } = z.object({ status: z.string() }).parse(req.body);
  const { data } = await call('booking', `/bookings/${Number(req.params.id)}/status`, {
    method: 'PATCH',
    body: { status, actorId: req.user!.id },
  });
  res.json(data);
}));

api.get('/notifications', wrap(async (req, res) => {
  res.json((await call('notification', `/notifications?userId=${req.user!.id}`)).data);
}));
api.post('/notifications/read-all', wrap(async (req, res) => {
  await call('notification', '/notifications/read-all', { method: 'POST', body: { userId: req.user!.id } });
  res.status(204).end();
}));
api.post('/notifications/:id/read', wrap(async (req, res) => {
  const id = encodeURIComponent(req.params.id);
  await call('notification', `/notifications/${id}/read`, { method: 'POST', body: { userId: req.user!.id } });
  res.status(204).end();
}));

api.get('/stats', wrap(async (_req, res) => res.json((await call('analytics', '/stats')).data)));

app.use('/api', api);
app.use((_req, res) => res.status(404).json({ error: 'Not found' }));

app.use((err: unknown, _req: Request, res: Response, _next: NextFunction) => {
  if (err instanceof UpstreamError) return res.status(err.status).json(err.body);
  if (err instanceof z.ZodError) return res.status(400).json({ error: 'Validation failed', details: err.issues });
  if (err instanceof SyntaxError) return res.status(400).json({ error: 'Malformed JSON' });
  console.error(err);
  res.status(500).json({ error: 'Internal error' });
});

// ---- Socket.IO -----------------------------------------------------------------
const server = http.createServer(app);
const io = new Server(server, { path: '/socket.io', serveClient: false });
io.adapter(createAdapter(new Redis(redisUrl), new Redis(redisUrl)));

io.use((socket, next) => {
  try {
    socket.data.user = verifyToken(String(socket.handshake.auth?.token ?? ''));
    next();
  } catch {
    next(new Error('unauthorized'));
  }
});

io.on('connection', (socket) => {
  const user = socket.data.user as AuthUser;
  socket.join(`user:${user.id}`);
  socket.emit('hello', { instance: INSTANCE, userId: user.id });
  console.log(`[gateway ${INSTANCE}] socket connected for user ${user.id}`);
});

server.listen(PORT, () => console.log(`[gateway ${INSTANCE}] listening on :${PORT}`));
