# Meșteri — craftsmen marketplace on microservices

Clients find craftsmen (plumbers, electricians, carpenters…), get an instant price quote, and book a job. Craftsmen accept, reject and complete jobs. Both sides get live notifications.

Under the hood: a load-balanced, JWT-secured API gateway in front of 5 microservices. They communicate over REST, a RabbitMQ message broker, a Kafka event stream and an AWS Lambda function. The web app is made of runtime-composed micro-frontends, and everything runs in Docker.

See **[docs/architecture.md](docs/architecture.md)** for the C4 and UML models.

**Tutorial:** [Scaling server-side notifications with Socket.IO and Redis](docs/tutorial-scalable-notifications.md). It uses this repository as its working example.

## Rubric checklist

| Requirement | Where | How to see it |
|---|---|---|
| **Secured REST API** | [`services/gateway`](services/gateway/src/index.ts) | JWT bearer auth (HS256, `iss`/`aud`/`exp` checked), role-based access (`client` / `craftsman`), identity taken only from the token, bcrypt passwords, helmet headers, zod validation, Redis-backed rate limiting (shared across replicas) plus nginx edge rate limiting. `curl localhost:8080/api/craftsmen` → `401` |
| **> 2 internal microservices** | [`services/*`](services) | auth, catalog, booking, notification, analytics, each with its own database, reachable only on the private network |
| **Load balancer** | [`nginx/nginx.conf`](nginx/nginx.conf) | nginx `least_conn` over **3 gateway replicas**. The footer of the web app and `/api/health` show which replica answered |
| **Scalable WebSockets (Redis)** | gateway + notification-service | Socket.IO with `@socket.io/redis-adapter`. notification-service pushes through `@socket.io/redis-emitter`, so a user gets the push whichever replica holds their socket |
| **Message broker (RabbitMQ)** | booking → notification | Topic exchange `notifications`, durable queue, manual ack, prefetch, **dead-letter queue** `notifications.dead`, idempotent consumer |
| **Event streaming (Kafka)** | booking → analytics, catalog | Topic `booking-events` (3 partitions, keyed by booking id). **Two independent consumer groups**. analytics replays from offset 0 and projects idempotently |
| **FaaS** | [`functions/quote-fn`](functions/quote-fn) | Real AWS Lambda handler on the official Lambda image, invoked via the Lambda Invoke API. It deploys unchanged to AWS |
| **Web app with server notifications** | [`frontends/`](frontends) | Bell + toasts update live over WebSocket |
| **Micro-frontend architecture** | shell + `mfe-catalog`, `mfe-bookings`, `mfe-notifications` | Separately built and deployed containers, loaded at runtime as Web Components. Fault-isolated: try `docker compose stop mfe-bookings` |
| **Containers** | [`docker-compose.yml`](docker-compose.yml) | 18 containers, healthchecks, two networks (frontend / backend) |
| **Documentation (UML, C4)** | [`docs/`](docs) | C4 context, container, component and deployment diagrams, plus UML sequence, state and class diagrams. Mermaid + C4-PlantUML |

## Run it

Requirements: Docker Desktop (about 3 GB of RAM for the stack).

```bash
docker compose up -d --build        # first build takes a few minutes
open http://localhost:8080
```

Demo accounts, all with password `demo1234`:

| Email | Role |
|---|---|
| `ana@demo.ro` | client |
| `ion@demo.ro` | craftsman: plumber, București |
| `maria@demo.ro` | craftsman: electrician, Cluj-Napoca |
| `vasile@demo.ro`, `elena@demo.ro`, `george@demo.ro` | craftsmen |

Extra UIs: RabbitMQ management at http://localhost:15672 (`mesteri` / `mesteri`). Kafka UI is available with `docker compose --profile tools up -d kafka-ui`, then http://localhost:8081.

Stop: `docker compose down`. Reset all data: `docker compose down -v`.

## Demo script (≈5 min)

1. **Two windows.** Open a normal window and a private window. Log in as **Ana** (client) in one and **Ion** (plumber) in the other.
2. **Booking + FaaS.** As Ana, open *Find craftsmen* → Ion → **Book**. Change the date to a weekend and tick *urgent*. The price breakdown is recomputed by the Lambda function on every change.
3. **RabbitMQ + WebSockets.** Send the request. Ion's bell lights up immediately and a toast appears. Ion accepts, and Ana gets a toast.
4. **Kafka.** Ion marks the job completed. *Platform stats* updates (analytics consumer group) and Ion's card in the catalog shows `1 job done` (catalog consumer group). Both consumers read the same events independently.
5. **Load balancing.** Watch the footer: the replica id changes as nginx spreads requests. Hover the bell to see which replica holds your WebSocket. It is often a different one from the replica handling your REST calls, and pushes still arrive.
6. **Scaling.** Run `docker compose up -d --scale gateway=5`. nginx picks up the new replicas through DNS re-resolution.
7. **Resilience.** Run `docker compose stop mfe-bookings` and reload: the bookings tab shows a contained error and everything else works. Run `docker compose start mfe-bookings` to restore it.
8. **Security.** Run `curl -i localhost:8080/api/bookings` → `401`. A craftsman token calling `POST /api/bookings` → `403`. A client trying to complete a job → `403` from the state machine.

### Command-line checks

```bash
# load balancing across replicas
for i in 1 2 3 4 5 6; do curl -s localhost:8080/api/health; echo; done

# log in and call the secured API
TOKEN=$(curl -s -XPOST localhost:8080/api/auth/login -H 'Content-Type: application/json' \
  -d '{"email":"ana@demo.ro","password":"demo1234"}' | jq -r .token)
curl -si localhost:8080/api/craftsmen -H "Authorization: Bearer $TOKEN" | grep -i x-cache   # MISS, then HIT

# invoke the function directly through the Lambda API
curl -s -XPOST localhost:9000/2015-03-31/functions/function/invocations \
  -d '{"hourlyRate":80,"hours":3,"scheduledFor":"2026-12-12","urgent":true}'

# watch the event stream
docker compose exec kafka /opt/kafka/bin/kafka-console-consumer.sh \
  --bootstrap-server localhost:9092 --topic booking-events --from-beginning --property print.key=true
```

## REST API (via `http://localhost:8080/api`)

| Method | Path | Auth | Description |
|---|---|---|---|
| GET | `/health` | — | Health check + serving replica id |
| POST | `/auth/register` | — | `{email, name, password, role}` → `{token, user}` |
| POST | `/auth/login` | — | `{email, password}` → `{token, user}` |
| GET | `/me` | any | Current user (from token) |
| GET | `/craftsmen?trade=&city=&q=` | any | Search (cached, `X-Cache` header) |
| GET | `/craftsmen/facets` | any | Available trades and cities |
| GET | `/craftsmen/:id` | any | One profile |
| PUT | `/craftsmen/me` | craftsman | Create or update own profile (invalidates cache) |
| POST | `/quotes` | any | `{craftsmanId, hours, scheduledFor, urgent}` → price (FaaS) |
| POST | `/bookings` | client | Create booking → RabbitMQ notification + Kafka event |
| GET | `/bookings` | any | My bookings (as client) or job requests (as craftsman) |
| GET | `/bookings/:id` | party | One booking (404 if not yours) |
| PATCH | `/bookings/:id/status` | party | `{status}`: ACCEPTED, REJECTED, COMPLETED or CANCELLED (state machine) |
| GET | `/notifications` | any | Latest 50 notifications |
| POST | `/notifications/:id/read`, `/notifications/read-all` | any | Mark read |
| GET | `/stats` | any | Kafka-projected platform statistics |

WebSocket: Socket.IO at `/socket.io`, `transports: ['websocket']`, `auth: { token }`. Events: `hello` `{instance}`, `notification` `{id, title, body, …}`.

## Project layout

```
services/
  gateway/               public API + Socket.IO (Express, TypeScript)
  auth-service/          accounts, JWT
  catalog-service/       craftsman profiles, Redis cache, Kafka consumer
  booking-service/       booking state machine, RabbitMQ + Kafka producer
  notification-service/  RabbitMQ consumer, Socket.IO Redis emitter
  analytics-service/     Kafka consumer → statistics read model
functions/quote-fn/      AWS Lambda pricing function (FaaS)
frontends/
  shell/                 host app (React)
  mfe-catalog/           <mfe-catalog>, <mfe-catalog-profile>
  mfe-bookings/          <mfe-bookings>, <mfe-bookings-stats>
  mfe-notifications/     <mfe-notifications>
nginx/nginx.conf         load balancer / reverse proxy
infra/postgres-init.sql  database-per-service
docs/                    C4 + UML (Mermaid, PlantUML), tutorial
scripts/                 ws-fanout-test: proves cross-replica WebSocket delivery
```

## Developing a micro-frontend without rebuilding everything

With the stack running, `cd frontends/shell && npm install && npm run dev` serves the shell on http://localhost:5173. It proxies `/api`, `/socket.io` and `/mfe` to the stack.

To iterate on a remote, rebuild just that container: `docker compose up -d --build mfe-catalog`. The shell picks it up on the next reload because `remoteEntry.js` is never cached.

## Production notes

The defaults here are for local demos. Before deploying anywhere real:

- Set `JWT_SECRET` (read from the environment or a `.env` file).
- Terminate TLS at nginx.
- Change the RabbitMQ and Postgres credentials.
- Stop publishing the demo ports (`9000`, `15672`).
