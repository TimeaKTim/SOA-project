/**
 * Proves that server-side notifications reach a user whichever gateway replica holds the socket.
 *
 * Opens 3 WebSockets for the same craftsman (like 3 browser tabs). nginx spreads them over the
 * gateway replicas. Then a client creates a booking, and every socket must receive the push.
 *
 *   docker compose up -d --build
 *   cd scripts && npm install && npm run ws-fanout
 */
import { io } from 'socket.io-client';

const BASE = process.env.BASE_URL ?? 'http://localhost:8080';
const SOCKETS = 3;

async function post(path, body, token) {
  const res = await fetch(`${BASE}/api${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...(token && { Authorization: `Bearer ${token}` }) },
    body: JSON.stringify(body),
  });
  if (!res.ok) throw new Error(`${path} → ${res.status} ${await res.text()}`);
  return res.json();
}

const login = async (email) => (await post('/auth/login', { email, password: 'demo1234' })).token;

const craftsmanToken = await login('maria@demo.ro');
const clientToken = await login('ana@demo.ro');

const received = new Set();
const sockets = await Promise.all(
  Array.from({ length: SOCKETS }, (_, i) =>
    new Promise((resolve, reject) => {
      const socket = io(BASE, { path: '/socket.io', transports: ['websocket'], auth: { token: craftsmanToken } });
      socket.on('connect_error', reject);
      socket.on('hello', ({ instance }) => {
        console.log(`socket ${i} connected to gateway ${instance}`);
        resolve(socket);
      });
      socket.on('notification', (n) => {
        received.add(i);
        console.log(`socket ${i} received: "${n.title}"`);
      });
    }),
  ),
);

console.log('\nclient creates a booking…');
await post('/bookings', { craftsmanId: 3, hours: 2, scheduledFor: '2026-12-15', description: 'Replace a light fixture' }, clientToken);
await new Promise((r) => setTimeout(r, 2000));

sockets.forEach((s) => s.disconnect());
const ok = received.size === SOCKETS;
console.log(ok ? `\nPASS: all ${SOCKETS} sockets got the push` : `\nFAIL: only ${received.size}/${SOCKETS} sockets got the push`);
process.exit(ok ? 0 : 1);
