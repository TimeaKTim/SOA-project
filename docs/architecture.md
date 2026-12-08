# Meșteri — Architecture

These diagrams are written in Mermaid, which renders on GitHub. The canonical C4 models are also available as C4-PlantUML in [`diagrams/`](diagrams/). Render them with `plantuml docs/diagrams/*.puml` or the PlantUML VS Code extension.

## 1. System context (C4 level 1)

```mermaid
flowchart LR
  client["<b>Client</b><br/>[Person]<br/>Homeowner who needs a job done"]
  craftsman["<b>Craftsman</b><br/>[Person]<br/>Plumber, electrician, carpenter…"]
  mesteri["<b>Meșteri platform</b><br/>[Software System]<br/>Find craftsmen, get instant quotes,<br/>book jobs, receive live updates"]
  lambda["<b>AWS Lambda</b><br/>[External System]<br/>Runs the quote-fn pricing function"]

  client -->|"Searches, books, gets notified<br/>[HTTPS / WSS]"| mesteri
  craftsman -->|"Manages profile, handles jobs<br/>[HTTPS / WSS]"| mesteri
  mesteri -->|"Prices jobs<br/>[Lambda Invoke API]"| lambda

  classDef person fill:#08427b,stroke:#052e56,color:#ffffff
  classDef system fill:#1168bd,stroke:#0b4884,color:#ffffff
  classDef container fill:#438dd5,stroke:#2e6295,color:#ffffff
  classDef store fill:#438dd5,stroke:#2e6295,color:#ffffff
  classDef external fill:#999999,stroke:#6b6b6b,color:#ffffff
  class client,craftsman person
  class mesteri system
  class lambda external
```

## 2. Containers (C4 level 2)

```mermaid
flowchart TB
  user["<b>Client / Craftsman</b><br/>[Person · browser]"]
  nginx["<b>nginx</b><br/>[Load balancer]<br/>least_conn · rate limit"]
  web["<b>Shell + 3 micro-frontends</b><br/>[React · Web Components]"]
  gw["<b>API gateway ×3</b><br/>[Node.js · Express · Socket.IO]<br/>JWT · RBAC · rate limiting"]

  auth["<b>auth-service</b><br/>accounts · JWT"]
  cat["<b>catalog-service</b><br/>profiles · cache"]
  book["<b>booking-service</b><br/>state machine"]
  notif["<b>notification-service</b><br/>real-time push"]
  ana["<b>analytics-service</b><br/>stats read model"]

  fn[["<b>quote-fn</b><br/>[FaaS · AWS Lambda]"]]
  rabbit[("<b>RabbitMQ</b><br/>notifications + DLQ")]
  kafka[("<b>Kafka</b><br/>booking-events")]
  redis[("<b>Redis</b><br/>pub/sub · cache · limits")]
  pg[("<b>PostgreSQL</b><br/>one DB per service")]

  user -->|HTTPS / WSS| nginx
  nginx -->|"/ · /mfe/*"| web
  nginx -->|"/api · /socket.io"| gw
  gw -->|REST| auth & cat & book & notif & ana
  gw <-.->|Socket.IO adapter| redis
  book -->|invoke| fn
  book -->|REST| cat
  book -->|notify.*| rabbit
  book -->|events| kafka
  rabbit -->|consume| notif
  notif -.->|emit to room| redis
  kafka --> ana
  kafka --> cat
  auth & cat & book & notif & ana -.-> pg

  classDef person fill:#08427b,stroke:#052e56,color:#ffffff
  classDef container fill:#438dd5,stroke:#2e6295,color:#ffffff
  classDef store fill:#438dd5,stroke:#2e6295,color:#ffffff
  classDef external fill:#999999,stroke:#6b6b6b,color:#ffffff
  class user person
  class nginx,web,gw,auth,cat,book,notif,ana container
  class fn external
  class rabbit,kafka,redis,pg store
```

analytics-service and catalog-service read Kafka in separate consumer groups. Every service has its own database (`auth`, `catalog`, `booking`, `notification`, `analytics`) in the one Postgres server.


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
  browser(["Browser"]) -->|":8080 (only public port)"| nginx

  subgraph host["«device» Docker host · compose project mesteri"]
    nginx["«container» nginx<br/>joins both networks"]

    subgraph fnet["«network» frontend"]
      fe["«container» ×4<br/>shell · mfe-catalog<br/>mfe-bookings · mfe-notifications"]
    end

    subgraph bnet["«network» backend · not reachable from outside"]
      gws["«container» ×3<br/>gateway"]
      svcs["«container» ×5<br/>auth · catalog · booking<br/>notification · analytics"]
      fn["«container»<br/>quote-fn (Lambda RIE)"]
      pg[("postgres<br/>«volume» pgdata")]
      redis[("redis")]
      rabbit[("rabbitmq")]
      kafka[("kafka · KRaft")]
    end
  end

  nginx --> fe
  nginx --> gws
  gws --> svcs
  gws --> redis
  svcs --> fn
  svcs --> pg
  svcs --> rabbit
  svcs --> kafka
```

Only nginx (`8080`) is published, plus the demo ports for the RabbitMQ UI (`15672`), direct function invocation (`9000`) and the optional Kafka UI (`8081`). No microservice is reachable from outside.

## 5. Sequence: client books a craftsman (UML)

### 5a. Synchronous request path

```mermaid
sequenceDiagram
  autonumber
  actor C as Client
  participant G as gateway
  participant B as booking-service
  participant CAT as catalog-service
  participant F as quote-fn (Lambda)
  participant R as RabbitMQ
  participant K as Kafka

  C->>G: POST /api/bookings (Bearer JWT) via nginx
  G->>G: verify JWT, require role = client
  G->>B: POST /bookings (clientId from token)
  B->>CAT: GET /craftsmen/:id
  CAT-->>B: profile (from Redis cache or DB)
  B->>F: Invoke {hourlyRate, hours, date, urgent}
  F-->>B: quote
  B->>B: INSERT booking (PENDING)
  B-)R: publish notify.booking_created
  B-)K: produce BookingCreated (key = bookingId)
  B-->>G: 201 Created
  G-->>C: 201 Created
```

### 5b. Sequence: what happens asynchronously (UML)

```mermaid
sequenceDiagram
  autonumber
  participant R as RabbitMQ
  participant NS as notification-service
  participant RD as Redis
  participant G2 as gateway (any replica)
  actor M as Craftsman
  participant K as Kafka
  participant A as analytics-service
  participant CAT as catalog-service

  R-)NS: deliver notify.booking_created
  NS->>NS: INSERT notification (idempotent by id)
  NS-)RD: emit "notification" to room user:<id>
  RD-)G2: adapter pub/sub reaches every replica
  G2-)M: WebSocket push (toast, list refresh)
  NS-->>R: ack (or nack → dead-letter queue)
  par independent consumer groups
    K-)A: BookingCreated
    A->>A: update counters (exactly once per eventId)
  and
    K-)CAT: BookingStatusChanged (COMPLETED)
    CAT->>CAT: jobs_done + 1, invalidate cache
  end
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
  ProcessedEvent ..> Counter : projected into
```

References across databases are **logical only**: services share ids, never tables. They denormalise the data they need, so booking-service stores `craftsman_name`, `trade` and `city` when it creates a booking.

## 8. Micro-frontend composition

```mermaid
flowchart LR
  shell["<b>Shell</b><br/>auth session · layout<br/>routing · design tokens"]
  c["<b>mfe-catalog</b><br/>#lt;mfe-catalog#gt;<br/>#lt;mfe-catalog-profile#gt;"]
  b["<b>mfe-bookings</b><br/>#lt;mfe-bookings#gt;<br/>#lt;mfe-bookings-stats#gt;"]
  n["<b>mfe-notifications</b><br/>#lt;mfe-notifications#gt;"]
  bus(("window<br/>CustomEvents"))

  shell -->|"import /mfe/catalog/remoteEntry.js"| c
  shell -->|"import /mfe/bookings/remoteEntry.js"| b
  shell -->|"import /mfe/notifications/remoteEntry.js"| n
  c -.->|booking-created| bus
  n -.->|notification| bus
  bus -.->|refresh| b
```

Remotes talk to each other and to the shell only through `window` events. `mesteri:navigate` and `mesteri:unauthorized` go from any remote to the shell.

- **Contract:** each MFE exposes custom elements and receives `token` and `user` as attributes. MFEs communicate only through `window` CustomEvents, never by importing each other.
- **Independent deployment:** each MFE has its own `package.json`, build and nginx container. `remoteEntry.js` is served with `Cache-Control: no-cache`, so a redeploy takes effect on the next page load without rebuilding the shell.
- **Fault isolation:** if a remote fails to load, only its slot shows an error and the rest of the app keeps working. You can try this with `docker compose stop mfe-bookings`.
