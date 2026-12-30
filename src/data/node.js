export const node = [
  {
    question: "What is Node.js",
    difficulty: 'Easy',
    answer: `Node.js is a JavaScript runtime built on Chrome's V8 engine that lets you run JavaScript on the server. It brought JavaScript out of the browser and into backend, CLI, scripting and build-tool territory.

Two things make it distinctive:

A single-threaded event loop with non-blocking I/O via libuv. Instead of one thread per request, Node runs one main thread that schedules I/O on a thread pool and returns to the loop. This lets a single Node process handle thousands of concurrent connections with low memory.

A huge package ecosystem via npm — more than 2 million packages at this point. Many frontend tools (Vite, Webpack, Babel), frameworks (Next.js), and test runners (Jest, Vitest) run on Node.

Because the event loop is single-threaded, CPU-heavy work (crypto, image processing) can block it. For those cases, use worker threads, child processes, or offload to a dedicated service.`,
    hinglish: `Node.js revolutionary technology thi jab 2009 me launch hui — JavaScript ko browser se bahar laya. Interview me specifically "Node.js kya hai aur traditional server se kaise different hai" aata hai.

**Node.js kya hai:**

JavaScript runtime environment — server-side pe JS run karne ke liye. Chrome ke V8 engine (same one Chrome me chal raha hai) pe based.

Created by Ryan Dahl in 2009 — key innovation: V8 engine + non-blocking I/O.

**V8 engine kya hai:**

Google ka JavaScript engine — JS ko machine code me compile karta hai (JIT compilation):
- Fast execution.
- Memory efficient.
- Open source.

Browser me Chrome use karta hai, server me Node use karta hai.

**Node se pehle — traditional servers:**

**PHP/Apache model:**
1. Request aati hai.
2. Apache new process ya thread spawn karta hai.
3. PHP script run karta hai.
4. Response bheji.
5. Thread/process kill.

**Java/Tomcat model:**
Thread pool — one thread per request. 200 requests = 200 threads.

**Problems:**
- Memory heavy (each thread ~1-2MB).
- Context switching overhead.
- Thousands of concurrent connections impossible.
- Scaling expensive.

**Node's innovation — Event Loop:**

Single-threaded + non-blocking I/O via libuv library.

**Core concept:**
Instead of one thread per request:
- One main thread handles everything.
- I/O operations (file read, network, DB) handed to OS/thread pool.
- Thread returns to handle next request.
- When I/O done, callback executes.

Result: Thousands of concurrent connections with minimal memory.

**libuv — the engine beneath:**

C/C++ library that gives:
- Event loop implementation.
- Thread pool for heavy ops.
- Platform-independent async I/O.

**Non-blocking I/O example:**

Blocking (PHP-style):
read_file('a.txt')  // waits
read_file('b.txt')  // waits
read_file('c.txt')  // waits
// 3 sequential waits

Non-blocking (Node):
readFile('a.txt', cb1)  // schedules
readFile('b.txt', cb2)  // schedules
readFile('c.txt', cb3)  // schedules
// All run in parallel, callbacks fire when done

3x faster for I/O workload.

**Key features:**

**1. Event-driven architecture:**
Everything is event-based — emit and listen patterns.

**2. Asynchronous APIs:**
Default to async — callbacks/promises.

**3. Fast execution:**
V8 JIT compilation to machine code.

**4. Cross-platform:**
Windows, Mac, Linux native support.

**5. Single language:**
JavaScript throughout — frontend + backend + build tools.

**6. Massive ecosystem:**
npm = 2+ million packages.

**Node.js use cases:**

**1. Web APIs/servers:**
Express, Fastify, Nest.js — most popular.

**2. Real-time applications:**
WebSockets, chat apps, live dashboards (Socket.io).

**3. CLI tools:**
Commander, yargs — most JS tools.

**4. Build tooling:**
Vite, Webpack, Babel, TypeScript compiler — all Node-based.

**5. Server-side rendering:**
Next.js, Remix, Nuxt.

**6. Microservices:**
Lightweight services communicating.

**7. API gateways:**
Routing + auth layer.

**8. Desktop apps:**
Electron (VS Code, Discord, Slack).

**9. Mobile backend:**
RN apps often use Node APIs.

**10. Scripting/automation:**
Any task you'd use Python for.

**When Node is GREAT:**

- I/O heavy applications.
- Many concurrent connections.
- Real-time features.
- API servers (not CPU-heavy).
- Microservices.
- JSON APIs.
- Full-stack JS teams.

**When Node is NOT ideal:**

**1. CPU-intensive tasks:**
- Image/video processing.
- Encryption of large data.
- Scientific computing.
- ML inference.

Why: Single thread blocks event loop.

Workarounds:
- Worker threads (parallel JS).
- Child processes.
- Delegate to Python/Go/Rust service.

**2. Server monoliths with heavy business logic:**
Java/C# sometimes better structure.

**3. Legacy enterprise:**
Traditional stack entrenched.

**Simple Node server example:**

import http from 'node:http';

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ message: 'Hello from Node!' }));
});

server.listen(3000, () => {
  console.log('Server running on port 3000');
});

5 lines of code = HTTP server.

**Comparison with alternatives:**

**Node vs Deno:**
Deno (same creator as Node) — modern take:
- Built-in TypeScript.
- Secure by default.
- Web-standard APIs.
- No node_modules.
- Smaller ecosystem.

Node more mature.

**Node vs Bun:**
Bun (2022+) — super-fast runtime:
- Drop-in Node replacement (mostly).
- Faster than Node (claims).
- Built-in bundler, test runner.
- Written in Zig (not C++).

Growing fast, Node still default.

**Node vs Python:**
- Node: async by default, fast I/O, npm ecosystem, JavaScript.
- Python: readable syntax, ML/data science ecosystem, Django/Flask.

**Node vs Go:**
- Go: compiled, true multithreading, better CPU work.
- Node: dynamic, async I/O, bigger ecosystem.

**Node vs Java:**
- Java: enterprise, strong typing, JVM ecosystem.
- Node: lightweight, faster development.

**Versions and LTS:**

Node releases:
- Even-numbered versions (18, 20, 22): LTS (Long-Term Support).
- Odd-numbered (19, 21, 23): current but no LTS.

Always use LTS for production. Node 22 LTS as of 2024.

Features per release:
- Node 20 (LTS 2023): --env-file, test runner stable.
- Node 22 (LTS 2024): fetch stable, WebSocket client, type stripping.

**Key APIs/modules:**

**Core modules (built-in):**
- fs — file system.
- http/https — servers + clients.
- path — path utilities.
- crypto — cryptography.
- os — OS info.
- process — current process.
- stream — streaming data.
- events — EventEmitter.
- buffer — binary data.
- url — URL parsing.
- querystring — query strings.
- child_process — spawn processes.
- worker_threads — parallel JS.

**Modern APIs (Web-compatible):**
- fetch — Node 18+ native fetch.
- WebStreams — Node 16+.
- URL, URLSearchParams.
- TextEncoder/Decoder.
- AbortController.

**Ecosystem — npm:**

npm = Node Package Manager.
- 2+ million packages.
- Most-downloaded: lodash, axios, express, react, dayjs.
- Alternatives: yarn, pnpm (faster), bun.

**Example packages:**
- Express — web framework.
- Mongoose — MongoDB ORM.
- Prisma — type-safe ORM.
- Axios — HTTP client.
- Lodash — utilities.
- Dotenv — env vars.
- Winston/Pino — logging.
- Jest/Vitest — testing.

**CPU-heavy work — solutions:**

**1. Worker threads:**
import { Worker } from 'node:worker_threads';

const worker = new Worker('./heavy-task.js');
worker.postMessage({ data: input });
worker.on('message', (result) => {
  console.log('Result:', result);
});

Separate JS thread, same process.

**2. Child processes:**
import { spawn } from 'node:child_process';

const python = spawn('python', ['analyze.py', 'data.csv']);
python.stdout.on('data', (data) => {
  console.log('Output:', data.toString());
});

Delegate to another language/tool.

**3. External service:**
Node service calls Python/Rust/Go microservice via HTTP.

Often cleanest for heavy ML work.

**4. Compiled WASM:**
Rust/C++ compiled to WebAssembly for CPU-heavy portions.

**Development tools:**

- nvm — Node Version Manager (switch versions).
- pm2 — Process manager + load balancer.
- nodemon — Auto-restart on file changes.
- ts-node — Run TypeScript directly.

**Typical workflow:**

1. Install Node via nvm.
2. npm init -y (create package.json).
3. npm install <packages>.
4. Write app.js.
5. node app.js.
6. Production: pm2 start app.js or Docker.

**Modern Node features (post-18):**

- fetch() built-in (no axios needed).
- test runner built-in (node:test).
- --env-file flag (no dotenv needed).
- Top-level await.
- Native ESM support.
- Type stripping (Node 22+ --experimental-strip-types).

**Interview answer:**
"Node.js JavaScript runtime hai jo Chrome ke V8 engine pe built hai aur server-side pe JS run karne deti hai. Ryan Dahl ne 2009 me banayi — JavaScript ko browser se bahar laaya aur backend, CLI tools, scripting, build tooling (Vite, Webpack, Babel, Next.js, Jest) territory me use hoti hai. Two things distinctive hain: (1) Single-threaded event loop with non-blocking I/O via libuv — thread-per-request (Apache/Java) model ki jagah one main thread jo I/O operations ko thread pool pe schedule karta hai aur event loop pe wapas aata hai, isliye low memory me thousands of concurrent connections handle kar sakta hai, I/O heavy applications me bahut efficient; (2) Massive npm ecosystem — 2+ million packages, most frontend tooling bhi Node pe chalti hai. V8 engine JS ko JIT compile karke machine code me convert karta hai — fast execution. Use cases: web APIs (Express, Fastify, Nest), real-time apps (Socket.io), CLI tools, build tooling, SSR (Next.js, Remix), microservices, desktop apps (Electron — VS Code, Discord). Not ideal for CPU-heavy work (image processing, crypto on large data, ML inference) — single thread event loop block hota hai — unke liye worker threads (parallel JS in same process), child processes, ya external services (Python/Go/Rust microservice) use karo. LTS versions (even numbers — 18, 20, 22) production me use karo. Modern Node 18+ me native fetch, WebStreams, test runner, --env-file all built-in — fewer dependencies needed."`,
  },

  {
    question: "Event loop in Node",
    difficulty: 'Hard',
    answer: `Node's event loop, powered by libuv, processes callbacks in phases in a specific order on each iteration:

1. Timers — expired setTimeout / setInterval callbacks.
2. Pending callbacks — some system operation callbacks.
3. Idle, prepare — internal.
4. Poll — retrieve new I/O events; execute I/O callbacks.
5. Check — setImmediate callbacks.
6. Close callbacks — like socket close.

Between phases, Node processes the microtask queue (process.nextTick and Promise.then). process.nextTick is actually even higher priority than Promises — it runs before promise microtasks.

Practical consequences:
setImmediate(cb) fires after I/O; setTimeout(cb, 0) fires in the timers phase of the next tick.
Heavy sync work blocks every phase, so stream long work or offload to worker threads.
Ordering between setTimeout(0) and setImmediate is only predictable inside an I/O callback.`,
    hinglish: `Event loop Node.js ka dil hai — most important concept interview me. "Node single-threaded hote hue thousands of concurrent requests kaise handle karta hai" ka answer isi me hai.

**Event loop kya hai:**

Infinite loop jo:
1. Callbacks queue se le kar execute karta hai.
2. New work (I/O) schedule karta hai.
3. Microtasks process karta hai.
4. Repeat.

libuv library implement karti hai — C/C++ me likhi hui, cross-platform.

**Event loop ki zarurat kyun:**

JavaScript single-threaded hai. Lekin modern server thousands of concurrent connections handle karne chahiye. Event loop + non-blocking I/O ki wajah se possible hota hai:

1. Request aati hai.
2. JS code execute hoti hai.
3. I/O operation (file, DB, network) start hota hai → thread pool pe offload.
4. JS thread free — next request handle karti hai.
5. I/O complete hone pe callback event loop me queue hota hai.
6. Event loop uthata hai aur execute karta hai.

Net result: One thread doing coordination, I/O happening in parallel background.

**Event loop phases — 6 phases:**

Har iteration me loop ye phases traverse karta hai in order:

**Phase 1 — Timers:**
setTimeout/setInterval expired callbacks execute.

setTimeout(() => console.log('Hi'), 1000);
// After 1000ms, callback queued for Timers phase

**Phase 2 — Pending callbacks:**
Some system operations ke callbacks (TCP errors, DNS failures).

Usually internal — rarely matter.

**Phase 3 — Idle, prepare:**
Internal Node operations. Not relevant to app code.

**Phase 4 — Poll:**
MOST IMPORTANT phase. Yahi where:
- New I/O events pick up.
- I/O callbacks execute (file reads, network, DB).
- If queue empty, waits for new events (or exits if nothing pending).

Majority of callbacks poll phase me execute hote hain.

**Phase 5 — Check:**
setImmediate callbacks execute.

**Phase 6 — Close callbacks:**
Socket close, server close events.

socket.on('close', () => {}); // fires here

**Each iteration (tick):**
Phases traverse hote hain sequentially. Each phase me queued callbacks execute hote hain (limit tak), then next phase.

**Microtasks — special queue:**

Phases ke beech microtasks process hote hain:
- process.nextTick() queue.
- Promise.then/catch/finally callbacks.

**process.nextTick:**
Highest priority — even above promises.

**Promise microtasks:**
Second highest.

**Order between phases:**

Phase 1 completes → process.nextTick queue → Promise microtask queue → Phase 2 → nextTick → promises → Phase 3 → ...

Microtasks drain between EVERY phase.

**Example — mixed scheduling:**

console.log('Start');

setTimeout(() => console.log('Timer'), 0);
setImmediate(() => console.log('Immediate'));

Promise.resolve().then(() => console.log('Promise'));
process.nextTick(() => console.log('NextTick'));

console.log('End');

// Output:
// Start
// End
// NextTick       (highest priority microtask)
// Promise        (next microtask)
// Timer          (Timer phase)
// Immediate      (Check phase)

**setTimeout(0) vs setImmediate:**

Depends on context!

**Outside I/O — unpredictable:**

setTimeout(() => console.log('Timer'), 0);
setImmediate(() => console.log('Immediate'));

Could output either order. Depends on timing:
- If setTimeout fires before loop starts: Timer first.
- If loop starts before setTimeout due: Immediate first.

**Inside I/O callback — predictable:**

fs.readFile('file.txt', () => {
  setTimeout(() => console.log('Timer'), 0);
  setImmediate(() => console.log('Immediate'));
});

Output always:
Immediate
Timer

Why: I/O callback runs in Poll phase. Next phase is Check (setImmediate). Timer phase comes in next tick.

**Blocking the event loop:**

**Sync operations block all phases:**

// BAD — blocks everything
const result = fs.readFileSync('big-file.txt');

// All requests waiting until read completes
// 500ms of blocking = 500ms of delayed requests

**CPU-heavy work:**

// BAD — blocks event loop
for (let i = 0; i < 1e10; i++) {
  heavyComputation();
}
// Server unresponsive during this

**How to avoid blocking:**

**1. Use async APIs:**
// Good
const data = await fs.readFile('big-file.txt');

**2. Stream large data:**
import { createReadStream } from 'fs';

createReadStream('huge.log')
  .pipe(processStream)
  .pipe(outStream);

**3. Chunked processing:**
async function processArray(arr) {
  for (let i = 0; i < arr.length; i++) {
    process(arr[i]);
    if (i % 1000 === 0) {
      // Yield to event loop
      await new Promise(resolve => setImmediate(resolve));
    }
  }
}

**4. Worker threads:**
For CPU-heavy work:
import { Worker } from 'node:worker_threads';

const worker = new Worker('./heavy.js');
worker.postMessage(data);

**5. Child processes:**
For truly isolated heavy work.

**Measuring event loop lag:**

Monitor event loop blocking:

import { monitorEventLoopDelay } from 'node:perf_hooks';

const h = monitorEventLoopDelay({ resolution: 10 });
h.enable();

setInterval(() => {
  console.log('Event loop delay: min', h.min, 'max', h.max, 'p99', h.percentile(99));
}, 1000);

High delays = something blocking.

**Visualization — typical loop iteration:**

\`\`\`
┌─────────────────────────┐
│       Timers            │ ← setTimeout, setInterval
├─────────────────────────┤
│   Pending Callbacks     │
├─────────────────────────┤
│    Idle, Prepare        │ (internal)
├─────────────────────────┤
│         Poll            │ ← I/O callbacks
│  (waits if empty)       │
├─────────────────────────┤
│        Check            │ ← setImmediate
├─────────────────────────┤
│   Close Callbacks       │ ← socket close
└─────────────────────────┘
      │
      ↓ (microtasks run between phases)
   Next iteration
\`\`\`

**Common patterns:**

**1. Deferring work:**

// Yield to event loop
await new Promise(r => setImmediate(r));

// Or
process.nextTick(() => doWork());

**2. Prioritizing microtask:**

process.nextTick(() => {
  // Fires before setTimeout(0), before Promise.then
});

**3. Breaking up work:**

async function process(items) {
  for (const item of items) {
    heavyOp(item);
    await new Promise(r => setImmediate(r)); // let loop breathe
  }
}

**4. Batching:**

Collect updates, process in batch:
let batch = [];
let timer = null;

function add(item) {
  batch.push(item);
  if (!timer) {
    timer = setTimeout(() => {
      process(batch);
      batch = [];
      timer = null;
    }, 10);
  }
}

**Debugging event loop issues:**

**1. node --inspect + Chrome DevTools:**
Performance tab shows event loop activity.

**2. clinic.js:**
Package for event loop analysis:
npx clinic doctor -- node app.js

**3. 0x profiler:**
Flame graphs:
npx 0x app.js

**4. Monitoring in production:**
APM tools (Datadog, New Relic) track event loop lag.

**Advanced — libuv thread pool:**

Default: 4 threads.

Used for:
- fs operations.
- DNS lookups.
- Crypto (pbkdf2, randomBytes).
- Compression (zlib).

Configure:
UV_THREADPOOL_SIZE=16 node app.js

Max 128.

Increase for I/O heavy apps that saturate default pool.

**Common gotchas:**

**1. Infinite loop blocks everything:**
while(true) {} // server dead

**2. Heavy sync fs calls:**
fs.readFileSync('big.txt') in request handler blocks all requests.

**3. Synchronous crypto on large data:**
crypto.pbkdf2Sync blocks.

**4. JSON.parse of huge data:**
Blocks during parse.

Fix: Stream parsers like jsonl.

**5. Tight loop over array:**
.forEach on million items blocks.

Fix: Chunk + setImmediate.

**6. process.nextTick starvation:**
Recursive nextTick prevents other work:

function starve() {
  process.nextTick(starve); // event loop never progresses!
}

**7. Not understanding promise microtasks:**

Promise.resolve()
  .then(() => Promise.resolve())
  .then(() => Promise.resolve())
  .then(() => console.log('Done'));

All chained microtasks run before next phase.

**Interview answer:**
"Node ka event loop libuv library se implement hoti hai aur phases me chalti hai specific order me: (1) Timers — expired setTimeout/setInterval callbacks, (2) Pending callbacks — system operations (rarely matter), (3) Idle/prepare — internal, (4) Poll — new I/O events aur I/O callbacks execute (yaha majority work hota hai, empty hone pe waits), (5) Check — setImmediate callbacks, (6) Close callbacks — socket/server close events. Phases ke beech microtask queue process hoti hai — process.nextTick highest priority (even above Promises), then Promise.then callbacks. Practical consequences: heavy sync work (fs.readFileSync, tight loop, heavy JSON.parse) poora loop block karta hai — all requests wait karti hain; isliye async APIs use karo, large data streams se process karo, CPU-heavy work ko worker threads me offload karo ya setImmediate se chunks me break karo; long work process.nextTick recursion se starve kar sakti hai event loop. setTimeout(0) vs setImmediate ka order I/O callback ke andar hi predictable hota hai (Immediate first because next phase is Check after Poll), outside depends on timing. libuv ka default thread pool 4 threads hai — fs/DNS/crypto/zlib use karte hain — UV_THREADPOOL_SIZE env var se increase kar sakte hain (max 128) I/O heavy apps ke liye. Monitoring: perf_hooks.monitorEventLoopDelay se lag measure karo, clinic.js/0x profilers, APM tools (Datadog)."`,
  },

  {
    question: "require vs import, CommonJS vs ESM in Node",
    difficulty: 'Medium',
    answer: `Node historically used CommonJS (require, module.exports), which is synchronous and runtime-resolved. Modern Node supports ES Modules (import, export) which are statically analysed and asynchronous.

Choosing between them in a project:
"type": "module" in package.json → files are treated as ESM. Use import, top-level await, import.meta.url.
"type": "commonjs" (default for older code) → files are CJS. Use require, module.exports.

You can opt in per file with .mjs (ESM) or .cjs (CJS) extensions regardless of the package setting.

Interop: ESM can import CJS modules, but CJS requiring ESM is awkward. Many libraries now ship dual builds to support both.

For new projects, ESM is the forward direction — matches browsers, TypeScript and modern tooling.`,
    hinglish: `Node me 2 module systems hain — historical CommonJS aur modern ES Modules. Interview me specifically "Node me require vs import difference kya hai" aata hai.

**History:**

**2009 — Node launched:**
JavaScript me koi standard module system nahi tha. Node ne CommonJS pattern adopt kiya — synchronous, server-side friendly.

**2015 — ES6 ESM spec:**
JavaScript standard committee ne import/export syntax add kiya.

**2020 — Node 14:**
ES Modules stable support.

**2024:**
Default ESM move slow but ongoing.

**CommonJS (CJS) — Node's original:**

**Syntax:**
// Export
module.exports = { myFunc };
// Or
exports.myFunc = () => {};

// Import
const { myFunc } = require('./mymodule');

**Features:**
- Synchronous — require blocks until loaded.
- Runtime resolution — paths resolved as code runs.
- No static analysis — dynamic imports natural.
- __dirname, __filename global.

**Example:**
// math.js
function add(a, b) { return a + b; }
function multiply(a, b) { return a * b; }

module.exports = { add, multiply };

// app.js
const math = require('./math');
console.log(math.add(1, 2));

// Or destructure:
const { add } = require('./math');

**ES Modules (ESM) — modern standard:**

**Syntax:**
// Export
export function myFunc() {}
export default class MyClass {}

// Import
import { myFunc } from './mymodule.js';
import MyClass from './mymodule.js';

**Features:**
- Asynchronous — supports top-level await.
- Static analysis — parsed before execution.
- Tree-shaking friendly (bundlers eliminate unused).
- Browser-compatible syntax.
- Strict mode by default.
- Dynamic import() for conditional loading.

**Example:**
// math.js
export function add(a, b) { return a + b; }
export function multiply(a, b) { return a * b; }

// app.js
import { add, multiply } from './math.js';
console.log(add(1, 2));

**Configuration — choosing which one:**

**Option 1 — package.json "type":**

{
  "type": "module"    // All .js files are ESM
}

or

{
  "type": "commonjs"  // All .js files are CJS (default)
}

**Option 2 — File extensions:**

- .mjs — Always ESM (regardless of package setting).
- .cjs — Always CJS (regardless of package setting).
- .js — Depends on package.json "type".

**Option 3 — Node flags:**

node --input-type=module -e "import 'x'"

**File extension rule:**

ESM me file extensions MANDATORY:

// ESM
import { x } from './module.js';  // Must have .js!

// CJS
const x = require('./module');  // Extension optional

**Detailed differences:**

**1. Loading model:**

**CJS — synchronous:**
const fs = require('fs'); // blocks, loads immediately
console.log(fs); // available right away

**ESM — asynchronous:**
import fs from 'fs'; // conceptually async
// All imports resolved before any code runs

**2. Hoisting:**

**CJS — not hoisted:**
console.log(myVar); // undefined
const myVar = require('./module').var;

**ESM — hoisted:**
console.log(myVar); // works! imports happen first
import { myVar } from './module.js';

**3. This context:**

**CJS:**
console.log(this); // module.exports object

**ESM:**
console.log(this); // undefined (strict mode)

**4. Variables:**

**CJS globals (free):**
__dirname, __filename, require, module, exports, global

**ESM:**
No __dirname/__filename.
Use import.meta.url instead.

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

**5. require vs import:**

**CJS require:**
- Sync.
- Can be conditional: if (x) const y = require('y').
- Can be dynamic: require(variable).
- Returns module.exports.

**ESM import:**
- Static: must be at top of file.
- Hoisted.
- Must have static path strings.
- For dynamic — use import() function (returns Promise).

**6. Named exports:**

**CJS:**
module.exports.a = 1;
module.exports.b = 2;
// Or
module.exports = { a: 1, b: 2 };

**ESM:**
export const a = 1;
export const b = 2;

**7. Default export:**

**CJS:**
module.exports = myFunc; // "default"

**ESM:**
export default myFunc;

**8. Re-exports:**

**ESM elegant:**
export * from './other.js';
export { foo, bar } from './other.js';

**CJS verbose:**
Object.assign(module.exports, require('./other'));

**Interop — using both together:**

**ESM importing CJS — easy:**

// cjs-module.cjs
module.exports = { greet: () => 'Hi' };

// esm-file.js (in module type package)
import pkg from './cjs-module.cjs';
console.log(pkg.greet());

// Or named imports (via default):
import { greet } from './cjs-module.cjs';
// Works for most cases

**CJS importing ESM — complicated:**

// require() can't import ESM!
const esm = require('./esm.js'); // throws!

// Must use dynamic import():
(async () => {
  const esm = await import('./esm.js');
  esm.default();
})();

**Why complicated:**
ESM is async, require is sync. Can't synchronously await.

**Library dual-build pattern:**

Modern libraries ship both:

// package.json
{
  "name": "my-lib",
  "main": "./dist/cjs/index.js",      // CJS entry
  "module": "./dist/esm/index.js",     // ESM entry (webpack hint)
  "exports": {
    ".": {
      "import": "./dist/esm/index.js",  // ESM
      "require": "./dist/cjs/index.js"  // CJS
    }
  }
}

Users get appropriate version.

**Top-level await — ESM only:**

// Works in ESM
const data = await fetch('/api/data').then(r => r.json());

// Not possible in CJS
// Have to wrap in async function

**Dynamic imports — both:**

**CJS:**
const mod = require(dynamicPath);

**ESM:**
const mod = await import(dynamicPath);

ESM import() returns Promise.

**CommonJS pros:**
- Synchronous — simple mental model.
- Mature — all packages support.
- Dynamic — conditional loading natural.
- No build step needed for Node.

**CommonJS cons:**
- Not browser-standard.
- No tree-shaking.
- No top-level await.
- No static analysis.

**ESM pros:**
- Browser-compatible.
- Tree-shakeable.
- Top-level await.
- Static analysis (tools can optimize).
- Modern standard.
- Clear boundaries (no mutation of imports).

**ESM cons:**
- Mandatory file extensions.
- Async loading model.
- Some older packages CJS only.
- Can't import() in CJS cleanly.
- __dirname shim needed.

**Which to choose:**

**New projects:**
ESM — forward-compatible, tooling expects it.

**Existing CJS:**
Migrate gradually or stay if works.

**Library authors:**
Dual-build (both).

**TypeScript:**
TS compiles either — set target with moduleResolution.

**Migration from CJS to ESM:**

**Step 1 — package.json:**
"type": "module"

**Step 2 — Add .js extensions to imports:**
Before: import x from './x';
After: import x from './x.js';

**Step 3 — Replace __dirname:**
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

**Step 4 — Replace require() with import:**
Before: const fs = require('fs');
After: import fs from 'node:fs';

**Step 5 — JSON imports (Node 18+):**
import data from './data.json' with { type: 'json' };

**Step 6 — Dynamic imports:**
Before: const mod = require(path);
After: const mod = await import(path);

**TypeScript considerations:**

tsconfig.json:

For ESM output:
{
  "compilerOptions": {
    "module": "esnext",
    "moduleResolution": "bundler",  // or "node16"
    "target": "es2022"
  }
}

For CJS output:
{
  "compilerOptions": {
    "module": "commonjs",
    "target": "es2022"
  }
}

**Node native TypeScript (Node 22+):**

Node 22 added --experimental-strip-types:
node --experimental-strip-types index.ts

Removes TS types, runs JS. No compilation step needed for simple cases.

**Common mistakes:**

**1. Missing .js in ESM:**
import { x } from './x'; // ESM needs: './x.js'

**2. Trying to require ESM:**
const esm = require('./esm.js'); // throws

Fix: await import('./esm.js')

**3. Wrong package.json "type":**
"type": "module" but using require() = error.

**4. Mixed in same project:**
Some files CJS, some ESM = complexity.

Pick one or use .mjs/.cjs explicitly.

**5. Forgetting top-level await limitation:**
await outside async in CJS = error.

Fix: Use ESM for top-level await.

**Interview answer:**
"Node historically CommonJS use karta tha (require, module.exports) — sync, runtime-resolved, Node's original module system. Modern Node ES Modules (import, export) support karta hai — JavaScript ka standard — async, statically analyzed, tree-shakeable, browser-compatible. Setup: package.json me 'type': 'module' se files ESM treat hoti hain (import, top-level await, import.meta.url available), 'type': 'commonjs' (default older code) CJS. Per-file override: .mjs always ESM, .cjs always CJS, extension se consistent. Interop: ESM easily CJS modules import kar sakta hai (import pkg from './cjs.cjs'), but CJS to ESM awkward — require() sync hai, ESM async — must use dynamic import() with await. Many libraries dual builds ship karti hain — package.json 'exports' field me 'import' aur 'require' paths define karke dono users support karte hain. Key differences: ESM me file extensions mandatory (./x.js), __dirname nahi (import.meta.url + fileURLToPath), top-level await support, static imports hoisted. CJS me globals (__dirname, __filename, require, module, exports), sync loading, conditional require natural. New projects ke liye ESM recommended — browsers/TypeScript/modern tooling (Vite, Next.js) ke saath consistent, tree-shaking benefit, future direction. Node 22+ --experimental-strip-types se TS directly run kar sakte hain compilation ke bina."`,
    example: `// package.json: { "type": "module" }
// ESM
import fs from 'node:fs/promises';
const data = await fs.readFile('./a.txt', 'utf8');
export function greet(n) { return 'Hi ' + n; }

// CJS (legacy)
const fs = require('node:fs');
module.exports = { greet: (n) => 'Hi ' + n };`,
  },

  {
    question: "Streams in Node",
    difficulty: 'Hard',
    answer: `Streams are a way of processing data piece-by-piece rather than loading it all into memory at once. They are essential for handling large files, HTTP responses, logs and real-time pipelines.

Four main types:
Readable — data source (fs.createReadStream).
Writable — data sink (fs.createWriteStream, HTTP response).
Duplex — both (TCP sockets).
Transform — reads, transforms, writes (zlib compression, encryption).

Streams emit events (data, end, error) and support .pipe() to connect them. Modern code prefers stream.pipeline (or pipeline from 'node:stream/promises') because it handles errors and cleanup correctly.

Use streams whenever file size or payload could be large — reading a 2 GB file with fs.readFile blows up memory; a stream handles it in constant memory.`,
    hinglish: `Streams Node ka powerful feature hai memory-efficient data processing ke liye. Interview me specifically "bade files kaise handle karte ho" ya "streams kab use karte ho" aata hai.

**Problem jo solve karte hain:**

Consider 2GB log file:

**Without streams:**
const data = fs.readFileSync('huge.log', 'utf8');
// 2GB loaded into memory → crash/OOM

**With streams:**
fs.createReadStream('huge.log')
  .pipe(process.stdout);
// Constant memory, chunk-by-chunk processing

Memory efficient, scalable, real-time.

**Stream kya hai:**

Abstract interface — EventEmitter jo data chunks ke through flow karta hai.

Data piece-by-piece process hota hai:
- Memory me ek chunk at a time.
- CPU busy stays (parallel I/O + processing).
- Natural flow control (backpressure).

**4 types of streams:**

**1. Readable — data source:**
Data read karte hain:
- fs.createReadStream (files).
- http.IncomingMessage (HTTP request body).
- process.stdin (keyboard).
- net.Socket (TCP incoming).

**2. Writable — data sink:**
Data write karte hain:
- fs.createWriteStream (files).
- http.ServerResponse (HTTP response).
- process.stdout (console).
- net.Socket (TCP outgoing).

**3. Duplex — both:**
Read + write:
- net.Socket (TCP both directions).
- WebSocket.

**4. Transform — modify data:**
Read + process + write:
- zlib.createGzip (compression).
- crypto.createCipheriv (encryption).
- JSON parsers.
- Custom transforms.

**Reading streams — events:**

Basic pattern:
import { createReadStream } from 'node:fs';

const stream = createReadStream('file.txt', 'utf8');

stream.on('data', (chunk) => {
  console.log('Received chunk:', chunk.length);
});

stream.on('end', () => {
  console.log('Done');
});

stream.on('error', (err) => {
  console.error(err);
});

**Chunks:**
Default size: 64KB (fs streams).
Configurable: createReadStream(path, { highWaterMark: 1024 * 16 });

**Flowing vs paused mode:**

**Flowing (default when data listener attached):**
data events emit automatically.

**Paused:**
Manual control:
stream.pause();
stream.resume();

// Read on demand
const chunk = stream.read(1024); // read 1024 bytes

**Writable streams:**

Basic pattern:
import { createWriteStream } from 'node:fs';

const stream = createWriteStream('output.txt');

stream.write('Hello');
stream.write(' World');
stream.end('!');

stream.on('finish', () => {
  console.log('Write complete');
});

stream.on('error', (err) => {
  console.error(err);
});

**Backpressure — critical concept:**

Fast writer, slow consumer → memory bloats.

stream.write() returns:
- true — keep writing.
- false — buffer full, wait.

Correct pattern:
function writeToStream(stream, data) {
  if (!stream.write(data)) {
    // Buffer full, wait for drain
    return new Promise(resolve => stream.once('drain', resolve));
  }
}

**pipe() — connecting streams:**

Simplest way to connect readable → writable:

import { createReadStream, createWriteStream } from 'node:fs';

createReadStream('input.txt')
  .pipe(createWriteStream('output.txt'));

Auto handles:
- Data events.
- Backpressure.
- End signaling.

**Pipe chain — compression example:**

import { createReadStream, createWriteStream } from 'node:fs';
import { createGzip } from 'node:zlib';

createReadStream('data.log')
  .pipe(createGzip())           // Transform
  .pipe(createWriteStream('data.log.gz'));

Flow: file → gzip → compressed file.
Memory usage: constant regardless of file size.

**pipeline() — modern recommended:**

pipe() doesn't handle errors well. Use pipeline:

import { createReadStream, createWriteStream } from 'node:fs';
import { createGzip } from 'node:zlib';
import { pipeline } from 'node:stream/promises';

await pipeline(
  createReadStream('data.log'),
  createGzip(),
  createWriteStream('data.log.gz')
);

console.log('Done!');

Benefits:
- Promise-based (await works).
- Automatic error propagation.
- Automatic cleanup.
- All streams closed properly.

**Error handling:**

**With pipe — manual:**
readable.pipe(writable);

readable.on('error', cleanup);
writable.on('error', cleanup);

function cleanup(err) {
  console.error(err);
  readable.destroy();
  writable.destroy();
}

Error-prone.

**With pipeline — automatic:**
try {
  await pipeline(readable, writable);
} catch (err) {
  console.error(err);
}

Much cleaner.

**HTTP server streaming:**

// Serving large file
import http from 'node:http';
import fs from 'node:fs';
import { pipeline } from 'node:stream/promises';

http.createServer(async (req, res) => {
  if (req.url === '/large-video') {
    res.setHeader('Content-Type', 'video/mp4');

    await pipeline(
      fs.createReadStream('video.mp4'),
      res
    );
  }
}).listen(3000);

Memory stays minimal even for GB files.

**HTTP client streaming:**

// Download file without loading to memory
import { pipeline } from 'node:stream/promises';
import fs from 'node:fs';
import https from 'node:https';

https.get(url, async (response) => {
  await pipeline(
    response,
    fs.createWriteStream('downloaded.zip')
  );
  console.log('Downloaded!');
});

**Custom transform stream:**

Convert streams:

import { Transform } from 'node:stream';

const upperCase = new Transform({
  transform(chunk, encoding, callback) {
    this.push(chunk.toString().toUpperCase());
    callback();
  }
});

createReadStream('input.txt')
  .pipe(upperCase)
  .pipe(createWriteStream('output.txt'));

**Line-by-line reading:**

import { createInterface } from 'node:readline';
import fs from 'node:fs';

const rl = createInterface({
  input: fs.createReadStream('huge.log'),
  crlfDelay: Infinity,
});

for await (const line of rl) {
  console.log(line);
}

Memory-efficient line parsing.

**For await streams — modern iteration:**

import fs from 'node:fs';

const stream = fs.createReadStream('file.txt');

for await (const chunk of stream) {
  console.log('Chunk:', chunk.length);
}

Cleaner than events.

**CSV parsing with streams:**

Example using csv-parser:
import fs from 'node:fs';
import csv from 'csv-parser';

const results = [];

fs.createReadStream('big-data.csv')
  .pipe(csv())
  .on('data', (row) => {
    // Process each row
    processRow(row);
  })
  .on('end', () => {
    console.log('CSV done');
  });

Even 10GB CSV handled in constant memory.

**Database export to CSV:**

import { pipeline } from 'node:stream/promises';
import { createWriteStream } from 'node:fs';
import { Transform } from 'node:stream';

async function exportToCSV() {
  // Database cursor as readable stream
  const dbStream = db.query('SELECT * FROM users').stream();

  // Transform to CSV format
  const csvTransform = new Transform({
    objectMode: true,
    transform(row, encoding, callback) {
      const line = \`\${row.id},\${row.name},\${row.email}\\n\`;
      this.push(line);
      callback();
    }
  });

  await pipeline(
    dbStream,
    csvTransform,
    createWriteStream('users.csv')
  );
}

**Object mode:**

Default: streams work with Buffers/strings.

Object mode: work with JS objects:

const objStream = new Readable({
  objectMode: true,
  read() {
    this.push({ id: 1, name: 'A' });
    this.push({ id: 2, name: 'B' });
    this.push(null); // end
  }
});

**Real-world use cases:**

**1. Log processing:**
Grep patterns, aggregate stats.

**2. Media streaming:**
Video, audio to clients.

**3. File uploads/downloads:**
Progress tracking, resumable.

**4. Database imports/exports:**
Large datasets.

**5. Real-time data:**
WebSocket, SSE.

**6. ETL pipelines:**
Transform data between systems.

**7. Compression:**
zlib gzip/deflate.

**8. Encryption:**
File encryption on-the-fly.

**9. Proxy servers:**
Forward requests/responses.

**10. Live log tailing:**
tail -f equivalent.

**Performance comparison:**

**2GB file processing:**

**fs.readFile:**
- Memory: 2GB+
- Time: Load + process.
- Risk: OOM crash.

**Streams:**
- Memory: 64KB chunks (constant).
- Time: Same, but concurrent with I/O.
- Risk: Minimal.

**For small files (<1MB):**

readFile simpler, performance similar.
Streams overhead not worth.

**Rule of thumb:**
>10MB or unknown size → streams.
<1MB → readFile fine.
1-10MB → either.

**Common patterns:**

**1. Parse JSON stream:**
Package: stream-json
Parses large JSON arrays as streams.

**2. Parse XML:**
Package: node-xml-stream

**3. Line-by-line:**
readline module.

**4. Tar/zip:**
Streams natural fit.

**5. Progress tracking:**
Track bytes transferred.

import { pipeline } from 'node:stream/promises';
import { Transform } from 'node:stream';

let bytes = 0;
const progress = new Transform({
  transform(chunk, enc, cb) {
    bytes += chunk.length;
    console.log('Progress:', bytes, 'bytes');
    cb(null, chunk);
  }
});

await pipeline(
  createReadStream(file),
  progress,
  createWriteStream(dest)
);

**6. Rate limiting:**

const limiter = new Transform({
  transform(chunk, enc, cb) {
    setTimeout(() => cb(null, chunk), 100); // 10 chunks/sec
  }
});

**Streams vs Async iterators:**

Modern Node: for-await works with streams.

Preferences:
- Streams: Legacy code, pipeline() chains.
- Async iterators: New code, simpler syntax.

**WebStreams — browser-compatible:**

Node 16+ supports WebStreams (standard):

import { ReadableStream, WritableStream, TransformStream } from 'node:stream/web';

const readable = new ReadableStream({
  start(controller) {
    controller.enqueue('chunk');
    controller.close();
  }
});

for await (const chunk of readable) {
  console.log(chunk);
}

Future direction — standard everywhere.

**Common gotchas:**

**1. Not handling errors:**
Stream errors crash process if uncaught.

Fix: pipeline() or always attach 'error' handler.

**2. Forgetting backpressure:**
Fast writes → memory bloat.

Fix: Respect write() return value.

**3. Double-end:**
stream.end() called twice = error.

**4. Leaking streams:**
Not destroying on error.

Fix: pipeline() or explicit cleanup.

**5. Buffering accidentally:**
res.write(data) buffers if client slow.

Fix: Check return, wait for drain.

**Interview answer:**
"Streams Node ka powerful feature hai memory-efficient data processing ke liye — data ko chhote chunks me process karta hai, memory me poora load kiye bina. 4 main types: (1) Readable — source (fs.createReadStream, http.IncomingMessage, net.Socket, process.stdin), (2) Writable — sink (fs.createWriteStream, http.ServerResponse, process.stdout), (3) Duplex — both (TCP sockets), (4) Transform — read + process + write (zlib.createGzip compression, crypto.createCipheriv encryption, custom transforms). Events-based (data, end, error) ya pipe() se chain karte hain readable to writable. Modern recommended: pipeline from 'node:stream/promises' — automatic error handling, cleanup, promise-based (await works) — chained compression/encryption example: pipeline(createReadStream, createGzip, createWriteStream). Backpressure critical concept: stream.write() returns false jab buffer full ho — drain event wait karo warna memory bloat. Use streams whenever file size or payload large ho sakti hai — 2GB file fs.readFile se memory crash hota hai, streams constant memory (64KB chunks default) me handle kar lete hain. Modern alternatives: for-await loop streams ke saath natural syntax, WebStreams API (node:stream/web) browser-compatible standard — future direction. Real-world use cases: log processing, media streaming, file uploads/downloads with progress, database import/export, real-time data (WebSocket/SSE), ETL pipelines, proxy servers."`,
    example: `import { createReadStream, createWriteStream } from 'node:fs';
import { pipeline } from 'node:stream/promises';
import { createGzip } from 'node:zlib';

await pipeline(
  createReadStream('big.log'),
  createGzip(),
  createWriteStream('big.log.gz')
);`,
  },

  {
    question: "Error handling patterns",
    difficulty: 'Medium',
    answer: `Node's traditional pattern was error-first callbacks — fn(err, data). Modern Node leans on Promises, async/await and the try/catch pattern.

Three places errors leak if not handled:
Rejected promises — unhandled rejections can crash the process (strict mode) or trigger unhandledRejection events.
Event emitter errors — an 'error' event with no listener throws.
Synchronous throws in callbacks — swallowed by surrounding try/catch is impossible if they happen inside a callback not wrapped in try/catch.

Good practices:
Prefer async/await + try/catch.
Use process.on('unhandledRejection', handler) and process.on('uncaughtException', handler) for last-resort logging, then exit cleanly.
Fail fast on startup errors (bad env vars) rather than running in a broken state.
Use structured logging (pino, winston) so errors land in a central tool.`,
    hinglish: `Node.js me error handling critical hai — production app me unhandled errors process crash kar sakti hain. Interview me specifically "errors kaise handle karte ho Node me" aata hai.

**Node me errors ke 3 primary sources:**

**1. Synchronous errors — throw:**
try {
  throw new Error('Boom');
} catch (err) {
  console.error(err);
}

Standard JavaScript.

**2. Async errors — callback or Promise:**

**Callback-style (traditional):**
fs.readFile('file.txt', (err, data) => {
  if (err) return handleError(err);
  processData(data);
});

**Promise-style (modern):**
fs.readFile('file.txt')
  .then(data => processData(data))
  .catch(err => handleError(err));

**3. EventEmitter errors:**
const emitter = new EventEmitter();
emitter.emit('error', new Error('Something broke'));

Needs listener or process crashes.

**Historical pattern — Error-first callbacks:**

Node's original pattern:

function myOperation(data, callback) {
  // ...
  if (error) {
    callback(error); // first arg = error
    return;
  }
  callback(null, result); // null error, then data
}

Usage:
myOperation(data, (err, result) => {
  if (err) {
    console.error(err);
    return;
  }
  // use result
});

Why first:
- Always check err first.
- Natural destructuring: (err, data) =>.
- Pattern consistency across Node core.

**Modern pattern — async/await + try/catch:**

async function main() {
  try {
    const data = await fs.readFile('file.txt');
    const parsed = JSON.parse(data);
    return parsed;
  } catch (err) {
    console.error('Failed:', err);
    throw err; // re-throw if needed
  }
}

Benefits:
- Sync-looking code.
- try/catch handles both sync and async.
- Clear flow.

**Three places errors leak if unhandled:**

**1. Unhandled Promise rejections:**

// This can crash in strict mode
Promise.reject(new Error('oops'));

**Node default behavior:**
- Node 15+: unhandled rejection crashes process (--unhandled-rejections=throw default).
- Pre-15: warning only.

Monitor:
process.on('unhandledRejection', (reason, promise) => {
  console.error('Unhandled Rejection:', reason);
  // Log, cleanup, exit
  process.exit(1);
});

**2. EventEmitter 'error' events without listener:**

const emitter = new EventEmitter();
emitter.emit('error', new Error('Critical')); // throws!

Always listen:
emitter.on('error', (err) => {
  console.error('Emitter error:', err);
});

**3. Uncaught exceptions:**

Synchronous errors outside try/catch, or thrown in callbacks:

setTimeout(() => {
  throw new Error('Thrown in callback');
}, 100);
// try/catch around setTimeout can't catch this!

Monitor:
process.on('uncaughtException', (err) => {
  console.error('Uncaught Exception:', err);
  process.exit(1);
});

**Why exit on uncaught/unhandled:**

Process state is undefined after uncaught error.
Memory could be inconsistent.
Continuing is dangerous.

**Best practice: Log and exit:**
Let process manager (PM2, Kubernetes) restart.

**Complete error handler setup:**

// Last-resort error handlers
process.on('unhandledRejection', (reason, promise) => {
  logger.error('Unhandled Rejection at:', promise, 'reason:', reason);
  // Exit gracefully
  server.close(() => {
    process.exit(1);
  });
});

process.on('uncaughtException', (err) => {
  logger.error('Uncaught Exception:', err);
  // Attempt graceful shutdown
  server.close(() => {
    process.exit(1);
  });
  // Force exit after timeout
  setTimeout(() => process.exit(1), 10000).unref();
});

**Graceful shutdown:**

process.on('SIGTERM', () => {
  logger.info('SIGTERM received, shutting down');
  server.close(() => {
    db.end();
    logger.info('Clean shutdown complete');
    process.exit(0);
  });
});

process.on('SIGINT', () => {
  logger.info('SIGINT received (Ctrl+C), shutting down');
  server.close(() => process.exit(0));
});

Good for Docker/K8s container termination.

**Error types in Node:**

**1. Operational errors:**
Expected runtime problems:
- File not found.
- Database connection lost.
- Invalid user input.
- Network timeout.

Handle gracefully — retry, inform user.

**2. Programmer errors:**
Bugs:
- Reading property of undefined.
- Passing wrong type.
- Logic errors.

Can't recover — crash and investigate.

**Distinguish:**
try {
  // code
} catch (err) {
  if (err instanceof OperationalError) {
    // retry, log, respond
  } else {
    // bug — rethrow, crash
    throw err;
  }
}

**Custom error classes:**

class AppError extends Error {
  constructor(message, statusCode = 500, code) {
    super(message);
    this.name = this.constructor.name;
    this.statusCode = statusCode;
    this.code = code;
    Error.captureStackTrace(this, this.constructor);
  }
}

class ValidationError extends AppError {
  constructor(message) {
    super(message, 400, 'VALIDATION_ERROR');
  }
}

class NotFoundError extends AppError {
  constructor(resource) {
    super(\`\${resource} not found\`, 404, 'NOT_FOUND');
  }
}

**Usage:**

async function getUser(id) {
  const user = await db.findUser(id);
  if (!user) {
    throw new NotFoundError('User');
  }
  return user;
}

// Middleware
app.use((err, req, res, next) => {
  if (err instanceof AppError) {
    return res.status(err.statusCode).json({
      error: err.message,
      code: err.code,
    });
  }
  // Unknown error
  logger.error(err);
  res.status(500).json({ error: 'Internal server error' });
});

**Express error handling:**

**Async route errors:**

// BAD — unhandled
app.get('/users', async (req, res) => {
  const users = await db.getUsers(); // throws → unhandled
  res.json(users);
});

// GOOD — wrap in try/catch
app.get('/users', async (req, res, next) => {
  try {
    const users = await db.getUsers();
    res.json(users);
  } catch (err) {
    next(err);
  }
});

// BEST — async handler wrapper
const asyncHandler = (fn) => (req, res, next) =>
  Promise.resolve(fn(req, res, next)).catch(next);

app.get('/users', asyncHandler(async (req, res) => {
  const users = await db.getUsers();
  res.json(users);
}));

**Or use Express 5 (async-aware):**
Automatically catches async errors.

**Error middleware (Express 4):**

app.use((err, req, res, next) => {
  logger.error(err);

  if (err.statusCode) {
    return res.status(err.statusCode).json({
      error: err.message,
      code: err.code,
    });
  }

  res.status(500).json({ error: 'Internal server error' });
});

**Retry logic:**

async function retryable(fn, maxRetries = 3) {
  for (let i = 0; i < maxRetries; i++) {
    try {
      return await fn();
    } catch (err) {
      if (i === maxRetries - 1) throw err;
      await sleep(Math.pow(2, i) * 1000); // exponential backoff
    }
  }
}

// Usage
const data = await retryable(() => fetch(url));

**Circuit breaker:**

Package: opossum

const breaker = new CircuitBreaker(myFunction, {
  timeout: 3000,
  errorThresholdPercentage: 50,
  resetTimeout: 30000,
});

const result = await breaker.fire(args);

Prevents cascading failures.

**Timeout handling:**

import { setTimeout } from 'node:timers/promises';

async function withTimeout(promise, ms) {
  const timeout = setTimeout(ms, 'timeout');
  const result = await Promise.race([promise, timeout]);
  if (result === 'timeout') {
    throw new Error('Operation timed out');
  }
  return result;
}

**Logging best practices:**

Use structured logging:
import pino from 'pino';

const logger = pino({
  level: process.env.LOG_LEVEL || 'info',
  formatters: {
    level: (label) => ({ level: label }),
  },
});

logger.error({ err, userId: 123 }, 'User fetch failed');
logger.warn({ slowQuery: 500 }, 'Slow query detected');
logger.info({ request }, 'Request received');

Benefits:
- JSON output for log aggregators.
- Context-rich.
- Fast.

**Error monitoring:**

Production tools:
- Sentry — error tracking + alerts.
- Rollbar — similar.
- Datadog APM — integrated monitoring.
- New Relic — full observability.

Setup:
import * as Sentry from '@sentry/node';

Sentry.init({
  dsn: process.env.SENTRY_DSN,
  environment: process.env.NODE_ENV,
});

// Automatic capture
app.use(Sentry.Handlers.errorHandler());

// Manual
try {
  // ...
} catch (err) {
  Sentry.captureException(err, {
    user: { id: userId },
    extra: { requestId },
  });
  throw err;
}

**Common patterns:**

**1. Promise.allSettled vs Promise.all:**

// If one fails, all fail
const results = await Promise.all([p1, p2, p3]);

// Independent, each has status
const results = await Promise.allSettled([p1, p2, p3]);
results.forEach(r => {
  if (r.status === 'fulfilled') handleSuccess(r.value);
  else handleError(r.reason);
});

**2. Fail fast at startup:**

async function startup() {
  try {
    const env = validateEnv();          // check env vars
    const db = await connectDB(env);    // test DB connection
    const server = await startServer(); // bind port
    logger.info('Started');
  } catch (err) {
    logger.fatal(err);
    process.exit(1);
  }
}

**3. Specific error classes:**

if (err.code === 'ECONNREFUSED') {
  // Connection error
} else if (err.code === 'ENOENT') {
  // File not found
} else if (err instanceof ValidationError) {
  // Validation
}

**4. Wrap-and-rethrow:**

Add context:
try {
  await db.query(sql);
} catch (err) {
  throw new Error(\`DB query failed for user \${userId}: \${err.message}\`, { cause: err });
}

Node 16+ supports Error cause.

**5. Error boundaries in handlers:**

async function requestHandler(req, res) {
  try {
    const result = await processRequest(req);
    res.json(result);
  } catch (err) {
    logger.error({ err, path: req.path }, 'Request failed');
    const status = err.statusCode || 500;
    res.status(status).json({
      error: err.message || 'Internal server error'
    });
  }
}

**Validation errors:**

Use zod/joi for input validation:
import { z } from 'zod';

const schema = z.object({
  email: z.string().email(),
  age: z.number().int().min(0).max(120),
});

try {
  const data = schema.parse(req.body);
  // data is typed and valid
} catch (err) {
  if (err instanceof z.ZodError) {
    return res.status(400).json({
      error: 'Validation failed',
      details: err.errors,
    });
  }
  throw err;
}

**Common mistakes:**

**1. Swallowing errors:**
try { /* ... */ } catch (err) { /* nothing */ }

Fix: At least log.

**2. Returning errors instead of throwing:**
Use throw consistently.

**3. Not awaiting:**
async function() {
  doAsync(); // no await — rejection unhandled!
}

Fix: await or .catch().

**4. Mixing callbacks + promises:**
Confusing error flow.

Stick with one.

**5. Not distinguishing operational vs programmer errors:**
Both treated same = can't recover gracefully.

**6. Logging sensitive data:**
Passwords, tokens in logs = security breach.

Use redaction: pino.redact.

**7. Insufficient context:**
"Error: failed" — unhelpful.

Add request ID, user ID, operation name.

**Interview answer:**
"Node me errors ke 3 primary sources hain: synchronous throws (try/catch), async operations (callbacks ya promises), aur EventEmitter error events. Traditional Node pattern error-first callbacks tha — fn(err, data) — modern Node Promises aur async/await + try/catch pe shift ho gaya hai. 3 places jaha errors leak hote hain: (1) Unhandled Promise rejections — Node 15+ me process crash karte hain default se, process.on('unhandledRejection') handler laga ke last-resort log + exit karo; (2) EventEmitter 'error' events without listener — process crash karte hain, hamesha emitter.on('error') listener attach karo; (3) Synchronous throws inside callbacks — surrounding try/catch catch nahi kar sakta (async context different), process.on('uncaughtException') se handle karo. Best practices: async/await + try/catch primary pattern, custom error classes extend karo Error (AppError base, ValidationError 400, NotFoundError 404 etc.) with statusCode aur code properties, Express me error middleware (err, req, res, next) likho jo type pe based response de, retry logic exponential backoff ke saath (database/network failures), circuit breaker pattern (opossum) cascading failures prevent karne ke liye, timeout handling Promise.race se, operational errors (expected — retry/respond) vs programmer errors (bugs — crash and investigate) distinguish karo, structured logging (pino/winston) use karo context-rich JSON logs ke liye, startup pe fail-fast — env validation (zod), DB connection, port bind check and exit on failure, production me Sentry/Datadog APM monitoring + alerts setup karo. Common gotchas: errors swallow mat karo, sensitive data (passwords, tokens) log na ho (pino.redact use karo), async functions await ya .catch() karo always."`,
    example: `process.on('unhandledRejection', (reason) => { console.error('UR', reason); process.exit(1); });
process.on('uncaughtException', (err) => { console.error('UC', err); process.exit(1); });

async function main() {
  try { await startServer(); } catch (e) { console.error(e); process.exit(1); }
}
main();`,
  },

  {
    question: "Modules: core modules, npm packages, path",
    difficulty: 'Medium',
    answer: `Node has three sources of modules:

Core modules — built-in like fs, path, http, crypto, stream. Prefix with 'node:' (import fs from 'node:fs') to be explicit; this is the modern style.

npm packages — installed under node_modules via npm install. Resolution walks up directories until a match is found.

Local modules — your own files, imported by relative or absolute paths.

For path handling, always use the path module to join and resolve paths — never string-concatenate. Use path.join for OS-safe separators and path.resolve for absolute paths. import.meta.url gives you the current module URL in ESM; fileURLToPath converts it to a file system path.`,
    hinglish: `Node.js me modules teen sources se aate hain. Interview me specifically "Node me modules kaise organize karte ho" aata hai.

**Three module sources:**

**1. Core modules (built-in):**

Node ke saath shipped:
- fs — file system.
- path — path manipulation.
- http/https — servers + clients.
- crypto — cryptography.
- stream — streaming data.
- os — operating system info.
- url — URL parsing.
- querystring — query string handling.
- events — EventEmitter.
- buffer — binary data.
- process — current process.
- util — utility functions.
- child_process — spawn processes.
- worker_threads — parallel JS.
- cluster — multi-process.
- net — TCP networking.
- dns — DNS queries.
- zlib — compression.
- readline — line-by-line input.
- timers — setTimeout/setInterval.
- perf_hooks — performance monitoring.

**Modern style — node: prefix:**

import fs from 'node:fs';
// Or
const fs = require('node:fs');

Benefits:
- Clear signal it's a core module.
- Prevents conflicts with npm packages (if someone publishes "fs" as npm package).
- Faster resolution (no filesystem lookup).

Node 16+ supports prefix. Earlier works without.

**Deep imports:**

import { readFile } from 'node:fs/promises';
import { pipeline } from 'node:stream/promises';

Submodule access.

**2. npm packages:**

Third-party libraries installed via npm:

npm install axios
npm install -D @types/node  // dev dependency

Import:
import axios from 'axios';
import { z } from 'zod';

**Resolution algorithm:**

When you write \`require('axios')\` or \`import 'axios'\`:

1. Check if core module (node:axios? no).
2. Look in ./node_modules/axios/
3. If not found, look in ../node_modules/axios/
4. Continue up directory tree.
5. If reaches root, error.

**node_modules structure:**

my-project/
├── node_modules/
│   ├── axios/
│   │   ├── package.json
│   │   ├── lib/
│   │   └── index.js
│   ├── lodash/
│   └── zod/
├── src/
│   └── app.js
└── package.json

**package.json entry points:**

{
  "name": "axios",
  "main": "./dist/node/axios.cjs",       // CJS entry
  "module": "./dist/esm/axios.js",       // ESM entry
  "types": "./dist/types/index.d.ts",     // TypeScript types
  "exports": {
    ".": {
      "import": "./dist/esm/axios.js",
      "require": "./dist/node/axios.cjs"
    }
  }
}

Node chooses based on CJS/ESM context.

**Nested modules:**

If axios needs lodash, lodash goes in axios's node_modules (sometimes) or shared top-level.

npm 5+ flattens where possible.

**Dependency types:**

{
  "dependencies": {},       // Needed in production
  "devDependencies": {},    // Development only
  "peerDependencies": {},   // Expected to be provided by parent
  "optionalDependencies": {} // Can fail install
}

**Install commands:**

npm install axios              // adds to dependencies
npm install -D jest            // adds to devDependencies
npm install -g typescript      // global (not recommended)

**Package managers:**

- npm — bundled with Node.
- yarn — faster, Facebook made.
- pnpm — space-efficient, hard links.
- bun — fastest, part of Bun runtime.

All compatible with npm registry.

**3. Local modules:**

Your own files:

// Relative paths
import { utils } from './utils.js';
import { User } from './models/user.js';
import { config } from '../config.js';

// Absolute paths (less common)
import { helper } from '/src/helpers/index.js';

**File extensions in ESM:**

Mandatory:
import { x } from './module.js';  // .js needed!
import { y } from './dir/index.js'; // explicit index.js

CJS doesn't require:
const x = require('./module');  // works

**Index files:**

Convention: directory with index.js treated as module:

// If utils/ has utils/index.js
import { tool } from './utils';  // CJS — works
import { tool } from './utils/index.js';  // ESM — needed

**Path handling — critical:**

**Never string-concatenate paths:**

// BAD — platform issues
const file = __dirname + '/config/' + name + '.json';
// Unix: /app/config/myfile.json
// Windows: C:\app/config/myfile.json (mixed separators = problems)

**Always use path module:**

import path from 'node:path';

const file = path.join(__dirname, 'config', \`\${name}.json\`);
// Unix: /app/config/myfile.json
// Windows: C:\app\config\myfile.json

**path module methods:**

**1. path.join():**
Joins segments with OS-appropriate separator.

path.join('a', 'b', 'c'); // a/b/c
path.join('/foo', 'bar'); // /foo/bar
path.join('/foo', '../bar'); // /bar

**2. path.resolve():**
Resolves to absolute path.

path.resolve('a', 'b'); // /current/working/dir/a/b
path.resolve('/foo', 'bar'); // /foo/bar
path.resolve('/foo', '/bar'); // /bar (resets to absolute)

**3. path.dirname():**
Directory of path.

path.dirname('/foo/bar/baz.js'); // /foo/bar

**4. path.basename():**
Filename from path.

path.basename('/foo/bar/baz.js'); // baz.js
path.basename('/foo/bar/baz.js', '.js'); // baz

**5. path.extname():**
Extension of file.

path.extname('/foo/bar/baz.js'); // .js

**6. path.parse():**
Breaks path into parts.

path.parse('/foo/bar/baz.js');
// {
//   root: '/',
//   dir: '/foo/bar',
//   base: 'baz.js',
//   name: 'baz',
//   ext: '.js'
// }

**7. path.normalize():**
Clean up path.

path.normalize('/foo//bar/../baz'); // /foo/baz

**8. path.isAbsolute():**
Check if absolute.

path.isAbsolute('/foo'); // true
path.isAbsolute('./foo'); // false

**9. path.relative():**
Relative path from A to B.

path.relative('/data/orandea/test/aaa', '/data/orandea/impl/bbb');
// ../../impl/bbb

**10. path.sep:**
OS separator.

path.sep; // '/' Unix, '\\' Windows

**11. path.delimiter:**
PATH delimiter.

path.delimiter; // ':' Unix, ';' Windows

**ESM — __dirname workaround:**

ESM doesn't have __dirname/__filename.

Fix:
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Now use
const configPath = path.join(__dirname, 'config.json');

**Alternative — import.meta.url:**

import { readFile } from 'node:fs/promises';

const configUrl = new URL('./config.json', import.meta.url);
const data = await readFile(configUrl, 'utf8');

Uses URL directly.

**Module resolution order:**

1. Core modules (node:prefix or just name).
2. File with exact name (./util.js if .js).
3. File with extensions (./util, ./util.js, ./util.json).
4. Directory with package.json "main".
5. Directory with index.js.

**Conditional exports — package.json:**

Modern packages:

{
  "exports": {
    ".": {
      "types": "./dist/index.d.ts",
      "browser": "./dist/browser.js",
      "node": {
        "import": "./dist/node-esm.js",
        "require": "./dist/node-cjs.cjs"
      },
      "default": "./dist/default.js"
    },
    "./utils": "./dist/utils.js",
    "./package.json": "./package.json"
  }
}

Different entry points for different environments/formats.

**Subpath imports (internal):**

package.json:
{
  "imports": {
    "#utils": "./src/utils.js"
  }
}

Usage:
import { helper } from '#utils';

Internal shortcuts.

**Monorepo imports:**

Workspaces (yarn, npm, pnpm):

package.json:
{
  "workspaces": [
    "packages/*"
  ]
}

packages/a/package.json:
{ "name": "@myorg/a" }

packages/b can import:
import { x } from '@myorg/a';

Links via symlinks in node_modules.

**TypeScript module resolution:**

tsconfig.json:
{
  "compilerOptions": {
    "module": "nodenext",
    "moduleResolution": "nodenext",
    "baseUrl": ".",
    "paths": {
      "@/*": ["src/*"]
    }
  }
}

Enables:
import { x } from '@/utils';  // resolves to src/utils.ts

**Peer dependencies:**

Package wants host to provide:

{
  "peerDependencies": {
    "react": ">=18.0.0"
  }
}

User installs react separately. Prevents multiple react copies.

**Package versioning (semver):**

Format: MAJOR.MINOR.PATCH

- 1.2.3 — exact version.
- ^1.2.3 — compatible (1.x.x, allows minor + patch updates).
- ~1.2.3 — patch (1.2.x only).
- * — any.
- >=1.2.3 — min version.

Default ^ in npm install.

**Lockfiles:**

package-lock.json (npm), yarn.lock, pnpm-lock.yaml:
- Exact versions installed.
- Dependencies of dependencies.
- Consistent installs across machines.

Commit to git!

**Common mistakes:**

**1. String-concatenating paths:**
__dirname + '/' + file — platform issues.

Fix: path.join(__dirname, file).

**2. Forgetting .js in ESM:**
import { x } from './x'; // ESM error.

Fix: import { x } from './x.js';

**3. Not using node: prefix:**
Fine but modern style.

**4. Circular imports:**
A imports B which imports A — breaks.

Fix: Restructure, extract shared to third module.

**5. require() in ESM:**
Can't use require in .mjs or type:module files.

Fix: Dynamic import() or createRequire.

**6. Installing to wrong dependency type:**
devDependency in production = missing at runtime.

Fix: npm install (production) vs -D (dev).

**7. Global installs:**
npm install -g package — version management issues.

Fix: Use npx or local installs.

**Node core modules complete list (common):**

- assert — assertions.
- buffer — binary data.
- child_process — spawn processes.
- cluster — multi-process.
- crypto — cryptography.
- dgram — UDP sockets.
- dns — DNS resolution.
- events — EventEmitter.
- fs — file system.
- http — HTTP server/client.
- https — HTTPS.
- http2 — HTTP/2.
- net — TCP.
- os — OS info.
- path — paths.
- perf_hooks — performance.
- process — current process.
- querystring — query strings.
- readline — line input.
- stream — streaming.
- string_decoder — strings from buffers.
- timers — setTimeout etc.
- tls — TLS/SSL.
- url — URL parsing.
- util — utilities.
- v8 — V8 engine info.
- vm — virtual machine.
- worker_threads — worker threads.
- zlib — compression.

**Interview answer:**
"Node me 3 module sources hain: (1) Core modules — Node ke saath built-in (fs, path, http, crypto, stream, events, util, child_process, worker_threads etc.), modern style me 'node:' prefix use karte hain (import fs from 'node:fs') clarity aur faster resolution ke liye, submodule access 'node:fs/promises' se; (2) npm packages — npm install se node_modules me install hoti hain, resolution algorithm walk-up directories (./node_modules/pkg se start, parent folders check karte jata hai root tak); dependencies vs devDependencies vs peerDependencies distinguish karo — peerDeps host provide karta hai (react example); (3) Local modules — relative/absolute paths se import, ESM me file extensions mandatory (./x.js not ./x). Paths hamesha path module se handle karo — platform-safe separators: path.join (segments combine), path.resolve (absolute path), path.dirname/basename/extname/parse (parts extract), path.normalize (clean), path.relative (A→B relative). Never string-concatenate paths — Windows me / vs \\ issues. ESM me __dirname/__filename nahi hote — fileURLToPath(import.meta.url) + path.dirname se nikalo, ya URL constructor use karo (new URL('./config.json', import.meta.url)). Modern package.json 'exports' field conditional exports deti hai — same package different entry points for browser/node/import/require, versioning semver me (^1.2.3 compatible, ~1.2.3 patch only). Lockfiles (package-lock.json, yarn.lock, pnpm-lock.yaml) commit karo git me — consistent installs cross-machines. Common gotchas: string path concatenation, ESM extensions missing, circular imports (restructure), require in ESM files (use dynamic import() ya createRequire)."`,
    example: `import { fileURLToPath } from 'node:url';
import path from 'node:path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const configPath = path.join(__dirname, 'config.json');`,
  },

  {
    question: "fs module (sync, async, promises)",
    difficulty: 'Medium',
    answer: `The fs module has three flavours:

Synchronous — readFileSync, writeFileSync. Blocks the event loop. Fine for startup scripts and CLI tools, dangerous in servers.

Callback-style — readFile(path, cb). The traditional async form.

Promises — fs/promises module exports async methods that return Promises. This is the modern default — pairs with async/await.

Common tasks:
Read a file → await fs.readFile(path, 'utf8').
Write a file → await fs.writeFile(path, data).
Stat / exists → await fs.stat / access.
Streams for big files → createReadStream / createWriteStream.
Recursive mkdir → await fs.mkdir(dir, { recursive: true }).
Watch for changes → fs.watch (events) or chokidar library (robust).`,
    hinglish: `File system (fs) module Node ka most-used core module hai. Interview me specifically "file read/write kaise karte ho Node me" aata hai.

**fs ke 3 API variants:**

**1. Synchronous — blocks event loop:**

import fs from 'node:fs';

const data = fs.readFileSync('file.txt', 'utf8');
console.log(data);

**Pros:**
- Simple, linear code.
- No callbacks or promises.

**Cons:**
- Blocks event loop — server unresponsive during operation.
- Server me DANGEROUS — single blocking read halts all requests.

**When OK:**
- CLI scripts (one-time).
- Startup configuration loading.
- Build tools.

**When NOT OK:**
- HTTP servers.
- Any production request handler.

**2. Callback-style (traditional):**

import fs from 'node:fs';

fs.readFile('file.txt', 'utf8', (err, data) => {
  if (err) return console.error(err);
  console.log(data);
});

**Pros:**
- Non-blocking.
- Classic Node pattern.

**Cons:**
- Nested callbacks (callback hell).
- Error handling verbose.
- Hard to compose.

**3. Promises (modern default):**

import fs from 'node:fs/promises';

const data = await fs.readFile('file.txt', 'utf8');
console.log(data);

**Pros:**
- Non-blocking.
- async/await friendly.
- Clean error handling.
- Composable.

**Cons:**
- Requires async context.

**Recommendation:** Use fs/promises for all server/library code.

**Common operations:**

**Reading files:**

**1. Read entire file:**

import fs from 'node:fs/promises';

// Text
const text = await fs.readFile('config.txt', 'utf8');

// Binary
const buffer = await fs.readFile('image.jpg');

// JSON
const json = JSON.parse(await fs.readFile('data.json', 'utf8'));

**Encoding options:**
- 'utf8' — standard text.
- 'ascii'
- 'base64'
- 'hex'
- No encoding — returns Buffer.

**2. Read large file (streams):**

import { createReadStream } from 'node:fs';

const stream = createReadStream('huge.log', 'utf8');

for await (const chunk of stream) {
  processChunk(chunk);
}

Memory efficient for large files.

**3. Line-by-line reading:**

import { createInterface } from 'node:readline';
import { createReadStream } from 'node:fs';

const rl = createInterface({
  input: createReadStream('data.csv'),
  crlfDelay: Infinity,
});

for await (const line of rl) {
  console.log(line);
}

**Writing files:**

**1. Write entire file:**

import fs from 'node:fs/promises';

// Text
await fs.writeFile('output.txt', 'Hello World', 'utf8');

// JSON
await fs.writeFile('data.json', JSON.stringify(obj, null, 2));

// Binary
await fs.writeFile('image.jpg', buffer);

**Options:**
await fs.writeFile('file.txt', data, {
  encoding: 'utf8',
  mode: 0o666,  // permissions
  flag: 'w',    // 'w' write, 'a' append, 'wx' exclusive
});

**2. Append to file:**

await fs.appendFile('log.txt', 'New line\\n');

**3. Streaming write:**

import { createWriteStream } from 'node:fs';

const stream = createWriteStream('output.txt');
stream.write('Line 1\\n');
stream.write('Line 2\\n');
stream.end();

For large or continuous writes.

**File operations:**

**1. Check if file exists:**

**Prefer stat/access over exists:**

**Access (modern):**
try {
  await fs.access('file.txt');
  console.log('Exists');
} catch {
  console.log('Does not exist');
}

**Stat (more info):**
try {
  const stats = await fs.stat('file.txt');
  console.log('Size:', stats.size);
  console.log('Is file:', stats.isFile());
  console.log('Modified:', stats.mtime);
} catch (err) {
  if (err.code === 'ENOENT') {
    console.log('Not found');
  }
}

**fs.existsSync (sync):**
if (fs.existsSync('file.txt')) {
  // ...
}

**2. Get file info:**

const stats = await fs.stat('file.txt');

Properties:
- size (bytes)
- atime (access time)
- mtime (modified time)
- ctime (changed time)
- birthtime (created time)
- mode (permissions)

Methods:
- isFile()
- isDirectory()
- isSymbolicLink()

**3. Delete file:**

await fs.unlink('file.txt');

**4. Rename/move file:**

await fs.rename('old.txt', 'new.txt');
// Or across directories
await fs.rename('./old.txt', './archive/new.txt');

**5. Copy file:**

await fs.copyFile('source.txt', 'dest.txt');

// With options
await fs.copyFile('source.txt', 'dest.txt', fs.constants.COPYFILE_EXCL);
// COPYFILE_EXCL — fail if dest exists

**6. Change permissions:**

await fs.chmod('file.txt', 0o755);

**7. Create symlink:**

await fs.symlink('target.txt', 'link.txt');

**Directory operations:**

**1. Create directory:**

// Single
await fs.mkdir('new-dir');

// Recursive (like mkdir -p)
await fs.mkdir('path/to/nested/dir', { recursive: true });

**2. Read directory contents:**

const files = await fs.readdir('./src');
// ['index.js', 'utils.js', 'models']

// With file types
const entries = await fs.readdir('./src', { withFileTypes: true });
entries.forEach(entry => {
  if (entry.isFile()) console.log('File:', entry.name);
  if (entry.isDirectory()) console.log('Dir:', entry.name);
});

**3. Recursive directory read (Node 20+):**

const files = await fs.readdir('./src', { recursive: true });

**4. Delete directory:**

// Empty directory
await fs.rmdir('empty-dir');

// With contents (recursive)
await fs.rm('full-dir', { recursive: true, force: true });

**5. Check if directory:**

const stats = await fs.stat('path');
if (stats.isDirectory()) {
  // ...
}

**Streams for large files:**

**Read + write + transform example — gzip compression:**

import { createReadStream, createWriteStream } from 'node:fs';
import { createGzip } from 'node:zlib';
import { pipeline } from 'node:stream/promises';

await pipeline(
  createReadStream('data.log'),
  createGzip(),
  createWriteStream('data.log.gz')
);

Memory efficient regardless of file size.

**File watching:**

**fs.watch (basic):**

import { watch } from 'node:fs';

const watcher = watch('./src', { recursive: true });

for await (const event of watcher) {
  console.log(event.eventType, event.filename);
}

**Issues:**
- Platform differences (macOS/Linux/Windows).
- Rapid events for single change.
- Doesn't always work on network drives.

**chokidar (robust):**

npm install chokidar

import chokidar from 'chokidar';

const watcher = chokidar.watch('./src', {
  ignored: /node_modules/,
  persistent: true,
});

watcher
  .on('add', path => console.log(\`Added: \${path}\`))
  .on('change', path => console.log(\`Changed: \${path}\`))
  .on('unlink', path => console.log(\`Removed: \${path}\`));

More reliable, used by Vite, Webpack, Chokidar.

**File descriptors (advanced):**

import fs from 'node:fs/promises';

const handle = await fs.open('file.txt', 'r');

// Read specific bytes
const buffer = Buffer.alloc(100);
await handle.read(buffer, 0, 100, 0);

await handle.close();

For random access reads.

**Common tasks:**

**1. Read JSON file safely:**

async function readJson(path) {
  try {
    const text = await fs.readFile(path, 'utf8');
    return JSON.parse(text);
  } catch (err) {
    if (err.code === 'ENOENT') {
      return null; // file doesn't exist
    }
    throw err;
  }
}

**2. Write JSON with pretty formatting:**

async function writeJson(path, data) {
  const text = JSON.stringify(data, null, 2);
  await fs.writeFile(path, text + '\\n', 'utf8');
}

**3. Atomic file write:**

Prevent corruption during write:

async function atomicWrite(path, data) {
  const tempPath = path + '.tmp.' + Date.now();
  await fs.writeFile(tempPath, data);
  await fs.rename(tempPath, path);  // atomic
}

**4. Append log line:**

async function logLine(line) {
  const timestamp = new Date().toISOString();
  await fs.appendFile(
    'app.log',
    \`\${timestamp} \${line}\\n\`
  );
}

**5. Recursive file search:**

async function findFiles(dir, extension) {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  const files = [];

  for (const entry of entries) {
    const path = \`\${dir}/\${entry.name}\`;
    if (entry.isDirectory()) {
      files.push(...await findFiles(path, extension));
    } else if (entry.name.endsWith(extension)) {
      files.push(path);
    }
  }

  return files;
}

**6. Copy directory recursively:**

async function copyDir(src, dest) {
  await fs.mkdir(dest, { recursive: true });
  const entries = await fs.readdir(src, { withFileTypes: true });

  for (const entry of entries) {
    const srcPath = \`\${src}/\${entry.name}\`;
    const destPath = \`\${dest}/\${entry.name}\`;

    if (entry.isDirectory()) {
      await copyDir(srcPath, destPath);
    } else {
      await fs.copyFile(srcPath, destPath);
    }
  }
}

// Or Node 16+:
await fs.cp(src, dest, { recursive: true });

**7. Watch and reload:**

import { watch } from 'node:fs/promises';

async function watchConfig() {
  const watcher = watch('./config.json');

  for await (const event of watcher) {
    if (event.eventType === 'change') {
      console.log('Config changed, reloading...');
      const newConfig = JSON.parse(await fs.readFile('./config.json', 'utf8'));
      applyConfig(newConfig);
    }
  }
}

**Error codes to know:**

- ENOENT — No such file.
- EACCES — Permission denied.
- EEXIST — File exists.
- EISDIR — Is a directory.
- ENOTDIR — Not a directory.
- EMFILE — Too many open files.
- ENOSPC — No space.

Handle specific codes:
try {
  await fs.readFile('file.txt');
} catch (err) {
  if (err.code === 'ENOENT') {
    // Create default
  } else {
    throw err;
  }
}

**Performance tips:**

**1. Use streams for large files:**
Don't readFile a 1GB file.

**2. Parallel operations:**

// Sequential — slow
for (const file of files) {
  await processFile(file);
}

// Parallel — fast
await Promise.all(files.map(processFile));

**3. Caching:**
Don't re-read same config repeatedly.

**4. Appropriate buffering:**
highWaterMark option for streams.

**5. File descriptor limits:**
OS limit on open files.

process.setMaxListeners(100);

Monitor with lsof.

**Common gotchas:**

**1. Not handling ENOENT:**
File not found crashes app.

Fix: try/catch with code check.

**2. Path with spaces:**
Shell issues — use fs API not spawn('cat').

**3. Relative paths based on CWD:**
cwd changes = breaks paths.

Fix: Use __dirname-based absolute paths.

**4. Forgetting encoding:**
await fs.readFile('text.txt')
// Returns Buffer, not string!

Fix: Pass 'utf8'.

**5. Sync operations in server:**
readFileSync in request handler blocks all requests.

Fix: async always.

**6. Not closing streams:**
Leak file descriptors.

Fix: pipeline() ya explicit end/destroy.

**7. Race conditions:**
Multiple writers to same file.

Fix: Atomic writes (temp + rename) or file locks.

**8. Large JSON parsing:**
JSON.parse of GB file blocks.

Fix: Stream-json package for large JSON arrays.

**Interview answer:**
"fs module ke 3 flavors hain: (1) Synchronous (readFileSync, writeFileSync) — event loop block karta hai, server me risky (saari requests wait karti hain), startup scripts aur CLI tools me OK; (2) Callback-style (readFile(path, cb)) — traditional async, non-blocking but callback hell aur verbose error handling; (3) Promises (fs/promises module) — modern default, async/await ke saath natural, cleanest syntax, server/library code me yeh use karo. Common operations: read (fs.readFile(path, 'utf8') text, no encoding returns Buffer), write (fs.writeFile), append (fs.appendFile), stat/access (file info aur existence check — stat se size/mtime/isFile/isDirectory), delete (fs.unlink files, fs.rm recursive directories), rename/move (fs.rename), copy (fs.copyFile ya Node 16+ fs.cp recursive), directories (fs.mkdir with recursive: true, fs.readdir with withFileTypes: true, Node 20+ me recursive: true option). Large files ke liye streams: createReadStream + createWriteStream + pipeline (node:stream/promises) — compression/encryption/transform chain kar sakte hain, constant memory me 2GB+ files handle karte hain. File watching: fs.watch basic but platform differences aur rapid events, chokidar library robust production me (Vite/Webpack use karte hain). Important error codes: ENOENT (not found), EACCES (permission), EEXIST (exists), EMFILE (too many open) — try/catch me err.code check karo. Performance tips: streams for large files, Promise.all for parallel operations, appropriate encoding (utf8 for text), atomic writes (temp file + rename) for safety. Common gotchas: forgetting encoding (returns Buffer not string), sync operations in request handlers (blocks event loop), race conditions on same file (atomic pattern), large JSON parsing (use stream-json)."`,
    example: `import fs from 'node:fs/promises';

const text = await fs.readFile('./data.json', 'utf8');
const parsed = JSON.parse(text);
await fs.writeFile('./out.json', JSON.stringify(parsed, null, 2));`,
  },

  {
    question: "HTTP module and creating a server",
    difficulty: 'Medium',
    answer: `Node ships a low-level http module you can use directly to build a server. In practice, most teams reach for Express (or Fastify, Koa) for routing and middleware, but it's useful to know the primitives.

A server is an object that listens on a port and gets (req, res) for each request. req is an IncomingMessage (readable stream); res is a ServerResponse (writable stream). You set status code, headers, and write the body.

For modern APIs, Fastify is popular for performance; Express for ecosystem familiarity; Hono for edge runtimes. Each still uses the http (or http2) module underneath.`,
    hinglish: `Node ka built-in http module low-level server banane ki ability deta hai. Production me frameworks (Express, Fastify) use karte hain but fundamentals important hain. Interview me specifically "Node me HTTP server kaise banate ho" aata hai.

**http module overview:**

Node ka native HTTP implementation:
- No external dependencies.
- Full control over requests/responses.
- Basis for all HTTP frameworks.

**Basic server:**

import http from 'node:http';

const server = http.createServer((req, res) => {
  res.statusCode = 200;
  res.setHeader('Content-Type', 'text/plain');
  res.end('Hello, World!');
});

server.listen(3000, () => {
  console.log('Server running on port 3000');
});

**Request-response flow:**

1. Client sends HTTP request.
2. Node parses request, creates req, res objects.
3. Callback fires with req, res.
4. Handler reads req, writes to res.
5. res.end() signals response complete.
6. Response sent to client.

**req object (IncomingMessage):**

Readable stream of HTTP request:

req.method       // 'GET', 'POST', etc.
req.url          // '/users/123?active=true'
req.headers      // { 'host': 'localhost', 'user-agent': '...' }
req.httpVersion  // '1.1'
req.socket       // underlying socket

**Parsing URL:**

import { URL } from 'node:url';

const parsedUrl = new URL(req.url, \`http://\${req.headers.host}\`);
parsedUrl.pathname;     // '/users/123'
parsedUrl.searchParams; // URLSearchParams
parsedUrl.searchParams.get('active'); // 'true'

**Reading body (streaming):**

req is a readable stream — body comes in chunks:

**Callback-style:**
let body = '';
req.on('data', chunk => body += chunk);
req.on('end', () => {
  console.log('Body:', body);
  try {
    const data = JSON.parse(body);
    processData(data);
  } catch (err) {
    res.statusCode = 400;
    res.end('Invalid JSON');
  }
});

**Modern async:**
async function readBody(req) {
  const chunks = [];
  for await (const chunk of req) {
    chunks.push(chunk);
  }
  return Buffer.concat(chunks).toString();
}

const body = await readBody(req);
const data = JSON.parse(body);

**res object (ServerResponse):**

Writable stream for response:

**Setting status:**
res.statusCode = 200;
// Or
res.writeHead(200);

**Setting headers:**
res.setHeader('Content-Type', 'application/json');
res.setHeader('X-Custom', 'value');

// Multiple at once
res.writeHead(200, {
  'Content-Type': 'application/json',
  'Cache-Control': 'no-cache'
});

**Writing body:**
res.write('chunk 1');
res.write('chunk 2');
res.end('final chunk');

// Or one-shot
res.end('Complete response');

**Common patterns:**

**1. JSON response:**

function jsonResponse(res, data, statusCode = 200) {
  res.writeHead(statusCode, {
    'Content-Type': 'application/json'
  });
  res.end(JSON.stringify(data));
}

**2. Simple router:**

const server = http.createServer(async (req, res) => {
  if (req.url === '/health' && req.method === 'GET') {
    return jsonResponse(res, { status: 'ok' });
  }

  if (req.url === '/users' && req.method === 'POST') {
    const body = await readBody(req);
    const user = JSON.parse(body);
    const created = await db.createUser(user);
    return jsonResponse(res, created, 201);
  }

  if (req.url.startsWith('/users/') && req.method === 'GET') {
    const id = req.url.split('/')[2];
    const user = await db.getUser(id);
    if (!user) {
      return jsonResponse(res, { error: 'Not found' }, 404);
    }
    return jsonResponse(res, user);
  }

  // Default 404
  jsonResponse(res, { error: 'Not found' }, 404);
});

**3. Serving static files:**

import path from 'node:path';
import fs from 'node:fs/promises';
import { createReadStream } from 'node:fs';

const mimeTypes = {
  '.html': 'text/html',
  '.js': 'application/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
};

const server = http.createServer(async (req, res) => {
  const filePath = path.join('./public', req.url === '/' ? '/index.html' : req.url);

  try {
    const stats = await fs.stat(filePath);
    if (!stats.isFile()) throw new Error('Not a file');

    const ext = path.extname(filePath);
    res.setHeader('Content-Type', mimeTypes[ext] || 'application/octet-stream');
    res.setHeader('Content-Length', stats.size);

    createReadStream(filePath).pipe(res);
  } catch (err) {
    res.statusCode = 404;
    res.end('Not found');
  }
});

**4. Request logging:**

const server = http.createServer((req, res) => {
  const start = Date.now();

  res.on('finish', () => {
    const duration = Date.now() - start;
    console.log(\`\${req.method} \${req.url} \${res.statusCode} - \${duration}ms\`);
  });

  // Your handler
  handleRequest(req, res);
});

**5. CORS:**

function setCORS(res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
}

const server = http.createServer((req, res) => {
  setCORS(res);

  if (req.method === 'OPTIONS') {
    res.statusCode = 204;
    return res.end();
  }

  // Handle actual request
});

**6. Chunked response (streaming):**

const server = http.createServer((req, res) => {
  res.writeHead(200, {
    'Content-Type': 'text/plain',
    'Transfer-Encoding': 'chunked'
  });

  res.write('Starting...\\n');

  setTimeout(() => {
    res.write('Progress: 50%\\n');
    setTimeout(() => {
      res.write('Complete!\\n');
      res.end();
    }, 1000);
  }, 1000);
});

**7. File upload handling:**

const server = http.createServer((req, res) => {
  if (req.method === 'POST' && req.url === '/upload') {
    const chunks = [];

    req.on('data', chunk => chunks.push(chunk));
    req.on('end', async () => {
      const buffer = Buffer.concat(chunks);
      await fs.writeFile('./uploads/file.bin', buffer);
      res.end('Uploaded');
    });
  }
});

For real file uploads, use busboy or formidable.

**HTTP methods:**

Standard methods:
- GET — retrieve resource.
- POST — create resource.
- PUT — replace resource.
- PATCH — partial update.
- DELETE — delete resource.
- OPTIONS — CORS preflight.
- HEAD — like GET but no body.

**Status codes:**

- 200 OK — success.
- 201 Created — resource created.
- 204 No Content — success, no body.
- 301 Moved Permanently — redirect.
- 302 Found — temp redirect.
- 304 Not Modified — cache valid.
- 400 Bad Request — client error.
- 401 Unauthorized — auth required.
- 403 Forbidden — not allowed.
- 404 Not Found — resource missing.
- 405 Method Not Allowed.
- 409 Conflict — version mismatch.
- 429 Too Many Requests — rate limited.
- 500 Internal Server Error — server bug.
- 502 Bad Gateway — upstream error.
- 503 Service Unavailable — overloaded.
- 504 Gateway Timeout.

**HTTPS server:**

import https from 'node:https';
import fs from 'node:fs';

const options = {
  key: fs.readFileSync('key.pem'),
  cert: fs.readFileSync('cert.pem'),
};

https.createServer(options, (req, res) => {
  res.end('HTTPS Hello');
}).listen(443);

Production: terminate TLS at load balancer (nginx, AWS ALB).

**HTTP/2:**

import http2 from 'node:http2';
import fs from 'node:fs';

const server = http2.createSecureServer({
  key: fs.readFileSync('key.pem'),
  cert: fs.readFileSync('cert.pem'),
});

server.on('stream', (stream, headers) => {
  stream.respond({
    'content-type': 'text/html',
    ':status': 200
  });
  stream.end('<h1>Hello HTTP/2</h1>');
});

Multiplexing, server push, header compression.

**HTTP client:**

**Node 18+ native fetch:**

const response = await fetch('https://api.example.com/users');
const users = await response.json();

**Legacy http.request:**

import http from 'node:http';

const req = http.request({
  hostname: 'api.example.com',
  port: 80,
  path: '/users',
  method: 'GET',
}, (res) => {
  let data = '';
  res.on('data', chunk => data += chunk);
  res.on('end', () => console.log(JSON.parse(data)));
});

req.end();

**Framework alternatives:**

**1. Express (most popular):**

import express from 'express';

const app = express();
app.use(express.json());

app.get('/users', async (req, res) => {
  const users = await db.getUsers();
  res.json(users);
});

app.listen(3000);

**Pros:** Huge ecosystem, mature, well-known.
**Cons:** Slower than modern alternatives, not async-first.

**2. Fastify (fast):**

import Fastify from 'fastify';

const app = Fastify({ logger: true });

app.get('/users', async (req, reply) => {
  return await db.getUsers();
});

await app.listen({ port: 3000 });

**Pros:** 2-3x faster than Express, schema validation built-in, async-first.
**Cons:** Smaller ecosystem.

**3. Koa (same creator as Express, modern):**

import Koa from 'koa';

const app = new Koa();

app.use(async ctx => {
  ctx.body = { users: await db.getUsers() };
});

app.listen(3000);

**Pros:** Minimal, async/await focused.
**Cons:** Fewer built-in features.

**4. Nest.js (enterprise):**

Opinionated, TypeScript-first, decorators, DI.

@Controller('users')
export class UsersController {
  @Get()
  async findAll() {
    return this.usersService.findAll();
  }
}

**Pros:** Structured for large apps, TypeScript native.
**Cons:** Heavier, opinionated.

**5. Hono (edge-friendly):**

For Cloudflare Workers, Deno, Bun:

import { Hono } from 'hono';

const app = new Hono();
app.get('/users', (c) => c.json({ users: [] }));

export default app;

**When to use native http:**

- Learning Node fundamentals.
- Lightweight CLIs.
- Simple microservices.
- Edge cases where frameworks add overhead.

**When to use framework:**

- Any production API.
- Routing complexity.
- Middleware ecosystem.
- Validation, auth, logging patterns.

**Interview answer:**
"Node ka built-in http module se seedha server bana sakte hain — low-level primitive. http.createServer((req, res) => {}) handler me req IncomingMessage (readable stream — method, url, headers, body chunks) aur res ServerResponse (writable stream — statusCode, setHeader/writeHead, write/end) milte hain. server.listen(port) se bind karte hain. Body streaming se read karte hain: either callback-style ('data' events + 'end' me chunks concat) ya modern async (for await chunk of req). Response: setHeader fir end, ya writeHead + write + end chunked ke liye. Practical me zyadatar teams Express use karte hain (huge ecosystem, mature), Fastify performance-critical apps me (~3x faster, schema validation built-in, async-first), Koa minimalist, Nest.js enterprise TypeScript decorator pattern me, Hono edge runtimes (Cloudflare Workers/Deno/Bun) ke liye. Framework use karte hain routing, middleware, validation, auth, error handling ke liye jo native http me manual code karna padega. Common patterns: JSON response helpers (writeHead + JSON.stringify + end), simple router (req.url + req.method check), static files (createReadStream + pipe to res + mime types), CORS headers, chunked streaming responses, request logging (res.on('finish') me duration track). HTTPS: https.createServer(options with key/cert), production me usually load balancer (nginx, AWS ALB) TLS terminate karta hai. HTTP/2 multiplexing/server push support (http2 module). Native http use karo fundamentals seekhne, lightweight microservices, edge cases ke liye — production API ke liye framework recommended."`,
    example: `import http from 'node:http';

http.createServer((req, res) => {
  if (req.url === '/health') {
    res.statusCode = 200;
    res.setHeader('Content-Type', 'application/json');
    return res.end(JSON.stringify({ ok: true }));
  }
  res.statusCode = 404; res.end('Not found');
}).listen(3000);`,
  },

  {
    question: "Environment variables and configuration",
    difficulty: 'Medium',
    answer: `Configuration should come from the environment, not hard-coded, so the same code runs in dev, staging and prod with different settings.

Load env vars from .env files in development using the dotenv package (or Node's native --env-file flag in Node 20+). In production, inject them via the host (Docker env, Kubernetes secrets, PaaS environment UI).

Access via process.env.MY_VAR. Values are always strings — convert explicitly.

Best practices:
Validate env at startup with a schema (zod, envalid). Fail fast if a required variable is missing.
Never commit .env to git — add it to .gitignore and provide .env.example.
Secrets (DB passwords, API keys) go in a secrets manager, not plain env files, for production.`,
    hinglish: `Environment variables production-ready Node app ka foundation hai. Interview me specifically "config kaise manage karte ho different environments me" aata hai.

**Why environment variables:**

**12-Factor App principle:**
Config environment me rakho, code me nahi — same code different environments (dev/staging/prod) me different settings se run ho sake.

**Problem without env vars:**

const config = {
  dbUrl: 'postgres://localhost/mydb',  // hardcoded
  apiKey: 'sk_12345',                   // hardcoded
  port: 3000,                           // hardcoded
};

Issues:
- Can't deploy to different environments without code changes.
- Secrets in git (huge security risk).
- Local vs production differ.

**Solution — env vars:**

const config = {
  dbUrl: process.env.DATABASE_URL,
  apiKey: process.env.API_KEY,
  port: parseInt(process.env.PORT) || 3000,
};

Same code, different env for each environment.

**Setting env vars:**

**1. Shell (temporary):**

export DATABASE_URL="postgres://localhost/mydb"
export API_KEY="sk_12345"
node app.js

**Windows CMD:**
set DATABASE_URL=postgres://localhost/mydb
node app.js

**PowerShell:**
$env:DATABASE_URL = "postgres://localhost/mydb"
node app.js

**2. Inline:**

DATABASE_URL="postgres://localhost/mydb" node app.js

**3. .env file (development):**

Create .env in project root:

DATABASE_URL=postgres://localhost/mydb
API_KEY=sk_12345
PORT=3000
NODE_ENV=development

**Loading .env — options:**

**Option A — dotenv package:**

npm install dotenv

import 'dotenv/config';
// Or
import dotenv from 'dotenv';
dotenv.config();

console.log(process.env.DATABASE_URL);

**Option B — Node 20+ native:**

node --env-file=.env app.js

No dotenv dependency needed!

Multiple env files:
node --env-file=.env --env-file=.env.local app.js

Later files override earlier.

**Access via process.env:**

const dbUrl = process.env.DATABASE_URL;
const apiKey = process.env.API_KEY;

**Important: Values are ALWAYS strings.**

Convert explicitly:
// Number
const port = parseInt(process.env.PORT) || 3000;
const timeout = parseFloat(process.env.TIMEOUT) || 30.5;

// Boolean (careful!)
const isDev = process.env.NODE_ENV === 'development';
const enabled = process.env.FEATURE_FLAG === 'true';
// NOT: Boolean('false') = true (string with content)

// Array
const hosts = process.env.HOSTS?.split(',') || [];

// JSON
const config = JSON.parse(process.env.CONFIG || '{}');

**Validation with schema — zod:**

npm install zod

import { z } from 'zod';

const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'production', 'test']),
  PORT: z.coerce.number().int().positive().default(3000),
  DATABASE_URL: z.string().url(),
  API_KEY: z.string().min(1),
  REDIS_URL: z.string().url().optional(),
  LOG_LEVEL: z.enum(['debug', 'info', 'warn', 'error']).default('info'),
});

export const env = envSchema.parse(process.env);

// Now:
app.listen(env.PORT);  // typed number
if (env.NODE_ENV === 'production') { }  // typed enum

**Benefits:**
- Fail fast at startup if env invalid.
- Type-safe access.
- Defaults.
- Clear documentation.

**Error on missing:**

Startup error:
ZodError: Required
  at DATABASE_URL

Better than mysterious runtime errors.

**envalid alternative:**

import { cleanEnv, str, num, port, url } from 'envalid';

export const env = cleanEnv(process.env, {
  NODE_ENV: str({ choices: ['development', 'production', 'test'] }),
  PORT: port({ default: 3000 }),
  DATABASE_URL: url(),
  API_KEY: str(),
});

Similar functionality.

**Environment-specific files:**

Common pattern:
- .env — default values.
- .env.local — local overrides (gitignored).
- .env.development — dev environment.
- .env.test — test environment.
- .env.production — prod (never commit!).

Load order:
require('dotenv').config({ path: '.env' });
require('dotenv').config({ path: '.env.' + process.env.NODE_ENV });
require('dotenv').config({ path: '.env.local' });

Later overrides earlier.

**Never commit .env:**

Add to .gitignore:
.env
.env.local
.env.*.local

But commit example:
.env.example (commit this)

.env.example:
DATABASE_URL=postgres://user:pass@localhost/mydb
API_KEY=your-api-key-here
PORT=3000

Documents required vars without secrets.

**Different environments — practical:**

**Development:**
- .env file loaded locally.
- Docker-compose with env_file.
- IDE run configurations.

**Staging:**
- CI/CD injects from secrets manager.
- Platform UI (Vercel, Netlify) env vars.

**Production:**
- NEVER .env file on production server.
- Container orchestration (K8s secrets, Docker env).
- Secrets manager (AWS Secrets Manager, Vault, Doppler).

**Secrets managers:**

**AWS Secrets Manager:**
- Encrypted storage.
- IAM access control.
- Automatic rotation.
- Audit logs.

import { SecretsManagerClient, GetSecretValueCommand } from '@aws-sdk/client-secrets-manager';

const client = new SecretsManagerClient({ region: 'us-east-1' });
const secret = await client.send(new GetSecretValueCommand({ SecretId: 'prod/db' }));
const config = JSON.parse(secret.SecretString);

**HashiCorp Vault:**
- Self-hosted.
- Dynamic secrets.
- Multi-cloud.

**Doppler:**
- SaaS.
- Easy integration.
- Cross-environment.

**Google Secret Manager:**
- GCP integrated.
- Similar to AWS.

**Azure Key Vault:**
- Azure integrated.

**Pattern — fetch secrets at startup:**

async function loadSecrets() {
  const secrets = await secretsManager.getSecret('prod-config');
  Object.assign(process.env, secrets);
}

// Before app startup
await loadSecrets();
const { env } = await import('./config.js');

**NODE_ENV conventions:**

Standard values:
- development — local dev.
- production — production.
- test — running tests.

Used by:
- Express (production disables stack traces).
- React (production removes dev warnings).
- Many libraries.

Set explicitly:
NODE_ENV=production node app.js

**Patterns:**

**1. Config module:**

// config.js
import { z } from 'zod';
import 'dotenv/config';

const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
  PORT: z.coerce.number().default(3000),
  DATABASE_URL: z.string().url(),
  JWT_SECRET: z.string().min(32),
  REDIS_URL: z.string().url().optional(),
});

const env = envSchema.parse(process.env);

export const config = {
  isDev: env.NODE_ENV === 'development',
  isProd: env.NODE_ENV === 'production',
  isTest: env.NODE_ENV === 'test',
  port: env.PORT,
  database: {
    url: env.DATABASE_URL,
  },
  jwt: {
    secret: env.JWT_SECRET,
  },
  redis: {
    url: env.REDIS_URL,
    enabled: !!env.REDIS_URL,
  },
};

// Everywhere else
import { config } from './config.js';

app.listen(config.port);

**2. Feature flags:**

const featureFlags = {
  newUI: process.env.FEATURE_NEW_UI === 'true',
  darkMode: process.env.FEATURE_DARK_MODE === 'true',
  betaAPI: process.env.FEATURE_BETA_API === 'true',
};

if (featureFlags.newUI) {
  // use new UI
}

**3. Conditional behavior:**

if (config.isProd) {
  app.use(compression());
  app.use(helmet());
} else {
  app.use(morgan('dev'));
}

**4. Secret rotation:**

async function refreshSecrets() {
  const secrets = await secretsManager.getSecret('prod-config');
  Object.assign(process.env, JSON.parse(secrets.SecretString));
}

// Rotate every hour
setInterval(refreshSecrets, 60 * 60 * 1000);

**Docker patterns:**

Dockerfile:
FROM node:20
WORKDIR /app
COPY package*.json ./
RUN npm ci --production
COPY . .
CMD ["node", "app.js"]

docker-compose.yml:
services:
  app:
    build: .
    env_file: .env.docker
    environment:
      NODE_ENV: production
      PORT: 3000

**Kubernetes:**

secret.yaml:
apiVersion: v1
kind: Secret
metadata:
  name: app-secrets
type: Opaque
data:
  DATABASE_URL: <base64>
  API_KEY: <base64>

deployment.yaml:
env:
  - name: DATABASE_URL
    valueFrom:
      secretKeyRef:
        name: app-secrets
        key: DATABASE_URL

**CI/CD:**

GitHub Actions:
jobs:
  test:
    runs-on: ubuntu-latest
    env:
      DATABASE_URL: \${{ secrets.DATABASE_URL }}
      API_KEY: \${{ secrets.API_KEY }}
    steps:
      - run: npm test

GitLab CI:
variables:
  NODE_ENV: test
  DATABASE_URL: $DATABASE_URL  # from UI secrets

**Platform UIs:**

Vercel, Netlify, Railway, Heroku:
- Dashboard me env vars configure karo.
- Automatically injected at runtime.
- Different per environment (preview, production).

**Common mistakes:**

**1. Hardcoding in code:**
Secrets leak via git.

Fix: Always use env vars.

**2. Committing .env:**
Secrets in git history.

Fix: .gitignore.

**3. Not validating:**
Silent failures when env var missing.

Fix: Zod/envalid at startup.

**4. String-boolean confusion:**
if (process.env.ENABLED) { } // always truthy (non-empty string)

Fix: process.env.ENABLED === 'true'

**5. Not providing defaults:**
Fails locally without .env.

Fix: .default() in zod.

**6. Loading dotenv too late:**
import db from './db.js';  // reads process.env
import 'dotenv/config';     // too late!

Fix: Import dotenv FIRST or use Node --env-file.

**7. Trusting env file as source of truth:**
Different places override — unclear what's active.

Fix: Document order, log at startup.

**8. Secrets in logs:**
console.log(process.env) prints all secrets.

Fix: Redact in logs.

**9. Environment-specific code:**
if (NODE_ENV === 'development') {} everywhere.

Fix: Config object with feature flags.

**10. Not rotating secrets:**
Same secret for years.

Fix: Rotation strategy, secret managers.

**Best practices summary:**

1. ✅ Load with dotenv (dev) or --env-file (Node 20+).
2. ✅ Validate at startup (zod/envalid).
3. ✅ Fail fast on missing required.
4. ✅ Type-convert explicitly.
5. ✅ .gitignore .env files.
6. ✅ Commit .env.example.
7. ✅ Document all variables.
8. ✅ Use secrets manager for production.
9. ✅ Never log full process.env.
10. ✅ Rotate secrets regularly.

**Interview answer:**
"Configuration environment variables se handle karni chahiye 12-factor app principle ke anusaar — same code different environments (dev/staging/prod) me different settings se run ho sake. Development me .env file + dotenv package ya Node 20+ ka native --env-file=.env flag (no package needed). Production me host-level inject karte hain — Docker environment, Kubernetes secrets, PaaS platform UI (Vercel/Netlify), ya secrets manager (AWS Secrets Manager, HashiCorp Vault, Doppler, GCP Secret Manager). Access via process.env.VAR_NAME but values hamesha strings hoti hain — explicit conversion zaroori: parseInt for numbers, === 'true' for booleans (Boolean('false') truthy hoga — string with content), split(',') for arrays, JSON.parse for objects. Startup pe schema validation critical hai — zod ya envalid use karo: envSchema.parse(process.env) type-safe object deta hai, missing required vars pe immediate crash hota hai (better than mysterious runtime errors), defaults support, documentation serve karta hai. Rules: .env ko .gitignore me daalo (never commit secrets), .env.example commit karo documentation ke liye (all required vars with placeholder values), production me plain .env files nahi (secrets manager better — encryption, IAM, audit, rotation), config.js module me zod-validated env export karo isDev/isProd helpers ke saath, dotenv ko import list me pehle rakho (warna process.env empty hoga db import karte waqt). NODE_ENV conventions: development/production/test standard — Express, React, many libraries isse read karti hain. Common gotchas: string-boolean confusion (always 'true' compare), process.env log me secrets leak (redact), environment-specific code everywhere (feature flags config me), secrets rotation nahi karna."`,
    example: `import 'dotenv/config';
import { z } from 'zod';

const env = z.object({
  PORT: z.coerce.number().default(3000),
  DATABASE_URL: z.string().url(),
}).parse(process.env);

app.listen(env.PORT);`,
  },

  {
    question: "Clustering, worker threads and child processes",
    difficulty: 'Hard',
    answer: `Node is single-threaded by default, so a single process uses a single CPU core. Three ways to use more.

Cluster — run multiple Node processes (workers) sharing the same port; the OS kernel load-balances incoming connections. Each worker has its own event loop. Good for horizontal use of all CPU cores in a server.

Child processes (child_process) — spawn a different process (any command, including another Node script). Useful for shelling out to external tools, isolated jobs, or CPU-heavy scripts you want to run independently.

Worker threads (worker_threads) — run JS in a separate thread within the same process, sharing memory via SharedArrayBuffer and MessageChannel. Best for CPU-heavy JS work (parsing, image processing) without blocking the main event loop.

In 2025, PM2 or a container platform usually handles clustering; worker threads handle in-process parallelism for CPU work.`,
    hinglish: `Node.js single-threaded hai by default — ek process me ek CPU core use hoti hai. Multi-core CPUs leverage karne ke liye teen approaches hain. Interview me specifically "Node me multi-core kaise use karte ho" aata hai.

**Node's single-threaded nature:**

Default Node process:
- Single main JS thread.
- libuv thread pool for I/O (4 threads default).
- V8 garbage collection threads.
- But JS execution: single-threaded.

Modern servers 8-32+ cores. Single Node process = wasted cores.

**Three solutions:**

**1. Cluster module** — multiple Node processes.
**2. Worker threads** — multiple JS threads in same process.
**3. Child processes** — spawn separate processes (any command).

Each suited for different scenarios.

**Cluster module:**

**Kya hai:**
Run multiple Node processes (workers) sharing same port. OS kernel load-balances incoming connections.

**Architecture:**
\`\`\`
┌──────────┐
│ Master   │  (coordination)
└────┬─────┘
     │ IPC
┌────┴─────┬─────────┬─────────┐
│Worker 1  │Worker 2 │Worker 3 │  (handle requests)
└──────────┴─────────┴─────────┘
     ↑        ↑         ↑
     └────────┴─────────┘
       OS load balancer
\`\`\`

**Basic usage:**

import cluster from 'node:cluster';
import os from 'node:os';

if (cluster.isPrimary) {
  const numCPUs = os.cpus().length;
  console.log(\`Master \${process.pid} starting \${numCPUs} workers\`);

  for (let i = 0; i < numCPUs; i++) {
    cluster.fork();
  }

  cluster.on('exit', (worker) => {
    console.log(\`Worker \${worker.process.pid} died, restarting\`);
    cluster.fork();
  });
} else {
  // Worker — runs the actual server
  import('./server.js');
}

**How it works:**

1. Primary process starts.
2. Forks N worker processes (usually = CPU count).
3. Each worker runs full server code.
4. Workers share same port — OS distributes connections.
5. Primary monitors workers, restarts on crash.

**Benefits:**

- Uses all CPU cores.
- Fault isolation (worker crash doesn't bring down everything).
- Zero-downtime restarts.
- Load balancing by OS.

**Trade-offs:**

- Each worker has own memory (no sharing).
- State coordination requires external store (Redis).
- More memory usage (N × process memory).
- IPC communication limited.

**Production — use PM2:**

In production, don't manually use cluster — use PM2:

npm install -g pm2

pm2 start app.js -i max   // cluster mode, max cores
pm2 start app.js -i 4     // 4 workers
pm2 start ecosystem.config.js

PM2 features:
- Auto-restart on crash.
- Memory monitoring.
- Log management.
- Zero-downtime reload.
- Metrics.

ecosystem.config.js:
module.exports = {
  apps: [{
    name: 'api',
    script: './server.js',
    instances: 'max',
    exec_mode: 'cluster',
    env: {
      NODE_ENV: 'development',
    },
    env_production: {
      NODE_ENV: 'production',
    },
  }],
};

**Container orchestration alternative:**

In Docker/Kubernetes era:
- Single Node process per container.
- K8s/ECS handles scaling (N containers instead of N workers).
- Easier horizontal scaling.
- Container-based fault tolerance.

cluster module less used in container era.

**Worker threads:**

**Kya hai:**
Multiple JavaScript threads within single Node process. Share memory via SharedArrayBuffer and MessageChannel.

**Architecture:**
\`\`\`
┌───────────────────────┐
│    Node Process       │
│  ┌─────┐ ┌─────┐     │
│  │Main │ │Work1│     │
│  └──┬──┘ └──┬──┘     │
│     │       │        │
│     └───────┘        │
│   MessageChannel     │
└───────────────────────┘
\`\`\`

**Use case:**
CPU-heavy JavaScript work (parsing, computation, image processing).

**Basic usage:**

// main.js
import { Worker } from 'node:worker_threads';

const worker = new Worker('./worker.js', {
  workerData: { number: 42 },
});

worker.on('message', (result) => {
  console.log('Result:', result);
});

worker.on('error', (err) => {
  console.error(err);
});

worker.on('exit', (code) => {
  console.log(\`Worker exited with code \${code}\`);
});

// worker.js
import { parentPort, workerData } from 'node:worker_threads';

function heavyComputation(n) {
  let result = 0;
  for (let i = 0; i < n * 1_000_000; i++) {
    result += Math.sqrt(i);
  }
  return result;
}

const result = heavyComputation(workerData.number);
parentPort.postMessage(result);

**Comparison with cluster:**

| Feature | Cluster | Worker Threads |
|---------|---------|----------------|
| Separate process | Yes | No (same process) |
| Memory sharing | No | SharedArrayBuffer |
| Communication | IPC | MessageChannel (fast) |
| Startup time | Slower | Faster |
| Memory usage | High (duplicated) | Low (shared) |
| Use case | Scale servers | CPU-heavy JS |

**When to use worker threads:**

- Image/video processing (sharp).
- PDF generation.
- Heavy data transformations.
- Cryptographic operations.
- ML inference (tensorflow.js).
- Complex calculations.

**SharedArrayBuffer — shared memory:**

const buffer = new SharedArrayBuffer(1024);
const view = new Int32Array(buffer);

const worker = new Worker('./worker.js', {
  workerData: { buffer }
});

// Worker and main can both read/write same memory

Low-level, careful with concurrent access.

**Atomics — thread-safe ops:**

Atomics.add(view, 0, 1);
Atomics.load(view, 0);
Atomics.wait(view, 0, 0);
Atomics.notify(view, 0, 1);

Lock-free data structures.

**Worker thread pool pattern:**

Recommended: reuse workers, don't create per-task:

// pool.js
import { Worker } from 'node:worker_threads';

class WorkerPool {
  constructor(size, workerPath) {
    this.workers = [];
    this.queue = [];

    for (let i = 0; i < size; i++) {
      const worker = new Worker(workerPath);
      worker.busy = false;
      this.workers.push(worker);
    }
  }

  run(data) {
    return new Promise((resolve, reject) => {
      this.queue.push({ data, resolve, reject });
      this.processQueue();
    });
  }

  processQueue() {
    const available = this.workers.find(w => !w.busy);
    if (!available || this.queue.length === 0) return;

    const { data, resolve, reject } = this.queue.shift();
    available.busy = true;

    const handleMessage = (result) => {
      available.off('message', handleMessage);
      available.off('error', handleError);
      available.busy = false;
      this.processQueue();
      resolve(result);
    };

    const handleError = (err) => {
      available.off('message', handleMessage);
      available.off('error', handleError);
      available.busy = false;
      this.processQueue();
      reject(err);
    };

    available.on('message', handleMessage);
    available.on('error', handleError);
    available.postMessage(data);
  }
}

// Usage
const pool = new WorkerPool(4, './worker.js');
const result = await pool.run({ task: 'process', data: largeData });

Libraries: piscina (production-ready pool).

**Child processes:**

**Kya hai:**
Spawn separate process — can be another Node script, Python script, shell command, anything.

**Four ways:**

**1. spawn — streaming:**

import { spawn } from 'node:child_process';

const ls = spawn('ls', ['-la', '/home']);

ls.stdout.on('data', (data) => {
  console.log(\`stdout: \${data}\`);
});

ls.stderr.on('data', (data) => {
  console.error(\`stderr: \${data}\`);
});

ls.on('close', (code) => {
  console.log(\`Exited: \${code}\`);
});

Streaming — large output no problem.

**2. exec — buffered:**

import { exec } from 'node:child_process';

exec('ls -la', (err, stdout, stderr) => {
  if (err) return console.error(err);
  console.log(stdout);
});

Buffered — entire output in memory (not for large).

**3. execFile — safer (no shell):**

import { execFile } from 'node:child_process';

execFile('node', ['--version'], (err, stdout) => {
  console.log(stdout);
});

No shell interpretation — safer against injection.

**4. fork — specialized Node child:**

import { fork } from 'node:child_process';

const child = fork('./worker-script.js');

child.on('message', (msg) => {
  console.log('From child:', msg);
});

child.send({ task: 'compute', data: 42 });

// In worker-script.js
process.on('message', (msg) => {
  const result = compute(msg.data);
  process.send(result);
});

Built-in IPC between parent and child Node processes.

**Promise versions:**

import { exec } from 'node:child_process';
import { promisify } from 'node:util';

const execAsync = promisify(exec);

const { stdout } = await execAsync('ls -la');
console.log(stdout);

**Use cases for child_process:**

**1. Shell commands:**
spawn('git', ['clone', url]);

**2. Different language scripts:**
spawn('python', ['analyze.py', 'data.csv']);

**3. Isolated heavy jobs:**
fork('./heavy-task.js'); // own event loop, memory

**4. External tools:**
spawn('ffmpeg', ['-i', 'in.mp4', 'out.mp4']); // video processing

**5. Build scripts:**
exec('npm run build');

**Comparison all three:**

| Feature | Cluster | Workers | Child Process |
|---------|---------|---------|---------------|
| Memory | Separate | Shared | Separate |
| Communication | IPC | MessageChannel | IPC/pipes |
| Startup | Slow | Fast | Varies |
| Use case | Scale servers | CPU JS | Any command |
| Node only | Yes | Yes | Any process |
| Load balance | OS auto | Manual | Manual |

**Decision guide:**

**Use cluster when:**
- Scaling HTTP server.
- Utilizing all CPU cores.
- Fault isolation needed.
- Single Node process can't handle load.

Modern: use PM2 or container orchestration instead.

**Use worker threads when:**
- CPU-heavy JavaScript work.
- Need shared memory.
- Want to keep single process.
- Image/video/data processing.

**Use child processes when:**
- Need to run shell commands.
- Running non-JS programs.
- Complete isolation required.
- Batch jobs.

**Production patterns:**

**1. HTTP server with PM2:**
pm2 start app.js -i max

Automatic cluster + restart + monitoring.

**2. Worker thread pool for CPU work:**

import Piscina from 'piscina';

const pool = new Piscina({
  filename: new URL('./worker.js', import.meta.url).href,
});

// In handler
app.post('/process', async (req, res) => {
  const result = await pool.run(req.body);
  res.json(result);
});

Main thread stays responsive.

**3. Microservices via child processes:**

Separate Node service for each domain. Communicate via HTTP/message queue.

Better than in-process processing for complex systems.

**4. Kubernetes:**

Don't use cluster inside containers.

Deploy N pods instead. Horizontal scaling at infra level.

**Performance tips:**

**1. Don't create workers per request:**
Expensive — use pool.

**2. Serialize data carefully:**
Message passing has overhead — pass small data.

**3. Use transferable objects:**
Transfer ownership of ArrayBuffer instead of copy:

worker.postMessage({ buffer }, [buffer]);

**4. SharedArrayBuffer for huge data:**
Share instead of copy when possible.

**5. Measure first:**
Don't prematurely optimize to workers — I/O is often bottleneck.

**Monitoring:**

**Metrics:**
- CPU usage per worker.
- Memory per process.
- Event loop lag.
- Request queue depth.

Tools:
- PM2 monitor.
- Node clinic.
- Datadog / New Relic APM.

**Common mistakes:**

**1. Trying to share state between cluster workers:**
No shared memory!

Fix: Redis, external store.

**2. Over-forking:**
10 workers on 4 cores = context switching overhead.

Rule: workers = cores typically.

**3. Blocking worker threads:**
Infinite loop in worker = can't recover.

Fix: Timeouts, kill misbehaving workers.

**4. Not handling worker crashes:**
cluster.on('exit') not registered = silent deaths.

**5. Too much IPC:**
Worker threads me excessive message passing = slow.

Fix: Batch messages or use shared memory.

**6. Spawning child process for every task:**
Expensive startup.

Fix: Long-lived worker process with task queue.

**Interview answer:**
"Node.js single-threaded hai by default — ek process ek CPU core use karti hai. Multi-core use karne ke 3 tareeke hain: (1) Cluster module — multiple Node processes (workers) same port share karte hain, OS kernel incoming connections load-balance karta hai, horizontal CPU core use, cluster.fork() se workers spawn, cluster.on('exit') se auto-restart; each worker apni memory ke saath isolated — state sharing Redis/external store se karna padta hai. (2) Child processes (child_process) — bilkul alag process, kisi bhi command ya script spawn — spawn (streaming), exec (buffered), execFile (safer no-shell), fork (specialized Node child with IPC). Shelling out to external tools (ffmpeg, python scripts), isolated jobs, batch work ke liye. (3) Worker threads (worker_threads) — ek process me hi multiple JS threads, SharedArrayBuffer aur MessageChannel se communicate karte hain — fast IPC, shared memory, lower memory overhead than cluster. CPU-heavy JS kaam (image processing with sharp, PDF generation, data transformations, crypto, ML inference) ke liye use karo — main thread responsive rehta hai. 2025 production practice: cluster module directly rarely use hoti — PM2 (pm2 start app.js -i max) auto-clustering + monitoring + restart handle karta hai, ya container orchestration (Kubernetes, ECS) me single process per container + N pods horizontal scaling. Worker threads in-process parallelism ke liye use karo CPU-heavy JS tasks ke liye — piscina library production-ready worker pool deti hai. Tips: workers per task mat banao (expensive startup — pool reuse), transferable objects (ArrayBuffer transfer vs copy), workers = cores typically, measure first (I/O bottleneck zyadatar), long-lived workers with task queue."`,
  },

  {
    question: "Security basics in Node",
    difficulty: 'Medium',
    answer: `A short, practical checklist:

Keep Node and dependencies up to date. Run npm audit and renovate/dependabot. Avoid abandoned packages.

Validate and sanitise inputs — don't trust query params, bodies, or headers. Use zod or joi for schema validation.

Never build SQL with string concatenation; use parameterised queries. For NoSQL, be aware of injection too — sanitise object keys.

Set secure HTTP headers with helmet (CSP, HSTS, X-Content-Type-Options, X-Frame-Options).

Use HTTPS in production; terminate TLS at a load balancer if needed.

Rate-limit requests to protect auth and search endpoints. Use a library like express-rate-limit.

Secrets go in a secrets manager, not env files in production.

Log with care — never log secrets, PII, or raw request bodies.

Monitor with Sentry/Datadog and alert on anomalies.`,
    hinglish: `Security Node.js apps me critical hai. Interview me specifically "production me security kaise ensure karte ho" aata hai. Practical checklist mentality se approach karo.

**OWASP Top 10 Node risks:**

1. Injection (SQL, NoSQL, OS commands).
2. Broken authentication.
3. Sensitive data exposure.
4. XML external entities (XXE).
5. Broken access control.
6. Security misconfiguration.
7. Cross-site scripting (XSS).
8. Insecure deserialization.
9. Vulnerable dependencies.
10. Insufficient logging/monitoring.

**Comprehensive security checklist:**

**1. Dependency management:**

**Regular updates:**
npm outdated         // check outdated
npm update           // update minor/patch
npm audit            // check vulnerabilities
npm audit fix        // auto-fix

**Automated updates:**
- Dependabot (GitHub).
- Renovate (self-hosted / GitHub).
- Snyk.

Config example (.github/dependabot.yml):
version: 2
updates:
  - package-ecosystem: "npm"
    directory: "/"
    schedule:
      interval: "weekly"

**Avoid abandoned packages:**
- Last publish >2 years ago = risky.
- No maintainer activity.
- Low download counts.
- Known vulnerabilities not patched.

**Audit before adding:**
- Check package.json dependencies.
- Count of transitive deps.
- Supply chain attack risk.

**Tools:**
- npm-audit-ci — fail CI on vulnerabilities.
- socket.dev — supply chain security.
- Snyk — comprehensive scanning.

**2. Input validation:**

NEVER trust user input — body, query, params, headers, cookies.

**Use schema validation:**

**zod (recommended):**
import { z } from 'zod';

const createUserSchema = z.object({
  email: z.string().email().max(255),
  password: z.string().min(12).max(100),
  age: z.number().int().min(13).max(120),
  role: z.enum(['user', 'admin']),
});

app.post('/users', async (req, res) => {
  try {
    const data = createUserSchema.parse(req.body);
    // data is typed and valid
    const user = await createUser(data);
    res.json(user);
  } catch (err) {
    if (err instanceof z.ZodError) {
      return res.status(400).json({ errors: err.errors });
    }
    throw err;
  }
});

**joi alternative:**
import Joi from 'joi';

const schema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().min(8).required(),
});

const { error, value } = schema.validate(req.body);

**Sanitize HTML:**

If user input rendered as HTML:

import DOMPurify from 'isomorphic-dompurify';

const clean = DOMPurify.sanitize(userInput);

Or escape:
import escape from 'escape-html';
const safe = escape(userInput);

**3. SQL injection prevention:**

**NEVER concatenate SQL:**

// BAD — SQL injection vulnerable
const query = \`SELECT * FROM users WHERE email = '\${email}'\`;
// User inputs: ' OR '1'='1
// Query becomes: SELECT * FROM users WHERE email = '' OR '1'='1'
// Returns all users!

**Always parameterize:**

**Raw mysql/pg:**
// MySQL
await db.query('SELECT * FROM users WHERE email = ?', [email]);

// PostgreSQL
await db.query('SELECT * FROM users WHERE email = $1', [email]);

**ORM auto-parameterizes:**
// Prisma
await prisma.user.findUnique({ where: { email } });

// TypeORM
await userRepository.findOne({ where: { email } });

// Sequelize
await User.findOne({ where: { email } });

**4. NoSQL injection:**

**MongoDB vulnerable:**

// User sends: { "$ne": null } as email
await User.findOne({ email: req.body.email });
// Matches any user!

**Fix:**

Validate types:
if (typeof req.body.email !== 'string') {
  return res.status(400).send('Invalid');
}

Or validate schema:
const schema = z.object({ email: z.string() });
const data = schema.parse(req.body);

Libraries:
- express-mongo-sanitize — strips $ keys.

**5. OS command injection:**

**NEVER:**

// BAD
exec(\`ls \${userInput}\`);
// User: ; rm -rf /

**Fix:**

Use execFile (no shell):
import { execFile } from 'node:child_process';

execFile('ls', [userInput]);

Or parameterize:
spawn('ls', [userInput]);

Or whitelist allowed values:
if (!/^[a-zA-Z0-9_-]+$/.test(input)) {
  throw new Error('Invalid');
}

**6. Secure HTTP headers — helmet:**

import helmet from 'helmet';

app.use(helmet());

Adds headers:
- Content-Security-Policy (CSP) — restricts script sources.
- Strict-Transport-Security (HSTS) — force HTTPS.
- X-Content-Type-Options: nosniff — prevent MIME sniffing.
- X-Frame-Options — prevent clickjacking.
- X-XSS-Protection — browser XSS filter.
- Referrer-Policy — control referrer leaks.

Custom config:
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      scriptSrc: ["'self'", "'unsafe-inline'", 'cdn.jsdelivr.net'],
    },
  },
  hsts: {
    maxAge: 31536000,
    includeSubDomains: true,
  },
}));

**7. HTTPS enforcement:**

**Production — HTTPS only:**

**Option A — load balancer terminates:**
AWS ALB, Nginx, Cloudflare handle TLS. Node gets HTTP.

**Option B — Node itself:**
import https from 'node:https';

https.createServer({
  key: fs.readFileSync('key.pem'),
  cert: fs.readFileSync('cert.pem'),
}, app).listen(443);

**Redirect HTTP to HTTPS:**
app.use((req, res, next) => {
  if (req.headers['x-forwarded-proto'] !== 'https') {
    return res.redirect(\`https://\${req.hostname}\${req.url}\`);
  }
  next();
});

**HSTS header:**
Browsers remember to use HTTPS even if user types http://.

Set via helmet.

**8. Authentication:**

**Password handling:**

NEVER store plain passwords.

**Hash with bcrypt (or argon2):**

import bcrypt from 'bcryptjs';

// Register
const hash = await bcrypt.hash(password, 12); // 12 rounds
await saveUser({ email, passwordHash: hash });

// Login
const match = await bcrypt.compare(password, user.passwordHash);

**JWT tokens:**

import jwt from 'jsonwebtoken';

const token = jwt.sign(
  { userId: user.id, role: user.role },
  process.env.JWT_SECRET,
  { expiresIn: '1h' }
);

// Verify
try {
  const decoded = jwt.verify(token, process.env.JWT_SECRET);
  req.user = decoded;
} catch (err) {
  return res.status(401).send('Invalid token');
}

**Important:**
- Short expiry (15-60 min access tokens).
- Refresh tokens for longer sessions.
- Store JWT_SECRET in secrets manager.
- Use strong secrets (>32 chars random).
- HTTPS only (tokens in Authorization header).

**Session cookies alternative:**

cookie: {
  httpOnly: true,     // JS can't access
  secure: true,       // HTTPS only
  sameSite: 'strict', // CSRF protection
  maxAge: 3600000,
}

**9. Rate limiting:**

Prevent brute force, DoS:

import rateLimit from 'express-rate-limit';

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // 100 requests per IP
  message: 'Too many requests',
});

app.use(limiter);

// Stricter for auth
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
});

app.post('/login', authLimiter, loginHandler);

For distributed apps — Redis store:
import RedisStore from 'rate-limit-redis';

const limiter = rateLimit({
  store: new RedisStore({ sendCommand: redis.call }),
  // ...
});

**10. CORS:**

Don't use Access-Control-Allow-Origin: * in production.

import cors from 'cors';

app.use(cors({
  origin: [
    'https://myapp.com',
    'https://staging.myapp.com',
  ],
  credentials: true,
}));

**11. Secrets management:**

**NEVER in code:**

// BAD
const JWT_SECRET = 'my-secret-key-123';

**Development:**
.env file (gitignored).

**Production:**
Secrets manager (AWS Secrets Manager, Vault, Doppler).

See env variables question for details.

**12. Logging:**

**Log security events:**

logger.info('User login', { userId, ip: req.ip });
logger.warn('Failed login', { email, ip: req.ip });
logger.error('Unauthorized access attempt', { path: req.path, ip: req.ip });

**NEVER log:**

- Passwords.
- Credit card numbers.
- API tokens.
- Session tokens.
- Full request bodies.

**Redact sensitive fields:**

import pino from 'pino';

const logger = pino({
  redact: ['password', 'token', 'headers.authorization', '*.password'],
});

**13. CSRF protection:**

For cookie-based sessions:

import csrf from 'csurf';

const csrfProtection = csrf({ cookie: true });

app.get('/form', csrfProtection, (req, res) => {
  res.render('form', { csrfToken: req.csrfToken() });
});

app.post('/action', csrfProtection, handler);

JWT with proper CORS less vulnerable.

**14. File upload security:**

Dangers:
- Large files (DoS).
- Malicious content.
- Executable uploads.
- Path traversal.

**Protection:**

import multer from 'multer';

const upload = multer({
  dest: './uploads/',
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB
    files: 1,
  },
  fileFilter: (req, file, cb) => {
    const allowedMimes = ['image/jpeg', 'image/png', 'image/webp'];
    if (!allowedMimes.includes(file.mimetype)) {
      return cb(new Error('Invalid file type'));
    }
    cb(null, true);
  },
});

**Validate actual content:**

Mime type from headers can be faked. Check magic bytes:

import { fileTypeFromBuffer } from 'file-type';

const result = await fileTypeFromBuffer(buffer);
if (result?.mime !== 'image/jpeg') {
  // Not actually JPEG
}

**Rename files:**

Never trust user filenames:

const safeName = crypto.randomUUID() + path.extname(file.originalname);

**Scan for malware:**
Production — ClamAV or cloud service.

**15. Error handling:**

**Don't leak internals:**

// BAD — production
try {
  // ...
} catch (err) {
  res.status(500).json({ error: err.stack }); // exposes paths, internals
}

// Good
try {
  // ...
} catch (err) {
  logger.error(err);
  const message = process.env.NODE_ENV === 'production'
    ? 'Internal server error'
    : err.message;
  res.status(500).json({ error: message });
}

**Generic 404:**
Don't say "user not found" vs "wrong password" — helps enumeration.

Say "Invalid credentials" generically.

**16. Monitoring and alerts:**

**APM tools:**
- Sentry — error tracking.
- Datadog — comprehensive.
- New Relic.
- AppDynamics.

**What to alert on:**
- 500 errors spike.
- Response time increase.
- Unusual traffic patterns.
- Failed login attempts.
- Memory/CPU abnormal.

**17. Security headers summary:**

Content-Security-Policy: default-src 'self'
Strict-Transport-Security: max-age=31536000
X-Content-Type-Options: nosniff
X-Frame-Options: DENY
Referrer-Policy: no-referrer-when-downgrade
Permissions-Policy: geolocation=(), microphone=()

helmet handles most.

**18. Disable X-Powered-By:**

Default Express adds X-Powered-By: Express. Reveals stack.

app.disable('x-powered-by');

Or helmet removes it.

**19. HTTP method restrictions:**

Only allow needed methods:

app.use((req, res, next) => {
  const allowed = ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'];
  if (!allowed.includes(req.method)) {
    return res.status(405).send('Method not allowed');
  }
  next();
});

**20. Database security:**

**Principle of least privilege:**
App DB user has minimum needed permissions.

**Connection encryption:**
TLS between app and DB.

**Credential rotation:**
Regular password changes.

**Backup encryption:**
Encrypted backups.

**21. Docker/container security:**

**Don't run as root:**

FROM node:20
WORKDIR /app
COPY package*.json ./
RUN npm ci --production
COPY . .
USER node
CMD ["node", "server.js"]

**Scan images:**
- Trivy.
- Snyk container.
- Docker Scout.

**Keep base image updated:**
Use specific versions, update regularly.

**22. Supply chain attacks:**

Risks:
- Compromised packages.
- Typo-squatting.
- Lockfile manipulation.

**Protection:**
- Pin exact versions.
- Review new dependencies.
- Use socket.dev.
- Signed packages where possible.
- Private registries for internal.

**23. Regular security audits:**

**Checklist quarterly:**
- Dependencies updated.
- Secrets rotated.
- Access logs reviewed.
- Pen test results addressed.
- Code review for security.

**Automated:**
- SAST (static analysis) — SonarQube, Semgrep.
- DAST (dynamic analysis) — OWASP ZAP.
- SCA (software composition) — Snyk, Dependabot.

**Production security headers example:**

import helmet from 'helmet';
import cors from 'cors';
import rateLimit from 'express-rate-limit';
import compression from 'compression';

const app = express();

app.disable('x-powered-by');
app.use(helmet());
app.use(cors({ origin: process.env.ALLOWED_ORIGINS?.split(',') }));
app.use(compression());
app.use(rateLimit({ windowMs: 15*60*1000, max: 100 }));
app.use(express.json({ limit: '10mb' }));

**Common mistakes:**

**1. Trusting x-forwarded headers blindly:**
Spoofable. Configure trust proxy properly.

app.set('trust proxy', 1); // behind one proxy

**2. Timing attacks on auth:**
Compare strings naively = timing differs by match length.

Fix: crypto.timingSafeEqual

**3. Logging credentials:**
Easy mistake, big risk.

Fix: Structured logging with redaction.

**4. Verbose error messages:**
"User john@example.com not found" — enumeration.

Fix: Generic errors.

**5. Debug mode in production:**
NODE_ENV not set properly.

Fix: Validate at startup.

**6. Old dependencies:**
Known CVEs.

Fix: Auto-update tools.

**7. Insufficient rate limiting:**
Auth endpoints especially.

Fix: Separate stricter limiter.

**8. Weak JWT secrets:**
Guessable.

Fix: >32 random chars.

**9. Not validating file types:**
MIME from headers fake-able.

Fix: Check magic bytes.

**10. Allowing arbitrary redirects:**
?redirect=evil.com

Fix: Whitelist allowed redirect URLs.

**Interview answer:**
"Node security production me multi-layered approach chahiye. Practical checklist: (1) Dependencies regularly update karo — npm audit + dependabot/renovate automated updates, abandoned packages avoid, supply chain scan socket.dev se; (2) Input validation strict — body/query/headers/cookies never blindly trust, zod/joi schema validation at every entry point, XSS prevention me HTML sanitize (DOMPurify) ya escape; (3) SQL injection prevent — NEVER string concatenate, hamesha parameterized queries (? ya $1 placeholders) ya ORM auto-parameterization (Prisma/TypeORM/Sequelize); (4) NoSQL injection — MongoDB me type checking kyunki { '$ne': null } bypass kar sakta hai filters, express-mongo-sanitize use karo; (5) OS commands — exec se pehle execFile ya spawn with args (no shell interpretation), whitelist allowed values; (6) Helmet middleware se security headers (CSP restrict script sources, HSTS force HTTPS, X-Content-Type-Options nosniff, X-Frame-Options prevent clickjacking); (7) HTTPS production me mandatory — load balancer TLS terminate ya Node directly https.createServer, HSTS header set, HTTP→HTTPS redirect; (8) Authentication — passwords bcrypt se hash (12+ rounds) never plain store, JWT short expiry (15-60 min) + refresh tokens, strong secrets (32+ chars) secrets manager me, session cookies httpOnly+secure+sameSite strict; (9) Rate limiting express-rate-limit — auth/search endpoints strict (5 per 15 min), distributed apps me Redis store; (10) Secrets manager (AWS SM, Vault, Doppler) production me — env files prod me nahi, rotation strategy; (11) Logging careful — passwords/tokens/PII never log (pino.redact), structured JSON logs; (12) CSRF protection cookie-based sessions ke liye (csurf); (13) File uploads multer limits (size, count, mime type validation + actual content check with magic bytes, rename to UUIDs); (14) Error handling production me stack traces mat expose karo, generic 404s (no user enumeration), (15) Monitoring Sentry/Datadog — 500 spikes, failed logins, unusual traffic alerts; (16) x-powered-by disable, HTTP methods restrict, Docker me non-root user, image scanning (Trivy)."`,
  },
];
