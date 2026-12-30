export const systemDesign = [
  {
    question: "Scalability, performance, latency, throughput, availability — fundamentals",
    difficulty: 'Hard',
    answer: `These five terms define system goals and are often confused. Performance is how fast a single request completes — measured by latency (response time). Throughput is how many requests per second (RPS/QPS) the system can handle. Scalability is the ability to maintain performance as load grows by adding resources (vertical/horizontal). Availability is the percentage of time the system is up and serving successfully (99.9% = ~8.7 hours downtime/year). A system can be fast but not scalable (single big server breaks at 10x load), or scalable but slow (can handle millions of users but each sees 5s response). Design always balances these with cost — you pick the tradeoffs per SLA.`,
    hinglish: `System design ka vocabulary yeh hai — har interview me pehla question iske around hota hai.

**Performance — single request speed:**
Kitni jaldi ek request complete hoti hai. Measured in latency.

**Latency — time to serve one request:**
- **p50 (median)**: Half users faster, half slower.
- **p95**: 95% users faster — "most users ka experience".
- **p99**: 99% users faster — tail latency (slow outliers).
- **p99.9**: Worst-case users.

Averages mat dekho — tail latency drives UX. 100ms avg lekin p99 = 3s matlab 1% users ko 3 second wait.

**Throughput — RPS/QPS:**
Per second kitni requests handle. Measured in:
- **RPS** — Requests Per Second.
- **QPS** — Queries Per Second (DB me).
- **TPS** — Transactions Per Second.

Trade-off:
- Batching → high throughput, high latency (requests wait in batch).
- Single-request → low latency, lower throughput.

**Scalability — load badhne pe perform karte rehna:**
10 users work karo, 10 million bhi karo — bina rewrite ke resources add karke scale.
- **Vertical** — bigger machine (CPU/RAM++).
- **Horizontal** — more machines.

**Availability — uptime %:**
| Availability | Downtime/year |
|--------------|---------------|
| 99% ("two nines") | ~3.65 days |
| 99.9% ("three nines") | ~8.76 hours |
| 99.99% ("four nines") | ~52 minutes |
| 99.999% ("five nines") | ~5 minutes |

Nines badhne pe cost exponential — 99.99% kaafi apps ke liye realistic.

**Reliability vs availability:**
- **Available**: responding to requests.
- **Reliable**: responding **correctly** without errors/data loss.

System up ho but wrong data return kare → available but unreliable.

**Example — e-commerce checkout:**
- Performance goal: p95 latency < 300ms.
- Throughput goal: 5,000 RPS peak Black Friday.
- Scalability: 10x headroom via horizontal scale.
- Availability: 99.95% SLO (<4.4 hours downtime/year).
- Reliability: 0.01% error rate maximum.

**Capacity planning inputs:**
1. Expected peak RPS.
2. Read:write ratio.
3. Average payload size.
4. Storage growth rate.
5. Peak-to-average ratio (e.g., 3x spike).
6. Target latency percentile.

Multiply with safety margin (1.5-2x) for failures.

**SLI/SLO/SLA:**
- **SLI** — Service Level Indicator — measured metric (latency, error rate).
- **SLO** — Service Level Objective — target (p95 < 200ms, 99.9% availability).
- **SLA** — Service Level Agreement — external commitment with penalties.

**Common interview mistake:**
"System is fast" — specify: for what workload, at what percentile. "p95 latency < 200ms at 1000 RPS" — concrete.

**Interview answer:**
"Performance kitni jaldi ek request complete hoti hai — latency. Throughput per-second request count — RPS/QPS. Dono measure karte waqt tail percentiles dekhta hu, p99 user experience drive karta hai, averages mislead karte hain. Scalability load badhne pe perform karte rehna — horizontal scaling preferred modern cloud-native apps me. Availability uptime % — 99.9% ~8 hours downtime/year, 99.99% ~52 min. Reliability alag concept — up hona vs correct response dena. Design me trade-off clear rakhta hu: SLI indicators measure karte hain, SLO target set, SLA external promise with penalties. Capacity planning me peak RPS, read:write ratio, payload size, peak-to-average factor, aur 1.5-2x safety margin include karta hu."`,
    example: `// Measuring latency percentiles
const latencies = [];
function instrument(name, fn) {
  return async (...args) => {
    const start = Date.now();
    try {
      return await fn(...args);
    } finally {
      latencies.push(Date.now() - start);
    }
  };
}

function percentile(arr, p) {
  const sorted = [...arr].sort((a, b) => a - b);
  return sorted[Math.floor((sorted.length - 1) * p)];
}

// Report
console.log({
  p50: percentile(latencies, 0.5),
  p95: percentile(latencies, 0.95),
  p99: percentile(latencies, 0.99),
  rps: latencies.length / windowSeconds,
});

// Capacity calc example
// Expected: 500 RPS average, 3x peak = 1500 RPS
// Each request: 20ms CPU, 100ms total with I/O
// One server handles ~100 RPS at p95 < 200ms
// Need: ceil(1500 / 100) * 1.5 safety = 23 servers

// Availability math
// Dependency on 2 services each 99.9% available
// Combined = 0.999 * 0.999 = 0.998 = 99.8% (worse than either)
// Add redundancy to recover`,
  },
  {
    question: "Horizontal vs vertical scaling, load balancer, stateless services",
    difficulty: 'Hard',
    answer: `Vertical scaling (scale up) means adding resources — CPU, RAM, disk — to one machine; easy and cheap at small scale but has a hard ceiling and creates a single point of failure. Horizontal scaling (scale out) means adding more machines behind a load balancer that distributes traffic; harder to design (state, consistency, coordination) but nearly unlimited headroom and fault-tolerant. Load balancer sits in front of multiple backend instances, routes requests (round-robin, least connections, consistent hash) and runs health checks to skip bad nodes. The service must be stateless for horizontal scaling to work: no session memory, local files, or in-process cache on individual instances — put state in a shared store (DB, Redis) so any instance can serve any request.`,
    hinglish: `Scaling strategy aur load balancing modern architecture ka foundation hai.

**Vertical scaling (scale up):**
Ek machine ko bigger karo:
- 4 core → 32 core CPU.
- 16 GB → 256 GB RAM.
- HDD → NVMe SSD.

Pros:
- Simple — code change nahi karna.
- Low latency — single machine, no network hop.

Cons:
- Hardware ceiling — biggest cloud instance bhi finite.
- Single point of failure (SPOF).
- Expensive per unit at top end.
- Downtime for upgrade.

**Horizontal scaling (scale out):**
Multiple machines, work split karo:
- 1 server → 10 servers behind LB.
- 10 → 100 easily.

Pros:
- Near-infinite scale.
- Fault tolerant — one dies, others take over.
- Rolling deploys possible.
- Commodity hardware cheap.

Cons:
- Complex coordination.
- Network overhead.
- State management hard.

**Load balancer (LB) — essential piece:**

Role:
1. Distribute incoming traffic across backend instances.
2. Health checks — unhealthy nodes se traffic hat jaata hai.
3. TLS termination — SSL cert ek jagah, backends plain HTTP.
4. Rate limiting, DDoS protection, routing.

**Layers:**

**L4 LB (Transport, TCP/UDP):**
- IP + port level — fast, simple.
- Doesn't inspect application data.
- Examples: AWS NLB, HAProxy TCP mode.

**L7 LB (Application, HTTP):**
- Inspects HTTP headers, URLs, cookies.
- Content-based routing (/api → api servers, /static → cdn).
- Examples: AWS ALB, NGINX, Envoy.

**Algorithms:**

**1. Round Robin:**
\\\`\\\`\\\`
Request 1 → Server A
Request 2 → Server B
Request 3 → Server C
Request 4 → Server A (loop)
\\\`\\\`\\\`
Fair distribution, no state knowledge.

**2. Least Connections:**
LB sends to server with fewest active connections. Better for long-lived connections.

**3. Weighted:**
Server A weight 3, B weight 1 → A gets 3x traffic. Useful when instances have different sizes.

**4. Consistent Hashing:**
Hash(request) → always same server. Good for cache locality (user-affinity).

**5. IP Hash:**
Hash(client IP) → same server. Simple sticky session — but doesn't survive IP changes.

**Health checks:**
LB periodically pings backend \\\`/health\\\`:
- 200 OK → healthy, keep sending traffic.
- Timeout or 5xx → mark unhealthy, stop routing.
- After consecutive 200s → mark healthy again.

**Liveness vs readiness:**
- **Liveness**: Should we restart this instance? (process stuck).
- **Readiness**: Is it ready to serve now? (warmed cache, DB connected).

Kubernetes dono separately handle karta hai.

**Stateless services — key for horizontal scaling:**

Stateful service:
\\\`\\\`\\\`js
let sessions = {};  // in-memory

app.post('/login', (req, res) => {
  const sid = uuid();
  sessions[sid] = { user: req.body.user };  // local memory
  res.cookie('sid', sid);
});

app.get('/me', (req, res) => {
  const user = sessions[req.cookies.sid];  // only works on this server!
  res.json(user);
});
\\\`\\\`\\\`

Problem: login server A pe hua, next request server B pe jaaye → session not found. Breaks horizontal scaling.

Stateless service:
\\\`\\\`\\\`js
app.post('/login', async (req, res) => {
  const sid = uuid();
  await redis.set(\\\`session:\\\${sid}\\\`, JSON.stringify({ user: req.body.user }));
  res.cookie('sid', sid);
});

app.get('/me', async (req, res) => {
  const data = await redis.get(\\\`session:\\\${req.cookies.sid}\\\`);
  res.json(JSON.parse(data));
});
\\\`\\\`\\\`

Session Redis me — koi bhi instance handle kar sakta hai.

**Where to put state:**
- **Session store**: Redis, Memcached.
- **User data**: Database.
- **Uploads**: S3/object storage.
- **Cache**: Shared Redis (not local).
- **In-flight work**: Queue (Kafka, SQS).

**Sticky sessions — anti-pattern mostly:**
LB routes same user → same server (via cookie/IP). Enables local session. But:
- Breaks when instance dies.
- Uneven load (some users heavy).
- Deploy rolling restarts kill sessions.

Prefer stateless + shared session store.

**Scaling path typical:**
1. **Start**: single server (monolith + DB on same box).
2. **Add LB**: split API servers, DB remains.
3. **Read replicas**: DB reads scale.
4. **Shard writes**: DB splits.
5. **Cache layer**: Redis in front of DB.
6. **CDN**: Static + cacheable APIs offload.
7. **Microservices**: Per-concern scaling.
8. **Multi-region**: Geographic scale.

**Interview answer:**
"Vertical scaling simple hai — bigger machine — but SPOF aur hardware ceiling. Production horizontal scaling karte hain — multiple instances behind load balancer. L7 LB (ALB, Envoy, NGINX) HTTP-aware routing deti hai, L4 LB (NLB) faster but blind to content. Algorithms me round robin default, least-connections long connections ke liye, consistent hashing cache-affinity ke liye. Health checks liveness aur readiness alag — liveness restart trigger, readiness route pause. Horizontal scale ke liye services stateless hone chahiye — session memory, local files, in-process cache local pe nahi, shared Redis/DB me. Sticky sessions anti-pattern — rolling deploys aur failover tod dete hain. Scaling path: single box → LB + multiple API servers → read replicas → cache → shard → microservices → multi-region."`,
    example: `// Stateless service with shared session store
const redis = require('redis').createClient();

app.post('/login', async (req, res) => {
  const user = await verify(req.body);
  const sid = crypto.randomUUID();
  await redis.setEx(\`session:\${sid}\`, 3600, JSON.stringify(user));
  res.cookie('sid', sid, { httpOnly: true, secure: true });
  res.json({ ok: true });
});

app.get('/me', async (req, res) => {
  const data = await redis.get(\`session:\${req.cookies.sid}\`);
  if (!data) return res.status(401).end();
  res.json(JSON.parse(data));
});

// Health check endpoint for LB
app.get('/health', async (req, res) => {
  try {
    await redis.ping();
    await db.query('SELECT 1');
    res.status(200).json({ status: 'healthy' });
  } catch (e) {
    res.status(503).json({ status: 'unhealthy', error: e.message });
  }
});

// NGINX load balancer config
// upstream api_backend {
//   least_conn;
//   server api-1.internal:3000;
//   server api-2.internal:3000;
//   server api-3.internal:3000;
// }
// server {
//   listen 443 ssl;
//   location / {
//     proxy_pass http://api_backend;
//   }
// }`,
  },
  {
    question: "Caching strategies — read-through, write-through, write-back, CDN",
    difficulty: 'Hard',
    answer: `Caching stores frequently accessed data in a fast layer (memory, CDN) to reduce latency and backend load. Patterns differ by who writes and when: read-through (app reads cache; on miss, cache loads from DB), write-through (writes go to cache and DB synchronously — consistent but slower writes), write-back/write-behind (writes to cache first, DB async later — fast but data-loss risk if cache dies), cache-aside (app manually manages cache; most common). TTLs expire stale data automatically. CDN is a geographically distributed edge cache for static assets (images, JS/CSS), video, and cacheable API responses, reducing latency for global users and origin server load. Cache invalidation is "the hard problem" — stale data causes bugs. Common tools: Redis/Memcached for in-memory, CloudFlare/CloudFront for CDN.`,
    hinglish: `Caching system design ka single biggest performance lever hai. Patterns aur tradeoffs samajhna crucial.

**Why cache:**
- DB query 50ms, cache hit 1ms → 50x speedup.
- DB load 90% reduce (for read-heavy workloads).
- Cost cut (fewer DB servers).

**When to cache:**
- Read-heavy workloads.
- Expensive computations.
- Content that can tolerate some staleness.
- Hot data (same items read many times).

**When NOT to cache:**
- Write-heavy (every update invalidates).
- Unique-per-request data (user-specific, time-sensitive).
- Strong consistency needs (banking).

**Cache patterns:**

**1. Cache-Aside (Lazy Loading) — most common:**

App manages cache:
\\\`\\\`\\\`js
async function getUser(id) {
  // Try cache
  const cached = await redis.get(\\\`user:\\\${id}\\\`);
  if (cached) return JSON.parse(cached);

  // Miss → load from DB
  const user = await db.users.findById(id);

  // Populate cache
  await redis.setEx(\\\`user:\\\${id}\\\`, 3600, JSON.stringify(user));
  return user;
}

async function updateUser(id, data) {
  await db.users.update(id, data);
  await redis.del(\\\`user:\\\${id}\\\`);  // invalidate
}
\\\`\\\`\\\`

Pros: simple, cache failures don't break reads.
Cons: cache miss penalty (first read slow), stale data between update aur invalidation.

**2. Read-Through:**

Cache transparently loads from DB:
\\\`\\\`\\\`js
async function getUser(id) {
  return await cache.get(\\\`user:\\\${id}\\\`, async () => {
    return await db.users.findById(id);
  });
}
\\\`\\\`\\\`

Library handles miss → DB fetch → cache set. App code simpler.

**3. Write-Through:**

Writes go to cache + DB synchronously:
\\\`\\\`\\\`js
async function updateUser(id, data) {
  await db.users.update(id, data);
  await redis.setEx(\\\`user:\\\${id}\\\`, 3600, JSON.stringify(data));
}
\\\`\\\`\\\`

Pros: cache always consistent with DB.
Cons: writes slower (both operations), more cache churn.

**4. Write-Back (Write-Behind):**

Writes go to cache only, DB flush async:
\\\`\\\`\\\`js
async function updateUser(id, data) {
  await redis.set(\\\`user:\\\${id}\\\`, JSON.stringify(data));
  await queue.push({ type: 'update_user', id, data });  // DB write later
}
\\\`\\\`\\\`

Pros: very fast writes, batch DB writes efficient.
Cons: data loss if cache dies before flush. Risky for critical data.

Use case: analytics counters, non-critical state.

**TTL (Time To Live):**
\\\`\\\`\\\`js
redis.setEx('key', 3600, value);  // auto-expire in 1 hour
\\\`\\\`\\\`

Simple invalidation — data refreshes automatically. Pick TTL based on how stale is acceptable:
- Session: 30 min.
- User profile: 1 hour.
- Catalog: 24 hours.
- Stock prices: 5 seconds.

**Cache invalidation — hard problem:**

"There are only two hard things in Computer Science: cache invalidation and naming things." — Phil Karlton.

Strategies:

**1. TTL** (passive):
Simple, no manual tracking — but stale window.

**2. Explicit delete** (active):
On update, \\\`cache.del(key)\\\` immediately.

**3. Versioned keys:**
\\\`\\\`\\\`js
const version = await db.getVersion('users');
await redis.get(\\\`user:v\\\${version}:\\\${id}\\\`);
\\\`\\\`\\\`
Change version → all old keys stale.

**4. Pub/Sub invalidation:**
On update, publish "user:123 invalidated" → all caches subscribe + delete.

**5. Write-through** (as above) — cache stays correct.

**CDN — Content Delivery Network:**

Edge caches globally distributed:
- User in Mumbai hits Mumbai CDN edge.
- US user hits US edge.
- Reduces latency 100ms → 20ms.
- Origin server offloaded.

What to cache at CDN:
- Static assets (images, CSS, JS) — cache-hard (long TTL + versioned filename like \\\`main.a1b2c3.js\\\`).
- Public API responses — vary by cache-control headers.
- HLS/DASH video segments — perfectly cacheable.
- Pre-rendered HTML.

Not at CDN:
- User-specific data.
- Real-time (stock, chat).
- POST/PUT/DELETE responses.

**Cache-Control headers:**
\\\`\\\`\\\`http
Cache-Control: public, max-age=3600, s-maxage=86400
\\\`\\\`\\\`
- \\\`public\\\`: CDN can cache.
- \\\`max-age\\\`: browser cache TTL.
- \\\`s-maxage\\\`: CDN cache TTL (longer).

\\\`\\\`\\\`http
Cache-Control: no-store
\\\`\\\`\\\`
- Never cache (sensitive data).

\\\`\\\`\\\`http
Cache-Control: no-cache, must-revalidate
\\\`\\\`\\\`
- Cache but revalidate on every request (ETag check).

**Cache layers typical setup:**

\\\`\\\`\\\`
Browser cache (max-age)
    ↓
CDN edge cache (s-maxage)
    ↓
Reverse proxy cache (NGINX/Varnish)
    ↓
App memory cache (in-process)
    ↓
Redis/Memcached (shared)
    ↓
Database
\\\`\\\`\\\`

Each layer hit saves downstream work.

**In-memory vs distributed cache:**

**In-memory (within process):**
- LRU cache in Node.js (\\\`lru-cache\\\` npm).
- Fastest (no network).
- Not shared across instances — each pod separate.

**Distributed (Redis, Memcached):**
- Network hop (~1ms).
- Shared across instances.
- Larger capacity.
- Horizontal scaling.

Hybrid common: in-memory for super-hot items (microseconds), Redis for warm items (ms).

**Interview answer:**
"Caching read-heavy workloads me latency + DB load dono reduce karta hai. Patterns me cache-aside most common — app manually cache check, miss pe DB se load aur cache set, update pe invalidate. Read-through transparent — library miss pe DB fetch handle. Write-through writes dono me synchronously — consistent but slower. Write-back cache-first DB-later async — fast but data loss risk if cache dies. CDN edge caches geographically distributed, static assets aur cacheable APIs ke liye — Cache-Control headers se control (max-age browser, s-maxage CDN). TTLs simple invalidation deti hain but stale window, explicit delete active but easy to miss, versioned keys big changes ke liye. Layers: browser → CDN → reverse proxy → app memory → Redis → DB. Har layer hit downstream save. In-memory super fast per-process, Redis shared across instances."`,
    example: `// Cache-aside pattern with error fallback
async function getProduct(id) {
  const key = \`product:\${id}\`;
  try {
    const cached = await redis.get(key);
    if (cached) return JSON.parse(cached);
  } catch (e) {
    // Cache down — fail open, continue to DB
    logger.warn('cache read failed', { err: e });
  }

  const product = await db.products.findById(id);
  if (!product) return null;

  // Don't fail request on cache write error
  redis.setEx(key, 3600, JSON.stringify(product))
    .catch(e => logger.warn('cache write failed', { err: e }));

  return product;
}

async function updateProduct(id, data) {
  await db.products.update(id, data);
  await redis.del(\`product:\${id}\`);  // invalidate
  // Also invalidate CDN if cached there
  await cdn.purge(\`/api/products/\${id}\`);
}

// Multi-layer cache in Express
const LRU = require('lru-cache');
const memory = new LRU({ max: 1000, ttl: 60 * 1000 });  // 1 min

async function getUserCached(id) {
  const key = \`user:\${id}\`;

  // L1 — process memory
  const m = memory.get(key);
  if (m) return m;

  // L2 — Redis
  const r = await redis.get(key);
  if (r) {
    const parsed = JSON.parse(r);
    memory.set(key, parsed);
    return parsed;
  }

  // L3 — DB
  const user = await db.users.findById(id);
  memory.set(key, user);
  await redis.setEx(key, 3600, JSON.stringify(user));
  return user;
}`,
  },
  {
    question: "Cache stampede, thundering herd, cache penetration — solutions",
    difficulty: 'Medium',
    answer: `When caching goes wrong at scale, three patterns commonly cause outages. Cache stampede/thundering herd: a hot cache entry expires and thousands of simultaneous requests all miss and hit the DB in parallel, crushing it. Fix with single-flight/request coalescing (first miss fetches, others wait), stale-while-revalidate (serve stale while refreshing in background), jittered TTLs, or probabilistic early expiration. Cache penetration: requests for non-existent keys (attacker or bug) skip cache every time and hammer DB. Fix with negative caching (cache "not found" with short TTL) or Bloom filters (probabilistic check if key possibly exists before DB hit). Hot key problem: one key gets so much traffic that one node/shard melts — fix by key splitting (user:123:a, user:123:b), replicating hot keys, or in-process cache.`,
    hinglish: `Cache aur distributed systems ke classic failure patterns — production incidents ki frequent wajah.

**1. Thundering Herd / Cache Stampede:**

Scenario:
- Popular post ka cache entry TTL expire.
- Same moment pe 10,000 users request karte hain.
- Sab cache miss → sab DB pe jaate hain simultaneously.
- DB overload, latency spike, may crash.

Visual:
\\\`\\\`\\\`
T=0:     Cache hit, DB idle, happy
T=10:    TTL expires
T=10.01: 10,000 requests → 10,000 DB queries (same query!)
T=10.5:  DB CPU 100%, queue builds up
T=11:    DB OOM or timeout
T=12:    Cascading failure
\\\`\\\`\\\`

**Solutions:**

**a. Single-flight / Request Coalescing:**
First request pe lock lo, others wait.
\\\`\\\`\\\`js
const inflight = new Map();

async function getWithCoalescing(key, fetchFn) {
  const cached = await redis.get(key);
  if (cached) return JSON.parse(cached);

  // Already fetching? Wait for it
  if (inflight.has(key)) return inflight.get(key);

  // Start fetch, store promise
  const promise = (async () => {
    try {
      const data = await fetchFn();
      await redis.setEx(key, 3600, JSON.stringify(data));
      return data;
    } finally {
      inflight.delete(key);
    }
  })();

  inflight.set(key, promise);
  return promise;
}
\\\`\\\`\\\`

Single DB query serves 10,000 requests. Other common: Go's \\\`singleflight\\\`, Node \\\`p-memoize\\\`.

**b. Stale-While-Revalidate (SWR):**
Serve stale data immediately, refresh in background:
\\\`\\\`\\\`js
async function getSWR(key, fetchFn, maxAge, staleAge) {
  const entry = await redis.get(key);
  if (entry) {
    const { data, cachedAt } = JSON.parse(entry);
    const age = Date.now() - cachedAt;

    if (age < maxAge) return data;  // fresh

    if (age < staleAge) {
      // Stale but usable — refresh in background
      refreshInBackground(key, fetchFn);
      return data;
    }
  }

  // Missing or too stale
  const fresh = await fetchFn();
  await redis.set(key, JSON.stringify({ data: fresh, cachedAt: Date.now() }));
  return fresh;
}
\\\`\\\`\\\`

Users never wait for refresh. HTTP header: \\\`Cache-Control: max-age=60, stale-while-revalidate=3600\\\`.

**c. Jittered TTLs:**
Fixed TTL = synchronized expiration = thundering herd.
\\\`\\\`\\\`js
const ttl = 3600 + Math.floor(Math.random() * 600); // 1h ± 10min
redis.setEx(key, ttl, value);
\\\`\\\`\\\`

Keys expire gradually, not all at once.

**d. Probabilistic Early Expiration:**
Approach refresh slightly before expiry probabilistically:
\\\`\\\`\\\`js
function shouldRefreshEarly(timeToExpire, computeTime) {
  const r = -Math.log(Math.random()) * computeTime;
  return timeToExpire < r;
}
\\\`\\\`\\\`

High-traffic keys refresh slightly early, low-traffic wait for expiry.

**2. Cache Penetration:**

Scenario:
- Requests for IDs that don't exist in DB.
- Cache miss → DB query → null.
- Nothing to cache → every request hits DB.

Example attacks:
- Attacker iterates fake IDs: \\\`/user/1, /user/2, ..., /user/9999999\\\`.
- Bug sending wrong IDs from client.

**Solutions:**

**a. Negative Caching:**
Cache "not found" with short TTL:
\\\`\\\`\\\`js
async function getUser(id) {
  const key = \\\`user:\\\${id}\\\`;
  const cached = await redis.get(key);
  if (cached === 'NULL') return null;
  if (cached) return JSON.parse(cached);

  const user = await db.users.findById(id);
  if (!user) {
    await redis.setEx(key, 60, 'NULL');  // cache null for 60s
    return null;
  }

  await redis.setEx(key, 3600, JSON.stringify(user));
  return user;
}
\\\`\\\`\\\`

Short TTL (minutes) — if user later created, cache refresh.

**b. Bloom Filters:**
Probabilistic "is key possibly in DB" check:
- Yes → maybe, check DB.
- No → definitely not, return null without DB query.

\\\`\\\`\\\`js
const RedisBloom = require('redisbloom');
const bloom = new RedisBloom(redis);

await bloom.add('users', userId);  // on user create

// On read
const maybeExists = await bloom.exists('users', queriedId);
if (!maybeExists) return null;  // skip DB entirely
\\\`\\\`\\\`

Trade-off: false positives (say yes when actually no) possible, but no false negatives.

**c. Input validation:**
Reject obviously invalid IDs (non-UUID, out of range) before DB:
\\\`\\\`\\\`js
if (!isValidUUID(id)) return res.status(400).end();
\\\`\\\`\\\`

**d. Rate limiting:**
Suspicious pattern (many 404s from same IP) → rate limit.

**3. Hot Key Problem:**

Scenario:
- One key gets 50% of all traffic (celebrity post, trending item).
- Falls on one Redis shard → that shard CPU 100%.
- Users see slow responses even for other keys.

**Solutions:**

**a. Key Splitting (Shard a Hot Key):**
\\\`\\\`\\\`js
// Instead of: counter:total
// Use: counter:total:0, counter:total:1, ..., counter:total:9
async function increment() {
  const shard = Math.floor(Math.random() * 10);
  await redis.incr(\\\`counter:total:\\\${shard}\\\`);
}

async function getTotal() {
  const shards = await Promise.all(
    Array.from({ length: 10 }, (_, i) => redis.get(\\\`counter:total:\\\${i}\\\`))
  );
  return shards.reduce((a, b) => a + parseInt(b || 0), 0);
}
\\\`\\\`\\\`

Load distributed across shards.

**b. Replicate Hot Keys:**
Copy hot key to multiple Redis nodes, read from random one. Writes become harder.

**c. Local in-process cache:**
Hot items → in Node.js process LRU, bypass Redis entirely:
\\\`\\\`\\\`js
const hotCache = new LRU({ max: 100, ttl: 60 * 1000 });

if (isHot(key)) {
  const local = hotCache.get(key);
  if (local) return local;
}
\\\`\\\`\\\`

**d. Rate limiting per key:**
Limit access to any single key — prevent one key from monopolizing.

**Related: Hot shard problem** in DB — fix with key design (random prefix), re-sharding.

**Monitoring for cache issues:**
- Cache hit rate (<90% investigate).
- Miss latency (p95 shouldn't double).
- Request coalescing count.
- Top keys by QPS (find hot keys).
- Negative cache ratio (penetration signal).

**Interview answer:**
"Cache stampede (thundering herd) hot key expire hone pe hazaar requests same time DB pe jaate hain — single-flight pattern se solve karta hu (first fetch others wait for same promise), stale-while-revalidate background refresh, jittered TTLs taaki simultaneous expiry na ho. Cache penetration non-existent keys ke liye — negative caching (NULL short TTL) ya Bloom filters probabilistic exists check se pehle DB. Hot key problem — one key traffic flood ek shard par — key splitting (counter:1:0 to counter:1:9), replication, local in-process cache, ya rate-limit per key. Monitoring me cache hit rate, miss latency, top keys by QPS, negative cache ratio watch karta hu — hit rate <90% ya sudden stampede investigate. Production me yeh patterns outage ki major wajah hain, especially cache tier scaling independently nahi hoti to badly impact."`,
    example: `// Single-flight with timeout and error handling
const inflight = new Map();

async function singleFlight(key, fn, timeoutMs = 5000) {
  if (inflight.has(key)) return inflight.get(key);

  const promise = Promise.race([
    fn(),
    new Promise((_, reject) =>
      setTimeout(() => reject(new Error('singleflight timeout')), timeoutMs)
    ),
  ]).finally(() => inflight.delete(key));

  inflight.set(key, promise);
  return promise;
}

// Usage
async function getHotArticle(id) {
  const key = \`article:\${id}\`;
  const cached = await redis.get(key);
  if (cached) return JSON.parse(cached);

  return singleFlight(key, async () => {
    const article = await db.articles.findById(id);
    await redis.setEx(key, 3600 + Math.floor(Math.random() * 300), JSON.stringify(article));
    return article;
  });
}

// Negative cache
async function getUser(id) {
  const key = \`user:\${id}\`;
  const cached = await redis.get(key);
  if (cached === 'NULL') return null;
  if (cached) return JSON.parse(cached);

  const user = await db.users.findById(id);
  if (!user) {
    await redis.setEx(key, 60, 'NULL');
    return null;
  }
  await redis.setEx(key, 3600, JSON.stringify(user));
  return user;
}

// Key splitting for hot counter
async function trackPageView(pageId) {
  const shard = Math.floor(Math.random() * 16);
  await redis.hIncrBy(\`views:\${pageId}\`, \`shard:\${shard}\`, 1);
}

async function getPageViews(pageId) {
  const shards = await redis.hGetAll(\`views:\${pageId}\`);
  return Object.values(shards).reduce((sum, v) => sum + parseInt(v || 0), 0);
}`,
  },
  {
    question: "SQL vs NoSQL, indexing basics, pros and cons",
    difficulty: 'Medium',
    answer: `SQL databases (PostgreSQL, MySQL) store structured, relational data with strict schemas, joins, and ACID transactions — ideal for OLTP, complex queries, and strong consistency (banking, e-commerce). NoSQL covers four main types: key-value (Redis, DynamoDB) for simple fast lookups, document (MongoDB) for flexible JSON-like data, wide-column (Cassandra) for massive write throughput and time-series, graph (Neo4j) for highly connected data. NoSQL trades joins/transactions for horizontal scale and flexible schemas. Indexes are B-tree/hash structures that speed up lookups on columns — great for reads but add cost to writes (every insert/update must also update the index) and consume disk. Index the columns you filter/join/sort on; avoid indexing low-cardinality columns (gender, status) which waste space without helping. Always EXPLAIN queries before and after adding indexes.`,
    hinglish: `Data store choice system design ka fundamental decision — galat choice later migration painful.

**SQL (RDBMS):**

Examples: PostgreSQL, MySQL, Oracle, SQL Server.

Properties:
- **Structured schema** — tables, columns, types defined upfront.
- **Relational** — joins across tables (foreign keys).
- **ACID transactions** — atomic, consistent, isolated, durable.
- **Complex queries** — aggregations, subqueries, window functions.
- **Mature** — decades of optimization, tooling, DBAs.

When to use:
- Financial transactions (banking, payments).
- E-commerce (orders, inventory, users).
- Any domain where consistency > scale.
- Reporting with complex queries.

Scaling path:
- Vertical: bigger server (easy, limited).
- Read replicas: scale reads (not writes).
- Sharding: scale writes (hard — cross-shard joins/transactions painful).

**NoSQL — four types:**

**1. Key-Value — Redis, DynamoDB, Memcached:**
Simple \\\`GET(key)\\\`, \\\`SET(key, value)\\\`. Values can be bytes or JSON.

Use cases:
- Session store (sid → user data).
- Cache (user:123 → profile JSON).
- Counters (trending:posts → count).
- Shopping cart (cart:user_id → items array).

Characteristics:
- O(1) access by key.
- No query by value (DynamoDB adds secondary indexes).
- Linear horizontal scale.

**2. Document — MongoDB, CouchDB:**
JSON-like documents in collections. No fixed schema per document.

\\\`\\\`\\\`json
{
  "_id": "123",
  "name": "Rahul",
  "address": { "city": "Mumbai", "pin": 400001 },
  "tags": ["premium", "verified"]
}
\\\`\\\`\\\`

Use cases:
- Content management (articles with varying fields).
- Product catalogs (different attributes per category).
- User profiles with embedded data.

Characteristics:
- Flexible schema (add fields without migration).
- Rich query (find by nested fields, arrays).
- Scale via sharding by shard key.
- Weaker transactions (MongoDB 4+ added multi-document transactions).

**3. Wide-Column — Cassandra, HBase, Bigtable:**
Rows have dynamic columns, grouped into column families.

Use cases:
- Time-series (sensor data, logs).
- High write throughput (analytics ingestion).
- Massive scale (petabytes).

Characteristics:
- Linear write scale.
- Tuned for append-only workloads.
- Query pattern-driven design (know queries upfront).
- Eventual consistency usually.

**4. Graph — Neo4j, Amazon Neptune:**
Nodes + edges with properties.

Use cases:
- Social networks (friends, friends-of-friends).
- Fraud detection (traversing relationships).
- Recommendation engines.
- Knowledge graphs.

Characteristics:
- Fast traversal queries (3-hop joins in RDBMS = painful).
- Specialized query language (Cypher).

**SQL vs NoSQL — decision matrix:**

| Need | SQL | NoSQL |
|------|-----|-------|
| Strong consistency | ✅ | Some (DynamoDB w/ strongly consistent reads) |
| Complex joins | ✅ | ❌ (denormalize) |
| Flexible schema | ❌ (migrations) | ✅ |
| Horizontal scale | Hard | ✅ |
| Transactions across entities | ✅ | Limited |
| High write throughput | Harder | ✅ (Cassandra) |
| Ad-hoc queries | ✅ | Pattern-specific |

**Polyglot persistence:**
Modern apps often use multiple:
- PostgreSQL for orders/users.
- Redis for sessions/cache.
- Elasticsearch for search.
- S3 for files.
- Kafka for events.

**Indexing:**

Index = separate data structure that maps column values → row locations.

Without index:
\\\`\\\`\\\`sql
SELECT * FROM users WHERE email = 'rahul@test.com';
-- Full table scan: 10M rows → slow
\\\`\\\`\\\`

With index:
\\\`\\\`\\\`sql
CREATE INDEX idx_users_email ON users(email);
-- B-tree lookup: O(log n) → fast
\\\`\\\`\\\`

**Types:**
- **B-tree** (default) — equality + range queries.
- **Hash** — equality only, faster for exact match.
- **GIN** (PostgreSQL) — array, JSON, full-text.
- **Spatial** — geo queries.

**Composite index:**
\\\`\\\`\\\`sql
CREATE INDEX idx_orders_user_date ON orders(user_id, created_at);
-- Fast: WHERE user_id = ? AND created_at > ?
-- Fast: WHERE user_id = ?
-- Not helpful: WHERE created_at > ? (user_id missing)
\\\`\\\`\\\`

Order matters — leftmost prefix rule.

**Index tradeoffs:**
- **Reads faster** — targeted lookup.
- **Writes slower** — every insert/update modifies index too.
- **Storage** — 10-30% extra disk per index.
- **Over-indexing** — too many indexes per table slow writes without read benefit.

**EXPLAIN — query plan analysis:**
\\\`\\\`\\\`sql
EXPLAIN SELECT * FROM users WHERE email = 'x@y.com';

-- Seq Scan on users (cost=0.00..1835.00 rows=1)
-- → Full scan, no index used
\\\`\\\`\\\`

After index:
\\\`\\\`\\\`sql
-- Index Scan using idx_users_email on users (cost=0.42..8.44 rows=1)
-- → Index used, way faster
\\\`\\\`\\\`

**Columns to index:**
- WHERE clause columns.
- JOIN columns.
- ORDER BY columns.
- Unique constraints.

**Columns NOT to index:**
- Very low cardinality (gender M/F — doesn't filter much).
- Frequently updated columns (every update rebuilds index).
- Small tables (<1000 rows — full scan fast anyway).

**N+1 query problem — common bug:**
\\\`\\\`\\\`js
const users = await db.query('SELECT * FROM users LIMIT 100');
for (const user of users) {
  user.orders = await db.query('SELECT * FROM orders WHERE user_id = ?', user.id);
}
// 1 + 100 = 101 queries
\\\`\\\`\\\`

Fix:
\\\`\\\`\\\`js
const users = await db.query('SELECT * FROM users LIMIT 100');
const userIds = users.map(u => u.id);
const orders = await db.query('SELECT * FROM orders WHERE user_id IN (?)', [userIds]);
// 2 queries total
\\\`\\\`\\\`

Or JOIN. ORMs have "eager loading" / "with" options.

**Interview answer:**
"SQL databases structured schema, joins, ACID transactions, complex queries — OLTP aur consistency-critical workloads ke liye (banking, e-commerce). NoSQL four types: key-value (Redis/DynamoDB) fast lookups, document (MongoDB) flexible JSON, wide-column (Cassandra) massive writes/time-series, graph (Neo4j) connected data. NoSQL trade joins + strict transactions for horizontal scale aur flexible schema. Polyglot persistence modern — PostgreSQL orders ke liye, Redis sessions, Elasticsearch search, S3 files. Indexes B-tree ya hash structures — reads O(log n) fast karte hain but writes slow (index update overhead) aur storage cost. Composite index leftmost prefix matter karta hai. EXPLAIN query plan analyze karne ke liye zaroori — seq scan vs index scan. Low cardinality columns (gender, status) index mat karo — waste. N+1 common bug — fix with IN clause ya JOIN."`,
    example: `-- PostgreSQL schema with indexes
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) UNIQUE NOT NULL,  -- unique = auto index
  name VARCHAR(100),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_users_created_at ON users(created_at);

-- Composite index for common query pattern
CREATE TABLE orders (
  id UUID PRIMARY KEY,
  user_id UUID REFERENCES users(id),
  status VARCHAR(20),
  amount DECIMAL(10, 2),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_orders_user_status ON orders(user_id, status);
-- Fast: WHERE user_id = ? AND status = 'pending'
-- Fast: WHERE user_id = ?
-- Not helpful: WHERE status = 'pending' alone

EXPLAIN ANALYZE
SELECT * FROM orders WHERE user_id = 'abc' AND status = 'pending';
-- Look for: Index Scan using idx_orders_user_status

-- MongoDB equivalent
db.orders.createIndex({ user_id: 1, status: 1 });
db.orders.find({ user_id: 'abc', status: 'pending' }).explain('executionStats');

// N+1 fix with IN
async function getUsersWithOrders(userIds) {
  const users = await db.query('SELECT * FROM users WHERE id = ANY($1)', [userIds]);
  const orders = await db.query(
    'SELECT * FROM orders WHERE user_id = ANY($1)',
    [userIds]
  );
  const ordersByUser = new Map();
  for (const o of orders) {
    if (!ordersByUser.has(o.user_id)) ordersByUser.set(o.user_id, []);
    ordersByUser.get(o.user_id).push(o);
  }
  return users.map(u => ({ ...u, orders: ordersByUser.get(u.id) || [] }));
}`,
  },
  {
    question: "Database replication, read/write splitting, replication lag",
    difficulty: 'Hard',
    answer: `Replication copies data to multiple nodes for availability (failover) and scaling reads (replicas). Primary-replica (master-slave): one primary accepts writes, replicas copy asynchronously — reads can be distributed but writes stay on primary. Multi-primary: multiple nodes accept writes (harder — conflict resolution needed). Replication lag is the delay between a write on primary and the update appearing on replicas; async replication is faster but may serve stale data. Read-after-write consistency breaks under lag: user posts a comment, next page load from replica, comment missing — bad UX. Fixes: route critical reads to primary, use session tokens, or pick synchronous replication (slower writes, stronger consistency). Choose replication factor (N) with trade-off: more replicas = higher availability + read scale but more storage and lag.`,
    hinglish: `Replication availability aur read scaling ke liye fundamental — but lag aur consistency issues real.

**Primary-Replica (Master-Slave) Setup:**

\\\`\\\`\\\`
       Writes
         ↓
    ┌────────┐
    │ Primary│
    └───┬────┘
        │ Replication stream
    ┌───┴─────┬─────────┐
    ↓         ↓         ↓
  Replica1  Replica2  Replica3
    ↑         ↑         ↑
       Reads distributed
\\\`\\\`\\\`

Flow:
1. App writes to Primary.
2. Primary writes to its WAL (write-ahead log).
3. Replicas stream WAL and apply changes.
4. App reads from any replica (load balanced).

**Why replicate:**
1. **Availability**: Primary fails → promote replica.
2. **Read scaling**: Distribute read load.
3. **Backup**: Replica for backups (don't impact primary).
4. **Disaster recovery**: Replica in another region.
5. **Analytics**: Dedicated read replica for heavy queries.

**Replication modes:**

**Async (default, common):**
- Primary acks write before replicas confirm.
- Fast writes, low latency.
- Risk: primary dies before replication → data loss.
- Replication lag can be seconds.

**Sync:**
- Primary waits for at least one (or all) replicas to ack.
- Zero data loss in failover.
- Slower writes.
- Replica failure stalls primary.

**Semi-sync:**
- Primary waits for one replica ack, rest async.
- Balance between durability and speed.

**Multi-primary (multi-master):**

\\\`\\\`\\\`
  Writes             Writes
    ↓                   ↓
┌────────┐ <-sync-> ┌────────┐
│Primary1│          │Primary2│
└────────┘          └────────┘
\\\`\\\`\\\`

Any node accepts writes. Example: Cassandra, MySQL multi-master.

Challenges:
- **Conflict resolution** — same row updated on two nodes simultaneously.
  - Last-write-wins (timestamps).
  - CRDTs (automatic merge).
  - Application-level resolution.
- **Latency on cross-node transactions.**

Generally multi-primary rare in RDBMS, common in NoSQL (Cassandra, DynamoDB global tables).

**Read/Write Splitting:**

\\\`\\\`\\\`js
class Database {
  constructor(primary, replicas) {
    this.primary = primary;
    this.replicas = replicas;
  }

  async write(query, params) {
    return this.primary.query(query, params);
  }

  async read(query, params) {
    const replica = this.replicas[Math.floor(Math.random() * this.replicas.length)];
    return replica.query(query, params);
  }
}
\\\`\\\`\\\`

ORMs/connection poolers have this built-in (pgBouncer, ProxySQL).

**Replication Lag Problem:**

User flow:
1. User posts comment (write to primary).
2. Primary saves (0ms).
3. Response returned (10ms).
4. Page reloads → read from replica (50ms).
5. Replica hasn't received update yet (lag 200ms).
6. Comment missing from list — user confused.

**Lag causes:**
- Slow replica hardware.
- Large transactions.
- Network latency between primary and replica.
- Replica catching up after restart.

**Solutions for read-after-write consistency:**

**1. Route writes + subsequent reads to primary:**
\\\`\\\`\\\`js
async function createCommentAndRead(userId, data) {
  const comment = await db.primary.insert('comments', data);
  // Read from primary for this session for next N seconds
  const comments = await db.primary.select('comments', { postId: data.postId });
  return comments;
}
\\\`\\\`\\\`

**2. Sticky to primary for recent writes (session):**
Mark user session as "recently wrote" for 5 seconds; during this, reads go to primary.

**3. GTID / Log position tracking:**
After write, note GTID. Before read, check replica has caught up to that GTID — if not, use primary.

**4. Replication wait:**
\\\`\\\`\\\`sql
INSERT INTO comments ...;
SELECT WAIT_FOR_EXECUTED_GTID_SET('...', timeout);
-- Replica caught up, now safe to read from it
\\\`\\\`\\\`

**5. Monotonic reads:**
User's subsequent reads go to same replica — never "time travel" backwards.

**Monitoring replication lag:**
\\\`\\\`\\\`sql
-- PostgreSQL
SELECT NOW() - pg_last_xact_replay_timestamp() AS lag;

-- MySQL
SHOW SLAVE STATUS\\G
-- Seconds_Behind_Master: 5
\\\`\\\`\\\`

Alert threshold typical: >1 second lag.

**Failover:**

Primary dies → promote replica to primary.

Manual:
1. Stop traffic to old primary.
2. Pick most up-to-date replica.
3. Promote: it starts accepting writes.
4. Reconfigure other replicas to follow new primary.
5. Reroute traffic.

Automated: Orchestrator, Patroni, RDS Multi-AZ.

**Failover gotchas:**
- Split-brain — two primaries accepting writes.
- Fencing — old primary must be stopped before new one up.
- Replication gap — if old primary died mid-write, some data lost.

**Replication factor:**
N replicas:
- 2 (1 primary + 1 replica): basic HA.
- 3 (1 + 2): can lose 1 and still have redundancy.
- 5+ (large systems): heavy read traffic, multi-region.

Trade-off: more replicas = more storage, more replication traffic, more potential lag.

**Cross-region replication:**
Replicate to another region for disaster recovery.

Challenges:
- Latency (100-300ms across continents).
- Bandwidth cost.
- Async almost mandatory (sync too slow).
- RPO (recovery point objective): how much data can we afford to lose in failover?

**Read replica for analytics:**
Heavy OLAP queries can slow primary. Dedicated replica:
\\\`\\\`\\\`
Primary → Transactional reads/writes
Replica1 → App reads
Replica2 → Analytics/reporting (don't send to app)
\\\`\\\`\\\`

**Interview answer:**
"Replication primary se replicas pe data copy karti hai — availability (failover), read scaling, backup, disaster recovery. Async mode common — fast writes but lag risk; sync safer but slow; semi-sync balance. Multi-primary multiple writers allow karta hai but conflict resolution complex (last-write-wins, CRDTs). Read/write splitting ORM/proxy level pe — writes primary, reads replicas. Replication lag read-after-write break karta hai — user comment post kare, replica se read pe missing. Fix: critical flows me primary se read, GTID tracking, ya monotonic reads. Failover automation (Orchestrator, Patroni) necessary — split-brain aur fencing dhyan rakhte hain. Cross-region replication DR ke liye but async aur high latency due to geographic distance. Replication factor 3 typical production — 1 primary + 2 replicas, more replicas lag badhati hain."`,
    example: `// App layer read/write split
class DBClient {
  constructor({ primary, replicas }) {
    this.primary = primary;
    this.replicas = replicas;
    this.recentWrites = new Map(); // sessionId -> timestamp
  }

  async write(query, params, sessionId) {
    const result = await this.primary.query(query, params);
    if (sessionId) {
      this.recentWrites.set(sessionId, Date.now());
    }
    return result;
  }

  async read(query, params, sessionId) {
    // Within 5s of a write? Route to primary
    const recent = this.recentWrites.get(sessionId);
    if (recent && Date.now() - recent < 5000) {
      return this.primary.query(query, params);
    }
    // Otherwise, random replica
    const replica = this.replicas[Math.floor(Math.random() * this.replicas.length)];
    return replica.query(query, params);
  }
}

// Monitoring lag
async function checkReplicationLag() {
  for (const replica of replicas) {
    const result = await replica.query(
      'SELECT EXTRACT(EPOCH FROM (NOW() - pg_last_xact_replay_timestamp())) AS lag_seconds'
    );
    const lag = result.rows[0].lag_seconds;
    if (lag > 2) {
      alert.send(\`Replica \${replica.host} lag: \${lag}s\`);
    }
    metrics.gauge('replication.lag', lag, { replica: replica.host });
  }
}

// PostgreSQL commands
// On primary:
// CREATE REPLICATION SLOT replica1 LOGICAL '...';
//
// On replica:
// standby_mode = 'on'
// primary_conninfo = 'host=primary port=5432 user=replicator'`,
  },
  {
    question: "Sharding, consistent hashing, hot key problem",
    difficulty: 'Hard',
    answer: `Sharding splits a dataset across multiple database nodes so each handles a subset — needed when one node can't hold all data or handle the write/read load. Common strategies: range-based (user IDs 0-1M on shard 1, 1M-2M on shard 2 — simple but creates hot shards for recent data), hash-based (hash(user_id) % N — even distribution but rebalancing is painful when adding nodes), and consistent hashing (minimal rebalancing on add/remove, used by Dynamo/Cassandra/distributed caches). Challenges: cross-shard queries are slow/impossible, distributed transactions are painful, and rebalancing when shards fill. Hot key problem: one key gets 50% of traffic (celebrity user, trending post) and melts one shard — mitigate with key splitting, replication of hot keys, or front-line caching.`,
    hinglish: `Sharding horizontal scaling ka ultimate step for data — but complexity jump bhi huge.

**Why shard:**
- Data > single node storage (100 TB on one machine?).
- Writes > single node capacity.
- Query parallelism needed.

Before sharding: vertical scale, read replicas (both have limits for writes).

**Sharding strategies:**

**1. Range-based sharding:**

\\\`\\\`\\\`
Shard 1: user_id 1 - 1,000,000
Shard 2: user_id 1,000,001 - 2,000,000
Shard 3: user_id 2,000,001 - 3,000,000
\\\`\\\`\\\`

Routing:
\\\`\\\`\\\`js
function pickShard(userId) {
  if (userId <= 1_000_000) return shard1;
  if (userId <= 2_000_000) return shard2;
  return shard3;
}
\\\`\\\`\\\`

Pros:
- Simple to understand.
- Range queries efficient (adjacent IDs on same shard).

Cons:
- **Hot shards** — new users all go to latest shard (sequential IDs).
- Rebalancing hard (move 1M users to new shard).

**2. Hash-based sharding:**

\\\`\\\`\\\`js
function pickShard(userId) {
  return shards[hash(userId) % shards.length];
}
\\\`\\\`\\\`

Pros:
- Even distribution (good hash function).
- Random — no hot shards for sequential writes.

Cons:
- **Rebalancing nightmare** — add 1 shard, hash % changes, ~90% of keys move.
- Range queries expensive (keys scattered across shards).

**3. Consistent Hashing — modern default:**

Problem solved: minimize key movement on topology changes.

How it works:
\\\`\\\`\\\`
Hash space (0 to 2^32-1) visualized as a ring:

               0
         ┌────────┐
       hash         hash
        /            \\
    Shard1          Shard2
      |               |
    hash          hash
        \\            /
         └────────┘
             2^32-1

Key hash falls somewhere on ring — goes to next shard clockwise.
\\\`\\\`\\\`

Add a shard:
- Only keys between it and previous shard move.
- Other keys unaffected.
- 1/N of data moves instead of ~(N-1)/N.

Remove a shard:
- Its keys go to next clockwise shard.
- Others unchanged.

**Virtual nodes (vnodes):**
Each physical shard = multiple virtual nodes on ring.
- Smoother distribution.
- Easier rebalancing.
- Handles heterogeneous hardware (bigger shard = more vnodes).

**Used by:**
- Amazon DynamoDB.
- Cassandra.
- Riak.
- Memcached (with ketama algorithm).
- Service discovery.

**4. Directory-based sharding:**

Lookup service maps key → shard:
\\\`\\\`\\\`js
async function pickShard(userId) {
  const shardId = await directoryService.lookup(userId);
  return shards[shardId];
}
\\\`\\\`\\\`

Pros:
- Flexible routing (migrations easier).
- Supports heterogeneous sharding (different criteria per entity).

Cons:
- Extra hop (lookup latency).
- Directory service is SPOF (needs its own replication).

**Challenges with sharding:**

**1. Cross-shard queries:**

Finding all orders > $100:
\\\`\\\`\\\`sql
-- Can't just SELECT * FROM orders — spread across shards
-- Must query each shard and merge
\\\`\\\`\\\`

Solutions:
- **Scatter-gather**: query all shards in parallel, merge results. Slow (slowest shard dominates).
- **Denormalize**: duplicate data (shard by customer_id but also by product_id).
- **Materialized views**: separate table aggregating cross-shard data.

**2. Distributed transactions:**

\\\`\\\`\\\`
Transfer $100 from user_A (shard 1) to user_B (shard 2):
- Debit user_A
- Credit user_B
- Both must succeed or neither
\\\`\\\`\\\`

Options:
- **2-phase commit (2PC)**: coordinator asks all shards to prepare, then commit. Blocks if coordinator fails.
- **Sagas**: compensating transactions on failure (roll back manually).
- **Avoid** — rearchitect to keep related entities on same shard.

**3. Rebalancing:**

Shard full → split. Move data without downtime:
- Double-write to old + new shard.
- Backfill old data.
- Switch reads to new.
- Stop writing to old.

Hours to days operation for large data.

**4. Shard key choice — hard to change later:**

Bad shard key:
- Low cardinality (gender) — few partitions.
- Sequential (timestamp) — hot shard for latest.
- Monotonic (auto-increment ID) — same issue.

Good shard key:
- High cardinality (user_id, UUID).
- Random distribution.
- Matches query pattern (if most queries filter by user_id, shard by user_id).

**Hot Key Problem:**

One key disproportionately popular:
- Bollywood celebrity's tweet.
- Flash sale product.
- Popular article.

All reads/writes hit one shard → shard melts.

**Mitigations:**

**1. In-process cache:**
Hot items in app memory (LRU), bypass DB entirely.

**2. Read replicas just for hot shard:**
Scale reads on that shard specifically.

**3. Key splitting:**
Replicate hot key across shards with suffix:
\\\`\\\`\\\`
celebrity:123:0
celebrity:123:1
celebrity:123:2
\\\`\\\`\\\`
Read: pick random shard. Write: update all (fan-out).

**4. CDN / edge cache:**
Extremely hot public data → serve from CDN, not DB.

**5. Rate limiting per key:**
Prevent one key from monopolizing.

**6. Feature-specific caching:**
"Trending posts" compute once per minute, cache globally.

**Distributed cache sharding (Redis Cluster):**

Redis Cluster uses hash slots (0-16383):
- Each key hashed to a slot.
- Slots distributed across nodes.
- Resharding moves slots atomically.

\\\`\\\`\\\`
slot = CRC16(key) % 16384
node = slotToNode[slot]
\\\`\\\`\\\`

Add node → migrate some slots to it, no full rehash.

**Sharding tooling:**

- **Vitess** (YouTube) — MySQL sharding.
- **Citus** — PostgreSQL extension.
- **MongoDB sharding** — built-in.
- **DynamoDB** — fully managed, hash + range.
- **Cassandra** — consistent hashing by partition key.

**When NOT to shard:**
- Data < 500GB-1TB (vertical scale is fine).
- Low write volume.
- Complex multi-entity queries.

Sharding is complex — try replicas, better hardware, caching first.

**Interview answer:**
"Sharding data split karta hai multiple nodes pe jab single node pe storage ya throughput capacity nahi. Range sharding simple but hot shard latest writes pe. Hash-based even distribution deti hai but rebalancing me 90% keys move. Consistent hashing modern default — Dynamo, Cassandra, Redis Cluster — ring pe keys hash, node add/remove pe sirf 1/N data moves; virtual nodes se heterogeneous hardware handle. Cross-shard queries scatter-gather slow, distributed transactions 2PC coordinator SPOF ya sagas compensating actions use. Shard key choice crucial — high cardinality, random distribution, query pattern se match; low cardinality ya sequential IDs hot shards banati hain. Hot key problem (celebrity/trending) ek shard melt — key splitting with suffix, in-process cache, CDN se solve. Sharding jump to only when replicas + caching + vertical scale inadequate — complexity high."`,
    example: `// Consistent hashing implementation
const crypto = require('crypto');

class ConsistentHash {
  constructor(nodes = [], virtualNodes = 150) {
    this.ring = [];  // sorted [hash, node]
    this.virtualNodes = virtualNodes;
    nodes.forEach(n => this.addNode(n));
  }

  hash(key) {
    const h = crypto.createHash('md5').update(key).digest('hex');
    return parseInt(h.substr(0, 8), 16);
  }

  addNode(node) {
    for (let i = 0; i < this.virtualNodes; i++) {
      const h = this.hash(\`\${node}:\${i}\`);
      this.ring.push([h, node]);
    }
    this.ring.sort((a, b) => a[0] - b[0]);
  }

  removeNode(node) {
    this.ring = this.ring.filter(([, n]) => n !== node);
  }

  getNode(key) {
    const h = this.hash(key);
    // Binary search for first ring entry >= h
    for (const [rh, n] of this.ring) {
      if (rh >= h) return n;
    }
    return this.ring[0][1];  // wrap around
  }
}

const ch = new ConsistentHash(['db1', 'db2', 'db3']);
console.log(ch.getNode('user:123'));  // -> db2

// Adding db4 moves ~25% of keys, not 75%
ch.addNode('db4');

// Scatter-gather cross-shard query
async function findOrdersAbove(amount) {
  const results = await Promise.all(
    shards.map(shard => shard.query(
      'SELECT * FROM orders WHERE amount > $1',
      [amount]
    ))
  );
  return results.flat();
}

// Hot key splitting
async function incrementCelebCounter(celebId) {
  const bucket = Math.floor(Math.random() * 16);
  await redis.hIncrBy(\`celeb:\${celebId}:views\`, \`b\${bucket}\`, 1);
}

async function getCelebCount(celebId) {
  const buckets = await redis.hGetAll(\`celeb:\${celebId}:views\`);
  return Object.values(buckets).reduce((s, v) => s + parseInt(v), 0);
}`,
  },
  {
    question: "CAP theorem, eventual vs strong consistency, quorum (R/W/N)",
    difficulty: 'Hard',
    answer: `CAP theorem (Brewer): in a distributed system, during a network partition you can have at most two of Consistency (all nodes see same data), Availability (every request gets a response), and Partition tolerance (system works despite network failures). Since partitions are inevitable in practice, the real choice is CP vs AP: CP systems (strongly consistent — HBase, MongoDB with majority writes) may reject requests during partition; AP systems (eventually consistent — Cassandra, DynamoDB default) stay available but may serve stale data. Eventual consistency means replicas converge over time; fine for likes/counts/catalog but not for bank balances. Quorum tuning in Dynamo-style systems: N replicas, R read quorum, W write quorum — if R + W > N, reads see latest write (strong consistency); choose per-operation to balance latency and durability.`,
    hinglish: `CAP theorem distributed systems ka foundational concept — har system design discussion me reference.

**CAP Theorem (Eric Brewer, 2000):**

Three properties:
- **C (Consistency)**: Har read ko latest write ya error dikhe — single logical copy.
- **A (Availability)**: Har request ka response mile (success/failure, but response).
- **P (Partition tolerance)**: Network nodes ke beech messages drop ho sakte hain, system continue.

**The "pick 2" misconception:**
Partition nahi hone pe C aur A dono mil sakte hain. Problem sirf partition ke time hoti hai.

**Real-world choice: CP vs AP (P inevitable):**

**CP system — Consistent + Partition tolerant:**
- Partition hone pe reject requests (become unavailable).
- Guarantee: no stale data.
- Examples: HBase, MongoDB (majority-write), ZooKeeper, etcd.
- Use case: bank balances, inventory counts, leader election.

**AP system — Available + Partition tolerant:**
- Partition hone pe stale data serve karte hain but respond.
- Guarantee: always respond, eventual consistency.
- Examples: Cassandra, DynamoDB (default), Riak, DNS.
- Use case: social feeds, product catalog, caching.

**Practical example:**
User updates profile in region A. Network partition isolates region B.
- **CP**: Region B rejects read for that user ("unavailable").
- **AP**: Region B returns old profile data (stale).

Which is right? Depends on domain:
- Financial transaction: CP (stale balance = wrong transfer).
- Social media bio: AP (couple minutes stale fine).

**Consistency levels:**

**Strong consistency (linearizability):**
- Any read returns latest write, ever.
- Operations appear instantaneous and globally ordered.
- Expensive: coordination overhead.
- Examples: single-node DB, Spanner (via TrueTime), ZooKeeper.

**Sequential consistency:**
- Writes from one process in order, but between processes may differ.
- Less strict than linearizable.

**Eventual consistency:**
- Replicas converge to same value given time.
- Reads may return old data.
- Fast, available.
- Examples: DNS, async-replicated databases.

**Causal consistency:**
- Causally related operations ordered correctly (reply after comment).
- Independent operations can reorder.
- Middle ground.

**Read-after-write (self-consistency):**
- User sees their own writes immediately (but others may see delay).
- Common UX pattern — "see own comment posted, friend sees 2s later".

**Monotonic reads:**
- User never sees data go backwards (no time travel).
- Stick user to one replica per session.

**Quorum — Dynamo-style:**

Configurable per-operation. Terms:
- **N** — replication factor (total copies).
- **W** — write quorum (writes must ack from W nodes).
- **R** — read quorum (reads from R nodes, take latest).

**Consistency guarantee:**
If \\\`R + W > N\\\`, reads overlap writes → see latest.

Examples (N=3):

**Quorum (strong read-after-write):**
- W=2, R=2 → R+W=4 > N=3 ✅ Strong.
- One node can fail, still functional.

**Available writes, consistent reads:**
- W=1, R=3 → R+W=4 > N=3 ✅ Strong.
- Fast writes, slow reads.

**Fast everything, eventual consistency:**
- W=1, R=1 → R+W=2 ≤ N=3 ❌ Eventual.
- Max availability, max staleness risk.

**Dynamo/Cassandra tuning:**
\\\`\\\`\\\`
INSERT INTO users (id, name) VALUES ('x', 'Rahul')
USING CONSISTENCY QUORUM;

SELECT * FROM users WHERE id = 'x'
USING CONSISTENCY ONE;  -- fast but may be stale
\\\`\\\`\\\`

**Trade-offs:**

| R+W | Consistency | Latency | Availability |
|-----|-------------|---------|--------------|
| >N (e.g. W=2,R=2 of 3) | Strong | Higher | Loses 1 node ok |
| =N (e.g. W=1,R=N) | Strong read | Reads slow | Any write ok |
| <N | Eventual | Lowest | Highest |

**Conflict resolution (eventual consistency):**

Two writes to same key during partition:
- A: user_name = 'Rahul'
- B: user_name = 'Rahul Kumar'

Post-partition, who wins?

**1. Last-Write-Wins (LWW):**
- Use timestamps, latest wins.
- Simple but clock skew issues.
- Can lose data silently.

**2. Vector clocks:**
- Track causal ordering with per-node counters.
- Detect concurrent updates.
- App-level conflict resolution.

**3. CRDTs (Conflict-free Replicated Data Types):**
- Mathematically mergeable types (G-Counter, OR-Set, LWW-Register).
- Automatic convergence without conflicts.
- Examples: Redis CRDTs, Riak datatypes.

**4. Application-level merge:**
- Return both versions, let user decide.
- Shopping cart example: merge items from both versions.

**PACELC — extended CAP:**

Daniel Abadi: even without partition, there's a choice between:
- **Low Latency** (fast, eventual consistency).
- **Consistency** (slower reads).

PACELC = "if Partition: AP or CP, else: Latency or Consistency".

**Cassandra**: PA/EL — AP during partition, prefers latency.
**MongoDB**: PC/EC — consistency biased.
**Spanner**: PC/EC — strong consistency via atomic clocks.

**Real-world misconceptions:**

❌ "Cassandra is AP, so useless for consistent reads":
- Can tune R+W > N for strong consistency per query.

❌ "Single-node DBs are CA":
- Not partition tolerant at all. Node failure = unavailable.

❌ "CAP tells me which 2 of 3":
- Only during partition. Normal operation has no trade-off here.

**Interview answer:**
"CAP theorem partitions ke time Consistency vs Availability choose karne ke liye. Partitions inevitable so real choice CP (strong consistency, reject during partition — banking) vs AP (always respond, may be stale — social feed). Eventual consistency replicas gradually converge — fast + available but stale window. Causal consistency related operations ordered rakhti hai, read-after-write user ko apne writes dikhati hai even if others delayed. Quorum tuning Dynamo-style: N replicas, W write quorum, R read quorum — R+W > N ensures strong consistency per-operation, lower sum = eventual. Conflict resolution LWW simple but clock issues, vector clocks causal ordering, CRDTs automatic merge. PACELC extends — normal operation me bhi Latency vs Consistency trade-off. Choice domain-driven: payments CP, likes/catalog AP. Real-world systems hybrid — Cassandra default AP but tunable strong, Spanner PC via atomic clocks."`,
    example: `// Cassandra quorum choice
const cassandra = require('cassandra-driver');
const client = new cassandra.Client({ contactPoints: ['host1'], localDataCenter: 'dc1' });

// Strong write (majority of replicas ack)
await client.execute(
  'INSERT INTO users (id, balance) VALUES (?, ?)',
  [userId, 500],
  { consistency: cassandra.types.consistencies.quorum }  // W=2 of N=3
);

// Strong read (majority of replicas read, pick latest)
const result = await client.execute(
  'SELECT balance FROM users WHERE id = ?',
  [userId],
  { consistency: cassandra.types.consistencies.quorum }  // R=2
);
// R+W = 4 > N=3 → strong consistency

// Fast but eventual read
await client.execute(
  'SELECT * FROM feed WHERE user_id = ?',
  [userId],
  { consistency: cassandra.types.consistencies.one }  // R=1 — fast but may be stale
);

// CRDT counter (automatic conflict resolution)
// Redis CRDT example
await redis.sendCommand(['CRDT.COUNTER.INCRBY', 'likes:post:123', 1]);
// Two nodes can increment simultaneously; merge is sum, no conflict

// Vector clock example (conceptual)
class VectorClock {
  constructor() { this.clock = {}; }
  tick(nodeId) {
    this.clock[nodeId] = (this.clock[nodeId] || 0) + 1;
  }
  compare(other) {
    let aGreater = false, bGreater = false;
    const keys = new Set([...Object.keys(this.clock), ...Object.keys(other.clock)]);
    for (const k of keys) {
      const a = this.clock[k] || 0, b = other.clock[k] || 0;
      if (a > b) aGreater = true;
      if (b > a) bGreater = true;
    }
    if (aGreater && !bGreater) return 'after';
    if (bGreater && !aGreater) return 'before';
    if (!aGreater && !bGreater) return 'equal';
    return 'concurrent';  // conflict!
  }
}`,
  },

  {
    question: "Microservices vs monolith, API gateway, service discovery",
    difficulty: 'Hard',
    answer: `A monolith is one deployable unit containing all business logic — simple local dev, easy transactions, one DB. Microservices split that into many small services, each owning a concern (payments, orders, users) with its own DB and team — enabling independent deploys, scale, and tech choices, but adding network complexity, distributed data consistency, and operational overhead. Start monolith, extract services when scaling pain or team coordination warrants it. API gateway sits at the edge, hiding internal topology and centralizing cross-cutting concerns: auth, rate limiting, request routing, response aggregation, and observability. Service discovery solves "where is service X right now?" in a dynamic world where IPs change (containers, autoscaling): client-side (query a registry like Consul/etcd then call directly) or server-side (LB holds the registry; client just calls a stable name).`,
    hinglish: `Architecture style ka choice org size, team structure, aur scale drive karta hai.

**Monolith:**

Single codebase, single deployable. Example:
- Rails/Django/Spring app → one server.
- All logic (auth, orders, payments, notifications) in one process.
- Single DB with foreign keys across tables.

Pros:
- **Simple dev**: run everything locally with one command.
- **ACID transactions**: cross-feature data in one DB.
- **Easy debugging**: stack traces span everything.
- **No network latency** between modules.
- **Minimal DevOps**: deploy one artifact.

Cons:
- **Scaling**: can't scale just the payment module — whole app scales together.
- **Long builds**: 10 minutes to CI/CD for a small change.
- **Tech lock-in**: hard to use Go for one service when rest is Node.
- **Team contention**: 50 engineers merging to one repo.
- **Fragility**: bug in one module brings down whole system.

**Microservices:**

Many services, each owns a business capability:
\\\`\\\`\\\`
┌─────────┐  ┌─────────┐  ┌──────────┐  ┌──────────┐
│ Users   │  │ Orders  │  │ Payments │  │ Shipping │
│ (Node)  │  │ (Go)    │  │ (Java)   │  │ (Python) │
│ Users DB│  │Orders DB│  │ PayDB    │  │ ShipDB   │
└─────────┘  └─────────┘  └──────────┘  └──────────┘
     ↕            ↕              ↕            ↕
            Message queue / API calls
\\\`\\\`\\\`

Pros:
- **Independent deploys**: ship payment fix without redeploying everything.
- **Independent scale**: scale payments 10x, users stay at 1x.
- **Tech freedom**: pick right tool per service.
- **Team autonomy**: payment team owns payment service end-to-end.
- **Fault isolation**: payment service down ≠ users down.

Cons:
- **Network overhead**: calls between services = latency, failures.
- **Distributed transactions hard**: no cross-service ACID; use sagas.
- **Data duplication**: each service's DB → eventual consistency.
- **Operational complexity**: 50 services to monitor, deploy, trace.
- **Testing harder**: integration tests span services.
- **Cost**: more infrastructure.

**When to microservice:**
- Team > 20-50 engineers.
- Different scaling needs per feature.
- Clear domain boundaries (DDD bounded contexts).
- Already feeling monolith pain (slow builds, merge conflicts).

**When NOT:**
- Small team, small product.
- Unclear domains (premature splits = distributed monolith).
- Low scale.

**"Monolith first" rule — Martin Fowler:**
Start monolith, modularize internally. Extract services only when pain is clear.

**Modular monolith — middle ground:**
Single deployable, but strict module boundaries internally (no cross-module imports, API-like interfaces). Easier to extract later.

**API Gateway:**

Single entry point for all client requests.

\\\`\\\`\\\`
Client → API Gateway → backend services
\\\`\\\`\\\`

Responsibilities:
1. **Routing**: /users/* → Users service, /orders/* → Orders.
2. **Authentication**: validate JWT once, pass to services.
3. **Rate limiting**: per client, per API key.
4. **TLS termination**: cert management in one place.
5. **Request/response transformation**: adapt client vs backend formats.
6. **Aggregation**: call 3 services, combine into one response.
7. **Caching**: GET responses.
8. **Observability**: log all requests, metrics, traces.

Benefits:
- Internal topology hidden from clients.
- Cross-cutting concerns centralized.
- Clients get stable API versions while backend evolves.

Downsides:
- Single point of failure (needs HA).
- Can become bottleneck.
- Extra latency (one more hop).

Examples: Kong, AWS API Gateway, Apigee, NGINX Plus, Envoy.

**BFF (Backend for Frontend):**
Per client type separate gateway:
- Mobile BFF (tailored payloads, less data).
- Web BFF (richer responses).
- Partner API BFF.

Each adapts to specific client needs.

**Service Discovery:**

Problem: in microservices, how does Service A find Service B?
- Static IP → B scaled or moved → A broken.
- DNS → caching issues, slow.

**Client-side discovery:**
\\\`\\\`\\\`
1. Service B registers with registry (Consul, Eureka).
2. Service A queries registry: "where is B?"
3. Registry returns list of instances.
4. A picks one (load balance), calls directly.
\\\`\\\`\\\`

Pros: no extra hop, smart routing possible.
Cons: client must handle LB + retry + failover.

Examples: Netflix Eureka + Ribbon.

**Server-side discovery:**
\\\`\\\`\\\`
1. Service B registers with registry.
2. Registry updates LB (DNS / Envoy xDS).
3. A calls stable DNS name "b.internal".
4. LB routes to healthy instance.
\\\`\\\`\\\`

Pros: client simple, just HTTP call.
Cons: extra hop (LB).

Examples: Kubernetes Service, AWS ELB, Consul Connect.

**Kubernetes service discovery:**
\\\`\\\`\\\`
# Service definition
apiVersion: v1
kind: Service
metadata: { name: users-service }
spec:
  selector: { app: users }
  ports: [{ port: 80, targetPort: 3000 }]
\\\`\\\`\\\`

From another pod: \\\`http://users-service:80\\\` — Kubernetes DNS resolves to pods, kube-proxy load balances.

**Service mesh — advanced:**
Envoy sidecar per pod handles:
- Service discovery.
- Load balancing.
- Retries, circuit breaking.
- mTLS between services.
- Tracing.
- Traffic splitting (canary).

Examples: Istio, Linkerd, Consul Connect.

Decouples these concerns from app code — platform handles.

**Communication patterns:**

**Sync (request-response):**
- REST / gRPC.
- Simple, familiar.
- Tight coupling (B down → A affected).
- Latency chained across services.

**Async (event-driven):**
- Message queue / event bus (Kafka, SQS, RabbitMQ).
- Loose coupling.
- Service B can be down, A continues.
- Eventual consistency.

Real systems use both.

**Distributed transaction problem:**

Order creation touches multiple services:
1. Create order record (Orders service).
2. Charge payment (Payments service).
3. Reserve inventory (Inventory service).
4. Send confirmation (Notifications service).

If step 2 fails after step 1 → inconsistent state.

Solutions:
- **Saga pattern**: sequence of local transactions with compensating actions.
- **Outbox pattern**: write event + state change in same DB transaction.
- **Event sourcing**: store events, derive state.

**Interview answer:**
"Monolith single deployable — simple dev, ACID transactions, easy debugging. Microservices many small services per business capability — independent deploy/scale, tech freedom, team autonomy — but distributed complexity (network, consistency, ops). 'Monolith first' — start simple, extract services when scaling pain or team coordination warrants. Modular monolith middle ground. API gateway entry point centralizes auth, rate limiting, routing, observability — BFF variant tailored per client type. Service discovery dynamic IP problem solve karta hai — client-side (query registry then direct call), server-side (LB stable DNS); Kubernetes DNS + kube-proxy modern default. Service mesh (Istio, Linkerd) sidecar pattern from Envoy decouples infra from app code. Communication sync (REST/gRPC) tight coupling, async (Kafka/queues) loose — real systems both. Distributed transactions avoid — sagas, outbox pattern."`,
    example: `// API Gateway with Express (simplified)
const express = require('express');
const httpProxy = require('http-proxy-middleware');

const app = express();

// Auth middleware
app.use(async (req, res, next) => {
  const token = req.headers.authorization?.replace('Bearer ', '');
  try {
    req.user = await verifyJWT(token);
    next();
  } catch {
    res.status(401).json({ error: 'unauthorized' });
  }
});

// Rate limiting per user
const rateLimiter = new Map();
app.use((req, res, next) => {
  const count = rateLimiter.get(req.user.id) || 0;
  if (count > 100) return res.status(429).end();
  rateLimiter.set(req.user.id, count + 1);
  next();
});

// Route to services
app.use('/users', httpProxy.createProxyMiddleware({
  target: 'http://users-service', changeOrigin: true,
}));
app.use('/orders', httpProxy.createProxyMiddleware({
  target: 'http://orders-service', changeOrigin: true,
}));

// Aggregation endpoint
app.get('/me/dashboard', async (req, res) => {
  const [profile, orders, notifications] = await Promise.all([
    fetch(\`http://users-service/\${req.user.id}\`).then(r => r.json()),
    fetch(\`http://orders-service?user=\${req.user.id}\`).then(r => r.json()),
    fetch(\`http://notifications/\${req.user.id}\`).then(r => r.json()),
  ]);
  res.json({ profile, orders, notifications });
});

// Service discovery in Kubernetes — just use service name
// const usersApi = await fetch('http://users-service/api/users/' + id);
// K8s DNS resolves users-service -> pod IPs, kube-proxy load balances`,
  },
  {
    question: "Message queues, pub/sub, delivery semantics",
    difficulty: 'Hard',
    answer: `Message queues decouple producers from consumers: producer writes a message, queue buffers it, consumer reads later. Benefits: handle traffic spikes (buffer absorbs bursts), reliability (retries on failure), async processing (don't block user on slow work), decoupling (producer doesn't know who processes). Two patterns: queue with consumer group (each message processed by one worker — work distribution) and pub/sub (each subscriber gets its own copy — fan-out for notifications, analytics). Delivery guarantees: at-most-once (fast but messages can be lost), at-least-once (common — messages can duplicate; consumers must be idempotent), exactly-once (expensive, rarely truly exactly-once). Popular systems: Kafka (log-based, high throughput, replayable), RabbitMQ (traditional queue, flexible routing), SQS (managed simple queue), Redis Streams (lightweight).`,
    hinglish: `Message queues modern distributed systems ka backbone — sync vs async choice critical.

**Why queues:**

Without queue:
\\\`\\\`\\\`
User → API → Send email (3s) → Response (slow user wait)
\\\`\\\`\\\`

With queue:
\\\`\\\`\\\`
User → API → Push to queue (10ms) → Response ✓
                    ↓
              Worker → Send email (3s in background)
\\\`\\\`\\\`

Benefits:
1. **Faster user response**: offload slow work.
2. **Traffic spike absorption**: queue buffers bursts.
3. **Reliability**: worker crashes? message retried.
4. **Decoupling**: API doesn't know email implementation.
5. **Fan-out**: one event → notify many services.
6. **Scheduled work**: cron, delayed jobs.

**Queue vs Pub/Sub:**

**Queue (point-to-point):**
\\\`\\\`\\\`
Producer → [Message] → Consumer 1
               or → Consumer 2
               or → Consumer 3
\\\`\\\`\\\`

Each message consumed by ONE worker (load distribution).

Use case: background jobs, work distribution.

**Pub/Sub (fan-out):**
\\\`\\\`\\\`
Producer → [Message] → Subscriber 1 (analytics)
                     → Subscriber 2 (notifications)
                     → Subscriber 3 (cache invalidation)
\\\`\\\`\\\`

Each subscriber gets OWN COPY.

Use case: events (user signed up → fan out to many systems).

**Consumer groups — Kafka style:**
Within a group, messages distributed (queue behavior).
Across groups, each group sees all messages (pub/sub behavior).

**Delivery semantics:**

**At-most-once:**
- Messages delivered 0 or 1 times.
- No retries.
- Messages can be lost (crashes, failures).
- Fast, simple.
- Use case: telemetry, metrics — losing a sample OK.

**At-least-once (most common):**
- Messages delivered 1+ times.
- Retries on failure → duplicates possible.
- Consumer must be idempotent.
- Use case: payments, orders — don't lose, duplicate acceptable with dedupe.

**Exactly-once:**
- Messages delivered exactly 1 time.
- Expensive, limited cases (Kafka transactions, idempotent producer + transactional consumer).
- Often "effectively exactly-once" = at-least-once + idempotent consumer.

**Message systems:**

**1. Kafka (log-based):**

Topic = append-only log, partitioned.
- Producers append to partitions.
- Consumers track offset (position).
- Messages retained (days/weeks), can be replayed.
- Very high throughput (millions msg/sec).
- Strong ordering within partition.

Use cases:
- Event streaming.
- Analytics pipelines.
- Audit logs.
- Microservices event bus.

**2. RabbitMQ (traditional broker):**

AMQP protocol. Exchanges, queues, bindings.
- Flexible routing (direct, topic, fanout, headers).
- Messages removed after ack.
- Supports priority, delays, TTL.
- Good for complex routing.

Use cases:
- Task queues.
- RPC patterns.
- Routing with filtering.

**3. SQS (AWS managed):**

Simple queue, no broker to manage.
- Standard (at-least-once, no ordering) or FIFO (ordering + exactly-once).
- Up to 14-day retention.
- Pay per message.

Use cases:
- Background jobs.
- Decoupling microservices.

**4. Redis Streams:**

Lightweight, ordered log in Redis.
- Consumer groups.
- Fast, low latency.
- Smaller scale than Kafka.

Use cases:
- Chat delivery, notifications.
- Sub-queue for microservices.

**Message lifecycle (SQS example):**

1. Producer → SQS: \\\`sendMessage({body, groupId})\\\`.
2. SQS stores message.
3. Consumer polls: \\\`receiveMessage()\\\`.
4. SQS returns message + receipt handle.
5. Message becomes "in-flight" (visibility timeout — hidden from other consumers).
6. Consumer processes.
7. On success → \\\`deleteMessage(receipt)\\\`.
8. On failure / timeout → message re-appears, another consumer gets it.

**Visibility timeout:**
How long worker has to process before message re-delivered. Set > max processing time.

**Idempotency — consumer side:**

At-least-once means duplicates. Consumers must handle:

\\\`\\\`\\\`js
async function processOrderMessage(msg) {
  const { orderId, userId } = JSON.parse(msg.body);

  // Check if already processed (idempotency key)
  const existing = await db.processedMessages.findOne({ messageId: msg.id });
  if (existing) return;  // dedupe

  // Transaction: process + mark processed
  await db.transaction(async (trx) => {
    await createShipment(orderId, { trx });
    await trx.processedMessages.insert({ messageId: msg.id, processedAt: Date.now() });
  });
}
\\\`\\\`\\\`

**Idempotency keys:**
- Message ID (if guaranteed unique).
- Business key (orderId).
- UUID in message body.

**Retries + Dead Letter Queue (DLQ):**

Failing message goes back to queue → retried.

After N failures (configurable), move to DLQ:
- Doesn't block main queue.
- Humans investigate DLQ.
- Replay after fix.

**Backpressure:**

Producer too fast → queue grows unbounded → OOM.

Solutions:
- Bounded queues (reject when full).
- Rate limit producers.
- Scale consumers.
- Monitor queue depth, alert.

**Ordering:**

Within a partition / FIFO queue, order preserved.
Across partitions, no order.

Tips:
- Shard by entity (userId) → same user's events in order.
- Avoid relying on cross-entity ordering.

**Message size:**
Most systems limit 256KB-1MB per message.
Large payloads → upload to S3, pass URL in message (claim check pattern).

**Interview answer:**
"Message queues producer-consumer decouple karte hain — API user ko fast response deti hai, slow work (email, PDF, analytics) worker queue se process. Benefits: spike absorption, reliability via retries, fan-out events. Queue (each msg one consumer — work distribution) vs Pub/Sub (each subscriber own copy — fan-out). Kafka consumer groups dono combine — within group queue-like, across groups pub/sub. Delivery semantics: at-most-once (fast, lossy — metrics), at-least-once (common, duplicates — idempotent consumer zaroori), exactly-once (expensive, often 'effectively exactly-once'). Kafka log-based high throughput replayable, RabbitMQ flexible routing, SQS managed simple, Redis Streams lightweight. Idempotency key (message ID ya business key) check pehle, then transaction me process + mark done atomically. DLQ failing messages isolate karti hai after N retries. Partition key choice ordering drive karti hai — same entity same partition means ordered."`,
    example: `// Producer — Node.js with Kafka
const { Kafka } = require('kafkajs');
const kafka = new Kafka({ clientId: 'app', brokers: ['kafka:9092'] });
const producer = kafka.producer();

async function emitOrderCreated(order) {
  await producer.send({
    topic: 'order-events',
    messages: [{
      key: order.userId,  // partition key: same user → same partition → ordered
      value: JSON.stringify({
        type: 'ORDER_CREATED',
        orderId: order.id,
        userId: order.userId,
        amount: order.amount,
        timestamp: Date.now(),
      }),
      headers: { eventId: crypto.randomUUID() },
    }],
  });
}

// Consumer with idempotency
const consumer = kafka.consumer({ groupId: 'shipping-service' });

async function run() {
  await consumer.subscribe({ topic: 'order-events', fromBeginning: false });
  await consumer.run({
    eachMessage: async ({ message }) => {
      const eventId = message.headers.eventId.toString();
      const event = JSON.parse(message.value.toString());

      // Idempotency check
      const processed = await redis.setNX(
        \`processed:\${eventId}\`,
        '1',
        { EX: 7 * 24 * 3600 }  // 7 days
      );
      if (!processed) return;  // already handled

      try {
        if (event.type === 'ORDER_CREATED') {
          await createShipment(event.orderId);
        }
      } catch (e) {
        // Fail → don't commit offset → message retried
        await redis.del(\`processed:\${eventId}\`);
        throw e;
      }
    },
  });
}

// SQS with dead-letter queue (AWS SDK)
// {
//   QueueName: 'orders-queue',
//   Attributes: {
//     RedrivePolicy: JSON.stringify({
//       deadLetterTargetArn: 'arn:aws:sqs:us-east-1:...:orders-dlq',
//       maxReceiveCount: 5,
//     }),
//     VisibilityTimeout: '60',
//   }
// }`,
  },
  {
    question: "Idempotency, deduplication, idempotency keys",
    difficulty: 'Hard',
    answer: `An operation is idempotent if calling it twice has the same effect as calling it once — GET and PUT with same body are idempotent; POST usually isn't. In distributed systems retries are inevitable (network timeouts, broker redelivery, user double-clicks), so making mutating operations idempotent prevents duplicates like double charges and duplicate orders. The idempotency-key pattern: client generates a unique key per operation and sends it; server stores the result against the key in Redis/DB; repeat requests with same key return the stored result without executing twice. For event consumers: store processed-message-ids with TTL and skip duplicates. Database-level: unique constraints on natural keys (orderId) convert duplicate inserts to safe failures. Financial systems treat idempotency as mandatory, not optional.`,
    hinglish: `Idempotency distributed systems ka safety net — without it, retries chaos create karti hain.

**Idempotent operation:**
f(x) == f(f(x)) == f(f(f(x))) — doing it 1 or 10 times, same result.

**HTTP methods:**
- **GET**: idempotent (no state change).
- **PUT**: idempotent (replace with same value).
- **DELETE**: idempotent (deleted once, deleted forever).
- **POST**: usually NOT idempotent (create new resource each call).
- **PATCH**: depends.

**Why retries are inevitable:**

1. **Network timeout**: request sent, response lost.
   - Did server process it? Unknown.
   - Client retries → maybe second execution.

2. **At-least-once delivery**: message broker redelivers.

3. **User double-click**: Submit button pressed twice.

4. **Load balancer retry**: on 5xx, try another server.

5. **Mobile unreliable network**: app auto-retries.

Without idempotency:
- Duplicate orders.
- Double charges.
- Multiple notifications.
- Inventory overcommit.

**Idempotency Key pattern:**

Client generates unique key per logical operation:
\\\`\\\`\\\`http
POST /payments
Idempotency-Key: 550e8400-e29b-41d4-a716-446655440000
Content-Type: application/json

{ "amount": 100, "currency": "USD" }
\\\`\\\`\\\`

Server:
\\\`\\\`\\\`js
async function createPayment(req, res) {
  const key = req.headers['idempotency-key'];
  if (!key) return res.status(400).json({ error: 'Idempotency-Key required' });

  // Check if we've seen this key
  const existing = await redis.get(\\\`idem:\\\${key}\\\`);
  if (existing) {
    return res.json(JSON.parse(existing));  // return stored response
  }

  // Lock to prevent concurrent duplicate processing
  const locked = await redis.set(\\\`idem-lock:\\\${key}\\\`, '1', { NX: true, EX: 30 });
  if (!locked) {
    return res.status(409).json({ error: 'Duplicate request in progress' });
  }

  try {
    // Actually process
    const payment = await processPayment(req.body);
    const response = { id: payment.id, status: 'succeeded' };

    // Store response for future retries (24h)
    await redis.set(\\\`idem:\\\${key}\\\`, JSON.stringify(response), { EX: 86400 });
    res.json(response);
  } finally {
    await redis.del(\\\`idem-lock:\\\${key}\\\`);
  }
}
\\\`\\\`\\\`

Flow:
- First request: process, store response, return.
- Retry with same key: return stored response, no re-process.
- Different key: new request, new process.

Used by: Stripe, AWS, Square — all mandate idempotency keys for writes.

**Key lifetime:**
- Store for at least retry window (24-72 hours typical).
- Clean up with TTL.

**Database-level idempotency:**

Unique constraints on natural keys:
\\\`\\\`\\\`sql
CREATE TABLE orders (
  id UUID PRIMARY KEY,
  external_id VARCHAR(255) UNIQUE NOT NULL,  -- idempotency key
  user_id UUID,
  amount DECIMAL,
  status VARCHAR(20)
);

-- Insert with ON CONFLICT (PostgreSQL)
INSERT INTO orders (id, external_id, user_id, amount, status)
VALUES ($1, $2, $3, $4, 'pending')
ON CONFLICT (external_id) DO NOTHING
RETURNING *;
\\\`\\\`\\\`

Second insert with same external_id → no-op, returns nothing. Caller fetches existing.

**Event consumer idempotency:**

For at-least-once message delivery:

\\\`\\\`\\\`js
async function processEvent(event) {
  const eventId = event.id;

  // Atomic check-and-set
  const alreadyProcessed = await db.query(
    'INSERT INTO processed_events (event_id, processed_at) VALUES ($1, NOW()) ON CONFLICT DO NOTHING RETURNING event_id',
    [eventId]
  );

  if (alreadyProcessed.rowCount === 0) {
    return;  // already processed, skip
  }

  // Business logic
  await handleEvent(event);
}
\\\`\\\`\\\`

**Idempotent operations by design:**

Some operations naturally idempotent:
- SET x = 5 (vs INCREMENT x).
- Add to set (if already present, no-op).
- CREATE OR UPDATE (upsert).

Prefer these when possible.

**Non-idempotent → idempotent via state machine:**

Order status transitions:
\\\`\\\`\\\`
pending → paid → shipped → delivered
\\\`\\\`\\\`

Each transition idempotent — can only move forward:
\\\`\\\`\\\`sql
UPDATE orders SET status = 'paid'
WHERE id = $1 AND status = 'pending';  -- no-op if already paid
\\\`\\\`\\\`

**Generating idempotency keys — client side:**

**Option 1: UUID per button click:**
\\\`\\\`\\\`jsx
const [idempotencyKey] = useState(() => uuidv4());

async function submitOrder() {
  await fetch('/orders', {
    method: 'POST',
    headers: { 'Idempotency-Key': idempotencyKey },
    body: JSON.stringify(order),
  });
}
\\\`\\\`\\\`

Same key across retries, different key per new submit.

**Option 2: Hash of request:**
\\\`\\\`\\\`js
const key = hash(method + path + JSON.stringify(body));
\\\`\\\`\\\`
Automatic dedupe for identical requests.

**Option 3: Business key:**
If operation has natural unique ID (orderId, transferId), use that.

**Pitfalls:**

**1. Idempotency with time-sensitive data:**
First request at 10:00 returns cached response at 10:05. Stale data?
- Decision: for financial ops, return stored response always.
- For queries, maybe bypass.

**2. Different request bodies, same key:**
- Attack vector or bug.
- Good practice: hash body, compare on retry. Reject if different.

**3. Server-generated IDs:**
If server generates ID on first create, retry must return same ID (from cache), not create new.

**4. Idempotency ≠ consistency:**
You can have duplicate side effects that are safely absorbed but still read wrong.
- Example: increment counter twice. Idempotent via key → counter still correct.

**Stripe's approach (industry standard):**
- Clients must provide Idempotency-Key for all POST.
- Server stores request body fingerprint + response.
- Same key + same body → return stored response.
- Same key + different body → error.
- Keys valid for 24 hours.

**Interview answer:**
"Idempotency matlab operation 1 ya N times call karne pe same effect — distributed systems me essential because retries inevitable (network timeouts, at-least-once delivery, user double-click, LB retry). Without it duplicate orders/charges. Idempotency-Key pattern: client UUID per logical operation, server first time process + response store (Redis TTL ya DB), subsequent retries same key pe stored response return — no re-execute. Stripe/AWS mandatory POST ke liye. Database level UNIQUE constraints on natural keys (externalId) + ON CONFLICT DO NOTHING. Event consumers me processed_events table ya Redis SETNX se dedupe. Naturally idempotent operations prefer karo (SET vs INCREMENT, upsert vs insert). State machine transitions with WHERE status = 'prev' clause bhi idempotent. Key TTL retry window ke hisaab se 24-72h typical. Pitfall: same key different body — attack or bug, body fingerprint compare karo."`,
    example: `// Full idempotency middleware
const crypto = require('crypto');
const redis = require('redis').createClient();

function idempotencyMiddleware(options = {}) {
  const ttl = options.ttlSeconds || 86400;

  return async (req, res, next) => {
    if (!['POST', 'PATCH'].includes(req.method)) return next();

    const key = req.headers['idempotency-key'];
    if (!key) return res.status(400).json({ error: 'Idempotency-Key required' });

    const bodyHash = crypto
      .createHash('sha256')
      .update(JSON.stringify(req.body))
      .digest('hex');

    // Check for stored response
    const stored = await redis.get(\`idem:\${key}\`);
    if (stored) {
      const { bodyHash: storedHash, response, status } = JSON.parse(stored);
      if (storedHash !== bodyHash) {
        return res.status(422).json({
          error: 'Idempotency-Key reused with different body',
        });
      }
      return res.status(status).json(response);
    }

    // Lock to prevent concurrent processing
    const acquired = await redis.set(\`lock:\${key}\`, '1', {
      NX: true, EX: 60,
    });
    if (!acquired) {
      return res.status(409).json({ error: 'Request in progress' });
    }

    // Capture response
    const originalJson = res.json.bind(res);
    res.json = (body) => {
      redis.set(
        \`idem:\${key}\`,
        JSON.stringify({ bodyHash, response: body, status: res.statusCode }),
        { EX: ttl }
      ).then(() => redis.del(\`lock:\${key}\`));
      return originalJson(body);
    };

    next();
  };
}

app.use(idempotencyMiddleware({ ttlSeconds: 24 * 3600 }));

app.post('/payments', async (req, res) => {
  const payment = await chargeStripe(req.body);
  res.json({ id: payment.id, status: 'succeeded' });
});`,
  },
  {
    question: "Retries, timeouts, exponential backoff, circuit breaker",
    difficulty: 'Hard',
    answer: `In distributed systems, failures are the norm — services time out, drop packets, overload briefly. Timeouts prevent threads/connections from hanging forever waiting for a slow dependency. Retries re-attempt failed calls, but naively retrying amplifies load during outages (retry storms). Fix: exponential backoff (1s, 2s, 4s, 8s) with jitter (random offset) so clients don't retry in sync. Only retry safe operations (idempotent, 5xx not 4xx). Circuit breaker pattern: track failures to a dependency; after threshold, open the circuit (fail fast for a cooldown period without even trying), periodically test with half-open state, close when healthy. Prevents cascading failures where one slow service brings down upstream services holding connections. Bulkhead pattern (isolate resources per dependency) and timeout + retry + circuit breaker together form resilient service calls.`,
    hinglish: `Reliability patterns — services independently fail, aapka system gracefully handle kare.

**Timeouts:**

Without timeout:
\\\`\\\`\\\`js
const res = await fetch(slowService);  // might wait forever
\\\`\\\`\\\`

Slow dependency → thread blocked → more requests → thread pool exhausted → outage.

With timeout:
\\\`\\\`\\\`js
const controller = new AbortController();
const timeoutId = setTimeout(() => controller.abort(), 3000);

try {
  const res = await fetch(url, { signal: controller.signal });
  clearTimeout(timeoutId);
  return res;
} catch (e) {
  if (e.name === 'AbortError') throw new Error('Timeout');
  throw e;
}
\\\`\\\`\\\`

**Timeout values (typical):**
- Fast internal service: 1-3s.
- DB query: 5s.
- Third-party API: 10s.
- Total request budget: based on user patience (~10-30s).

**Deadline propagation:**
Pass remaining time down the call chain:
\\\`\\\`\\\`
Request budget: 5s
API Gateway (0.5s)
  → Service A (1s + remaining)
    → Service B (deadline: 3.5s)
      → DB (deadline: 2s)
\\\`\\\`\\\`

gRPC supports deadlines natively. REST — pass \\\`X-Deadline\\\` header.

**Retries:**

On transient failure, try again:

**Naive — bad:**
\\\`\\\`\\\`js
for (let i = 0; i < 3; i++) {
  try { return await fetch(url); }
  catch (e) { /* retry */ }
}
\\\`\\\`\\\`

Problems:
- Immediate retry → amplify load.
- No distinction between transient (503) and permanent (400).
- Non-idempotent operations duplicate.

**Exponential backoff:**
Delay doubles each retry:
\\\`\\\`\\\`js
async function retry(fn, maxRetries = 3) {
  for (let i = 0; i <= maxRetries; i++) {
    try {
      return await fn();
    } catch (e) {
      if (i === maxRetries) throw e;
      if (!isRetryable(e)) throw e;
      const delay = Math.pow(2, i) * 1000;  // 1s, 2s, 4s, 8s
      await new Promise(r => setTimeout(r, delay));
    }
  }
}
\\\`\\\`\\\`

**Add jitter (crucial):**
Without jitter:
- 1000 clients fail at same moment.
- All retry at exactly 1s.
- Spike repeats.

With jitter:
\\\`\\\`\\\`js
const delay = Math.pow(2, i) * 1000 + Math.random() * 500;
// 1000-1500, 2000-2500, 4000-4500
\\\`\\\`\\\`

Spreads retries, no synchronized storms.

**Full jitter (AWS recommendation):**
\\\`\\\`\\\`js
const delay = Math.random() * Math.pow(2, i) * 1000;
// 0-1000, 0-2000, 0-4000
\\\`\\\`\\\`

**What to retry:**
- Network errors (ECONNRESET, timeout).
- 5xx server errors.
- 429 Too Many Requests (respect Retry-After header).

**What NOT to retry:**
- 4xx client errors (bad request, auth fail — retry won't help).
- Non-idempotent operations without idempotency key (POST without key).

**Max retries:**
- Usually 3-5. Beyond: dead letter / human action.

**Retry budgets:**
Netflix pattern: limit total retries per second to avoid retry storms.
\\\`\\\`\\\`
If success rate > 80%: retry freely.
If success rate < 80%: retry budget depletes, block retries.
\\\`\\\`\\\`

**Retry Storm anti-pattern:**

Service degraded → each caller retries → 3x load → service crashes completely.

Mitigation:
- Exponential backoff + jitter.
- Circuit breaker.
- Retry budget.
- Request hedging only when below threshold.

**Circuit Breaker Pattern:**

Inspired by electrical circuit breaker: trip after failures to prevent damage.

**States:**

\\\`\\\`\\\`
       CLOSED (normal)
          |
          | failures > threshold
          ↓
        OPEN (fail fast)
          |
          | cooldown expires
          ↓
      HALF-OPEN (test)
      /           \\
  success       failure
    ↓              ↓
  CLOSED         OPEN
\\\`\\\`\\\`

**Closed**: requests pass through, track failure count.
**Open**: requests fail immediately (don't even try) → fast failure, dependency relieved.
**Half-open**: after cooldown (30s), allow one test request. Success → close. Fail → re-open.

**Implementation:**

\\\`\\\`\\\`js
class CircuitBreaker {
  constructor({ threshold = 5, cooldown = 30000 } = {}) {
    this.threshold = threshold;
    this.cooldown = cooldown;
    this.state = 'CLOSED';
    this.failures = 0;
    this.nextTry = 0;
  }

  async exec(fn) {
    if (this.state === 'OPEN') {
      if (Date.now() < this.nextTry) {
        throw new Error('Circuit breaker OPEN');
      }
      this.state = 'HALF_OPEN';
    }

    try {
      const result = await fn();
      this.onSuccess();
      return result;
    } catch (e) {
      this.onFailure();
      throw e;
    }
  }

  onSuccess() {
    this.failures = 0;
    this.state = 'CLOSED';
  }

  onFailure() {
    this.failures++;
    if (this.failures >= this.threshold || this.state === 'HALF_OPEN') {
      this.state = 'OPEN';
      this.nextTry = Date.now() + this.cooldown;
    }
  }
}

const breaker = new CircuitBreaker({ threshold: 5, cooldown: 30000 });
const result = await breaker.exec(() => fetch('/api/service'));
\\\`\\\`\\\`

**Libraries:** Hystrix (Netflix, deprecated), Resilience4j (Java), opossum (Node).

**Fallback on circuit open:**
\\\`\\\`\\\`js
try {
  return await breaker.exec(() => fetchRecommendations(userId));
} catch (e) {
  // Service down → serve cached / default
  return defaultRecommendations;
}
\\\`\\\`\\\`

Graceful degradation.

**Bulkhead Pattern:**

Isolate resources per dependency:
\\\`\\\`\\\`js
const dbPool = new Pool({ max: 20 });          // DB-dedicated
const paymentPool = new Pool({ max: 10 });     // Payment API
const analyticsPool = new Pool({ max: 5 });    // Analytics (non-critical)
\\\`\\\`\\\`

Analytics API slow → consumes analytics pool only, doesn't exhaust DB pool.

Separate thread pools, connection pools, queues per dependency.

**Combined pattern — resilient service call:**

\\\`\\\`\\\`js
async function callUserService(userId) {
  return await bulkhead.exec(async () => {
    return await breaker.exec(async () => {
      return await retry(async () => {
        return await withTimeout(
          () => fetch(\`http://users/\${userId}\`),
          3000
        );
      }, { retries: 3, backoff: 'exponential', jitter: true });
    });
  });
}
\\\`\\\`\\\`

Layers:
- Timeout per attempt.
- Retry transient failures.
- Circuit breaker on cumulative failures.
- Bulkhead limits blast radius.

**Interview answer:**
"Reliability me four patterns together use karta hu. Timeouts zaroori — thread/connection hanging slow dependency pe pool exhaust, cascading outage. Values depend on call type — fast internal 1-3s, DB 5s, third-party 10s. Deadline propagate down call chain. Retries exponential backoff with jitter — naive immediate retry load amplify, synchronized retry storm. Only retry transient (5xx, timeouts) + idempotent — 4xx retry waste. Retry budget Netflix-style prevents storms. Circuit breaker failures track, threshold crossed after open karo (fail fast, dependency relieve) → half-open test request after cooldown → close on success. Prevents cascading failure. Bulkhead resources isolate per dependency — slow analytics API DB pool exhaust nahi kare. Fallback on circuit open graceful degradation (cached/default data). Combined: timeout → retry → circuit → bulkhead layered."`,
    example: `// Full resilient HTTP client
const CircuitBreaker = require('opossum');

const breaker = new CircuitBreaker(
  async (url, opts) => {
    const controller = new AbortController();
    const t = setTimeout(() => controller.abort(), opts.timeout || 3000);
    try {
      const res = await fetch(url, { signal: controller.signal });
      if (res.status >= 500) throw new Error(\`5xx \${res.status}\`);
      return await res.json();
    } finally {
      clearTimeout(t);
    }
  },
  {
    timeout: 3000,
    errorThresholdPercentage: 50,  // 50% errors → open
    resetTimeout: 30000,             // test again after 30s
    rollingCountTimeout: 10000,      // 10s window
  }
);

breaker.fallback(() => ({ cached: true, data: [] }));

async function retryWithBackoff(fn, { retries = 3, baseMs = 1000 } = {}) {
  for (let i = 0; i <= retries; i++) {
    try {
      return await fn();
    } catch (e) {
      if (i === retries) throw e;
      if (!isRetryable(e)) throw e;
      const delay = Math.random() * Math.pow(2, i) * baseMs;  // full jitter
      await new Promise(r => setTimeout(r, delay));
    }
  }
}

function isRetryable(err) {
  const code = err.response?.status;
  return !code || code >= 500 || code === 429 || code === 408 ||
    err.code === 'ECONNRESET' || err.code === 'ETIMEDOUT';
}

async function fetchUser(id) {
  return retryWithBackoff(() => breaker.fire(\`/users/\${id}\`, { timeout: 2000 }));
}`,
  },
  {
    question: "Rate limiting — algorithms and implementation",
    difficulty: 'Hard',
    answer: `Rate limiting restricts how many requests a client makes in a time window, protecting your system from abuse, DDoS, buggy clients, and enforcing fair use. Three common algorithms: token bucket (tokens refill at a fixed rate; each request consumes one — allows controlled bursts), leaky bucket (requests leak out at steady rate; overflow rejected), fixed window (count requests per minute/hour — simple but allows 2x burst at window boundary), sliding window (smooth rolling count — more accurate, more memory). Enforce at edge first (CDN, API gateway) to shed cheap, bad traffic; backend layer catches what gets through. Keys: per IP, per API key, per user, per endpoint. Response: 429 Too Many Requests + Retry-After header. Distributed enforcement needs shared counter (Redis INCR with EXPIRE).`,
    hinglish: `Rate limiting production APIs ka non-negotiable defense — abuse, DDoS, buggy clients se bachao.

**Why rate limit:**

1. **Prevent abuse**: scraping, brute-force logins, spam.
2. **Fair usage**: free tier 100/day, paid 10K/day.
3. **Protect backend**: one client ka burst DB overload na kare.
4. **DDoS mitigation**: automated tools block.
5. **Cost control**: third-party APIs charge per call.

**Where to enforce:**

Layered defense:
\\\`\\\`\\\`
Client → CDN (basic) → API Gateway (per-user) → Service (fine-grained) → DB
\\\`\\\`\\\`

Catch at the earliest layer — cheaper, closer to source.

**Rate limit keys — what to count:**

- **Per IP**: simplest, shared IPs problematic (corporate, mobile NAT).
- **Per API key**: B2B/SaaS clients.
- **Per user**: authenticated requests.
- **Per endpoint**: /login stricter than /me.
- **Combined**: (user, endpoint) tuple.

**Response:**
HTTP 429 Too Many Requests:
\\\`\\\`\\\`http
HTTP/1.1 429 Too Many Requests
Retry-After: 30
X-RateLimit-Limit: 100
X-RateLimit-Remaining: 0
X-RateLimit-Reset: 1735929000
\\\`\\\`\\\`

Client respects Retry-After.

**Algorithms:**

**1. Fixed Window Counter:**

Count requests per minute. Reset at minute boundary.

\\\`\\\`\\\`js
async function allow(key, limit, windowSec) {
  const now = Math.floor(Date.now() / 1000);
  const windowKey = \\\`rl:\\\${key}:\\\${Math.floor(now / windowSec)}\\\`;
  const count = await redis.incr(windowKey);
  if (count === 1) await redis.expire(windowKey, windowSec);
  return count <= limit;
}
\\\`\\\`\\\`

Pros: simple, low memory.
Cons: **2x burst at boundary**. Limit 100/min. 100 requests at 00:59 + 100 at 01:00 = 200 in 2 seconds.

**2. Sliding Window Log:**

Store timestamp of each request. Count how many in last N seconds.

\\\`\\\`\\\`js
async function allow(key, limit, windowSec) {
  const now = Date.now();
  const cutoff = now - windowSec * 1000;

  // Remove old entries
  await redis.zRemRangeByScore(\\\`rl:\\\${key}\\\`, 0, cutoff);

  // Count current
  const count = await redis.zCard(\\\`rl:\\\${key}\\\`);
  if (count >= limit) return false;

  // Add this request
  await redis.zAdd(\\\`rl:\\\${key}\\\`, { score: now, value: \\\`\\\${now}:\\\${Math.random()}\\\` });
  await redis.expire(\\\`rl:\\\${key}\\\`, windowSec);
  return true;
}
\\\`\\\`\\\`

Pros: accurate, no boundary burst.
Cons: memory grows with request count (stores every timestamp).

**3. Sliding Window Counter (approximate):**

Combine current window + previous window's partial count.

\\\`\\\`\\\`js
// At 00:45, limit 100/min:
// Current window (00:00-01:00): 80 requests.
// Previous window (23:00-00:00): 60 requests.
// Interpolate: 60 * (15/60) + 80 = 95 — allow if <100.
\\\`\\\`\\\`

Pros: low memory like fixed, smoother than fixed.
Cons: approximate, not perfectly accurate.

**4. Token Bucket:**

Bucket holds up to N tokens. Tokens refill at rate R/sec. Each request consumes 1 token. If empty, reject.

\\\`\\\`\\\`js
class TokenBucket {
  constructor(capacity, refillPerSec) {
    this.capacity = capacity;
    this.tokens = capacity;
    this.refillRate = refillPerSec;
    this.lastRefill = Date.now();
  }

  tryConsume(n = 1) {
    this.refill();
    if (this.tokens < n) return false;
    this.tokens -= n;
    return true;
  }

  refill() {
    const now = Date.now();
    const elapsed = (now - this.lastRefill) / 1000;
    this.tokens = Math.min(this.capacity, this.tokens + elapsed * this.refillRate);
    this.lastRefill = now;
  }
}

const bucket = new TokenBucket(100, 10);  // 100 capacity, 10/sec refill
\\\`\\\`\\\`

Pros: allows bursts up to capacity, then throttled to steady rate.
Cons: client can save up tokens then burst (feature or bug depending on use case).

Used by: AWS, many cloud APIs.

**5. Leaky Bucket:**

FIFO queue of requests. Processed at fixed rate. Overflow rejected.

Pros: smooths burst traffic (no boundary effect).
Cons: requests delayed in queue, higher latency.

Used by: traditional networking (routers).

**Distributed rate limiting:**

Single node bucket doesn't work in multi-server:
- Server A: 50/100.
- Server B: 50/100.
- Total: 100 but each < limit → both allow more.

Shared Redis for cross-node consistency:
\\\`\\\`\\\`js
async function allow(key, limit, windowSec) {
  const result = await redis.multi()
    .incr(key)
    .expire(key, windowSec)
    .exec();
  return result[0][1] <= limit;
}
\\\`\\\`\\\`

Trade-off: Redis latency per request (~1ms).

**Lua script for atomicity:**
\\\`\\\`\\\`lua
-- rate_limit.lua
local key = KEYS[1]
local limit = tonumber(ARGV[1])
local window = tonumber(ARGV[2])
local now = tonumber(ARGV[3])

local count = redis.call('INCR', key)
if count == 1 then
  redis.call('EXPIRE', key, window)
end
if count > limit then
  return 0  -- reject
end
return 1  -- allow
\\\`\\\`\\\`

Atomic, single network round-trip.

**Local + global hybrid:**

In-memory token bucket per node, synced with Redis periodically.
- Fast (local decision).
- Approximate global limit.

**Cost-based rate limiting:**

Not every request equal. Expensive queries cost 10 tokens, cheap ones 1.
\\\`\\\`\\\`js
app.get('/search', (req, res) => {
  if (!bucket.tryConsume(5)) return res.status(429).end();
  // expensive search
});
\\\`\\\`\\\`

**Progressive rate limit (degrading):**

- Normal: 100/min.
- Warn: 150/min → slow responses.
- Cut off: 200/min → 429.

**Fail-open vs fail-closed:**

Redis down → rate limiter fails:
- **Fail-open**: allow all requests (availability over safety).
- **Fail-closed**: reject all (safety over availability).

API critical path: fail-open usually (don't block users on tool outage).
Security endpoints: fail-closed (stop the brute-force).

**Headers to communicate limits:**

\\\`\\\`\\\`http
X-RateLimit-Limit: 100          # total
X-RateLimit-Remaining: 23       # left in window
X-RateLimit-Reset: 1735929000   # reset timestamp
Retry-After: 30                 # seconds to wait (on 429)
\\\`\\\`\\\`

Clients use these to throttle themselves.

**Interview answer:**
"Rate limiting production APIs ke liye defense — abuse, DDoS, fair use, backend protection. Enforce layered — CDN → gateway → service — earliest layer cheapest. Keys per IP, per API key, per user, per endpoint based on need. Algorithms: fixed window simple but 2x burst at boundary; sliding window log accurate but memory grow; sliding window counter approximation balanced; token bucket (common, AWS) capacity + refill rate, allows controlled bursts; leaky bucket smooth queue-based. Distributed me shared Redis INCR + EXPIRE, Lua script atomic. Fail-open normally (availability), fail-closed security endpoints. 429 response with Retry-After aur X-RateLimit-* headers clients ko self-throttle karne dete hain. Cost-based rate limiting expensive queries zyada tokens charge karti hain — fair resource allocation."`,
    example: `// Express rate limit middleware with Redis
const Redis = require('redis');
const redis = Redis.createClient();

function rateLimit({ limit, windowSec, keyFn }) {
  const script = \`
    local key = KEYS[1]
    local limit = tonumber(ARGV[1])
    local window = tonumber(ARGV[2])
    local count = redis.call('INCR', key)
    if count == 1 then redis.call('EXPIRE', key, window) end
    local ttl = redis.call('TTL', key)
    return { count, ttl }
  \`;

  return async (req, res, next) => {
    const key = \`rl:\${keyFn(req)}\`;
    try {
      const [count, ttl] = await redis.eval(script, {
        keys: [key],
        arguments: [String(limit), String(windowSec)],
      });

      res.setHeader('X-RateLimit-Limit', limit);
      res.setHeader('X-RateLimit-Remaining', Math.max(0, limit - count));
      res.setHeader('X-RateLimit-Reset', Date.now() + ttl * 1000);

      if (count > limit) {
        res.setHeader('Retry-After', ttl);
        return res.status(429).json({ error: 'Rate limit exceeded' });
      }
      next();
    } catch (e) {
      // Fail open — don't block on Redis outage
      logger.warn('rate limit error', e);
      next();
    }
  };
}

// Different limits per endpoint
app.post('/login', rateLimit({
  limit: 5,
  windowSec: 60,
  keyFn: req => req.ip,  // 5 login attempts per minute per IP
}));

app.use('/api/', rateLimit({
  limit: 1000,
  windowSec: 3600,
  keyFn: req => req.user?.id || req.ip,
}));

app.post('/search', rateLimit({
  limit: 100,
  windowSec: 60,
  keyFn: req => req.user.id,
}));`,
  },
  {
    question: "Backpressure, load shedding, bulkhead, graceful degradation",
    difficulty: 'Hard',
    answer: `Four related resilience patterns for handling overload. Backpressure: when consumers can't keep up with producers, signal upstream to slow down (bounded queues, flow control) — prevents unbounded growth and OOMs. Load shedding: when near capacity, intentionally drop/reject some requests (usually low-priority) to keep the system healthy for the rest — return 429/503, degrade features, reject writes while allowing reads. Bulkhead: isolate resources per dependency (separate thread pools, connection pools, queues) so one slow dependency can't exhaust everything — like ship compartments that limit flooding. Graceful degradation: serve a reduced experience instead of failing — cached/stale data, skip non-essential features, simpler UI. Together: bulkheads limit blast, backpressure prevents overload, load shedding keeps lights on under extreme load, graceful degradation masks failures from users.`,
    hinglish: `Reliability patterns — overload hone ka plan already hona chahiye, improvise mat karna.

**Backpressure:**

Producer faster than consumer → queue grows → memory exhausted → OOM crash.

Without backpressure:
\\\`\\\`\\\`
Producer (10K msg/sec) → unbounded queue → Consumer (1K msg/sec)
Queue size grows → memory fills → crash
\\\`\\\`\\\`

With backpressure:
\\\`\\\`\\\`
Producer waits / slows / drops when queue full
Queue stays bounded
\\\`\\\`\\\`

**Mechanisms:**

**1. Bounded queues:**
\\\`\\\`\\\`js
class BoundedQueue {
  constructor(max) {
    this.items = [];
    this.max = max;
  }

  push(item) {
    if (this.items.length >= this.max) {
      throw new Error('Queue full');
    }
    this.items.push(item);
  }
}
\\\`\\\`\\\`

Producer handles rejection — retry, drop, or slow down.

**2. Flow control (TCP-style):**
Consumer advertises available capacity. Producer sends only what fits.

**3. Reactive Streams (Node.js streams, RxJS):**
Built-in pull model — consumer requests N items when ready.
\\\`\\\`\\\`js
readStream.pipe(transformStream).pipe(writeStream);
// pipe handles backpressure automatically
\\\`\\\`\\\`

**4. Semaphore/concurrency limit:**
\\\`\\\`\\\`js
import pLimit from 'p-limit';
const limit = pLimit(10);  // max 10 concurrent

const results = await Promise.all(
  items.map(item => limit(() => process(item)))
);
\\\`\\\`\\\`

**5. Rate limiting on producer:**
API only accepts X RPS; beyond, 429.

**Signal types:**
- Push back (reject new items).
- Slow down (ack rate limit).
- Buffer with max.
- Drop oldest (circular buffer).

**Load Shedding:**

System near capacity → start rejecting to protect what's running.

**Priorities:**
- Reject low-priority first (background jobs, analytics).
- Keep user-facing requests healthy.
- Reject writes before reads.

**Example:**
\\\`\\\`\\\`js
app.use(async (req, res, next) => {
  const load = await getLoadMetric();
  if (load > 0.9) {
    if (!req.critical) {
      return res.status(503).json({ error: 'overloaded, try later' });
    }
  }
  next();
});
\\\`\\\`\\\`

Load signal:
- CPU usage.
- Queue depth.
- Connection pool usage.
- p99 latency spike.

**Netflix adaptive load shedding:**
Monitor latency → latency rising → shed % of requests → latency drops.

**Priority queues:**
\\\`\\\`\\\`
Critical: always process.
Normal: process while <80% load.
Low: process while <50% load.
Spam: drop at any load.
\\\`\\\`\\\`

**Early rejection:**
Reject at LB / gateway before hitting service — cheaper than processing partially.

**Fail fast > queue indefinitely:**
Better 503 immediately than 5-minute hang.

**Bulkhead Pattern:**

Ship metaphor: compartments isolate flooding. One breach ≠ ship sinks.

Software: isolate resources per dependency.

**Thread pool per dependency:**
\\\`\\\`\\\`java
ExecutorService paymentPool = Executors.newFixedThreadPool(10);
ExecutorService analyticsPool = Executors.newFixedThreadPool(5);
ExecutorService dbPool = Executors.newFixedThreadPool(20);
\\\`\\\`\\\`

Analytics API slow → consumes analytics pool only → payments + DB unaffected.

**Connection pools per dependency:**
\\\`\\\`\\\`js
const paymentDb = new Pool({ max: 10, connectionString: '...' });
const ordersDb = new Pool({ max: 20, connectionString: '...' });
\\\`\\\`\\\`

**Memory / quota:**
Queue-per-tenant with size limits in multi-tenant systems.

**Why bulkheads matter:**

Without:
\\\`\\\`\\\`
Analytics API slow → threads waiting → thread pool exhausted →
  all other operations slow → cascading failure
\\\`\\\`\\\`

With:
\\\`\\\`\\\`
Analytics API slow → analytics pool exhausted → analytics fails
Other operations continue normally
\\\`\\\`\\\`

**Pool sizing:**
- Too small: unnecessary rejection.
- Too big: no isolation benefit.
- Rule of thumb: enough for p99 load, ≤10-20% of total capacity.

**Graceful Degradation:**

System under stress → serve reduced experience instead of total failure.

**Examples:**

**1. Recommendation service down → show generic popular items:**
\\\`\\\`\\\`js
async function getRecommendations(userId) {
  try {
    return await recService.get(userId);
  } catch {
    return cached_popular_items;  // fallback
  }
}
\\\`\\\`\\\`

**2. Search service slow → return cached results with "stale" marker:**
\\\`\\\`\\\`js
const results = await search.query(q).catch(() => getCachedResults(q));
\\\`\\\`\\\`

**3. Comments service down → hide comments section, show post:**
\\\`\\\`\\\`jsx
<Post>
  <Content />
  {commentsAvailable && <Comments />}
</Post>
\\\`\\\`\\\`

**4. Reduce quality:**
Images: serve lower resolution.
Video: lower bitrate.
API responses: skip optional fields.

**5. Read-only mode:**
During DB primary failure, promote replica but serve reads only (writes blocked for minutes).

**6. Feature flags for emergency:**
Toggle off expensive features during incident.

**7. Static fallback:**
CDN serves last-known-good HTML if origin down.

**Netflix Chaos Engineering:**
Deliberately break things in production to ensure graceful degradation:
- Chaos Monkey (kill instances).
- Latency Monkey (inject delays).
- Chaos Kong (take down entire region).

Prove the system handles failure gracefully.

**Combining the four:**

High-load production API:

\\\`\\\`\\\`js
// Bulkhead
const criticalPool = new Pool({ max: 100 });
const analyticsPool = new Pool({ max: 20 });

// Backpressure
const jobQueue = new BoundedQueue(10000);

// Load shedding
app.use(async (req, res, next) => {
  if (currentLoad > 0.9 && req.priority === 'low') {
    return res.status(503).end();
  }
  next();
});

// Graceful degradation
async function getFeed(userId) {
  try {
    return await recommendations.get(userId);
  } catch (e) {
    metrics.increment('degraded.feed');
    return defaultFeed();
  }
}
\\\`\\\`\\\`

**Interview answer:**
"Overload reliability ke liye 4 patterns. Backpressure producers slow karte hain jab consumers keep up nahi kar sakte — bounded queues, flow control, concurrency limits (semaphore). Load shedding extreme load pe intentionally drop low-priority requests, keeps system responsive for critical — 429/503 responses, writes before reads reject. Bulkhead resources per-dependency isolate (separate thread/connection pools) — slow analytics API DB pool exhaust nahi kare, ship compartment analogy. Graceful degradation reduced experience serve karta hai total fail ke bajay — recommendations down pe cached popular items, search slow pe stale results with marker, comments down pe hide but post show. Netflix Chaos Engineering (Chaos Monkey) prove karta hai system gracefully handle kare. Combined use: bulkhead blast radius limit, backpressure OOM prevent, load shedding keeps lights on, graceful degradation user-visible impact mask. Health signals: CPU, queue depth, p99 latency drive these decisions."`,
    example: `// Bulkhead + backpressure + load shedding + degradation
const pLimit = require('p-limit');

// Bulkhead: separate concurrency per dependency
const criticalLimit = pLimit(50);
const analyticsLimit = pLimit(10);

// Backpressure: bounded queue
const BoundedQueue = require('./bounded-queue');
const jobQueue = new BoundedQueue(5000);

// Load shedding middleware
let currentLoad = 0;
setInterval(() => { currentLoad = measureCpu() / 100; }, 1000);

app.use((req, res, next) => {
  if (currentLoad > 0.9 && req.path.startsWith('/analytics')) {
    return res.status(503).json({ error: 'overloaded' });
  }
  if (currentLoad > 0.95 && req.method !== 'GET') {
    return res.status(503).json({ error: 'read-only mode' });
  }
  next();
});

// Graceful degradation with fallback
app.get('/feed', async (req, res) => {
  try {
    const personalized = await criticalLimit(() => recsService.get(req.user.id));
    res.json({ items: personalized, degraded: false });
  } catch (e) {
    metrics.increment('degraded.feed');
    const fallback = await cache.get('popular_feed') || [];
    res.json({ items: fallback, degraded: true });
  }
});

// Enqueue with rejection on full
app.post('/jobs', (req, res) => {
  try {
    jobQueue.push({ type: req.body.type, data: req.body.data });
    res.json({ queued: true });
  } catch {
    res.status(429).json({ error: 'queue full, try later' });
  }
});`,
  },
  {
    question: "Dead Letter Queue, outbox pattern, saga pattern",
    difficulty: 'Hard',
    answer: `These three patterns solve different distributed data problems. DLQ (Dead Letter Queue): messages that fail processing repeatedly move to a separate queue instead of blocking the main one — operators investigate, fix, replay. Outbox pattern: when a business operation needs to write to a DB and publish an event, the dual write is unsafe (DB succeeds but publish fails → lost event, or vice versa). Solution: write event to an "outbox" table in the same DB transaction as the state change; a separate relay process reads the outbox and publishes to the broker, deleting on success. Saga pattern: for multi-service workflows (order → payment → shipping), use a sequence of local transactions with compensating actions on failure instead of distributed ACID. Choreography (services react to events) or orchestration (central coordinator). Replaces expensive and fragile 2PC.`,
    hinglish: `Advanced event-driven patterns — messaging aur transactions ki real challenges solve karte hain.

**Dead Letter Queue (DLQ):**

Scenario: message processing fails:
- Bug in consumer code.
- Malformed message.
- Downstream service down.

Default: message retries endlessly → blocks queue → backlog grows.

Solution: after N retries, move to DLQ.

**DLQ setup (SQS example):**
\\\`\\\`\\\`
Main queue: orders-queue
  - maxReceiveCount: 5
  - deadLetterTargetArn: orders-dlq

Flow:
  1. Message arrives.
  2. Consumer tries → fails.
  3. SQS requeues.
  4. After 5 failed attempts → moves to orders-dlq.
  5. Main queue unblocked for other messages.
  6. Human investigates DLQ, fixes bug, replays.
\\\`\\\`\\\`

**DLQ actions:**
- Monitor DLQ depth → alert.
- Inspect messages (why failed?).
- Fix bug.
- Replay: dump DLQ → re-push to main queue.
- Archive: too old → delete.

**Tools:** AWS SQS, Kafka (via error topic), RabbitMQ DLX.

**Without DLQ — common bugs:**
\\\`\\\`\\\`js
async function processMessage(msg) {
  try { await handle(msg); }
  catch (e) { /* swallow — message lost */ }
}
\\\`\\\`\\\`

Fix:
\\\`\\\`\\\`js
async function processMessage(msg) {
  try {
    await handle(msg);
  } catch (e) {
    if (msg.attemptCount > 5) {
      await dlq.send(msg);
      return;  // don't retry
    }
    throw e;  // bubble up → broker requeues
  }
}
\\\`\\\`\\\`

**Outbox Pattern:**

**The dual write problem:**

\\\`\\\`\\\`js
async function createOrder(order) {
  await db.orders.insert(order);              // step 1
  await broker.publish('order-created', order);  // step 2
}
\\\`\\\`\\\`

Problem:
- Step 1 succeeds, step 2 fails (broker down, network glitch).
- DB has order, no one knows (event lost).
- Downstream services never see the order.

Reverse case:
\\\`\\\`\\\`js
await broker.publish('order-created', order);  // step 1
await db.orders.insert(order);                 // step 2
\\\`\\\`\\\`
- Step 1 succeeds, step 2 fails.
- Event published for non-existent order → downstream processes invalid data.

**Solution — Outbox table:**

\\\`\\\`\\\`sql
CREATE TABLE outbox (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  aggregate_type VARCHAR(50),       -- 'Order'
  aggregate_id UUID,
  event_type VARCHAR(50),           -- 'OrderCreated'
  payload JSONB,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  published_at TIMESTAMPTZ
);
\\\`\\\`\\\`

Write in same transaction:
\\\`\\\`\\\`js
async function createOrder(order) {
  await db.transaction(async (trx) => {
    await trx.orders.insert(order);
    await trx.outbox.insert({
      aggregate_type: 'Order',
      aggregate_id: order.id,
      event_type: 'OrderCreated',
      payload: order,
    });
  });
  // Both or neither — atomic
}
\\\`\\\`\\\`

Separate relay process:
\\\`\\\`\\\`js
async function outboxRelay() {
  while (true) {
    const unpublished = await db.outbox.where({ published_at: null }).limit(100);
    for (const event of unpublished) {
      try {
        await broker.publish(event.event_type, event.payload);
        await db.outbox.update(event.id, { published_at: new Date() });
      } catch (e) {
        logger.error('publish failed', e);
        break;  // try again later
      }
    }
    await sleep(1000);
  }
}
\\\`\\\`\\\`

Guarantees:
- Event stored atomically with state.
- Relay publishes reliably (at-least-once).
- Downstream deduplicates (idempotent consumer).

**Alternative: CDC (Change Data Capture):**
Tools like Debezium read DB transaction log → stream to Kafka. No outbox table needed.

**Transactional Outbox + Kafka Connect:**
Debezium reads outbox table changes → publishes to Kafka → deletes outbox row.

**Saga Pattern:**

Multi-service workflow:
\\\`\\\`\\\`
Order placement:
1. Create order (Orders service)
2. Reserve inventory (Inventory service)
3. Charge payment (Payments service)
4. Create shipment (Shipping service)
5. Send confirmation (Notifications service)
\\\`\\\`\\\`

If step 3 fails, steps 1-2 need rollback.

**2PC (Two-Phase Commit) approach:**
- Coordinator asks all services to prepare.
- All ready → commit.
- Blocks on coordinator failure.
- Services locked during coordination.
- Doesn't scale.

**Saga approach:**
Local transactions + compensating transactions.

\\\`\\\`\\\`
Forward:                      Compensating (on failure):
1. Create order               → Cancel order
2. Reserve inventory          → Release inventory
3. Charge payment             → Refund payment
4. Create shipment            → Cancel shipment
5. Send confirmation          → Send cancellation
\\\`\\\`\\\`

Each service does local ACID transaction, publishes event, next service reacts.

**Two styles:**

**1. Choreography — event-driven:**

No central coordinator. Services react to events.

\\\`\\\`\\\`
OrderCreated → Inventory service → InventoryReserved
InventoryReserved → Payment service → PaymentCharged
PaymentCharged → Shipping service → ShipmentCreated
ShipmentCreated → Notification service → NotificationSent

If PaymentFailed:
  → Inventory service → InventoryReleased
  → Orders service → OrderCancelled
\\\`\\\`\\\`

Pros:
- Loose coupling.
- Services evolve independently.

Cons:
- Hard to understand flow (distributed).
- Cyclic dependencies possible.

**2. Orchestration — central coordinator:**

Saga orchestrator runs the workflow:

\\\`\\\`\\\`js
class OrderSaga {
  async execute(order) {
    try {
      await orders.create(order);
      await inventory.reserve(order.items);
      await payments.charge(order.payment);
      await shipping.create(order);
      await notifications.send(order);
    } catch (e) {
      await this.compensate(e);
      throw e;
    }
  }

  async compensate(error) {
    // Reverse completed steps
    if (shipping.created) await shipping.cancel();
    if (payments.charged) await payments.refund();
    if (inventory.reserved) await inventory.release();
    if (orders.created) await orders.cancel();
  }
}
\\\`\\\`\\\`

Tools: AWS Step Functions, Netflix Conductor, Temporal, Zeebe.

Pros:
- Clear flow in one place.
- Easier to debug, visualize.
- Timeout + retry per step.

Cons:
- Coordinator becomes complex.
- Can be SPOF if not HA.

**Handling saga failures:**

**Retryable failures:**
Transient network / rate limit → retry step N times.

**Non-retryable failures:**
Business rule violation (insufficient inventory) → compensate.

**Compensation failures:**
If compensating action fails → human intervention. Log, alert.

**Example end-to-end:**

Order service with outbox + saga + DLQ:

\\\`\\\`\\\`js
// Place order
async function placeOrder(input) {
  const orderId = uuid();
  await db.transaction(async (trx) => {
    await trx.orders.insert({ id: orderId, status: 'pending', ...input });
    await trx.outbox.insert({
      type: 'OrderPlaced',
      payload: { orderId, items: input.items, userId: input.userId },
    });
  });
  return { orderId };
}

// Separate relay publishes to Kafka

// Inventory consumer
consumer.on('OrderPlaced', async (event) => {
  try {
    await db.transaction(async (trx) => {
      const ok = await trx.inventory.reserve(event.items);
      if (!ok) throw new Error('insufficient stock');
      await trx.outbox.insert({
        type: 'InventoryReserved',
        payload: { orderId: event.orderId },
      });
    });
  } catch (e) {
    await outbox.insert({
      type: 'InventoryReservationFailed',
      payload: { orderId: event.orderId, reason: e.message },
    });
  }
});

// Orders service listens for failures and compensates
consumer.on('InventoryReservationFailed', async (event) => {
  await db.orders.update(event.orderId, { status: 'cancelled' });
});

// Failed messages after 5 retries → DLQ for human review
\\\`\\\`\\\`

**Interview answer:**
"Teen complementary patterns distributed messaging + transactions ke liye. DLQ repeated failures handle karti hai — main queue me block na ho, N retries ke baad separate queue me jaate hain, humans investigate + replay. Outbox pattern dual-write problem solve karti hai — DB + event publish me from inconsistency: event outbox table me same transaction me likho, separate relay broker pe publish karti hai, success pe delete/mark. CDC tools (Debezium) outbox automate karte hain. Saga pattern multi-service workflow ke liye 2PC se better — local transactions + compensating actions chain. Choreography events se react karte hain (loose coupled, hard to visualize), orchestration central coordinator (Temporal, Step Functions) flow explicit (easy debug, SPOF risk). Compensations idempotent hone chahiye. Together outbox se events reliable, saga se workflow coordinate, DLQ se failures isolate."`,
    example: `// Outbox pattern end-to-end
async function createPayment(order) {
  return db.transaction(async (trx) => {
    const payment = await trx.payments.insert({
      id: uuid(),
      order_id: order.id,
      amount: order.amount,
      status: 'pending',
    });

    await trx.outbox.insert({
      aggregate_type: 'Payment',
      aggregate_id: payment.id,
      event_type: 'PaymentCreated',
      payload: payment,
    });

    return payment;
  });
}

// Relay (runs in separate process)
async function relayPolling() {
  while (true) {
    const events = await db.query(\`
      SELECT * FROM outbox
      WHERE published_at IS NULL
      ORDER BY created_at
      LIMIT 100
    \`);

    for (const event of events) {
      try {
        await kafka.send({ topic: event.event_type, messages: [{
          key: event.aggregate_id,
          value: JSON.stringify(event.payload),
        }] });
        await db.query('UPDATE outbox SET published_at=NOW() WHERE id=$1', [event.id]);
      } catch (e) {
        logger.error('relay publish failed', { eventId: event.id, err: e });
        break;
      }
    }
    await sleep(1000);
  }
}

// Saga orchestrator (Temporal-style pseudocode)
async function orderWorkflow(orderId, input) {
  const compensations = [];
  try {
    await orders.create(orderId, input);
    compensations.push(() => orders.cancel(orderId));

    await inventory.reserve(orderId, input.items);
    compensations.push(() => inventory.release(orderId));

    await payments.charge(orderId, input.payment);
    compensations.push(() => payments.refund(orderId));

    await shipping.schedule(orderId);
    return { success: true };
  } catch (e) {
    for (const compensate of compensations.reverse()) {
      try { await compensate(); }
      catch (cErr) { logger.error('compensation failed', cErr); }
    }
    throw e;
  }
}`,
  },

  {
    question: "SLI, SLO, SLA, observability — metrics, logs, tracing",
    difficulty: 'Hard',
    answer: `SLI (Service Level Indicator) is a measured metric — availability %, p95 latency, error rate. SLO (Service Level Objective) is a target for that SLI ("99.9% of requests under 200ms over 30 days"). SLA (Service Level Agreement) is an external commitment with contractual penalties. Error budget = 100% − SLO; teams can "spend" it on risky changes without breaching the SLO. Observability has three pillars: metrics (time-series numbers for dashboards + alerts — Prometheus/Datadog), structured logs (JSON key-value fields, queryable in ELK/Loki/CloudWatch — request IDs let you join across services), distributed tracing (one trace per request spanning all services — Jaeger/Zipkin/OpenTelemetry — essential in microservices to find where latency went). Monitor the Four Golden Signals: latency, traffic, errors, saturation.`,
    hinglish: `Reliable production operate karne ke liye SLO-driven approach + 3 pillars of observability critical.

**SLI/SLO/SLA distinction:**

**SLI — Service Level Indicator:**
- Measured metric.
- Examples:
  - Availability: successful requests / total requests.
  - Latency: p95 response time.
  - Error rate: 5xx / total.
  - Throughput: requests per second.
  - Data freshness: time since last update.

**SLO — Service Level Objective:**
- Target for SLI.
- Examples:
  - 99.9% of requests return < 200ms over 30-day window.
  - Availability >= 99.95% over 90 days.
  - Error rate < 0.1% monthly.

**SLA — Service Level Agreement:**
- External contractual commitment.
- Usually weaker than internal SLO (buffer).
- Example: SLO 99.9%, SLA 99.5% to customer.
- Penalty on breach (credits, refunds).

**Error Budget:**
\\\`\\\`\\\`
Error budget = 100% - SLO
If SLO = 99.9%, budget = 0.1% = ~43 min/month downtime
\\\`\\\`\\\`

Budget "spend":
- Risky deploys acceptable while budget available.
- Budget depleted → freeze non-critical changes, focus on reliability.

This aligns dev velocity with reliability instead of opposing them.

**Choosing SLIs — user-centric:**

Don't measure what's easy; measure what users care about.

User journey → SLI:
- Can I load the page? → availability.
- Does it load fast? → latency.
- Did it give correct data? → correctness.

Avoid: CPU %, memory (internal — doesn't matter to user directly).

**Four Golden Signals (Google SRE):**

1. **Latency**: time to serve a request.
2. **Traffic**: demand (RPS, QPS).
3. **Errors**: failure rate.
4. **Saturation**: resource utilization (near capacity?).

Dashboard each service's golden signals → spot issues quickly.

**RED method (per-request):**
- **R**ate: requests/sec.
- **E**rrors: failed requests/sec.
- **D**uration: latency.

**USE method (per-resource):**
- **U**tilization: % busy.
- **S**aturation: queue depth.
- **E**rrors: system-level.

**Three Pillars of Observability:**

**1. Metrics (time-series):**

Numeric data over time.

Tools: Prometheus, Datadog, CloudWatch, Grafana.

Example — track latency:
\\\`\\\`\\\`js
const histogram = new prometheus.Histogram({
  name: 'http_request_duration_seconds',
  help: 'HTTP request duration',
  labelNames: ['method', 'route', 'status'],
  buckets: [0.01, 0.05, 0.1, 0.5, 1, 5],
});

app.use((req, res, next) => {
  const end = histogram.startTimer({ method: req.method });
  res.on('finish', () => {
    end({ route: req.route?.path, status: res.statusCode });
  });
  next();
});
\\\`\\\`\\\`

Dashboards:
- Latency percentiles.
- Error rates by endpoint.
- Traffic patterns.

Alerting:
\\\`\\\`\\\`yaml
# Prometheus alert
alert: HighErrorRate
expr: rate(errors[5m]) / rate(requests[5m]) > 0.05
for: 5m
annotations:
  summary: Error rate above 5% for 5 min
\\\`\\\`\\\`

Metrics cheap to store, aggregated — great for alerts and trends.

Limitation: no high-cardinality (userId with millions of values → too many time series).

**2. Structured Logging:**

Logs as JSON key-value:
\\\`\\\`\\\`json
{
  "timestamp": "2025-01-01T10:00:00Z",
  "level": "error",
  "service": "payments",
  "requestId": "abc-123",
  "userId": "user-456",
  "event": "payment_failed",
  "amount": 500,
  "currency": "INR",
  "errorCode": "insufficient_funds"
}
\\\`\\\`\\\`

Tools: ELK (Elasticsearch, Logstash, Kibana), Loki + Grafana, CloudWatch, Splunk.

Benefits over plain text:
- Query by field: \\\`service=payments AND errorCode=insufficient_funds\\\`.
- Aggregations: count errors per userId.
- Join: all logs for requestId abc-123.

Request ID propagation:
\\\`\\\`\\\`js
app.use((req, res, next) => {
  req.requestId = req.headers['x-request-id'] || uuid();
  logger.child({ requestId: req.requestId });
  next();
});
\\\`\\\`\\\`

Pass requestId downstream — correlate across services.

**Logging best practices:**
- Structured (JSON).
- Include requestId, userId, service.
- Don't log sensitive data (passwords, PII).
- Log level: debug (dev), info (notable), warn (concerning), error (critical).
- Sampling in high-throughput paths.

**3. Distributed Tracing:**

One request → many services. Where did time go?

Tools: Jaeger, Zipkin, Tempo, AWS X-Ray, Datadog APM, OpenTelemetry.

Concept:
- Trace: one request's full journey.
- Span: one operation within trace (e.g., DB call).
- Trace ID: unique per request.
- Span ID: unique per operation.
- Parent-child: spans form a tree.

\\\`\\\`\\\`
Trace: abc-123 (total 500ms)
├─ Span: API Gateway (10ms)
│  └─ Span: Users service (350ms)
│     ├─ Span: DB query (300ms) ← bottleneck
│     └─ Span: Cache read (5ms)
└─ Span: Analytics (async, 120ms)
\\\`\\\`\\\`

Instrumentation:
\\\`\\\`\\\`js
const { NodeSDK } = require('@opentelemetry/sdk-node');

const sdk = new NodeSDK({
  traceExporter: new OTLPTraceExporter({ url: 'http://jaeger:4318/v1/traces' }),
  instrumentations: [getNodeAutoInstrumentations()],
});
sdk.start();

// Manual span
const tracer = opentelemetry.trace.getTracer('my-service');
async function processOrder(id) {
  const span = tracer.startSpan('processOrder');
  try {
    span.setAttribute('orderId', id);
    const order = await db.orders.find(id);
    await payment.charge(order);
    span.setStatus({ code: SpanStatusCode.OK });
  } catch (e) {
    span.recordException(e);
    span.setStatus({ code: SpanStatusCode.ERROR });
    throw e;
  } finally {
    span.end();
  }
}
\\\`\\\`\\\`

**OpenTelemetry:**
Vendor-neutral standard. Instrument once, export to any backend.

**Correlation — three pillars together:**

\\\`\\\`\\\`
User reports slow page:
1. Metrics show: latency spike at 10:30am.
2. Traces show: slow DB queries in that window.
3. Logs show: specific requestId with 2s DB query on orders table.
4. Root cause: missing index.
\\\`\\\`\\\`

Common request ID / trace ID tie them together.

**Alerting:**

**Symptom-based (preferred):**
- Alert on SLO breach ("error rate > 1%").
- Users-affecting.

**Cause-based (secondary):**
- Alert on CPU 90% — user may still be fine.
- Avoid noise.

**Alert fatigue — manage:**
- Pageable alerts rare (bad experience woken up at 3am for non-issue).
- Non-pageable: email/Slack.
- Runbooks: what to do when alert fires.

**Dashboards:**
- **Golden signals per service**.
- **Business metrics** (orders/min, revenue).
- **Dependencies health**.
- **Error budget burn rate**.

**SRE practices:**

**Postmortems:**
Every incident → postmortem.
- Timeline.
- Root cause.
- Impact (SLO/error budget).
- Action items.
- Blameless culture.

**Chaos Engineering:**
Deliberate failures in production to find weaknesses.
- Chaos Monkey (Netflix).
- Verify graceful degradation.

**Interview answer:**
"SLI measured metric (p95 latency, error rate), SLO target (99.9% < 200ms), SLA external contractual with penalties — SLO usually tighter than SLA as buffer. Error budget = 100% - SLO allows teams to spend on risky changes; depleted → freeze non-critical, focus reliability. Observability 3 pillars. Metrics (Prometheus) time-series for dashboards + alerts, cheap aggregated but low cardinality. Structured logs (JSON key-value, ELK/Loki) requestId propagate karo across services — join karne ke liye. Distributed tracing (Jaeger, OpenTelemetry) request journey across microservices visualize karta hai — bottleneck find karne me critical. OpenTelemetry vendor-neutral standard. Four Golden Signals latency/traffic/errors/saturation har service pe monitor. Alerts symptom-based preferred (SLO-breach) over cause-based (CPU). Postmortems blameless culture, chaos engineering gracefully degradation verify karte hain."`,
    example: `// Three pillars together with OpenTelemetry
const opentelemetry = require('@opentelemetry/api');
const { context, trace } = opentelemetry;
const pino = require('pino');
const prometheus = require('prom-client');

// Metrics
const httpDuration = new prometheus.Histogram({
  name: 'http_request_duration_seconds',
  help: 'HTTP request duration',
  labelNames: ['method', 'route', 'status'],
  buckets: [0.01, 0.1, 0.5, 1, 5],
});
const httpErrors = new prometheus.Counter({
  name: 'http_errors_total',
  help: 'HTTP errors',
  labelNames: ['route', 'status'],
});

// Structured logger
const logger = pino({
  base: { service: 'orders', version: process.env.APP_VERSION },
});

app.use((req, res, next) => {
  req.requestId = req.headers['x-request-id'] || crypto.randomUUID();
  req.log = logger.child({ requestId: req.requestId });

  const span = trace.getActiveSpan();
  if (span) span.setAttribute('http.requestId', req.requestId);

  const end = httpDuration.startTimer({ method: req.method });
  res.on('finish', () => {
    end({ route: req.route?.path, status: res.statusCode });
    if (res.statusCode >= 500) {
      httpErrors.inc({ route: req.route?.path, status: res.statusCode });
      req.log.error({ status: res.statusCode }, 'request failed');
    }
  });

  next();
});

// Manual span
const tracer = trace.getTracer('orders-service');

async function createOrder(input) {
  const span = tracer.startSpan('createOrder', { attributes: { userId: input.userId } });
  try {
    const order = await db.orders.insert(input);
    logger.info({ orderId: order.id, userId: input.userId }, 'order_created');
    span.setStatus({ code: opentelemetry.SpanStatusCode.OK });
    return order;
  } catch (e) {
    span.recordException(e);
    logger.error({ err: e, userId: input.userId }, 'order_creation_failed');
    throw e;
  } finally {
    span.end();
  }
}

// Prometheus endpoint
app.get('/metrics', async (req, res) => {
  res.set('Content-Type', prometheus.register.contentType);
  res.end(await prometheus.register.metrics());
});`,
  },
  {
    question: "Deployments — blue-green, canary, rolling, feature flags, expand-contract",
    difficulty: 'Medium',
    answer: `Four main strategies. Rolling deployment updates instances a few at a time — simple, zero-downtime, slow rollback (reverse the roll). Blue-green runs two complete environments; cut all traffic at once from blue (old) to green (new) — fastest rollback (switch back), 2x infrastructure cost. Canary sends a small % of traffic (1%, 5%, 25%, 100%) to new version while monitoring errors — best for risk detection, slow rollout. Feature flags toggle code paths at runtime — ship dark, enable for internal users first, then gradually roll out, kill switch if issues — independent of deploy. Expand-and-contract for database migrations: first "expand" (add new column/table alongside old, dual-write), release, migrate data, release again to use only new ("contract" — remove old). Allows safe rollbacks of code without breaking DB.`,
    hinglish: `Zero-downtime deployments aur safe rollouts modern DevOps ka standard — strategy choose karna tradeoffs par depend.

**Rolling Deployment (default):**

Instances gradually update.
\\\`\\\`\\\`
Before: [v1][v1][v1][v1]
Step 1: [v1][v1][v1][v2]  (1 updated, 1 removed from LB temporarily)
Step 2: [v1][v1][v2][v2]
Step 3: [v1][v2][v2][v2]
Step 4: [v2][v2][v2][v2]
\\\`\\\`\\\`

Pros:
- No extra infrastructure.
- Zero-downtime.
- Simple with orchestrators (Kubernetes rolling update default).

Cons:
- Slow (one at a time).
- Both versions running → compatibility concerns (API + DB).
- Rollback slow (reverse the roll).

Kubernetes:
\\\`\\\`\\\`yaml
strategy:
  type: RollingUpdate
  rollingUpdate:
    maxUnavailable: 1
    maxSurge: 1
\\\`\\\`\\\`

**Blue-Green Deployment:**

Two environments, switch traffic at once.
\\\`\\\`\\\`
Blue (live):    [v1][v1][v1][v1]
Green (staged): [v2][v2][v2][v2]  ← prepare, warm up, test

Switch LB from blue → green.
Blue kept idle for instant rollback.

After confidence: terminate blue or use for next round.
\\\`\\\`\\\`

Pros:
- Fastest rollback (flip LB back).
- Test fully before cutover.
- No mixed versions.

Cons:
- 2x infrastructure cost (short periods).
- DB can be shared (compatibility concern).
- Sudden cutover — all users at once see new.

Good for:
- Critical services.
- Infrastructure that supports idle environment.

**Canary Deployment:**

Small % traffic → new version. Monitor. Grow gradually.
\\\`\\\`\\\`
v1: 100%
→ v1: 99%, v2: 1%   (monitor error rates)
→ v1: 95%, v2: 5%
→ v1: 75%, v2: 25%
→ v1: 50%, v2: 50%
→ v1: 0%, v2: 100%
\\\`\\\`\\\`

Pros:
- Catch bugs with small blast radius.
- Automated promotion based on SLOs.
- Compare metrics between old and new.

Cons:
- Slow (hours to days for full rollout).
- Complex tooling (Argo Rollouts, Flagger, Spinnaker).
- Need good observability.

Automated gates:
\\\`\\\`\\\`yaml
# Flagger canary analysis
canary:
  analysis:
    interval: 30s
    threshold: 5
    metrics:
    - name: request-success-rate
      thresholdRange: { min: 99 }
    - name: request-duration
      thresholdRange: { max: 500 }
\\\`\\\`\\\`

Metrics fail → auto rollback.

**Shadow / Dark Launch:**

Send duplicate traffic to v2 without affecting user:
\\\`\\\`\\\`
Request → v1 (response to user)
       ↘ v2 (shadow, compare internally, discard response)
\\\`\\\`\\\`

Validate at full production load without risk.

**Feature Flags:**

Toggle code paths without redeploy.

\\\`\\\`\\\`js
app.get('/dashboard', async (req, res) => {
  if (await flags.isEnabled('new-dashboard', { userId: req.user.id })) {
    return newDashboardHandler(req, res);
  }
  return oldDashboardHandler(req, res);
});
\\\`\\\`\\\`

Strategies:
- **% rollout**: enable for 10% random users.
- **User segments**: internal/beta first.
- **Geo**: enable in India only.
- **Kill switch**: disable feature instantly.

Tools: LaunchDarkly, Unleash, Split, GrowthBook, home-grown.

Benefits:
- Decouple deploy from release (deploy code, enable later).
- A/B testing.
- Quick emergency disable.
- Trunk-based development (long-lived branches avoided).

Downsides:
- Flag debt — unused flags accumulate.
- Code complexity (many branches).
- Testing matrix explodes.

Best practice: flag lifecycle policy (remove after 90 days).

**Database Migrations — Expand and Contract:**

Direct schema change breaks:
\\\`\\\`\\\`sql
ALTER TABLE users RENAME COLUMN username TO handle;
\\\`\\\`\\\`
Old code uses \\\`username\\\`, new uses \\\`handle\\\`. During rollout → both running → one breaks.

**Expand-Contract (safe migration):**

**Phase 1: Expand**
\\\`\\\`\\\`sql
ALTER TABLE users ADD COLUMN handle VARCHAR(50);
-- Code writes to both username and handle.
-- Code reads from username (old source of truth).
\\\`\\\`\\\`
Deploy code — all instances aware of both.

**Phase 2: Migrate data**
\\\`\\\`\\\`sql
UPDATE users SET handle = username WHERE handle IS NULL;
\\\`\\\`\\\`
Backfill. No downtime.

**Phase 3: Switch reads**
\\\`\\\`\\\`
Code reads from handle, still writes to both.
Deploy. Verify.
\\\`\\\`\\\`

**Phase 4: Stop writing to old**
\\\`\\\`\\\`
Code only writes/reads handle.
Deploy.
\\\`\\\`\\\`

**Phase 5: Contract**
\\\`\\\`\\\`sql
ALTER TABLE users DROP COLUMN username;
\\\`\\\`\\\`
Only after confidence (days to weeks).

Each phase independently rollbackable — never break old code.

**Deployment pipeline (CI/CD):**

\\\`\\\`\\\`
Commit → Build → Unit tests → Integration tests → Deploy staging →
  Smoke tests → Deploy canary (5%) → Monitor (10 min) →
  Promote to 50% → Monitor → Promote to 100%
\\\`\\\`\\\`

Automation preferred over manual.

**Rollback strategies:**

**Rolling**: reverse the roll — slow.
**Blue-Green**: flip LB — instant.
**Canary**: halt promotion, drop new version — fast.
**Feature flag**: toggle off — instant.
**DB migration**: harder — hence expand-contract.

**Anti-patterns:**

**1. Big-bang deploy:**
All at once, Friday afternoon, pray.

**2. Manual DB migrations before code deploy:**
Code on old DB schema → crash.

**3. Dropping columns in same migration as deploy:**
Mid-rolling-deploy old pods query dropped column → crash.

**4. No rollback plan:**
Discovered mid-deploy — scramble.

**5. Flags never cleaned:**
10 flags per endpoint → unreadable code.

**Deploy frequency maturity:**
- **Low**: monthly, manual.
- **Medium**: weekly, automated.
- **High**: multiple times/day (Netflix, Amazon).

DORA metrics:
- Deploy frequency.
- Lead time (commit to production).
- Change failure rate.
- Mean time to recovery (MTTR).

**Interview answer:**
"Deployment strategy choice risk tolerance aur infrastructure cost pe depend. Rolling default — K8s me — instances batch me update, no downtime, slow rollback. Blue-green 2 complete environments, LB flip karte hain — fastest rollback but 2x cost. Canary small % traffic new version, metrics-driven auto-promotion (Argo Rollouts, Flagger), catch bugs small blast radius. Feature flags deploy aur release decouple karte hain — code ship karo dark, selected users ko enable, % rollout, kill switch — LaunchDarkly, Unleash. DB migrations expand-contract pattern me — pehle both columns support, data backfill, reads switch, old drop (phases independently rollbackable). Anti-patterns: big-bang Friday deploys, column drops in deploy-time migrations, flag debt. DORA metrics monitor karta hu: deploy frequency, lead time, change failure rate, MTTR — high performer teams multiple deploys per day with <15% failure rate."`,
    example: `// Feature flag integration
const flags = require('@unleash/client');
flags.initialize({ url: process.env.UNLEASH_URL, appName: 'my-app' });

async function handleDashboard(req, res) {
  const isNew = flags.isEnabled('new-dashboard', { userId: req.user.id });
  const handler = isNew ? newDashboardHandler : oldDashboardHandler;
  return handler(req, res);
}

// Kubernetes rolling update
// kind: Deployment
// spec:
//   replicas: 10
//   strategy:
//     type: RollingUpdate
//     rollingUpdate:
//       maxUnavailable: 2
//       maxSurge: 2
//   template:
//     spec:
//       containers:
//         - name: app
//           image: myapp:v2
//           readinessProbe:
//             httpGet: { path: /health, port: 3000 }
//             initialDelaySeconds: 5

// Expand-Contract DB migration (phase 1 expand)
// migration-001-add-handle.sql
ALTER TABLE users ADD COLUMN handle VARCHAR(50);
CREATE INDEX idx_users_handle ON users(handle);

// App code supports both
async function getUserProfile(id) {
  const user = await db.users.findById(id);
  return {
    id: user.id,
    name: user.handle ?? user.username,  // read new, fall back to old
  };
}

async function updateUsername(id, newName) {
  await db.users.update(id, {
    username: newName,  // old
    handle: newName,    // new
  });
}

// After everyone is on this code...
// migration-002-backfill.sql
UPDATE users SET handle = username WHERE handle IS NULL;

// Eventually (days later), migration-003-drop-old.sql
ALTER TABLE users DROP COLUMN username;`,
  },
  {
    question: "Design a URL shortener (bit.ly style)",
    difficulty: 'Hard',
    answer: `Classic HLD interview question. Core requirements: shorten long URLs to short codes (bit.ly/abc123), redirect short → long on visit, track click counts, custom aliases optional, 100M URLs with billions of redirects. API: POST /shorten → short code; GET /:code → 301 redirect. Key design choices: (1) short code generation — base62 encode a sequential/snowflake ID (6 chars = 56 billion combos) or random; (2) storage — key-value store (DynamoDB, Redis + Postgres) indexed on short code; (3) heavy read:write ratio (100:1) so cache aggressively (Redis in front of DB, CDN for hot ones); (4) analytics via async event pipeline (clicks pushed to Kafka, aggregated in warehouse). Scale: shard by short code hash, read replicas, 301 redirects cacheable by browsers.`,
    hinglish: `TinyURL/bit.ly design — most-asked HLD question. Step-by-step approach batata hu.

**Requirements gathering:**

**Functional:**
- Shorten long URL → short code.
- Redirect short code → original URL.
- Custom aliases (optional).
- Click analytics.
- Expiration (optional).

**Non-functional:**
- 100M URLs stored.
- 10K writes/sec, 1M reads/sec (100:1 ratio).
- < 100ms redirect latency.
- 99.99% availability.
- URLs permanent once created.

**Capacity estimation:**

- 100M URLs × 500 bytes = 50 GB (manageable).
- 1M reads/sec × 86400 sec = ~90B reads/day.
- Click analytics: 1M events/sec = big data pipeline.

**API design:**

\\\`\\\`\\\`
POST /api/shorten
{ "url": "https://example.com/very/long/url", "customAlias": "my-link" }
→ 201 { "shortUrl": "https://sh.rt/abc123", "code": "abc123" }

GET /:code
→ 301 Location: https://example.com/very/long/url

GET /api/stats/:code
→ 200 { "clicks": 1234, "createdAt": "..." }
\\\`\\\`\\\`

**Short code generation — core design decision:**

**Option 1: Random alphanumeric:**
\\\`\\\`\\\`js
function genCode(len = 6) {
  const chars = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let s = '';
  for (let i = 0; i < len; i++) s += chars[Math.floor(Math.random() * 62)];
  return s;
}
\\\`\\\`\\\`

Pros: simple, unpredictable (security — can't guess).
Cons: collision possible — must check DB, retry on collision.

Space: 62^6 = 56 billion combinations.
Collision after ~10K entries starts being noticeable (birthday paradox).

**Option 2: Base62 encode of sequential ID:**
\\\`\\\`\\\`js
function toBase62(n) {
  const chars = '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';
  let s = '';
  while (n > 0) {
    s = chars[n % 62] + s;
    n = Math.floor(n / 62);
  }
  return s;
}

const id = await getNextSequenceId();  // from DB or counter service
const code = toBase62(id);
\\\`\\\`\\\`

Pros: no collisions, dense packing.
Cons: predictable (security concern?), needs coordination for distributed ID generation.

**Option 3: Snowflake IDs:**
64-bit = timestamp + machine ID + sequence. Distributed, roughly ordered.
\\\`\\\`\\\`
[timestamp: 41 bits][machine: 10 bits][seq: 12 bits]
\\\`\\\`\\\`
Example: Twitter uses this. Base62 encode → short code.

**Option 4: Hash of URL (MD5/SHA):**
\\\`\\\`\\\`js
const hash = crypto.createHash('md5').update(url).digest('base64');
const code = hash.substring(0, 7);
\\\`\\\`\\\`

Pros: same URL → same code (natural dedup).
Cons: collisions still possible.

**Chosen: snowflake + base62** — dedup check for existing URL at insert.

**Storage:**

Schema:
\\\`\\\`\\\`
urls table:
  code VARCHAR(10) PRIMARY KEY
  long_url TEXT NOT NULL
  user_id UUID
  created_at TIMESTAMPTZ
  expires_at TIMESTAMPTZ
  click_count BIGINT DEFAULT 0

Index: code (primary) — redirect lookup
Index: long_url hash — reverse lookup for dedup
\\\`\\\`\\\`

**Database choice:**
- SQL (PostgreSQL) with sharding by code hash: for complex analytics queries.
- Key-value (DynamoDB, Cassandra): for pure lookup + horizontal scale.
- Hybrid: hot data in Redis + persistent in DB.

**Scaling reads:**

100:1 read:write ratio — reads dominate.

Layers:
1. **CDN**: 301 redirects cacheable — browser remembers.
2. **Redis cache**: hot URLs. 99% hit rate possible.
3. **Read replicas**: DB replicas for cold reads.
4. **Sharded DB**: by hash(code).

\\\`\\\`\\\`
Request → CDN (hit) → 301 (very fast)
             ↓ miss
         Redis → 301
             ↓ miss
         DB primary/replica → 301 + populate cache
\\\`\\\`\\\`

**Click tracking (analytics):**

Each redirect = 1M events/sec. Can't write to primary DB.

Pipeline:
\\\`\\\`\\\`
Redirect handler → push event to Kafka (fire-and-forget)
                       ↓
                 Analytics consumer
                       ↓
              Batch aggregate per hour
                       ↓
               Warehouse (BigQuery / Snowflake)
\\\`\\\`\\\`

For real-time counter (approx):
- Redis INCR per code.
- Flush to DB periodically.

For full analytics (country, referrer):
- Kafka → data warehouse.
- Dashboard queries warehouse.

**Rate limiting:**

Per API key / IP — prevent abuse.
- 100 shortens per hour anonymous.
- 10K per hour authenticated.

Enforce at API gateway.

**Security:**

- Validate URL (prevent redirect to javascript:, data:, phishing).
- Blocklist (malware URLs).
- HTTPS only.
- Short codes high entropy — not guessable.

**Custom aliases:**

User specifies: /my-brand.
Check availability first:
\\\`\\\`\\\`sql
INSERT INTO urls (code, long_url) VALUES ('my-brand', 'https://...')
ON CONFLICT (code) DO NOTHING RETURNING code;
\\\`\\\`\\\`
If no row returned → taken, ask user for different alias.

**Expiration:**

Optional field. Lazy cleanup:
- On read, check \\\`expires_at\\\` — if past, return 410 Gone.
- Background job: delete expired.

**Full architecture:**

\\\`\\\`\\\`
         ┌─────────┐
         │  CDN    │ (301 cache)
         └────┬────┘
              ↓
       ┌───────────┐
       │API Gateway│ (auth, rate limit)
       └────┬──────┘
         ┌──┴──┐
         ↓     ↓
    ┌────────┐ ┌─────────────┐
    │Shorten │ │ Redirect    │
    │Service │ │ Service     │
    └───┬────┘ └──────┬──────┘
        │             ↓
        │        ┌────────┐
        │        │ Redis  │ (hot cache)
        │        └───┬────┘
        ↓            ↓ miss
    ┌─────────────────────┐
    │ Database (sharded)  │
    │ + Read replicas     │
    └─────────┬───────────┘
              │
              ↓ clicks fire-and-forget
          ┌──────┐
          │Kafka │
          └──┬───┘
             ↓
          Analytics / Warehouse
\\\`\\\`\\\`

**Trade-offs discussion:**

| Decision | Choice | Tradeoff |
|----------|--------|----------|
| Code generation | Snowflake + base62 | No coordination overhead vs predictable codes |
| Storage | KV (DynamoDB) | Horizontal scale vs no complex joins |
| Analytics | Async Kafka | Real-time accuracy vs write capacity |
| Expiration | Lazy | Simpler vs some dead data |

**Interview answer:**
"URL shortener me first requirements clarify karta hu — write/read ratio (100:1), expected scale (100M URLs, 1M reads/sec), latency SLO (<100ms). API design POST /shorten + GET /:code 301 redirect. Short code generation me snowflake ID + base62 encode preferred — distributed, roughly sorted, no coordination; collision-free. Storage key-value (DynamoDB/Cassandra) horizontal scale ke liye. Read-heavy workload layers karta hu: CDN 301 cache, Redis hot URLs, DB read replicas sharded by code hash. Click analytics real-time primary DB pe nahi — Kafka async pipeline → warehouse, counters Redis INCR + periodic flush. Custom aliases ON CONFLICT DO NOTHING se atomic check. Rate limiting gateway pe abuse prevent. Security me URL validation (no javascript:, phishing blocklist). Expiration lazy on-read. Trade-off: KV simple scale but limited analytics queries — polyglot (KV + warehouse) solves both."`,
    example: `// URL shortener service — Node.js
const crypto = require('crypto');
const BASE62 = '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';

function toBase62(n) {
  let s = '';
  while (n > 0n) {
    s = BASE62[Number(n % 62n)] + s;
    n = n / 62n;
  }
  return s;
}

// Snowflake-style ID generator (simplified)
let seq = 0, lastMs = 0;
function nextId(machineId = 1) {
  const now = Date.now();
  if (now === lastMs) seq = (seq + 1) & 0xfff;
  else { seq = 0; lastMs = now; }
  return (BigInt(now) << 22n) | (BigInt(machineId) << 12n) | BigInt(seq);
}

app.post('/shorten', async (req, res) => {
  const { url, customAlias } = req.body;
  if (!isValidUrl(url)) return res.status(400).json({ error: 'invalid url' });
  if (isMalicious(url)) return res.status(403).json({ error: 'blocked' });

  let code;
  if (customAlias) {
    const inserted = await db.query(
      'INSERT INTO urls (code, long_url, user_id) VALUES ($1, $2, $3) ON CONFLICT DO NOTHING RETURNING code',
      [customAlias, url, req.user?.id]
    );
    if (inserted.rowCount === 0) return res.status(409).json({ error: 'alias taken' });
    code = customAlias;
  } else {
    const id = nextId();
    code = toBase62(id);
    await db.query('INSERT INTO urls (code, long_url, user_id) VALUES ($1, $2, $3)', [code, url, req.user?.id]);
  }

  await redis.setEx(\`url:\${code}\`, 86400, url);
  res.status(201).json({ shortUrl: \`https://sh.rt/\${code}\`, code });
});

app.get('/:code', async (req, res) => {
  const { code } = req.params;

  // Cache first
  let url = await redis.get(\`url:\${code}\`);
  if (!url) {
    const row = await db.query('SELECT long_url FROM urls WHERE code=$1', [code]);
    if (row.rows.length === 0) return res.status(404).end();
    url = row.rows[0].long_url;
    await redis.setEx(\`url:\${code}\`, 86400, url);
  }

  // Fire-and-forget analytics
  kafka.send({ topic: 'url-clicks', messages: [{ value: JSON.stringify({
    code, ts: Date.now(), ua: req.headers['user-agent'], ip: req.ip,
  }) }] }).catch(e => logger.warn('analytics push failed', e));

  res.set('Cache-Control', 'public, max-age=86400');
  res.redirect(301, url);
});`,
  },
  {
    question: "Design a rate limiter (distributed, multi-tenant)",
    difficulty: 'Hard',
    answer: `A rate limiter service enforces per-key request quotas across a distributed application. Requirements: configurable rules per customer/API key/endpoint; sub-millisecond decision latency; 99.99% availability (fail-open mostly); cross-node consistency so limits aren't bypassable by hitting different servers. Core algorithm: token bucket (allows bursts) or sliding window counter (smoother, approximate). Implementation: central Redis stores counters/buckets; API gateway sidecar calls the limiter on each request; Lua script makes INCR + EXPIRE atomic. Scale: shard Redis by key; local in-process pre-check with periodic Redis sync for ultra-low latency; tiered limits (global + per-user); 429 response + Retry-After. Observability: track allow/reject counts per rule, p99 limiter latency, spot keys approaching quota. Cost-based limiting weights expensive operations higher.`,
    hinglish: `Rate limiter dedicated service as system design problem — Stripe, Cloudflare, AWS WAF jaise.

**Requirements:**

**Functional:**
- Configurable rules: per API key, per user, per IP, per endpoint.
- Multiple time windows (sec, min, hour, day).
- Cost-based (expensive ops count more).
- Tiered: global + per-user.
- Custom responses (429 + Retry-After).

**Non-functional:**
- Latency: <5ms added per request.
- Availability: 99.99% (fail-open policy).
- Throughput: 1M decisions/sec.
- Cross-node consistency (can't bypass by switching server).

**Architecture:**

\\\`\\\`\\\`
Client → API Gateway
             ↓
      Rate Limiter Check (Lua in Redis)
      ├─ Allowed → forward to backend
      └─ Denied → 429 Retry-After
\\\`\\\`\\\`

**Algorithm choice: Token Bucket (production default):**

Per key:
- Capacity (burst allowed).
- Refill rate (tokens/sec).
- Current tokens.
- Last refill timestamp.

On request:
1. Compute tokens to add since last refill.
2. Add to current (cap at capacity).
3. If >= 1 token, consume + allow.
4. Else reject.

Lua script for atomicity:
\\\`\\\`\\\`lua
-- token_bucket.lua
local key = KEYS[1]
local capacity = tonumber(ARGV[1])
local refillRate = tonumber(ARGV[2])  -- per second
local now = tonumber(ARGV[3])  -- ms
local cost = tonumber(ARGV[4] or 1)

local data = redis.call('HMGET', key, 'tokens', 'lastRefill')
local tokens = tonumber(data[1]) or capacity
local lastRefill = tonumber(data[2]) or now

local elapsed = (now - lastRefill) / 1000
local newTokens = math.min(capacity, tokens + elapsed * refillRate)

if newTokens >= cost then
  newTokens = newTokens - cost
  redis.call('HMSET', key, 'tokens', newTokens, 'lastRefill', now)
  redis.call('EXPIRE', key, 3600)
  return 1  -- allowed
else
  redis.call('HMSET', key, 'tokens', newTokens, 'lastRefill', now)
  return 0  -- denied
end
\\\`\\\`\\\`

Single network round-trip, atomic.

**Rule configuration:**

Stored in config service / DB / dynamic:
\\\`\\\`\\\`json
{
  "rules": [
    {
      "key": "api_key:*",
      "limit": 1000,
      "windowSec": 60
    },
    {
      "key": "ip:*",
      "limit": 100,
      "windowSec": 60
    },
    {
      "key": "user:premium:*",
      "limit": 10000,
      "windowSec": 60
    },
    {
      "key": "endpoint:/search",
      "limit": 50,
      "windowSec": 60,
      "cost": 5
    }
  ]
}
\\\`\\\`\\\`

Dynamic — change without deploy.

**Multiple rules per request:**

\\\`\\\`\\\`js
async function checkAll(req) {
  const rules = [
    { key: \\\`ip:\\\${req.ip}\\\`, limit: 100, window: 60 },
    { key: \\\`user:\\\${req.user.id}\\\`, limit: 1000, window: 60 },
    { key: \\\`endpoint:\\\${req.path}:\\\${req.user.id}\\\`, limit: 50, window: 60 },
  ];

  for (const rule of rules) {
    const allowed = await limiter.check(rule.key, rule.limit, rule.window);
    if (!allowed) return false;  // most restrictive wins
  }
  return true;
}
\\\`\\\`\\\`

Short-circuit on first denial.

**Latency optimization — local pre-check:**

Pure Redis: ~1ms per request. 1M RPS → saturates.

Hybrid:
- Local in-process token bucket per instance.
- Each instance has \\\`localCapacity = totalCapacity / instances\\\`.
- Fast local decision (microseconds).
- Periodic Redis sync for accuracy (eventual).

Trade-off: slightly more permissive during sync window.

**Scaling Redis:**

- Shard by key hash across Redis cluster.
- Hot key (big customer) → hot shard → slight increase in latency.
- Replica for failover.

**Fail-open policy:**

Redis down:
\\\`\\\`\\\`js
try {
  const allowed = await limiter.check(key, limit, window);
  return allowed;
} catch (e) {
  logger.warn('limiter error, fail-open', e);
  return true;  // allow
}
\\\`\\\`\\\`

Availability prioritized over strict enforcement. Alerting kicks in.

Exception: security-critical endpoints (/login) → fail-closed.

**Response format:**

Allowed:
\\\`\\\`\\\`http
X-RateLimit-Limit: 1000
X-RateLimit-Remaining: 342
X-RateLimit-Reset: 1735929000
\\\`\\\`\\\`

Denied:
\\\`\\\`\\\`http
HTTP/1.1 429 Too Many Requests
X-RateLimit-Limit: 1000
X-RateLimit-Remaining: 0
Retry-After: 30
Content-Type: application/json

{ "error": "rate_limited", "retryAfter": 30 }
\\\`\\\`\\\`

**Tiered — global + per-user:**

Prevent any one user monopolizing global capacity:
1. Check global limit (e.g., 100K RPS).
2. Check per-user limit.

If global hits → shed low-tier users first.

**Cost-based rate limiting:**

Not every request equal:
- GET /me: cost 1.
- POST /search: cost 5.
- POST /export: cost 100.

User budget 1000/hour:
- 1000 cheap requests OR 200 search OR 10 export.

**Observability:**

Metrics:
- allow/reject counts per rule.
- p95/p99 limiter latency.
- top keys by request count.
- keys approaching limit.

Dashboards + alerts for anomalies.

**Testing:**

- Load tests: simulate 10K RPS burst per key.
- Chaos: kill Redis, verify fail-open.
- Clock skew: multi-node with slightly offset time — still fair?

**Alternatives — open source:**

- **Envoy rate limit filter** + ratelimit service.
- **Kong plugin**.
- **AWS WAF**.
- **Cloudflare rate limiting rules**.

For API gateway-level, often use these ready-made.

**Full picture:**

\\\`\\\`\\\`
Client → CDN (global limit)
         ↓
      API Gateway (per-API key)
         ↓
      App server (per-user fine-grained)
         ↓
      Backend
\\\`\\\`\\\`

Layered defense — each cheaper than next.

**Interview answer:**
"Rate limiter service design me pehle rules configurability (per key/user/endpoint/tier), latency budget (<5ms), availability (99.99% fail-open mostly), throughput (1M decisions/sec) clarify. Core algorithm token bucket — Lua script me atomic INCR + refill check Redis me single round-trip. Rules dynamic config service me — redeploy ke bina change. Multiple rules per request short-circuit on first deny. Latency optimize local in-process pre-check with periodic Redis sync — slightly permissive but fast. Shard Redis by key hash, replica failover. Fail-open normally (availability), security-critical endpoints fail-closed. Response 429 + Retry-After + X-RateLimit-* headers clients self-throttle. Tiered global + per-user — ek user global capacity monopolize na kare. Cost-based expensive queries zyada tokens charge. Observability allow/reject per rule, p99 latency, keys near limit alerts. Production commonly Envoy filter + ratelimit service, Kong, or CF rules — ready-made."`,
    example: `// Rate limiter client — Node.js
const Redis = require('ioredis');
const redis = new Redis();

const TOKEN_BUCKET_LUA = \`
local key = KEYS[1]
local capacity = tonumber(ARGV[1])
local refillRate = tonumber(ARGV[2])
local now = tonumber(ARGV[3])
local cost = tonumber(ARGV[4])

local data = redis.call('HMGET', key, 'tokens', 'ts')
local tokens = tonumber(data[1]) or capacity
local ts = tonumber(data[2]) or now

local elapsed = (now - ts) / 1000
tokens = math.min(capacity, tokens + elapsed * refillRate)

if tokens >= cost then
  tokens = tokens - cost
  redis.call('HMSET', key, 'tokens', tokens, 'ts', now)
  redis.call('EXPIRE', key, 3600)
  return { 1, tokens }
else
  redis.call('HMSET', key, 'tokens', tokens, 'ts', now)
  return { 0, tokens }
end
\`;

async function check(key, capacity, refillRate, cost = 1) {
  const [allowed, remaining] = await redis.eval(
    TOKEN_BUCKET_LUA,
    1, \`rl:\${key}\`,
    capacity, refillRate, Date.now(), cost
  );
  return { allowed: allowed === 1, remaining };
}

// Express middleware
function rateLimit(ruleFn) {
  return async (req, res, next) => {
    const rules = ruleFn(req);
    for (const r of rules) {
      try {
        const { allowed, remaining } = await check(r.key, r.capacity, r.refillRate, r.cost);
        res.setHeader('X-RateLimit-Remaining', Math.max(0, Math.floor(remaining)));
        if (!allowed) {
          res.setHeader('Retry-After', Math.ceil((r.capacity - remaining) / r.refillRate));
          return res.status(429).json({ error: 'rate_limited' });
        }
      } catch (e) {
        logger.warn('rate limit error, fail-open', e);
      }
    }
    next();
  };
}

app.use(rateLimit(req => [
  { key: \`ip:\${req.ip}\`, capacity: 100, refillRate: 10 },
  { key: \`user:\${req.user?.id || 'anon'}\`, capacity: 1000, refillRate: 50 },
  { key: \`ep:\${req.path}:\${req.user?.id}\`, capacity: 50, refillRate: 5, cost: req.path === '/search' ? 5 : 1 },
]));`,
  },
  {
    question: "Design a notification system (email/SMS/push)",
    difficulty: 'Hard',
    answer: `Core requirements: deliver notifications across channels (email, SMS, push), handle millions of messages/day, retries with backoff, provider integrations (SendGrid, Twilio, FCM/APNs), user preferences (opt in/out per channel), rate-limit per user to avoid spam, templates with variables, delivery tracking (sent, delivered, opened). Architecture: API accepts notification requests → queue (Kafka/SQS) → workers per channel → provider API → status callbacks update DB. Idempotency keys prevent duplicates. Dead-letter queue for repeated failures. Templates stored separately, rendered at send time. User preferences gate sending. For high-fanout events (announcement to 10M users), partition by user to parallel workers.`,
    hinglish: `Notifications infrastructure complex — multi-channel, reliable, scalable required.

**Requirements:**

**Functional:**
- Multi-channel: email, SMS, push, in-app, webhook.
- Transactional (order confirmation) + marketing (promos).
- Templates with variables.
- User preferences per channel.
- Scheduled (send at specific time).
- Retries on failure.
- Delivery tracking.

**Non-functional:**
- 10M notifications/day.
- Burst: 100K/sec for announcements.
- Latency: <5s for transactional.
- 99.9% delivery success.

**Components:**

\\\`\\\`\\\`
┌──────────────┐
│ Notification │ POST /send { userId, type, channel, data }
│    API       │
└──────┬───────┘
       ↓
┌──────────────┐
│    Queue     │ Kafka (per channel topic)
│  (Kafka/SQS) │
└──────┬───────┘
       ↓
   ┌───┴────┬────────┬─────────┐
   ↓        ↓        ↓         ↓
┌─────┐  ┌─────┐  ┌─────┐   ┌─────┐
│Email│  │ SMS │  │Push │   │Hook │
│Work │  │Work │  │Work │   │Work │
└──┬──┘  └──┬──┘  └──┬──┘   └──┬──┘
   ↓        ↓        ↓         ↓
SendGrid Twilio  FCM/APNs   HTTP POST
   ↓        ↓        ↓         ↓
   └────────┴────────┴─────────┘
            ↓
     Status callbacks →  DB (delivery log)
\\\`\\\`\\\`

**Data model:**

\\\`\\\`\\\`sql
-- User preferences
CREATE TABLE user_notif_prefs (
  user_id UUID,
  channel VARCHAR(20),  -- email, sms, push
  type VARCHAR(50),     -- order_update, promo, security
  enabled BOOLEAN DEFAULT TRUE,
  PRIMARY KEY (user_id, channel, type)
);

-- Templates
CREATE TABLE templates (
  id VARCHAR(100) PRIMARY KEY,
  channel VARCHAR(20),
  subject TEXT,   -- for email
  body TEXT,
  variables JSONB
);

-- Delivery log
CREATE TABLE deliveries (
  id UUID PRIMARY KEY,
  user_id UUID,
  channel VARCHAR(20),
  template_id VARCHAR(100),
  status VARCHAR(20),  -- queued, sent, delivered, failed
  provider_msg_id TEXT,
  sent_at TIMESTAMPTZ,
  delivered_at TIMESTAMPTZ,
  error TEXT,
  retry_count INT DEFAULT 0,
  idempotency_key VARCHAR(100)
);

CREATE UNIQUE INDEX idx_idempotency ON deliveries(idempotency_key);
\\\`\\\`\\\`

**API design:**

\\\`\\\`\\\`
POST /api/notifications
{
  "userId": "u123",
  "templateId": "order_confirmed",
  "channel": "email",
  "data": { "orderId": "O456", "total": 500 },
  "idempotencyKey": "..."
}

→ 202 Accepted { "notificationId": "..." }
\\\`\\\`\\\`

Async — returns queued status, actual send happens in worker.

**Template rendering:**

Store templates externally, render at send time:
\\\`\\\`\\\`
Template: "Hi {{name}}, your order #{{orderId}} total {{total}}."
Data: { name: "Rahul", orderId: "O456", total: 500 }
Rendered: "Hi Rahul, your order #O456 total 500."
\\\`\\\`\\\`

Use Mustache, Handlebars, ERB. Store in S3 / DB, cache in memory.

**User preferences gating:**

Before send:
\\\`\\\`\\\`js
const pref = await prefs.get(userId, channel, type);
if (!pref.enabled) {
  logger.info('skipped — user opted out', { userId, channel, type });
  return;
}
\\\`\\\`\\\`

Also honor quiet hours (no 2am push).

**Worker (email example):**

\\\`\\\`\\\`js
consumer.on('notifications.email', async (msg) => {
  const { userId, templateId, data, idempotencyKey } = JSON.parse(msg.value);

  // Idempotency check
  const existing = await db.deliveries.findOne({ idempotency_key: idempotencyKey });
  if (existing) return;

  // Pref check
  const prefs = await prefsCache.get(userId);
  if (!prefs.email) return;

  // Rate limit per user (anti-spam)
  const allowed = await rateLimiter.check(\\\`user:\\\${userId}:email\\\`, 10, 3600);
  if (!allowed) return;

  // Render
  const template = await templates.get(templateId);
  const body = renderTemplate(template.body, data);
  const subject = renderTemplate(template.subject, data);

  // Get user email
  const user = await users.get(userId);

  // Send via provider
  let delivery;
  try {
    const result = await sendgrid.send({
      to: user.email,
      from: 'noreply@mycompany.com',
      subject,
      html: body,
    });
    delivery = { status: 'sent', provider_msg_id: result.id };
  } catch (e) {
    delivery = { status: 'failed', error: e.message };
    throw e;  // triggers retry
  } finally {
    await db.deliveries.insert({
      user_id: userId,
      channel: 'email',
      template_id: templateId,
      idempotency_key: idempotencyKey,
      ...delivery,
      sent_at: new Date(),
    });
  }
});
\\\`\\\`\\\`

**Retries + DLQ:**

Transient failure → retry with backoff.
Permanent (bad email, user doesn't exist) → mark failed, DLQ.

Kafka consumer: on error, don't commit offset → message redelivered.

After max retries (5-10), move to DLQ. Alert.

**Delivery tracking:**

Webhook from provider:
\\\`\\\`\\\`
POST /webhooks/sendgrid (provider → us)
{ "event": "delivered", "sg_message_id": "abc123" }
\\\`\\\`\\\`

Update delivery row:
\\\`\\\`\\\`sql
UPDATE deliveries SET status='delivered', delivered_at=NOW()
WHERE provider_msg_id='abc123';
\\\`\\\`\\\`

Also handle bounces, spam complaints — auto-suppress user.

**High fanout — broadcasting:**

"Send to 10M users" → 10M jobs to queue. Slow + resource-heavy.

Approach:
1. API accepts fanout request.
2. Fanout worker reads user cohort (10M user IDs), chunks of 1000.
3. Enqueues individual notification jobs.
4. Channel workers process in parallel.

Rate-limit provider API (SendGrid limits to X/sec).

**Scheduled notifications:**

User says "remind me tomorrow at 9am":
\\\`\\\`\\\`sql
INSERT INTO scheduled_notifications (user_id, template, scheduled_at) VALUES (...);
\\\`\\\`\\\`

Cron worker every minute:
\\\`\\\`\\\`sql
SELECT * FROM scheduled_notifications
WHERE scheduled_at <= NOW() AND status='pending' LIMIT 1000;
\\\`\\\`\\\`

Mark sent, enqueue to channel worker.

**Multi-provider / failover:**

Primary provider (SendGrid) down:
- Health check.
- Failover to secondary (AWS SES).
- Preference store (which provider per region).

**Rate limiting per provider:**

SendGrid: 10K/sec throughput. If sending 20K/sec → throttle.

Token bucket per provider ensures we stay within limits.

**Observability:**

Metrics:
- Sent / delivered / failed per channel.
- Latency (API → sent → delivered).
- Provider error rates.
- Queue depth.

Dashboards track:
- Delivery success rate per channel.
- Top failure reasons (bounces, spam).
- User-level throttles hit.

**Preference management UI:**

User can toggle:
- All emails off.
- Marketing off, transactional on.
- SMS only for security.
- Quiet hours (8pm-8am).

Honor at send time.

**Push specifics:**

Mobile push:
- FCM (Android, iOS too).
- APNs (iOS native).

Device tokens stored per user:
\\\`\\\`\\\`sql
CREATE TABLE device_tokens (
  user_id UUID,
  token TEXT PRIMARY KEY,
  platform VARCHAR(10),  -- ios, android
  app_version VARCHAR(20),
  last_seen TIMESTAMPTZ
);
\\\`\\\`\\\`

Send to all user's devices. Remove invalid tokens (FCM feedback).

**Interview answer:**
"Notification system multi-channel infrastructure — email, SMS, push, in-app. Architecture: API queues to Kafka per channel, dedicated workers consume + provider integration (SendGrid, Twilio, FCM/APNs). Idempotency keys duplicates prevent. Templates externally stored, rendered at send with user data. User preferences store opt-in/out per (channel, type) — gated before send; quiet hours honor. Rate-limit per user anti-spam (10 emails/hour max), per provider respect their limits. Retries with backoff for transient failures, DLQ after N attempts. Delivery tracking via webhook callbacks from provider update DB (sent → delivered → opened). High fanout (announcement 10M users) via fanout worker chunks jobs. Scheduled notifications cron worker polls DB every minute. Multi-provider failover for provider outages. Observability: delivery rate per channel, latency, failure reasons. Push stores device tokens per user, remove invalid from FCM feedback."`,
    example: `// Notification worker (email channel)
const { Kafka } = require('kafkajs');
const sg = require('@sendgrid/mail');

const kafka = new Kafka({ brokers: ['kafka:9092'] });
const consumer = kafka.consumer({ groupId: 'notif-email' });

async function run() {
  await consumer.subscribe({ topic: 'notifications.email' });

  await consumer.run({
    eachMessage: async ({ message }) => {
      const notif = JSON.parse(message.value.toString());
      const { userId, templateId, data, idempotencyKey } = notif;

      // Dedup
      const seen = await redis.setNX(\`notif:\${idempotencyKey}\`, '1', { EX: 86400 });
      if (!seen) return;

      // Pref check
      const prefs = await getUserPrefs(userId);
      if (!prefs.email?.[notif.type]) {
        logger.info('user opted out', { userId, type: notif.type });
        return;
      }

      // Rate limit per user
      const ok = await rateLimiter.check(\`u:\${userId}:email\`, { capacity: 20, refillRate: 20/3600 });
      if (!ok) { logger.warn('user rate limited'); return; }

      // Render
      const tmpl = await getTemplate(templateId);
      const body = render(tmpl.body, data);
      const subject = render(tmpl.subject, data);

      const user = await getUser(userId);

      const deliveryId = crypto.randomUUID();
      await db.deliveries.insert({
        id: deliveryId,
        user_id: userId,
        channel: 'email',
        template_id: templateId,
        idempotency_key: idempotencyKey,
        status: 'queued',
      });

      try {
        const result = await sg.send({
          to: user.email,
          from: 'hello@company.com',
          subject,
          html: body,
          customArgs: { deliveryId },
        });
        await db.deliveries.update(deliveryId, {
          status: 'sent',
          provider_msg_id: result[0].headers['x-message-id'],
          sent_at: new Date(),
        });
      } catch (e) {
        await db.deliveries.update(deliveryId, { status: 'failed', error: e.message });
        throw e;  // retry via Kafka
      }
    },
  });
}

// Webhook from SendGrid for status updates
app.post('/webhooks/sendgrid', async (req, res) => {
  for (const event of req.body) {
    const { event: type, sg_message_id, deliveryId } = event;
    if (type === 'delivered') {
      await db.deliveries.update(deliveryId, { status: 'delivered', delivered_at: new Date() });
    } else if (type === 'bounce') {
      await suppressions.add(event.email);
    }
  }
  res.status(200).end();
});`,
  },
  {
    question: "Design a chat system (WebSocket, fan-out, offline storage)",
    difficulty: 'Hard',
    answer: `Core needs: send/receive messages, 1-on-1 and group chats, delivery + read receipts, online/offline presence, offline storage, scale to millions of concurrent connections. Architecture: WebSocket (or SSE) for persistent client connections handled by stateless gateway servers that track which user is on which gateway; messages sent to a chat service → persisted in an append-only message store partitioned by conversation ID → fan-out event to recipients' gateways, which push over WebSocket. Offline recipients get messages on next connect (fetch unread from store). Delivery states (sent, delivered, read) tracked per message per user. Scale: horizontal gateway servers behind LB with sticky connections (client-to-gateway mapping in Redis), partition by conversation for ordering, Kafka for fan-out, Cassandra/DynamoDB for message history.`,
    hinglish: `WhatsApp, Slack, Discord ki chat design — real-time messaging HLD classic.

**Requirements:**

**Functional:**
- 1-on-1 messages.
- Group chats (up to 500 members).
- Delivery + read receipts.
- Online/offline presence.
- Typing indicators.
- Message history.
- Offline messages (delivered on reconnect).
- Media attachments.

**Non-functional:**
- 50M daily active users.
- Peak 500K concurrent connections.
- Message delivery <200ms.
- 99.99% availability.
- Messages durable forever.

**Core components:**

\\\`\\\`\\\`
Client (mobile/web)
    ↓ WebSocket
┌──────────────────────┐
│  Gateway cluster     │ stateless, sticky conn
│  (ws connections)    │
└──────┬───────────────┘
       ↓ REST/gRPC
┌──────────────────────┐
│  Chat Service        │ business logic
└──────┬───────────────┘
       ↓
   ┌───┴────┬───────────┐
   ↓        ↓           ↓
┌──────┐ ┌──────┐   ┌─────────┐
│ Msg  │ │Presence│ │  Kafka  │ pub/sub for fan-out
│Store │ │  Redis │ │         │
└──────┘ └────────┘ └─────────┘
\\\`\\\`\\\`

**WebSocket vs alternatives:**

**WebSocket:**
- Persistent bidirectional.
- Low latency.
- Full-duplex.
- Best for chat.

**Long polling:**
- HTTP-based.
- Higher latency.
- No persistent connection — simpler infra.
- Fallback for restricted networks.

**SSE (Server-Sent Events):**
- Server → client only.
- Simple HTTP.
- Good for feeds, not chat (one direction).

Choice: WebSocket primary + long polling fallback.

**Gateway responsibilities:**

Connection management:
- Accept WebSocket.
- Authenticate (JWT).
- Register connection in presence/registry.
- Heartbeat (ping/pong every 30s).

When user connects:
\\\`\\\`\\\`js
ws.on('connection', async (ws, req) => {
  const user = await verifyJWT(req.headers.token);
  const connId = uuid();

  // Register: user → gateway
  await redis.set(\\\`conn:\\\${user.id}\\\`, gatewayId, { EX: 60 });
  connections.set(connId, { ws, userId: user.id });

  // Send pending messages
  const pending = await msgStore.getUnread(user.id);
  pending.forEach(m => ws.send(JSON.stringify(m)));

  ws.on('message', (data) => handleMsg(user.id, data));
  ws.on('close', () => {
    redis.del(\\\`conn:\\\${user.id}\\\`);
    connections.delete(connId);
  });
});
\\\`\\\`\\\`

**Send message flow:**

1. Client A sends message via WebSocket to its gateway.
2. Gateway forwards to Chat Service.
3. Chat Service:
   a. Validates sender membership in conversation.
   b. Writes to Message Store (append-only).
   c. Publishes to Kafka topic: \\\`chat.conv.<convId>\\\`.
4. All gateways subscribe to conv topics they have members of.
5. Receiving gateway pushes to WebSocket of recipient.
6. If recipient offline, message persists; delivered on reconnect.

**Message schema:**

\\\`\\\`\\\`
id (UUID, time-based for ordering)
conversation_id (UUID)
sender_id
content
media_url
timestamp
status: { userX: 'delivered', userY: 'read' }
\\\`\\\`\\\`

**Storage — append-only log per conversation:**

Cassandra schema:
\\\`\\\`\\\`sql
CREATE TABLE messages (
  conversation_id UUID,
  message_id TIMEUUID,
  sender_id UUID,
  content TEXT,
  media_url TEXT,
  created_at TIMESTAMP,
  PRIMARY KEY (conversation_id, message_id)
) WITH CLUSTERING ORDER BY (message_id DESC);
\\\`\\\`\\\`

- Partition by conversation_id → all msgs of one convo together, ordered.
- Natural time ordering via TIMEUUID.
- Pagination by message_id (cursor).

**Delivery receipts:**

Separate table (updates fast, status frequent change):
\\\`\\\`\\\`sql
CREATE TABLE message_status (
  message_id TIMEUUID,
  user_id UUID,
  status VARCHAR(20),  -- delivered, read
  ts TIMESTAMP,
  PRIMARY KEY (message_id, user_id)
);
\\\`\\\`\\\`

When client reads messages → sends ack → gateway updates status → notifies sender.

**Group chat fan-out:**

500 members group. One message → 500 recipients.

Approach: pub/sub.

Conversation ID is Kafka topic (or shard within topic):
\\\`\\\`\\\`
topic: chat.conv.c-12345
key: c-12345 (partition key)
value: { messageId, senderId, content, ts }
\\\`\\\`\\\`

Every gateway with any member of this conversation subscribes.

Member → gateway mapping updated on connect/disconnect.

**Presence:**

Redis store: \\\`presence:userId → { online: true, lastSeen }\\\`.

Updates:
- On WebSocket connect → set online.
- On disconnect → set offline, last_seen now.
- TTL: 60s expiration (heartbeat extends).

Showing "last seen" in UI queries this.

**Typing indicators:**

Low-value, high-frequency (every keystroke) — don't persist.

Client sends typing event → gateway → fan-out to conversation members → ephemeral, no DB write.

**Offline storage:**

User offline → messages queued in Message Store.
On connect, fetch unread:
\\\`\\\`\\\`sql
SELECT * FROM messages
WHERE conversation_id IN (user's conversations)
AND message_id > last_read_message_id
LIMIT 50;
\\\`\\\`\\\`

For each conversation, track last-read message_id per user.

**Media attachments:**

Don't send over WebSocket (big, slow).
- Client uploads to S3 directly (signed URL from API).
- Sends message with media URL.
- Receivers download from S3 (via CDN).

**Scaling:**

**Horizontal gateway:**
Stateless gateways behind LB. Any user can connect to any gateway.

**Connection load balancing:**
Sticky-ish — once connected, stay. LB least-connections for new.

**Connection count limits:**
Per gateway ~100K connections (1 core + I/O). 500K concurrent → 5 gateways minimum, 10 for redundancy.

**Kafka scale:**
Partition conversations. Messages within partition ordered. Thousands of partitions.

**Cassandra for messages:**
Partition by conv → well-distributed, time-series access.

**Delivery guarantees:**

**At-least-once:** acceptable (occasional duplicates handled by message ID).

**Exactly-once:** expensive, rarely truly needed.

Client dedupes by message ID.

**Reconnection:**

Mobile loses network. On reconnect:
1. Re-authenticate.
2. Re-register presence.
3. Fetch unread (since last known message_id).
4. Continue.

**Push notifications (offline):**

User not connected → push notification to wake app.
- Use FCM/APNs.
- Notification contains preview + conversation ID.
- Click opens app, which connects and fetches.

**End-to-end encryption (optional, WhatsApp-like):**

Server stores encrypted blobs — can't read content.
- Each user has public/private key pair.
- Session keys negotiated via Signal Protocol / Double Ratchet.

Complex — skip for v1.

**Full flow example:**

Rahul → group "Friends" → sends "hello":

1. Rahul's phone → WebSocket → Gateway1.
2. Gateway1 → Chat Service.
3. Chat Service: insert into Cassandra. Publish Kafka: \\\`chat.conv.friends\\\`.
4. Gateway1 subscribed (Rahul). Gateway2, Gateway3 also (other members there).
5. Each gateway pushes to its connected members over WebSocket.
6. Offline members get push notification via FCM.
7. On open, clients fetch missed messages.

**Interview answer:**
"Chat system WebSocket persistent connections stateless gateway cluster handle karte hain — user → gateway mapping Redis me, sticky kyunki disconnect expensive. Send flow: client → gateway → Chat Service → message store (Cassandra partitioned by conversation_id, ordered via TIMEUUID) → Kafka fan-out → gateways push to WebSockets. Offline recipients ko reconnect pe fetch unread. Delivery/read receipts separate table — message_id + user_id + status, updates sender notify karte hain. Presence Redis me online/offline + last seen with 60s TTL extended via heartbeat. Typing indicators ephemeral, no DB. Group chat Kafka pub/sub — 500 members ka fan-out gateway level. Media S3 pe upload, message me URL. Scale: horizontal gateways (100K conn/node), Kafka partitions per convo, Cassandra time-series. Push notifications FCM/APNs offline users ke liye. Reconnect pe since-last-message-id sync. Delivery at-least-once, client dedupe by message ID."`,
    example: `// WebSocket gateway — simplified
const WebSocket = require('ws');
const kafka = require('./kafka');
const redis = require('./redis');
const db = require('./cassandra');

const wss = new WebSocket.Server({ port: 8080 });
const connections = new Map(); // userId → ws

wss.on('connection', async (ws, req) => {
  const token = new URL(req.url, 'http://x').searchParams.get('token');
  let user;
  try {
    user = await verifyJWT(token);
  } catch {
    return ws.close(1008, 'invalid token');
  }

  connections.set(user.id, ws);
  await redis.setEx(\`conn:\${user.id}\`, 60, process.env.GATEWAY_ID);
  await redis.setEx(\`presence:\${user.id}\`, 60, 'online');

  // Deliver pending messages
  const lastSeen = await redis.get(\`lastSeen:\${user.id}\`);
  const pending = await db.messagesSince(user.conversations, lastSeen);
  for (const m of pending) ws.send(JSON.stringify(m));

  // Heartbeat
  const hb = setInterval(() => redis.expire(\`conn:\${user.id}\`, 60), 30000);

  ws.on('message', async (raw) => {
    const { type, convId, content } = JSON.parse(raw);
    if (type === 'send') {
      const msg = {
        id: uuidv1(),  // time-UUID for ordering
        convId,
        senderId: user.id,
        content,
        ts: Date.now(),
      };
      await db.insertMessage(msg);
      await kafka.send({
        topic: \`chat.conv.\${convId}\`,
        messages: [{ key: convId, value: JSON.stringify(msg) }],
      });
    } else if (type === 'read') {
      await db.updateStatus(convId, msg.id, user.id, 'read');
    }
  });

  ws.on('close', () => {
    clearInterval(hb);
    connections.delete(user.id);
    redis.del(\`conn:\${user.id}\`);
    redis.set(\`presence:\${user.id}\`, \`offline:\${Date.now()}\`);
  });
});

// Kafka consumer — push to connected users
const consumer = kafka.consumer({ groupId: \`gateway-\${process.env.GATEWAY_ID}\` });
await consumer.subscribe({ topic: /^chat\\.conv\\../ });
await consumer.run({
  eachMessage: async ({ message }) => {
    const msg = JSON.parse(message.value.toString());
    const members = await db.conversationMembers(msg.convId);
    for (const userId of members) {
      const ws = connections.get(userId);
      if (ws?.readyState === WebSocket.OPEN) {
        ws.send(JSON.stringify(msg));
      } else {
        // offline → push notification
        fcm.send({ userId, title: 'New message', body: msg.content });
      }
    }
  },
});`,
  },
  {
    question: "Design a file upload service with object storage and presigned URLs",
    difficulty: 'Hard',
    answer: `Core needs: accept files (small and large), store durably, serve downloads fast, authenticate access, handle multipart uploads for big files, virus scan, generate thumbnails/previews, handle metadata (filename, size, owner, permissions). Architecture: API service for metadata + auth, object storage (S3) for blobs, metadata DB (Postgres/DynamoDB), optionally CDN for downloads. Presigned URLs offload file transfer from your servers directly to S3 — client gets a short-lived URL from API, uploads directly to S3 (bypasses app server), API records metadata on completion callback. Multipart upload: split large files into chunks, upload in parallel, S3 reassembles — resumable and tolerant to network drops. For downloads: signed URLs for private files, CDN for public, Range requests for video streaming. Virus scan async via queue after upload.`,
    hinglish: `File upload service multi-faceted design — S3 integration, auth, large files, serving all alag.

**Requirements:**

**Functional:**
- Upload files (image, PDF, video — any size up to 5 GB).
- Download files (streaming support for video).
- Permissions (private, shared, public).
- Metadata: filename, size, owner, tags.
- Thumbnails for images/videos.
- Virus scan.

**Non-functional:**
- Billions of files.
- TB of daily upload.
- 99.99% durability.
- 99.9% availability.
- <500ms upload initiation.

**Components:**

\\\`\\\`\\\`
┌────────┐
│ Client │
└───┬────┘
    │ 1. POST /upload-url
    ↓
┌─────────────┐   2. presigned URL + fileId
│ Upload API  │ ─────────────────────────┐
└─────┬───────┘                          │
      │ metadata                         ↓ 3. PUT direct
      ↓                           ┌─────────────┐
┌───────────┐                     │     S3      │
│ Postgres  │                     │ (bucket)    │
│ metadata  │                     └─────┬───────┘
└───────────┘                           │
      ↑                                 ↓ 4. S3 event
      │          5. update complete   ┌─────────┐
      └──────────────────────────────│ Workers │
                                     │ (virus, │
                                     │ thumb)  │
                                     └─────────┘
\\\`\\\`\\\`

**Direct-to-S3 with Presigned URL:**

Flow:
1. Client: "I want to upload a 5MB JPG called photo.jpg."
2. API server:
   a. Validates request, user quota.
   b. Generates unique \\\`objectKey = user_id/uuid-photo.jpg\\\`.
   c. Creates presigned URL (expires 1h).
   d. Stores metadata in DB: \\\`{ id, objectKey, status: 'pending', size, owner }\\\`.
   e. Returns URL + fileId.
3. Client: PUT to S3 URL with file bytes.
4. S3: receives file, stores it.
5. S3 → SNS/webhook: "upload complete".
6. API server: marks \\\`status: 'complete'\\\` in DB, triggers virus scan.

**Benefits:**
- API server doesn't touch file bytes (no CPU/memory load).
- Network goes client ↔ S3 directly (fast, scales).
- No app server bottleneck.

**Code:**

\\\`\\\`\\\`js
const { S3Client, PutObjectCommand } = require('@aws-sdk/client-s3');
const { getSignedUrl } = require('@aws-sdk/s3-request-presigner');

const s3 = new S3Client({ region: 'us-east-1' });

app.post('/upload-url', async (req, res) => {
  const { filename, contentType, size } = req.body;
  if (size > 100 * 1024 * 1024) return res.status(400).json({ error: 'file too large, use multipart' });

  const fileId = uuid();
  const objectKey = \\\`\\\${req.user.id}/\\\${fileId}-\\\${sanitize(filename)}\\\`;

  const url = await getSignedUrl(s3, new PutObjectCommand({
    Bucket: 'my-uploads',
    Key: objectKey,
    ContentType: contentType,
    ContentLength: size,
  }), { expiresIn: 3600 });

  await db.files.insert({
    id: fileId,
    object_key: objectKey,
    owner_id: req.user.id,
    filename,
    size,
    content_type: contentType,
    status: 'pending',
  });

  res.json({ fileId, uploadUrl: url });
});
\\\`\\\`\\\`

Client:
\\\`\\\`\\\`js
async function upload(file) {
  const { fileId, uploadUrl } = await api.post('/upload-url', {
    filename: file.name,
    contentType: file.type,
    size: file.size,
  }).then(r => r.json());

  await fetch(uploadUrl, {
    method: 'PUT',
    body: file,
    headers: { 'Content-Type': file.type },
  });

  await api.post(\`/files/\${fileId}/complete\`);  // notify done
}
\\\`\\\`\\\`

**Multipart upload (large files):**

Files > 100MB: split into chunks, upload parallel.

Benefits:
- Parallel transfer (faster).
- Resumable (retry only failed chunks).
- Network-tolerant.

Flow:
1. Client: "I want multipart upload for 2GB file."
2. API:
   a. S3: CreateMultipartUpload → returns uploadId.
   b. Return uploadId to client.
3. Client splits file into 10MB chunks.
4. For each chunk, client requests presigned URL for UploadPart(partNumber).
5. Client uploads parts in parallel (3-5 at a time).
6. Each part returns ETag.
7. Client: CompleteMultipartUpload with all ETags → S3 assembles.

\\\`\\\`\\\`js
app.post('/multipart/init', async (req, res) => {
  const { filename, contentType } = req.body;
  const objectKey = \\\`\\\${req.user.id}/\\\${uuid()}-\\\${filename}\\\`;

  const { UploadId } = await s3.send(new CreateMultipartUploadCommand({
    Bucket: 'uploads',
    Key: objectKey,
    ContentType: contentType,
  }));

  res.json({ uploadId: UploadId, objectKey });
});

app.post('/multipart/part-url', async (req, res) => {
  const { uploadId, objectKey, partNumber } = req.body;
  const url = await getSignedUrl(s3, new UploadPartCommand({
    Bucket: 'uploads',
    Key: objectKey,
    UploadId: uploadId,
    PartNumber: partNumber,
  }), { expiresIn: 3600 });
  res.json({ url });
});

app.post('/multipart/complete', async (req, res) => {
  const { uploadId, objectKey, parts } = req.body;
  await s3.send(new CompleteMultipartUploadCommand({
    Bucket: 'uploads',
    Key: objectKey,
    UploadId: uploadId,
    MultipartUpload: { Parts: parts },  // [{ PartNumber, ETag }]
  }));
  res.json({ ok: true });
});
\\\`\\\`\\\`

**Download — presigned URL / CDN:**

**Private files (presigned URL):**
\\\`\\\`\\\`js
app.get('/files/:id/download', async (req, res) => {
  const file = await db.files.findById(req.params.id);
  if (!canRead(req.user, file)) return res.status(403).end();

  const url = await getSignedUrl(s3, new GetObjectCommand({
    Bucket: 'uploads', Key: file.object_key,
    ResponseContentDisposition: \\\`attachment; filename="\\\${file.filename}"\\\`,
  }), { expiresIn: 300 });

  res.redirect(url);
});
\\\`\\\`\\\`

Short TTL (5 min) — link not permanently sharable.

**Public files (CDN):**
Serve via CloudFront / Cloudflare in front of S3.
- Global edge cache.
- HTTPS termination.
- Access logs.
- Fast for repeat downloads.

**Range requests (video streaming):**
S3 supports Range header natively. Client requests \\\`bytes=0-999999\\\` → S3 returns that range. Player seeks in video.

**Virus scanning:**

Async after upload:
\\\`\\\`\\\`
S3 event → SNS → SQS → Scanner Worker
Scanner downloads file → scan (ClamAV, VirusTotal API) → update DB status
If virus: move to quarantine bucket, notify user.
\\\`\\\`\\\`

Files start as \\\`status: 'scanning'\\\`, serve only after \\\`clean\\\`.

**Thumbnails:**

For images:
- S3 upload → Lambda trigger → generate 100×100 thumbnail → save to \\\`thumbs/\\\` prefix.
- Serve thumbnails from \\\`thumbs/\\\`.

For videos:
- Transcode to multiple bitrates (HLS).
- MediaConvert / FFmpeg worker.

**Metadata DB schema:**

\\\`\\\`\\\`sql
CREATE TABLE files (
  id UUID PRIMARY KEY,
  owner_id UUID,
  filename TEXT,
  object_key TEXT UNIQUE,
  size BIGINT,
  content_type VARCHAR(100),
  status VARCHAR(20), -- pending, scanning, complete, quarantined
  virus_scan_status VARCHAR(20),
  thumbnail_key TEXT,
  created_at TIMESTAMPTZ,
  shared_with UUID[]
);

CREATE INDEX idx_files_owner ON files(owner_id);
\\\`\\\`\\\`

**Permissions:**

- Private: only owner.
- Shared: specific users.
- Public: anyone with link.
- Public-indexed: discoverable.

Enforce at API level before signing download URL.

**Lifecycle policies:**

S3 lifecycle:
- Move to Glacier after 90 days (cheap cold storage).
- Delete after 7 years (GDPR / legal retention).

Automated via S3 config.

**Deduplication:**

Content-hash based:
\\\`\\\`\\\`js
const hash = crypto.createHash('sha256').update(file).digest('hex');
// Check if file with this hash already exists
const existing = await db.files.findOne({ content_hash: hash });
if (existing) return existing;  // reuse
\\\`\\\`\\\`

Save storage for duplicate uploads (identical files).

**Cost management:**

- Monitor bandwidth egress (CloudFront > S3 direct).
- Lifecycle to cheaper tiers.
- Compression before upload where appropriate.

**Security:**

- Encryption at rest (S3 SSE-S3 or SSE-KMS).
- Encryption in transit (HTTPS only).
- Signed URLs with short TTL.
- Content-type whitelisting (block .exe uploads if not needed).
- Rate limit per user (abuse prevention).
- IP-based access policies for sensitive buckets.

**Interview answer:**
"File upload service me direct-to-S3 with presigned URLs primary pattern — API server bytes nahi touch karta, client ↔ S3 direct, scalable. Flow: client API se presigned PUT URL mangta hai (1h TTL), API metadata DB me pending record, client PUT karta hai S3 pe, S3 event SNS → webhook → mark complete + virus scan trigger. Large files (>100MB) multipart upload — client chunks split, parallel upload with per-part presigned URLs, CompleteMultipartUpload S3 assemble karta hai — resumable, network-tolerant. Downloads private files presigned GET URL (5 min TTL), public CloudFront CDN. Video streaming S3 Range requests supports. Virus scan async worker ClamAV/VirusTotal, quarantined bucket me malicious. Thumbnails Lambda trigger on upload. Metadata Postgres me (id, object_key, status, permissions). Lifecycle policies Glacier me 90 days old files, legal retention delete. Deduplication content-hash se — storage save. Security: encryption at rest + transit, content-type whitelist, rate limits."`,
    example: `// Multi-part upload API endpoints
app.post('/multipart/init', async (req, res) => {
  const { filename, contentType, size } = req.body;
  if (size < 5 * 1024 * 1024) return res.status(400).json({ error: 'use single PUT for small files' });

  const fileId = uuid();
  const objectKey = \`\${req.user.id}/\${fileId}/\${sanitize(filename)}\`;

  const { UploadId } = await s3.send(new CreateMultipartUploadCommand({
    Bucket: BUCKET,
    Key: objectKey,
    ContentType: contentType,
    Metadata: { 'user-id': req.user.id, 'file-id': fileId },
  }));

  await db.files.insert({
    id: fileId,
    object_key: objectKey,
    owner_id: req.user.id,
    filename, size, content_type: contentType,
    status: 'uploading',
    upload_id: UploadId,
  });

  const partSize = 10 * 1024 * 1024;
  const partCount = Math.ceil(size / partSize);
  const partUrls = await Promise.all(
    Array.from({ length: partCount }, (_, i) =>
      getSignedUrl(s3, new UploadPartCommand({
        Bucket: BUCKET, Key: objectKey, UploadId, PartNumber: i + 1,
      }), { expiresIn: 3600 })
    )
  );

  res.json({ fileId, uploadId: UploadId, objectKey, partUrls, partSize });
});

app.post('/multipart/complete', async (req, res) => {
  const { fileId, uploadId, objectKey, parts } = req.body;
  // parts: [{ PartNumber, ETag }]

  await s3.send(new CompleteMultipartUploadCommand({
    Bucket: BUCKET,
    Key: objectKey,
    UploadId: uploadId,
    MultipartUpload: { Parts: parts },
  }));

  await db.files.update(fileId, { status: 'scanning' });
  await sqs.send({ QueueUrl: VIRUS_SCAN_QUEUE, MessageBody: JSON.stringify({ fileId, objectKey }) });

  res.json({ fileId });
});

// Download with permission check + redirect to presigned URL
app.get('/files/:id/download', async (req, res) => {
  const file = await db.files.findById(req.params.id);
  if (!file) return res.status(404).end();
  if (!(await canRead(req.user, file))) return res.status(403).end();
  if (file.virus_scan_status !== 'clean') return res.status(423).json({ error: 'scan pending' });

  const url = await getSignedUrl(s3, new GetObjectCommand({
    Bucket: BUCKET,
    Key: file.object_key,
    ResponseContentDisposition: \`attachment; filename="\${encodeURIComponent(file.filename)}"\`,
  }), { expiresIn: 300 });

  res.redirect(url);
});`,
  },
  {
    question: "Multi-region deployment, disaster recovery, RPO/RTO, failover",
    difficulty: 'Hard',
    answer: `Multi-region deployment runs your services across multiple geographic regions (us-east, eu-west, ap-south) for latency (users hit nearest region) and resilience (regional outage doesn't take you down). Patterns: active-active (all regions serve traffic — low latency globally, hard for consistency) vs active-passive (primary serves, standby waits — simpler, slower failover). DR metrics: RPO (Recovery Point Objective — max acceptable data loss, measured in time of lost writes) and RTO (Recovery Time Objective — max acceptable downtime to restore service). Lower RPO/RTO cost more. Design elements: async cross-region DB replication, geo-routing via DNS/Anycast, data replication strategy per data type, global vs regional state (e.g., session data regional, user profile global), failover drills, chaos testing region evacuation.`,
    hinglish: `Multi-region + DR system design ka highest level — most production apps single region, but critical systems multi-region mandatory.

**Why multi-region:**

1. **Latency**: Mumbai user hits Mumbai region, 10ms. US region, 250ms.
2. **Availability**: AWS us-east-1 outage? Serve from us-west-2.
3. **Compliance**: Data residency (EU user data stays in EU — GDPR).
4. **Disaster recovery**: Entire region unavailable → continue elsewhere.

**Cost**: 2-5x infrastructure. Not for every app.

**Patterns:**

**Active-Passive:**
\\\`\\\`\\\`
Primary Region (US-East)
  ↓ async replication
Standby Region (US-West)

Traffic: 100% to Primary.
On failure: promote Standby → serve traffic.
\\\`\\\`\\\`

Pros:
- Simpler consistency (one writer).
- Cheaper (standby can be smaller).

Cons:
- Failover time (minutes to tens of minutes).
- Standby capacity may be inadequate.

**Active-Active:**
\\\`\\\`\\\`
US-East ←→ EU-West ←→ AP-South
  ↕         ↕         ↕
   bidirectional replication

Traffic: geo-routed to nearest.
All regions accept reads AND writes.
\\\`\\\`\\\`

Pros:
- Low latency globally.
- Zero downtime on single-region failure.
- Load distributed.

Cons:
- Conflict resolution (two writes same row different regions).
- Cross-region consistency complex.
- Cost 2-3x.

**Hybrid — Read local, Write centrally:**

\\\`\\\`\\\`
Writes → Primary region.
Reads → Nearest replica.
\\\`\\\`\\\`

Simpler than active-active. Write latency higher for far regions.

**DR Metrics:**

**RPO (Recovery Point Objective):**
How much data can we afford to lose?

Examples:
- Zero data loss (RPO = 0): sync replication. Expensive.
- RPO = 5 min: async replication with <5 min lag.
- RPO = 1 hr: hourly backups.
- RPO = 1 day: daily backups.

Lower RPO = more frequent replication/snapshots = higher cost.

**RTO (Recovery Time Objective):**
How long to restore service?

Examples:
- RTO = 0: hot standby, automatic failover.
- RTO = 5 min: DNS failover, warm standby.
- RTO = 1 hr: restore from backup + spin up.
- RTO = 1 day: rebuild from backups.

Lower RTO = more infrastructure ready = higher cost.

**Tiers:**

| Tier | RPO | RTO | Pattern |
|------|-----|-----|---------|
| Tier 0 (banking) | ~0 | Seconds | Active-active sync |
| Tier 1 (e-commerce) | Seconds | Minutes | Active-active async |
| Tier 2 (social) | Minutes | ~30 min | Active-passive automatic |
| Tier 3 (internal) | Hours | Hours | Daily backups, manual |

**Data replication:**

**Database:**
- **Sync replication**: write confirmed only after replica ack. Slow but zero loss.
- **Async**: write confirmed immediately, replica catches up. Lag possible.
- **Semi-sync**: wait for one replica, others async.

For cross-region: async practical (sync too slow).

**S3 cross-region replication (CRR):**
Automatic replication to another region. Minutes lag.

**Multi-region DBs:**
- **AWS DynamoDB Global Tables**: active-active, last-write-wins.
- **Google Spanner**: strong consistency + global distribution (TrueTime).
- **CockroachDB**: distributed SQL, consistent.

**Geo-routing:**

**DNS-based (Route53, Cloudflare):**
\\\`\\\`\\\`
mycompany.com →
  US users: lb-us-east.mycompany.com
  EU users: lb-eu-west.mycompany.com
  Other: lb-us-east.mycompany.com (default)
\\\`\\\`\\\`

Based on client IP geo.

Pros: simple.
Cons: DNS cache (TTL) slows failover. Typical TTL: 60s.

**Anycast:**
Same IP announced from multiple regions. BGP routing sends to nearest.
Example: Cloudflare, Google 8.8.8.8.
Fast failover (seconds). Complex setup.

**Failover:**

**Automatic (preferred):**
Health checks → detect failure → DNS/LB switch to healthy region.

AWS Route53 health checks + failover routing:
\\\`\\\`\\\`
Primary record: health check endpoint
If unhealthy → failover to secondary record.
\\\`\\\`\\\`

**Manual:**
Human decides, flips switch. Safer for complex scenarios.

**Gotchas:**
- Split-brain: two regions think they're primary.
- Replication lag: standby missing recent writes.
- Stateful connections: WebSocket connections lost.
- Cache cold start: new region has empty cache.

**Session / state handling:**

**Session state:**
- Store in global replicated store (DynamoDB global tables).
- Or regional + re-login on failover.

**User profile (read-mostly):**
- Replicate globally.
- Local reads, central writes.

**Shopping cart (user-specific):**
- Replicate to user's active region.
- Session-sticky to one region.

**Real-time data (chat):**
- Sticky to region.
- Reconnect to different region on failover (brief data loss acceptable).

**Backups + restore:**

**Backup strategy:**
- Periodic full backups (daily/weekly).
- Continuous WAL / incremental backups.
- Store in separate region (fault isolation).
- Encrypted.

**Test restores regularly:**
- Monthly DR drill.
- Verify backup integrity.
- Practice point-in-time recovery.

A backup you've never restored is a backup that doesn't work.

**Chaos engineering for DR:**

- **Chaos Kong** (Netflix): simulate region failure.
- Verify failover automation.
- Measure actual RTO.

**Data residency / compliance:**

GDPR, data sovereignty laws:
- EU user data must stay in EU.
- Pin writes to EU region.
- Encrypt at rest + transit.
- Audit trails.

Partition data per region, don't replicate sensitive data globally.

**Multi-region cost:**

- Infrastructure: 2-5x.
- Cross-region bandwidth: per GB (not cheap).
- Complexity: engineering investment.
- Operations: 24/7 global on-call.

Only when uptime/latency justify it.

**Deployments in multi-region:**

- Deploy region by region (canary).
- Monitor → next region.
- Automate with Spinnaker, Argo.

Rolling deploy across regions reduces blast radius.

**Observability multi-region:**

- Central dashboards aggregating all regions.
- Per-region health.
- Cross-region latency monitoring.
- Request IDs include region tag.

**Interview answer:**
"Multi-region deployment latency aur disaster recovery ke liye — users near region (10ms vs 250ms), ek region down pe doosra serve. Active-active globally serve, consistency hard, cost high; active-passive primary + standby, failover slower. DR metrics: RPO max data loss time (0 sync, min async, hr backups), RTO max downtime (0 hot standby, min DNS failover, hr backup restore) — lower tighter cost badhata. Tiers: banking Tier-0 (RPO~0, RTO seconds), social Tier-2 (min/30min). Data replication async practical cross-region, DynamoDB Global Tables / Spanner / CockroachDB multi-region DBs. Geo-routing DNS-based (Route53 health checks + failover) ya Anycast faster. Session state replicate globally ya re-login on failover. Compliance GDPR me EU data pin EU. Backups separate region me, regular test restores — untested backup = no backup. Chaos engineering (Chaos Kong) failover automation verify. Cost 2-5x infra + bandwidth + complexity — justify only when uptime/latency warrants."`,
    example: `// Health check endpoint for cross-region failover
app.get('/health/deep', async (req, res) => {
  const checks = await Promise.allSettled([
    db.query('SELECT 1'),
    redis.ping(),
    s3.send(new HeadBucketCommand({ Bucket: BUCKET })),
    kafka.getConsumerGroups(),
  ]);

  const failed = checks.filter(c => c.status === 'rejected');
  if (failed.length > 0) {
    return res.status(503).json({
      status: 'unhealthy',
      failures: failed.map(f => f.reason.message),
    });
  }

  res.json({
    status: 'healthy',
    region: process.env.REGION,
    version: process.env.APP_VERSION,
  });
});

// Route53 config (CloudFormation / terraform snippet):
// resource "aws_route53_record" "api" {
//   name = "api.mycompany.com"
//   type = "A"
//   set_identifier = "us-east-1"
//   failover_routing_policy { type = "PRIMARY" }
//   health_check_id = aws_route53_health_check.us_east.id
//   alias { name = aws_lb.us_east.dns_name }
// }
// resource "aws_route53_record" "api_failover" {
//   name = "api.mycompany.com"
//   type = "A"
//   set_identifier = "us-west-2"
//   failover_routing_policy { type = "SECONDARY" }
//   alias { name = aws_lb.us_west.dns_name }
// }

// Session state replicated via DynamoDB Global Table
async function createSession(userId) {
  const sessionId = uuid();
  await dynamo.send(new PutItemCommand({
    TableName: 'sessions',  // global table replicated to all regions
    Item: {
      sessionId: { S: sessionId },
      userId: { S: userId },
      ttl: { N: String(Date.now() / 1000 + 86400) },
      region: { S: process.env.REGION },
    },
  }));
  return sessionId;
}

// Regional write pinning for GDPR
async function saveUserData(user) {
  const targetRegion = user.country === 'EU' ? 'eu-west-1' : process.env.REGION;
  const client = regionalClients[targetRegion];
  await client.query('INSERT INTO users (...) VALUES (...)');
}`,
  },

];
