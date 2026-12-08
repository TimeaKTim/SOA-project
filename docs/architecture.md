# Meșteri — Architecture

These diagrams are written in Mermaid, which renders on GitHub. The canonical C4 models are also available as C4-PlantUML in [`diagrams/`](diagrams/). Render them with `plantuml docs/diagrams/*.puml` or the PlantUML VS Code extension.

## 1. System context (C4 level 1)

```mermaid
C4Context
  title Meșteri — System Context
  Person(client, "Client", "Homeowner who needs a job done")
  Person(craftsman, "Craftsman", "Offers trade services")
  System(mesteri, "Meșteri platform", "Find craftsmen, get instant quotes, book jobs, live updates")
  System_Ext(lambda, "AWS Lambda", "Runs quote-fn in production")
  Rel(client, mesteri, "Searches, books, gets notified", "HTTPS/WSS")
  Rel(craftsman, mesteri, "Manages profile, handles jobs", "HTTPS/WSS")
  Rel(mesteri, lambda, "Prices jobs", "Invoke API")
```

## 2. Containers (C4 level 2)

```mermaid
flowchart TB
  user([Client / Craftsman<br/>browser])

  subgraph edge[Edge]
    nginx[nginx<br/><i>load balancer · reverse proxy · rate limit</i>]
  end

  subgraph fe[Micro-frontends · each its own container]
    shell[App shell<br/><i>React</i>]
    mfeCat[mfe-catalog<br/><i>Web Component</i>]
    mfeBook[mfe-bookings<br/><i>Web Component</i>]
    mfeNot[mfe-notifications<br/><i>Web Component</i>]
  end

  subgraph web[Web server · scaled ×3]
    gw1[gateway #1]
    gw2[gateway #2]
    gw3[gateway #3]
  end

  subgraph ms[Microservices]
    auth[auth-service]
    cat[catalog-service]
    book[booking-service]
    notif[notification-service]
    ana[analytics-service]
    fn[[quote-fn<br/><i>FaaS · AWS Lambda</i>]]
  end

  subgraph infra[Infrastructure]
    rabbit[(RabbitMQ<br/>notifications exchange + DLQ)]
    kafka[(Kafka<br/>booking-events)]
    redis[(Redis<br/>Socket.IO adapter · cache · rate limits)]
    pg[(PostgreSQL<br/>db per service)]
  end

  user -->|HTTPS / WSS| nginx
  nginx -->|/| shell
  nginx -->|/mfe/*| mfeCat & mfeBook & mfeNot
  nginx -->|/api · /socket.io<br/>least_conn| gw1 & gw2 & gw3
  gw1 & gw2 & gw3 -->|REST| auth & cat & book & notif & ana
  gw1 & gw2 & gw3 <-->|pub/sub| redis
  book -->|REST| cat
  book -->|invoke| fn
  book -->|notify.*| rabbit --> notif
  book -->|events| kafka
  kafka -->|group analytics-service| ana
  kafka -->|group catalog-service| cat
  notif -->|emit to room| redis
  cat --> redis
  auth & cat & book & notif & ana --> pg
```

| Container | Responsibility | Rubric item |
|---|---|---|
| **nginx** | Single entry point. `least_conn` load balancing over the gateway replicas, WebSocket upgrade, edge rate limiting, security headers | Load balancer |
| **gateway** ×3 | Public REST API. Validates JWTs, enforces roles, applies Redis-backed rate limits and orchestrates internal services. Hosts Socket.IO | Secured REST API, web server |
| **auth-service** | Accounts with bcrypt password hashes. Issues JWTs (HS256, `iss`/`aud`/`exp`) | Microservice |
| **catalog-service** | Craftsman profiles with Redis cache-aside reads. Consumes Kafka to update `jobsDone` | Microservice |
| **booking-service** | Booking state machine. Calls catalog (REST) and quote-fn (FaaS), sends commands to RabbitMQ and publishes events to Kafka | Microservice |
| **notification-service** | Consumes RabbitMQ, persists notifications and pushes them to users via the Socket.IO Redis emitter | Message broker |
| **analytics-service** | Kafka consumer group that projects `booking-events` into statistics, idempotently | Event streaming |
| **quote-fn** | Stateless AWS Lambda function that prices a job | FaaS |
| **Redis** | Socket.IO adapter (scalable WebSockets), catalog cache, shared rate-limit counters | Scalable web sockets |
| **shell + 3 MFEs** | Runtime-composed micro-frontends, each built and deployed separately | Micro-frontends |

### Why both RabbitMQ and Kafka?

They solve different problems:

- **RabbitMQ: commands to one consumer.** "Notify user 7 about X" must be handled exactly once by the notification service. It needs acknowledgements, redelivery, and a **dead-letter queue** (`notifications.dead`) for poison messages.
- **Kafka: facts for many consumers.** `BookingCreated` / `BookingStatusChanged` are appended to a durable, replayable log. Any number of consumer groups read it independently: analytics builds statistics and catalog updates `jobsDone`. A new consumer (for example, a future recommendation service) can replay history from offset 0. Messages are keyed by `bookingId`, so all events of one booking stay ordered on one partition.

## 3. Components of the API gateway (C4 level 3)

```mermaid
flowchart LR
  nginx[nginx] --> helmet[helmet<br/>security headers]
  helmet --> rl[Rate limiter<br/>RedisStore]
  rl --> authn["authenticate()<br/>JWT verify"]
  authn --> rbac["requireRole()"]
  rbac --> router[API router<br/>/api/*]
  router --> client[Service client<br/>fetch + timeout]
  client --> svcs[(internal services)]
  rl -.-> redis[(Redis)]
  nginx -->|upgrade| ws[Socket.IO server<br/>JWT handshake · rooms]
  ws <-.-> redis
```

Identity never comes from the request body. The gateway takes `userId`, `role` and `name` from the verified token and passes them to the internal services. The internal services are reachable only on the private `backend` network.

## 4. Deployment (UML deployment diagram)

```mermaid
flowchart TB
  browser((Browser)) -->|:8080| nginx
  subgraph host["Docker host · compose project mesteri"]
    nginx[nginx]
    subgraph fnet["network: frontend"]
      shell[shell]
      mfecat[mfe-catalog]
      mfebook[mfe-bookings]
      mfenot[mfe-notifications]
    end
    subgraph bnet["network: backend"]
      gw1[gateway-1]
      gw2[gateway-2]
      gw3[gateway-3]
      svc["auth · catalog · booking<br/>notification · analytics"]
      fn[quote-fn]
      pg[("postgres<br/>volume pgdata")]
      redis[(redis)]
      rabbit[(rabbitmq)]
      kafka[("kafka (KRaft)")]
    end
    nginx --> shell & mfecat & mfebook & mfenot
    nginx --> gw1 & gw2 & gw3
  end
```

Only nginx (`8080`) is published, plus the demo ports for the RabbitMQ UI (`15672`), direct function invocation (`9000`) and the optional Kafka UI (`8081`). No microservice is reachable from outside.

## 5. Sequence: client books a craftsman (UML)

```mermaid
sequenceDiagram
  autonumber
  actor C as Client (mfe-catalog)
  participant N as nginx
  participant G as gateway (any replica)
  participant B as booking-service
  participant CAT as catalog-service
  participant F as quote-fn (Lambda)
  participant R as RabbitMQ
  participant K as Kafka
  participant NS as notification-service
  participant RD as Redis
  participant G2 as gateway (replica holding craftsman's socket)
  actor M as Craftsman (mfe-notifications)

  C->>N: POST /api/bookings (Bearer JWT)
  N->>G: least_conn
  G->>G: verify JWT, require role=client
  G->>B: POST /bookings {…, clientId from token}
  B->>CAT: GET /craftsmen/:id
  CAT-->>B: profile (Redis HIT/MISS)
  B->>F: Invoke {hourlyRate, hours, date, urgent}
  F-->>B: {statusCode:200, body: quote}
  B->>B: INSERT booking (PENDING)
  B-)R: publish notify.booking_created
  B-)K: produce BookingCreated (key=bookingId)
  B-->>G: 201 booking
  G-->>C: 201 booking
  R-)NS: deliver (ack / nack→DLQ)
  NS->>NS: INSERT notification (idempotent by id)
  NS-)RD: emit "notification" to room user:<craftsmanId>
  RD-)G2: adapter pub/sub
  G2-)M: WebSocket push → toast + refresh
  K-)K: analytics-service & catalog-service consume independently
```

## 6. Booking lifecycle (UML state diagram)

```mermaid
stateDiagram-v2
  [*] --> PENDING: client creates
  PENDING --> ACCEPTED: craftsman accepts
  PENDING --> REJECTED: craftsman rejects
  PENDING --> CANCELLED: client cancels
  ACCEPTED --> COMPLETED: craftsman completes
  ACCEPTED --> CANCELLED: client cancels
  REJECTED --> [*]
  CANCELLED --> [*]
  COMPLETED --> [*]
```

Each transition runs in a transaction with `SELECT … FOR UPDATE`. It notifies the other party (RabbitMQ) and emits a `BookingStatusChanged` event (Kafka).

## 7. Data model (UML class diagram, one database per service)

```mermaid
classDiagram
  direction LR
  class User {
    <<auth db>>
    id: int
    email: string
    name: string
    role: string
    password_hash: string
  }
  class Craftsman {
    <<catalog db>>
    user_id: int
    trade, city: string
    hourly_rate: decimal
    bio: string
    rating: decimal
    jobs_done: int
  }
  class Booking {
    <<booking db>>
    id: int
    client_id, craftsman_id: int
    scheduled_for: date
    hours: decimal
    urgent: bool
    estimate: jsonb
    status: Status
  }
  class Notification {
    <<notification db>>
    id: uuid
    user_id: int
    type, title, body: string
    read: bool
  }
  class ProcessedEvent {
    <<analytics db>>
    event_id: uuid
    type: string
    payload: jsonb
  }
  class Counter {
    <<analytics db>>
    dimension, key: string
    value: decimal
  }
  User "1" -- "0..1" Craftsman : user_id (logical ref)
  User "1" -- "*" Booking : client_id / craftsman_id
  User "1" -- "*" Notification
  Booking ..> ProcessedEvent : events via Kafka
```

References across databases are **logical only**: services share ids, never tables. They denormalise the data they need, so booking-service stores `craftsman_name`, `trade` and `city` when it creates a booking.

## 8. Micro-frontend composition

```mermaid
flowchart LR
  subgraph browser[Browser]
    shell[Shell<br/>owns: auth session, layout, routing, design tokens]
    shell -->|"import('/mfe/catalog/remoteEntry.js')"| c["&lt;mfe-catalog&gt;<br/>&lt;mfe-catalog-profile&gt;"]
    shell -->|"import('/mfe/bookings/remoteEntry.js')"| b["&lt;mfe-bookings&gt;<br/>&lt;mfe-bookings-stats&gt;"]
    shell -->|"import('/mfe/notifications/remoteEntry.js')"| n["&lt;mfe-notifications&gt;"]
    c -. "mesteri:booking-created<br/>mesteri:navigate" .-> bus((window events))
    n -. "mesteri:notification" .-> bus
    bus -.-> b
    bus -.-> shell
  end
```

- **Contract:** each MFE exposes custom elements and receives `token` and `user` as attributes. MFEs communicate only through `window` CustomEvents, never by importing each other.
- **Independent deployment:** each MFE has its own `package.json`, build and nginx container. `remoteEntry.js` is served with `Cache-Control: no-cache`, so a redeploy takes effect on the next page load without rebuilding the shell.
- **Fault isolation:** if a remote fails to load, only its slot shows an error and the rest of the app keeps working. You can try this with `docker compose stop mfe-bookings`.
