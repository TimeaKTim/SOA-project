# Scaling server-side notifications with Socket.IO and Redis

*A tutorial built on the working example in this repository, the Meșteri craftsmen marketplace.*

## 1. The problem

In Meșteri, a client books a craftsman and the craftsman must see the request **immediately**, with no page refresh. The usual tool is a WebSocket: the browser opens one long-lived connection to the server, and the server pushes messages down it whenever something happens.

On **one** server this is easy. The server keeps a list of open sockets, finds the craftsman's socket and writes to it.

This repository, though, runs the web server as **3 replicas** behind an nginx load balancer, so the API can survive a crash and handle more traffic. That breaks the simple approach:

```mermaid
flowchart LR
  C["Client's browser"] -->|"POST /api/bookings"| G3
  M["Craftsman's browser"] <-->|WebSocket| G1
  subgraph LB["3 replicas behind nginx"]
    G1["gateway-1<br/>holds the socket"]
    G2["gateway-2"]
    G3["gateway-3<br/>handles the booking"]
  end
  G3 -.-x|"push? the socket isn't here"| M
```

The craftsman's socket lives in the memory of `gateway-1`. The booking request was routed to `gateway-3`, which has no socket to write to, and the notification is lost. With *N* replicas, a naive push only arrives about *1/N* of the time.

**Sticky sessions don't solve this.** Pinning each browser to one replica (nginx `ip_hash`) only keeps *one user's own* requests on the same server. In this case the event comes from a *different* user (the client), and it is produced by a backend service rather than a browser request.

What's needed is a way for **any** process to say "send this to user 3" and for **whichever replica holds user 3's socket** to deliver it. That is a publish/subscribe problem, and Redis is a natural fit.

## 2. The solution: a shared pub/sub bus

Socket.IO has this built in through *adapters*. With `@socket.io/redis-adapter`, every replica subscribes to Redis. When any replica emits to a room, the adapter publishes the message to Redis, every replica receives it, and each one delivers it to the sockets *it* holds in that room.

A second package, `@socket.io/redis-emitter`, lets a process that holds **no sockets at all** publish into the same bus. In Meșteri, `notification-service` uses it: it consumes notifications from RabbitMQ and pushes them to users without knowing that any gateway exists.

```mermaid
sequenceDiagram
  participant NS as notification-service<br/>(redis-emitter)
  participant R as Redis
  participant G1 as gateway-1
  participant G2 as gateway-2
  participant G3 as gateway-3
  actor M as Craftsman (socket on gateway-1)
  NS->>R: PUBLISH socket.io#35;/#35;user:3#35; {notification}
  R-->>G1: message
  R-->>G2: message
  R-->>G3: message
  G1->>M: emit("notification") — socket is in room user:3
  Note over G2,G3: no socket in room user:3, nothing to do
```

The full path in the system is:
**booking-service → RabbitMQ → notification-service → Redis → every gateway → browser.**

## 3. Implementation, step by step

### Step 1: proxy WebSockets through the load balancer

A WebSocket starts as an HTTP request with an `Upgrade` header. nginx drops that header by default, so it has to be forwarded explicitly (`nginx/nginx.conf`):

```nginx
upstream gateway {
  zone gateway 64k;
  least_conn;
  server gateway:3000 resolve;   # "gateway" resolves to all replicas
}

map $http_upgrade $connection_upgrade { default upgrade; '' close; }

location /socket.io/ {
  proxy_pass http://gateway;
  proxy_http_version 1.1;
  proxy_set_header Upgrade $http_upgrade;
  proxy_set_header Connection $connection_upgrade;
  proxy_read_timeout 3600s;      # don't cut idle sockets after the 60 s default
}
```

`least_conn` suits WebSockets better than round-robin, because connections are long-lived and unevenly distributed. `resolve` makes nginx re-query Docker's DNS, so replicas added with `docker compose up --scale gateway=5` join the pool without a reload.

### Step 2: attach the Redis adapter on every replica

In `services/gateway/src/index.ts`:

```ts
import { Server } from 'socket.io';
import { createAdapter } from '@socket.io/redis-adapter';
import Redis from 'ioredis';

const io = new Server(server, { path: '/socket.io', serveClient: false });
io.adapter(createAdapter(new Redis(redisUrl), new Redis(redisUrl)));
```

The adapter needs **two** Redis connections. A connection in subscriber mode can't issue other commands, so one connection publishes and the other subscribes.

### Step 3: authenticate the socket and join a per-user room

```ts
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
});
```

Two design decisions matter here:

- **Authenticate during the handshake.** The same JWT that protects the REST API is checked before the connection is accepted. Users can't pick which room they join: the server derives the room from the verified token.
- **Address users, not sockets.** The room `user:<id>` groups all of a user's connections, such as several tabs or a phone and a laptop. Senders only need the user id, never a socket id or a server address.

### Step 4: emit from a service that holds no sockets

In `services/notification-service/src/index.ts`:

```ts
import { Emitter } from '@socket.io/redis-emitter';

const redis = new Redis(process.env.REDIS_URL);
const io = new Emitter(redis);

// called for every message consumed from RabbitMQ, after saving it to Postgres
io.to(`user:${msg.userId}`).emit('notification', notification);
```

The emitter uses the same API as a real Socket.IO server, but it only publishes to Redis. On the wire, this is what Redis actually carried during a test run (captured with `redis-cli PSUBSCRIBE "socket.io*"`):

```
pmessage  socket.io*  socket.io#/#user:3#  <msgpack: emitter · notification · {title: "New booking request", …} · rooms: [user:3]>
```

The channel name includes the room. The Redis adapter subscribes to it, decodes the msgpack payload, and broadcasts to its local sockets in `user:3`.

### Step 5: connect from the browser

In `frontends/mfe-notifications/src/index.tsx`:

```ts
const socket = io({ path: '/socket.io', transports: ['websocket'], auth: { token } });
socket.on('notification', (n) => { /* show a toast, update the badge */ });
```

`transports: ['websocket']` matters. By default, Socket.IO first connects with HTTP long-polling, which sends a *series* of requests that must all reach the same replica. Behind a load balancer that would require sticky sessions. Using only WebSockets means a single upgraded connection, so no stickiness is needed.

## 4. Try it yourself

```bash
git clone https://github.com/TimeaKTim/SOA-project && cd SOA-project
docker compose up -d --build                  # nginx + 3 gateways + Redis + …
cd scripts && npm install && npm run ws-fanout
```

The `ws-fanout` script opens three sockets for the same craftsman, like three browser tabs. nginx spreads them over the replicas. Then the script creates a booking as a client:

```
socket 0 connected to gateway bc8b917e897b
socket 2 connected to gateway ec7cb5a84ef5
socket 1 connected to gateway d2971c655070

client creates a booking…
socket 2 received: "New booking request"
socket 1 received: "New booking request"
socket 0 received: "New booking request"

PASS: all 3 sockets got the push
```

Each socket is held by a different replica, and all of them get the push. You can also see it in the UI at http://localhost:8080. Log in as Ana and Ion in two separate browser windows, then book Ion as Ana. Hover the bell to see which replica holds your socket, and watch the page footer to see which replica serves your REST calls. They are usually different, and the notification still arrives.

To scale up, run `docker compose up -d --scale gateway=5` and run the script again.

## 5. Pitfalls and production notes

- **Don't build your own pub/sub on top of the adapter.** A common mistake is to make every replica subscribe to a custom Redis channel *and* then call `io.to(room).emit()`. The adapter broadcasts to all replicas again, so the user gets *N* copies. Either emit locally (`io.local.to(room)`) or let the emitter or adapter do all the fan-out, as this project does.
- **Pub/sub is fire-and-forget.** If the user is offline when a message is published, Redis drops it. That's why notification-service **saves every notification to Postgres before pushing it**. The client loads `GET /api/notifications` when it starts and treats the socket only as a fast path. RabbitMQ in front adds acknowledgements and a dead-letter queue, so a crash mid-processing doesn't lose the message either.
- **Redis is now on the critical path.** In production, run Redis with Sentinel or as a managed service. With Redis 7+ Cluster, use the sharded adapter (`createShardedAdapter`), which uses `SSUBSCRIBE` so that messages don't flood every cluster node.
- **Keep the event payload small.** Every message goes to every replica, so a notification should carry an id and a short summary, not a large document.
- **Scale WebSocket capacity separately from requests per second.** Each open socket costs memory on its replica. Watch connections per replica, and use `least_conn` so new sockets go to the least loaded server.

## 6. Summary

| Concern | Solution in this repository |
|---|---|
| Sockets spread over many replicas | Socket.IO **Redis adapter**: every replica sees every broadcast |
| Pushing from a backend service | **Redis emitter** in notification-service, with no HTTP call into the gateways |
| Addressing a user, not a server | Room `user:<id>`, derived from the verified JWT |
| Load balancing long-lived connections | nginx `least_conn` + `Upgrade` headers, WebSocket-only transport so no sticky sessions are needed |
| Not losing messages | Durable store (Postgres) + broker (RabbitMQ), with the socket as a fast path |

The key idea is to **separate *who produces* an event from *where the connection lives*.** Once a shared bus sits between them, the web tier becomes stateless again and can be scaled like any other service.
