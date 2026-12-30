export const express = [
  {
    question: "What is Express.js",
    difficulty: 'Easy',
    answer: `Express is a minimal, unopinionated web framework for Node.js. It provides a thin layer on top of Node's http module for routing, middleware and response helpers, without forcing a specific project structure.

Three characteristics explain its popularity:

Minimalism — a few dozen methods, easy to learn in an afternoon.

Middleware-based — almost every feature (body parsing, auth, logging, CORS, static files) is a middleware function. You compose the server by chaining middlewares.

Huge ecosystem — thousands of middlewares and integrations, plenty of examples.

Alternatives worth knowing:
Fastify — modern, faster, built-in schema validation.
Koa — the Express author's successor; uses async/await more cleanly.
Nest.js — opinionated, class-based, built on Express or Fastify.

Even new projects today often stick with Express because of ecosystem familiarity, but Fastify and Nest.js are gaining share.`,
    hinglish: `Express.js world's most popular Node.js web framework hai — virtually every Node tutorial, course, aur job description me milta hai. Interview me specifically "Express kya hai aur kyun use karte ho" aata hai.

**Express ka history:**

2010 me TJ Holowaychuk ne banaya. Node.js ke early days me HTTP server banana verbose tha — Express ne minimal wrapper diya aur routing/middleware patterns popularize kiye.

Now: hundreds of millions of downloads/month, maintained by OpenJS Foundation.

**Express kya hai:**

Minimal, unopinionated web framework for Node.js:
- Thin layer on top of Node's native http module.
- Routing capabilities.
- Middleware system.
- Response helpers.
- No forced project structure.

**"Unopinionated" matlab:**

Express tells you HOW to do things (routing, middleware), not WHAT structure to follow.

Contrast with Django (Python), Rails (Ruby), Nest.js (Node):
- They enforce MVC, folder structure.
- Convention over configuration.

Express leaves architecture decisions to you.

**Minimal server example:**

import express from 'express';

const app = express();

app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.listen(3000, () => {
  console.log('Server on port 3000');
});

5 lines = HTTP server. Compare with native http module (more verbose).

**Why Express is popular:**

**1. Minimalism:**
Few dozen methods. Learn in a day. No cognitive overhead.

**2. Flexibility:**
Not opinionated. Any architecture works.

**3. Middleware-based:**
Everything is middleware — body parsing, auth, logging, CORS, static files, compression, rate limiting.

Compose server by chaining middlewares.

**4. Huge ecosystem:**
Thousands of middlewares. Any need = probably a package.

**5. Mature:**
15+ years production use. Battle-tested.

**6. Community:**
Enormous. Easy to find help, tutorials, examples.

**7. Easy learning curve:**
Most beginners start here.

**8. Framework-agnostic:**
Works with any DB, auth, template engine.

**9. Compatible with Node ecosystem:**
Any npm package works.

**10. Enterprise-ready:**
Used by Netflix, Uber, Walmart, IBM, Accenture, Microsoft.

**Core features:**

**1. Routing:**
app.get('/', handler);
app.post('/users', handler);
app.put('/users/:id', handler);

**2. Middleware:**
app.use((req, res, next) => {
  console.log(req.method, req.url);
  next();
});

**3. Request/response helpers:**
req.params, req.query, req.body.
res.send(), res.json(), res.status().

**4. Static file serving:**
app.use(express.static('public'));

**5. Template engines:**
Supports Pug, EJS, Handlebars.

**6. Router objects:**
Modular route organization.

**Express vs native http module:**

**Native http:**
import http from 'node:http';

http.createServer((req, res) => {
  if (req.url === '/users' && req.method === 'GET') {
    let body = '';
    req.on('data', chunk => body += chunk);
    req.on('end', () => {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ users: [] }));
    });
  } else {
    res.statusCode = 404;
    res.end('Not found');
  }
}).listen(3000);

**Express:**
import express from 'express';

const app = express();
app.use(express.json());

app.get('/users', (req, res) => {
  res.json({ users: [] });
});

app.listen(3000);

Much cleaner.

**Alternatives — compare:**

**Fastify:**
- Modern, performance-focused.
- Built-in schema validation (JSON Schema).
- 2-3x faster than Express.
- TypeScript first-class.
- Better async handling.

import Fastify from 'fastify';

const app = Fastify({ logger: true });

app.get('/users', async (req, reply) => {
  return { users: [] };
});

await app.listen({ port: 3000 });

Gaining popularity rapidly.

**Koa (same author as Express):**
- Minimal, modern.
- async/await focused.
- Smaller core.
- Context object (ctx).

import Koa from 'koa';

const app = new Koa();

app.use(async ctx => {
  ctx.body = { users: [] };
});

app.listen(3000);

Less popular than Express.

**Nest.js:**
- Opinionated, enterprise.
- TypeScript, decorators, DI.
- Angular-inspired.
- Built on Express or Fastify.

@Controller('users')
export class UsersController {
  @Get()
  findAll() {
    return { users: [] };
  }
}

Best for large teams/complex apps.

**Hono:**
- Edge-friendly.
- Ultra-fast.
- Cloudflare Workers, Deno, Bun.

import { Hono } from 'hono';

const app = new Hono();
app.get('/users', (c) => c.json({ users: [] }));

Growing fast for edge.

**When to use Express:**

**Yes:**
- Most Node.js web projects.
- When team knows Express.
- Rapid prototyping.
- Small to medium apps.
- Libraries that expect Express middleware.
- Learning backend.
- Legacy codebases.

**Consider alternatives:**
- Performance critical → Fastify.
- Large enterprise → Nest.js.
- Edge deployment → Hono.
- Modern async-first → Koa or Fastify.

**Project structure patterns (unopinionated):**

**Simple:**
app.js
routes/
  users.js
  products.js
middleware/
  auth.js

**MVC-like:**
controllers/
  usersController.js
models/
  user.js
routes/
  users.js
middleware/
services/
utils/
app.js

**Feature-based:**
features/
  users/
    users.routes.js
    users.controller.js
    users.service.js
    users.model.js

**Common Express setup:**

import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import morgan from 'morgan';
import compression from 'compression';
import rateLimit from 'express-rate-limit';

const app = express();

// Security + perf
app.use(helmet());
app.use(compression());
app.use(cors({ origin: 'https://myapp.com' }));
app.use(morgan('combined'));
app.use(rateLimit({ windowMs: 15*60*1000, max: 100 }));

// Body parsing
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/users', usersRouter);
app.use('/api/products', productsRouter);

// Error handling
app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status || 500).json({ error: err.message });
});

app.listen(3000);

**Testing Express apps:**

import request from 'supertest';
import app from './app';

test('GET /users returns users', async () => {
  const response = await request(app).get('/users');
  expect(response.status).toBe(200);
  expect(response.body).toHaveProperty('users');
});

test('POST /users creates user', async () => {
  const response = await request(app)
    .post('/users')
    .send({ name: 'Anuruddh' });
  expect(response.status).toBe(201);
  expect(response.body.name).toBe('Anuruddh');
});

**Production checklist:**

1. Use helmet for security headers.
2. CORS properly configured.
3. Rate limiting enabled.
4. Body size limits.
5. HTTPS via load balancer.
6. Error handling middleware.
7. Request ID for tracing.
8. Structured logging.
9. Health check endpoint.
10. Graceful shutdown.
11. PM2 or container orchestration.
12. Monitoring (Sentry, Datadog).

**Future of Express:**

Express 5 (long awaited):
- Async handlers natively supported.
- Breaking changes minimal.
- Better error handling.

Will keep being popular because of ecosystem.

**Interview answer:**
"Express.js world's most popular Node.js web framework hai — TJ Holowaychuk ne 2010 me banaya, ab OpenJS Foundation maintain karti hai. Minimal, unopinionated hai — Node ke http module pe thin layer deta hai routing, middleware, aur response helpers ke saath but project structure enforce nahi karta. Teen characteristics explain karte hain popularity: (1) Minimalism — few dozen methods, learning curve easy; (2) Middleware-based composition — almost every feature (body parsing express.json, auth, logging morgan/pino-http, CORS, static files express.static, helmet security headers, compression gzip, rate limiting express-rate-limit) middleware function hai, server chaining middleware se compose karte hain; (3) Huge ecosystem — thousands of middlewares and integrations, plenty of examples/Stack Overflow answers available. Alternatives: Fastify modern aur faster (~3x speed, built-in JSON schema validation), Koa same author ka successor async/await cleaner handling ke saath, Nest.js opinionated class-based TypeScript decorators with DI (Angular-inspired, enterprise). Even naye projects me Express stick karte hain familiarity aur ecosystem ki wajah se, but Fastify aur Nest.js ka share badh raha hai. Use Express most Node web projects me (unless performance critical → Fastify, large enterprise → Nest.js, edge deployment → Hono). Production setup: helmet + cors + compression + morgan + rate-limit + body parsing + routes + error middleware stack standard hai."`,
    example: `import express from 'express';
const app = express();
app.get('/health', (req, res) => res.json({ ok: true }));
app.listen(3000, () => console.log('up'));`,
  },

  {
    question: "Middleware and request pipeline",
    difficulty: 'Medium',
    answer: `Middleware functions in Express have the signature (req, res, next). They can read or modify the request/response, end the response, or call next() to pass control to the next middleware in the chain.

The order you register matters — Express runs them in the order of app.use / route declarations.

Three kinds of middleware:
Application-level — attached with app.use. Runs for every matching route.
Route-level — attached in a route declaration: app.get('/', middleware, handler).
Error-handling — signature has 4 arguments (err, req, res, next). Express identifies these by arity.

Common built-ins / popular middlewares:
express.json() / express.urlencoded() — body parsing.
cors — enable CORS.
helmet — secure headers.
morgan / pino-http — logging.
compression — gzip responses.
express-rate-limit — rate limiting.

End the chain either with res.end/res.send/res.json or by calling next(err).`,
    hinglish: `Middleware Express ka dil hai — poora framework middleware composition pe based hai. Interview me specifically "middleware kya hai aur kaise work karta hai" aata hai.

**Middleware kya hai:**

Function with signature (req, res, next) jo:
- Request/response object pe access deti hai.
- Request modify kar sakti hai (headers, body).
- Response send kar sakti hai.
- next() call karke chain continue kar sakti hai.
- Error pass kar sakti hai (next(err)).

**Signature:**

function myMiddleware(req, res, next) {
  // Do something
  next(); // Pass control to next middleware
}

**Request pipeline:**

\`\`\`
Request → [MW1] → [MW2] → [MW3] → [Handler] → Response
            ↓       ↓       ↓
           next()  next()  next()
\`\`\`

Request har middleware se pass hoti hai jab tak response send nahi hoti ya chain end nahi hoti.

**Middleware kya kar sakti hai:**

**1. Read/modify req/res:**

app.use((req, res, next) => {
  req.user = { id: 1 }; // attach data
  res.setHeader('X-Powered', 'MyApp');
  next();
});

**2. End response early:**

app.use((req, res, next) => {
  if (!req.headers.authorization) {
    return res.status(401).send('Unauthorized');
  }
  next();
});

**3. Async operations:**

app.use(async (req, res, next) => {
  try {
    const user = await getUserFromToken(req.headers.authorization);
    req.user = user;
    next();
  } catch (err) {
    next(err); // pass to error middleware
  }
});

**4. Logging:**

app.use((req, res, next) => {
  console.log(\`\${req.method} \${req.url}\`);
  next();
});

**5. Delay/rate limit:**

app.use((req, res, next) => {
  if (tooManyRequests(req.ip)) {
    return res.status(429).send('Too many requests');
  }
  next();
});

**Order matters critically:**

Middleware runs in registration order:

app.use(middleware1); // runs first
app.use(middleware2); // runs second
app.use(middleware3); // runs third

app.get('/users', (req, res) => {
  // runs after all above
  res.json({});
});

**Example — wrong order:**

// BAD
app.get('/users', handler);
app.use(express.json()); // too late! req.body undefined in handler

// GOOD
app.use(express.json()); // first
app.get('/users', handler); // then routes

**Three types of middleware:**

**1. Application-level:**

Attached with app.use() — runs for every matching request:

app.use(helmet()); // every request
app.use(cors()); // every request
app.use('/api', apiRouter); // only /api/* routes

**With path:**
app.use('/admin', adminMiddleware); // only /admin/*

**2. Route-level:**

In route declaration:

app.get('/profile', isAuthenticated, (req, res) => {
  res.send('Profile');
});

// Multiple middleware
app.post('/admin/users',
  isAuthenticated,
  isAdmin,
  validateUserInput,
  createUser
);

**3. Error-handling middleware:**

Four arguments (err, req, res, next):

app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status || 500).json({
    error: err.message,
  });
});

**Important:** Express detects error middleware by arity (4 params).

Three parameters = regular. Four = error handler.

**Register LAST:**

app.use(express.json());
app.use('/api/users', usersRouter);

// Error handler LAST
app.use((err, req, res, next) => {
  // handles all errors
});

**Flow with errors:**

**Sync error:**
app.get('/', (req, res) => {
  throw new Error('Boom');
  // Express catches, calls error middleware
});

**Async error (Express 4):**
app.get('/', async (req, res, next) => {
  try {
    const data = await asyncOp();
    res.json(data);
  } catch (err) {
    next(err); // MUST manually
  }
});

**Async error (Express 5):**
app.get('/', async (req, res) => {
  const data = await asyncOp(); // automatic catch
  res.json(data);
});

Or use express-async-errors in Express 4:
import 'express-async-errors';

**Common middleware ecosystem:**

**Built-in:**
- express.json() — parse JSON body.
- express.urlencoded() — parse form data.
- express.raw() — raw body.
- express.text() — text body.
- express.static(dir) — serve static files.

**Third-party popular:**

**Security:**
- helmet — security headers.
- cors — CORS.
- express-rate-limit — rate limiting.
- helmet-csp — CSP.

**Logging:**
- morgan — HTTP request logging.
- pino-http — structured logging.

**Body/upload:**
- multer — file uploads.
- body-parser (older, now built-in).

**Compression/perf:**
- compression — gzip.
- response-time — timing header.

**Auth:**
- passport — authentication strategies.
- express-jwt — JWT verification.
- express-session — sessions.

**Utility:**
- cookie-parser — parse cookies.
- method-override — PUT/DELETE in forms.
- express-validator — validation.

**Writing custom middleware:**

**1. Request logger:**

const requestLogger = (req, res, next) => {
  const start = Date.now();
  res.on('finish', () => {
    const duration = Date.now() - start;
    console.log(\`\${req.method} \${req.url} \${res.statusCode} \${duration}ms\`);
  });
  next();
};

app.use(requestLogger);

**2. Authentication:**

const requireAuth = async (req, res, next) => {
  const token = req.headers.authorization?.replace('Bearer ', '');
  if (!token) {
    return res.status(401).send('No token');
  }

  try {
    const user = await verifyToken(token);
    req.user = user;
    next();
  } catch (err) {
    res.status(401).send('Invalid token');
  }
};

app.get('/profile', requireAuth, (req, res) => {
  res.json(req.user);
});

**3. Role check:**

const requireRole = (role) => (req, res, next) => {
  if (!req.user) return res.status(401).send('Not authenticated');
  if (req.user.role !== role) return res.status(403).send('Forbidden');
  next();
};

app.delete('/users/:id',
  requireAuth,
  requireRole('admin'),
  deleteUser
);

**4. Request ID:**

import { v4 as uuidv4 } from 'uuid';

const requestId = (req, res, next) => {
  req.id = req.headers['x-request-id'] || uuidv4();
  res.setHeader('x-request-id', req.id);
  next();
};

**5. Response time:**

const responseTime = (req, res, next) => {
  const start = process.hrtime();
  res.on('finish', () => {
    const [sec, ns] = process.hrtime(start);
    const ms = sec * 1000 + ns / 1e6;
    console.log(\`Took \${ms.toFixed(2)}ms\`);
  });
  next();
};

**Middleware patterns:**

**1. Factory pattern (configurable):**

const createLimiter = (options) => (req, res, next) => {
  if (checkLimit(req.ip, options)) {
    return res.status(429).send('Too many');
  }
  next();
};

app.use(createLimiter({ window: 60000, max: 100 }));
app.use('/login', createLimiter({ window: 60000, max: 5 }));

**2. Conditional:**

const skipInDev = (middleware) => (req, res, next) => {
  if (process.env.NODE_ENV === 'development') {
    return next();
  }
  return middleware(req, res, next);
};

app.use(skipInDev(rateLimit()));

**3. Compose:**

const compose = (...middlewares) => {
  return (req, res, next) => {
    let i = 0;
    const dispatch = (err) => {
      if (err) return next(err);
      if (i >= middlewares.length) return next();
      const mw = middlewares[i++];
      mw(req, res, dispatch);
    };
    dispatch();
  };
};

const auth = compose(requireAuth, loadPermissions, logAccess);
app.use(auth);

**4. Response transformation:**

const addTimestamp = (req, res, next) => {
  const originalJson = res.json.bind(res);
  res.json = (data) => {
    return originalJson({
      ...data,
      timestamp: new Date().toISOString(),
    });
  };
  next();
};

**Debugging middleware:**

Trace execution:

app.use((req, res, next) => {
  console.log('Before:', req.url);
  next();
  console.log('After:', req.url); // Note: async nature
});

Actually: async nature means "after" runs before response usually.

Better:
res.on('finish', () => {
  console.log('Response sent:', req.url);
});

**Middleware vs route handler:**

Route handler = final middleware that sends response.

app.get('/users', handler); // handler is last middleware

**Common mistakes:**

**1. Not calling next():**
app.use((req, res, next) => {
  console.log('Hello');
  // Forgot next() — request hangs
});

Fix: Always next() or send response.

**2. next() + send:**
app.use((req, res, next) => {
  res.send('response');
  next(); // Double response — error!
});

Fix: Either send or next, not both.

**3. Wrong order:**
Rate limit after body parse = parsed body counts toward limit.

**4. Async errors not handled:**
app.get('/', async (req, res) => {
  const data = await risky();
  res.json(data);
  // If risky() throws, Express doesn't know
});

Fix: try/catch + next(err), or express-async-errors.

**5. Error middleware placement:**
app.use(errorHandler);
app.use(express.json()); // JSON errors after handler = not caught

Fix: Error handler LAST.

**6. Not using path properly:**
app.use('/api', middleware); // only /api/*

app.use(middleware); // all paths

**7. Modifying req too aggressively:**
Overwriting Express built-ins = weird bugs.

Fix: Namespace your additions: req.app = {}.

**Interview answer:**
"Middleware Express ka core abstraction hai — functions with signature (req, res, next). Request/response modify kar sakti hain (headers attach karna, body parse, user authenticate), response end kar sakti hain (res.send/json), ya next() call karke chain continue kar sakti hain. Order jahan register karo wahi runs order — app.use/route declarations sequence me chalti hain, isliye express.json() routes se pehle ya helmet security headers top pe hone chahiye. Three kinds: (1) Application-level — app.use(middleware) ya app.use(path, middleware) — every matching request pe runs; (2) Route-level — route declaration me inline: app.get('/profile', requireAuth, handler) ya multiple middleware array me; (3) Error-handling — signature 4 arguments (err, req, res, next) — Express arity se detect karta hai (3 params regular, 4 error), register LAST karo saari middleware chain ke baad, errors sync me throw ya async me next(err) se forward karo. Common built-ins/popular middlewares: express.json body parsing, express.urlencoded forms, express.static static files, cors CORS enable, helmet security headers (CSP, HSTS, X-Frame-Options), morgan HTTP logging (pino-http prod structured), compression gzip, express-rate-limit rate limiting, multer file uploads (multipart), express-session sessions, passport auth strategies. End the chain either with res.end/res.send/res.json ya next(err) calling. Custom middleware patterns: factory (configurable options), conditional (skipInDev), compose (combine multiple), response transformation (wrap res.json). Common mistakes: not calling next() (request hangs), double response (next + res.send both), async errors not caught (try/catch + next(err) ya express-async-errors library), error handler wrong placement."`,
    example: `app.use(express.json());
app.use(cors());
app.use(morgan('dev'));

app.get('/', (req, res) => res.send('hi'));

// Error-handling (last)
app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status || 500).json({ error: err.message });
});`,
  },

  {
    question: "Routing and Router",
    difficulty: 'Medium',
    answer: `Express supports HTTP method routing (app.get, app.post, app.put, app.delete, app.patch, app.all) plus parameterised paths.

Route params are declared with : and read from req.params. Query strings come in req.query, body in req.body (after a body parser).

For organisation, group related routes in an express.Router(). You can then mount the router at a base path with app.use('/api/users', usersRouter). This keeps each resource's routes together and makes testing cleaner.

Advanced: route parameters support regex-like patterns via express's path-to-regexp, and wildcard paths with * for catch-alls.`,
    hinglish: `Routing Express ka core feature hai — kaunsi URL + HTTP method pe kya handler run ho. Interview me specifically "routing kaise organize karte ho" aata hai.

**Basic routing:**

HTTP methods me handlers define karte hain:

app.get('/', (req, res) => res.send('Home'));
app.post('/users', (req, res) => res.send('Created'));
app.put('/users/:id', (req, res) => res.send('Updated'));
app.delete('/users/:id', (req, res) => res.send('Deleted'));
app.patch('/users/:id', (req, res) => res.send('Patched'));

**All methods:**

app.all('/admin', (req, res) => {
  // runs for ANY method on /admin
});

**app.route() — grouping by path:**

app.route('/users')
  .get(listUsers)
  .post(createUser);

app.route('/users/:id')
  .get(getUser)
  .put(updateUser)
  .delete(deleteUser);

Cleaner than repeating path.

**Route parameters (:name):**

Dynamic path segments:

app.get('/users/:id', (req, res) => {
  console.log(req.params.id); // '42'
  res.send(\`User \${req.params.id}\`);
});

**Multiple params:**

app.get('/users/:userId/posts/:postId', (req, res) => {
  const { userId, postId } = req.params;
  // ...
});

**Optional params (Express 4 path-to-regexp):**

app.get('/users/:id?', (req, res) => {
  if (req.params.id) {
    // specific user
  } else {
    // all users
  }
});

**Regex patterns:**

app.get('/users/:id(\\\\d+)', (req, res) => {
  // id must be digits
});

**Wildcards:**

app.get('*', (req, res) => {
  res.status(404).send('Not found');
});

Catch-all — register LAST.

**Route data sources:**

**1. URL params (:id):**
GET /users/42
req.params.id === '42'

**2. Query string:**
GET /users?active=true&sort=name
req.query.active === 'true'
req.query.sort === 'name'

**3. Request body:**
POST /users
Body: { "name": "Anuruddh" }

Needs body parser:
app.use(express.json());

Then:
req.body.name === 'Anuruddh'

**4. Headers:**
req.headers['user-agent']
req.get('user-agent') // helper

**5. Cookies:**

Needs cookie-parser:
import cookieParser from 'cookie-parser';
app.use(cookieParser());

req.cookies.sessionId

**Response methods:**

**1. res.send():**

res.send('Hello');            // text
res.send({ user: 'A' });     // JSON (auto)
res.send(buffer);              // binary
res.send(200);                 // DEPRECATED (use status)

**2. res.json():**

res.json({ users: [] });
res.status(201).json({ created: true });

**3. res.status():**

res.status(201).send();
res.status(404).json({ error: 'Not found' });

**4. res.sendStatus():**

res.sendStatus(404);  // sends "Not Found" status + text

**5. res.redirect():**

res.redirect('/login');
res.redirect(301, '/permanent-url');

**6. res.render():**

res.render('template', { name: 'A' });

For template engines.

**7. res.sendFile():**

res.sendFile('/absolute/path/file.pdf');

**8. res.download():**

res.download('/path/file.pdf', 'custom-name.pdf');

**9. res.setHeader():**

res.setHeader('X-Custom', 'value');

**Chaining:**

res.status(201).setHeader('Location', '/users/42').json({ id: 42 });

**express.Router() — modular routing:**

For organization, group related routes:

// routes/users.js
import { Router } from 'express';

const router = Router();

router.get('/', listUsers);
router.get('/:id', getUser);
router.post('/', createUser);
router.put('/:id', updateUser);
router.delete('/:id', deleteUser);

export default router;

// app.js
import usersRouter from './routes/users.js';

app.use('/api/users', usersRouter);

Now:
GET /api/users → listUsers
GET /api/users/42 → getUser
POST /api/users → createUser

**Router benefits:**

- Modular code.
- Clean separation.
- Easy testing.
- Multiple mounts possible.
- Middleware isolation.

**Router-level middleware:**

router.use((req, res, next) => {
  console.log('Users router middleware');
  next();
});

router.get('/', listUsers);

Only runs for routes under this router.

**Nested routers:**

// routes/users.js
router.use('/:userId/posts', postsRouter);

// Means:
// GET /users/42/posts → postsRouter handles

// posts router can access userId via req.params.userId

Enable mergeParams:
const postsRouter = Router({ mergeParams: true });
postsRouter.get('/', (req, res) => {
  console.log(req.params.userId); // accessible
});

**Route structure patterns:**

**Pattern 1 — All in app.js:**

app.get('/users', ...);
app.post('/users', ...);
// ...

Simple but doesn't scale.

**Pattern 2 — Routes folder:**

routes/
  index.js
  users.js
  products.js
  orders.js

app.use('/api/users', require('./routes/users'));
app.use('/api/products', require('./routes/products'));

**Pattern 3 — Feature-based:**

features/
  users/
    users.routes.js
    users.controller.js
    users.service.js
    users.model.js
  products/
    products.routes.js
    products.controller.js

Each feature self-contained.

**Pattern 4 — MVC:**

controllers/
  usersController.js
routes/
  users.js
models/
  user.js

Separate concerns.

**Advanced routing:**

**1. Named captures:**

app.get('/flights/:from-:to', (req, res) => {
  console.log(req.params.from, req.params.to);
});

GET /flights/LAX-NYC
// from: 'LAX', to: 'NYC'

**2. Multiple handlers:**

app.get('/users', [
  requireAuth,
  rateLimit,
  logAccess,
  listUsers
]);

Or:
app.get('/users', requireAuth, rateLimit, logAccess, listUsers);

**3. Route arrays:**

app.get(['/products', '/items'], listProducts);

Same handler for multiple paths.

**4. Catch-all for SPA:**

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public/index.html'));
});

Serves index.html for all unmatched routes — client-side routing.

**5. Route prefix with regex:**

app.use('/api/v:version(\\\\d+)', apiRouter);

// Matches /api/v1, /api/v2, etc.

**Order matters:**

Express matches routes in registration order:

app.get('/users/:id', handler1);
app.get('/users/new', handler2);

GET /users/new → handler1 (because 'new' matches :id)

Fix — more specific first:
app.get('/users/new', handler2);
app.get('/users/:id', handler1);

**HTTP methods full list:**

- GET — retrieve.
- POST — create.
- PUT — replace (full update).
- PATCH — partial update.
- DELETE — delete.
- HEAD — like GET without body.
- OPTIONS — CORS preflight.
- app.all — any method.

**Modern app structure example:**

\`\`\`
src/
  app.js              // Express setup
  routes/
    index.js          // Combines all routers
    users.js
    products.js
    auth.js
  middleware/
    auth.js
    errorHandler.js
    requestLogger.js
  controllers/
    usersController.js
    productsController.js
  services/
    userService.js
    productService.js
  models/
    User.js
    Product.js
  config/
    index.js
\`\`\`

**routes/index.js:**
import { Router } from 'express';
import usersRouter from './users.js';
import productsRouter from './products.js';
import authRouter from './auth.js';

const router = Router();

router.use('/users', usersRouter);
router.use('/products', productsRouter);
router.use('/auth', authRouter);

export default router;

**app.js:**
import express from 'express';
import routes from './routes/index.js';

const app = express();
app.use(express.json());
app.use('/api', routes);

**REST conventions:**

Standard resource routing:

GET    /users         → list
POST   /users         → create
GET    /users/:id     → get one
PUT    /users/:id     → replace
PATCH  /users/:id     → partial update
DELETE /users/:id     → delete

Nested resources:
GET /users/:userId/posts → user's posts
POST /users/:userId/posts → create post for user

**Testing routes:**

import request from 'supertest';
import app from './app';

describe('GET /users/:id', () => {
  test('returns user', async () => {
    const res = await request(app).get('/users/42');
    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty('id', 42);
  });

  test('404 for missing', async () => {
    const res = await request(app).get('/users/999');
    expect(res.status).toBe(404);
  });
});

**Common mistakes:**

**1. Route order:**
Specific routes after generic.

**2. Not using Router:**
All routes in app.js = unmaintainable.

**3. Missing body parser:**
express.json() not registered = req.body undefined.

**4. Hardcoded URLs:**
Routes scattered across code.

Fix: Constants or route builder.

**5. No validation:**
req.params.id used directly in DB = security issue.

Fix: Validate (zod schema).

**6. Mixing concerns:**
Business logic in route handler = untestable.

Fix: Controllers call services.

**7. Not handling 404:**
Final catch-all missing.

Fix: Last app.use for 404.

**Interview answer:**
"Express HTTP method routing support karta hai — app.get, app.post, app.put, app.delete, app.patch, app.all — plus parameterized paths (:id dynamic segments). Route params : se declare hote hain aur req.params se read (req.params.id), query string req.query (?active=true → req.query.active), body req.body (express.json() body parser ke baad), cookies req.cookies (cookie-parser needed), headers req.get() ya req.headers. Response helpers: res.send (auto type detection), res.json (JSON response), res.status(code) chain, res.redirect, res.sendFile, res.download. Organisation ke liye express.Router() banao — modular routers, fir app.use('/api/users', usersRouter) se mount karo at base path. Benefits: clean separation, easy testing, multiple mounts possible, router-level middleware isolation (router.use only for that router's routes). Nested routers possible via router.use with mergeParams option (parent params accessible). Modern pattern: feature-based structure (users/users.routes.js, users.controller.js, users.service.js, users.model.js) ya traditional MVC (controllers/routes/models). REST conventions: GET /users list, POST /users create, GET /users/:id read, PUT /users/:id replace, PATCH partial update, DELETE. Advanced: path-to-regexp patterns (regex constraints like /users/:id(\\\\d+)), wildcards (* catch-all for SPA serving index.html), multiple handlers array me (middleware + final handler), route arrays (same handler multiple paths), optional params (:id?). Order matters critically — specific routes pehle, generic baad me (/users/new before /users/:id). Testing: supertest + request(app).get('/users/42') + expect(response.status).toBe(200)."`,
    example: `import { Router } from 'express';
const users = Router();
users.get('/', listUsers);
users.get('/:id', getUser);
users.post('/', createUser);
users.patch('/:id', updateUser);

app.use('/api/users', users);
// GET /api/users/42 → req.params.id === '42'`,
  },

  {
    question: "Error handling in Express",
    difficulty: 'Medium',
    answer: `Express has a specific pattern for errors. A middleware with four parameters (err, req, res, next) is treated as error-handling middleware. Register it last so it catches errors from all previous middlewares.

Inside your handlers, pass errors to next():
Sync code — throw inside a sync handler is caught automatically.
Async code — you must call next(err) manually, or use a wrapper like express-async-errors so thrown async errors flow to the error middleware.

Good patterns:
Normalise errors — create a small ApiError class with statusCode and message, throw that, and the error middleware formats the response.
Log with correlation ids (requestId) and a structured logger (pino).
Don't leak stack traces or internal messages in production — return a generic message, log the details.`,
    hinglish: `Error handling production Express apps me critical hai — unhandled errors app crash kar sakte hain, bad UX de sakte hain, security info leak kar sakte hain. Interview me specifically "errors kaise handle karte ho Express me" aata hai.

**Express error handling pattern:**

Special middleware with 4 arguments:

app.use((err, req, res, next) => {
  // Error handling logic
});

**Express identifies by arity:**
- 3 args (req, res, next) = regular middleware.
- 4 args (err, req, res, next) = error middleware.

**Must register LAST:**

app.use(express.json());
app.use('/api/users', usersRouter);
app.use('/api/products', productsRouter);

// Error handler LAST
app.use((err, req, res, next) => {
  // handles all errors
});

Kyun: Only handles errors from previously registered middleware.

**Catching errors:**

**Sync errors — automatic:**

app.get('/', (req, res) => {
  throw new Error('Boom');
  // Express catches this automatically
});

Express wraps route handlers in try/catch.

**Async errors — Express 4:**

**Problem:**
app.get('/', async (req, res) => {
  const data = await asyncOp();
  // If throws, Express 4 doesn't catch!
  res.json(data);
});

Promise rejection not caught by Express 4.

**Fix 1 — try/catch + next(err):**

app.get('/', async (req, res, next) => {
  try {
    const data = await asyncOp();
    res.json(data);
  } catch (err) {
    next(err); // forward to error middleware
  }
});

**Fix 2 — async wrapper:**

const asyncHandler = (fn) => (req, res, next) =>
  Promise.resolve(fn(req, res, next)).catch(next);

app.get('/', asyncHandler(async (req, res) => {
  const data = await asyncOp();
  res.json(data);
}));

**Fix 3 — express-async-errors:**

Package that patches Express:

import 'express-async-errors';

app.get('/', async (req, res) => {
  const data = await asyncOp();
  res.json(data);
  // Async throws now caught automatically
});

Import once at top — patches globally.

**Express 5 — native async:**

Express 5 (beta 2024) automatically handles async errors.

No patching needed.

**Custom error classes:**

Normalize errors with structured classes:

class ApiError extends Error {
  constructor(message, statusCode = 500, code) {
    super(message);
    this.name = this.constructor.name;
    this.statusCode = statusCode;
    this.code = code;
    Error.captureStackTrace(this, this.constructor);
  }
}

class ValidationError extends ApiError {
  constructor(message, details) {
    super(message, 400, 'VALIDATION_ERROR');
    this.details = details;
  }
}

class NotFoundError extends ApiError {
  constructor(resource) {
    super(\`\${resource} not found\`, 404, 'NOT_FOUND');
  }
}

class UnauthorizedError extends ApiError {
  constructor(message = 'Unauthorized') {
    super(message, 401, 'UNAUTHORIZED');
  }
}

class ForbiddenError extends ApiError {
  constructor(message = 'Forbidden') {
    super(message, 403, 'FORBIDDEN');
  }
}

class ConflictError extends ApiError {
  constructor(message) {
    super(message, 409, 'CONFLICT');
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

app.get('/users/:id', asyncHandler(async (req, res) => {
  const user = await getUser(req.params.id);
  res.json(user);
}));

**Error middleware — structured:**

app.use((err, req, res, next) => {
  // Log the error
  logger.error({
    err,
    req: {
      method: req.method,
      url: req.url,
      body: req.body,
      user: req.user?.id,
    },
  });

  // Known errors — send proper response
  if (err instanceof ApiError) {
    return res.status(err.statusCode).json({
      error: {
        code: err.code,
        message: err.message,
        details: err.details,
      },
    });
  }

  // Validation errors from zod
  if (err.name === 'ZodError') {
    return res.status(400).json({
      error: {
        code: 'VALIDATION_ERROR',
        message: 'Invalid input',
        details: err.errors,
      },
    });
  }

  // Unknown error — generic response (don't leak internals)
  const message = process.env.NODE_ENV === 'production'
    ? 'Internal server error'
    : err.message;

  res.status(err.statusCode || 500).json({
    error: {
      code: 'INTERNAL_ERROR',
      message,
    },
  });
});

**Request correlation — request ID:**

Track errors across logs:

import { v4 as uuidv4 } from 'uuid';

app.use((req, res, next) => {
  req.id = req.headers['x-request-id'] || uuidv4();
  res.setHeader('x-request-id', req.id);
  next();
});

Logger includes requestId:
logger.error({ requestId: req.id, err });

**404 handler:**

Add before error middleware:

// After all routes
app.use((req, res, next) => {
  const err = new NotFoundError(\`Route \${req.method} \${req.url}\`);
  next(err);
});

// Error middleware
app.use((err, req, res, next) => {
  // handles 404 + other errors
});

**Validation errors:**

**zod integration:**

import { z } from 'zod';

const createUserSchema = z.object({
  email: z.string().email(),
  name: z.string().min(2).max(100),
  age: z.number().int().min(13),
});

app.post('/users', asyncHandler(async (req, res) => {
  const data = createUserSchema.parse(req.body);
  const user = await createUser(data);
  res.status(201).json(user);
}));

// Error middleware handles ZodError
app.use((err, req, res, next) => {
  if (err instanceof z.ZodError) {
    return res.status(400).json({
      error: 'Validation failed',
      details: err.errors.map(e => ({
        field: e.path.join('.'),
        message: e.message,
      })),
    });
  }
  // ...
});

**express-validator alternative:**

import { body, validationResult } from 'express-validator';

app.post('/users',
  body('email').isEmail(),
  body('age').isInt({ min: 13 }),
  (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    // ...
  }
);

**Database errors:**

Specific handling for DB errors:

app.use((err, req, res, next) => {
  // Prisma errors
  if (err.code === 'P2002') {
    return res.status(409).json({
      error: { code: 'DUPLICATE', message: 'Record exists' },
    });
  }

  // PostgreSQL unique constraint
  if (err.code === '23505') {
    return res.status(409).json({
      error: { code: 'DUPLICATE', message: 'Duplicate entry' },
    });
  }

  // MongoDB duplicate key
  if (err.code === 11000) {
    return res.status(409).json({
      error: { code: 'DUPLICATE', message: 'Record exists' },
    });
  }

  next(err);
});

**Logging with context:**

import pino from 'pino';

const logger = pino({
  level: process.env.LOG_LEVEL || 'info',
  redact: ['req.headers.authorization', 'req.body.password'],
});

app.use((err, req, res, next) => {
  logger.error({
    err: {
      message: err.message,
      stack: err.stack,
      code: err.code,
    },
    req: {
      id: req.id,
      method: req.method,
      url: req.url,
      ip: req.ip,
      headers: req.headers,
    },
    user: req.user?.id,
  }, 'Request failed');

  // Respond to client
  // ...
});

**Monitoring with Sentry:**

import * as Sentry from '@sentry/node';

Sentry.init({
  dsn: process.env.SENTRY_DSN,
  environment: process.env.NODE_ENV,
  tracesSampleRate: 1.0,
});

// Request handler (first)
app.use(Sentry.Handlers.requestHandler());

// Routes...
app.use('/api', routes);

// Error handler (before your error middleware)
app.use(Sentry.Handlers.errorHandler());

// Your error middleware
app.use((err, req, res, next) => {
  // Sentry already captured
  // Send response
});

**Production vs development responses:**

const errorHandler = (err, req, res, next) => {
  const isProd = process.env.NODE_ENV === 'production';

  const statusCode = err.statusCode || 500;
  const response = {
    error: {
      code: err.code || 'INTERNAL_ERROR',
      message: isProd && statusCode === 500
        ? 'Internal server error'
        : err.message,
    },
  };

  if (!isProd) {
    response.error.stack = err.stack;
    response.error.details = err.details;
  }

  res.status(statusCode).json(response);
};

**Different error responses by content type:**

if (req.accepts('html')) {
  return res.status(err.statusCode).render('error', { err });
}
if (req.accepts('json')) {
  return res.status(err.statusCode).json({ error: err.message });
}
res.status(err.statusCode).type('txt').send(err.message);

**Common patterns:**

**1. Try/catch in service, not route:**

// service
async function getUser(id) {
  const user = await db.find(id);
  if (!user) throw new NotFoundError('User');
  return user;
}

// route
app.get('/users/:id', asyncHandler(async (req, res) => {
  const user = await getUser(req.params.id);
  res.json(user);
}));

**2. Centralized error creation:**

// errors.js
export const notFound = (resource) => {
  throw new NotFoundError(resource);
};

// usage
if (!user) notFound('User');

**3. Promise chains:**

app.get('/users', (req, res, next) => {
  getUser()
    .then(user => res.json(user))
    .catch(next);
});

**4. Multiple error types:**

try {
  // ...
} catch (err) {
  if (err instanceof NetworkError) {
    // Retry
  } else if (err instanceof ValidationError) {
    next(err);
  } else {
    // Log and crash
    throw err;
  }
}

**Testing error handlers:**

test('returns 404 for missing user', async () => {
  const res = await request(app).get('/users/999');
  expect(res.status).toBe(404);
  expect(res.body.error.code).toBe('NOT_FOUND');
});

test('returns 400 for invalid input', async () => {
  const res = await request(app)
    .post('/users')
    .send({ email: 'invalid' });
  expect(res.status).toBe(400);
  expect(res.body.error.code).toBe('VALIDATION_ERROR');
});

**Graceful shutdown on errors:**

process.on('uncaughtException', (err) => {
  logger.fatal({ err }, 'Uncaught exception');

  // Try to send response for in-flight requests
  server.close(() => {
    process.exit(1);
  });

  // Force exit after timeout
  setTimeout(() => process.exit(1), 10000).unref();
});

process.on('unhandledRejection', (reason, promise) => {
  logger.fatal({ reason }, 'Unhandled rejection');
  // Similar handling
});

**Common mistakes:**

**1. Not handling async errors:**
Express 4 me manually try/catch ya express-async-errors use karo.

**2. Leaking internals:**
res.json({ stack: err.stack }) in production.

**3. Wrong order:**
Error handler before routes = never called.

**4. Returning error objects:**
Instead of throwing — confusing.

**5. No logging:**
Error happens but nobody knows.

**6. Logging sensitive data:**
Passwords, tokens in error context.

**7. Not distinguishing errors:**
All errors = 500. Lose information.

**8. Over-catching:**
Every try/catch swallows errors = debugging nightmare.

**9. Not using custom classes:**
err.message string checks = brittle.

**10. Express 4 async pitfall:**
Not using express-async-errors or wrapper.

**Interview answer:**
"Express ka error handling pattern specific hai — middleware with 4 arguments (err, req, res, next) error handler treat hoti hai, aur Express arity se detect karta hai (3 regular, 4 error). Last me register karo saari routes/middleware ke baad taaki previous se errors catch kare. Inside handlers me: sync errors Express automatically catch karta hai (throw inside sync handler works), async errors Express 4 me NOT caught — manual next(err) karo try/catch me ya express-async-errors library import karo (patches globally), Express 5 beta me async natively handled. Patterns: (1) Normalize errors with custom ApiError class (statusCode, code, message properties) — extend karo ValidationError (400), NotFoundError (404), UnauthorizedError (401), ForbiddenError (403), ConflictError (409); service layer me throw karo (if (!user) throw new NotFoundError('User')), route handlers thin rakho (asyncHandler wrapper); (2) Error middleware log + structured response — logger (pino with redaction for passwords/tokens), include requestId correlation across logs, response me { error: { code, message, details } } standard shape. (3) Production vs dev: production me stack trace mat leak karo (generic 'Internal server error' for 500s), dev me full details for debugging. (4) Specific error type handling: ZodError → 400 with validation details, Prisma P2002 / PostgreSQL 23505 / MongoDB 11000 duplicate → 409 Conflict. (5) 404 handler add karo routes ke baad (unmatched routes). (6) Sentry/Datadog monitoring integration — unhandled errors captured with stack traces, breadcrumbs, release info. (7) Graceful shutdown on uncaughtException/unhandledRejection — server.close() + exit with timeout fallback. Common gotchas: async errors Express 4 me manual handling needed, internals leak production me, wrong middleware order, over-catching (swallow debugging info), no logging (silent failures)."`,
    example: `class ApiError extends Error {
  constructor(msg, status = 500) { super(msg); this.status = status; }
}

// Async handler with next(err)
app.get('/users/:id', async (req, res, next) => {
  try {
    const u = await db.find(req.params.id);
    if (!u) throw new ApiError('Not found', 404);
    res.json(u);
  } catch (e) { next(e); }
});

// Error middleware (last)
app.use((err, req, res, next) => {
  const status = err.status || 500;
  res.status(status).json({ error: status === 500 ? 'Internal error' : err.message });
});`,
  },

  {
    question: "CORS and preflight",
    difficulty: 'Medium',
    answer: `CORS (Cross-Origin Resource Sharing) is a browser security feature. When a browser makes a request from one origin to a different origin (different scheme/host/port), it checks that the target server has explicitly allowed the request via CORS headers.

For simple requests (GET/HEAD/POST with safe headers), the browser sends the request with an Origin header; the server responds with Access-Control-Allow-Origin.

For "non-simple" requests (PUT, DELETE, custom headers, non-standard content types), the browser first sends an OPTIONS preflight. The server must respond with allowed methods, headers and origins before the real request fires.

With Express, the cors middleware handles this for you: set origin, methods, allowedHeaders, credentials (if cookies/auth headers are shared).

Key gotchas:
Setting Access-Control-Allow-Origin: * does not work with credentials: true — browsers reject that combination. Use a specific origin.
Credentials require Access-Control-Allow-Credentials: true on the server and credentials: 'include' on the client.`,
    hinglish: `CORS web development ka common pain point hai — har frontend developer ne "CORS error" dekha hai. Interview me specifically "CORS kya hai aur kaise handle karte ho" aata hai.

**CORS kya hai:**

Cross-Origin Resource Sharing — browser security feature.

Same-Origin Policy (SOP):
Default se browser restrict karta hai JavaScript ko different origin ke resources access karne se.

**Origin definition:**

Origin = scheme + host + port

https://example.com      ← origin
https://example.com:8080 ← different origin (port)
http://example.com       ← different origin (scheme)
https://sub.example.com  ← different origin (host)

**Why SOP exists:**

Imagine you're logged into bank.com. Attacker.com loads malicious JS. Without SOP, that JS could:
- Make requests to bank.com (with your cookies).
- Read sensitive data.
- Transfer money.

SOP blocks this — JS from attacker.com can't read bank.com responses.

**Problem — legitimate cross-origin:**

Modern apps need cross-origin:
- React app on localhost:3000 calling API on localhost:5000.
- SPA on app.example.com calling api.example.com.
- Third-party embeds.

**CORS = SOP exception:**

Server explicitly allows specific cross-origin access via response headers.

**Simple requests:**

Request doesn't need preflight:
- Methods: GET, HEAD, POST (only these).
- Content-Type: application/x-www-form-urlencoded, multipart/form-data, text/plain (only these).
- No custom headers.

Flow:
1. Browser sends request with Origin header.
2. Server responds with Access-Control-Allow-Origin.
3. Browser checks — allowed? Return response to JS. Not allowed? Block.

Request:
GET /api/users HTTP/1.1
Host: api.example.com
Origin: https://app.example.com

Response:
HTTP/1.1 200 OK
Access-Control-Allow-Origin: https://app.example.com
Content-Type: application/json

{ "users": [] }

**Non-simple requests — preflight:**

Request triggers preflight:
- Method: PUT, DELETE, PATCH.
- Custom headers (Authorization, X-Custom).
- Content-Type: application/json.

Flow:
1. Browser sends OPTIONS preflight first.
2. Server responds with allowed methods/headers/origins.
3. If allowed, browser sends actual request.
4. Server responds normally with CORS headers.

Preflight OPTIONS:
OPTIONS /api/users HTTP/1.1
Host: api.example.com
Origin: https://app.example.com
Access-Control-Request-Method: PUT
Access-Control-Request-Headers: Content-Type, Authorization

Preflight response:
HTTP/1.1 204 No Content
Access-Control-Allow-Origin: https://app.example.com
Access-Control-Allow-Methods: GET, POST, PUT, DELETE
Access-Control-Allow-Headers: Content-Type, Authorization
Access-Control-Max-Age: 86400

Then actual request fires.

**Max-Age — caching preflight:**

Access-Control-Max-Age: 86400  // 24 hours

Browser caches preflight response — doesn't repeat OPTIONS for same request pattern.

**Credentials (cookies, auth headers):**

By default, CORS requests DON'T include cookies or auth:

fetch('https://api.example.com/users'); // no cookies sent

To include:
fetch('https://api.example.com/users', {
  credentials: 'include',  // include cookies
});

Server MUST respond with:
Access-Control-Allow-Credentials: true

AND specific origin (not *):
Access-Control-Allow-Origin: https://app.example.com

Browser rejects * + credentials.

**Express CORS middleware:**

Use cors package:

npm install cors

**Basic — allow all:**

import cors from 'cors';

app.use(cors()); // Access-Control-Allow-Origin: *

Simple but insecure for production.

**Specific origins:**

app.use(cors({
  origin: 'https://app.example.com',
}));

**Multiple origins:**

app.use(cors({
  origin: ['https://app.example.com', 'https://admin.example.com'],
}));

**Dynamic origin check:**

const allowedOrigins = ['https://app.example.com', 'http://localhost:3000'];

app.use(cors({
  origin: (origin, callback) => {
    if (!origin) return callback(null, true); // same-origin
    if (allowedOrigins.includes(origin)) {
      return callback(null, true);
    }
    callback(new Error('CORS blocked'));
  },
}));

**Full config:**

app.use(cors({
  origin: 'https://app.example.com',
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Custom'],
  exposedHeaders: ['X-Request-Id', 'X-Total-Count'],
  credentials: true,
  maxAge: 86400,
  preflightContinue: false,
  optionsSuccessStatus: 204,
}));

**Per-route CORS:**

app.get('/public', cors(), (req, res) => {
  res.json({ data: 'public' });
});

app.post('/api/users',
  cors({ origin: 'https://admin.example.com' }),
  handler
);

**Handling preflight for specific route:**

app.options('/api/users', cors()); // Enable preflight
app.post('/api/users', cors(), (req, res) => {
  // ...
});

**Common CORS errors:**

**1. "Access-Control-Allow-Origin header missing":**

Server didn't set it.

Fix: app.use(cors());

**2. "Access-Control-Allow-Origin does not match":**

Wildcard * but credentials needed.

Fix: Specific origin.

**3. "Request header not allowed":**

Custom header not in allowedHeaders.

Fix:
cors({ allowedHeaders: ['Authorization', 'X-Custom'] });

**4. "Preflight request fails":**

OPTIONS not handled.

Fix: cors middleware handles OPTIONS automatically.

**5. "Method not allowed by Access-Control-Allow-Methods":**

Method not in methods list.

Fix:
cors({ methods: ['GET', 'POST', 'PUT', 'DELETE'] });

**6. "Cookies not sent":**

Credentials not configured.

Fix: Both sides:
// Server
cors({ credentials: true, origin: 'https://app.example.com' });

// Client
fetch(url, { credentials: 'include' });

**Debugging CORS:**

1. **Browser DevTools Network tab:**
Look at OPTIONS request first.

2. **Check response headers:**
Access-Control-* headers present?

3. **Try curl:**
curl -H "Origin: https://app.example.com" -X OPTIONS https://api.example.com/users -v

4. **Common misdiagnosis:**
CORS errors often confused with:
- Network issues.
- Server errors (500).
- Wrong URL.

**CSRF vs CORS:**

Different concepts!

- **CORS** = browser-enforced access control on cross-origin.
- **CSRF** = malicious site making authenticated requests on user's behalf.

CORS helps prevent some CSRF (requires preflight).

Full CSRF protection:
- CSRF tokens.
- SameSite=Strict cookies.

**Production CORS strategy:**

**1. Whitelist specific origins:**

const allowedOrigins = [
  'https://app.example.com',
  'https://staging.example.com',
];

if (process.env.NODE_ENV === 'development') {
  allowedOrigins.push('http://localhost:3000', 'http://localhost:5173');
}

app.use(cors({ origin: allowedOrigins, credentials: true }));

**2. Environment-based:**

app.use(cors({
  origin: process.env.ALLOWED_ORIGINS?.split(',') || [],
  credentials: true,
}));

ALLOWED_ORIGINS="https://app.example.com,https://admin.example.com"

**3. Subdomain wildcards:**

const corsOptionsDelegate = (req, callback) => {
  const origin = req.header('Origin');
  const regex = /^https:\\/\\/.*\\.example\\.com$/;
  callback(null, { origin: regex.test(origin) });
};

app.use(cors(corsOptionsDelegate));

**4. Public API (no credentials):**

For truly public APIs:
app.use(cors()); // Access-Control-Allow-Origin: *

But no credentials possible.

**CORS without library:**

Manual implementation:

app.use((req, res, next) => {
  const origin = req.headers.origin;
  const allowed = ['https://app.example.com'];

  if (allowed.includes(origin)) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Access-Control-Allow-Credentials', 'true');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  }

  if (req.method === 'OPTIONS') {
    return res.sendStatus(204);
  }

  next();
});

cors middleware simpler.

**When CORS not enough:**

CORS doesn't protect:
- Server-to-server requests (no browser).
- Native mobile apps (no SOP).
- Direct API access.

Use:
- API keys.
- JWT tokens.
- Rate limiting.
- IP whitelisting.

**CORS in modern frameworks:**

**Next.js API routes:**
export default function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  // ...
}

**Vite dev server (proxy):**
export default defineConfig({
  server: {
    proxy: {
      '/api': 'http://localhost:5000',
    },
  },
});

Avoids CORS entirely in dev — frontend and API same origin via proxy.

**Common misconceptions:**

**1. "CORS errors are server errors":**
No! Browser blocks response; server sent it fine.

**2. "Disable CORS browser extension fixes everything":**
No — only disables SOP in your browser. Production users won't have extension.

**3. "CORS is auth":**
No — CORS controls access, not authentication.

**4. "*" is safe":**
No — exposes API to any website.

**5. "Preflight for every request":**
No — only non-simple requests.

**Testing CORS:**

test('allows request from allowed origin', async () => {
  const res = await request(app)
    .get('/api/users')
    .set('Origin', 'https://app.example.com');

  expect(res.headers['access-control-allow-origin'])
    .toBe('https://app.example.com');
});

test('handles preflight', async () => {
  const res = await request(app)
    .options('/api/users')
    .set('Origin', 'https://app.example.com')
    .set('Access-Control-Request-Method', 'POST');

  expect(res.status).toBe(204);
  expect(res.headers['access-control-allow-methods']).toContain('POST');
});

**Interview answer:**
"CORS Cross-Origin Resource Sharing — browser security feature hai jo different origin (scheme/host/port combination) ke requests ko restrict karta hai Same-Origin Policy ke under. Purpose: malicious sites ko user ke authenticated sessions exploit karne se rokta hai. Two types of requests: (1) Simple requests — GET/HEAD/POST with safe headers (Content-Type: form-encoded, multipart, text/plain) — browser direct bhejta hai with Origin header, server Access-Control-Allow-Origin set karta hai response me. (2) Non-simple requests — PUT/DELETE/PATCH, custom headers (Authorization), Content-Type: application/json — browser pehle OPTIONS preflight bhejta hai with Access-Control-Request-Method aur Access-Control-Request-Headers, server allowed methods/headers/origins batata hai via Access-Control-Allow-* headers (Max-Age se cache bhi hota hai 24h usually), fir actual request fires. Express me cors middleware se handle (npm install cors): app.use(cors({ origin: ['https://app.example.com', 'https://admin.example.com'], methods: ['GET','POST','PUT','DELETE'], allowedHeaders: ['Content-Type','Authorization'], exposedHeaders: ['X-Request-Id'], credentials: true, maxAge: 86400 })) full config, ya dynamic function for origin validation. Key gotchas: Access-Control-Allow-Origin: * credentials: true ke saath NAHI chalega — browsers reject karte hain is combination ko, specific origin dena padega. Credentials (cookies, auth headers) chahiye to dono taraf set karo — server me Access-Control-Allow-Credentials: true + specific origin, client me fetch({ credentials: 'include' }). Debug: browser DevTools Network tab — OPTIONS request pehle check karo, Access-Control-* response headers verify. Production strategy: whitelist specific origins environment-based (process.env.ALLOWED_ORIGINS split), subdomain wildcards regex se, dev me localhost allow. CORS ≠ CSRF — CORS access control cross-origin ko, CSRF (Cross-Site Request Forgery) alag threat hai (SameSite cookies, CSRF tokens se protect). CORS server-to-server ya native mobile apps me apply nahi hoti (no browser SOP) — unke liye API keys/JWT/rate limiting use karo."`,
    example: `import cors from 'cors';
app.use(cors({
  origin: ['https://app.example.com'],
  methods: ['GET', 'POST', 'PATCH', 'DELETE'],
  credentials: true,
}));`,
  },

  {
    question: "Authentication: session vs JWT",
    difficulty: 'Medium',
    answer: `Two common patterns:

Session-based authentication — the server stores user session data (in memory, Redis, DB) and sends a session id cookie to the client. On each request, the cookie identifies the session. Easy to invalidate (just delete the session), works naturally with CSRF protection and HttpOnly cookies.

JWT (JSON Web Token) — server signs a token containing user claims; the client sends it in Authorization: Bearer. The server verifies the signature and reads claims — stateless, no session storage needed. Downsides: cannot revoke individual tokens easily without a blocklist, token size is larger, secrets must be well managed.

For Express:
Sessions — express-session + a store (connect-redis / connect-mongo).
JWT — jsonwebtoken for sign/verify, store access tokens in memory or HttpOnly cookies and refresh tokens in HttpOnly Secure cookies.

Best practice regardless:
HttpOnly + Secure + SameSite cookies when storing tokens.
Short-lived access tokens + refresh tokens with rotation.
Rate-limit login endpoints; log auth events.`,
    hinglish: `Authentication web apps ka critical concern hai. Interview me specifically "session-based vs JWT ka decision kaise karte ho" aata hai.

**Two main patterns:**

**1. Session-based (stateful):**

Server session store maintain karta hai, client ko session ID cookie deta hai.

**Flow:**
1. User logs in with email/password.
2. Server validates, creates session in storage (memory/Redis/DB).
3. Server sends session ID as cookie.
4. Client includes cookie on subsequent requests.
5. Server looks up session, authenticates request.
6. On logout, server deletes session.

**2. JWT (stateless):**

Server signs token with user claims, client sends on each request.

**Flow:**
1. User logs in.
2. Server validates, generates JWT (signed).
3. Server sends JWT to client.
4. Client stores (cookie, localStorage).
5. Client sends JWT in Authorization header.
6. Server verifies signature, reads claims — no storage lookup.

**Detailed comparison:**

| Feature | Session | JWT |
|---------|---------|-----|
| Storage | Server | Client |
| Scalability | Needs shared store | Natural |
| Revocation | Delete session | Hard (blocklist) |
| Size | Small ID | Larger token |
| Security | Server controls | Trust signature |
| Expiry | Server-controlled | Embedded |
| Cross-domain | Cookie limits | Natural |
| Mobile apps | Awkward | Natural |

**Session-based with Express:**

**Setup:**

npm install express-session connect-redis redis bcrypt

**Basic:**

import express from 'express';
import session from 'express-session';
import RedisStore from 'connect-redis';
import { createClient } from 'redis';

const app = express();

const redisClient = createClient();
await redisClient.connect();

app.use(session({
  store: new RedisStore({ client: redisClient }),
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  cookie: {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 24 * 60 * 60 * 1000, // 24 hours
  },
}));

**Login:**

app.post('/login', async (req, res) => {
  const { email, password } = req.body;
  const user = await db.findUser(email);

  if (!user || !await bcrypt.compare(password, user.passwordHash)) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }

  // Create session
  req.session.userId = user.id;
  req.session.role = user.role;

  res.json({ user: { id: user.id, email: user.email } });
});

**Authenticated route:**

const requireAuth = (req, res, next) => {
  if (!req.session.userId) {
    return res.status(401).json({ error: 'Unauthorized' });
  }
  next();
};

app.get('/profile', requireAuth, async (req, res) => {
  const user = await db.findUserById(req.session.userId);
  res.json(user);
});

**Logout:**

app.post('/logout', (req, res) => {
  req.session.destroy(() => {
    res.clearCookie('connect.sid');
    res.json({ ok: true });
  });
});

**Session stores:**

**connect-redis** (recommended):
import RedisStore from 'connect-redis';

**connect-mongo** (MongoDB):
import MongoStore from 'connect-mongo';

**connect-pg-simple** (PostgreSQL):
import pgSimple from 'connect-pg-simple';

**Memory store** (dev only):
Default — doesn't scale.

**Session advantages:**

**1. Easy revocation:**
Delete session → immediate logout everywhere.

**2. Change permissions mid-session:**
Update session data instantly.

**3. Small cookie:**
Just session ID.

**4. Natural CSRF protection:**
Combined with SameSite cookies.

**5. Server-controlled:**
User can't tamper.

**Session disadvantages:**

**1. Server state:**
Scaling needs shared store.

**2. Store overhead:**
DB lookup per request.

**3. Cross-domain issues:**
Cookie domain restrictions.

**4. Mobile apps:**
Awkward (cookies less natural).

**5. Microservices complexity:**
Shared session across services.

**JWT with Express:**

**Setup:**

npm install jsonwebtoken bcrypt

**Login:**

import jwt from 'jsonwebtoken';

app.post('/login', async (req, res) => {
  const { email, password } = req.body;
  const user = await db.findUser(email);

  if (!user || !await bcrypt.compare(password, user.passwordHash)) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }

  const accessToken = jwt.sign(
    { userId: user.id, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: '15m' }
  );

  const refreshToken = jwt.sign(
    { userId: user.id },
    process.env.JWT_REFRESH_SECRET,
    { expiresIn: '7d' }
  );

  // Store refresh token hash in DB
  await db.saveRefreshToken(user.id, hashToken(refreshToken));

  res.json({ accessToken, refreshToken });
});

**Verify middleware:**

const requireAuth = (req, res, next) => {
  const token = req.headers.authorization?.replace('Bearer ', '');

  if (!token) {
    return res.status(401).json({ error: 'No token' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    if (err.name === 'TokenExpiredError') {
      return res.status(401).json({ error: 'Token expired' });
    }
    return res.status(401).json({ error: 'Invalid token' });
  }
};

app.get('/profile', requireAuth, (req, res) => {
  res.json({ userId: req.user.userId });
});

**Refresh token:**

app.post('/refresh', async (req, res) => {
  const { refreshToken } = req.body;

  try {
    const decoded = jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET);

    // Check if token in DB (not revoked)
    const storedToken = await db.findRefreshToken(decoded.userId, hashToken(refreshToken));
    if (!storedToken) {
      return res.status(401).json({ error: 'Invalid refresh token' });
    }

    // Issue new access token
    const user = await db.findUserById(decoded.userId);
    const accessToken = jwt.sign(
      { userId: user.id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: '15m' }
    );

    res.json({ accessToken });
  } catch (err) {
    res.status(401).json({ error: 'Invalid refresh token' });
  }
});

**Logout:**

app.post('/logout', requireAuth, async (req, res) => {
  const { refreshToken } = req.body;
  await db.deleteRefreshToken(req.user.userId, hashToken(refreshToken));
  res.json({ ok: true });
});

**JWT advantages:**

**1. Stateless:**
No server lookup — scales horizontally.

**2. Microservices:**
Any service can verify.

**3. Mobile apps natural:**
Headers work everywhere.

**4. Cross-domain:**
No cookie issues.

**5. Rich claims:**
Embed user data, permissions.

**6. Performance:**
No DB hit per request.

**JWT disadvantages:**

**1. Hard revocation:**
Must use blocklist (negates stateless).

**2. Larger size:**
Each request ships token.

**3. Secret management:**
Must be strong, rotated.

**4. Can't update mid-session:**
Permissions embedded; need re-login for changes.

**5. Storage decisions:**
localStorage (XSS risk), cookies (CSRF), memory (lost on refresh).

**Storage strategies:**

**1. HttpOnly cookies (recommended):**

res.cookie('accessToken', token, {
  httpOnly: true,
  secure: true,
  sameSite: 'strict',
  maxAge: 15 * 60 * 1000,
});

- Safe from XSS.
- CSRF considerations.
- Browser auto-sends.

**2. localStorage (common but risky):**

localStorage.setItem('accessToken', token);

- XSS vulnerable (any script reads).
- Must manually attach to headers.

**3. Memory (SPA, security-first):**

const tokenStore = { accessToken: null };

- Lost on refresh (needs refresh flow).
- XSS proof.
- Best for sensitive apps.

**Hybrid approach (modern recommended):**

- Access token in memory (short-lived, 15 min).
- Refresh token in HttpOnly cookie (7 days).
- Silent refresh on page load.

**Passport.js — flexible auth:**

Popular auth middleware supporting many strategies:

import passport from 'passport';
import { Strategy as JwtStrategy } from 'passport-jwt';
import { Strategy as LocalStrategy } from 'passport-local';
import { Strategy as GoogleStrategy } from 'passport-google-oauth20';

passport.use(new JwtStrategy({
  jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
  secretOrKey: process.env.JWT_SECRET,
}, async (payload, done) => {
  const user = await db.findUserById(payload.userId);
  done(null, user || false);
}));

app.use(passport.initialize());

app.get('/protected',
  passport.authenticate('jwt', { session: false }),
  (req, res) => {
    res.json({ user: req.user });
  }
);

**OAuth 2.0 / Social login:**

For "Login with Google/Facebook":

passport.use(new GoogleStrategy({
  clientID: process.env.GOOGLE_CLIENT_ID,
  clientSecret: process.env.GOOGLE_CLIENT_SECRET,
  callbackURL: '/auth/google/callback',
}, async (accessToken, refreshToken, profile, done) => {
  let user = await db.findOrCreateUser({ googleId: profile.id });
  done(null, user);
}));

app.get('/auth/google', passport.authenticate('google', {
  scope: ['profile', 'email']
}));

app.get('/auth/google/callback',
  passport.authenticate('google'),
  (req, res) => res.redirect('/')
);

**Security best practices:**

**1. Password handling:**
- bcrypt (12+ rounds) ya argon2id.
- Never plain text.
- Timing-safe comparison.

**2. Password strength:**
- Min 12 characters.
- No common passwords (check against lists).
- Hibp API for compromised check.

**3. Account security:**
- Rate limit login attempts.
- Lockout after failures.
- Email verification.
- MFA/2FA support.

**4. Token security:**
- Short access tokens (15-60 min).
- Longer refresh (7-30 days).
- Refresh token rotation.
- Secret in environment, 32+ chars.

**5. Cookie security:**
cookie: {
  httpOnly: true,     // JS can't access
  secure: true,       // HTTPS only
  sameSite: 'strict', // CSRF protection
  domain: '.example.com',
  path: '/',
  maxAge: 3600000,
}

**6. HTTPS mandatory:**
Tokens in plaintext = sniffable.

**7. CSRF protection:**
- SameSite cookies.
- CSRF tokens for forms.
- Verify Origin header.

**8. Logging:**
Log auth events — logins, failures, revocations.

**9. Account recovery:**
- Time-limited tokens (15 min).
- One-time use.
- Rate limit resets.

**10. Monitor:**
Sentry for failed logins, suspicious patterns.

**Decision framework:**

**Use sessions when:**
- Web app with server-rendered views.
- Need easy session invalidation.
- Internal/intranet apps.
- Small-medium scale.
- Cookie-based flows preferred.

**Use JWT when:**
- SPA + API (mobile, web).
- Microservices architecture.
- Multiple domains/subdomains.
- Cross-platform (web + mobile + desktop).
- Large scale, horizontal scaling.

**Hybrid common:**
- Sessions for web dashboard.
- JWT for mobile API.
- Same backend auth logic.

**Modern apps often use:**
- Access JWT (short, in memory).
- Refresh JWT (long, HttpOnly cookie).
- Best of both worlds.

**Interview answer:**
"Two common auth patterns hain Express me: (1) Session-based — stateful approach, server session data store karta hai (memory/Redis/DB) aur client ko session ID cookie deta hai, har request pe cookie se server lookup karta hai, logout pe session delete. Benefits: easy revocation (delete session = immediate logout everywhere), permissions mid-session update kar sakte hain, small cookie size, natural CSRF protection SameSite ke saath, server fully in control. Drawbacks: shared session store needed for scaling (connect-redis popular), DB lookup per request, cross-domain issues, mobile apps me awkward. (2) JWT (JSON Web Token) — stateless approach, server signs token with claims (userId, role, permissions) secret ke saath, client Authorization: Bearer <token> header me send karta hai, server signature verify karta hai aur claims read karta hai bina DB lookup. Benefits: stateless (horizontal scaling natural), microservices friendly (any service verify kar sakta hai), mobile/cross-domain natural, rich embedded claims, no DB per request. Drawbacks: revocation hard (blocklist needed which negates stateless benefit), larger size (each request ships), secret rotation complex, can't update permissions mid-session (re-login needed), storage decisions tricky (localStorage XSS risk, cookie CSRF considerations, memory lost on refresh). Express libraries: Sessions me express-session + connect-redis (connect-mongo MongoDB me, connect-pg-simple PostgreSQL me); JWT me jsonwebtoken sign/verify, passport.js flexible multi-strategy support (JWT, Local, OAuth Google/Facebook/GitHub). Best practices regardless of approach: HttpOnly + Secure + SameSite cookies (XSS aur CSRF protection), short-lived access tokens (15-60 min) + refresh tokens (7-30 days) rotation ke saath, login endpoint rate-limit (brute force prevent), bcrypt 12+ rounds ya argon2 password hashing, auth events log karo, MFA/2FA support, HTTPS mandatory. Modern recommended: hybrid approach — access JWT memory me short-lived, refresh JWT HttpOnly cookie me long-lived, silent refresh on page load — stateless + revocable best of both."`,
  },

  {
    question: "Body parsing and file uploads",
    difficulty: 'Medium',
    answer: `Express historically shipped without a built-in body parser; you needed the body-parser package. Since Express 4.16, built-in middleware exists:
express.json() — parses application/json.
express.urlencoded({ extended: true }) — form-encoded bodies.
express.raw / express.text() — raw buffers or text.

For file uploads (multipart/form-data), you need a dedicated library:
multer — most popular for file uploads. Use diskStorage for persisted files or memoryStorage for buffers you'll stream to S3.
busboy / formidable — lower-level alternatives.

Security tips:
Always limit body size — express.json({ limit: '1mb' }) — to prevent memory DoS.
Limit file size and MIME types in multer options.
Scan uploads with a virus scanner if users can upload arbitrary files, and never execute uploaded files on the server.`,
    hinglish: `Body parsing aur file uploads Express apps me essential hain. Interview me specifically "request body kaise parse karte ho aur file uploads kaise handle karte ho" aata hai.

**Body parsing basics:**

HTTP requests me body different formats me aati hai:
- application/json — JSON API calls.
- application/x-www-form-urlencoded — HTML forms.
- multipart/form-data — file uploads, forms with files.
- text/plain — raw text.
- application/octet-stream — binary data.

Express 4.16+ me built-in parsers available:

**1. express.json():**

Parses application/json:

import express from 'express';

const app = express();
app.use(express.json());

app.post('/users', (req, res) => {
  console.log(req.body); // parsed JSON
  res.json({ ok: true });
});

**Options:**

app.use(express.json({
  limit: '1mb',              // size limit
  strict: true,              // only array/object JSON
  type: 'application/json',  // which content type
  verify: (req, res, buf, encoding) => {
    // Custom verification
  },
}));

**2. express.urlencoded():**

Parses form data:

app.use(express.urlencoded({ extended: true }));

HTML form submissions:
<form method="POST">
  <input name="email">
  <input name="password">
</form>

Server:
app.post('/login', (req, res) => {
  console.log(req.body.email);
  console.log(req.body.password);
});

**extended: true vs false:**
- true: uses qs library — supports nested objects.
- false: uses querystring — flat only.

Example difference:
Body: user[name]=A&user[email]=a@b.com

extended: true → { user: { name: 'A', email: 'a@b.com' } }
extended: false → { 'user[name]': 'A', 'user[email]': 'a@b.com' }

**3. express.raw():**

Raw body as Buffer:

app.use(express.raw({ type: 'application/octet-stream' }));

app.post('/upload-raw', (req, res) => {
  console.log(req.body); // Buffer
  // Save to file, etc.
});

Useful for webhooks that need raw body for signature verification.

**4. express.text():**

Body as text:

app.use(express.text({ type: 'text/plain' }));

app.post('/webhook', (req, res) => {
  console.log(req.body); // string
});

**Size limits — important for security:**

Default: 100kb for json/urlencoded.

**Explicit limits:**

app.use(express.json({ limit: '10mb' })); // Max 10MB
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

Too large = 413 Payload Too Large.

**Why limit:**
- Memory DoS prevention.
- Prevent abuse.
- Resource protection.

**Content type matters:**

Parser only runs if Content-Type matches:

// Only parses if Content-Type: application/json
app.use(express.json());

Client must set correctly:
fetch('/users', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(data),
});

**Error handling:**

Invalid JSON → 400 error:

app.use(express.json());

app.use((err, req, res, next) => {
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'Invalid JSON' });
  }
  if (err.type === 'entity.too.large') {
    return res.status(413).json({ error: 'Payload too large' });
  }
  next(err);
});

**Order matters:**

Body parser BEFORE routes:

// WRONG
app.post('/users', (req, res) => {
  console.log(req.body); // undefined!
});
app.use(express.json()); // too late

// CORRECT
app.use(express.json()); // first
app.post('/users', handler);

**File uploads — multipart/form-data:**

Express built-in parsers don't handle file uploads.

Use dedicated library:

**multer — most popular:**

npm install multer

**Basic setup:**

import multer from 'multer';

const upload = multer({ dest: 'uploads/' });

app.post('/avatar', upload.single('avatar'), (req, res) => {
  console.log(req.file); // uploaded file info
  console.log(req.body); // other form fields
  res.json({
    path: req.file.path,
    size: req.file.size,
  });
});

**Client-side (frontend):**

const formData = new FormData();
formData.append('avatar', fileInput.files[0]);
formData.append('name', 'Profile Pic');

await fetch('/avatar', {
  method: 'POST',
  body: formData,
  // Don't set Content-Type — browser does with boundary
});

**req.file object:**

{
  fieldname: 'avatar',
  originalname: 'photo.jpg',
  encoding: '7bit',
  mimetype: 'image/jpeg',
  destination: 'uploads/',
  filename: '1234567890-photo.jpg',
  path: 'uploads/1234567890-photo.jpg',
  size: 12345,
  buffer: Buffer (if memoryStorage)
}

**Multiple files:**

// Multiple files with same field
app.post('/gallery', upload.array('photos', 10), (req, res) => {
  console.log(req.files); // array of files
});

// Multiple fields with files
const cpUpload = upload.fields([
  { name: 'avatar', maxCount: 1 },
  { name: 'documents', maxCount: 5 },
]);

app.post('/profile', cpUpload, (req, res) => {
  console.log(req.files.avatar);
  console.log(req.files.documents);
});

// Any field
app.post('/upload', upload.any(), (req, res) => {
  console.log(req.files);
});

// No files, just form data
app.post('/data', upload.none(), (req, res) => {
  console.log(req.body);
});

**Storage options:**

**1. diskStorage — save to disk:**

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    const uniqueName = \`\${Date.now()}-\${crypto.randomUUID()}\${path.extname(file.originalname)}\`;
    cb(null, uniqueName);
  },
});

const upload = multer({ storage });

**2. memoryStorage — keep in memory as Buffer:**

const storage = multer.memoryStorage();
const upload = multer({ storage });

app.post('/upload', upload.single('file'), (req, res) => {
  const buffer = req.file.buffer; // Buffer

  // Upload to S3
  await s3.upload({
    Bucket: 'my-bucket',
    Key: req.file.originalname,
    Body: buffer,
  }).promise();

  res.json({ ok: true });
});

**Which storage:**
- diskStorage: temp save + process later.
- memoryStorage: direct stream to S3/cloud (don't save locally).

**File size limits:**

const upload = multer({
  dest: 'uploads/',
  limits: {
    fileSize: 5 * 1024 * 1024,  // 5MB per file
    files: 10,                   // max 10 files
    fields: 20,                  // max 20 fields
    fieldSize: 1024 * 1024,      // 1MB per field
  },
});

**File type validation:**

**1. MIME type filter:**

const upload = multer({
  dest: 'uploads/',
  fileFilter: (req, file, cb) => {
    const allowedTypes = ['image/jpeg', 'image/png', 'image/webp'];
    if (!allowedTypes.includes(file.mimetype)) {
      return cb(new Error('Invalid file type'));
    }
    cb(null, true);
  },
});

**2. Extension check:**

fileFilter: (req, file, cb) => {
  const ext = path.extname(file.originalname).toLowerCase();
  if (!['.jpg', '.png', '.webp'].includes(ext)) {
    return cb(new Error('Invalid extension'));
  }
  cb(null, true);
},

**3. Magic bytes verification (recommended):**

MIME header can be faked. Check actual file:

import { fileTypeFromBuffer } from 'file-type';

app.post('/upload',
  multer({ storage: multer.memoryStorage() }).single('file'),
  async (req, res) => {
    const result = await fileTypeFromBuffer(req.file.buffer);

    if (!result || !['jpg', 'png', 'webp'].includes(result.ext)) {
      return res.status(400).json({ error: 'Invalid file content' });
    }

    // Safe — actually an image
  }
);

**Image processing — sharp:**

npm install sharp

import sharp from 'sharp';

app.post('/upload',
  upload.single('image'),
  async (req, res) => {
    const resized = await sharp(req.file.buffer)
      .resize(800, 600, { fit: 'inside' })
      .jpeg({ quality: 80 })
      .toBuffer();

    // Upload resized to storage
    await s3.upload({
      Bucket: 'images',
      Key: \`\${uuid()}.jpg\`,
      Body: resized,
      ContentType: 'image/jpeg',
    }).promise();

    res.json({ ok: true });
  }
);

**Error handling:**

app.post('/upload', (req, res, next) => {
  upload.single('file')(req, res, (err) => {
    if (err instanceof multer.MulterError) {
      if (err.code === 'LIMIT_FILE_SIZE') {
        return res.status(413).json({ error: 'File too large' });
      }
      if (err.code === 'LIMIT_FILE_COUNT') {
        return res.status(400).json({ error: 'Too many files' });
      }
      return res.status(400).json({ error: err.message });
    }
    if (err) {
      return res.status(400).json({ error: err.message });
    }

    // Success
    res.json({ file: req.file });
  });
});

**Upload progress (client):**

const xhr = new XMLHttpRequest();
xhr.upload.addEventListener('progress', (e) => {
  const percent = (e.loaded / e.total) * 100;
  console.log(\`\${percent}% uploaded\`);
});
xhr.open('POST', '/upload');
xhr.send(formData);

**Alternative: busboy (lower-level):**

More control, streaming:

import busboy from 'busboy';

app.post('/upload', (req, res) => {
  const bb = busboy({ headers: req.headers });

  bb.on('file', (name, file, info) => {
    console.log('Field:', name);
    console.log('File:', info.filename);

    file.pipe(fs.createWriteStream(\`uploads/\${info.filename}\`));
  });

  bb.on('close', () => {
    res.json({ ok: true });
  });

  req.pipe(bb);
});

**formidable alternative:**

Similar to multer but different API.

**Security checklist for uploads:**

**1. Size limits:**
- Per file.
- Per request.
- Per user (rate limit).

**2. Type validation:**
- MIME type check.
- Extension check.
- Magic bytes check.

**3. Filename safety:**
- Rename to UUID.
- Never trust originalname.
- Avoid path traversal.

**4. Virus scanning:**
- ClamAV.
- Cloud service (VirusTotal API).

**5. Separate storage:**
- Don't save in /public.
- Use cloud storage (S3, GCS).
- Serve through signed URLs.

**6. Never execute:**
- No .sh, .exe, etc.
- Don't make executable.

**7. Content-Disposition:**

res.setHeader('Content-Disposition', 'attachment');

Force download, not inline (XSS prevention).

**8. Dedicated domain:**

Serve uploads from separate subdomain or S3:
images.example.com or S3 URLs.

Isolates XSS risk.

**9. Rate limiting:**

const uploadLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20, // 20 uploads per 15min
});

app.post('/upload', uploadLimiter, upload.single('file'), handler);

**10. Access control:**

const requireAuth = (req, res, next) => { /* ... */ };

app.post('/upload',
  requireAuth,
  upload.single('file'),
  (req, res) => {
    // Associate with req.user
  }
);

**Production pattern:**

\`\`\`js
// uploads.js
import multer from 'multer';
import crypto from 'node:crypto';
import { S3Client, PutObjectCommand } from '@aws-sdk/client-s3';
import { fileTypeFromBuffer } from 'file-type';
import sharp from 'sharp';
import rateLimit from 'express-rate-limit';

const s3 = new S3Client({ region: 'us-east-1' });

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024, files: 1 },
  fileFilter: (req, file, cb) => {
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.mimetype)) {
      return cb(new Error('Invalid type'));
    }
    cb(null, true);
  },
});

const uploadLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20,
});

app.post('/upload',
  uploadLimiter,
  requireAuth,
  upload.single('image'),
  async (req, res) => {
    // Verify actual content
    const type = await fileTypeFromBuffer(req.file.buffer);
    if (!type || !['jpg', 'png', 'webp'].includes(type.ext)) {
      return res.status(400).json({ error: 'Invalid file' });
    }

    // Resize
    const processed = await sharp(req.file.buffer)
      .resize(1200, 1200, { fit: 'inside' })
      .jpeg({ quality: 80 })
      .toBuffer();

    // Upload to S3
    const key = \`\${req.user.id}/\${crypto.randomUUID()}.jpg\`;
    await s3.send(new PutObjectCommand({
      Bucket: 'uploads',
      Key: key,
      Body: processed,
      ContentType: 'image/jpeg',
    }));

    // Save metadata
    await db.saveUpload({
      userId: req.user.id,
      key,
      size: processed.length,
    });

    res.json({
      url: \`https://cdn.example.com/\${key}\`
    });
  }
);
\`\`\`

**Common mistakes:**

**1. No size limits:**
Memory DoS.

**2. Trusting MIME type:**
Can be faked.

**3. Using original filename:**
Path traversal, XSS.

**4. Not rate limiting:**
Abuse vector.

**5. Storing in /public:**
Direct access without validation.

**6. Not handling errors:**
Server crash on bad uploads.

**7. Missing Content-Disposition:**
Browser might execute HTML uploads.

**8. No virus scanning:**
Malware distribution.

**Interview answer:**
"Express historically body-parser package ki jaroorat padti thi; Express 4.16 se built-in middleware hai: express.json() application/json parse karta hai, express.urlencoded({ extended: true }) form-encoded bodies (extended: true qs library se nested objects support karti hai, false flat only), express.raw() raw Buffer (webhook signature verification jaise cases me), express.text() plain text. Body size limit set karo express.json({ limit: '1mb' }) memory DoS prevent karne ke liye (default 100kb). Order matters — body parser routes se pehle register karo warna req.body undefined hoga. File uploads (multipart/form-data) ke liye dedicated library chahiye: multer sabse popular — diskStorage (local file system save) ya memoryStorage (Buffer in memory — direct S3 upload ke liye better, no local save), options me limits (fileSize per file, files count, fieldSize) aur fileFilter function (MIME type validation), upload.single('field') single file, upload.array('field', count) multiple files same field, upload.fields([{name, maxCount}]) multiple fields with files. Alternatives: busboy low-level streaming, formidable similar to multer. Security critical: (1) Size limits always set karo (DoS prevention), (2) MIME type restrict fileFilter se BUT magic bytes verify karo (file-type library) kyunki MIME headers fake kiye ja sakte hain, (3) Rename files to UUID (originalname path traversal/XSS risk), (4) Never execute uploads (no chmod +x), virus scanner (ClamAV, VirusTotal API) arbitrary uploads ke liye, (5) Dedicated domain/CDN se serve karo (images.example.com, S3) isolating XSS risk, Content-Disposition: attachment force download, (6) Rate limit uploads (brute force/abuse prevention), (7) Access control (requireAuth middleware upload routes pe), (8) Image processing sharp se resize/optimize before storage (quality 80, resize inside fit). Production pattern: memory storage → magic bytes verify → sharp resize → S3 upload → metadata DB me save → CDN URL return."`,
    example: `import multer from 'multer';
const upload = multer({ dest: 'uploads/', limits: { fileSize: 5 * 1024 * 1024 } });
app.post('/avatar', upload.single('file'), (req, res) => res.json({ path: req.file.path }));`,
  },

  {
    question: "Rate limiting and security headers",
    difficulty: 'Hard',
    answer: `Two cheap, high-impact wins in Express.

Rate limiting — use express-rate-limit or rate-limiter-flexible to cap how many requests a client (IP, user, token) can send per window. Especially important for login, signup, forgot-password and expensive search endpoints.

For distributed deployments, use a store (Redis) so counters persist across instances.

Security headers — helmet sets a handful of defaults in one line: Content-Security-Policy, Strict-Transport-Security (HSTS), X-Content-Type-Options, X-Frame-Options, Referrer-Policy. Tune CSP carefully, especially if you load third-party scripts or inline event handlers.

Combine with HTTPS termination at a load balancer, and modern recommendations like CSP nonces for inline scripts.`,
    hinglish: `Rate limiting aur security headers production Express apps me must-have hain. Low-effort, high-impact security measures. Interview me specifically "DoS protection aur security headers kaise set karte ho" aata hai.

**Rate limiting — why:**

**1. Brute force prevention:**
Login endpoint pe unlimited attempts = password crackable.

**2. DoS protection:**
Prevent abuse by individual users.

**3. Resource protection:**
Expensive endpoints (search, image processing).

**4. Fair usage:**
Public APIs me quotas.

**5. Scraping prevention:**
Content scrapers rate-limited out.

**express-rate-limit — basic:**

npm install express-rate-limit

Basic usage:

import rateLimit from 'express-rate-limit';

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // 100 requests per window per IP
  message: 'Too many requests, try again later.',
  standardHeaders: true, // Return rate limit info in RateLimit-* headers
  legacyHeaders: false,
});

app.use(limiter);

**Options:**

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,

  // Custom response
  message: { error: 'Too many requests' },
  statusCode: 429,

  // Headers
  standardHeaders: 'draft-7', // RateLimit header
  legacyHeaders: false, // X-RateLimit-* deprecated

  // Skip some
  skipSuccessfulRequests: false,
  skipFailedRequests: false,

  // Custom key (user ID instead of IP)
  keyGenerator: (req) => req.user?.id || req.ip,

  // Handler on rate limit hit
  handler: (req, res) => {
    res.status(429).json({
      error: 'Too many requests',
      retryAfter: 900 // seconds
    });
  },

  // Skip some requests
  skip: (req) => req.path === '/health',
});

**Per-endpoint rate limiting:**

More strict for sensitive endpoints:

const generalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
});

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5, // only 5 attempts
  message: 'Too many login attempts',
  skipSuccessfulRequests: true, // don't count successful logins
});

const searchLimiter = rateLimit({
  windowMs: 1 * 60 * 1000, // 1 minute
  max: 20,
});

app.use(generalLimiter);
app.post('/login', loginLimiter, loginHandler);
app.post('/search', searchLimiter, searchHandler);

**Response headers:**

standardHeaders: 'draft-7' adds:
RateLimit-Limit: 100
RateLimit-Remaining: 95
RateLimit-Reset: 1729123456

Client can read and adapt.

**Distributed rate limiting — Redis store:**

In production (multiple servers), need shared counter:

npm install rate-limit-redis redis

import rateLimit from 'express-rate-limit';
import RedisStore from 'rate-limit-redis';
import { createClient } from 'redis';

const redisClient = createClient();
await redisClient.connect();

const limiter = rateLimit({
  store: new RedisStore({
    sendCommand: (...args) => redisClient.sendCommand(args),
  }),
  windowMs: 15 * 60 * 1000,
  max: 100,
});

app.use(limiter);

Without Redis: each server has own counter = user bypasses by hitting different server.

With Redis: shared state across all servers.

**rate-limiter-flexible — advanced:**

Alternative with more features:

npm install rate-limiter-flexible

import { RateLimiterRedis } from 'rate-limiter-flexible';

const rateLimiter = new RateLimiterRedis({
  storeClient: redisClient,
  keyPrefix: 'app',
  points: 100,          // requests
  duration: 60,         // per 60 seconds
  blockDuration: 60 * 5, // block 5min on limit
});

app.use(async (req, res, next) => {
  try {
    await rateLimiter.consume(req.ip);
    next();
  } catch (rejRes) {
    res.set('Retry-After', String(Math.ceil(rejRes.msBeforeNext / 1000)));
    res.status(429).json({ error: 'Rate limited' });
  }
});

More flexible than express-rate-limit.

**Per-user rate limiting:**

Instead of IP (shared office IP = unfair):

const userLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  keyGenerator: (req) => {
    if (req.user) return \`user:\${req.user.id}\`;
    return \`ip:\${req.ip}\`;
  },
});

**Tier-based limits:**

const tierLimits = {
  free: 100,
  pro: 1000,
  enterprise: 10000,
};

const dynamicLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  max: (req) => tierLimits[req.user?.tier || 'free'],
  keyGenerator: (req) => req.user?.id || req.ip,
});

**Behind load balancer:**

Enable trust proxy:
app.set('trust proxy', 1); // 1 = behind one proxy

Then req.ip returns real client IP from X-Forwarded-For.

Rate limiter uses correct IP.

**Security headers — helmet:**

HTTP response headers that enhance security.

**Install:**
npm install helmet

**Basic:**
import helmet from 'helmet';
app.use(helmet());

**What helmet does:**

Sets many security headers automatically:

**1. Content-Security-Policy (CSP):**
Restricts script/style/image sources.

Prevents XSS by blocking unauthorized scripts.

Default:
Content-Security-Policy: default-src 'self'

Custom:
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      scriptSrc: ["'self'", "'unsafe-inline'", 'cdn.jsdelivr.net'],
      styleSrc: ["'self'", "'unsafe-inline'", 'fonts.googleapis.com'],
      imgSrc: ["'self'", 'data:', '*.example.com'],
      fontSrc: ["'self'", 'fonts.gstatic.com'],
      connectSrc: ["'self'", 'api.example.com'],
      frameAncestors: ["'none'"], // prevent framing
    },
  },
}));

**CSP nonces (modern):**

Dynamically generate nonce for each request:

import crypto from 'node:crypto';

app.use((req, res, next) => {
  res.locals.nonce = crypto.randomBytes(16).toString('hex');
  next();
});

app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      scriptSrc: ["'self'", (req, res) => \`'nonce-\${res.locals.nonce}'\`],
    },
  },
}));

Inline scripts:
<script nonce="<%= nonce %>">
  // safe inline script
</script>

**2. Strict-Transport-Security (HSTS):**
Forces HTTPS:

Strict-Transport-Security: max-age=15552000; includeSubDomains

Browser remembers to use HTTPS for duration.

Config:
helmet({
  strictTransportSecurity: {
    maxAge: 63072000, // 2 years
    includeSubDomains: true,
    preload: true,
  },
})

**3. X-Content-Type-Options:**
Prevent MIME sniffing:

X-Content-Type-Options: nosniff

Browser must respect declared Content-Type. Prevents attacks via misidentified file types.

**4. X-Frame-Options:**
Prevent clickjacking:

X-Frame-Options: DENY

Can't be framed in iframe.

Alternative: SAMEORIGIN.

**5. Referrer-Policy:**
Control Referer header:

Referrer-Policy: no-referrer-when-downgrade

Options:
- no-referrer.
- same-origin.
- strict-origin.
- strict-origin-when-cross-origin.

**6. X-DNS-Prefetch-Control:**
Control browser DNS prefetching.

**7. X-Download-Options:**
IE legacy download security.

**8. Cross-Origin-Resource-Policy:**
Restricts cross-origin resource access.

Cross-Origin-Resource-Policy: same-origin

**9. Permissions-Policy (previously Feature-Policy):**
Control browser features:

Permissions-Policy: camera=(), microphone=(), geolocation=()

**Custom helmet config:**

app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      scriptSrc: ["'self'", 'cdn.jsdelivr.net'],
    },
  },
  crossOriginEmbedderPolicy: false, // if embedding needed
  hsts: {
    maxAge: 31536000,
    includeSubDomains: true,
  },
  frameguard: { action: 'deny' },
  referrerPolicy: { policy: 'strict-origin-when-cross-origin' },
}));

**Disable specific headers:**

app.use(helmet({
  contentSecurityPolicy: false, // disable CSP
}));

**X-Powered-By (remove):**

Express default:
X-Powered-By: Express

Reveals stack. Remove:

app.disable('x-powered-by');

Or helmet removes it.

**HTTPS enforcement:**

**Option 1 — redirect:**

app.use((req, res, next) => {
  if (req.header('x-forwarded-proto') !== 'https') {
    return res.redirect(\`https://\${req.header('host')}\${req.url}\`);
  }
  next();
});

**Option 2 — load balancer:**
AWS ALB, Nginx, Cloudflare handle TLS. Set up redirect there.

**Option 3 — HSTS header:**
Browsers remember HTTPS for duration.

**Combined production setup:**

import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import rateLimit from 'express-rate-limit';
import compression from 'compression';
import RedisStore from 'rate-limit-redis';
import { createClient } from 'redis';

const app = express();

// Trust proxy
app.set('trust proxy', 1);

// Compression
app.use(compression());

// Security headers
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      scriptSrc: ["'self'", 'cdn.example.com'],
      styleSrc: ["'self'", "'unsafe-inline'"],
    },
  },
}));

// CORS
app.use(cors({
  origin: process.env.ALLOWED_ORIGINS?.split(','),
  credentials: true,
}));

// Rate limiting
const redisClient = await createClient().connect();

const generalLimiter = rateLimit({
  store: new RedisStore({
    sendCommand: (...args) => redisClient.sendCommand(args)
  }),
  windowMs: 15 * 60 * 1000,
  max: 100,
});

app.use(generalLimiter);

// Body parsing
app.use(express.json({ limit: '10mb' }));

// Routes
app.use('/api', apiRouter);

// Error handler
app.use(errorHandler);

**Monitoring rate limits:**

Track rate limit hits:

app.use((req, res, next) => {
  const limit = res.getHeader('RateLimit-Limit');
  const remaining = res.getHeader('RateLimit-Remaining');

  if (remaining === '0') {
    logger.warn({ ip: req.ip, endpoint: req.path }, 'Rate limit hit');
  }

  next();
});

**Testing rate limits:**

test('rate limits excessive requests', async () => {
  const limit = 5;

  for (let i = 0; i < limit; i++) {
    await request(app).get('/api/users');
  }

  const res = await request(app).get('/api/users');
  expect(res.status).toBe(429);
});

**Common patterns:**

**1. Different limits per endpoint:**

- Auth: 5/15min.
- Search: 20/min.
- Public API: 100/15min.
- Admin: 1000/15min.

**2. Burst + sustained:**

Two limiters:
- Short window: 10/second.
- Long window: 1000/hour.

**3. Progressive delays:**

Instead of hard block, slow down:

import slowDown from 'express-slow-down';

app.use(slowDown({
  windowMs: 15 * 60 * 1000,
  delayAfter: 50,  // after 50 requests
  delayMs: (hits) => hits * 100, // add 100ms per hit
}));

**4. Captcha trigger:**

After N failed attempts, require captcha.

**Common mistakes:**

**1. No trust proxy:**
Behind load balancer, all requests look like one IP.

Fix: app.set('trust proxy', 1).

**2. Weak CSP:**
'unsafe-inline' and 'unsafe-eval' everywhere = not secure.

**3. Default helmet only:**
Customize for your app.

**4. No HTTPS:**
Headers useless without HTTPS.

**5. Rate limit for /health:**
Health checks shouldn't be limited.

Fix: skip option.

**6. Not using Redis in production:**
Each server has own counter.

**7. IP-only limiting:**
Shared IPs (office, mobile) unfair.

Fix: User-based when authenticated.

**8. No monitoring:**
Rate limit hits not tracked = unknown abuse.

**9. Fixed windows (not sliding):**
Abuse right before window reset.

Fix: sliding window via rate-limiter-flexible.

**10. CSP in dev with dev tools:**
Blocks hot reload.

Fix: Different config per environment.

**Interview answer:**
"Production Express me two cheap, high-impact wins hain. (1) Rate limiting — express-rate-limit library ya rate-limiter-flexible se cap karo kitne requests ek client (IP, user ID, API token) per window send kar sakta hai; configure karo windowMs (time window), max (requests allowed), keyGenerator (IP ya user.id), handler (429 response). Especially important: login (5/15min), signup, forgot-password (brute force prevention), expensive search endpoints. Per-endpoint different limits: generalLimiter 100/15min, loginLimiter 5/15min with skipSuccessfulRequests, searchLimiter 20/min. Distributed deployments (multiple server instances) me shared store chahiye — rate-limit-redis Redis me counters persist karta hai across instances; bina shared store ke user alag servers hit karke bypass kar sakta hai. Behind load balancer app.set('trust proxy', 1) set karo taki real client IP milti hai X-Forwarded-For se. Progressive delay bhi kar sakte ho (express-slow-down) hard block ke bajaye. (2) Security headers — helmet middleware ek line (app.use(helmet())) me saare recommended headers set karta hai: Content-Security-Policy (CSP — restrict script/style/image sources, XSS prevent), Strict-Transport-Security (HSTS force HTTPS with max-age + includeSubDomains + preload), X-Content-Type-Options: nosniff (MIME sniffing prevent), X-Frame-Options: DENY (clickjacking prevent), Referrer-Policy strict-origin-when-cross-origin (referrer leaks control), Permissions-Policy (browser features restrict camera/microphone/geolocation), Cross-Origin-Resource-Policy same-origin. CSP tune karefully — 'unsafe-inline' avoid, CSP nonces modern approach (each request unique nonce for inline scripts). Additional: app.disable('x-powered-by') Express version hide, HTTPS enforcement (redirect or HSTS header), CORS specific origins. Combine with HTTPS termination at load balancer (AWS ALB, Nginx, Cloudflare) for TLS. Monitoring: rate limit hits log karo abuse patterns detect karne ke liye (Sentry/Datadog), tier-based limits (free/pro/enterprise), burst + sustained limits combined (10/second short + 1000/hour long window)."`,
    example: `import rateLimit from 'express-rate-limit';
import helmet from 'helmet';

app.use(helmet());
app.use('/login', rateLimit({ windowMs: 10 * 60 * 1000, max: 20 }));`,
  },

  {
    question: "Logging and monitoring",
    difficulty: 'Medium',
    answer: `Three layers:

Request logging — morgan for human-readable dev logs; pino-http for high-performance structured JSON logs you ship to a central store (Datadog, ELK, Grafana Loki).

Application logging — a structured logger like pino or winston. Use consistent levels (debug, info, warn, error) and include context (requestId, userId).

Error monitoring — Sentry (or similar) captures unhandled errors and exceptions with stack traces, breadcrumbs and release info. Hook it into your Express error middleware.

Add a /health endpoint and a /metrics endpoint (prom-client for Prometheus) so ops can monitor liveness and performance.

Never log secrets, full tokens, or raw sensitive bodies. Use a logger redaction config.`,
    hinglish: `Logging aur monitoring production Express apps me essential hain — bina inke blind fly kar rahe ho. Interview me specifically "production me logging kaise karte ho" aata hai.

**Why logging matters:**

- Debug production issues (can't attach debugger).
- Audit trail (who did what, when).
- Performance analysis.
- Security investigations.
- Business metrics.
- Compliance (GDPR, HIPAA).

**Three logging layers:**

**1. Request logging — HTTP traffic:**
Every request/response logged.

**2. Application logging — business events:**
Code logs informational/error messages.

**3. Error monitoring — exceptions:**
Unhandled errors captured.

Each serves different purpose.

**Layer 1 — Request logging:**

**morgan — dev friendly:**

npm install morgan

import morgan from 'morgan';

app.use(morgan('dev'));

Output (colored):
GET /users 200 15.3 ms - 234
POST /login 401 8.2 ms - 56

Preset formats:
- 'dev' — colored, concise.
- 'combined' — Apache combined log.
- 'common' — Apache common.
- 'short'.
- 'tiny'.

**pino-http — production:**

High-performance structured JSON logging:

npm install pino pino-http

import pinoHttp from 'pino-http';

app.use(pinoHttp({
  level: 'info',
  redact: {
    paths: ['req.headers.authorization', 'req.headers.cookie', '*.password'],
    remove: true,
  },
  customLogLevel: (req, res, err) => {
    if (res.statusCode >= 500) return 'error';
    if (res.statusCode >= 400) return 'warn';
    return 'info';
  },
}));

Output (JSON):
{"level":"info","time":1729123456,"req":{"method":"GET","url":"/users","headers":{...}},"res":{"statusCode":200},"responseTime":15,"msg":"request completed"}

Fast, structured, machine-readable.

**Ship to log aggregator:**

Logs streamed to:
- **Datadog** — hosted APM + logs.
- **ELK Stack** (Elasticsearch, Logstash, Kibana) — self-hosted.
- **Grafana Loki** — modern, labels-based.
- **Splunk** — enterprise.
- **CloudWatch** (AWS).

Setup:
pino output → stdout → collector (Fluentd, Vector, Filebeat) → aggregator.

**Request ID correlation:**

Track single request across logs:

import { v4 as uuidv4 } from 'uuid';

app.use((req, res, next) => {
  req.id = req.headers['x-request-id'] || uuidv4();
  res.setHeader('x-request-id', req.id);
  next();
});

app.use(pinoHttp({
  genReqId: (req) => req.id,
}));

All logs for one request share same req.id.

**Layer 2 — Application logging:**

**pino (recommended):**

const logger = pino({
  level: process.env.LOG_LEVEL || 'info',
  redact: ['password', 'token', 'apiKey'],
  formatters: {
    level: (label) => ({ level: label }),
  },
});

// Usage
logger.info('Server started on port 3000');
logger.info({ userId: 42 }, 'User logged in');
logger.warn({ slowQuery: 500 }, 'Slow query detected');
logger.error({ err }, 'Database connection failed');

**winston alternative:**

Older, more features but slower:

import winston from 'winston';

const logger = winston.createLogger({
  level: 'info',
  format: winston.format.json(),
  transports: [
    new winston.transports.Console(),
    new winston.transports.File({ filename: 'error.log', level: 'error' }),
  ],
});

logger.info('Hello');
logger.error('Something broke');

**Log levels:**

Standard levels (severity):

- **trace** — very detailed, rarely used.
- **debug** — debug info, dev only.
- **info** — normal operations.
- **warn** — concerning but not error.
- **error** — errors occurred.
- **fatal** — critical, process crashing.

Usage:
logger.info('User logged in'); // info
logger.warn('Slow query'); // warn
logger.error({ err }, 'Failed'); // error

**Log level per environment:**

const logger = pino({
  level: process.env.NODE_ENV === 'production' ? 'info' : 'debug',
});

Dev: see everything.
Prod: filter noise.

**Context in logs:**

Include relevant context:

logger.info({
  userId: 42,
  action: 'purchase',
  amount: 99.99,
  productId: 'abc123',
}, 'Purchase completed');

Easier to search/filter in aggregator.

**Child loggers — contextual:**

const requestLogger = logger.child({ requestId: req.id });

requestLogger.info('Processing');
requestLogger.info('Validating');
requestLogger.info('Saving');

All three include requestId automatically.

**Structured vs unstructured:**

**Unstructured (bad):**
logger.info('User 42 logged in from 1.2.3.4');

Hard to search/filter in aggregator.

**Structured (good):**
logger.info({ userId: 42, ip: '1.2.3.4' }, 'User logged in');

Query: WHERE userId = 42 → all user events.

**Sensitive data — never log:**

Never log:
- Passwords (even hashed).
- Credit card numbers.
- API tokens, JWTs.
- Session tokens.
- Personal data (SSN, bank).
- Full request bodies (may contain above).

**Redaction with pino:**

const logger = pino({
  redact: {
    paths: [
      'password',
      '*.password',
      'req.headers.authorization',
      'req.headers.cookie',
      'user.email',
      'creditCard',
    ],
    censor: '[REDACTED]',
    remove: false,
  },
});

**Layer 3 — Error monitoring:**

**Sentry — most popular:**

npm install @sentry/node

import * as Sentry from '@sentry/node';

Sentry.init({
  dsn: process.env.SENTRY_DSN,
  environment: process.env.NODE_ENV,
  release: process.env.APP_VERSION,
  tracesSampleRate: 0.1, // 10% transactions
  profilesSampleRate: 0.1,
});

// Request handler (first)
app.use(Sentry.Handlers.requestHandler());
app.use(Sentry.Handlers.tracingHandler());

// Routes
app.use('/api', routes);

// Error handler (BEFORE your error middleware)
app.use(Sentry.Handlers.errorHandler());

// Your error middleware
app.use((err, req, res, next) => {
  // Error already captured by Sentry
  res.status(500).json({ error: 'Internal error' });
});

**Manual capture:**

try {
  // ...
} catch (err) {
  Sentry.captureException(err, {
    user: { id: req.user.id, email: req.user.email },
    tags: { feature: 'checkout' },
    extra: { orderId, amount },
  });
  throw err;
}

**Features:**
- Stack traces.
- Breadcrumbs (lead-up events).
- User context.
- Release tracking.
- Performance monitoring.
- Release notifications (Slack, email).

**Alternatives:**
- Rollbar.
- Datadog APM.
- New Relic.
- AppDynamics.

**Metrics:**

Beyond logs — quantitative data:

**prom-client — Prometheus metrics:**

npm install prom-client

import client from 'prom-client';

const register = new client.Registry();
client.collectDefaultMetrics({ register });

const httpRequestDuration = new client.Histogram({
  name: 'http_request_duration_ms',
  help: 'Duration of HTTP requests in ms',
  labelNames: ['method', 'route', 'status_code'],
  buckets: [1, 5, 10, 50, 100, 500, 1000],
  registers: [register],
});

const requestCounter = new client.Counter({
  name: 'http_requests_total',
  help: 'Total HTTP requests',
  labelNames: ['method', 'route', 'status_code'],
  registers: [register],
});

app.use((req, res, next) => {
  const start = Date.now();
  res.on('finish', () => {
    const duration = Date.now() - start;
    httpRequestDuration
      .labels(req.method, req.route?.path || req.path, res.statusCode)
      .observe(duration);
    requestCounter
      .labels(req.method, req.route?.path || req.path, res.statusCode)
      .inc();
  });
  next();
});

// Metrics endpoint
app.get('/metrics', async (req, res) => {
  res.set('Content-Type', register.contentType);
  res.end(await register.metrics());
});

Prometheus scrapes /metrics → Grafana dashboards.

**Business metrics:**

Track business events:

const purchaseCounter = new client.Counter({
  name: 'purchases_total',
  help: 'Total purchases',
  labelNames: ['product'],
});

// On purchase
purchaseCounter.labels('premium').inc();

**Health checks:**

Essential for Kubernetes/load balancers:

app.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    uptime: process.uptime(),
  });
});

**Detailed health:**

app.get('/health/detailed', async (req, res) => {
  const checks = {
    database: await checkDb(),
    redis: await checkRedis(),
    s3: await checkS3(),
  };

  const healthy = Object.values(checks).every(c => c.ok);

  res.status(healthy ? 200 : 503).json({
    status: healthy ? 'ok' : 'unhealthy',
    checks,
    uptime: process.uptime(),
  });
});

**Liveness vs readiness:**

K8s pattern:

**Liveness:** Is server alive?
app.get('/health/live', (req, res) => res.json({ status: 'ok' }));

**Readiness:** Can serve traffic?
app.get('/health/ready', async (req, res) => {
  // Check DB, cache, etc.
  res.status(200).json({ status: 'ready' });
});

**APM tools — integrated:**

**Datadog APM:**

import tracer from 'dd-trace';

tracer.init({
  env: process.env.NODE_ENV,
  service: 'my-api',
});

// Automatic instrumentation of Express, DB calls, etc.
// Logs + traces + metrics correlated.

**New Relic:**
Similar. One package, full observability.

**Request/response size:**

app.use((req, res, next) => {
  res.on('finish', () => {
    logger.info({
      method: req.method,
      url: req.url,
      status: res.statusCode,
      requestSize: req.headers['content-length'],
      responseSize: res.getHeader('content-length'),
    }, 'Request');
  });
  next();
});

**Common patterns:**

**1. Requests per user:**

logger.info({
  userId: req.user?.id,
  method: req.method,
  path: req.path,
}, 'Request');

**2. Slow request alerts:**

res.on('finish', () => {
  const duration = Date.now() - start;
  if (duration > 1000) {
    logger.warn({ duration, path: req.path }, 'Slow request');
  }
});

**3. Database query logging:**

const start = Date.now();
const result = await db.query(sql, params);
const duration = Date.now() - start;

if (duration > 100) {
  logger.warn({ duration, sql }, 'Slow query');
}

**4. Audit logging:**

logger.info({
  userId: req.user.id,
  action: 'delete_user',
  targetId: req.params.id,
  ip: req.ip,
}, 'Audit');

Permanent record for compliance.

**Log retention:**

- **Debug/info:** 7-30 days.
- **Error:** 90+ days.
- **Audit:** 1-7 years (compliance).

Rotate logs to prevent disk fill.

**Alerts:**

Set up alerts on:
- 500 error spike.
- Response time p99 > threshold.
- Error rate > 1%.
- Failed logins spike.
- Rate limit hits spike.

Slack/PagerDuty integration.

**Development logging:**

**morgan 'dev' output:**
GET /users 200 15ms

**pino-pretty for readable dev:**

npm install pino-pretty

node app.js | pino-pretty

Colored, readable in dev. JSON in prod.

Or dynamic:
const logger = pino({
  transport: process.env.NODE_ENV === 'development' ? {
    target: 'pino-pretty',
  } : undefined,
});

**Production checklist:**

1. ✅ Request logs (pino-http).
2. ✅ App logs (pino with context).
3. ✅ Error monitoring (Sentry).
4. ✅ Metrics endpoint (prom-client).
5. ✅ Health check endpoint.
6. ✅ Log aggregation (Datadog/ELK).
7. ✅ Log level configurable.
8. ✅ Request ID correlation.
9. ✅ Redaction for secrets.
10. ✅ Alerts configured.

**Common mistakes:**

**1. console.log everywhere:**
Unstructured, slow, no context.

Fix: Proper logger.

**2. Logging secrets:**
Big security breach.

Fix: Redaction.

**3. No request correlation:**
Can't trace single request.

Fix: Request IDs.

**4. Too verbose:**
Noise drowns signal.

Fix: Appropriate levels.

**5. Not enough context:**
"Error" with no details.

Fix: Structured fields.

**6. Blocking IO for logging:**
File writes slow requests.

Fix: Async transports.

**7. No log rotation:**
Disk fills up.

Fix: logrotate, Docker log drivers.

**8. Logging to multiple places:**
Logs scattered.

Fix: Centralize (stdout → aggregator).

**9. No metrics:**
Only know when users complain.

Fix: Prometheus + Grafana.

**10. Alert fatigue:**
Too many alerts → ignored.

Fix: Alerts for critical only.

**Interview answer:**
"Three layers hain production logging me. (1) Request logging — morgan (human-readable dev, colored output), pino-http (production-grade structured JSON logs, high performance, redaction built-in) — logs stream to central aggregator (Datadog, ELK Stack, Grafana Loki, Splunk, CloudWatch) via collector (Fluentd/Vector/Filebeat); request ID correlation critical (uuid per request in headers + logs) to trace single request across logs. (2) Application logging — structured logger like pino ya winston, consistent levels (trace, debug, info, warn, error, fatal) use karo, context include karo (requestId, userId, action, metadata) structured fields me — 'User 42 logged in' instead 'User logged in' with { userId: 42, action: 'login' } object — easier to search/filter in aggregator; child loggers (logger.child({ requestId })) contextual info auto-inject karte hain. Environment-based log levels (dev debug, prod info). (3) Error monitoring — Sentry (most popular) unhandled errors capture karta hai with stack traces, breadcrumbs (lead-up events), user context, release info; Express integration: Sentry.Handlers.requestHandler first, errorHandler before your error middleware; manual capture Sentry.captureException with extra context. Alternatives: Rollbar, Datadog APM, New Relic. Ops ke liye: /health endpoint (liveness — is alive), /health/ready (readiness — can serve), /metrics endpoint prom-client se (Prometheus scrapes → Grafana dashboards — HTTP request duration histogram, request counter, business metrics like purchases_total). Critical: secrets, raw tokens, PII logs me never — logger redaction config karo (pino redact paths: ['password', 'req.headers.authorization', '*.apiKey'], censor '[REDACTED]'). APM integrated tools (Datadog dd-trace, New Relic) automatic instrumentation of Express + DB calls + logs + traces + metrics correlated. Alerts setup: 500 error spike, response time p99 > threshold, error rate > 1%, failed logins spike (security), rate limit hits (abuse detection) — Slack/PagerDuty integration. Common gotchas: console.log everywhere (unstructured), logging secrets, no request correlation, too verbose (noise), file sync writes blocking (async transports), no log rotation (disk fills)."`,
    example: `import pinoHttp from 'pino-http';
app.use(pinoHttp({ redact: ['req.headers.authorization'] }));
app.get('/health', (req, res) => res.json({ ok: true }));`,
  },

  {
    question: "REST API design best practices",
    difficulty: 'Medium',
    answer: `A few practical rules that go a long way:

Use nouns for resources — /users, /orders — not verbs. HTTP methods already describe the verb (GET, POST, PUT, PATCH, DELETE).

Use plural resource names consistently.

Return the correct status code — 200 OK, 201 Created, 204 No Content, 400 Bad Request, 401 Unauthorized, 403 Forbidden, 404 Not Found, 409 Conflict, 422 Unprocessable, 500 Internal Server Error.

For list endpoints, support pagination (cursor is better than offset for large sets), filtering, sorting and partial response fields.

Version your API (/v1/users). Breaking changes go in a new version so existing clients don't break.

Document with OpenAPI / Swagger — self-documenting and generates typed clients.

Use consistent error shapes — { error: { code, message, details } } so clients can parse errors uniformly.

Secure with authentication, rate limiting, HTTPS and input validation (zod/joi) on every endpoint.`,
    hinglish: `REST API design apne aap me complete topic hai. Senior roles me specifically "scalable, maintainable REST API kaise design karte ho" aata hai.

**REST = Representational State Transfer**

Architectural style for web services:
- Stateless.
- Resource-oriented.
- Standard HTTP methods.
- Standard status codes.
- JSON/XML representation.

Roy Fielding ne 2000 me define kiya (PhD thesis).

**Resource-oriented design:**

Resources = nouns (not verbs):

**Good (nouns):**
GET /users
POST /users
GET /orders/42
PUT /products/10

**Bad (verbs):**
GET /getUsers
POST /createUser
GET /showOrder
POST /updateProduct

HTTP methods already say the verb.

**Plural resources:**

Consistent plural naming:

- /users (not /user).
- /orders (not /order).
- /products.

Even single resource:
GET /users/42 (not /user/42).

Exception: /me, /profile (singular identity).

**HTTP methods — semantic:**

- **GET** — retrieve (idempotent, safe).
- **POST** — create (not idempotent).
- **PUT** — replace (idempotent).
- **PATCH** — partial update (idempotent ideally).
- **DELETE** — delete (idempotent).
- **HEAD** — like GET but no body.
- **OPTIONS** — CORS preflight, API capabilities.

**Idempotent:** Same request multiple times = same result.

PUT /users/42 { name: 'A' } — always sets name to A.
POST /users { name: 'A' } — creates new user each time.

**Standard patterns:**

**List + CRUD:**

GET    /users         → list all (with filters/pagination)
POST   /users         → create new
GET    /users/:id     → get one
PUT    /users/:id     → replace entire
PATCH  /users/:id     → partial update
DELETE /users/:id     → delete

**Nested resources:**

GET /users/:userId/orders — user's orders
POST /users/:userId/orders — create order for user
GET /users/:userId/orders/:orderId

But avoid deep nesting (>2 levels):
BAD: /users/:uid/orders/:oid/items/:iid/products/:pid

GOOD: /users/:uid/orders/:oid + /items/:iid

**Status codes — use correctly:**

**2xx — Success:**
- **200 OK** — success with body.
- **201 Created** — resource created, include Location header.
- **202 Accepted** — queued for processing.
- **204 No Content** — success, no body (DELETE, PUT).

**3xx — Redirection:**
- **301 Moved Permanently**.
- **302 Found** — temp redirect.
- **304 Not Modified** — cache valid.

**4xx — Client error:**
- **400 Bad Request** — malformed request.
- **401 Unauthorized** — not authenticated.
- **403 Forbidden** — authenticated but no permission.
- **404 Not Found** — resource missing.
- **405 Method Not Allowed** — method wrong for resource.
- **409 Conflict** — version/state conflict.
- **410 Gone** — permanently removed.
- **422 Unprocessable Entity** — validation failed.
- **429 Too Many Requests** — rate limited.

**5xx — Server error:**
- **500 Internal Server Error** — generic bug.
- **502 Bad Gateway** — upstream error.
- **503 Service Unavailable** — overloaded/maintenance.
- **504 Gateway Timeout** — upstream timeout.

**201 Created example:**

app.post('/users', async (req, res) => {
  const user = await db.createUser(req.body);
  res.status(201)
     .setHeader('Location', \`/users/\${user.id}\`)
     .json(user);
});

**204 No Content example:**

app.delete('/users/:id', async (req, res) => {
  await db.deleteUser(req.params.id);
  res.sendStatus(204); // no body
});

**Pagination:**

For list endpoints with many items:

**Offset-based (simple):**

GET /users?page=1&limit=20

app.get('/users', async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = Math.min(parseInt(req.query.limit) || 20, 100);
  const offset = (page - 1) * limit;

  const [users, total] = await Promise.all([
    db.users.find({ offset, limit }),
    db.users.count()
  ]);

  res.json({
    data: users,
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
    }
  });
});

Response:
{
  "data": [...],
  "pagination": {
    "page": 1,
    "limit": 20,
    "total": 500,
    "totalPages": 25
  }
}

**Cursor-based (recommended for large sets):**

GET /users?cursor=abc123&limit=20

Benefits:
- Consistent with inserts/deletes.
- Faster (no offset scan).
- Scales to millions.

app.get('/users', async (req, res) => {
  const { cursor, limit = 20 } = req.query;

  const users = await db.users.find({
    where: cursor ? { id: { gt: cursor } } : {},
    orderBy: { id: 'asc' },
    take: parseInt(limit) + 1, // one extra to check hasMore
  });

  const hasMore = users.length > limit;
  if (hasMore) users.pop();

  res.json({
    data: users,
    pagination: {
      nextCursor: hasMore ? users[users.length - 1].id : null,
      hasMore,
    }
  });
});

**Filtering:**

GET /users?role=admin&active=true

app.get('/users', (req, res) => {
  const filters = {};
  if (req.query.role) filters.role = req.query.role;
  if (req.query.active !== undefined) filters.active = req.query.active === 'true';

  const users = await db.users.find({ where: filters });
  res.json(users);
});

**Advanced filtering:**

GET /users?age[gte]=18&age[lt]=65

Parse:
req.query.age = { gte: '18', lt: '65' }

**Sorting:**

GET /users?sort=name:asc,createdAt:desc

Parse:
const sort = req.query.sort.split(',').map(s => {
  const [field, dir] = s.split(':');
  return { [field]: dir || 'asc' };
});

**Field selection:**

GET /users?fields=id,name,email

Only return specified fields:
app.get('/users', async (req, res) => {
  const fields = req.query.fields?.split(',');
  const users = await db.users.find({ select: fields });
  res.json(users);
});

**Searching:**

GET /users?q=anuruddh

Or:
GET /users?search=anuruddh

**API versioning:**

Breaking changes go in new version:

**Option 1 — URL path:**
/v1/users
/v2/users

Most common.

**Option 2 — Header:**
Accept: application/vnd.myapp.v2+json

**Option 3 — Query param:**
/users?version=2

**Deprecation:**

Return deprecation header:
Deprecation: true
Sunset: Sun, 11 Nov 2025 23:59:59 GMT
Link: </v2/users>; rel="successor-version"

**Error responses:**

Consistent shape:

{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Invalid input",
    "details": [
      { "field": "email", "message": "Invalid format" },
      { "field": "age", "message": "Must be at least 18" }
    ]
  }
}

Benefits:
- Clients parse error.code programmatically.
- Human-readable message.
- Details for form validation.

**Not just error strings:**

BAD:
{ "error": "Something went wrong" }

GOOD:
{
  "error": {
    "code": "INSUFFICIENT_FUNDS",
    "message": "Account balance too low"
  }
}

**OpenAPI / Swagger documentation:**

Self-documenting APIs:

Using tsoa, zod-to-openapi, or manual OpenAPI spec.

Example with zod + zod-to-openapi:

import { OpenAPIRegistry } from '@asteasolutions/zod-to-openapi';

const registry = new OpenAPIRegistry();

const UserSchema = z.object({
  id: z.string(),
  name: z.string(),
  email: z.string().email(),
}).openapi('User');

registry.registerPath({
  method: 'get',
  path: '/users/{id}',
  summary: 'Get user by ID',
  parameters: [
    { name: 'id', in: 'path', required: true, schema: z.string() }
  ],
  responses: {
    200: { content: { 'application/json': { schema: UserSchema } } },
    404: { description: 'User not found' },
  },
});

// Generate OpenAPI JSON
const generator = new OpenApiGeneratorV3(registry.definitions);
const document = generator.generateDocument({
  openapi: '3.0.0',
  info: { title: 'My API', version: '1.0.0' },
});

Serve Swagger UI:
import swaggerUi from 'swagger-ui-express';
app.use('/docs', swaggerUi.serve, swaggerUi.setup(document));

Visit /docs → interactive API explorer + typed client generation.

**Input validation:**

Every endpoint — zod schema:

const createUserSchema = z.object({
  email: z.string().email(),
  password: z.string().min(12),
  name: z.string().min(2).max(100),
  age: z.number().int().min(13),
});

app.post('/users', (req, res) => {
  const data = createUserSchema.parse(req.body);
  // data is typed + valid
  // ...
});

**HATEOAS (hypermedia):**

Include links in responses:

{
  "id": 42,
  "name": "A",
  "_links": {
    "self": "/users/42",
    "orders": "/users/42/orders",
    "edit": "/users/42"
  }
}

Clients navigate via links — more discoverable.

**Rarely implemented fully — complexity vs benefit.**

**Rate limiting per API key/user:**

GET /users
X-API-Key: user-key-123

Rate limit:
- Free: 100/day.
- Pro: 10000/day.
- Enterprise: unlimited.

**Caching:**

**ETag:**

GET /users/42 → 200 OK
ETag: "abc123"
Body: {...}

Later:
GET /users/42
If-None-Match: "abc123"

→ 304 Not Modified (no body, use cache).

**Cache-Control:**

Cache-Control: public, max-age=3600

**Idempotency keys:**

For POST (not naturally idempotent):

POST /payments
Idempotency-Key: abc123
{ amount: 100 }

Server checks:
- If key seen: return previous response.
- If new: process and save key.

Prevents duplicate payments on retry.

**Partial updates — PATCH:**

**JSON Merge Patch (RFC 7396):**

PATCH /users/42
{ "email": "new@example.com" }

Only email updated, others unchanged.

**JSON Patch (RFC 6902) — operations:**

PATCH /users/42
[
  { "op": "replace", "path": "/email", "value": "new@example.com" },
  { "op": "add", "path": "/tags/-", "value": "premium" }
]

More complex but explicit.

**Bulk operations:**

**Bulk create:**
POST /users/bulk
[ { name: 'A' }, { name: 'B' }, { name: 'C' } ]

**Response:**
{
  "created": 3,
  "users": [...]
}

**Partial failure handling:**
{
  "results": [
    { "status": "success", "id": 1 },
    { "status": "error", "error": "Email exists" },
    { "status": "success", "id": 3 }
  ]
}

**Asynchronous operations:**

Long-running tasks:

POST /reports/generate
→ 202 Accepted
{
  "jobId": "abc123",
  "statusUrl": "/jobs/abc123"
}

Client polls:
GET /jobs/abc123
→ { "status": "pending" }

Or:
→ { "status": "completed", "resultUrl": "/reports/xyz789" }

**Webhooks:**

Push notifications to clients:

POST /webhooks
{
  "url": "https://client.com/webhook",
  "events": ["user.created", "order.completed"]
}

When event occurs, server POSTs to client URL.

Include signature for verification:
X-Signature: sha256=abc123...

**CORS for public APIs:**

app.use(cors({ origin: '*' })); // if truly public

Or specific origins for authenticated APIs.

**Content negotiation:**

Request:
Accept: application/json

Respond with JSON.

Or:
Accept: application/xml

Respond with XML (rarely used today).

Usually just JSON.

**Security checklist:**

1. ✅ HTTPS everywhere.
2. ✅ Authentication (JWT/sessions).
3. ✅ Authorization per endpoint.
4. ✅ Input validation (zod).
5. ✅ Rate limiting (per user).
6. ✅ CORS properly configured.
7. ✅ Security headers (helmet).
8. ✅ SQL injection prevention.
9. ✅ XSS prevention.
10. ✅ Secrets in env/vault.

**Testing:**

API contract tests with supertest:

test('POST /users creates user', async () => {
  const res = await request(app)
    .post('/users')
    .send({ name: 'A', email: 'a@b.com', password: 'longpass123' });

  expect(res.status).toBe(201);
  expect(res.body).toMatchObject({
    name: 'A',
    email: 'a@b.com',
  });
  expect(res.body).not.toHaveProperty('password');
  expect(res.headers.location).toBeDefined();
});

**Postman/Insomnia collections:**

Share API collections with team — testing + documentation.

**Common mistakes:**

**1. Verbs in URLs:**
/getUsers, /createUser — bad.

**2. Inconsistent naming:**
/user vs /users mixed.

**3. Wrong status codes:**
200 for created (should be 201), 200 for errors.

**4. No pagination:**
Return 10000 users = slow + memory.

**5. Inconsistent error shapes:**
Different errors different format.

**6. Exposing internals:**
Return DB ids, internal fields.

**7. No versioning:**
Breaking changes = client breaks.

**8. Chatty APIs:**
Need 10 requests for one screen.

Fix: Composite endpoints or GraphQL.

**9. No docs:**
Developers reverse-engineer.

**10. Inconsistent authentication:**
Some endpoints protected, some not.

**Modern alternatives:**

**GraphQL:**
- Single endpoint.
- Query specific fields.
- Nested relations.
- Apollo Server, Yoga.

**tRPC:**
- Type-safe end-to-end.
- No schema maintenance.
- Great DX.

**gRPC:**
- Binary protocol.
- Code generation.
- Microservices.

REST still default for public APIs.

**Interview answer:**
"REST API design me practical rules jo go a long way: (1) Resource nouns use karo, plural consistently (/users not /getUsers, /orders not /order) — HTTP methods already describe verb (GET retrieve, POST create, PUT replace, PATCH partial update, DELETE). (2) Correct status codes return karo — 2xx success (200 OK with body, 201 Created with Location header, 204 No Content for DELETE/PUT), 4xx client errors (400 Bad Request, 401 Unauthorized, 403 Forbidden, 404 Not Found, 409 Conflict for state mismatch, 422 Unprocessable Entity validation, 429 Too Many Requests), 5xx server errors (500 generic bug, 503 Service Unavailable, 504 Gateway Timeout). (3) List endpoints me pagination (cursor-based bade datasets ke liye better than offset — consistent with inserts/deletes, O(log n) vs O(n) scan), filtering (?role=admin&active=true), sorting (?sort=name:asc,createdAt:desc), field selection (?fields=id,name) — band-widt save, partial responses. (4) Versioning /v1/users /v2/users (URL path most common, header-based alternative Accept: application/vnd.myapp.v2+json), breaking changes new version me, deprecation headers (Deprecation: true, Sunset date, Link: successor). (5) OpenAPI/Swagger documentation self-documenting APIs (zod-to-openapi se schema me se generate, swagger-ui-express se interactive explorer, typed clients auto-generate different languages me). (6) Consistent error shapes { error: { code, message, details } } — clients programmatically error.code parse karen, human-readable message aur details array validation errors ke liye (fields with specific messages). (7) Security: Authentication (JWT/sessions), Authorization per endpoint, rate limiting (per user tier-based), HTTPS mandatory, input validation (zod/joi) every endpoint. (8) Advanced patterns: HATEOAS links in responses, ETag/If-None-Match caching, Cache-Control, idempotency keys POST non-idempotent operations ke liye (payments duplicate prevent on retry), PATCH JSON Merge Patch simple ya JSON Patch operations, bulk operations partial failure results, async operations 202 Accepted + jobId statusUrl polling, webhooks push notifications with X-Signature verification. (9) Testing: supertest contract tests karo har endpoint pe, Postman/Insomnia collections share with team. Common mistakes: verbs in URLs, wrong status codes (200 for 201 Created), no pagination (10000 items response), inconsistent error shapes, exposing internal DB fields, breaking changes without versioning, chatty APIs (10 requests per screen — consider GraphQL/tRPC), inconsistent authentication across endpoints."`,
  },
];
