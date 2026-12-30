export const mern = [
  {
    question: "What is the MERN Stack, and why is it popular?",
    difficulty: 'Easy',
    answer: `**MERN** is a full-stack JavaScript stack: **M**ongoDB (database) + **E**xpress.js (backend framework) + **R**eact (frontend UI) + **N**ode.js (JavaScript runtime). One language — JavaScript — from the database all the way to the browser.

**Why it's popular**:
- **Single language** — share types, utilities, validation (Zod) across front and back.
- **JSON-native** — MongoDB stores documents, Express sends JSON, React consumes JSON. No ORM impedance mismatch like with SQL.
- **Huge ecosystem** — npm has a package for everything.
- **Fast prototyping** — build + deploy an MVP in days.
- **Hot-reload dev loop** — nodemon + Vite/Webpack = fast feedback.

**Typical architecture**:
\`\`\`
[Browser] ←HTTPS→ [React (CRA / Vite / Next.js)]
                        ↓ fetch / axios
                 [Express.js API on Node.js]
                        ↓ Mongoose ODM
                   [MongoDB Atlas / self-hosted]
\`\`\`

**When MERN is a good fit**:
- Real-time apps (chat, dashboards) — Node's event loop handles many connections.
- CMS-backed sites, admin panels.
- Prototypes and startups moving fast.

**When to think twice**:
- Heavy relational data (orders, invoices, reporting) — PostgreSQL fits better than MongoDB.
- Strict schema requirements — MongoDB's flexibility can hurt if you need enforcement.
- Highly CPU-bound workloads — Node's single-thread event loop struggles; use Go/Rust/Java.

**Related stacks**:
- **MEAN** — same but **A**ngular instead of React.
- **MEVN** — **V**ue instead of React.
- **PERN** — **P**ostgreSQL instead of MongoDB.
- **T3 stack** (Next.js + tRPC + Prisma + TypeScript) — modern evolution.`,
    hinglish: `### MERN kya hai

4 tech ka combo — **M**ongoDB + **E**xpress + **R**eact + **N**ode. Sab JavaScript based.

| Layer | Tech | Role |
|---|---|---|
| Database | **MongoDB** | NoSQL document store |
| Backend | **Express** | REST API framework |
| Frontend | **React** | UI library |
| Runtime | **Node.js** | Server-side JS |

### Popular kyun?

- **Ek language** — JS/TS front-end, back-end dono me
- **JSON native** — DB JSON documents, Express JSON responses, React JSON consume
- **Huge ecosystem** — npm pe sab kuch
- **Fast prototype** — MVP days me
- **Shared code** — types, utils, validation (Zod) share front-back

### Architecture

\\\`\\\`\\\`
Browser → React (Vite / Next.js)
           ↓ fetch / axios
         Express.js (Node.js)
           ↓ Mongoose
         MongoDB (Atlas)
\\\`\\\`\\\`

### Kab MERN best

- **Real-time apps** (chat, dashboards) — Node event loop fits
- **CMS, admin panels**
- **Startup MVPs** — fast iteration

### Kab think karo

- **Heavy relational data** (orders, invoices) — Postgres better
- **Strict schema** — MongoDB flexibility sometimes hurts
- **CPU-bound heavy** — Node single-thread struggles

### Related stacks

- **MEAN** — Angular instead of React
- **MEVN** — Vue instead
- **PERN** — PostgreSQL instead of Mongo
- **T3** — Next.js + tRPC + Prisma + TS (modern)

### Interview trick

MERN "stack" word sun ke 4 cheezon ko confuse mat karo:
- Mongo DB layer
- Express API layer
- React UI layer
- Node runtime (not visible but hosts Express)`,
    example: `// ========== Typical MERN API project structure ==========
// mern-app/
//   backend/
//     src/
//       app.js              ← Express app
//       server.js           ← Node entry point
//       config/db.js         ← Mongoose connection
//       models/
//         User.js
//         Post.js
//       routes/
//         auth.js
//         posts.js
//       middleware/
//         auth.js
//     package.json
//   frontend/
//     src/
//       App.jsx
//       components/
//       pages/
//       api/
//         client.js          ← axios / fetch wrapper
//     package.json
//   package.json            ← monorepo workspaces

// ========== Example: tiny MERN slice ==========

// backend/models/Post.js
import mongoose from 'mongoose';

const PostSchema = new mongoose.Schema({
  title: { type: String, required: true },
  content: String,
  authorId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  createdAt: { type: Date, default: Date.now },
});

export const Post = mongoose.model('Post', PostSchema);

// backend/routes/posts.js
import { Router } from 'express';
import { Post } from '../models/Post.js';

const router = Router();

router.get('/', async (req, res) => {
  const posts = await Post.find().sort({ createdAt: -1 }).limit(20);
  res.json(posts);
});

router.post('/', async (req, res) => {
  const post = await Post.create(req.body);
  res.status(201).json(post);
});

export default router;

// backend/app.js
import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import postsRouter from './routes/posts.js';

const app = express();
app.use(cors());
app.use(express.json());
app.use('/api/posts', postsRouter);

await mongoose.connect(process.env.MONGO_URL);

app.listen(4000, () => console.log('API on :4000'));

// frontend/src/pages/Posts.jsx
import { useEffect, useState } from 'react';

export function Posts() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    fetch('http://localhost:4000/api/posts')
      .then(r => r.json())
      .then(setPosts);
  }, []);

  return (
    <ul>
      {posts.map(p => (
        <li key={p._id}>{p.title}</li>
      ))}
    </ul>
  );
}

// ========== package.json scripts (monorepo-lite) ==========
// {
//   "scripts": {
//     "dev": "concurrently \\"npm:dev:*\\"",
//     "dev:api": "cd backend && nodemon src/server.js",
//     "dev:web": "cd frontend && vite"
//   }
// }
`,
  },
  {
    question: "What is the difference between React and Angular?",
    difficulty: 'Medium',
    answer: `Both build single-page apps, but the philosophy and tooling differ sharply.

| | **React** | **Angular** |
|---|---|---|
| Type | **Library** (UI-only) | Full **framework** |
| Language | JS/TS/JSX | TypeScript (strongly encouraged) |
| Routing | Separate (\`react-router\`) | Built-in |
| State mgmt | External (Redux, Zustand, Jotai) | Built-in RxJS + Services |
| HTTP | External (fetch, axios) | Built-in HttpClient |
| Forms | External lib or roll-your-own | Reactive Forms, Template Forms |
| DI | Via hooks/Context | **Powerful dependency injection** |
| Change detection | Virtual DOM diffing | Zone.js + dirty check |
| Mobile | React Native | Ionic / NativeScript |
| Learning curve | Shallow start, steep later | Steeper upfront, flatter later |
| Backed by | Meta | Google |
| Templates | JSX (JS + XML) | HTML templates with directives |
| Reactivity | Explicit (\`setState\`, hooks) | Reactive by default (RxJS), signals |

**Philosophy difference**:
- **React** — "the view layer, make your own choices." You assemble routing, state, forms from the ecosystem. More flexibility, more decisions.
- **Angular** — "the batteries-included framework." Opinions already made. Less decision fatigue, more consistency across Angular projects.

**Concrete example — click handler**:

React:
\`\`\`tsx
function Button() {
  const [count, setCount] = useState(0);
  return <button onClick={() => setCount(c => c + 1)}>{count}</button>;
}
\`\`\`

Angular:
\`\`\`ts
@Component({
  template: \`<button (click)="count = count + 1">{{count}}</button>\`,
})
export class ButtonComponent {
  count = 0;
}
\`\`\`

**When to pick which**:
- **React**: startups, flexibility, huge hiring pool, many jobs.
- **Angular**: large enterprise teams, strict opinions help consistency, deep DI systems needed, Java/TS-heavy teams migrating.

**Not a technical verdict**: both are mature, performant, well-supported. Pick based on team skills, project constraints, and hiring market in your region.`,
    hinglish: `### Fundamental difference

- **React** = **library** (UI only). Baaki kuch bhi — routing, state, forms — ecosystem se pick karo.
- **Angular** = **framework**. Routing, forms, HTTP, DI, state — sab built-in opinions.

### Side by side

| Feature | React | Angular |
|---|---|---|
| Type | Library | Framework |
| Lang | JS/TS/JSX | TypeScript (strict) |
| Routing | External (react-router) | Built-in |
| State | External (Redux/Zustand) | RxJS + Services |
| HTTP | fetch/axios | HttpClient |
| Forms | External | Reactive/Template forms |
| DI | Hooks/Context | **Strong DI container** |
| Updates | Virtual DOM | Zone.js / Signals |
| Templates | JSX | HTML + directives |
| Mobile | React Native | Ionic/NativeScript |
| Learning | Shallow start | Steep upfront |
| Owner | Meta | Google |

### Philosophy

- React: "Ek layer de rahe hain, baaki aapki marzi" → flexibility + decisions
- Angular: "Sab de diya, consistency banaye rakho" → less thinking, more conventions

### Click handler example

**React**:
\\\`\\\`\\\`jsx
function Button() {
  const [count, setCount] = useState(0);
  return <button onClick={() => setCount(c => c + 1)}>{count}</button>;
}
\\\`\\\`\\\`

**Angular**:
\\\`\\\`\\\`ts
@Component({
  selector: 'app-btn',
  template: \`<button (click)="count = count + 1">{{count}}</button>\`,
})
export class ButtonComponent {
  count = 0;
}
\\\`\\\`\\\`

### Kab kaunsa pick karo

| Scenario | Pick |
|---|---|
| Startup / MVP | React |
| Flexible stack | React |
| Hiring pool (India/global) | React (much larger) |
| Enterprise, strict conventions | Angular |
| Deep DI needs | Angular |
| Java/TS-heavy team | Angular |
| Tight bundle size matter | React (generally smaller) |

### Mistakes

- ❌ "React better than Angular" — depends on team/project
- ❌ Comparing Next.js (framework) directly with Angular (framework) ka React se — not fair
- ❌ Angular ko AngularJS (old, deprecated v1.x) samajh lena — Angular 2+ complete rewrite`,
    example: `// ========== 1. Component — React ==========
// React: function + JSX
import { useState } from 'react';

export function UserProfile({ userId }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(\`/api/users/\${userId}\`)
      .then(r => r.json())
      .then(data => {
        setUser(data);
        setLoading(false);
      });
  }, [userId]);

  if (loading) return <p>Loading...</p>;
  return <h1>{user.name}</h1>;
}

// ========== 2. Component — Angular ==========
// Angular: class + decorator + template + DI
import { Component, Input, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-user-profile',
  template: \`
    <p *ngIf="loading">Loading...</p>
    <h1 *ngIf="user">{{user.name}}</h1>
  \`,
})
export class UserProfileComponent implements OnInit {
  @Input() userId!: string;
  user: any = null;
  loading = true;

  constructor(private http: HttpClient) {}   // dependency injection

  ngOnInit() {
    this.http.get(\`/api/users/\${this.userId}\`).subscribe(data => {
      this.user = data;
      this.loading = false;
    });
  }
}

// ========== 3. State management ==========
// React: external lib (Zustand example)
import { create } from 'zustand';

const useStore = create((set) => ({
  count: 0,
  increment: () => set((s) => ({ count: s.count + 1 })),
}));

function Counter() {
  const { count, increment } = useStore();
  return <button onClick={increment}>{count}</button>;
}

// Angular: Service with RxJS BehaviorSubject
import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class CounterService {
  private count$ = new BehaviorSubject(0);
  readonly value$ = this.count$.asObservable();

  increment() { this.count$.next(this.count$.value + 1); }
}

@Component({
  selector: 'app-counter',
  template: \`
    <button (click)="service.increment()">{{service.value$ | async}}</button>
  \`,
})
export class CounterComponent {
  constructor(public service: CounterService) {}
}

// ========== 4. Forms ==========
// React: react-hook-form
import { useForm } from 'react-hook-form';

function LoginForm() {
  const { register, handleSubmit } = useForm();
  return (
    <form onSubmit={handleSubmit(d => console.log(d))}>
      <input {...register('email', { required: true })} />
      <input {...register('password')} type="password" />
      <button>Login</button>
    </form>
  );
}

// Angular: Reactive Forms (built-in)
import { FormBuilder, Validators } from '@angular/forms';

@Component({
  template: \`
    <form [formGroup]="form" (ngSubmit)="submit()">
      <input formControlName="email" />
      <input formControlName="password" type="password" />
      <button type="submit">Login</button>
    </form>
  \`,
})
export class LoginFormComponent {
  form = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: [''],
  });

  constructor(private fb: FormBuilder) {}
  submit() { console.log(this.form.value); }
}

// ========== Takeaway ==========
// Both achieve the same goal. React is less ceremony but requires decisions;
// Angular has more ceremony but almost zero decisions across big teams.
`,
  },
  {
    question: "What is MongoDB, and how is it different from traditional SQL databases?",
    difficulty: 'Medium',
    answer: `**MongoDB** is a NoSQL **document database**. Instead of tables with rows, it stores **collections** of **documents** (JSON-like objects). Flexible schema, horizontal scaling by design, rich query language.

**Core concepts**:
| SQL | MongoDB |
|---|---|
| Database | Database |
| Table | Collection |
| Row | Document (BSON — binary JSON) |
| Column | Field |
| Join | \`$lookup\` or nested docs |
| Primary key | \`_id\` (ObjectId by default) |
| Schema (DDL) | Flexible — defined in your app (Mongoose) |

**Example document**:
\`\`\`json
{
  "_id": ObjectId("67..."),
  "email": "anu@example.com",
  "name": "Anurudh",
  "profile": {
    "bio": "SDE2",
    "skills": ["React", "Node"]
  },
  "createdAt": ISODate("2026-01-01T...")
}
\`\`\`

Note the nested object and array — in SQL you'd have 3 tables and 2 joins.

**MongoDB vs SQL**:

| Dimension | SQL (PostgreSQL/MySQL) | MongoDB |
|---|---|---|
| **Schema** | Fixed, enforced by DB | Flexible, enforced by app |
| **Joins** | Easy, performant with proper indexes | Limited (\`$lookup\`); prefer embedded docs |
| **ACID transactions** | Full, multi-row, decades-tested | Multi-document transactions since 4.0 (slower) |
| **Scaling** | Vertical mostly; sharding complex | **Horizontal built-in** (sharding native) |
| **Query language** | SQL (standardized) | JS-like MQL + aggregation pipeline |
| **Best for** | Transactional, relational data, reporting | Flexible data, high write throughput, nested/semi-structured |
| **Indexes** | B-tree, hash, GIN | B-tree, geospatial, text, compound, TTL |
| **Reporting** | Powerful SQL, mature BI tools | \`$facet\`, aggregation; BI tools catching up |

**When MongoDB wins**:
- Rapidly evolving schemas (startup, CMS, content).
- Data is naturally hierarchical (nested documents).
- High write throughput, horizontal scale from day one.
- Events, logs, IoT streams, sensor data.
- Geospatial queries.

**When SQL wins**:
- Financial / accounting / ERP — rows and relations everywhere.
- Complex multi-table reporting with heavy joins.
- Strict schema enforcement is a safety requirement.
- Mature BI tooling matters.

**Mongoose** (Node.js ODM) adds schema validation on top of MongoDB's flexibility — best of both worlds for MERN.

**Modern MongoDB features**:
- Transactions (since 4.0).
- Change streams (like Postgres \`LISTEN/NOTIFY\`).
- Time-series collections.
- Atlas managed cloud with search, charts, triggers.`,
    hinglish: `### MongoDB — document database

Rows/tables ki jagah **collections** of **documents** (JSON-like objects). Flexible schema, horizontal scale, rich queries.

### Vocabulary mapping

| SQL | MongoDB |
|---|---|
| Database | Database |
| Table | Collection |
| Row | Document (BSON) |
| Column | Field |
| JOIN | \`$lookup\` or embed |
| Primary key | \`_id\` (ObjectId) |
| DDL schema | Flexible / Mongoose |

### Example document

\\\`\\\`\\\`json
{
  "_id": "67abc...",
  "email": "anu@example.com",
  "name": "Anurudh",
  "profile": {
    "bio": "SDE2",
    "skills": ["React", "Node"]
  },
  "orders": [
    { "id": "o1", "total": 999, "items": [...] }
  ]
}
\\\`\\\`\\\`

SQL me yeh 3 tables + 2 JOINs lagti — MongoDB me ek document.

### Comparison table

| Dimension | SQL | MongoDB |
|---|---|---|
| Schema | Fixed, DB-enforced | Flexible, app-enforced |
| Joins | Easy + fast | \`$lookup\` limited; embed preferred |
| ACID | Full, multi-row | Multi-doc since 4.0 (slower) |
| Scaling | Vertical mostly | **Horizontal built-in** |
| Query | SQL | MQL + aggregation |
| Reporting | Mature | \`$facet\`, improving |
| Writes/sec | Medium | High |

### Kab MongoDB win

- **Rapidly changing schema** (startup, CMS)
- **Nested hierarchical data**
- **High write throughput** (logs, events, IoT)
- **Horizontal scale** day 1 se
- **Geospatial queries**

### Kab SQL win

- **Financial / accounting** data
- **Heavy reporting with joins**
- **Strict schema** required
- **Mature BI tools** chahiye

### MERN me best of both

**Mongoose** (ODM for MongoDB) schema validation add karti — MongoDB flexibility + SQL-style discipline.

### Modern MongoDB features

- **Transactions** (4.0+)
- **Change streams** — realtime data events
- **Time-series collections** — IoT friendly
- **Atlas** — managed cloud + search + charts

### Mistakes

- ❌ "MongoDB fast hamesha" — depends on query, index, workload
- ❌ Document me unlimited nesting — 16 MB limit per doc
- ❌ Reporting ke liye many joins — SQL better
- ❌ Schema flexibility abuse — corrupt documents hard to maintain
- ❌ Transaction ka overuse — MongoDB me slow`,
    example: `// ========== 1. MongoDB document vs SQL rows ==========
// SQL — 3 tables, 2 FK relationships
// CREATE TABLE users (id INT PRIMARY KEY, email TEXT, name TEXT);
// CREATE TABLE profiles (user_id INT, bio TEXT, FOREIGN KEY (user_id) REFERENCES users(id));
// CREATE TABLE skills (user_id INT, name TEXT, FOREIGN KEY (user_id) REFERENCES users(id));
//
// -- Query
// SELECT u.*, p.bio, ARRAY_AGG(s.name) as skills
// FROM users u
// LEFT JOIN profiles p ON u.id = p.user_id
// LEFT JOIN skills s ON u.id = s.user_id
// WHERE u.id = 42
// GROUP BY u.id, p.bio;

// MongoDB — one collection, one query
// db.users.findOne({ _id: ObjectId("67...") })
// Returns:
// {
//   _id: ObjectId("..."),
//   email: "anu@example.com",
//   name: "Anurudh",
//   profile: { bio: "SDE2" },
//   skills: ["React", "Node", "MongoDB"]
// }

// ========== 2. Basic CRUD ==========
// Insert
db.users.insertOne({
  email: 'anu@example.com',
  name: 'Anurudh',
  age: 28,
  skills: ['React', 'Node'],
});

// Find
db.users.find({ age: { $gte: 25 } });
db.users.find({ skills: 'React' });   // array contains
db.users.findOne({ email: 'anu@example.com' });

// Update
db.users.updateOne(
  { _id: ObjectId('67...') },
  { $set: { age: 29 }, $push: { skills: 'MongoDB' } }
);

// Delete
db.users.deleteOne({ _id: ObjectId('67...') });

// ========== 3. Aggregation pipeline ==========
db.orders.aggregate([
  { $match: { status: 'completed' } },
  { $group: {
      _id: '$userId',
      total: { $sum: '$amount' },
      count: { $sum: 1 },
  }},
  { $sort: { total: -1 } },
  { $limit: 10 },
]);
// → top 10 customers by total spending

// ========== 4. Indexes ==========
db.users.createIndex({ email: 1 }, { unique: true });
db.users.createIndex({ age: 1, name: 1 });   // compound
db.posts.createIndex({ content: 'text' });    // full-text search
db.events.createIndex({ createdAt: 1 }, { expireAfterSeconds: 86400 });   // TTL

// Query plan
db.users.find({ email: 'anu@example.com' }).explain('executionStats');

// ========== 5. Mongoose (in Node.js) ==========
import mongoose from 'mongoose';

const UserSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  name: { type: String, required: true },
  age: { type: Number, min: 0, max: 150 },
  skills: [String],
  profile: {
    bio: String,
    links: {
      github: String,
      linkedin: String,
    },
  },
  createdAt: { type: Date, default: Date.now },
});

// Validation at app level — compensates for flexible schema
UserSchema.pre('save', function (next) {
  if (this.isModified('email')) this.email = this.email.toLowerCase();
  next();
});

const User = mongoose.model('User', UserSchema);

// Use
await User.create({ email: 'A@B.com', name: 'A' });   // email stored lowercase
const users = await User.find({ age: { $gte: 25 } }).select('name email').lean();

// ========== 6. Transactions (ACID across docs) ==========
const session = await mongoose.startSession();
session.startTransaction();

try {
  await Order.create([{ userId, items, total }], { session });
  await Inventory.updateOne({ productId }, { $inc: { stock: -1 } }, { session });
  await User.updateOne({ _id: userId }, { $inc: { orderCount: 1 } }, { session });

  await session.commitTransaction();
} catch (err) {
  await session.abortTransaction();
  throw err;
} finally {
  session.endSession();
}

// ========== 7. Geospatial query ==========
db.restaurants.createIndex({ location: '2dsphere' });

db.restaurants.find({
  location: {
    $near: {
      $geometry: { type: 'Point', coordinates: [77.5946, 12.9716] },  // Bangalore
      $maxDistance: 5000,   // 5 km
    },
  },
});

// ========== 8. Change streams (realtime) ==========
const changeStream = User.watch();
changeStream.on('change', (change) => {
  console.log('Change detected:', change.operationType, change.fullDocument);
  // Emit via WebSocket to connected clients
});

// ========== 9. Sample queries that show MongoDB strength ==========

// Array query — user has specific skill
db.users.find({ skills: { $all: ['React', 'TypeScript'] } });

// Nested field query
db.users.find({ 'profile.bio': /SDE/ });

// Update nested array element
db.users.updateOne(
  { _id, 'orders.id': 'o1' },
  { $set: { 'orders.$.status': 'shipped' } }
);

// Rich conditional
db.users.find({
  $or: [
    { age: { $gte: 60 } },
    { subscription: 'premium' },
  ],
});
`,
  },
  {
    question: "What is Mongoose, and why do we use it in MERN applications?",
    difficulty: 'Medium',
    answer: `**Mongoose** is an **ODM** (Object Data Modeling library) for MongoDB in Node.js. It sits between your app and the raw MongoDB driver, adding **schema validation**, **types**, **middleware/hooks**, **population (joins)**, and a cleaner API.

**Without Mongoose** — raw MongoDB driver is flexible but:
- No schema enforcement — one bad write and your collection has mismatched docs.
- Manual type coercion.
- Verbose query builder.
- No lifecycle hooks (before save, after update).
- No convenient refs (joins).

**With Mongoose**:
\`\`\`ts
import mongoose from 'mongoose';

const UserSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true, lowercase: true },
  name: { type: String, required: true, minlength: 2 },
  age: { type: Number, min: 0, max: 150 },
  role: { type: String, enum: ['user', 'admin'], default: 'user' },
  createdAt: { type: Date, default: Date.now },
});

export const User = mongoose.model('User', UserSchema);

// Save — validation runs automatically
await User.create({ email: 'A@B.com', name: 'A', age: 28 });
\`\`\`

**Key features**:

1. **Schema + validation**:
\`\`\`ts
{ email: { type: String, required: true, match: /^\\S+@\\S+$/ } }
\`\`\`

2. **Types** — casting (\`'28'\` → \`28\`), default values.

3. **Middleware hooks**:
\`\`\`ts
UserSchema.pre('save', async function () {
  if (this.isModified('password')) this.password = await bcrypt.hash(this.password, 10);
});
\`\`\`

4. **Virtual fields**:
\`\`\`ts
UserSchema.virtual('fullName').get(function () {
  return \`\${this.firstName} \${this.lastName}\`;
});
\`\`\`

5. **Instance methods**:
\`\`\`ts
UserSchema.methods.comparePassword = function (plain) {
  return bcrypt.compare(plain, this.password);
};
\`\`\`

6. **Populate (refs)**:
\`\`\`ts
const PostSchema = new mongoose.Schema({
  title: String,
  authorId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
});

const posts = await Post.find().populate('authorId', 'name email');
// Each post now has authorId as the full User object (only name + email)
\`\`\`

7. **Query builder**:
\`\`\`ts
const users = await User.find({ age: { $gte: 18 } })
  .select('name email')
  .sort({ createdAt: -1 })
  .limit(20)
  .lean();   // return plain objects, faster
\`\`\`

**When NOT to use Mongoose**:
- Very simple, read-heavy workloads where raw driver is fast enough.
- Microservices doing one thing — raw driver avoids the ODM overhead.
- If you need the absolute latest MongoDB features before Mongoose catches up.

**Alternatives**: raw \`mongodb\` driver, **Prisma** (now supports MongoDB), **TypeGoose** (Mongoose + TS).

**\`.lean()\`** returns plain JS objects (no Mongoose magic) — much faster for reads where you don't need hooks/virtuals.`,
    hinglish: `### Mongoose kya hai

**ODM (Object Data Modeling)** library for MongoDB in Node.js. Raw MongoDB driver + Mongoose = schema validation, hooks, population (joins), cleaner API.

### Raw driver vs Mongoose

| Feature | Raw driver | Mongoose |
|---|---|---|
| Schema enforcement | ❌ None | ✅ Required/types/enum |
| Type coercion | Manual | Automatic |
| Lifecycle hooks | ❌ | ✅ pre/post save, remove |
| Populate (joins) | Manual | ✅ Clean API |
| Validation | Manual | Built-in |
| Virtual fields | ❌ | ✅ |
| Instance methods | ❌ | ✅ |
| Speed | Faster | Slight overhead |

### Example — User schema

\\\`\\\`\\\`ts
import mongoose from 'mongoose';

const UserSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
    match: /^\\S+@\\S+$/,
  },
  password: { type: String, required: true, minlength: 8 },
  name: { type: String, required: true },
  role: { type: String, enum: ['user', 'admin'], default: 'user' },
  profile: {
    bio: String,
    avatar: String,
  },
  createdAt: { type: Date, default: Date.now },
});

export const User = mongoose.model('User', UserSchema);
\\\`\\\`\\\`

### Key features

**1. Validation** — \`create\` time pe auto
\\\`\\\`\\\`ts
await User.create({ email: 'invalid', name: '' });  // throws ValidationError
\\\`\\\`\\\`

**2. Middleware hooks**
\\\`\\\`\\\`ts
UserSchema.pre('save', async function () {
  if (this.isModified('password')) {
    this.password = await bcrypt.hash(this.password, 10);
  }
});
\\\`\\\`\\\`

**3. Virtual fields** — DB me store nahi, runtime pe compute
\\\`\\\`\\\`ts
UserSchema.virtual('fullName').get(function () {
  return \`\${this.firstName} \${this.lastName}\`;
});
\\\`\\\`\\\`

**4. Instance methods**
\\\`\\\`\\\`ts
UserSchema.methods.comparePassword = function (plain) {
  return bcrypt.compare(plain, this.password);
};

const user = await User.findOne({ email });
const ok = await user.comparePassword(input);
\\\`\\\`\\\`

**5. Populate (joins)**
\\\`\\\`\\\`ts
const PostSchema = new mongoose.Schema({
  title: String,
  authorId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
});

const posts = await Post.find().populate('authorId', 'name email');
// authorId ab full User object hai (name + email only)
\\\`\\\`\\\`

**6. Query builder (chainable)**
\\\`\\\`\\\`ts
const users = await User.find({ age: { $gte: 18 } })
  .select('name email')
  .sort({ createdAt: -1 })
  .limit(20)
  .lean();                  // plain JS objects, faster
\\\`\\\`\\\`

### \`.lean()\` — important perf trick

Reads me jahan hooks/virtuals nahi chahiye, \`.lean()\` 3-5x faster. Mongoose documents wrap karne ka cost skip.

### Alternatives

- **Raw \`mongodb\` driver** — faster, no ceremony
- **Prisma** — now supports MongoDB, type-safe
- **TypeGoose** — Mongoose + strong TS decorators

### Mistakes

- ❌ Every read pe hooks fire — use \`.lean()\` for read-only
- ❌ Password hash hook me \`findOneAndUpdate\` use karna — hook doesn't fire by default on updates
- ❌ Populate har request pe — N+1 jaisa — selectively karo
- ❌ Transactions bhoolna mutations me — multi-doc consistency issue`,
    example: `// ========== 1. Full User model ==========
// models/User.js
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const UserSchema = new mongoose.Schema({
  email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true,
    lowercase: true,
    trim: true,
    match: [/^\\S+@\\S+\\.\\S+$/, 'Invalid email format'],
  },
  password: {
    type: String,
    required: true,
    minlength: 8,
    select: false,   // don't return by default
  },
  firstName: { type: String, required: true, trim: true },
  lastName: { type: String, required: true, trim: true },
  role: {
    type: String,
    enum: ['user', 'editor', 'admin'],
    default: 'user',
  },
  profile: {
    bio: { type: String, maxlength: 500 },
    avatar: String,
    links: {
      github: String,
      twitter: String,
    },
  },
  createdAt: { type: Date, default: Date.now },
  lastLogin: Date,
}, {
  timestamps: true,   // adds createdAt + updatedAt
  toJSON: {
    virtuals: true,
    transform(doc, ret) {
      delete ret.password;
      delete ret.__v;
      ret.id = ret._id;
      delete ret._id;
    },
  },
});

// Virtual — computed, not stored
UserSchema.virtual('fullName').get(function () {
  return \`\${this.firstName} \${this.lastName}\`;
});

// Virtual — relation (no FK stored)
UserSchema.virtual('posts', {
  ref: 'Post',
  localField: '_id',
  foreignField: 'authorId',
});

// Pre-save hook — hash password
UserSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 10);
  next();
});

// Instance method
UserSchema.methods.comparePassword = function (plain) {
  return bcrypt.compare(plain, this.password);
};

// Static method
UserSchema.statics.findByEmail = function (email) {
  return this.findOne({ email: email.toLowerCase() });
};

// Index
UserSchema.index({ email: 1 }, { unique: true });
UserSchema.index({ createdAt: -1 });

export const User = mongoose.model('User', UserSchema);

// ========== 2. Post model with ref ==========
// models/Post.js
import mongoose from 'mongoose';

const PostSchema = new mongoose.Schema({
  title: { type: String, required: true },
  slug: { type: String, unique: true },
  content: String,
  authorId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  tags: [String],
  published: { type: Boolean, default: false },
  publishedAt: Date,
}, { timestamps: true });

PostSchema.index({ authorId: 1, createdAt: -1 });
PostSchema.index({ tags: 1 });

export const Post = mongoose.model('Post', PostSchema);

// ========== 3. Usage ==========
// routes/auth.js
import { User } from '../models/User.js';

// Register
router.post('/register', async (req, res) => {
  try {
    const user = await User.create(req.body);   // password hashed via pre-save
    res.status(201).json(user);                   // password stripped via toJSON
  } catch (err) {
    if (err.code === 11000) {                    // duplicate key
      return res.status(409).json({ error: 'Email already registered' });
    }
    res.status(400).json({ error: err.message });
  }
});

// Login — select password back
router.post('/login', async (req, res) => {
  const user = await User.findOne({ email: req.body.email }).select('+password');
  if (!user) return res.status(401).json({ error: 'Invalid credentials' });

  const ok = await user.comparePassword(req.body.password);
  if (!ok) return res.status(401).json({ error: 'Invalid credentials' });

  user.lastLogin = new Date();
  await user.save();

  const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET);
  res.json({ user, token });
});

// ========== 4. Populate (joins) ==========
// Get posts with author info
const posts = await Post.find({ published: true })
  .populate('authorId', 'firstName lastName profile.avatar')
  .sort({ publishedAt: -1 })
  .limit(20)
  .lean();

// Nested populate
const post = await Post.findById(id)
  .populate({
    path: 'authorId',
    select: 'firstName lastName',
    populate: { path: 'followers', select: 'firstName' },
  });

// Virtual populate — "get posts for user"
const user = await User.findById(id).populate('posts');

// ========== 5. Query builder ==========
const users = await User.find({ role: 'editor' })
  .select('firstName lastName email')
  .sort('-createdAt')
  .skip(20)
  .limit(10)
  .lean();

// Count
const total = await User.countDocuments({ role: 'user' });

// Aggregation (bypasses Mongoose docs)
const stats = await User.aggregate([
  { $group: { _id: '$role', count: { $sum: 1 } } },
]);

// ========== 6. Update hooks ==========
// Note: pre('save') does NOT fire on findOneAndUpdate
UserSchema.pre('findOneAndUpdate', async function () {
  const update = this.getUpdate() as any;
  if (update.password) {
    update.password = await bcrypt.hash(update.password, 10);
  }
});

// ========== 7. Transactions ==========
import mongoose from 'mongoose';

async function transferFunds(fromId: string, toId: string, amount: number) {
  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    await User.updateOne({ _id: fromId }, { $inc: { balance: -amount } }, { session });
    await User.updateOne({ _id: toId }, { $inc: { balance: amount } }, { session });
    await Transaction.create([{ fromId, toId, amount }], { session });

    await session.commitTransaction();
  } catch (err) {
    await session.abortTransaction();
    throw err;
  } finally {
    session.endSession();
  }
}

// ========== 8. Mongoose connection with pool ==========
await mongoose.connect(process.env.MONGO_URL, {
  maxPoolSize: 10,
  serverSelectionTimeoutMS: 5000,
});

mongoose.connection.on('error', (err) => console.error('MongoDB error:', err));
mongoose.connection.on('disconnected', () => console.log('MongoDB disconnected'));

// Graceful shutdown
process.on('SIGINT', async () => {
  await mongoose.connection.close();
  process.exit(0);
});
`,
  },
  {
    question: "What are MongoDB indexes, and when should you use them?",
    difficulty: 'Medium',
    answer: `An **index** is a data structure (usually B-tree) that lets MongoDB find documents without scanning the entire collection. **The #1 reason your queries are slow is a missing index.**

Without an index: MongoDB does a **collection scan** — reads every document. O(n).
With an index: B-tree lookup — O(log n).

**Create one**:
\`\`\`js
db.users.createIndex({ email: 1 });            // ascending
db.users.createIndex({ createdAt: -1 });        // descending
db.users.createIndex({ email: 1 }, { unique: true });
\`\`\`

**Types of indexes**:

| Type | When |
|---|---|
| **Single-field** | Most common — one column |
| **Compound** | Queries filter on multiple fields |
| **Unique** | Enforce uniqueness (emails, usernames) |
| **Text** | Full-text search |
| **2dsphere / 2d** | Geospatial queries |
| **Hashed** | Equality-only lookups (sharding keys) |
| **TTL** | Auto-delete docs after N seconds |
| **Partial** | Index only docs matching a filter |
| **Sparse** | Skip docs missing the field |

**Compound index rules — ESR (Equality, Sort, Range)**:
Build compound keys in this order for best performance:
1. **Equality** (\`field: value\`)
2. **Sort** (\`.sort({ field: 1 })\`)
3. **Range** (\`$gt\`, \`$lt\`, \`$in\`)

\`\`\`js
// Query: find user's posts, sort by date, filter by status
db.posts.find({ authorId: userId, status: 'published' })
  .sort({ createdAt: -1 });

// Best index:
db.posts.createIndex({ authorId: 1, status: 1, createdAt: -1 });
// ESR: E(authorId, status) → S(createdAt)
\`\`\`

**When to create an index**:
- Field in frequent \`WHERE\`/filter clause.
- Field used in \`.sort()\`.
- Foreign-key-like field (\`authorId\` in posts).
- Unique constraint needed.
- Join field (\`$lookup\`).

**When NOT to**:
- Rarely queried fields.
- High-write, low-read collections (indexes slow writes).
- Very low-cardinality fields (\`gender\`, \`isActive\`) — bad selectivity.

**Costs**:
- Disk space (an index is often 10-30% of collection size).
- Slower writes (every insert/update updates indexes).
- Memory (indexes should fit in RAM for best performance).

**Analyze with \`.explain()\`**:
\`\`\`js
db.users.find({ email: 'x@y.com' }).explain('executionStats');
// Look for "IXSCAN" (index used) vs "COLLSCAN" (full scan — bad).
// Check "executionTimeMillis" and "totalDocsExamined".
\`\`\`

**Common anti-patterns**:
- Too many indexes — slows writes, wastes RAM.
- Compound index with wrong field order (not ESR).
- Index on low-cardinality boolean (\`isActive\`) — rarely useful alone.
- Forgetting to index join-like fields.
- Query that bypasses index (e.g., \`$regex\` not anchored, case-insensitive without text index).

**TTL index** — auto-expire docs:
\`\`\`js
db.sessions.createIndex({ createdAt: 1 }, { expireAfterSeconds: 3600 });
// Session docs auto-delete 1 hour after createdAt
\`\`\`

**Rule of thumb**: index **every field you filter/sort/join on**, then audit over time.`,
    hinglish: `### Index kya hai

Data structure (usually B-tree) jo MongoDB ko batata hai "yeh field ka value yahan hai". Bina index ke MongoDB **collection scan** karta — har document check — O(n). Index ke saath O(log n).

**#1 reason for slow queries: missing index**.

### Create

\\\`\\\`\\\`js
db.users.createIndex({ email: 1 });              // ascending
db.users.createIndex({ createdAt: -1 });          // descending
db.users.createIndex({ email: 1 }, { unique: true });
\\\`\\\`\\\`

### Types

| Type | Kab |
|---|---|
| **Single-field** | Most common |
| **Compound** | Multi-field filters |
| **Unique** | Duplicates prevent |
| **Text** | Full-text search |
| **2dsphere** | Geo queries |
| **Hashed** | Sharding keys |
| **TTL** | Auto-delete docs after N sec |
| **Partial** | Index only matching docs |
| **Sparse** | Skip docs missing field |

### Compound index — ESR rule

Order matters! **E**quality → **S**ort → **R**ange

\\\`\\\`\\\`js
// Query
db.posts.find({ authorId: uid, status: 'published' })
  .sort({ createdAt: -1 });

// Best index:
db.posts.createIndex({ authorId: 1, status: 1, createdAt: -1 });
//                    E              E              S
\\\`\\\`\\\`

Wrong order → MongoDB can't use the index fully.

### Kab index banaye

✓ Filter / WHERE clause me frequently
✓ \`.sort()\` me use hoti
✓ Foreign-key-like refs (\`authorId\`)
✓ Unique constraint
✓ Join fields (\`$lookup\`)

### Kab NAHI

- Rarely queried fields
- Write-heavy / read-light collections (indexes writes slow karti)
- Low-cardinality (\`gender\`, \`isActive\` boolean) — bad selectivity

### Cost

- **Disk space** — 10-30% of collection size
- **Writes slow** — every insert/update index update karta
- **RAM** — indexes RAM me fit hone chahiye best perf ke liye

### Analyze with \`.explain()\`

\\\`\\\`\\\`js
db.users.find({ email: 'x@y.com' }).explain('executionStats');
\\\`\\\`\\\`

Dekho:
- \`IXSCAN\` ✓ (index used)
- \`COLLSCAN\` ❌ (full scan — bad!)
- \`executionTimeMillis\` — kitna time
- \`totalDocsExamined\` — kitne docs touched (less = better)

### TTL index — auto-expire

\\\`\\\`\\\`js
// Sessions auto-delete 1 hour after creation
db.sessions.createIndex(
  { createdAt: 1 },
  { expireAfterSeconds: 3600 }
);
\\\`\\\`\\\`

Logs, OTP tokens, temporary data ke liye best.

### Partial index — conditional

\\\`\\\`\\\`js
// Index only 'premium' users
db.users.createIndex(
  { lastLogin: -1 },
  { partialFilterExpression: { subscription: 'premium' } }
);
\\\`\\\`\\\`

Smaller index, faster for premium-specific queries.

### Mistakes

- ❌ **Too many indexes** — writes slow, RAM waste
- ❌ Compound index me field order galat (not ESR)
- ❌ Low-cardinality boolean alone index
- ❌ \`$regex\` without anchor (\`/text/\`) — index bypass
- ❌ Join field (ref) index karna bhoolna
- ❌ Index monitor nahi karna — unused indexes drop karo
- ❌ Text search ke liye regex use karna — proper text index banao`,
    example: `// ========== 1. Basic index creation ==========
// Mongoose schema
const UserSchema = new mongoose.Schema({
  email: { type: String, unique: true },   // creates unique index
  age: Number,
  createdAt: { type: Date, default: Date.now },
});

// Explicit index (preferred, more control)
UserSchema.index({ email: 1 }, { unique: true });
UserSchema.index({ createdAt: -1 });

// Compound index for common query pattern
UserSchema.index({ city: 1, age: 1 });

// ========== 2. Compound index with ESR rule ==========
const PostSchema = new mongoose.Schema({
  authorId: mongoose.Schema.Types.ObjectId,
  status: { type: String, enum: ['draft', 'published'] },
  category: String,
  createdAt: Date,
  viewCount: Number,
});

// Common query:
// Post.find({ authorId: uid, status: 'published' })
//   .sort({ createdAt: -1 })
//   .where('viewCount').gte(100)

// Index following ESR:
// E - authorId (equality)
// E - status (equality)
// S - createdAt (sort)
// R - viewCount (range)
PostSchema.index({ authorId: 1, status: 1, createdAt: -1, viewCount: 1 });

// ========== 3. Text search index ==========
const ArticleSchema = new mongoose.Schema({
  title: String,
  content: String,
  tags: [String],
});

// Full-text search across multiple fields
ArticleSchema.index({ title: 'text', content: 'text', tags: 'text' }, {
  weights: { title: 10, tags: 5, content: 1 },   // title most important
  default_language: 'english',
});

// Query
const results = await Article.find({ $text: { $search: 'react hooks' } })
  .select({ score: { $meta: 'textScore' } })
  .sort({ score: { $meta: 'textScore' } });

// ========== 4. Geospatial index ==========
const RestaurantSchema = new mongoose.Schema({
  name: String,
  location: {
    type: { type: String, enum: ['Point'], default: 'Point' },
    coordinates: [Number],   // [longitude, latitude]
  },
});

RestaurantSchema.index({ location: '2dsphere' });

// Find restaurants within 5 km of Bangalore
const nearby = await Restaurant.find({
  location: {
    $near: {
      $geometry: { type: 'Point', coordinates: [77.5946, 12.9716] },
      $maxDistance: 5000,
    },
  },
});

// ========== 5. TTL index — auto-expire ==========
const SessionSchema = new mongoose.Schema({
  userId: mongoose.Schema.Types.ObjectId,
  token: String,
  createdAt: { type: Date, default: Date.now, expires: 3600 },   // 1 hour
});
// Equivalent to:
// SessionSchema.index({ createdAt: 1 }, { expireAfterSeconds: 3600 });

// After 1 hour, MongoDB auto-deletes the doc

// Reset-password tokens — 15 min
const ResetTokenSchema = new mongoose.Schema({
  userId: String,
  token: String,
  createdAt: { type: Date, default: Date.now, expires: 900 },
});

// ========== 6. Partial index — conditional ==========
UserSchema.index(
  { lastLogin: -1 },
  { partialFilterExpression: { subscription: 'premium' } }
);
// Only premium users are indexed → smaller index, faster premium queries

UserSchema.index(
  { verificationToken: 1 },
  { partialFilterExpression: { verified: false } }
);
// Only unverified users have a token → sparse-like but conditional

// ========== 7. Explain — analyze query plan ==========
// Via Mongo shell
db.users.find({ email: 'anu@example.com' }).explain('executionStats');

// Via Mongoose
const plan = await User.find({ email: 'anu@example.com' }).explain('executionStats');
console.log(plan[0].executionStats);

// Key fields to check:
// - stage: "IXSCAN" (index used) vs "COLLSCAN" (BAD — full scan)
// - executionTimeMillis: how long
// - totalDocsExamined: docs touched (want it close to 'nReturned')
// - indexName: which index was used

// Good:
// { stage: 'IXSCAN', indexName: 'email_1', nReturned: 1, totalDocsExamined: 1 }

// Bad:
// { stage: 'COLLSCAN', nReturned: 1, totalDocsExamined: 1000000 }
// → add an index!

// ========== 8. List + drop indexes ==========
db.users.getIndexes();
db.users.dropIndex('email_1');
db.users.dropIndex({ email: 1, age: 1 });

// ========== 9. Mongoose auto-create indexes in prod ==========
// In production, disable auto-create (performance hit on startup)
await mongoose.connect(url, { autoIndex: false });

// Then manually run migrations to create indexes
// scripts/create-indexes.js
await User.createIndexes();
await Post.createIndexes();

// ========== 10. Monitor & drop unused indexes ==========
// MongoDB tracks index usage
db.users.aggregate([{ $indexStats: {} }]);
// Returns each index with access count — drop ones with 0 accesses

// ========== 11. Common pitfalls ==========

// ❌ $regex without prefix anchor — skips index
db.users.find({ name: /anu/ });          // slow
db.users.find({ name: /^anu/ });          // fast (uses index)

// ❌ Case-insensitive regex — skip index
db.users.find({ name: /^anu/i });        // slow
// Use collation instead
db.users.find({ name: 'Anu' }).collation({ locale: 'en', strength: 2 });

// ❌ $ne can't use index effectively
db.users.find({ status: { $ne: 'inactive' } });   // slow
// Prefer positive match:
db.users.find({ status: { $in: ['active', 'pending'] } });

// ❌ Compound index wrong order
PostSchema.index({ createdAt: -1, authorId: 1 });
// Query: Post.find({ authorId: uid }).sort({ createdAt: -1 })
// MongoDB can't skip ahead with this order
// FIX: { authorId: 1, createdAt: -1 }   ← ESR

// ========== 12. Watch index memory ==========
db.users.stats().indexSizes;
// If total index size > RAM, performance tanks → evict less-used indexes or more RAM
`,
  },
  {
    question: "How do you identify and fix slow MongoDB queries?",
    difficulty: 'Medium',
    answer: `A systematic approach to debugging slow MongoDB queries:

**1. Find the slow queries**

- **MongoDB Profiler** — logs slow queries:
\`\`\`js
db.setProfilingLevel(1, { slowms: 100 });   // log queries > 100ms
db.system.profile.find().sort({ ts: -1 }).limit(10);
\`\`\`

- **Atlas Performance Advisor** — auto-detects slow queries, suggests indexes.
- **Application monitoring** — Datadog, New Relic show per-query timings.
- **Mongoose debug mode**:
\`\`\`js
mongoose.set('debug', (collection, method, query, doc) => {
  console.log(\`\${collection}.\${method}\`, JSON.stringify(query));
});
\`\`\`

**2. Analyze with \`.explain('executionStats')\`**

\`\`\`js
db.orders.find({ status: 'pending', userId: 123 })
  .sort({ createdAt: -1 })
  .limit(10)
  .explain('executionStats');
\`\`\`

Red flags:
- \`stage: "COLLSCAN"\` → no index being used.
- \`totalDocsExamined\` ≫ \`nReturned\` → too much scanning.
- \`executionTimeMillis\` > 100ms for a simple query.
- \`stage: "SORT"\` with \`memUsage\` high → in-memory sort (slow).

Good plan:
\`\`\`json
{
  "stage": "LIMIT",
  "inputStage": {
    "stage": "IXSCAN",
    "indexName": "userId_1_status_1_createdAt_-1",
    "totalDocsExamined": 10,
    "nReturned": 10,
    "executionTimeMillis": 2
  }
}
\`\`\`

**3. Common fixes**

- **Missing index** — add one that matches ESR (Equality, Sort, Range).
- **Inefficient compound index** — reorder fields.
- **In-memory sort** — add the sort field to your index.
- **Regex without anchor** — use \`/^prefix/\` or text index.
- **Large result set** — paginate (\`.skip()\` + \`.limit()\`), or cursor-based.
- **Unused indexed field in query** — drop irrelevant query clauses.
- **Over-fetching** — \`.select()\` only needed fields.
- **Mongoose overhead** — \`.lean()\` for reads without hooks/virtuals.

**4. Query rewrites**

- Use \`$in\` instead of multiple \`$or\`:
\`\`\`js
// Slow
db.users.find({ $or: [{ role: 'admin' }, { role: 'editor' }] });
// Faster
db.users.find({ role: { $in: ['admin', 'editor'] } });
\`\`\`

- Replace \`$ne\` / \`$nin\` (can't use index well) with positive match where possible.

- Aggregation — put \`$match\` and \`$sort\` **first** so pipeline uses indexes:
\`\`\`js
db.orders.aggregate([
  { $match: { status: 'pending' } },   // uses index
  { $sort: { createdAt: -1 } },         // uses index if part of compound
  { $limit: 100 },
  { $lookup: { ... } },                 // then join
]);
\`\`\`

**5. Collection-level fixes**

- **Add proper indexes** (most common).
- **Compact** — reclaim disk after many deletes: \`db.runCommand({ compact: 'orders' })\`.
- **Shard** huge collections.
- **Archive old data** — separate active vs cold collections.
- **Time-series collection** for IoT / log data.

**6. Hardware / config**

- Indexes must fit in RAM for best performance.
- Use SSDs; magnetic disk kills random reads.
- Check CPU during queries — aggregation stages can CPU-bind.

**Quick debugging recipe**:
1. Profile → find the query.
2. \`.explain('executionStats')\` → see the plan.
3. If \`COLLSCAN\`, add an index matching the filter and sort.
4. If \`IXSCAN\` but still slow, look at \`totalDocsExamined\` — reorder compound index or add fields.
5. If sort stage expensive, cover it with index.
6. If aggregation, move \`$match\` + \`$sort\` to the front.`,
    hinglish: `### Problem — kyun slow?

**#1 reason: index missing or wrong order**. Baaki: oversize results, regex scans, in-memory sort, aggregation pipeline wrong order.

### Step 1 — slow queries dhundho

**Profiler** — queries > 100ms log karta:
\\\`\\\`\\\`js
db.setProfilingLevel(1, { slowms: 100 });
db.system.profile.find().sort({ ts: -1 }).limit(10);
\\\`\\\`\\\`

**Mongoose debug**:
\\\`\\\`\\\`js
mongoose.set('debug', (collection, method, query) => {
  console.log(\`\${collection}.\${method}\`, JSON.stringify(query));
});
\\\`\\\`\\\`

**Atlas Performance Advisor** — auto-detect + index suggestions.

**App monitoring** — Datadog, New Relic per-query timings.

### Step 2 — \`.explain('executionStats')\`

\\\`\\\`\\\`js
db.orders.find({ status: 'pending', userId: 123 })
  .sort({ createdAt: -1 })
  .limit(10)
  .explain('executionStats');
\\\`\\\`\\\`

**Red flags**:
- \`stage: "COLLSCAN"\` → no index!
- \`totalDocsExamined >> nReturned\` → too much scanning
- \`executionTimeMillis\` > 100ms simple query
- \`stage: "SORT"\` + high \`memUsage\` → in-memory sort

**Good plan**:
\\\`\\\`\\\`json
{
  "stage": "LIMIT",
  "inputStage": {
    "stage": "IXSCAN",
    "indexName": "userId_1_status_1",
    "totalDocsExamined": 10,
    "nReturned": 10,
    "executionTimeMillis": 2
  }
}
\\\`\\\`\\\`

### Step 3 — Common fixes

| Problem | Fix |
|---|---|
| COLLSCAN | Add index matching filter + sort |
| Compound order wrong | Follow ESR rule |
| In-memory SORT | Add sort field to index |
| \`$regex\` slow | Anchor: \`/^prefix/\` or text index |
| Huge result | Paginate / cursor |
| Over-fetch | \`.select()\` only needed fields |
| Mongoose heavy | \`.lean()\` for reads |

### Query rewrites

**\`$or\` → \`$in\`**:
\\\`\\\`\\\`js
// ❌ Slow — may not use index
db.users.find({ $or: [{ role: 'admin' }, { role: 'editor' }] });

// ✓ Faster
db.users.find({ role: { $in: ['admin', 'editor'] } });
\\\`\\\`\\\`

**\`$ne\` / \`$nin\`** — can't use index efficiently. Positive match prefer karo.

**Aggregation order** — \`$match\` aur \`$sort\` **pehle**:
\\\`\\\`\\\`js
db.orders.aggregate([
  { $match: { status: 'pending' } },   // index use
  { $sort: { createdAt: -1 } },         // index use
  { $limit: 100 },
  { $lookup: { ... } },                 // then join (slow)
]);
\\\`\\\`\\\`

Galat order me \`$lookup\` pehle rakhna → huge intermediate result → slow.

### Collection-level fixes

- **Indexes add** — most common fix
- **Compact** — many deletes ke baad space reclaim:
  \`db.runCommand({ compact: 'orders' })\`
- **Shard** — huge collections horizontally split
- **Archive old data** — active / cold collections alag
- **Time-series collection** — IoT/logs ke liye

### Hardware

- **Indexes RAM me fit** hone chahiye
- **SSD** essential — HDD random reads kill performance
- **CPU** check — aggregation CPU-bind ho sakti

### Quick debugging recipe

1. **Profiler** → slow query identify
2. \`.explain('executionStats')\` → plan check
3. COLLSCAN → index add (ESR rule)
4. IXSCAN but slow → compound order review ya fields add
5. SORT expensive → index cover karo
6. Aggregation → \`$match\` + \`$sort\` pehle

### Mistakes

- ❌ Profiling sirf dev me on, prod me off — real queries miss
- ❌ \`.explain('executionStats')\` ki jagah sirf \`.explain()\` — shallow
- ❌ Index add karke baar baar check nahi — unused indexes bloat
- ❌ Aggregation me \`$lookup\` pehle — huge intermediate
- ❌ Shard add karne se pehle index try nahi kiya — premature complexity`,
    example: `// ========== 1. Enable profiling ==========
// MongoDB shell
db.setProfilingLevel(1, { slowms: 100 });   // log queries > 100ms
db.setProfilingLevel(2);                      // log ALL queries (dev only)
db.setProfilingLevel(0);                      // disable

// Check slow queries
db.system.profile.find({ ns: 'myapp.orders' })
  .sort({ ts: -1 })
  .limit(10)
  .pretty();

// Fields to inspect:
// - millis: execution time
// - planSummary: "IXSCAN" or "COLLSCAN"
// - command: the actual query
// - docsExamined: documents touched

// ========== 2. Explain a query ==========
const plan = await Order.find({ status: 'pending', userId: 123 })
  .sort({ createdAt: -1 })
  .limit(10)
  .explain('executionStats');

console.log(JSON.stringify(plan[0]?.executionStats ?? plan.executionStats, null, 2));

// Red flags checklist:
// {
//   "executionSuccess": true,
//   "nReturned": 10,
//   "executionTimeMillis": 2500,       // ← too slow
//   "totalKeysExamined": 0,             // ← index not used
//   "totalDocsExamined": 500000,        // ← scanned entire collection
//   "executionStages": {
//     "stage": "COLLSCAN"               // ← FIX: add index
//   }
// }

// After adding compound index { userId: 1, status: 1, createdAt: -1 }:
// {
//   "nReturned": 10,
//   "executionTimeMillis": 2,            // ← fast
//   "totalKeysExamined": 10,
//   "totalDocsExamined": 10,             // ← exactly what we need
//   "executionStages": {
//     "stage": "LIMIT",
//     "inputStage": {
//       "stage": "IXSCAN",
//       "indexName": "userId_1_status_1_createdAt_-1"
//     }
//   }
// }

// ========== 3. Add the right index (ESR rule) ==========
// Query: find user's pending orders, sorted by date
OrderSchema.index({ userId: 1, status: 1, createdAt: -1 });
//                 E          E          S

// Verify Mongoose creates the index
await Order.syncIndexes();

// Or check manually
db.orders.getIndexes();

// ========== 4. Fix regex scans ==========
// ❌ Full collection scan
db.users.find({ email: /anu/ });

// ✓ Prefix anchor — uses index
db.users.find({ email: /^anu/ });

// ✓✓ Text index for proper search
db.users.createIndex({ bio: 'text' });
db.users.find({ $text: { $search: 'developer' } });

// ========== 5. Cover sorts with index ==========
// Query: users sorted by lastLogin
db.users.find({ role: 'active' }).sort({ lastLogin: -1 });

// Without index — in-memory sort (slow, 32 MB limit)
// With compound index:
UserSchema.index({ role: 1, lastLogin: -1 });
// → sort uses index order, no in-memory work

// ========== 6. Paginate efficiently ==========
// ❌ Deep skip is SLOW (MongoDB still scans skipped docs)
db.posts.find().skip(10000).limit(20);

// ✓ Cursor-based pagination
const lastId = ...;   // id of last doc from previous page
db.posts.find({ _id: { $gt: lastId } }).limit(20);

// With sort key
const lastDate = ...;
db.posts.find({ createdAt: { $lt: lastDate } })
  .sort({ createdAt: -1 })
  .limit(20);

// ========== 7. Select only needed fields ==========
// ❌ Pull entire doc
const users = await User.find({});

// ✓ Projection
const users = await User.find({}).select('name email');

// ✓✓ Even faster — lean (no Mongoose docs)
const users = await User.find({}).select('name email').lean();

// ========== 8. Optimize aggregation pipeline ==========
// ❌ BAD — $lookup first, blows up intermediate size
db.orders.aggregate([
  { $lookup: { from: 'users', localField: 'userId', foreignField: '_id', as: 'user' } },
  { $match: { status: 'completed' } },   // after joining millions of docs
  { $sort: { createdAt: -1 } },
  { $limit: 10 },
]);

// ✓ GOOD — match + sort + limit FIRST, then $lookup only remaining docs
db.orders.aggregate([
  { $match: { status: 'completed' } },
  { $sort: { createdAt: -1 } },
  { $limit: 10 },
  { $lookup: { from: 'users', localField: 'userId', foreignField: '_id', as: 'user' } },
]);

// ========== 9. Use $in instead of $or when possible ==========
// Slower
db.users.find({
  $or: [
    { role: 'admin' },
    { role: 'editor' },
    { role: 'moderator' },
  ],
});

// Faster
db.users.find({ role: { $in: ['admin', 'editor', 'moderator'] } });

// ========== 10. Watch for N+1 in populate ==========
// ❌ Loops cause N+1
const posts = await Post.find();
for (const post of posts) {
  post.author = await User.findById(post.authorId);   // N queries
}

// ✓ Single populate
const posts = await Post.find().populate('authorId', 'name email');   // 2 queries total

// ========== 11. Check unused indexes ==========
db.orders.aggregate([{ $indexStats: {} }]);
// Returns each index with access count — drop ones with 0 accesses after monitoring period

// ========== 12. Compact after deletes ==========
// After deleting many docs, space may not be reclaimed
db.runCommand({ compact: 'orders' });
// Runs on secondary first in a replica set

// ========== 13. Time-series collection ==========
// For IoT, logs, metrics — much more efficient than regular
db.createCollection('sensor_readings', {
  timeseries: {
    timeField: 'timestamp',
    metaField: 'sensorId',
    granularity: 'seconds',
  },
});
// 10-100x storage savings + faster time-range queries

// ========== 14. Mongoose debug for dev ==========
mongoose.set('debug', true);
// Logs all queries — great during dev to catch slow ones early

// Or custom
mongoose.set('debug', (collection, method, query, doc) => {
  console.log(\`[\${new Date().toISOString()}] \${collection}.\${method}\`, JSON.stringify(query));
});

// ========== Pattern: slow query middleware ==========
// Log any query that takes > 500ms
mongoose.plugin((schema) => {
  schema.pre(/^find/, function () {
    this._start = Date.now();
  });
  schema.post(/^find/, function () {
    const duration = Date.now() - this._start;
    if (duration > 500) {
      console.warn('[slow query]', {
        model: this.model.modelName,
        filter: this.getFilter(),
        duration,
      });
    }
  });
});
`,
  },
  {
    question: "What is the MongoDB Aggregation Framework, and when should you use it?",
    difficulty: 'Medium',
    answer: `**Aggregation** is MongoDB's pipeline for processing data through multiple stages — filtering, grouping, transforming, joining. Think of it as SQL's \`SELECT ... GROUP BY ... JOIN ... ORDER BY\` with more flexibility.

**Basic structure** — array of stages, each stage's output feeds the next:
\`\`\`js
db.orders.aggregate([
  { $match: { status: 'completed' } },   // filter
  { $group: { _id: '$userId', total: { $sum: '$amount' } } },  // group
  { $sort: { total: -1 } },               // sort
  { $limit: 10 },                         // top 10
]);
\`\`\`

**Common stages**:
| Stage | SQL equivalent | Use |
|---|---|---|
| \`$match\` | WHERE | Filter docs |
| \`$group\` | GROUP BY | Group + aggregate |
| \`$project\` | SELECT | Reshape docs |
| \`$sort\` | ORDER BY | Sort |
| \`$limit\` / \`$skip\` | LIMIT/OFFSET | Paginate |
| \`$lookup\` | JOIN | Join another collection |
| \`$unwind\` | — | Flatten arrays |
| \`$facet\` | — | Multiple pipelines in parallel |
| \`$bucket\` | HISTOGRAM | Group into buckets (age ranges) |
| \`$count\` | COUNT(*) | Count docs |
| \`$addFields\` | — | Add computed fields |
| \`$replaceRoot\` | — | Promote subdoc to top-level |

**Aggregation operators** (used inside stages):
- Arithmetic: \`$sum\`, \`$avg\`, \`$min\`, \`$max\`, \`$multiply\`
- Date: \`$year\`, \`$dateToString\`, \`$dateDiff\`
- String: \`$concat\`, \`$toLower\`, \`$split\`
- Array: \`$size\`, \`$filter\`, \`$map\`, \`$reduce\`
- Conditional: \`$cond\`, \`$switch\`, \`$ifNull\`

**When to use aggregation**:
- **Reports** — revenue by month, users by country.
- **Complex queries** — can't be expressed in simple \`.find()\`.
- **Joining collections** (\`$lookup\`).
- **Data transformations** — shape docs for the response.
- **Analytics** — bucketing, grouping, averages.
- **Dashboard queries** — compute multiple stats in one call (\`$facet\`).

**Performance tips**:
1. **Match early** — put \`$match\` and \`$sort\` first so they use indexes.
2. **Limit early** — \`$limit\` before expensive stages like \`$lookup\`.
3. **Project only what's needed** to shrink intermediate docs.
4. **Allow disk use** for huge data: \`{ allowDiskUse: true }\`.
5. **Explain the pipeline**: \`.explain('executionStats')\`.
6. **Indexes help** stages up until the first stage that transforms data.

**When NOT to use**:
- Simple reads — \`.find()\` is enough.
- Writes — aggregation can write with \`$merge\`/\`$out\`, but normal operations are simpler.
- Realtime per-request computation of rapidly changing data — pre-aggregate or cache.

**Mongoose**: \`.aggregate([...])\` returns a thenable. Note it **bypasses Mongoose schemas** — no Mongoose documents, no virtuals, no middleware.`,
    hinglish: `### Aggregation kya hai

MongoDB ka data processing pipeline — multiple stages, har stage ka output next ka input. SQL ka \`SELECT ... GROUP BY ... JOIN ... ORDER BY\` ka equivalent, lekin flexible.

### Basic structure

\\\`\\\`\\\`js
db.orders.aggregate([
  { $match: { status: 'completed' } },                  // filter
  { $group: { _id: '$userId', total: { $sum: '$amount' } } },  // group
  { $sort: { total: -1 } },                              // sort
  { $limit: 10 },                                         // top 10
]);
\\\`\\\`\\\`

### Common stages

| Stage | SQL | Kaam |
|---|---|---|
| \`$match\` | WHERE | Filter |
| \`$group\` | GROUP BY | Group + aggregate |
| \`$project\` | SELECT | Reshape docs |
| \`$sort\` | ORDER BY | Sort |
| \`$limit\` / \`$skip\` | LIMIT | Paginate |
| \`$lookup\` | JOIN | Join collection |
| \`$unwind\` | — | Array flatten |
| \`$facet\` | — | Multiple pipelines parallel |
| \`$bucket\` | HISTOGRAM | Range buckets |
| \`$count\` | COUNT(*) | Count |
| \`$addFields\` | — | Computed fields |

### Operators

- **Arithmetic**: \`$sum\`, \`$avg\`, \`$min\`, \`$max\`, \`$multiply\`
- **Date**: \`$year\`, \`$dateToString\`, \`$dateDiff\`
- **String**: \`$concat\`, \`$toLower\`, \`$split\`
- **Array**: \`$size\`, \`$filter\`, \`$map\`
- **Conditional**: \`$cond\`, \`$switch\`, \`$ifNull\`

### Use cases

- **Reports** — monthly revenue, users by country
- **Complex queries** — \`.find()\` nahi handle kar sakti
- **Joins** — \`$lookup\`
- **Shape responses** — reshape before returning
- **Analytics** — bucketing, grouping, averages
- **Dashboards** — multiple stats ek call me (\`$facet\`)

### Performance tips

1. **Match early** — \`$match\` pehle rakho, index use hoga
2. **Sort early** — index coverage
3. **Limit early** — expensive stages (\`$lookup\`) se pehle
4. **Project only needed** — intermediate docs chota rakho
5. **\`allowDiskUse: true\`** — huge data ke liye
6. **Explain pipeline** — \`.explain('executionStats')\`

### \`$facet\` — multiple pipelines ek saath

Dashboard me "total users", "top products", "recent orders" — 3 queries ki jagah ek:

\\\`\\\`\\\`js
db.orders.aggregate([
  {
    $facet: {
      totalRevenue: [
        { $match: { status: 'completed' } },
        { $group: { _id: null, sum: { $sum: '$amount' } } },
      ],
      topUsers: [
        { $group: { _id: '$userId', spent: { $sum: '$amount' } } },
        { $sort: { spent: -1 } },
        { $limit: 5 },
      ],
      recentOrders: [
        { $sort: { createdAt: -1 } },
        { $limit: 10 },
      ],
    },
  },
]);
\\\`\\\`\\\`

### \`$lookup\` — join

\\\`\\\`\\\`js
db.orders.aggregate([
  { $match: { status: 'completed' } },
  {
    $lookup: {
      from: 'users',
      localField: 'userId',
      foreignField: '_id',
      as: 'user',
    },
  },
  { $unwind: '$user' },    // user array → single doc
  { $project: { amount: 1, 'user.name': 1, 'user.email': 1 } },
]);
\\\`\\\`\\\`

### Mistakes

- ❌ Aggregation **Mongoose schemas bypass** karti — virtuals, hooks nahi chalte
- ❌ \`$lookup\` pehle rakhna — intermediate explode
- ❌ \`$project\` last me — intermediate docs big
- ❌ Huge data bina \`allowDiskUse: true\` — memory limit 100MB per stage
- ❌ Aggregation realtime heavy use — pre-aggregate better`,
    example: `// ========== 1. Monthly revenue report ==========
db.orders.aggregate([
  {
    $match: {
      status: 'completed',
      createdAt: { $gte: new Date('2026-01-01') },
    },
  },
  {
    $group: {
      _id: {
        year: { $year: '$createdAt' },
        month: { $month: '$createdAt' },
      },
      revenue: { $sum: '$amount' },
      orderCount: { $sum: 1 },
      avgOrderValue: { $avg: '$amount' },
    },
  },
  { $sort: { '_id.year': 1, '_id.month': 1 } },
]);

// Output
// [
//   { _id: { year: 2026, month: 1 }, revenue: 120000, orderCount: 50, avgOrderValue: 2400 },
//   { _id: { year: 2026, month: 2 }, revenue: 140000, orderCount: 60, avgOrderValue: 2333 },
// ]

// ========== 2. Top 10 customers by spending ==========
db.orders.aggregate([
  { $match: { status: 'completed' } },
  {
    $group: {
      _id: '$userId',
      totalSpent: { $sum: '$amount' },
      orderCount: { $sum: 1 },
    },
  },
  { $sort: { totalSpent: -1 } },
  { $limit: 10 },
  {
    $lookup: {
      from: 'users',
      localField: '_id',
      foreignField: '_id',
      as: 'user',
    },
  },
  { $unwind: '$user' },
  {
    $project: {
      _id: 0,
      userId: '$_id',
      totalSpent: 1,
      orderCount: 1,
      name: '$user.name',
      email: '$user.email',
    },
  },
]);

// ========== 3. Age distribution with $bucket ==========
db.users.aggregate([
  {
    $bucket: {
      groupBy: '$age',
      boundaries: [0, 18, 25, 35, 50, 100],
      default: 'unknown',
      output: {
        count: { $sum: 1 },
        avgOrders: { $avg: '$orderCount' },
      },
    },
  },
]);

// Output
// [
//   { _id: 0, count: 10 },     // 0-17
//   { _id: 18, count: 500 },    // 18-24
//   { _id: 25, count: 1200 },   // 25-34
//   { _id: 35, count: 800 },
//   { _id: 50, count: 150 },
// ]

// ========== 4. Dashboard with $facet ==========
db.orders.aggregate([
  { $match: { createdAt: { $gte: new Date('2026-01-01') } } },
  {
    $facet: {
      // Pipeline 1: total revenue
      summary: [
        { $match: { status: 'completed' } },
        {
          $group: {
            _id: null,
            totalRevenue: { $sum: '$amount' },
            orderCount: { $sum: 1 },
          },
        },
      ],
      // Pipeline 2: by status
      byStatus: [
        {
          $group: {
            _id: '$status',
            count: { $sum: 1 },
            totalAmount: { $sum: '$amount' },
          },
        },
      ],
      // Pipeline 3: recent 10
      recent: [
        { $sort: { createdAt: -1 } },
        { $limit: 10 },
        { $project: { amount: 1, status: 1, createdAt: 1 } },
      ],
      // Pipeline 4: top products
      topProducts: [
        { $unwind: '$items' },
        { $group: { _id: '$items.productId', soldCount: { $sum: '$items.quantity' } } },
        { $sort: { soldCount: -1 } },
        { $limit: 5 },
      ],
    },
  },
]);

// ========== 5. $unwind + regroup ==========
// Products sold in each order (one order has multiple items)
db.orders.aggregate([
  { $match: { status: 'completed' } },
  { $unwind: '$items' },
  {
    $group: {
      _id: '$items.productId',
      totalSold: { $sum: '$items.quantity' },
      revenue: { $sum: { $multiply: ['$items.quantity', '$items.price'] } },
    },
  },
  { $sort: { revenue: -1 } },
]);

// ========== 6. $lookup — join with users ==========
db.posts.aggregate([
  { $match: { published: true } },
  {
    $lookup: {
      from: 'users',
      localField: 'authorId',
      foreignField: '_id',
      as: 'author',
      pipeline: [                         // optional — filter/project joined docs
        { $project: { name: 1, avatar: 1 } },
      ],
    },
  },
  { $unwind: { path: '$author', preserveNullAndEmptyArrays: true } },
  {
    $project: {
      title: 1,
      createdAt: 1,
      'author.name': 1,
      'author.avatar': 1,
    },
  },
  { $sort: { createdAt: -1 } },
  { $limit: 20 },
]);

// ========== 7. Conditional with $cond ==========
db.users.aggregate([
  {
    $project: {
      name: 1,
      age: 1,
      category: {
        $cond: {
          if: { $lt: ['$age', 18] },
          then: 'minor',
          else: {
            $cond: {
              if: { $lt: ['$age', 60] },
              then: 'adult',
              else: 'senior',
            },
          },
        },
      },
    },
  },
]);

// Or with $switch (cleaner)
db.users.aggregate([
  {
    $project: {
      name: 1,
      age: 1,
      category: {
        $switch: {
          branches: [
            { case: { $lt: ['$age', 18] }, then: 'minor' },
            { case: { $lt: ['$age', 60] }, then: 'adult' },
          ],
          default: 'senior',
        },
      },
    },
  },
]);

// ========== 8. $merge — write pipeline output to collection ==========
db.orders.aggregate([
  { $match: { status: 'completed' } },
  {
    $group: {
      _id: {
        year: { $year: '$createdAt' },
        month: { $month: '$createdAt' },
      },
      revenue: { $sum: '$amount' },
    },
  },
  {
    $merge: {
      into: 'monthly_revenue',
      whenMatched: 'replace',
      whenNotMatched: 'insert',
    },
  },
]);
// → populates 'monthly_revenue' collection — pre-aggregated reports

// ========== 9. Mongoose usage ==========
// Returns plain objects (no Mongoose docs)
const topUsers = await Order.aggregate([
  { $match: { status: 'completed' } },
  { $group: { _id: '$userId', total: { $sum: '$amount' } } },
  { $sort: { total: -1 } },
  { $limit: 10 },
]);

// Access as normal arrays
console.log(topUsers[0].total);

// ========== 10. Allow disk use for huge aggregations ==========
await Order.aggregate([...]).allowDiskUse(true);

// Or in raw driver
db.orders.aggregate([...], { allowDiskUse: true });

// ========== Performance recipe ==========
// 1. $match + $sort FIRST (index use)
// 2. $limit as soon as possible
// 3. $project to narrow fields before $lookup
// 4. Use $lookup pipeline param to filter joined docs
// 5. Avoid $unwind on huge arrays — pre-filter
// 6. Pre-aggregate hot reports with $merge
`,
  },
  {
    question: "What is replication in MongoDB, and why do we need it?",
    difficulty: 'Medium',
    answer: `**Replication** in MongoDB is the process of **maintaining multiple copies** of your data across different servers. A set of these servers is a **replica set**. Replication solves two problems: **high availability** (if one server dies, another takes over) and **read scaling** (distribute reads across replicas).

**Replica Set anatomy**:
\`\`\`
         Primary
        /        \\
   Secondary   Secondary
\`\`\`

- **Primary** — the only node that accepts **writes**.
- **Secondaries** — read-only copies that replicate the primary's oplog (operations log).
- **Arbiter** (optional) — votes in elections but doesn't hold data (used for odd quorum numbers).

**How writes work**:
1. Client writes to primary.
2. Primary appends to **oplog** (operations log).
3. Secondaries tail the oplog and apply the same operations → eventual consistency across nodes.

**How reads work**:
- Default: reads go to primary (strongest consistency).
- Configurable \`readPreference\`:
  - \`primary\` (default) — only primary.
  - \`primaryPreferred\` — primary if available, else secondary.
  - \`secondary\` — only secondary.
  - \`secondaryPreferred\` — secondary if available, else primary.
  - \`nearest\` — lowest network latency.

**Failover**:
- If primary dies, secondaries hold an **election** — majority vote picks a new primary (within seconds).
- Writes block during election; reads continue on secondaries if \`readPreference\` allows.

**Replication lag**:
- Time between write on primary and when secondary applies it.
- Usually milliseconds; can grow under heavy writes.
- Consequence: reading from secondary can return **stale data**.

**Configuration (3-node minimum for production)**:
\`\`\`js
rs.initiate({
  _id: 'myReplSet',
  members: [
    { _id: 0, host: 'mongo1.example.com:27017' },
    { _id: 1, host: 'mongo2.example.com:27017' },
    { _id: 2, host: 'mongo3.example.com:27017' },
  ],
});
\`\`\`

**Connection string** — list multiple hosts, driver handles failover:
\`\`\`
mongodb://mongo1,mongo2,mongo3/myapp?replicaSet=myReplSet
\`\`\`

**Write concerns** — how many nodes must acknowledge:
- \`w: 1\` — only primary (fast, risky).
- \`w: 'majority'\` — most nodes (safe, slightly slower).
- \`w: 3\` — all 3 nodes in a 3-node set.

**Read concerns**:
- \`local\` — reads from current node's data (default).
- \`majority\` — only data acknowledged by majority (consistent snapshot).

**When replication alone isn't enough**:
- **Horizontal scale of writes** — all writes still go through one primary. For that you need **sharding**.
- **Cross-region latency** — replica in another region helps reads but writes still to primary.

**Benefits**:
- ✅ **High availability** — primary fails, secondary becomes primary.
- ✅ **Read scaling** — spread reads across secondaries.
- ✅ **Disaster recovery** — multi-region replica is a hot backup.
- ✅ **Zero-downtime maintenance** — upgrade secondaries one by one.

**Gotchas**:
- Replication lag can serve stale reads — pick \`readPreference\` carefully.
- Never \`w: 1\` for critical writes if the primary could fail — write could be lost.
- Odd number of voting nodes needed (hence arbiter in 2-member sets).`,
    hinglish: `### Replication kya hai

MongoDB me data ki **multiple copies** alag servers pe. Server set = **replica set**. 2 benefits: **high availability** (primary mara → secondary take over) + **read scaling**.

### Replica set anatomy

\\\`\\\`\\\`
       Primary
      /        \\
 Secondary   Secondary
\\\`\\\`\\\`

- **Primary** — sirf yahan **writes** jaati hain
- **Secondary** — read-only copies, oplog tail karte
- **Arbiter** — vote karta but data nahi (odd quorum ke liye)

### Writes kaise work karte

1. Client → primary ko write
2. Primary **oplog** (operations log) me append
3. Secondaries oplog tail karte aur same operations apply karte
4. Eventual consistency across nodes

### Reads — \`readPreference\`

| Setting | Behavior |
|---|---|
| \`primary\` (default) | Sirf primary |
| \`primaryPreferred\` | Primary available to woh, else secondary |
| \`secondary\` | Sirf secondary |
| \`secondaryPreferred\` | Secondary available to woh |
| \`nearest\` | Lowest latency |

### Failover

- Primary mar gaya → secondaries **election** karte → majority vote se naya primary (seconds me)
- Writes block during election
- Reads secondary pe continue (agar readPreference allow)

### Replication lag

Primary pe write aur secondary pe apply ke beech ka time.

- Usually milliseconds
- Heavy writes me grow kar sakta
- **Consequence**: secondary se read **stale data** return kar sakti

### Config (3-node minimum for prod)

\\\`\\\`\\\`js
rs.initiate({
  _id: 'myReplSet',
  members: [
    { _id: 0, host: 'mongo1.example.com:27017' },
    { _id: 1, host: 'mongo2.example.com:27017' },
    { _id: 2, host: 'mongo3.example.com:27017' },
  ],
});
\\\`\\\`\\\`

### Connection string — driver handles failover

\\\`\\\`\\\`
mongodb://mongo1,mongo2,mongo3/myapp?replicaSet=myReplSet
\\\`\\\`\\\`

### Write concerns

\\\`\\\`\\\`js
db.orders.insertOne(order, { writeConcern: { w: 'majority' } });
\\\`\\\`\\\`

| Setting | Meaning |
|---|---|
| \`w: 1\` | Only primary ack (fast, risky) |
| \`w: 'majority'\` | Majority nodes ack (safe) |
| \`w: 3\` | All 3 nodes ack (slowest) |

### Read concerns

\\\`\\\`\\\`js
db.orders.find({}, { readConcern: { level: 'majority' } });
\\\`\\\`\\\`

- \`local\` (default) — current node's data
- \`majority\` — majority-acknowledged data (consistent snapshot)

### Fayde

- ✅ **High availability**
- ✅ **Read scaling** — spread reads
- ✅ **Disaster recovery** — cross-region replica = hot backup
- ✅ **Zero-downtime maintenance** — rolling upgrades

### Replication se jo NAHI milta

- **Writes scale nahi hote** — all writes still ek primary pe. For write scale: **sharding**
- **Cross-region writes fast nahi** — primary ek jagah, writes waha jaati hain

### Mistakes

- ❌ 2-node replica set — tie me no winner, downtime. Minimum 3 (or 2 + arbiter)
- ❌ \`w: 1\` critical writes — primary fail me data loss
- ❌ Secondary read without caring about lag — stale data user ko dikha
- ❌ Arbiter RAM par skimp — election me slow
- ❌ Oplog size chota — heavy writes me secondary resync required`,
    example: `// ========== 1. Set up replica set (local 3-node for testing) ==========
// Start 3 mongod instances on different ports
// $ mongod --replSet rs0 --port 27017 --dbpath /data/node1 --bind_ip localhost
// $ mongod --replSet rs0 --port 27018 --dbpath /data/node2 --bind_ip localhost
// $ mongod --replSet rs0 --port 27019 --dbpath /data/node3 --bind_ip localhost

// Then in mongosh (connecting to any node)
rs.initiate({
  _id: 'rs0',
  members: [
    { _id: 0, host: 'localhost:27017', priority: 2 },   // prefer as primary
    { _id: 1, host: 'localhost:27018', priority: 1 },
    { _id: 2, host: 'localhost:27019', priority: 1 },
  ],
});

// Check status
rs.status();
rs.conf();
rs.isMaster();   // am I primary?

// ========== 2. Connection string with failover ==========
// Node.js app
const url = 'mongodb://mongo1.example.com:27017,mongo2.example.com:27017,mongo3.example.com:27017/myapp?replicaSet=rs0';

await mongoose.connect(url, {
  readPreference: 'primaryPreferred',
  w: 'majority',
  readConcern: { level: 'majority' },
});

// ========== 3. Write concerns ==========
// Mongoose
await Order.create([{ amount: 1000 }], {
  writeConcern: { w: 'majority', wtimeout: 5000 },
});

// Raw driver
await db.orders.insertOne(doc, {
  writeConcern: { w: 'majority', j: true, wtimeout: 5000 },
});
// j: true = journal must be durable before ack

// For non-critical analytics writes, w: 1 is fine
await Analytics.create({ event }, { writeConcern: { w: 1 } });

// ========== 4. Read preference per query ==========
// Mongoose
const users = await User.find({})
  .read('secondaryPreferred')
  .lean();

// For analytics / reporting — read from secondary
const stats = await Order.aggregate([...]).read('secondary');

// Critical read-after-write — primary
const myOrder = await Order.findById(id).read('primary');

// ========== 5. Session-based consistency (causal) ==========
// Read your own writes even across replicas
const session = await mongoose.startSession();

try {
  await session.startTransaction();

  await Order.create([{ userId, amount }], { session });

  // This read inside same session is guaranteed to see the write
  const orders = await Order.find({ userId }, {}, { session });

  await session.commitTransaction();
} finally {
  session.endSession();
}

// ========== 6. Monitor replication lag ==========
rs.printSecondaryReplicationInfo();
// Output:
// source: mongo2:27017
//     syncedTo: Tue Dec 30 2025 10:00:00 GMT+0530
//     0 secs (0 hrs) behind the primary

// Via query
db.getSiblingDB('local').oplog.rs.find().sort({ $natural: -1 }).limit(1);

// In app — detect high lag
async function getReplicationLag() {
  const admin = mongoose.connection.db.admin();
  const status = await admin.command({ replSetGetStatus: 1 });
  const primary = status.members.find(m => m.stateStr === 'PRIMARY');
  const secondaries = status.members.filter(m => m.stateStr === 'SECONDARY');

  return secondaries.map(s => ({
    host: s.name,
    lagSeconds: (primary.optimeDate - s.optimeDate) / 1000,
  }));
}

// ========== 7. Step down the primary (maintenance) ==========
rs.stepDown(60);   // give up primary role for 60 seconds
// Election happens, a secondary becomes primary
// You can upgrade this node offline, then bring back

// ========== 8. Add / remove nodes ==========
rs.add('mongo4.example.com:27017');
rs.remove('mongo4.example.com:27017');

// Add a hidden / delayed member for backup
rs.add({
  host: 'backup.example.com:27017',
  hidden: true,
  priority: 0,
  slaveDelay: 3600,    // 1 hour behind — "oops delete" recovery
});

// ========== 9. Arbiter — odd quorum for 2 data nodes ==========
// 2 data + 1 arbiter is cheaper than 3 data nodes but less safe
rs.addArb('arbiter.example.com:27017');
// Arbiter votes but has no data — if 1 data node dies, arbiter + survivor = quorum

// ========== 10. Oplog size ==========
// Default: 5% of free disk, up to 50GB. For heavy write workloads, increase:
// --oplogSize 10240 (MB)

// Check current size
use local
db.oplog.rs.stats().maxSize;

// Resize
db.adminCommand({ replSetResizeOplog: 1, size: 16384 });   // 16 GB

// ========== 11. Read-after-write safety ==========
// Option A: readPreference primary
const order = await Order.findById(id).read('primary');

// Option B: readConcern majority (can still have slight lag)
const order = await Order.findById(id).read('secondary').readConcern('majority');

// Option C: causal consistency with session (best)
const session = client.startSession({ causalConsistency: true });
await Order.create([order], { session });
const fetched = await Order.findById(id, {}, { session });

// ========== 12. Deploy — Atlas (managed) ==========
// Atlas does replication automatically — just pick M10+ (3-node replica set by default)
// Connection string already includes all hosts + replicaSet

// Self-hosted production checklist:
// ☑ 3+ data nodes, in different availability zones
// ☑ Arbiter only if cost is critical (reduces fault tolerance)
// ☑ Monitoring for replication lag
// ☑ w: 'majority' for critical writes
// ☑ Automated backups
// ☑ Oplog sized for peak write load × retention needed
`,
  },

  {
    question: "What is JWT (JSON Web Token)?",
    difficulty: 'Easy',
    answer: `**JWT** (JSON Web Token) is a compact, URL-safe way to represent claims (facts) between two parties. It's commonly used for **stateless authentication** — the server gives the client a signed token after login; the client sends it on every request.

**Structure** — three base64url-encoded parts separated by dots:
\`\`\`
header.payload.signature

eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjMiLCJuYW1lIjoiQW51In0.SIGNATURE
\`\`\`

**1. Header** — algorithm + token type:
\`\`\`json
{ "alg": "HS256", "typ": "JWT" }
\`\`\`

**2. Payload** — the claims (data):
\`\`\`json
{
  "sub": "user-123",
  "role": "admin",
  "iat": 1735574400,
  "exp": 1735660800
}
\`\`\`
Standard claims: \`sub\` (subject/user ID), \`iat\` (issued at), \`exp\` (expiry), \`iss\` (issuer), \`aud\` (audience).

**3. Signature** — HMAC of \`header.payload\` with your secret:
\`\`\`
HMACSHA256(base64url(header) + "." + base64url(payload), SECRET)
\`\`\`
Guarantees the token wasn't tampered with.

**Verifying** — recompute signature with your secret; if it matches, token is authentic.

**Use case — stateless auth**:
1. User logs in with email/password.
2. Server verifies → creates JWT with user ID + expiry → signs with secret → returns to client.
3. Client stores token (ideally in an \`HttpOnly\` cookie).
4. Every subsequent request includes the token.
5. Server verifies signature + expiry → trusts the claims → serves request.

No server-side session store needed — the token is self-contained.

**JWT vs session cookies**:
| | Session | JWT |
|---|---|---|
| State | Server-side (DB/Redis) | Stateless (self-contained) |
| Scaling | Needs shared session store | Natural scale across servers |
| Revocation | Delete session → gone | Hard (need blacklist) |
| Size | Tiny cookie ID | Larger (whole payload) |
| Flexibility | Server has full control | Self-contained claims |

**JWT is NOT**:
- **Encryption** — the payload is **base64url, not encrypted**. Anyone with the token can read its claims. Never put secrets in the payload.
- **Session** — it's not a "logged-in state" — it's a signed claim with an expiry.
- **For every use case** — for traditional server-rendered apps with CSRF protection, sessions can be simpler.

**Common claims to include**:
- \`sub\` — user ID.
- \`role\` or \`permissions\` — authorization.
- \`iat\`, \`exp\` — timing.
- \`jti\` — unique token ID (for blacklists).

**Common pitfalls**:
- Storing in \`localStorage\` → XSS steals it → prefer \`HttpOnly\` cookies.
- No expiry → token lives forever if secret leaks.
- Weak secret → guessable → forged tokens.
- Using \`alg: none\` — security disaster (always verify algorithm).
- Putting sensitive data in payload (readable by anyone).`,
    hinglish: `### JWT kya hai

Compact, URL-safe way to send claims (facts) ek party se dusri. Stateless auth ke liye standard.

Server login ke baad signed token deta; client har request me yeh token bhejta; server signature verify karke trust karta.

### Structure — 3 base64url parts, dot se separated

\\\`\\\`\\\`
header.payload.signature
\\\`\\\`\\\`

**1. Header** — algo + type
\\\`\\\`\\\`json
{ "alg": "HS256", "typ": "JWT" }
\\\`\\\`\\\`

**2. Payload** — claims (data)
\\\`\\\`\\\`json
{
  "sub": "user-123",
  "role": "admin",
  "iat": 1735574400,
  "exp": 1735660800
}
\\\`\\\`\\\`

Standard claims:
- \`sub\` — user ID (subject)
- \`iat\` — issued at (timestamp)
- \`exp\` — expiry
- \`iss\` — issuer
- \`aud\` — audience

**3. Signature** — HMAC
\\\`\\\`\\\`
HMACSHA256(base64url(header) + "." + base64url(payload), SECRET)
\\\`\\\`\\\`

Tamper detect karne ke liye.

### Flow

1. User login → email/password
2. Server verify → JWT banaye (user ID + exp) → signed with secret → return
3. Client store (ideally HttpOnly cookie)
4. Every request me token bheje
5. Server signature verify karke trust kare

**No server-side session store**. Token khud hi self-contained.

### JWT vs Session

| | Session | JWT |
|---|---|---|
| State | Server (DB/Redis) | Stateless |
| Scaling | Shared store chahiye | Natural scale |
| Revocation | Delete = done | Hard (blacklist chahiye) |
| Size | Tiny cookie | Bigger (whole payload) |
| Flexibility | Full server control | Self-contained |

### Myth-busting

- ❌ JWT = encryption — **NAHI**. Payload base64url, anyone can decode. **No secrets in payload**!
- ❌ JWT = session — nahi, signed claim with expiry
- ❌ JWT har jagah best — simple server-rendered apps me session easier

### Claims to include

- \`sub\` — user ID
- \`role\` / \`permissions\` — authorization
- \`iat\`, \`exp\` — timing
- \`jti\` — unique ID (for blacklist)

### Mistakes

- ❌ \`localStorage\` me store — XSS attack = token chura liya. **HttpOnly cookie** prefer
- ❌ No expiry — token forever
- ❌ Weak secret — guessable
- ❌ \`alg: none\` allow — unsigned token bhi accept, security disaster
- ❌ Payload me password, SSN, credit card — readable
- ❌ Kabhi revoke nahi — compromised token always valid`,
    example: `// ========== 1. Install ==========
// npm install jsonwebtoken

// ========== 2. Sign a token ==========
import jwt from 'jsonwebtoken';

const payload = {
  sub: 'user-123',
  email: 'anu@example.com',
  role: 'admin',
};

const token = jwt.sign(payload, process.env.JWT_SECRET, {
  expiresIn: '7d',          // iat + exp auto
  issuer: 'myapp.com',       // iss claim
  audience: 'myapp-client',   // aud claim
});

console.log(token);
// eyJhbGciOiJIUzI1NiIs...

// ========== 3. Verify a token ==========
try {
  const decoded = jwt.verify(token, process.env.JWT_SECRET, {
    issuer: 'myapp.com',
    audience: 'myapp-client',
  });
  console.log(decoded);
  // { sub: 'user-123', email: 'anu@example.com', role: 'admin', iat: ..., exp: ... }
} catch (err) {
  if (err.name === 'TokenExpiredError') {
    console.error('Token expired');
  } else if (err.name === 'JsonWebTokenError') {
    console.error('Invalid token:', err.message);
  }
}

// ========== 4. Decode (without verify) — read payload only ==========
const decoded = jwt.decode(token);
// {header, payload, signature} if complete: true
// WARNING: decode() does NOT verify — never trust its output for auth

// ========== 5. Express middleware ==========
import { Request, Response, NextFunction } from 'express';

interface AuthedRequest extends Request {
  user?: { id: string; email: string; role: string };
}

function authenticate(req: AuthedRequest, res: Response, next: NextFunction) {
  // Prefer HttpOnly cookie over Authorization header
  const token = req.cookies.token || req.headers.authorization?.replace('Bearer ', '');

  if (!token) return res.status(401).json({ error: 'No token' });

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET!) as any;
    req.user = {
      id: payload.sub,
      email: payload.email,
      role: payload.role,
    };
    next();
  } catch (err) {
    return res.status(401).json({ error: 'Invalid token' });
  }
}

// Usage
app.get('/profile', authenticate, (req, res) => {
  res.json({ user: req.user });
});

// ========== 6. Role-based access ==========
function requireRole(...roles: string[]) {
  return (req: AuthedRequest, res: Response, next: NextFunction) => {
    if (!req.user) return res.status(401).json({ error: 'Not authenticated' });
    if (!roles.includes(req.user.role)) return res.status(403).json({ error: 'Forbidden' });
    next();
  };
}

app.delete('/admin/users/:id', authenticate, requireRole('admin'), ...);

// ========== 7. HttpOnly cookie (safer than localStorage) ==========
app.post('/login', async (req, res) => {
  const user = await User.findOne({ email: req.body.email });
  if (!user || !(await user.comparePassword(req.body.password))) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }

  const token = jwt.sign(
    { sub: user._id, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: '7d' }
  );

  res.cookie('token', token, {
    httpOnly: true,                            // JS cannot read
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });

  res.json({ user: { id: user._id, email: user.email } });
});

// ========== 8. Logout ==========
app.post('/logout', (req, res) => {
  res.clearCookie('token');
  res.json({ ok: true });
});

// ========== 9. Using RS256 (asymmetric) for multi-service ==========
// Generate key pair
// $ openssl genrsa -out private.pem 2048
// $ openssl rsa -in private.pem -pubout -out public.pem

import fs from 'node:fs';

const privateKey = fs.readFileSync('private.pem');
const publicKey = fs.readFileSync('public.pem');

// Auth service signs
const token = jwt.sign({ sub: userId }, privateKey, {
  algorithm: 'RS256',
  expiresIn: '1h',
});

// Other services verify with public key (don't need secret)
const decoded = jwt.verify(token, publicKey, { algorithms: ['RS256'] });

// ========== 10. ❌ Common mistakes ==========

// ❌ Secret in code
const token = jwt.sign(payload, 'my-secret');   // ← hardcoded

// ❌ No expiry
const token = jwt.sign(payload, secret);   // lives forever

// ❌ Allow 'none' algorithm (CVE territory)
jwt.verify(token, secret);   // by default verifies algo, but check lib version

// ✓ Explicit algorithm
jwt.verify(token, secret, { algorithms: ['HS256'] });

// ❌ Password in payload
const token = jwt.sign({ sub: user.id, password: user.password }, secret);
// → anyone can decode the base64url and read password

// ❌ Stored in localStorage (XSS steals it)
localStorage.setItem('token', token);
// → script injected via XSS can grab it

// ✓ HttpOnly cookie
res.cookie('token', token, { httpOnly: true });

// ❌ Never rotated / never invalidated
// Leaked JWT secret = all tokens compromised, no revocation

// ========== 11. Refresh token pattern ==========
// Short-lived access token (15 min) + long-lived refresh token (7 days)
const accessToken = jwt.sign({ sub: user.id }, ACCESS_SECRET, { expiresIn: '15m' });
const refreshToken = jwt.sign({ sub: user.id, jti: crypto.randomUUID() }, REFRESH_SECRET, { expiresIn: '7d' });

// Store refresh token's jti in DB. On refresh, verify + rotate.
`,
  },
  {
    question: "How does JWT-based authentication work end-to-end in a MERN app?",
    difficulty: 'Medium',
    answer: `End-to-end JWT auth in a MERN app follows this flow:

**Backend — Express + Mongoose + JWT**

**1. Register endpoint** — hash password, store user:
\`\`\`ts
import bcrypt from 'bcryptjs';
import { User } from '../models/User.js';

router.post('/register', async (req, res) => {
  const { email, password, name } = req.body;
  const existing = await User.findOne({ email });
  if (existing) return res.status(409).json({ error: 'Email taken' });

  const passwordHash = await bcrypt.hash(password, 10);
  const user = await User.create({ email, name, passwordHash });

  res.status(201).json({ id: user._id, email: user.email });
});
\`\`\`

**2. Login endpoint** — verify password, sign JWT, set cookie:
\`\`\`ts
import jwt from 'jsonwebtoken';

router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email }).select('+passwordHash');
  if (!user) return res.status(401).json({ error: 'Invalid credentials' });

  const ok = await bcrypt.compare(password, user.passwordHash);
  if (!ok) return res.status(401).json({ error: 'Invalid credentials' });

  const token = jwt.sign(
    { sub: user._id, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: '7d' }
  );

  res.cookie('token', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });

  res.json({ id: user._id, email: user.email, role: user.role });
});
\`\`\`

**3. Auth middleware** — verify token on protected routes:
\`\`\`ts
export function authenticate(req, res, next) {
  const token = req.cookies.token || req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ error: 'Not authenticated' });
  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch {
    return res.status(401).json({ error: 'Invalid token' });
  }
}

router.get('/profile', authenticate, (req, res) => {
  res.json({ userId: req.user.sub });
});
\`\`\`

**4. Logout** — clear cookie:
\`\`\`ts
router.post('/logout', (req, res) => {
  res.clearCookie('token');
  res.json({ ok: true });
});
\`\`\`

**Frontend — React**

**1. Login form** — fetch and let the cookie be set:
\`\`\`tsx
async function login(email, password) {
  const res = await fetch('/api/login', {
    method: 'POST',
    credentials: 'include',   // ← send/receive cookies
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });
  if (!res.ok) throw new Error('Login failed');
  return res.json();
}
\`\`\`

**2. Auth-aware fetch wrapper**:
\`\`\`ts
export async function apiFetch(path, init = {}) {
  const res = await fetch(\`/api\${path}\`, {
    ...init,
    credentials: 'include',
    headers: { 'Content-Type': 'application/json', ...init.headers },
  });
  if (res.status === 401) {
    window.location.href = '/login';
  }
  return res.json();
}
\`\`\`

**3. Auth context**:
\`\`\`tsx
const AuthCtx = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    apiFetch('/profile').then(setUser).catch(() => setUser(null));
  }, []);

  return <AuthCtx.Provider value={{ user, setUser }}>{children}</AuthCtx.Provider>;
}

export const useAuth = () => useContext(AuthCtx);
\`\`\`

**Access token + refresh token (production)**
- Access token — short-lived (15 min), used in every request.
- Refresh token — long-lived (7-30 days), stored in \`HttpOnly\` cookie.
- When access expires, hit \`/refresh\` → new access token.
- Refresh token rotation on each use — detect theft.

**Security checklist**:
- ✅ \`HttpOnly\` + \`Secure\` + \`SameSite\` cookies.
- ✅ HTTPS only in production.
- ✅ Strong \`JWT_SECRET\` (32+ random bytes).
- ✅ Password hashed with bcrypt (cost ≥ 10).
- ✅ Rate-limit login attempts.
- ✅ Email verification before activating accounts.
- ✅ CSRF protection (SameSite=lax + CSRF tokens for cross-site forms).
- ✅ Short token expiry + refresh pattern.
- ❌ Never store tokens in \`localStorage\` (XSS).
- ❌ Never put secrets in JWT payload.`,
    hinglish: `### End-to-end MERN JWT flow

**Backend (Express + Mongoose + jsonwebtoken + bcryptjs)**:

**1. Register — password hash + user create**
\\\`\\\`\\\`ts
router.post('/register', async (req, res) => {
  const { email, password, name } = req.body;
  if (await User.findOne({ email })) {
    return res.status(409).json({ error: 'Email taken' });
  }

  const passwordHash = await bcrypt.hash(password, 10);
  const user = await User.create({ email, name, passwordHash });

  res.status(201).json({ id: user._id, email: user.email });
});
\\\`\\\`\\\`

**2. Login — verify + token sign + HttpOnly cookie**
\\\`\\\`\\\`ts
router.post('/login', async (req, res) => {
  const user = await User.findOne({ email: req.body.email }).select('+passwordHash');
  if (!user || !(await bcrypt.compare(req.body.password, user.passwordHash))) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }

  const token = jwt.sign(
    { sub: user._id, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: '7d' }
  );

  res.cookie('token', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });

  res.json({ id: user._id, email: user.email, role: user.role });
});
\\\`\\\`\\\`

**3. Auth middleware** — token verify
\\\`\\\`\\\`ts
export function authenticate(req, res, next) {
  const token = req.cookies.token;
  if (!token) return res.status(401).json({ error: 'Not authenticated' });

  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch {
    return res.status(401).json({ error: 'Invalid token' });
  }
}

router.get('/profile', authenticate, (req, res) => {
  res.json({ userId: req.user.sub });
});
\\\`\\\`\\\`

**4. Logout** — cookie clear
\\\`\\\`\\\`ts
router.post('/logout', (req, res) => {
  res.clearCookie('token');
  res.json({ ok: true });
});
\\\`\\\`\\\`

### Frontend (React)

**1. Login — \`credentials: 'include'\` critical**
\\\`\\\`\\\`jsx
async function login(email, password) {
  const res = await fetch('/api/login', {
    method: 'POST',
    credentials: 'include',   // cookies send/receive
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });
  if (!res.ok) throw new Error('Login failed');
  return res.json();
}
\\\`\\\`\\\`

**2. Auth context** — session state manage
\\\`\\\`\\\`jsx
const AuthCtx = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiFetch('/profile')
      .then(setUser)
      .catch(() => setUser(null))
      .finally(() => setLoading(false));
  }, []);

  return (
    <AuthCtx.Provider value={{ user, setUser, loading }}>
      {children}
    </AuthCtx.Provider>
  );
}

export const useAuth = () => useContext(AuthCtx);
\\\`\\\`\\\`

### Production pattern — access + refresh

- **Access token** — short-lived (15 min), har request me use
- **Refresh token** — long-lived (7-30 days), HttpOnly cookie
- Access expire → \`/refresh\` → new access token
- **Rotation** — har refresh pe naya refresh token → theft detect

### Security checklist

✅ **HttpOnly + Secure + SameSite** cookies
✅ **HTTPS only** in prod
✅ **Strong secret** (32+ random bytes)
✅ **bcrypt** password hash (cost ≥ 10)
✅ **Rate-limit login** attempts (brute force avoid)
✅ **Email verification** before activation
✅ **CSRF protection** (SameSite + CSRF tokens)
✅ **Short expiry + refresh** pattern

❌ **NEVER** localStorage me token store (XSS)
❌ **NEVER** secrets in payload
❌ **NEVER** HTTP in prod
❌ **NEVER** reuse secrets across environments

### Mistakes

- ❌ \`credentials: 'include'\` miss — cookie nahi jaati
- ❌ CORS me \`origin: '*'\` + credentials — browser block
- ❌ Password hashing bhoolna — plaintext DB me
- ❌ Rate-limit nahi login pe — brute force
- ❌ Logout me cookie clear nahi — session alive`,
    example: `// ========== Full backend auth module ==========
// backend/models/User.js
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const UserSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true, lowercase: true },
  passwordHash: { type: String, required: true, select: false },
  name: { type: String, required: true },
  role: { type: String, enum: ['user', 'admin'], default: 'user' },
  emailVerified: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now },
});

UserSchema.methods.comparePassword = function (plain) {
  return bcrypt.compare(plain, this.passwordHash);
};

export const User = mongoose.model('User', UserSchema);

// backend/middleware/auth.js
import jwt from 'jsonwebtoken';

export function authenticate(req, res, next) {
  const token = req.cookies?.token
    || req.headers.authorization?.replace('Bearer ', '');

  if (!token) return res.status(401).json({ error: 'Not authenticated' });

  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch (err) {
    res.clearCookie('token');
    return res.status(401).json({ error: 'Invalid or expired token' });
  }
}

export function requireRole(...roles) {
  return (req, res, next) => {
    if (!req.user) return res.status(401).json({ error: 'Not authenticated' });
    if (!roles.includes(req.user.role)) return res.status(403).json({ error: 'Forbidden' });
    next();
  };
}

// backend/routes/auth.js
import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { User } from '../models/User.js';
import { authenticate } from '../middleware/auth.js';

const router = Router();

const loginLimit = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  message: 'Too many login attempts',
});

router.post('/register', async (req, res) => {
  try {
    const { email, password, name } = req.body;
    if (!email || !password || password.length < 8) {
      return res.status(400).json({ error: 'Invalid input' });
    }

    const existing = await User.findOne({ email });
    if (existing) return res.status(409).json({ error: 'Email taken' });

    const passwordHash = await bcrypt.hash(password, 10);
    const user = await User.create({ email, name, passwordHash });

    // Optional: send verification email here

    res.status(201).json({ id: user._id, email: user.email });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

router.post('/login', loginLimit, async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email }).select('+passwordHash');
  if (!user) return res.status(401).json({ error: 'Invalid credentials' });

  const ok = await user.comparePassword(password);
  if (!ok) return res.status(401).json({ error: 'Invalid credentials' });

  const token = jwt.sign(
    { sub: user._id.toString(), role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: '7d' }
  );

  res.cookie('token', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 7 * 24 * 60 * 60 * 1000,
    path: '/',
  });

  res.json({ id: user._id, email: user.email, name: user.name, role: user.role });
});

router.post('/logout', (req, res) => {
  res.clearCookie('token', { path: '/' });
  res.json({ ok: true });
});

router.get('/me', authenticate, async (req, res) => {
  const user = await User.findById(req.user.sub);
  if (!user) return res.status(404).json({ error: 'User not found' });
  res.json({ id: user._id, email: user.email, name: user.name, role: user.role });
});

export default router;

// backend/app.js
import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import helmet from 'helmet';
import authRouter from './routes/auth.js';

const app = express();

app.use(helmet());
app.use(cookieParser());
app.use(express.json());
app.use(cors({
  origin: process.env.CLIENT_URL,
  credentials: true,                     // ← important for cookies
}));

app.use('/api', authRouter);

// ========== Frontend auth ==========
// frontend/src/lib/api.ts
export async function apiFetch<T = any>(path: string, init: RequestInit = {}): Promise<T> {
  const res = await fetch(\`\${import.meta.env.VITE_API_URL}\${path}\`, {
    ...init,
    credentials: 'include',   // send/receive cookies
    headers: {
      'Content-Type': 'application/json',
      ...init.headers,
    },
  });

  if (res.status === 401) {
    window.location.href = '/login';
    throw new Error('Unauthorized');
  }

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error ?? \`HTTP \${res.status}\`);
  }

  return res.json();
}

// frontend/src/contexts/AuthContext.tsx
import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { apiFetch } from '../lib/api';

type User = { id: string; email: string; name: string; role: string };

const AuthCtx = createContext<{
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
}>(null!);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiFetch<User>('/api/me')
      .then(setUser)
      .catch(() => setUser(null))
      .finally(() => setLoading(false));
  }, []);

  async function login(email: string, password: string) {
    const u = await apiFetch<User>('/api/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
    setUser(u);
  }

  async function logout() {
    await apiFetch('/api/logout', { method: 'POST' });
    setUser(null);
  }

  return (
    <AuthCtx.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthCtx.Provider>
  );
}

export const useAuth = () => useContext(AuthCtx);

// frontend/src/pages/Login.tsx
import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';

export function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState<string | null>(null);

  async function handle(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    try {
      await login(String(fd.get('email')), String(fd.get('password')));
      navigate('/dashboard');
    } catch (err: any) {
      setError(err.message);
    }
  }

  return (
    <form onSubmit={handle}>
      <input name="email" type="email" required />
      <input name="password" type="password" required />
      {error && <p>{error}</p>}
      <button>Login</button>
    </form>
  );
}

// frontend/src/components/ProtectedRoute.tsx
import { Navigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

export function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();

  if (loading) return <p>Loading...</p>;
  if (!user) return <Navigate to="/login" replace />;
  return <>{children}</>;
}

// ========== .env ==========
// backend/.env
// JWT_SECRET=run-openssl-rand-base64-32-to-generate
// MONGO_URL=mongodb://...
// CLIENT_URL=http://localhost:5173

// frontend/.env
// VITE_API_URL=http://localhost:4000
`,
  },
  {
    question: "What happens if a JWT expires while the user is still active, and how do you handle it?",
    difficulty: 'Medium',
    answer: `When a JWT expires mid-session, the next API request fails with **401 Unauthorized**. If you do nothing, the user is suddenly logged out — bad UX. There are two main patterns to handle this gracefully.

**Problem**: short expiry (e.g., 15 min) is safer but kicks users out. Long expiry is user-friendly but risky — stolen token lives longer.

**Solution 1 — Refresh tokens (best practice)**:
- **Access token** — short-lived (10-15 min), in Authorization header or HttpOnly cookie, used on every request.
- **Refresh token** — long-lived (7-30 days), HttpOnly cookie, stored server-side (DB) too.
- When the access token expires, client silently calls \`POST /auth/refresh\` with the refresh token. Server validates, issues a new access token.
- User stays logged in; access tokens are frequently rotated.

\`\`\`ts
// Login — issue both
const accessToken = jwt.sign({ sub: user.id }, ACCESS_SECRET, { expiresIn: '15m' });
const refreshToken = jwt.sign(
  { sub: user.id, jti: crypto.randomUUID() },
  REFRESH_SECRET,
  { expiresIn: '7d' }
);
await RefreshTokenModel.create({ userId: user.id, jti: refreshToken.jti });

res.cookie('access', accessToken, { httpOnly: true, maxAge: 15 * 60 * 1000 });
res.cookie('refresh', refreshToken, { httpOnly: true, maxAge: 7 * 24 * 60 * 60 * 1000 });

// Refresh — called when access expires
router.post('/auth/refresh', async (req, res) => {
  const refresh = req.cookies.refresh;
  if (!refresh) return res.status(401).end();
  try {
    const payload = jwt.verify(refresh, REFRESH_SECRET);
    // Check jti is still in DB (not revoked)
    const stored = await RefreshTokenModel.findOne({ jti: payload.jti });
    if (!stored) return res.status(401).end();

    // Rotate — issue new refresh, invalidate old
    await RefreshTokenModel.deleteOne({ jti: payload.jti });
    const newJti = crypto.randomUUID();
    const newRefresh = jwt.sign({ sub: payload.sub, jti: newJti }, REFRESH_SECRET, { expiresIn: '7d' });
    await RefreshTokenModel.create({ userId: payload.sub, jti: newJti });

    const newAccess = jwt.sign({ sub: payload.sub }, ACCESS_SECRET, { expiresIn: '15m' });

    res.cookie('access', newAccess, { httpOnly: true });
    res.cookie('refresh', newRefresh, { httpOnly: true });
    res.json({ ok: true });
  } catch {
    res.status(401).end();
  }
});
\`\`\`

**Frontend — axios/fetch interceptor** auto-retries on 401:
\`\`\`ts
async function apiFetch(path, init = {}) {
  let res = await fetch(path, { ...init, credentials: 'include' });
  if (res.status === 401) {
    const refreshed = await fetch('/auth/refresh', { method: 'POST', credentials: 'include' });
    if (refreshed.ok) {
      res = await fetch(path, { ...init, credentials: 'include' });   // retry
    } else {
      window.location.href = '/login';
    }
  }
  return res;
}
\`\`\`

**Solution 2 — Silent re-authentication**:
- Keep a single long-lived token but have the client ping \`/me\` periodically; if it fails, redirect to login.
- Simpler but doesn't limit damage from a stolen token.

**Refresh token rotation + reuse detection**:
- Each refresh, delete old and issue new (as above).
- If an old refresh token is used twice (reuse detected), revoke the whole family — someone probably stole it.
- Keep a "token family" ID across rotations to detect this.

**UX concerns**:
- Show "logging you back in..." briefly, or do it transparently.
- Don't lose unsaved form data — retry the original request after refresh.
- If refresh fails, redirect to login **with a return URL** so user comes back where they were.

**Security trade-offs**:
| Approach | Pros | Cons |
|---|---|---|
| **Short-lived access only** | Simple | Users forced to re-login every X min |
| **Long-lived access** | Easy UX | Stolen token lives longer |
| **Access + refresh** | Best balance | More code, needs refresh storage |
| **Rotating refresh** | Best security | Extra complexity |

**Pitfalls**:
- Not using HttpOnly cookies for refresh token → XSS steals it → attacker can mint forever.
- No rotation → stolen refresh works for its full lifetime.
- Refresh endpoint public (no checks) → anyone with the cookie can refresh.
- Forgetting to invalidate on logout → cookie cleared on client but still valid server-side.`,
    hinglish: `### Problem

Short expiry (15 min) = safe but user frequently logout, bad UX.
Long expiry (7 days) = user-friendly but stolen token longer alive.

**Solution: Access + Refresh token pattern.**

### Access + Refresh pattern

| Token | Expiry | Where | Purpose |
|---|---|---|---|
| **Access** | 10-15 min | Cookie/header | Har API request |
| **Refresh** | 7-30 days | HttpOnly cookie + DB | New access banane ke liye |

**Flow**:
1. Login → both tokens issue
2. Access with every request
3. Access expire (401) → client silently \`/auth/refresh\` call
4. Server refresh verify → new access + new refresh (rotation)
5. Request retry
6. User stays logged in

### Backend code

\\\`\\\`\\\`ts
// Login
const accessToken = jwt.sign({ sub: user.id }, ACCESS_SECRET, { expiresIn: '15m' });
const refreshJti = crypto.randomUUID();
const refreshToken = jwt.sign(
  { sub: user.id, jti: refreshJti },
  REFRESH_SECRET,
  { expiresIn: '7d' }
);
await RefreshTokenModel.create({ userId: user.id, jti: refreshJti });

res.cookie('access', accessToken, { httpOnly: true, maxAge: 15 * 60 * 1000 });
res.cookie('refresh', refreshToken, { httpOnly: true, maxAge: 7 * 24 * 60 * 60 * 1000, path: '/auth/refresh' });

// Refresh endpoint
router.post('/auth/refresh', async (req, res) => {
  const refresh = req.cookies.refresh;
  if (!refresh) return res.status(401).end();

  try {
    const payload = jwt.verify(refresh, REFRESH_SECRET);

    // Check jti in DB (reuse detection)
    const stored = await RefreshTokenModel.findOne({ jti: payload.jti });
    if (!stored) {
      // Reuse detected! Revoke whole family
      await RefreshTokenModel.deleteMany({ userId: payload.sub });
      return res.status(401).end();
    }

    // Rotate
    await RefreshTokenModel.deleteOne({ jti: payload.jti });
    const newJti = crypto.randomUUID();
    const newRefresh = jwt.sign({ sub: payload.sub, jti: newJti }, REFRESH_SECRET, { expiresIn: '7d' });
    await RefreshTokenModel.create({ userId: payload.sub, jti: newJti });

    const newAccess = jwt.sign({ sub: payload.sub }, ACCESS_SECRET, { expiresIn: '15m' });

    res.cookie('access', newAccess, { httpOnly: true });
    res.cookie('refresh', newRefresh, { httpOnly: true });
    res.json({ ok: true });
  } catch {
    res.status(401).end();
  }
});
\\\`\\\`\\\`

### Frontend — auto retry

\\\`\\\`\\\`ts
async function apiFetch(path, init = {}) {
  let res = await fetch(path, { ...init, credentials: 'include' });

  if (res.status === 401) {
    // Try refresh
    const refreshed = await fetch('/auth/refresh', {
      method: 'POST',
      credentials: 'include',
    });

    if (refreshed.ok) {
      // Retry original request
      res = await fetch(path, { ...init, credentials: 'include' });
    } else {
      // Refresh failed — redirect to login
      const returnUrl = encodeURIComponent(location.pathname + location.search);
      window.location.href = \`/login?return=\${returnUrl}\`;
    }
  }

  return res;
}
\\\`\\\`\\\`

### Refresh rotation + reuse detection

- Har refresh pe puraana delete + naya issue
- Agar purana token reuse hua → **theft detect** → whole family revoke
- Token family ID track karne se stolen token pakda jata

### UX tips

- "Logging back in..." briefly dikhao, ya transparent
- Unsaved form data lose mat karo — retry logic
- Refresh fail → **return URL** ke saath login redirect
- Logout pe refresh token **DB se bhi delete**

### Trade-offs

| Approach | Pros | Cons |
|---|---|---|
| Short access only | Simple | Frequent logout |
| Long access | Easy UX | Stolen token longer |
| Access + refresh | Best balance | More code |
| Rotating refresh | Best security | Extra complexity |

### Mistakes

- ❌ Refresh token \`localStorage\` me — XSS steal
- ❌ No rotation — stolen refresh forever alive
- ❌ Logout pe DB se refresh nahi delete — cookie client se jaata but server valid
- ❌ Reuse detection nahi — stolen token silently works
- ❌ Refresh endpoint rate-limit nahi — abuse`,
    example: `// ========== 1. Refresh token model ==========
// backend/models/RefreshToken.js
import mongoose from 'mongoose';

const RefreshTokenSchema = new mongoose.Schema({
  jti: { type: String, required: true, unique: true },     // unique per issuance
  familyId: { type: String, required: true },               // persists across rotations
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  issuedAt: { type: Date, default: Date.now },
  expiresAt: { type: Date, required: true },
  userAgent: String,
  ip: String,
}, { timestamps: true });

RefreshTokenSchema.index({ jti: 1 }, { unique: true });
RefreshTokenSchema.index({ userId: 1 });
RefreshTokenSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });   // auto-cleanup

export const RefreshToken = mongoose.model('RefreshToken', RefreshTokenSchema);

// ========== 2. Token helpers ==========
// backend/lib/tokens.js
import jwt from 'jsonwebtoken';
import crypto from 'node:crypto';
import { RefreshToken } from '../models/RefreshToken.js';

const ACCESS_EXPIRES_MS = 15 * 60 * 1000;         // 15 min
const REFRESH_EXPIRES_MS = 7 * 24 * 60 * 60 * 1000;  // 7 days

export function issueAccessToken(userId, extra = {}) {
  return jwt.sign(
    { sub: userId.toString(), ...extra },
    process.env.ACCESS_TOKEN_SECRET,
    { expiresIn: '15m' }
  );
}

export async function issueRefreshToken(userId, familyId, meta = {}) {
  const jti = crypto.randomUUID();
  const expiresAt = new Date(Date.now() + REFRESH_EXPIRES_MS);

  await RefreshToken.create({
    jti,
    familyId,
    userId,
    expiresAt,
    userAgent: meta.userAgent,
    ip: meta.ip,
  });

  const token = jwt.sign(
    { sub: userId.toString(), jti, familyId },
    process.env.REFRESH_TOKEN_SECRET,
    { expiresIn: '7d' }
  );

  return token;
}

export function setAuthCookies(res, accessToken, refreshToken) {
  res.cookie('access_token', accessToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: ACCESS_EXPIRES_MS,
    path: '/',
  });

  res.cookie('refresh_token', refreshToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: REFRESH_EXPIRES_MS,
    path: '/api/auth',   // restrict to /api/auth/* to minimize exposure
  });
}

// ========== 3. Login + refresh + logout routes ==========
// backend/routes/auth.js
import { Router } from 'express';
import jwt from 'jsonwebtoken';
import crypto from 'node:crypto';
import { User } from '../models/User.js';
import { RefreshToken } from '../models/RefreshToken.js';
import { issueAccessToken, issueRefreshToken, setAuthCookies } from '../lib/tokens.js';

const router = Router();

// Login
router.post('/login', async (req, res) => {
  const user = await User.findOne({ email: req.body.email }).select('+passwordHash');
  if (!user || !(await user.comparePassword(req.body.password))) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }

  const familyId = crypto.randomUUID();
  const accessToken = issueAccessToken(user._id, { role: user.role });
  const refreshToken = await issueRefreshToken(user._id, familyId, {
    userAgent: req.headers['user-agent'],
    ip: req.ip,
  });

  setAuthCookies(res, accessToken, refreshToken);

  res.json({ id: user._id, email: user.email, role: user.role });
});

// Refresh
router.post('/refresh', async (req, res) => {
  const refresh = req.cookies.refresh_token;
  if (!refresh) return res.status(401).json({ error: 'No refresh token' });

  let payload;
  try {
    payload = jwt.verify(refresh, process.env.REFRESH_TOKEN_SECRET);
  } catch {
    return res.status(401).json({ error: 'Invalid refresh token' });
  }

  // Lookup jti in DB
  const stored = await RefreshToken.findOne({ jti: payload.jti });

  if (!stored) {
    // Reuse detected! Revoke whole family
    console.warn('[security] Refresh token reuse detected', { userId: payload.sub, familyId: payload.familyId });
    await RefreshToken.deleteMany({ familyId: payload.familyId });
    return res.status(401).json({ error: 'Token reuse detected — please log in again' });
  }

  // Rotate
  await RefreshToken.deleteOne({ jti: payload.jti });

  const newAccess = issueAccessToken(payload.sub);
  const newRefresh = await issueRefreshToken(payload.sub, payload.familyId, {
    userAgent: req.headers['user-agent'],
    ip: req.ip,
  });

  setAuthCookies(res, newAccess, newRefresh);

  res.json({ ok: true });
});

// Logout
router.post('/logout', async (req, res) => {
  const refresh = req.cookies.refresh_token;
  if (refresh) {
    try {
      const payload = jwt.verify(refresh, process.env.REFRESH_TOKEN_SECRET);
      await RefreshToken.deleteOne({ jti: payload.jti });
    } catch {}
  }

  res.clearCookie('access_token');
  res.clearCookie('refresh_token', { path: '/api/auth' });
  res.json({ ok: true });
});

// Logout all sessions
router.post('/logout-all', authenticate, async (req, res) => {
  await RefreshToken.deleteMany({ userId: req.user.sub });
  res.clearCookie('access_token');
  res.clearCookie('refresh_token', { path: '/api/auth' });
  res.json({ ok: true, message: 'Logged out of all sessions' });
});

export default router;

// ========== 4. Frontend — fetch wrapper with silent refresh ==========
// frontend/src/lib/api.ts

let refreshPromise: Promise<boolean> | null = null;

async function tryRefresh(): Promise<boolean> {
  // Prevent multiple concurrent refresh calls
  if (refreshPromise) return refreshPromise;

  refreshPromise = (async () => {
    try {
      const res = await fetch('/api/auth/refresh', {
        method: 'POST',
        credentials: 'include',
      });
      return res.ok;
    } finally {
      refreshPromise = null;
    }
  })();

  return refreshPromise;
}

export async function apiFetch<T = any>(path: string, init: RequestInit = {}): Promise<T> {
  let res = await fetch(path, { ...init, credentials: 'include' });

  if (res.status === 401 && !path.includes('/auth/')) {
    const refreshed = await tryRefresh();
    if (refreshed) {
      // Retry original request with new tokens
      res = await fetch(path, { ...init, credentials: 'include' });
    } else {
      // Refresh failed — redirect to login, preserving where we were
      const returnUrl = encodeURIComponent(location.pathname + location.search);
      window.location.href = \`/login?return=\${returnUrl}\`;
      throw new Error('Session expired');
    }
  }

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error ?? \`HTTP \${res.status}\`);
  }

  return res.json();
}

// ========== 5. React — session heartbeat (optional) ==========
// Check session periodically; if expired, refresh preemptively
import { useEffect } from 'react';

export function SessionKeeper() {
  useEffect(() => {
    const interval = setInterval(async () => {
      try {
        await apiFetch('/api/auth/ping');
      } catch {
        // apiFetch handles 401 + redirect
      }
    }, 10 * 60 * 1000);   // 10 min

    return () => clearInterval(interval);
  }, []);

  return null;
}

// ========== 6. Login page with return URL ==========
import { useNavigate, useSearchParams } from 'react-router-dom';

export function Login() {
  const navigate = useNavigate();
  const [params] = useSearchParams();

  async function handle(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    await apiFetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: fd.get('email'),
        password: fd.get('password'),
      }),
    });

    const returnUrl = params.get('return') ?? '/dashboard';
    navigate(returnUrl);
  }

  return <form onSubmit={handle}>...</form>;
}
`,
  },
  {
    question: "What is the difference between Authentication and Authorization?",
    difficulty: 'Easy',
    answer: `Both start with "auth" but mean totally different things.

**Authentication (AuthN) = "Who are you?"**
- Verifies the identity of a user/service.
- Answers: "Is this person really Anurudh?"
- Mechanisms: password + email, OTP, biometrics, SSO (Google, GitHub), JWT, session cookie.
- Outcome: "Yes, you're logged in as Anurudh."

**Authorization (AuthZ) = "What are you allowed to do?"**
- Determines access/permissions once identity is known.
- Answers: "Can this person delete this post?"
- Mechanisms: roles, permissions, policies, ACLs, row-level ownership.
- Outcome: "Yes, you can edit your own post but not others'."

**Order matters** — always authenticate first, then authorize.

**Analogy — airport**:
- **Authentication** — passport check at immigration. "Yes, this is Anurudh."
- **Authorization** — boarding pass. "Yes, Anurudh can board flight AI 101, seat 14C."

You can have a valid passport (authenticated) but no boarding pass (unauthorized) — you can't fly.

**Code example** — Express:
\`\`\`ts
// Authentication middleware — verifies JWT
function authenticate(req, res, next) {
  const token = req.cookies.token;
  if (!token) return res.status(401).json({ error: 'Not authenticated' });
  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch {
    return res.status(401).json({ error: 'Invalid token' });
  }
}

// Authorization middleware — checks role
function requireRole(...roles) {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ error: 'Forbidden' });
    }
    next();
  };
}

// Admin-only route
app.delete('/users/:id', authenticate, requireRole('admin'), (req, res) => {
  // Reaches here only if authenticated AND role=admin
});
\`\`\`

**HTTP status codes**:
| Code | Meaning | Example |
|---|---|---|
| **401 Unauthorized** | Not authenticated | No token, expired token |
| **403 Forbidden** | Authenticated but not authorized | Logged in as user, trying admin route |

**Common authorization models**:
1. **RBAC** (Role-Based Access Control) — \`admin\`, \`editor\`, \`user\`. Easy, popular.
2. **ABAC** (Attribute-Based) — rules based on resource/user attributes (e.g., only "owner" can edit).
3. **PBAC** (Policy-Based) — declarative policies (e.g., Open Policy Agent).
4. **ACL** (Access Control List) — per-resource permissions list.

**Multi-layered authorization example**:
\`\`\`ts
// Layer 1: authenticated
if (!req.user) return 401;

// Layer 2: role check
if (req.user.role !== 'editor' && req.user.role !== 'admin') return 403;

// Layer 3: resource ownership
const post = await Post.findById(id);
if (post.authorId !== req.user.sub && req.user.role !== 'admin') return 403;

// Only now, action allowed
await post.deleteOne();
\`\`\`

**Pitfalls**:
- Confusing 401 and 403 — 401 = "who are you?", 403 = "you can't do this".
- Authentication only (no authorization checks) → any user can do everything.
- Authorization in UI only — hide button but no server check → power user manipulates.
- Role check without ownership check → user B can delete user A's post if both are "editors".`,
    hinglish: `### Fundamental farak

| | Authentication (AuthN) | Authorization (AuthZ) |
|---|---|---|
| **Question** | "**Who** are you?" | "**What** can you do?" |
| **Verifies** | Identity | Permissions |
| **Example** | Password + OTP | Admin can delete, user can only read |
| **Where** | Login flow | Every protected action |
| **HTTP code** | 401 Unauthorized | 403 Forbidden |

### Analogy — airport

- **Authentication** = passport check at immigration. "Haan yeh Anurudh hi hai."
- **Authorization** = boarding pass. "Haan Anurudh flight AI 101 me board kar sakta, seat 14C."

Valid passport ho but boarding pass na ho → can't board. Both chahiye.

### Order

**Always** authenticate first, then authorize.
Authentication fail → 401. Authentication OK but authorization fail → 403.

### Express code pattern

\\\`\\\`\\\`ts
// AuthN — token verify
function authenticate(req, res, next) {
  const token = req.cookies.token;
  if (!token) return res.status(401).json({ error: 'Not authenticated' });
  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch {
    return res.status(401).json({ error: 'Invalid token' });
  }
}

// AuthZ — role check
function requireRole(...roles) {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ error: 'Forbidden' });
    }
    next();
  };
}

// Admin-only route
app.delete('/users/:id', authenticate, requireRole('admin'), handler);
\\\`\\\`\\\`

### 401 vs 403 — jyada confusion

- **401** — "Mujhe nahi pata tum kaun ho" (token miss/expired/invalid)
- **403** — "Pata hai tum kaun, lekin yeh karne ki permission nahi"

### Authorization models

| Model | Example | Use case |
|---|---|---|
| **RBAC** | admin, editor, user | Most apps — simple roles |
| **ABAC** | Only owner can edit | Row-level ownership |
| **PBAC** | OPA, policies as code | Complex enterprise |
| **ACL** | Per-resource list | File sharing (Google Drive) |

### Multi-layered auth check

\\\`\\\`\\\`ts
// Layer 1: authenticated?
if (!req.user) return 401;

// Layer 2: role check
if (!['editor', 'admin'].includes(req.user.role)) return 403;

// Layer 3: resource ownership (own posts only, except admin)
const post = await Post.findById(id);
if (post.authorId !== req.user.sub && req.user.role !== 'admin') {
  return 403;
}

// All checks pass
await post.deleteOne();
\\\`\\\`\\\`

### Mistakes

- ❌ 401/403 confuse karna
- ❌ Sirf AuthN, AuthZ bhoolna — logged-in user can do anything
- ❌ UI me hide button, server check miss — power user manipulate kar leta
- ❌ Role check without ownership — editor A deletes editor B's post
- ❌ Client-side role check — manipulatable, always server verify`,
    example: `// ========== 1. Authentication (AuthN) ==========
// backend/middleware/authenticate.js
import jwt from 'jsonwebtoken';

export function authenticate(req, res, next) {
  const token = req.cookies?.token
    || req.headers.authorization?.replace('Bearer ', '');

  if (!token) {
    return res.status(401).json({ error: 'Not authenticated' });
  }

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    req.user = payload;    // { sub, role, iat, exp }
    next();
  } catch (err) {
    res.clearCookie('token');
    return res.status(401).json({ error: 'Invalid or expired token' });
  }
}

// ========== 2. Authorization (AuthZ) — RBAC ==========
// backend/middleware/authorize.js

export function requireRole(...allowedRoles) {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ error: 'Not authenticated' });
    }
    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({ error: 'Forbidden: insufficient role' });
    }
    next();
  };
}

// Usage
app.get('/admin/panel', authenticate, requireRole('admin'), handler);
app.post('/posts', authenticate, requireRole('editor', 'admin'), handler);

// ========== 3. Permission-based authorization ==========
// backend/lib/permissions.js
const ROLE_PERMISSIONS = {
  admin: ['post:create', 'post:edit:any', 'post:delete:any', 'user:manage'],
  editor: ['post:create', 'post:edit:own', 'post:delete:own'],
  user: ['post:read', 'comment:create'],
};

export function hasPermission(user, permission) {
  return ROLE_PERMISSIONS[user.role]?.includes(permission) ?? false;
}

export function requirePermission(permission) {
  return (req, res, next) => {
    if (!hasPermission(req.user, permission)) {
      return res.status(403).json({ error: 'Forbidden: missing permission' });
    }
    next();
  };
}

// Usage
app.post('/posts', authenticate, requirePermission('post:create'), handler);

// ========== 4. Ownership check (ABAC) ==========
// Ownership check must happen AFTER loading the resource
app.delete('/posts/:id', authenticate, async (req, res) => {
  const post = await Post.findById(req.params.id);
  if (!post) return res.status(404).json({ error: 'Not found' });

  // Admin can delete any, others only own
  const isOwner = post.authorId.toString() === req.user.sub;
  const isAdmin = req.user.role === 'admin';

  if (!isOwner && !isAdmin) {
    return res.status(403).json({ error: 'Forbidden: not your post' });
  }

  await post.deleteOne();
  res.status(204).end();
});

// ========== 5. Reusable "require ownership" helper ==========
export async function requireOwner(req, res, Model, idField = 'authorId') {
  const resource = await Model.findById(req.params.id);
  if (!resource) {
    res.status(404).json({ error: 'Not found' });
    return null;
  }

  const isOwner = resource[idField].toString() === req.user.sub;
  const isAdmin = req.user.role === 'admin';

  if (!isOwner && !isAdmin) {
    res.status(403).json({ error: 'Forbidden' });
    return null;
  }

  return resource;
}

// Usage
app.delete('/posts/:id', authenticate, async (req, res) => {
  const post = await requireOwner(req, res, Post);
  if (!post) return;   // already responded

  await post.deleteOne();
  res.status(204).end();
});

// ========== 6. Multi-layer example ==========
// Edit a post
app.put('/posts/:id', authenticate, async (req, res) => {
  // Layer 1 — authenticated (middleware already ran)

  // Layer 2 — load resource
  const post = await Post.findById(req.params.id);
  if (!post) return res.status(404).json({ error: 'Not found' });

  // Layer 3 — ownership or admin
  const isOwner = post.authorId.toString() === req.user.sub;
  const isAdmin = req.user.role === 'admin';
  if (!isOwner && !isAdmin) {
    return res.status(403).json({ error: 'Forbidden' });
  }

  // Layer 4 — specific action allowed
  if (post.locked && !isAdmin) {
    return res.status(403).json({ error: 'Post is locked by moderator' });
  }

  // All checks pass — apply changes
  Object.assign(post, req.body);
  await post.save();

  res.json(post);
});

// ========== 7. Client-side UI hiding ==========
// frontend/src/components/DeleteButton.tsx
import { useAuth } from '../contexts/AuthContext';

export function DeleteButton({ post }: { post: any }) {
  const { user } = useAuth();
  if (!user) return null;

  const isOwner = post.authorId === user.id;
  const isAdmin = user.role === 'admin';

  if (!isOwner && !isAdmin) return null;    // HIDE

  return <button onClick={handleDelete}>Delete</button>;
}
// Server MUST also check — UI hiding is UX, not security

// ========== 8. Testing ==========
// __tests__/auth.test.ts
test('non-admin cannot delete others post', async () => {
  const userA = await createTestUser();
  const userB = await createTestUser();
  const post = await Post.create({ authorId: userA._id, title: 'Test' });

  const tokenB = signJwt({ sub: userB._id });

  const res = await request(app)
    .delete(\`/posts/\${post._id}\`)
    .set('Cookie', \`token=\${tokenB}\`);

  expect(res.status).toBe(403);
  const stillExists = await Post.findById(post._id);
  expect(stillExists).toBeTruthy();   // not deleted
});

test('admin can delete any post', async () => {
  const user = await createTestUser();
  const admin = await createTestUser({ role: 'admin' });
  const post = await Post.create({ authorId: user._id, title: 'Test' });

  const tokenAdmin = signJwt({ sub: admin._id, role: 'admin' });

  const res = await request(app)
    .delete(\`/posts/\${post._id}\`)
    .set('Cookie', \`token=\${tokenAdmin}\`);

  expect(res.status).toBe(204);
  expect(await Post.findById(post._id)).toBeNull();
});
`,
  },
  {
    question: "What is the difference between PUT and PATCH?",
    difficulty: 'Easy',
    answer: `**PUT** and **PATCH** are both HTTP methods for updating a resource, but they differ in **how much** of the resource they update.

**PUT — replace the entire resource**:
- Idempotent — same PUT request yields same result.
- You send the **whole new state** of the resource.
- Missing fields are treated as removed (or reset to defaults).

\`\`\`http
PUT /users/42
Content-Type: application/json

{ "name": "Anurudh", "email": "anu@example.com", "age": 29, "city": "Bangalore" }
\`\`\`
Result: the user record is now exactly this. If you omitted \`age\`, it would be removed (semantically).

**PATCH — partial update**:
- Not inherently idempotent (though usually implemented as such).
- You send only the **fields to change**.
- Other fields remain unchanged.

\`\`\`http
PATCH /users/42
Content-Type: application/json

{ "age": 29 }
\`\`\`
Result: only \`age\` updates; \`name\`, \`email\`, \`city\` untouched.

**Side by side**:
| | PUT | PATCH |
|---|---|---|
| Updates | Whole resource | Specific fields |
| Idempotent | Yes | Usually (not required) |
| Payload | Full representation | Partial (just changes) |
| Missing fields | Removed/reset | Unchanged |
| Common use | Replace | Partial edit |

**Idempotent?** — same request repeated multiple times has same effect:
- PUT: yes. After \`PUT /users/42 {...}\`, calling it again gives same state.
- PATCH: usually yes (\`{age: 29}\` → age=29 no matter how often). But PATCH with JSON Patch operations like \`$inc\` makes it non-idempotent.

**Express example**:
\`\`\`ts
// PUT — replace
router.put('/users/:id', async (req, res) => {
  const { name, email, age } = req.body;
  // Note: findOneAndReplace, not findOneAndUpdate
  const user = await User.findOneAndReplace(
    { _id: req.params.id },
    { name, email, age },
    { new: true }
  );
  res.json(user);
});

// PATCH — partial update
router.patch('/users/:id', async (req, res) => {
  const user = await User.findByIdAndUpdate(
    req.params.id,
    { $set: req.body },
    { new: true, runValidators: true }
  );
  res.json(user);
});
\`\`\`

**Which to use**:
- **Edit form** that submits the whole user profile → PUT.
- **Toggle a single checkbox** (e.g., \`isActive: true\`) → PATCH.
- **Bulk update several fields** → PATCH.

**REST APIs convention** — in practice, most APIs use PATCH more because full replacement is rare. Even "edit user" often sends just the changed fields.

**JSON Patch (RFC 6902)** — formal PATCH format:
\`\`\`json
PATCH /users/42
Content-Type: application/json-patch+json

[
  { "op": "replace", "path": "/age", "value": 29 },
  { "op": "add", "path": "/skills/-", "value": "MongoDB" }
]
\`\`\`
Operations: \`add\`, \`remove\`, \`replace\`, \`move\`, \`copy\`, \`test\`.

**Pitfalls**:
- PUT with partial data → fields unexpectedly removed/reset.
- PATCH that replaces nested objects → use \`$set\` with dot-notation for deep updates.
- Validation on PATCH — Mongoose by default doesn't run validators on \`findByIdAndUpdate\`; pass \`runValidators: true\`.`,
    hinglish: `### Difference

Dono update karte resource ko, lekin **kitna** update:

| | **PUT** | **PATCH** |
|---|---|---|
| Updates | Pura resource replace | Specific fields change |
| Payload | **Whole** representation | **Partial** (just changes) |
| Missing fields | Removed/reset | **Unchanged** |
| Idempotent | Yes | Usually yes |

### Example

**PUT — pura object**:
\\\`\\\`\\\`http
PUT /users/42
{ "name": "Anurudh", "email": "anu@...", "age": 29, "city": "Bangalore" }
\\\`\\\`\\\`
Agar \`age\` chhod diya → age removed/reset. Pura replacement hai.

**PATCH — sirf changes**:
\\\`\\\`\\\`http
PATCH /users/42
{ "age": 29 }
\\\`\\\`\\\`
Sirf \`age\` update. \`name\`, \`email\`, \`city\` as-is.

### Analogy

- **PUT** = resume completely rewrite karke bhejna
- **PATCH** = "yeh paragraph change karo, baaki rakho" diff bhejna

### Express examples

\\\`\\\`\\\`ts
// PUT — replace (findOneAndReplace)
router.put('/users/:id', async (req, res) => {
  const user = await User.findOneAndReplace(
    { _id: req.params.id },
    req.body,
    { new: true, runValidators: true }
  );
  res.json(user);
});

// PATCH — partial update ($set)
router.patch('/users/:id', async (req, res) => {
  const user = await User.findByIdAndUpdate(
    req.params.id,
    { $set: req.body },
    { new: true, runValidators: true }
  );
  res.json(user);
});
\\\`\\\`\\\`

### Idempotent?

**Idempotent** = same request baar baar karo, effect same.

- **PUT**: haan, \`PUT /users/42 {...}\` 10 baar same state.
- **PATCH**: usually haan. Lekin PATCH me \`$inc\` operation ho to no (every call increases by 1).

### Kab kaunsa?

| Scenario | Use |
|---|---|
| Edit form, puri profile submit | **PUT** |
| Single checkbox toggle (\`isActive\`) | **PATCH** |
| 2-3 fields change | **PATCH** |
| File upload replace | **PUT** |
| Reorder items | **PATCH** (ya dedicated endpoint) |

Practically REST APIs me PATCH jyada common hai.

### JSON Patch (RFC 6902) — formal format

\\\`\\\`\\\`http
PATCH /users/42
Content-Type: application/json-patch+json

[
  { "op": "replace", "path": "/age", "value": 29 },
  { "op": "add", "path": "/skills/-", "value": "MongoDB" }
]
\\\`\\\`\\\`

Operations: \`add\`, \`remove\`, \`replace\`, \`move\`, \`copy\`, \`test\`.

### Mistakes

- ❌ PUT me partial data bhejna — missing fields removed
- ❌ Mongoose \`findByIdAndUpdate\` me \`runValidators: true\` miss — validation skip
- ❌ PATCH me whole object bhejna by habit — PUT use karo
- ❌ Nested object PATCH galat — \`$set: { 'profile.bio': 'new' }\` (dot notation) use karo
- ❌ Idempotent assumption pe rely — \`$inc\` jaisi operation me break`,
    example: `// ========== 1. REST routes ==========
// backend/routes/users.js
import { Router } from 'express';
import { User } from '../models/User.js';
import { authenticate } from '../middleware/auth.js';

const router = Router();

// GET /users/:id
router.get('/:id', async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) return res.status(404).json({ error: 'Not found' });
  res.json(user);
});

// PUT /users/:id — full replacement
// Client must send ALL fields
router.put('/:id', authenticate, async (req, res) => {
  const { name, email, age, city, skills } = req.body;

  // Validate required fields explicitly (because PUT replaces everything)
  if (!name || !email) {
    return res.status(400).json({ error: 'name and email required' });
  }

  const user = await User.findOneAndReplace(
    { _id: req.params.id },
    { name, email, age, city, skills },
    { new: true, runValidators: true }
  );

  if (!user) return res.status(404).json({ error: 'Not found' });
  res.json(user);
});

// PATCH /users/:id — partial update
// Client sends only fields to change
router.patch('/:id', authenticate, async (req, res) => {
  // Reject empty body
  if (Object.keys(req.body).length === 0) {
    return res.status(400).json({ error: 'No fields to update' });
  }

  // Whitelist allowed fields
  const allowed = ['name', 'email', 'age', 'city', 'skills'];
  const updates = {};
  for (const key of Object.keys(req.body)) {
    if (allowed.includes(key)) updates[key] = req.body[key];
  }

  const user = await User.findByIdAndUpdate(
    req.params.id,
    { $set: updates },
    { new: true, runValidators: true }
  );

  if (!user) return res.status(404).json({ error: 'Not found' });
  res.json(user);
});

export default router;

// ========== 2. Nested updates with PATCH ==========
// User has nested profile: { profile: { bio: '', avatar: '' } }

// ❌ WRONG — replaces entire profile, losing avatar
await User.findByIdAndUpdate(id, {
  $set: { profile: { bio: 'new bio' } }
});   // avatar now missing!

// ✓ RIGHT — dot notation updates only bio
await User.findByIdAndUpdate(id, {
  $set: { 'profile.bio': 'new bio' }
});   // avatar unchanged

// ========== 3. Array operations with PATCH ==========
// Add a skill
await User.findByIdAndUpdate(id, {
  $addToSet: { skills: 'MongoDB' }   // only if not already present
});

// Remove a skill
await User.findByIdAndUpdate(id, {
  $pull: { skills: 'React' }
});

// Push to log (idempotent? NO — adds every time)
await User.findByIdAndUpdate(id, {
  $push: { loginHistory: new Date() }
});

// ========== 4. Increment (PATCH, non-idempotent) ==========
// Each call changes state
await Post.findByIdAndUpdate(id, { $inc: { viewCount: 1 } });
// Calling it 5 times → +5 views. NOT idempotent.

// To make it idempotent, use a nonce/request ID + dedup table:
// Record "requestId X already incremented post Y" → skip repeats

// ========== 5. JSON Patch (RFC 6902) ==========
// npm install fast-json-patch
import jsonpatch from 'fast-json-patch';

router.patch('/:id/jsonpatch', authenticate, async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) return res.status(404).json({ error: 'Not found' });

  try {
    // operations: [{ op: 'replace', path: '/age', value: 29 }, ...]
    const patched = jsonpatch.applyPatch(user.toObject(), req.body).newDocument;

    await User.replaceOne({ _id: req.params.id }, patched);
    res.json(patched);
  } catch (err) {
    res.status(400).json({ error: 'Invalid JSON patch', details: err.message });
  }
});

// Client usage
// const patch = [
//   { op: 'replace', path: '/age', value: 29 },
//   { op: 'add', path: '/skills/-', value: 'MongoDB' },
//   { op: 'remove', path: '/oldField' },
// ];
// await fetch('/users/42/jsonpatch', {
//   method: 'PATCH',
//   headers: { 'Content-Type': 'application/json-patch+json' },
//   body: JSON.stringify(patch),
// });

// ========== 6. Client calls ==========
// PUT — must send full object
async function replaceUser(id, userData) {
  const res = await fetch(\`/api/users/\${id}\`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(userData),   // all fields
  });
  return res.json();
}

// PATCH — send only changes
async function updateUser(id, changes) {
  const res = await fetch(\`/api/users/\${id}\`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(changes),   // only changed fields
  });
  return res.json();
}

// Toggle a setting
await updateUser(42, { isActive: true });

// Update profile piece
await updateUser(42, { 'profile.bio': 'new bio' });

// ========== 7. Open API spec ==========
// paths:
//   /users/{id}:
//     put:
//       summary: Replace user (full)
//       requestBody:
//         required: true
//         content:
//           application/json:
//             schema:
//               $ref: '#/components/schemas/User'
//     patch:
//       summary: Update user (partial)
//       requestBody:
//         required: true
//         content:
//           application/json:
//             schema:
//               $ref: '#/components/schemas/UserPartial'
//             # UserPartial — all fields optional

// ========== 8. Common patterns ==========

// Toggle
await fetch(\`/posts/\${id}\`, {
  method: 'PATCH',
  body: JSON.stringify({ published: !post.published }),
});

// Bulk patch
await fetch(\`/posts/bulk\`, {
  method: 'PATCH',
  body: JSON.stringify({
    ids: [id1, id2, id3],
    updates: { published: true },
  }),
});

// Reorder (array of IDs in new order)
await fetch(\`/users/\${userId}/tasks/reorder\`, {
  method: 'PATCH',
  body: JSON.stringify({ orderedIds: [id3, id1, id2] }),
});
`,
  },
  {
    question: "How do you secure REST APIs in a MERN stack application?",
    difficulty: 'Medium',
    answer: `A production API has many attack surfaces — auth, data validation, rate limits, headers, encryption, CORS, etc. Here's the defense-in-depth checklist.

**1. HTTPS everywhere** — TLS (SSL) in production. Never serve APIs over HTTP. Use Let's Encrypt, Cloudflare, or your platform's SSL.

**2. Authentication** — JWT (HttpOnly cookie) or session-based. Covered earlier.

**3. Authorization** — role/permission checks on every protected route. Row-level ownership. Covered earlier.

**4. Input validation** — never trust client input:
\`\`\`ts
import { z } from 'zod';

const CreatePostSchema = z.object({
  title: z.string().min(1).max(200),
  content: z.string().max(10000),
  tags: z.array(z.string()).max(10),
});

router.post('/posts', (req, res) => {
  const parsed = CreatePostSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: parsed.error.flatten() });
  }
  // use parsed.data (safe, typed)
});
\`\`\`

**5. Rate limiting** — slow/block brute force, DoS, abuse:
\`\`\`ts
import rateLimit from 'express-rate-limit';

const loginLimit = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,   // 5 attempts per 15 min per IP
});
app.post('/login', loginLimit, handler);

const apiLimit = rateLimit({ windowMs: 60 * 1000, max: 100 });
app.use('/api/', apiLimit);
\`\`\`

**6. Helmet** — sets secure HTTP headers:
\`\`\`ts
import helmet from 'helmet';
app.use(helmet());
// Sets: CSP, X-Frame-Options, X-Content-Type-Options, Strict-Transport-Security, etc.
\`\`\`

**7. CORS** — restrict origins:
\`\`\`ts
import cors from 'cors';
app.use(cors({
  origin: ['https://myapp.com', 'https://staging.myapp.com'],   // never '*' in prod
  credentials: true,
}));
\`\`\`

**8. Prevent NoSQL injection** — Mongoose does basic sanitization but:
\`\`\`ts
// ❌ Direct interpolation
db.users.findOne({ email: req.body.email });   // if req.body.email = { $ne: null }, bypasses auth

// ✓ Mongoose casts — safe, but also use a lib
import mongoSanitize from 'express-mongo-sanitize';
app.use(mongoSanitize());   // strips $ and . from inputs
\`\`\`

**9. XSS protection**:
- Backend: don't echo user input into HTML without escaping.
- Frontend: React escapes by default (good). Avoid \`dangerouslySetInnerHTML\` unless you sanitize with DOMPurify.
- CSP headers (via Helmet) block inline scripts.

**10. CSRF protection** — SameSite cookies + CSRF tokens for state-changing requests from browsers:
\`\`\`ts
import csurf from 'csurf';
app.use(csurf({ cookie: { httpOnly: true } }));
// Send token to client via /csrf-token endpoint, client echoes in a header
\`\`\`

**11. Secure cookies**:
\`\`\`ts
res.cookie('token', jwt, {
  httpOnly: true,       // JS cannot read
  secure: true,          // HTTPS only
  sameSite: 'lax',       // CSRF protection
  maxAge: 7 * 24 * 60 * 60 * 1000,
});
\`\`\`

**12. Password hashing** — bcrypt, cost ≥ 10. Never store plaintext or weak hashes (MD5/SHA-1).

**13. Secrets management** — env vars, Vault, AWS Secrets Manager. Never commit \`.env\` or hardcode.

**14. Logging + monitoring** — log auth failures, rate limit hits, anomalies. Alert on spikes.

**15. Dependency updates** — \`npm audit\`, Snyk, Dependabot. Vulnerable deps are a huge attack vector.

**16. Minimize error info leakage**:
\`\`\`ts
// ❌ Expose stack
res.status(500).json({ error: err.stack });

// ✓ Generic in prod
res.status(500).json({ error: 'Server error' });
// Log the real error server-side
\`\`\`

**17. SQL/NoSQL query best practices**:
- Parameterized queries only.
- Never string-concatenate user input into queries.

**18. File upload safety** — validate type/size, store outside web root, scan for malware, use signed URLs.

**19. Rate limit per user, not just IP** — one IP can have many users; one user can attack from many IPs.

**20. Defense in depth** — don't rely on a single layer. WAF + app auth + DB permissions.

**Security testing**:
- **OWASP Top 10** — study it.
- **Burp Suite, ZAP** — automated scanning.
- **Snyk, SonarQube** — static analysis.
- **Pen test** before major launches.`,
    hinglish: `### 20-point security checklist

**1. HTTPS everywhere** — TLS in prod, never HTTP

**2. Authentication** — JWT (HttpOnly cookie) ya session

**3. Authorization** — role + ownership check every route

**4. Input validation** — Zod, never raw body trust
\\\`\\\`\\\`ts
const Schema = z.object({ title: z.string().min(1).max(200) });
const parsed = Schema.safeParse(req.body);
if (!parsed.success) return res.status(400).json({ error: parsed.error });
\\\`\\\`\\\`

**5. Rate limiting** — brute force, DoS block
\\\`\\\`\\\`ts
import rateLimit from 'express-rate-limit';
const loginLimit = rateLimit({ windowMs: 15*60*1000, max: 5 });
app.post('/login', loginLimit, handler);
\\\`\\\`\\\`

**6. Helmet** — secure HTTP headers
\\\`\\\`\\\`ts
import helmet from 'helmet';
app.use(helmet());
\\\`\\\`\\\`

**7. CORS** — origins restrict
\\\`\\\`\\\`ts
app.use(cors({
  origin: ['https://myapp.com'],   // never '*' in prod
  credentials: true,
}));
\\\`\\\`\\\`

**8. NoSQL injection prevent**
\\\`\\\`\\\`ts
import mongoSanitize from 'express-mongo-sanitize';
app.use(mongoSanitize());

// ❌ Direct interpolation
db.users.findOne({ email: req.body.email });
// if email = { $ne: null }, bypass auth!
\\\`\\\`\\\`

**9. XSS** — React escapes default, \`dangerouslySetInnerHTML\` + DOMPurify. CSP via Helmet.

**10. CSRF** — SameSite cookies + CSRF tokens
\\\`\\\`\\\`ts
import csurf from 'csurf';
app.use(csurf({ cookie: { httpOnly: true } }));
\\\`\\\`\\\`

**11. Secure cookies**
\\\`\\\`\\\`ts
res.cookie('token', jwt, {
  httpOnly: true,
  secure: true,
  sameSite: 'lax',
});
\\\`\\\`\\\`

**12. bcrypt** password hash, cost ≥ 10 (never MD5/SHA-1)

**13. Secrets** — env vars/Vault, never commit \`.env\`

**14. Logging + monitoring** — auth failures, rate limits, anomalies alert

**15. Dependency updates** — \`npm audit\`, Dependabot

**16. Error info leak nahi**
\\\`\\\`\\\`ts
// ❌ Prod me stack expose
res.status(500).json({ error: err.stack });

// ✓ Generic
res.status(500).json({ error: 'Server error' });
console.error(err);
\\\`\\\`\\\`

**17. Parameterized queries** — never string-concat user input

**18. File upload** — type/size validate, outside web root, signed URLs

**19. Rate limit per user also**, not just IP

**20. Defense in depth** — WAF + app auth + DB permissions

### OWASP Top 10 (study karo)

1. Broken Access Control
2. Cryptographic Failures
3. Injection
4. Insecure Design
5. Security Misconfiguration
6. Vulnerable/Outdated Components
7. ID & Auth Failures
8. Software/Data Integrity Failures
9. Logging/Monitoring Failures
10. SSRF

### Testing tools

- **Burp Suite, OWASP ZAP** — scan
- **Snyk, SonarQube** — static analysis
- **npm audit** — regular
- **Pen test** — major launches se pehle

### Mistakes

- ❌ CORS \`origin: '*'\` + credentials (browser blocks)
- ❌ \`.env\` git me commit
- ❌ Rate limit sirf IP pe
- ❌ Error me stack trace prod expose
- ❌ bcrypt cost 4 — too fast, brute forceable
- ❌ Dependency update kabhi nahi
- ❌ Logs me password/token print`,
    example: `// ========== 1. Full security middleware setup ==========
// backend/app.js
import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import rateLimit from 'express-rate-limit';
import mongoSanitize from 'express-mongo-sanitize';
import compression from 'compression';
import morgan from 'morgan';

const app = express();

// 1. Secure headers
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      imgSrc: ["'self'", 'data:', 'https:'],
      scriptSrc: ["'self'"],
      styleSrc: ["'self'", "'unsafe-inline'"],
    },
  },
  hsts: { maxAge: 31536000, includeSubDomains: true, preload: true },
}));

// 2. CORS — strict origin
app.use(cors({
  origin: (origin, cb) => {
    const allowed = [
      'https://myapp.com',
      'https://staging.myapp.com',
      ...(process.env.NODE_ENV === 'development' ? ['http://localhost:5173'] : []),
    ];
    if (!origin || allowed.includes(origin)) cb(null, true);
    else cb(new Error('Not allowed by CORS'));
  },
  credentials: true,
  maxAge: 86400,
}));

// 3. Request parsing with limits
app.use(express.json({ limit: '10kb' }));
app.use(express.urlencoded({ extended: true, limit: '10kb' }));
app.use(cookieParser());

// 4. NoSQL injection prevention
app.use(mongoSanitize({
  onSanitize: ({ req, key }) => {
    console.warn('[mongo-sanitize]', { ip: req.ip, key });
  },
}));

// 5. General API rate limit
app.use('/api/', rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 500,
  message: { error: 'Too many requests, slow down' },
  standardHeaders: true,
  legacyHeaders: false,
}));

// 6. Login-specific stricter limit
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  message: { error: 'Too many login attempts' },
  skipSuccessfulRequests: true,   // only count failures
});

app.post('/api/auth/login', loginLimiter, loginHandler);

// 7. Request logging (don't log sensitive data)
morgan.token('user', (req) => req.user?.sub ?? 'anon');
app.use(morgan(':method :url :status :response-time ms - user: :user'));

// 8. Compression
app.use(compression());

// ========== 2. Input validation with Zod ==========
import { z } from 'zod';

const CreatePostSchema = z.object({
  title: z.string().min(1, 'Title required').max(200),
  content: z.string().max(10000),
  tags: z.array(z.string().min(1).max(30)).max(10),
  published: z.boolean().optional(),
});

function validate(schema) {
  return (req, res, next) => {
    const parsed = schema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({
        error: 'Validation failed',
        details: parsed.error.flatten().fieldErrors,
      });
    }
    req.body = parsed.data;
    next();
  };
}

app.post('/api/posts', authenticate, validate(CreatePostSchema), createPost);

// ========== 3. Error handler — no leakage ==========
app.use((err, req, res, next) => {
  console.error('[error]', {
    url: req.url,
    method: req.method,
    error: err.message,
    stack: err.stack,
    user: req.user?.sub,
  });

  const status = err.status ?? 500;
  const message = process.env.NODE_ENV === 'production' && status === 500
    ? 'Server error'
    : err.message;

  res.status(status).json({ error: message });
});

// ========== 4. CSRF protection ==========
import csurf from 'csurf';

// Only for routes that change state and are reachable from browsers
const csrfProtection = csurf({
  cookie: {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
  },
});

app.get('/api/csrf-token', csrfProtection, (req, res) => {
  res.json({ token: req.csrfToken() });
});

app.post('/api/posts', csrfProtection, authenticate, handler);

// Client sends token
// fetch('/api/posts', {
//   method: 'POST',
//   headers: { 'csrf-token': csrfToken, 'Content-Type': 'application/json' },
//   credentials: 'include',
//   body: JSON.stringify(data),
// });

// ========== 5. Password hashing ==========
import bcrypt from 'bcryptjs';

// Hashing
const hash = await bcrypt.hash(password, 12);   // cost 12 for prod

// Verification
const ok = await bcrypt.compare(plain, hash);

// ========== 6. Secrets validation ==========
// env.js
import { z } from 'zod';

const EnvSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']),
  PORT: z.coerce.number().default(4000),
  MONGO_URL: z.string().url(),
  JWT_SECRET: z.string().min(32, 'JWT secret must be at least 32 chars'),
  CLIENT_URL: z.string().url(),
});

export const env = EnvSchema.parse(process.env);
// Throws if any required var is missing/invalid

// ========== 7. File upload safety ==========
import multer from 'multer';

const upload = multer({
  dest: '/tmp/uploads/',          // temp dir, not web root
  limits: {
    fileSize: 5 * 1024 * 1024,     // 5 MB
    files: 1,
  },
  fileFilter: (req, file, cb) => {
    const allowed = ['image/png', 'image/jpeg', 'image/webp'];
    cb(null, allowed.includes(file.mimetype));
  },
});

app.post('/api/upload', authenticate, upload.single('image'), async (req, res) => {
  // Verify magic bytes, not just mimetype (easy to spoof)
  // Then upload to S3 with signed URL / permanent store
  res.json({ url: '...' });
});

// ========== 8. Logging anomaly alerts ==========
// Log + alert on auth failures
app.post('/api/auth/login', loginLimiter, async (req, res) => {
  try {
    // ... login logic
  } catch (err) {
    console.warn('[auth-fail]', { ip: req.ip, email: req.body.email, ua: req.headers['user-agent'] });
    // Send to Sentry / Datadog
    throw err;
  }
});

// ========== 9. Dependency audit (scripted) ==========
// package.json scripts
// "scripts": {
//   "audit": "npm audit --production",
//   "audit:fix": "npm audit fix"
// }
//
// CI step
// - run: npm audit --audit-level=high

// ========== 10. Security headers test ==========
// $ curl -I https://api.myapp.com/api/health
// Should include:
// strict-transport-security: max-age=31536000; includeSubDomains; preload
// x-content-type-options: nosniff
// x-frame-options: DENY
// content-security-policy: default-src 'self'; ...
`,
  },
  {
    question: "What is Database Normalization and Denormalization?",
    difficulty: 'Medium',
    answer: `**Normalization** is organizing data to **reduce redundancy and improve consistency** by splitting large tables into smaller, related ones. **Denormalization** is the opposite — intentionally adding redundancy to **speed up reads**.

**Normalization — the SQL way**:

**Why normalize?**
- No duplicate data → no inconsistency.
- Single source of truth → easier updates.
- Smaller tables → less storage.
- Enforced relationships via foreign keys.

**Normal Forms (progressive levels)**:

**1NF (First Normal Form)**:
- Atomic values (no lists/arrays in a column).
- Each row unique (primary key).
- Example — bad:
\`\`\`
users: id | name | phones
       1  | Anu  | "9876, 1234"   ← violates 1NF
\`\`\`
Fix — split into a \`user_phones\` table.

**2NF**:
- 1NF + no partial dependency on composite primary key.
- All non-key columns depend on the full PK.

**3NF**:
- 2NF + no transitive dependency.
- Non-key columns don't depend on other non-key columns.
- Example: \`orders(id, customerId, customerAddress)\` — \`customerAddress\` depends on \`customerId\`, not on order. Move to \`customers\` table.

**BCNF, 4NF, 5NF** — stricter, less common in day-to-day work.

**Trade-offs — joins cost CPU**:
- Normalized schema: 5 tables → 4 joins → report query slow.
- Denormalized: 1 wide table → no joins → fast but risky.

**Denormalization — the pragmatic way**:

**Why denormalize?**
- Reads dominate writes (news, blogs, analytics).
- Joins are too slow at scale.
- Report queries need materialized data.

**Techniques**:
1. **Duplicate frequently-read fields**:
\`\`\`
orders: id | user_id | user_name | user_email | ...
\`\`\`
Avoids joining \`users\` for every order list.

2. **Materialized views** / precomputed aggregates:
\`\`\`sql
CREATE MATERIALIZED VIEW monthly_revenue AS
SELECT DATE_TRUNC('month', created_at) as month, SUM(amount) as total
FROM orders GROUP BY 1;
REFRESH MATERIALIZED VIEW monthly_revenue;   -- nightly
\`\`\`

3. **Embedded documents** (MongoDB):
\`\`\`js
{
  _id: ObjectId(...),
  title: "Post title",
  author: { name: "Anu", email: "anu@..." },   // embedded for fast read
  comments: [
    { user: "Alice", text: "..." },
    { user: "Bob", text: "..." },
  ],
}
\`\`\`

**Normalization vs Denormalization — summary**:
| | Normalized | Denormalized |
|---|---|---|
| **Redundancy** | Minimal | Yes, duplicated data |
| **Consistency** | Easy — one place | Hard — update everywhere |
| **Writes** | Fast | Slow (multiple places) |
| **Reads** | Slow (joins) | Fast (no joins) |
| **Storage** | Compact | More space |
| **Use case** | Transactional (OLTP) | Reporting, caches, read-heavy |

**MongoDB specifically**:
- Historically favored **embedded (denormalized)** documents — read a user and their 10 posts in one query.
- But for frequently-updated nested data, references (\`populate\`) are cleaner.
- Rule: **"data that's accessed together, stored together"**.

**Hybrid strategies**:
- Normalize the write path (source of truth).
- Denormalize the read path (caches, materialized views, search indexes).
- Sync them with background jobs / change streams.

**Common mistake**: starting fully denormalized "for speed" when writes are frequent → update anomalies → bugs where data drifts out of sync.

**Pragmatic rule**: normalize first, denormalize as measured bottlenecks appear.`,
    hinglish: `### Short definitions

- **Normalization** = data organize karna **duplicates hatane** ke liye → consistency ↑, joins ↑
- **Denormalization** = redundancy **jaanbujhke add karna** → reads fast, joins avoid

### Normalization — SQL ka classic

**Kyun?**
- Duplicate data nahi → consistency
- Single source of truth
- Small tables → less storage
- Foreign keys enforce relationships

### Normal Forms (progressive)

**1NF** — atomic values (no arrays/lists in column)
\\\`\\\`\\\`
❌ users: id | name | phones
         1   | Anu  | "9876, 1234"    ← array in column

✓ users: id | name
         1   | Anu
  phones: user_id | phone
          1       | 9876
          1       | 1234
\\\`\\\`\\\`

**2NF** — 1NF + no partial dependency on composite PK

**3NF** — 2NF + no transitive dependency
\\\`\\\`\\\`
❌ orders: id | customer_id | customer_address
                ← customer_address customer pe depends, not order

✓ orders: id | customer_id
  customers: id | address
\\\`\\\`\\\`

**BCNF, 4NF, 5NF** — stricter, rarely in day-to-day

### Denormalization — read speed ke liye

**Techniques**:

**1. Duplicate frequently-read fields**:
\\\`\\\`\\\`
orders: id | user_id | user_name | user_email | ...
\\\`\\\`\\\`
Har order list me \`users\` join nahi lagana.

**2. Materialized views**:
\\\`\\\`\\\`sql
CREATE MATERIALIZED VIEW monthly_revenue AS
SELECT DATE_TRUNC('month', created_at) as month, SUM(amount) as total
FROM orders
GROUP BY 1;

-- Nightly refresh
REFRESH MATERIALIZED VIEW monthly_revenue;
\\\`\\\`\\\`

**3. Embedded docs (MongoDB)**:
\\\`\\\`\\\`js
{
  _id: ObjectId(...),
  title: "Post title",
  author: { name: "Anu", email: "anu@..." },  // embedded
  comments: [
    { user: "Alice", text: "..." },
    { user: "Bob", text: "..." },
  ],
}
\\\`\\\`\\\`

Ek query me sab mil jaata.

### Trade-offs summary

| | Normalized | Denormalized |
|---|---|---|
| **Redundancy** | Minimal | Duplicated |
| **Consistency** | Easy | Hard — har jagah update |
| **Writes** | Fast | Slow |
| **Reads** | Slow (joins) | Fast (no joins) |
| **Storage** | Compact | More |
| **Use** | Transactional (OLTP) | Reporting, caches |

### MongoDB me

- Historically **embed (denormalized)** prefer — "data together stored together"
- Lekin frequently-updated nested data → references (\`populate\`) cleaner
- **Rule**: "Jo saath access hoti, saath store karo"

### Hybrid strategy (best of both)

- **Write path normalized** — single source of truth
- **Read path denormalized** — caches, materialized views, search indexes
- **Sync** — background jobs, change streams, event-driven

### Common mistakes

- ❌ Fully denormalized "speed ke liye" shuru se — writes inconsistent
- ❌ Pure normalized bina index — reports super slow
- ❌ Embed everything — 16 MB MongoDB doc limit hit
- ❌ Denormalize karke sync forget — data drift

### Pragmatic rule

**Normalize first**, denormalize as measured bottlenecks appear. Premature denormalization = tech debt.`,
    example: `// ========== 1. Normalization — SQL ==========
-- ❌ Un-normalized
CREATE TABLE orders (
  id SERIAL PRIMARY KEY,
  customer_name TEXT,
  customer_email TEXT,
  customer_address TEXT,
  items JSON,                  -- array in column (violates 1NF)
  order_date DATE
);

-- ✓ Normalized (3NF)
CREATE TABLE customers (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  address TEXT
);

CREATE TABLE orders (
  id SERIAL PRIMARY KEY,
  customer_id INT REFERENCES customers(id),
  order_date DATE
);

CREATE TABLE order_items (
  id SERIAL PRIMARY KEY,
  order_id INT REFERENCES orders(id),
  product_id INT REFERENCES products(id),
  quantity INT,
  unit_price NUMERIC
);

CREATE TABLE products (
  id SERIAL PRIMARY KEY,
  name TEXT,
  price NUMERIC,
  stock INT
);

-- Query — multi-join (normalized cost)
SELECT o.id, c.name, p.name, oi.quantity, oi.unit_price
FROM orders o
JOIN customers c ON c.id = o.customer_id
JOIN order_items oi ON oi.order_id = o.id
JOIN products p ON p.id = oi.product_id
WHERE o.order_date >= '2026-01-01';

// ========== 2. Denormalization — SQL ==========
-- For a dashboard that needs fast aggregates
CREATE MATERIALIZED VIEW order_summary AS
SELECT
  o.id,
  o.order_date,
  c.name AS customer_name,
  c.email AS customer_email,
  SUM(oi.quantity * oi.unit_price) AS total_amount,
  COUNT(oi.id) AS item_count
FROM orders o
JOIN customers c ON c.id = o.customer_id
JOIN order_items oi ON oi.order_id = o.id
GROUP BY o.id, o.order_date, c.name, c.email;

CREATE INDEX idx_order_summary_date ON order_summary(order_date DESC);

-- Nightly refresh
REFRESH MATERIALIZED VIEW CONCURRENTLY order_summary;

-- Query — simple, no join (denormalized)
SELECT * FROM order_summary WHERE order_date >= '2026-01-01';

// ========== 3. Normalization — MongoDB (references) ==========
// Mongoose — separate collections with refs
const UserSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
});

const PostSchema = new mongoose.Schema({
  title: String,
  content: String,
  authorId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
});

const CommentSchema = new mongoose.Schema({
  postId: { type: mongoose.Schema.Types.ObjectId, ref: 'Post' },
  authorId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  text: String,
});

// Query — separate collections, needs populate
const posts = await Post.find()
  .populate('authorId', 'name')
  .lean();

const comments = await Comment.find({ postId: id })
  .populate('authorId', 'name')
  .lean();

// ========== 4. Denormalization — MongoDB (embedded) ==========
const PostSchema = new mongoose.Schema({
  title: String,
  content: String,
  author: {                     // embedded — denormalized
    userId: mongoose.Schema.Types.ObjectId,
    name: String,
    avatar: String,
  },
  comments: [                   // embedded array
    {
      user: {
        userId: mongoose.Schema.Types.ObjectId,
        name: String,
      },
      text: String,
      createdAt: Date,
    },
  ],
  createdAt: Date,
});

// Query — single collection, everything needed in one read
const post = await Post.findById(id);
// post.author.name, post.comments[0].text — directly accessible

// ========== 5. Hybrid — write normalized, read denormalized ==========
// MongoDB — User collection is source of truth
const User = mongoose.model('User', UserSchema);

// Post collection embeds author snapshot for fast reads
const Post = mongoose.model('Post', new mongoose.Schema({
  title: String,
  content: String,
  authorId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  authorSnapshot: {           // denormalized for reads
    name: String,
    avatar: String,
  },
}));

// When creating a post, snapshot author data
async function createPost(authorId, data) {
  const user = await User.findById(authorId);
  return Post.create({
    ...data,
    authorId,
    authorSnapshot: {
      name: user.name,
      avatar: user.avatar,
    },
  });
}

// When user updates name, sync via change stream or job
User.watch([{ $match: { operationType: 'update' } }]).on('change', async (change) => {
  const userId = change.documentKey._id;
  const user = await User.findById(userId);
  await Post.updateMany(
    { authorId: userId },
    { $set: { 'authorSnapshot.name': user.name, 'authorSnapshot.avatar': user.avatar } }
  );
});

// ========== 6. Precomputed counters ==========
// "Post likes count" — avoid COUNT(*) on every read
const PostSchema = new mongoose.Schema({
  title: String,
  likeCount: { type: Number, default: 0 },   // denormalized counter
});

// On like/unlike, update counter atomically
async function toggleLike(postId, userId) {
  const existing = await Like.findOne({ postId, userId });
  if (existing) {
    await Like.deleteOne({ _id: existing._id });
    await Post.findByIdAndUpdate(postId, { $inc: { likeCount: -1 } });
  } else {
    await Like.create({ postId, userId });
    await Post.findByIdAndUpdate(postId, { $inc: { likeCount: 1 } });
  }
}

// ========== 7. Decision cheat sheet ==========
// When to NORMALIZE:
// - Data changes frequently
// - Need strict consistency
// - Writes are frequent
// - Schema evolution expected
// - Compliance / audit needs single source of truth

// When to DENORMALIZE:
// - Reads vastly outnumber writes (100:1 or more)
// - Join cost is proven bottleneck (measured, not guessed)
// - Data accessed together naturally (comments on post)
// - Materialized views for heavy aggregations
// - Search indexes (Elasticsearch) — pure denormalized by design

// ========== 8. Common pitfalls ==========

// ❌ Embed million comments in post doc — hits 16 MB limit
// ✓ Separate collection for comments

// ❌ Embed user in every single order — update all when user changes name
// ✓ Snapshot only immutable fields (name at time of order), reference for current

// ❌ Fully normalized reports — SELECT COUNT(*) FROM orders JOIN ... → seconds
// ✓ Materialized view / pre-aggregated → milliseconds

// ❌ Denormalize everything "to be fast" from day 1 → ↑bugs from drift
// ✓ Normalize, measure, selectively denormalize bottlenecks
`,
  },
  {
    question: "What are ACID properties, and why are they important?",
    difficulty: 'Medium',
    answer: `**ACID** is an acronym describing four properties that **guarantee reliable database transactions**. If a DB is ACID-compliant, you can trust it with money, inventory, or anything where data integrity matters.

**A — Atomicity**: "All or nothing."
A transaction either fully completes or has **no effect**. If any step fails, everything rolls back.

Example: transfer ₹1000 from A to B — debit A, credit B. If the credit fails after the debit, atomicity rolls back the debit. Money doesn't disappear.

**C — Consistency**: "Rules are always satisfied."
A transaction brings the database from one valid state to another. All constraints (foreign keys, unique, NOT NULL, business rules) hold before and after.

Example: a transaction can't leave an order with a non-existent \`customer_id\` if there's a foreign key.

**I — Isolation**: "Concurrent transactions don't interfere."
Transactions running simultaneously behave as if they run sequentially. One transaction doesn't see another's partial changes.

Example: if A reads the stock, and B updates it mid-way, A still sees a consistent view (not a half-updated state).

**D — Durability**: "Once committed, stays committed."
After a transaction commits, its changes survive crashes, power loss, restarts. The DB has written the change to persistent storage.

**Why ACID matters**:
- **Correctness** — financial systems, orders, inventory, bookings — can't afford inconsistency.
- **Debuggability** — predictable behavior.
- **Developer sanity** — you don't have to code defensively against half-states.

**Example — bank transfer with Mongoose transaction**:
\`\`\`ts
const session = await mongoose.startSession();
session.startTransaction();

try {
  await Account.updateOne({ _id: fromId }, { $inc: { balance: -amount } }, { session });
  if (balance < amount) throw new Error('Insufficient funds');
  await Account.updateOne({ _id: toId }, { $inc: { balance: amount } }, { session });
  await Transaction.create([{ fromId, toId, amount }], { session });

  await session.commitTransaction();   // A, D guaranteed
} catch (err) {
  await session.abortTransaction();    // rollback
} finally {
  session.endSession();
}
\`\`\`

**Isolation levels** (SQL):
| Level | Reads other's uncommitted? | Phantom reads? |
|---|---|---|
| Read Uncommitted | Yes (dirty reads) | Yes |
| Read Committed | No | Yes |
| Repeatable Read | No | Yes (usually) |
| Serializable | No | No — strongest |

**ACID in MongoDB**:
- Single-document operations are ACID by default.
- Multi-document transactions since 4.0 (replica sets, 4.2+ sharded clusters).
- Slower than single-doc; use only when needed.

**ACID vs BASE** (for distributed/NoSQL):
- **BASE** = **B**asically **A**vailable, **S**oft state, **E**ventually consistent.
- Trade-off: availability over immediate consistency (Dynamo, Cassandra).
- MongoDB supports both patterns.

**When ACID matters most**:
- Money transfers, accounting, invoicing.
- Inventory updates (can't oversell).
- Reservations (seat booking, scheduling).
- Anything with "exactly once" semantics.

**When you can relax ACID**:
- Analytics, logs, caches.
- Social feeds (eventual consistency is OK).
- High-write telemetry.

**Common pitfalls**:
- Assuming default isolation prevents all races — "repeatable read" still allows phantom reads.
- Running read-heavy transactions (slow + locks).
- Mongo transactions in a single replica (requires replica set).
- Not retrying on transient failures — Mongo throws \`TransientTransactionError\` sometimes.`,
    hinglish: `### ACID — 4 properties for reliable DB transactions

**Money, inventory, orders** — jahan data integrity critical ho.

### A — Atomicity ("All or nothing")

Transaction fully complete ya **no effect**. Beech me fail → rollback.

**Example**: A se B ko ₹1000 transfer.
- Debit A (−1000) ✓
- Credit B (+1000) ❌ fail
- Atomicity rollback → A ka −1000 bhi undo. Money disappear nahi hoti.

### C — Consistency ("Rules satisfied")

Transaction DB ko ek valid state se dusre valid state me le jaati. Saare constraints (FK, unique, NOT NULL, business rules) hold.

**Example**: Order me \`customer_id\` non-existent nahi ho sakta, FK constraint enforce.

### I — Isolation ("Concurrent transactions don't interfere")

Simultaneous transactions ek-dusre ke partial changes nahi dekhti. As if sequential.

**Example**: A stock read karta, B beech me update, A ko consistent view milta (half-updated nahi).

### D — Durability ("Committed stays committed")

Commit ke baad changes crash, power loss, restart ko survive karte. Persistent storage me write.

### Kyun matter karta?

- **Correctness** — financial, orders, inventory
- **Debuggability** — predictable behavior
- **Dev sanity** — half-state handle nahi karna

### Mongoose transaction example

\\\`\\\`\\\`ts
const session = await mongoose.startSession();
session.startTransaction();

try {
  await Account.updateOne({ _id: fromId }, { $inc: { balance: -amount } }, { session });

  const fromAccount = await Account.findById(fromId).session(session);
  if (fromAccount.balance < 0) throw new Error('Insufficient funds');

  await Account.updateOne({ _id: toId }, { $inc: { balance: amount } }, { session });
  await Transaction.create([{ fromId, toId, amount }], { session });

  await session.commitTransaction();   // A + D guaranteed
} catch (err) {
  await session.abortTransaction();   // rollback
} finally {
  session.endSession();
}
\\\`\\\`\\\`

### Isolation levels (SQL)

| Level | Dirty reads | Phantom reads |
|---|---|---|
| Read Uncommitted | ✓ | ✓ |
| Read Committed | ❌ | ✓ |
| Repeatable Read | ❌ | ✓ usually |
| **Serializable** | ❌ | ❌ (strongest) |

**Default PostgreSQL**: Read Committed. **MongoDB**: snapshot isolation inside transactions.

### MongoDB me ACID

- **Single-document** operations ACID by default
- **Multi-document transactions** since 4.0 (replica sets required)
- **Slow** — use only when needed

### ACID vs BASE

**BASE** = **B**asically **A**vailable, **S**oft state, **E**ventually consistent

Trade-off: Availability > immediate consistency (DynamoDB, Cassandra style).

MongoDB dono support karta.

### Kab ACID chahiye

| Use case | ACID chahiye? |
|---|---|
| Money transfer | **YES** |
| Inventory (overselling) | **YES** |
| Seat booking | **YES** |
| Analytics / logs | NO |
| Social feed | NO (eventual OK) |
| Telemetry | NO |

### Mistakes

- ❌ Default isolation sab prevent nahi — "Repeatable Read" me phantom reads
- ❌ Transaction me heavy read query — slow + locks
- ❌ Single Mongo node (not replica set) — transactions error
- ❌ Transient errors retry nahi — Mongo \`TransientTransactionError\` common
- ❌ Transaction har jagah use — overhead high, slow`,
    example: `// ========== 1. Single-document ACID (default) ==========
// MongoDB — single doc updates are atomic always
await Account.findOneAndUpdate(
  { _id: accountId, balance: { $gte: 1000 } },   // conditional
  { $inc: { balance: -1000 } }
);
// Atomic — either balance drops by 1000 or nothing changes

// ========== 2. Multi-document transaction (Mongoose) ==========
import mongoose from 'mongoose';

async function transferFunds(fromId, toId, amount) {
  const session = await mongoose.startSession();

  try {
    await session.withTransaction(async () => {
      // All ops inside this block are in one transaction
      const from = await Account.findById(fromId).session(session);
      if (!from || from.balance < amount) {
        throw new Error('Insufficient funds');
      }

      await Account.updateOne(
        { _id: fromId },
        { $inc: { balance: -amount } },
        { session }
      );

      await Account.updateOne(
        { _id: toId },
        { $inc: { balance: amount } },
        { session }
      );

      await Transaction.create([{
        fromId,
        toId,
        amount,
        createdAt: new Date(),
      }], { session });
    });

    console.log('Transfer complete');
  } catch (err) {
    console.error('Transfer failed:', err.message);
    throw err;
  } finally {
    session.endSession();
  }
}

// withTransaction automatically handles:
// - Retries on transient errors
// - Commit on success, abort on error

// ========== 3. Explicit transaction control ==========
async function processOrder(orderData) {
  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    // 1. Create order
    const [order] = await Order.create([orderData], { session });

    // 2. Decrement stock for each item
    for (const item of orderData.items) {
      const result = await Product.updateOne(
        { _id: item.productId, stock: { $gte: item.quantity } },
        { $inc: { stock: -item.quantity } },
        { session }
      );
      if (result.modifiedCount === 0) {
        throw new Error(\`Insufficient stock for product \${item.productId}\`);
      }
    }

    // 3. Charge payment (idempotent external call)
    const charge = await stripe.paymentIntents.create({
      amount: orderData.total,
      currency: 'inr',
      idempotencyKey: \`order-\${order._id}\`,
    });

    // 4. Update order with payment
    await Order.updateOne(
      { _id: order._id },
      { $set: { paymentId: charge.id, status: 'paid' } },
      { session }
    );

    await session.commitTransaction();
    return order;
  } catch (err) {
    await session.abortTransaction();
    throw err;
  } finally {
    session.endSession();
  }
}

// ========== 4. Handle transient errors ==========
async function withRetry(fn, maxAttempts = 3) {
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      return await fn();
    } catch (err) {
      if (err.errorLabels?.includes('TransientTransactionError') && attempt < maxAttempts) {
        console.warn(\`Transient error, retry \${attempt}/\${maxAttempts}\`);
        await new Promise(r => setTimeout(r, 100 * attempt));
        continue;
      }
      throw err;
    }
  }
}

await withRetry(() => transferFunds(fromId, toId, 1000));

// ========== 5. SQL (PostgreSQL) ACID example ==========
// -- Set isolation level
// BEGIN TRANSACTION ISOLATION LEVEL SERIALIZABLE;
//
// UPDATE accounts SET balance = balance - 1000 WHERE id = 1 AND balance >= 1000;
// UPDATE accounts SET balance = balance + 1000 WHERE id = 2;
// INSERT INTO transactions (from_id, to_id, amount) VALUES (1, 2, 1000);
//
// COMMIT;

// In Node with pg
// import { Pool } from 'pg';
// const client = await pool.connect();
// try {
//   await client.query('BEGIN');
//   await client.query('UPDATE accounts SET balance = balance - $1 WHERE id = $2', [1000, 1]);
//   await client.query('UPDATE accounts SET balance = balance + $1 WHERE id = $2', [1000, 2]);
//   await client.query('COMMIT');
// } catch (err) {
//   await client.query('ROLLBACK');
//   throw err;
// } finally {
//   client.release();
// }

// ========== 6. Inventory — optimistic locking ==========
// Alternative to transactions for simple cases
const result = await Product.updateOne(
  { _id: productId, stock: { $gte: quantity } },   // conditional check
  { $inc: { stock: -quantity } }
);

if (result.modifiedCount === 0) {
  throw new Error('Out of stock or concurrent modification');
}
// Atomic at single-doc level — no transaction needed

// ========== 7. Isolation — demonstrating levels ==========
// PostgreSQL
// Session 1
// BEGIN TRANSACTION ISOLATION LEVEL READ COMMITTED;
// SELECT balance FROM accounts WHERE id = 1;    -- 5000
// -- (another session updates to 3000 and commits)
// SELECT balance FROM accounts WHERE id = 1;    -- 3000 (sees committed changes)
// COMMIT;

// With REPEATABLE READ:
// BEGIN TRANSACTION ISOLATION LEVEL REPEATABLE READ;
// SELECT balance FROM accounts WHERE id = 1;    -- 5000
// -- (another session updates to 3000 and commits)
// SELECT balance FROM accounts WHERE id = 1;    -- still 5000 (snapshot)
// COMMIT;

// ========== 8. Durability demo ==========
// After COMMIT, data on disk (journaled)
// Simulate crash:
// 1. Start transaction
// 2. Update data
// 3. COMMIT ← journal written
// 4. kill -9 the DB process
// 5. Restart DB
// 6. Data IS THERE — durability upheld

// ========== 9. BASE example (eventual consistency) ==========
// Shopping cart in Redis (fast, not ACID)
await redis.hset(\`cart:\${userId}\`, productId, quantity);
// Eventually sync to DB — if Redis crashes, cart lost (acceptable trade-off)

// ========== 10. ACID checklist for critical ops ==========
// Payment: ✓ transaction
// Order creation: ✓ transaction
// Stock update: ✓ atomic (single-doc or transaction)
// User registration: probably OK without transaction (idempotent)
// Analytics event: no (eventual OK)
// Audit log: no (eventual OK — but durable write)
`,
  },
  {
    question: "What is Redis, and when would you use it in a MERN application?",
    difficulty: 'Easy',
    answer: `**Redis** is an in-memory data store — it holds data in RAM instead of disk — making reads/writes **~100x faster** than typical databases. Open source, battle-tested, used by Twitter, GitHub, StackOverflow.

**Why in-memory?** DB disk reads take ~1ms. RAM reads: ~0.01ms. For hot data, it's a massive speedup.

**Core data types**:
- **String** — basic key-value.
- **Hash** — map of fields (like a mini-object).
- **List** — ordered queue (FIFO/LIFO).
- **Set** — unique items, O(1) membership.
- **Sorted set** — sets with scores (leaderboards).
- **Stream** — append-only log.
- **Geo** — geospatial coords.
- **HyperLogLog** — approximate unique counts.
- **Pub/Sub** — messaging.

**Common use cases in MERN**:

**1. Session storage** — tokens/sessions auth store, shared across servers:
\`\`\`ts
await redis.setex(\`session:\${sessionId}\`, 3600, JSON.stringify(user));
const user = JSON.parse(await redis.get(\`session:\${sessionId}\`));
\`\`\`

**2. Cache** — avoid repeated DB hits:
\`\`\`ts
async function getUser(id) {
  const cached = await redis.get(\`user:\${id}\`);
  if (cached) return JSON.parse(cached);

  const user = await User.findById(id);
  await redis.setex(\`user:\${id}\`, 300, JSON.stringify(user));   // 5 min TTL
  return user;
}
\`\`\`

**3. Rate limiting** — sliding window counter:
\`\`\`ts
const count = await redis.incr(\`rl:\${ip}\`);
if (count === 1) await redis.expire(\`rl:\${ip}\`, 60);
if (count > 100) throw new Error('Rate limit exceeded');
\`\`\`

**4. Pub/Sub** — real-time events across servers (notifications, chat):
\`\`\`ts
// Server A publishes
redis.publish('order-updates', JSON.stringify({ orderId, status }));

// Server B subscribes
const sub = redis.duplicate();
sub.subscribe('order-updates', (err) => { /* ... */ });
sub.on('message', (channel, message) => {
  // broadcast to WebSocket clients
});
\`\`\`

**5. Job queue** — background tasks (BullMQ uses Redis):
\`\`\`ts
import { Queue } from 'bullmq';
const emailQueue = new Queue('emails', { connection: redis });
await emailQueue.add('welcome', { userId });
\`\`\`

**6. Leaderboards** — sorted sets:
\`\`\`ts
await redis.zadd('leaderboard', 1500, 'user:123');
const top10 = await redis.zrevrange('leaderboard', 0, 9, 'WITHSCORES');
\`\`\`

**7. Real-time analytics** — HyperLogLog for unique visitors:
\`\`\`ts
await redis.pfadd('visitors:today', visitorId);
const count = await redis.pfcount('visitors:today');
\`\`\`

**8. Distributed locks** — coordinate across servers (Redlock pattern).

**Node.js clients**:
- **ioredis** — most popular, promise-based, cluster-aware.
- **redis** (node-redis) — official, lower-level.
- **Upstash Redis** — serverless HTTP-based, works in edge.

**Persistence options**:
- **Snapshotting (RDB)** — periodic disk saves.
- **AOF** — append every write to log file.
- **Both** — maximum durability.

**When NOT to use Redis**:
- Primary database — RAM is expensive; data could be lost on crash (unless persistence configured correctly).
- Complex queries, joins — use a real DB.
- Large datasets that don't fit in RAM.

**Common pitfalls**:
- No TTL → memory fills up, OOM crash.
- Cache invalidation bugs — stale data served.
- Using Redis like a DB without persistence → data loss.
- Blocking commands (e.g., \`KEYS *\`) in prod → slow all clients.
- Not using pipelining for bulk ops → latency explodes.

**Redis alternatives**:
- **Memcached** — simpler, pure cache, no persistence.
- **KeyDB** — Redis fork, multi-threaded.
- **DragonflyDB** — modern replacement, higher throughput.
- **Upstash** — serverless managed Redis.`,
    hinglish: `### Redis kya hai

**In-memory data store** — data RAM me, disk pe nahi. **~100x faster** than typical DB reads.

Twitter, GitHub, StackOverflow sab use karte.

### Why in-memory

- DB disk read: ~1ms
- Redis RAM read: ~0.01ms
- Hot data ke liye massive speedup

### Core data types

| Type | Use |
|---|---|
| **String** | Basic key-value |
| **Hash** | Mini-object (fields map) |
| **List** | Ordered queue (FIFO/LIFO) |
| **Set** | Unique items, O(1) membership |
| **Sorted Set** | Scored sets (leaderboards) |
| **Stream** | Append-only log |
| **Geo** | Geospatial coords |
| **HyperLogLog** | Approximate unique counts |
| **Pub/Sub** | Messaging |

### MERN me common use cases

**1. Session store** — multi-server shared auth
\\\`\\\`\\\`ts
await redis.setex(\`session:\${sid}\`, 3600, JSON.stringify(user));
\\\`\\\`\\\`

**2. Cache** — DB hit avoid
\\\`\\\`\\\`ts
async function getUser(id) {
  const cached = await redis.get(\`user:\${id}\`);
  if (cached) return JSON.parse(cached);

  const user = await User.findById(id);
  await redis.setex(\`user:\${id}\`, 300, JSON.stringify(user));
  return user;
}
\\\`\\\`\\\`

**3. Rate limiting**
\\\`\\\`\\\`ts
const count = await redis.incr(\`rl:\${ip}\`);
if (count === 1) await redis.expire(\`rl:\${ip}\`, 60);
if (count > 100) throw new Error('Rate limit');
\\\`\\\`\\\`

**4. Pub/Sub** — real-time cross-server events
\\\`\\\`\\\`ts
// Server A
redis.publish('order-updates', JSON.stringify({ orderId, status }));

// Server B
const sub = redis.duplicate();
sub.subscribe('order-updates');
sub.on('message', (channel, msg) => {
  // broadcast to WebSocket clients
});
\\\`\\\`\\\`

**5. Job queue** (BullMQ)
\\\`\\\`\\\`ts
const emailQueue = new Queue('emails', { connection: redis });
await emailQueue.add('welcome', { userId });
\\\`\\\`\\\`

**6. Leaderboards** (sorted sets)
\\\`\\\`\\\`ts
await redis.zadd('leaderboard', 1500, 'user:123');
const top10 = await redis.zrevrange('leaderboard', 0, 9, 'WITHSCORES');
\\\`\\\`\\\`

**7. Distributed locks** — multi-server coordinate

### Node.js clients

- **ioredis** — most popular, promise, cluster-aware ✓
- **redis** (node-redis) — official
- **Upstash Redis** — serverless HTTP-based (edge)

### Persistence

- **RDB (snapshot)** — periodic saves
- **AOF** — append every write to log
- **Both** — max durability

### Kab NAHI Redis use

- **Primary database** — RAM expensive, data loss risk
- **Complex queries / joins** — real DB better
- **Large datasets not fitting RAM**

### Mistakes

- ❌ TTL nahi lagana — memory bhar jata, OOM crash
- ❌ Cache invalidation bugs — stale data serve
- ❌ Persistence galat configured — data loss
- ❌ \`KEYS *\` prod me — blocks all clients
- ❌ Pipelining miss bulk ops me — latency explode
- ❌ Password protect nahi karna — public Redis = disaster

### Alternatives

- **Memcached** — simpler, pure cache
- **KeyDB** — multi-threaded Redis fork
- **DragonflyDB** — modern, higher throughput
- **Upstash** — serverless managed`,
    example: `// ========== 1. Install ==========
// npm install ioredis

// ========== 2. Connection ==========
import Redis from 'ioredis';

const redis = new Redis({
  host: process.env.REDIS_HOST ?? 'localhost',
  port: Number(process.env.REDIS_PORT ?? 6379),
  password: process.env.REDIS_PASSWORD,
  retryStrategy: (times) => Math.min(times * 50, 2000),
  maxRetriesPerRequest: 3,
});

// Or from a URL
// const redis = new Redis(process.env.REDIS_URL);

redis.on('connect', () => console.log('Redis connected'));
redis.on('error', (err) => console.error('Redis error', err));

export { redis };

// ========== 3. Basic key-value cache ==========
// Cache helper
async function getCached(key, ttl, fetcher) {
  const cached = await redis.get(key);
  if (cached) return JSON.parse(cached);

  const value = await fetcher();
  await redis.setex(key, ttl, JSON.stringify(value));
  return value;
}

// Usage
const user = await getCached(\`user:\${id}\`, 300, () => User.findById(id).lean());

// ========== 4. Cache invalidation ==========
async function updateUser(id, data) {
  const user = await User.findByIdAndUpdate(id, data, { new: true });
  await redis.del(\`user:\${id}\`);   // invalidate
  return user;
}

// Multi-key invalidation
await redis.del(\`user:\${id}\`, \`user:\${id}:posts\`, \`user:\${id}:profile\`);

// Pattern-based (careful — SCAN not KEYS in prod)
const stream = redis.scanStream({ match: \`user:\${id}:*\`, count: 100 });
stream.on('data', async (keys) => {
  if (keys.length) await redis.del(...keys);
});

// ========== 5. Session storage ==========
import session from 'express-session';
import RedisStore from 'connect-redis';

app.use(session({
  store: new RedisStore({ client: redis, prefix: 'sess:' }),
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  cookie: {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    maxAge: 7 * 24 * 60 * 60 * 1000,
  },
}));

// ========== 6. Rate limiting (middleware) ==========
import { Ratelimit } from '@upstash/ratelimit';
import { Redis as UpstashRedis } from '@upstash/redis';

const limiter = new Ratelimit({
  redis: UpstashRedis.fromEnv(),
  limiter: Ratelimit.slidingWindow(100, '1 m'),
});

async function rateLimitMiddleware(req, res, next) {
  const { success, limit, remaining, reset } = await limiter.limit(req.ip);

  res.setHeader('X-RateLimit-Limit', limit);
  res.setHeader('X-RateLimit-Remaining', remaining);
  res.setHeader('X-RateLimit-Reset', reset);

  if (!success) return res.status(429).json({ error: 'Rate limit exceeded' });
  next();
}

// Or manual with ioredis
async function manualRateLimit(ip) {
  const key = \`rl:\${ip}\`;
  const count = await redis.incr(key);
  if (count === 1) await redis.expire(key, 60);
  return { allowed: count <= 100, count };
}

// ========== 7. Pub/Sub — real-time events ==========
// Server A — publisher
await redis.publish('notifications', JSON.stringify({ userId, type: 'like', postId }));

// Server B — subscriber
const subscriber = redis.duplicate();
subscriber.subscribe('notifications');
subscriber.on('message', (channel, message) => {
  const data = JSON.parse(message);
  // Broadcast to WebSocket clients
  io.to(\`user:\${data.userId}\`).emit('notification', data);
});

// Pattern subscription
subscriber.psubscribe('user:*:updates');
subscriber.on('pmessage', (pattern, channel, msg) => {
  // channel = 'user:123:updates'
  const userId = channel.split(':')[1];
  // ...
});

// ========== 8. Leaderboard (sorted set) ==========
// Add scores
await redis.zadd('leaderboard', 1500, 'user:123');
await redis.zadd('leaderboard', 2300, 'user:456');
await redis.zadd('leaderboard', 1800, 'user:789');

// Increment score
await redis.zincrby('leaderboard', 100, 'user:123');

// Top 10
const top = await redis.zrevrange('leaderboard', 0, 9, 'WITHSCORES');
// [ 'user:456', '2300', 'user:789', '1800', 'user:123', '1600', ... ]

// Get rank of specific user (1-indexed from top)
const rank = await redis.zrevrank('leaderboard', 'user:123');

// Score of user
const score = await redis.zscore('leaderboard', 'user:123');

// ========== 9. Job queue with BullMQ ==========
import { Queue, Worker } from 'bullmq';

const emailQueue = new Queue('emails', { connection: redis });

// Add jobs
await emailQueue.add('welcome', { userId, template: 'welcome' });
await emailQueue.add('digest', { userId }, { delay: 24 * 60 * 60 * 1000 });

// Worker (separate process)
const worker = new Worker('emails', async (job) => {
  switch (job.name) {
    case 'welcome': await sendWelcome(job.data.userId); break;
    case 'digest':  await sendDigest(job.data.userId);  break;
  }
}, { connection: redis, concurrency: 10 });

// ========== 10. Distributed lock ==========
async function withLock(resource, fn, ttl = 5000) {
  const token = crypto.randomUUID();
  // SET if NOT exists, with TTL
  const acquired = await redis.set(\`lock:\${resource}\`, token, 'PX', ttl, 'NX');

  if (!acquired) throw new Error('Could not acquire lock');

  try {
    return await fn();
  } finally {
    // Only delete if we still own the lock (Lua script for atomicity)
    const script = \`
      if redis.call("get", KEYS[1]) == ARGV[1] then
        return redis.call("del", KEYS[1])
      else
        return 0
      end
    \`;
    await redis.eval(script, 1, \`lock:\${resource}\`, token);
  }
}

await withLock('order-123', async () => {
  await processOrder(123);
});

// ========== 11. Pipelining — bulk ops ==========
// ❌ 100 round trips
for (const user of users) {
  await redis.set(\`user:\${user.id}\`, JSON.stringify(user));
}

// ✓ 1 round trip
const pipeline = redis.pipeline();
for (const user of users) {
  pipeline.setex(\`user:\${user.id}\`, 300, JSON.stringify(user));
}
await pipeline.exec();

// ========== 12. Hash operations (mini-object) ==========
await redis.hset(\`user:\${id}\`, 'name', 'Anu', 'email', 'anu@...', 'age', 29);
const user = await redis.hgetall(\`user:\${id}\`);   // { name, email, age }

// Increment field
await redis.hincrby(\`user:\${id}\`, 'loginCount', 1);

// ========== 13. TTL + expiration ==========
await redis.set('key', 'value', 'EX', 60);   // 60 sec
await redis.setex('key', 60, 'value');        // same
await redis.pexpire('key', 60000);            // ms
await redis.ttl('key');                       // remaining sec
await redis.persist('key');                    // remove TTL

// ========== 14. Monitor memory ==========
// INFO memory
// MEMORY USAGE key

// Set max memory + eviction policy
// maxmemory 2gb
// maxmemory-policy allkeys-lru     # evict least-recently-used
`,
  },

  {
    question: "What is the difference between Git and GitHub?",
    difficulty: 'Easy',
    answer: `**Git** is a distributed version control system — software you run locally to track changes in your code. **GitHub** is a web-based hosting service for Git repositories, with collaboration features on top.

**Think of it this way**:
- **Git** = the recorder — it tracks every change you make in a project.
- **GitHub** = the cloud + social layer — hosts your Git repository online, adds pull requests, issues, reviews, CI/CD, etc.

**You can use Git without GitHub.** You can host repositories on your own server, on GitLab, Bitbucket, or purely locally.

**Core differences**:
| | **Git** | **GitHub** |
|---|---|---|
| Type | VCS tool (CLI) | Web platform |
| Runs | Locally on your machine | Hosted (github.com) |
| Needs internet | No | Yes |
| Developer | Linus Torvalds (2005) | Tom Preston-Werner et al. (2008) |
| Price | Free, open source | Free tier + paid |
| Features | Commit, branch, merge, diff | Repos + PRs + issues + Actions + more |

**Common Git commands** (local):
\`\`\`bash
git init                    # initialize a repo
git clone <url>             # copy a repo
git status                  # see what's changed
git add <file>              # stage changes
git commit -m "message"      # save a snapshot
git branch feature          # create a branch
git checkout feature          # switch branches
git merge main              # merge another branch
git log                     # see history
git diff                    # see changes
\`\`\`

**GitHub-specific features** (require github.com):
- **Repositories** — host your Git repo online.
- **Pull Requests (PRs)** — propose + review code changes.
- **Issues** — bug tracking.
- **GitHub Actions** — CI/CD workflows.
- **Discussions, Wikis, Pages** — knowledge + docs.
- **Code review** — line comments, approvals.
- **Teams, orgs** — collaboration.
- **Copilot** — AI pair programmer.

**Workflow with both**:
\`\`\`bash
# 1. Create repo locally
git init
git add .
git commit -m "initial commit"

# 2. Create matching repo on GitHub (via website or gh CLI)
gh repo create my-project --private

# 3. Link local to GitHub
git remote add origin https://github.com/you/my-project.git
git push -u origin main
\`\`\`

**Alternatives to GitHub**:
- **GitLab** — similar features, self-hostable.
- **Bitbucket** — Atlassian's offering.
- **Gitea, Forgejo** — lightweight self-hosted.
- **Sourcehut** — minimal, open source.
- **Azure DevOps** — Microsoft's platform.

**Related concepts**:
- **Clone** — download a copy of a remote repo.
- **Pull** — fetch + merge updates from remote.
- **Push** — upload your commits.
- **Fork** — GitHub term — your own copy of someone else's repo.
- **Fetch** — download refs without merging.
- **Origin** — convention for "the remote you cloned from".

**Common confusions**:
- "I use GitHub" usually means "I use Git, hosted on GitHub."
- Pushing to GitHub ≠ using Git. You use Git locally, and push the Git data to GitHub for hosting.
- GitHub down ≠ Git broken. You can still commit locally when GitHub is unreachable.

**Pitfalls**:
- Committing \`.env\` or secrets → leaked publicly (use \`.gitignore\`).
- Force-pushing to shared branches → overwrites others' work.
- Confusing \`merge\` vs \`rebase\` — both integrate changes, differently.
- Pushing to \`main\` without PR → no review, history pollution.`,
    hinglish: `### Fundamental farak

- **Git** = tool jo locally chalta hai, version control karta
- **GitHub** = website jahan Git repos host hote hain + collaboration features

**Analogy**:
- Git = recorder (changes track karta)
- GitHub = YouTube/cloud (recordings share, comment, collaborate)

### Side by side

| | **Git** | **GitHub** |
|---|---|---|
| Type | VCS tool (CLI) | Web platform |
| Runs | Locally | Cloud (github.com) |
| Needs internet | ❌ | ✓ |
| Dev | Linus Torvalds (2005) | GitHub Inc (2008) — now Microsoft |
| Price | Free, OSS | Free tier + paid |

### Git commands (local)

\\\`\\\`\\\`bash
git init                        # repo initialize
git clone <url>                 # copy repo
git status                      # changes dekho
git add <file>                  # stage
git commit -m "msg"             # snapshot save
git branch feature              # branch create
git checkout feature            # switch
git merge main                  # merge
git log                         # history
git diff                        # changes
\\\`\\\`\\\`

### GitHub features (github.com pe milte)

- **Repositories** — repo host
- **Pull Requests** — code review flow
- **Issues** — bug tracking
- **GitHub Actions** — CI/CD
- **Discussions, Wiki, Pages**
- **Copilot** — AI pair programmer
- **Teams, orgs** — collaboration

### Workflow — dono use

\\\`\\\`\\\`bash
# 1. Local init
git init
git add .
git commit -m "initial"

# 2. GitHub pe repo banao (gh CLI ya website)
gh repo create my-project --private

# 3. Link + push
git remote add origin https://github.com/you/my-project.git
git push -u origin main
\\\`\\\`\\\`

### GitHub ke alternatives

- **GitLab** — similar, self-hostable
- **Bitbucket** — Atlassian
- **Gitea, Forgejo** — lightweight self-hosted
- **Azure DevOps** — Microsoft

### Common terms

- **Clone** — remote repo ki copy local me
- **Pull** — remote se fetch + merge
- **Push** — commits upload
- **Fork** — GitHub term — kisi aur ke repo ki apni copy
- **Fetch** — download without merge
- **Origin** — convention: "main remote"

### Confusions

- "I use GitHub" = usually "Git use karta hoon, host GitHub pe"
- Push to GitHub ≠ Git use karna — Git local, GitHub sirf host
- GitHub down ≠ Git broken — local commits still work

### Mistakes

- ❌ \`.env\` ya secrets commit — public leak
- ❌ Shared branch pe force push — others' work overwrite
- ❌ \`merge\` vs \`rebase\` confuse
- ❌ Direct \`main\` push without PR — no review
- ❌ \`.gitignore\` miss — \`node_modules\` commit`,
    example: `// ========== 1. Set up a new project (Git + GitHub) ==========
// First time setup
$ git config --global user.name "Anurudh Singh"
$ git config --global user.email "anu@example.com"

// Create local repo
$ mkdir my-mern-app && cd my-mern-app
$ git init
$ echo "node_modules/\\n.env\\n.DS_Store" > .gitignore
$ touch README.md
$ git add .
$ git commit -m "Initial commit"

// Create on GitHub (needs gh CLI — github.com/cli/cli)
$ gh repo create my-mern-app --private --source=. --remote=origin
$ git push -u origin main

// Or manually
$ git remote add origin https://github.com/anurudhsingh/my-mern-app.git
$ git branch -M main
$ git push -u origin main

// ========== 2. Daily workflow ==========
// Start of day — pull latest
$ git checkout main
$ git pull

// Start a feature
$ git checkout -b feature/user-profile

// Make changes, then
$ git status                     // see what changed
$ git add src/pages/Profile.tsx
$ git commit -m "feat: add user profile page"

// Push to GitHub
$ git push -u origin feature/user-profile

// Open PR (via gh CLI or website)
$ gh pr create --title "Add user profile" --body "Closes #42"

// ========== 3. Collaboration patterns ==========
// Someone else pushed to main while you were working
$ git checkout main
$ git pull                        # fetch + merge
$ git checkout feature/user-profile
$ git rebase main                 # replay your commits on top of main
# OR
$ git merge main                  # merge main into your branch

// Resolve conflicts if any
$ # edit conflicted files
$ git add <resolved files>
$ git rebase --continue

// Force-push rebased branch (only your own feature branch!)
$ git push --force-with-lease

// ========== 4. Common Git commands ==========
// See history
$ git log --oneline --graph --all

// Undo last commit (keep changes staged)
$ git reset --soft HEAD~1

// Undo last commit (discard changes)
$ git reset --hard HEAD~1         # DANGEROUS — can't recover

// See what changed in a file
$ git diff src/App.tsx

// Discard local changes to a file
$ git checkout -- src/App.tsx

// Stash work in progress
$ git stash
$ # switch branches, do stuff
$ git stash pop                    # restore

// Amend last commit message / add forgotten file
$ git commit --amend

// See who changed each line
$ git blame src/App.tsx

// ========== 5. .gitignore example ==========
// # Dependencies
// node_modules/
//
// # Env
// .env
// .env.local
// .env.*.local
//
// # Build
// dist/
// build/
// .next/
//
// # OS
// .DS_Store
// Thumbs.db
//
// # Editor
// .vscode/
// .idea/
//
// # Logs
// *.log
// npm-debug.log*
//
// # Testing
// coverage/

// ========== 6. GitHub Actions — CI example ==========
// .github/workflows/ci.yml
// name: CI
// on:
//   pull_request:
//   push:
//     branches: [main]
// jobs:
//   test:
//     runs-on: ubuntu-latest
//     steps:
//       - uses: actions/checkout@v4
//       - uses: actions/setup-node@v4
//         with:
//           node-version: '20'
//           cache: 'npm'
//       - run: npm ci
//       - run: npm run lint
//       - run: npm test
//       - run: npm run build

// ========== 7. Pull Request workflow ==========
// Feature branch → PR → review → merge
// 1. $ git checkout -b fix/login-bug
// 2. make changes + commit
// 3. $ git push -u origin fix/login-bug
// 4. $ gh pr create
// 5. Reviewer leaves comments on GitHub
// 6. Address comments → push more commits
// 7. Reviewer approves → merge (squash/rebase/merge)
// 8. $ git checkout main && git pull && git branch -d fix/login-bug

// ========== 8. Fork workflow (open source) ==========
// 1. Fork on GitHub (click button → your copy)
// 2. Clone your fork
$ git clone https://github.com/you/some-repo.git
$ cd some-repo
// 3. Add original as "upstream"
$ git remote add upstream https://github.com/original-owner/some-repo.git
// 4. Keep fork in sync
$ git fetch upstream
$ git checkout main
$ git merge upstream/main
// 5. Make changes in a branch
$ git checkout -b my-feature
// 6. Push to YOUR fork
$ git push -u origin my-feature
// 7. Open PR from fork → original repo

// ========== 9. Common mistakes & recovery ==========

// ❌ Committed .env with secrets
// RECOVER:
$ git rm --cached .env
$ echo ".env" >> .gitignore
$ git commit -m "remove .env"
// But if you pushed it — ROTATE the secrets. Old commit still has them.
// To truly remove from history: git-filter-repo or BFG Repo-Cleaner

// ❌ Wrong branch pushed to
$ git push origin HEAD:correct-branch

// ❌ Need to undo a PR that was merged
$ git revert <commit-hash>        # creates a new commit undoing it

// ❌ Lost commit (reset --hard)
$ git reflog                       # shows recent HEAD moves
$ git checkout <lost-commit-hash>
$ git branch recovery

// ========== 10. gh CLI power moves ==========
$ gh repo clone anurudhsingh/mern-app
$ gh pr list
$ gh pr checkout 42
$ gh pr review 42 --approve
$ gh pr merge 42 --squash
$ gh issue create --title "Bug" --body "..."
$ gh workflow run deploy.yml
`,
  },
  {
    question: "What is CI/CD, and how do you set it up for a MERN application?",
    difficulty: 'Medium',
    answer: `**CI/CD** = **Continuous Integration + Continuous Deployment** (or Delivery).

- **CI (Continuous Integration)** — every push triggers automated builds, tests, linting. Catches breakage early.
- **CD (Continuous Delivery)** — after CI passes, build artifacts are ready to deploy at the push of a button.
- **CD (Continuous Deployment)** — after CI passes, changes automatically deploy to production. More aggressive.

**Why?**
- Catch bugs in minutes, not after release.
- Consistent builds (no "works on my machine").
- Ship faster — multiple deploys per day instead of monthly.
- Confidence — if CI passes, it's probably safe to merge.
- Document the build + deploy process (as code, in repo).

**Tools**:
- **GitHub Actions** — most popular, lives alongside your code.
- **GitLab CI** — bundled with GitLab.
- **CircleCI, Jenkins, Travis CI** — older but mature.
- **Vercel, Netlify** — managed for frontend; auto-deploy on push.
- **Railway, Render, Fly.io** — managed for full-stack.

**MERN CI pipeline — typical stages**:
1. **Install** dependencies (frontend + backend).
2. **Lint** — ESLint, Prettier check.
3. **Type check** — TypeScript.
4. **Test** — unit, integration (Vitest/Jest).
5. **Build** — Vite build, Next build.
6. **E2E** (optional) — Playwright.
7. **Security audit** — \`npm audit\`.
8. **Deploy** (if on main branch).

**GitHub Actions example** for MERN:
\`\`\`yaml
name: CI
on:
  push:
    branches: [main]
  pull_request:

jobs:
  test:
    runs-on: ubuntu-latest
    services:
      mongo:
        image: mongo:7
        ports: [27017:27017]

    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: '20'
          cache: 'npm'

      - name: Install
        run: npm ci

      - name: Lint
        run: npm run lint

      - name: Type check
        run: npm run typecheck

      - name: Test
        run: npm test
        env:
          MONGO_URL: mongodb://localhost:27017/test

      - name: Build
        run: npm run build

  deploy:
    needs: test
    if: github.ref == 'refs/heads/main'
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: superfly/flyctl-actions/setup-flyctl@master
      - run: flyctl deploy --remote-only
        env:
          FLY_API_TOKEN: \${{ secrets.FLY_API_TOKEN }}
\`\`\`

**Deployment strategies**:
- **Rolling** — gradually replace instances. Zero downtime.
- **Blue-green** — two identical envs; switch traffic.
- **Canary** — ship to 1% of users, expand slowly.
- **Feature flags** — ship code dark, enable via flag.

**Secrets management**:
- Use GitHub Secrets / Vercel env vars / AWS Secrets Manager.
- Never commit \`.env\`.
- Rotate regularly.

**Branch strategy**:
- **main** — production. Protected branch, requires PR + review.
- **develop** — staging / pre-prod (optional).
- **feature/\\*** — short-lived branches.
- **PR workflow** — code review before merge.

**Quality gates**:
- Require CI pass before merge.
- Require review from codeowner.
- Enforce commit message convention.
- Block pushing to \`main\` directly.

**Monitoring the pipeline**:
- Email/Slack notifications on failures.
- Build time metrics — detect slowdowns.
- Flaky test detection.
- Deploy frequency, MTTR, change failure rate (DORA metrics).

**Common pitfalls**:
- Slow pipeline (> 15 min) → devs stop watching, bugs sneak in.
- Flaky tests → ignored → real failures missed.
- No rollback plan → broken deploy = long outage.
- Secrets leaking in logs.
- Not testing on a clean environment (\`npm ci\`, not \`npm install\`).`,
    hinglish: `### CI/CD kya hai

**CI (Continuous Integration)** — har push pe automated build, tests, lint. Early catch.
**CD (Continuous Deployment)** — CI pass hone ke baad auto-deploy to prod.

**CD alternative** — Continuous Delivery — artifacts ready, deploy manual button.

### Fayde

- Bugs minutes me catch, release me nahi
- Consistent builds — "my machine pe chal raha" nahi
- Multiple deploys/day possible
- Confidence — CI pass = probably safe
- Build/deploy as code in repo

### Tools

- **GitHub Actions** — most popular, repo me live
- **GitLab CI** — GitLab bundle
- **CircleCI, Jenkins, Travis** — older
- **Vercel, Netlify** — frontend managed, push pe auto-deploy
- **Railway, Render, Fly.io** — full-stack managed

### MERN CI pipeline stages

1. **Install** deps (npm ci)
2. **Lint** — ESLint, Prettier
3. **Type check** — TypeScript
4. **Test** — unit, integration (Vitest/Jest)
5. **Build** — Vite, Next
6. **E2E** (optional) — Playwright
7. **Security audit** — \`npm audit\`
8. **Deploy** (if main)

### GitHub Actions example

\\\`\\\`\\\`yaml
name: CI
on:
  push:
    branches: [main]
  pull_request:

jobs:
  test:
    runs-on: ubuntu-latest
    services:
      mongo:
        image: mongo:7
        ports: [27017:27017]

    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: '20'
          cache: 'npm'
      - run: npm ci
      - run: npm run lint
      - run: npm run typecheck
      - run: npm test
        env:
          MONGO_URL: mongodb://localhost:27017/test
      - run: npm run build

  deploy:
    needs: test
    if: github.ref == 'refs/heads/main'
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: superfly/flyctl-actions/setup-flyctl@master
      - run: flyctl deploy --remote-only
        env:
          FLY_API_TOKEN: \${{ secrets.FLY_API_TOKEN }}
\\\`\\\`\\\`

### Deployment strategies

| Strategy | Kaise | Pros | Cons |
|---|---|---|---|
| **Rolling** | Gradually replace instances | Zero downtime | Mixed versions brief |
| **Blue-green** | 2 identical envs, switch traffic | Instant rollback | 2x infra cost |
| **Canary** | 1% → 10% → 100% | Early bug detect | Complex routing |
| **Feature flags** | Code deploy dark | Decouple deploy+release | Flag mgmt overhead |

### Secrets management

- **GitHub Secrets** / Vercel env vars / AWS Secrets Manager
- **Never commit** \`.env\`
- **Rotate regularly**

### Branch strategy

- **main** — production, protected, PR + review required
- **develop** — staging (optional)
- **feature/\\*** — short-lived
- **PR workflow** — code review before merge

### Quality gates

- CI pass required before merge
- Codeowner review
- Commit message convention (Conventional Commits)
- Direct \`main\` push block

### Monitoring

- Email/Slack notifications on fail
- Build time metrics
- Flaky test detection
- **DORA metrics** — deploy freq, lead time, MTTR, change failure rate

### Mistakes

- ❌ Slow pipeline (> 15 min) — devs stop watching
- ❌ Flaky tests — ignored, real failures slip
- ❌ No rollback plan
- ❌ Secrets logs me leak
- ❌ \`npm install\` instead of \`npm ci\` — lock file drift
- ❌ CI me prod DB touch`,
    example: `// ========== 1. Comprehensive GitHub Actions for MERN ==========
// .github/workflows/ci.yml
name: CI

on:
  push:
    branches: [main]
  pull_request:

jobs:
  backend-test:
    runs-on: ubuntu-latest
    services:
      mongo:
        image: mongo:7
        ports: [27017:27017]
        options: --health-cmd "mongosh --quiet --eval 'db.adminCommand(\\"ping\\")' || exit 1" --health-interval 10s --health-timeout 5s --health-retries 5
      redis:
        image: redis:7
        ports: [6379:6379]

    defaults:
      run:
        working-directory: backend

    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: '20'
          cache: 'npm'
          cache-dependency-path: backend/package-lock.json

      - name: Install dependencies
        run: npm ci

      - name: Lint
        run: npm run lint

      - name: Type check
        run: npm run typecheck

      - name: Test
        run: npm run test:coverage
        env:
          MONGO_URL: mongodb://localhost:27017/test
          REDIS_URL: redis://localhost:6379
          JWT_SECRET: test-secret-at-least-32-characters-long-ok

      - name: Upload coverage
        uses: codecov/codecov-action@v4
        with:
          files: backend/coverage/coverage-final.json

      - name: Security audit
        run: npm audit --production --audit-level=high

  frontend-test:
    runs-on: ubuntu-latest
    defaults:
      run:
        working-directory: frontend

    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: '20'
          cache: 'npm'
          cache-dependency-path: frontend/package-lock.json

      - name: Install
        run: npm ci

      - name: Lint
        run: npm run lint

      - name: Type check
        run: npm run typecheck

      - name: Test
        run: npm test

      - name: Build
        run: npm run build

      - name: Upload build artifact
        uses: actions/upload-artifact@v4
        with:
          name: frontend-dist
          path: frontend/dist

  e2e-test:
    runs-on: ubuntu-latest
    needs: [backend-test, frontend-test]
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: '20' }
      - run: npm ci && npm --prefix frontend ci
      - run: npx playwright install --with-deps chromium
      - run: npm run test:e2e
      - uses: actions/upload-artifact@v4
        if: always()
        with:
          name: playwright-report
          path: playwright-report/

  deploy-backend:
    needs: [backend-test, frontend-test, e2e-test]
    if: github.ref == 'refs/heads/main'
    runs-on: ubuntu-latest
    environment: production
    steps:
      - uses: actions/checkout@v4
      - uses: superfly/flyctl-actions/setup-flyctl@master
      - run: flyctl deploy --remote-only --config fly.backend.toml
        env:
          FLY_API_TOKEN: \${{ secrets.FLY_API_TOKEN }}

  deploy-frontend:
    needs: [backend-test, frontend-test, e2e-test]
    if: github.ref == 'refs/heads/main'
    runs-on: ubuntu-latest
    environment: production
    steps:
      - uses: actions/checkout@v4
      - uses: amondnet/vercel-action@v25
        with:
          vercel-token: \${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: \${{ secrets.VERCEL_ORG_ID }}
          vercel-project-id: \${{ secrets.VERCEL_PROJECT_ID }}
          vercel-args: --prod
          working-directory: frontend

// ========== 2. Dependabot config ==========
// .github/dependabot.yml
version: 2
updates:
  - package-ecosystem: "npm"
    directory: "/frontend"
    schedule:
      interval: "weekly"
    groups:
      dev-dependencies:
        dependency-type: "development"

  - package-ecosystem: "npm"
    directory: "/backend"
    schedule:
      interval: "weekly"

  - package-ecosystem: "github-actions"
    directory: "/"
    schedule:
      interval: "monthly"

// ========== 3. Branch protection (via gh CLI or GitHub UI) ==========
// gh api repos/anurudh/my-app/branches/main/protection -X PUT -F \\
//   required_pull_request_reviews.required_approving_review_count=1 \\
//   required_status_checks.strict=true \\
//   required_status_checks.contexts[]=backend-test \\
//   required_status_checks.contexts[]=frontend-test \\
//   enforce_admins=true

// Settings → Branches → main:
// ☑ Require pull request before merging
// ☑ Require approvals (1)
// ☑ Require status checks to pass
//    - backend-test
//    - frontend-test
// ☑ Require conversation resolution
// ☑ Require linear history
// ☑ Include administrators

// ========== 4. Secrets setup ==========
// Settings → Secrets and variables → Actions:
// - FLY_API_TOKEN
// - VERCEL_TOKEN
// - MONGO_PROD_URL
// - JWT_SECRET_PROD
// - SENTRY_AUTH_TOKEN
//
// Use in workflow:
// env:
//   MONGO_URL: \${{ secrets.MONGO_PROD_URL }}

// ========== 5. Commit convention + changelog ==========
// Use Conventional Commits:
// feat(auth): add refresh token rotation
// fix(api): correct 401 on /refresh
// chore(deps): bump express to 4.19.2
// docs(readme): add setup instructions
// test(users): add integration test
// refactor: extract validation helpers

// Auto-generated changelog with release-please or standard-version

// .releaserc
// {
//   "branches": ["main"],
//   "plugins": [
//     "@semantic-release/commit-analyzer",
//     "@semantic-release/release-notes-generator",
//     "@semantic-release/changelog",
//     "@semantic-release/npm",
//     "@semantic-release/git",
//     "@semantic-release/github"
//   ]
// }

// ========== 6. Rollback workflow ==========
// If a deploy breaks production:
// 1. Vercel/Fly.io → "Rollback to previous"
// 2. Or revert the merge commit
$ git revert -m 1 <merge-commit-hash>
$ git push                     // triggers re-deploy with the revert

// ========== 7. Feature flags example ==========
// Deploy new code dark, enable per user/percentage
import { getFeatureFlag } from '@/lib/flags';

export async function Dashboard() {
  const user = await getCurrentUser();
  const newDashboard = await getFeatureFlag('new-dashboard', user);

  return newDashboard ? <NewDashboard /> : <OldDashboard />;
}

// Managed with:
// - LaunchDarkly, Split.io (paid)
// - Unleash (OSS)
// - Simple config / env vars for small teams

// ========== 8. Rollback-safe migrations ==========
// Deploy order:
// 1. Backward-compatible migration (add nullable column)
// 2. Deploy code that writes to new column but reads old or new
// 3. Backfill data
// 4. Deploy code that reads from new column only
// 5. Clean up old column (another migration later)

// This way you can rollback at any stage without data loss
`,
  },
  {
    question: "What AWS services are commonly used in a MERN stack deployment?",
    difficulty: 'Medium',
    answer: `AWS has hundreds of services, but a typical MERN deployment uses a focused subset. Here are the ones you'll actually touch.

**Compute — where your code runs**:
- **EC2** — virtual machines. Full control, you manage OS/updates. Good for long-running backends.
- **ECS** — managed container orchestration (Docker). Pair with Fargate for serverless containers.
- **Lambda** — function-as-a-service. Great for small APIs, event handlers.
- **Elastic Beanstalk** — PaaS-like, easiest EC2 deploys.
- **App Runner** — simpler than ECS; auto-scales containers.

**Storage — static assets, user uploads**:
- **S3** — object storage. Images, videos, PDFs, backups.
- **CloudFront** — CDN in front of S3 or your app.
- **EFS** — shared file system for EC2.
- **EBS** — block storage attached to EC2.

**Database**:
- **DocumentDB** — MongoDB-compatible (limited). If sticking with AWS.
- **RDS** — managed PostgreSQL, MySQL (if you prefer SQL).
- **DynamoDB** — NoSQL, serverless, fast key-value.
- **ElastiCache** — managed Redis / Memcached.
- Or: **MongoDB Atlas** (not AWS but AWS-hosted) for real MongoDB.

**Networking**:
- **Route 53** — DNS, domain management.
- **VPC** — isolated network.
- **Load Balancer (ALB/NLB)** — distribute traffic.
- **API Gateway** — front for Lambda/ECS APIs, auth, rate limiting.

**CI/CD**:
- **CodeCommit, CodeBuild, CodePipeline, CodeDeploy** — AWS's own.
- Most teams use GitHub Actions + AWS deploy actions instead.

**Monitoring**:
- **CloudWatch** — logs, metrics, alarms.
- **X-Ray** — distributed tracing.
- **CloudTrail** — API audit log.

**Security**:
- **IAM** — users, roles, permissions.
- **Secrets Manager** — rotating secrets (DB passwords, API keys).
- **Parameter Store (SSM)** — simpler key-value config.
- **WAF** — web app firewall.
- **Shield** — DDoS protection.

**Email / Messaging**:
- **SES** — transactional email.
- **SNS** — pub/sub.
- **SQS** — queue (job processing).
- **EventBridge** — event bus.

**Common MERN deployment patterns on AWS**:

**Pattern 1 — Classic, EC2-based**:
- Frontend: S3 + CloudFront (static build).
- Backend: EC2 behind ALB with auto-scaling group.
- DB: DocumentDB or MongoDB Atlas.
- Redis: ElastiCache.
- Secrets: Secrets Manager.
- CI/CD: GitHub Actions → EC2 via SSH / CodeDeploy.

**Pattern 2 — Containerized**:
- Frontend: S3 + CloudFront.
- Backend: ECS + Fargate.
- DB: DocumentDB.
- Load balancing: ALB.
- CI: GitHub Actions → ECR push → ECS update.

**Pattern 3 — Serverless**:
- Frontend: S3 + CloudFront (or Vercel/Netlify).
- Backend: Lambda + API Gateway.
- DB: DynamoDB or MongoDB Atlas.
- Auth: Cognito.
- Pay per request, scales to zero.

**Typical costs** (rough, small-to-medium app):
- EC2 t3.small: ~$15/month.
- RDS db.t3.micro: ~$15/month.
- S3 + CloudFront: ~$5/month for 10 GB.
- Load balancer: ~$18/month (always-on cost — the biggest surprise for small apps).

**Alternatives to full AWS**:
- **Vercel** / **Netlify** — frontend (and serverless backend).
- **Render**, **Railway**, **Fly.io** — simpler full-stack, Heroku-like.
- **MongoDB Atlas** — hosted MongoDB, works everywhere.

**Common pitfalls**:
- Over-engineering with 10 services for a side project.
- Forgetting the ALB / NAT gateway monthly cost.
- IAM too permissive — least-privilege principle.
- Secrets in environment variables instead of Secrets Manager.
- No budget alerts → surprise $500 bill.

**Pragmatic advice**:
- Start with **Vercel + MongoDB Atlas + Upstash Redis** for MERN — simplest possible.
- Move to AWS when you need specific features (VPC, compliance, scale).
- Learn IAM deeply — security mistakes here are expensive.`,
    hinglish: `### AWS services jo MERN me use hote

### Compute

- **EC2** — virtual machine, full control
- **ECS** + **Fargate** — managed Docker containers
- **Lambda** — function-as-a-service, serverless
- **Elastic Beanstalk** — PaaS-like easy deploy
- **App Runner** — simpler than ECS

### Storage

- **S3** — object storage (images, videos, backups)
- **CloudFront** — CDN
- **EBS** — block storage for EC2

### Database

- **DocumentDB** — MongoDB-compatible (limited)
- **RDS** — PostgreSQL/MySQL managed
- **DynamoDB** — NoSQL, serverless
- **ElastiCache** — managed Redis

Or: **MongoDB Atlas** (not AWS but AWS-hosted) — real MongoDB

### Networking

- **Route 53** — DNS
- **VPC** — isolated network
- **ALB/NLB** — load balancer
- **API Gateway** — API front (Lambda ke saath)

### Security

- **IAM** — users/roles/permissions
- **Secrets Manager** — rotating secrets
- **Parameter Store (SSM)** — simpler config
- **WAF** — web app firewall
- **Shield** — DDoS protection

### Email/Messaging

- **SES** — transactional email
- **SNS** — pub/sub notifications
- **SQS** — job queue
- **EventBridge** — event bus

### Monitoring

- **CloudWatch** — logs, metrics, alarms
- **X-Ray** — distributed tracing
- **CloudTrail** — API audit log

### 3 Common patterns for MERN

**Pattern 1 — Classic (EC2)**
- Frontend: S3 + CloudFront
- Backend: EC2 behind ALB + auto-scaling
- DB: DocumentDB / MongoDB Atlas
- Redis: ElastiCache
- CI/CD: GitHub Actions → CodeDeploy / SSH

**Pattern 2 — Containerized (ECS)**
- Frontend: S3 + CloudFront
- Backend: ECS + Fargate
- DB: DocumentDB
- Load: ALB
- CI: GH Actions → ECR → ECS

**Pattern 3 — Serverless**
- Frontend: S3 + CloudFront (or Vercel)
- Backend: Lambda + API Gateway
- DB: DynamoDB / MongoDB Atlas
- Auth: Cognito
- Pay per request, scales to zero

### Typical costs (small app)

| Service | Monthly |
|---|---|
| EC2 t3.small | $15 |
| RDS db.t3.micro | $15 |
| S3 + CloudFront (10GB) | $5 |
| **ALB** | $18 (always-on, surprise cost) |
| Lambda (1M req) | <$1 |

### Alternatives to full AWS (simpler, often cheaper)

- **Vercel** / **Netlify** — frontend + serverless backend
- **Render**, **Railway**, **Fly.io** — Heroku-like full-stack
- **MongoDB Atlas** — hosted MongoDB

### Pragmatic advice

**Starting MERN app?** → Vercel + MongoDB Atlas + Upstash Redis = simplest
**AWS move karo** jab VPC/compliance/scale chahiye

### Mistakes

- ❌ Side project me 10 services use — over-engineering
- ❌ ALB always-on cost ignore
- ❌ IAM permissive (admin role everywhere)
- ❌ Env vars me secrets — Secrets Manager use karo
- ❌ Budget alert nahi — surprise bill
- ❌ DocumentDB expect full MongoDB — limited features
- ❌ S3 bucket public without CloudFront — DDoS risk`,
    example: `// ========== 1. S3 upload (user-generated content) ==========
// npm install @aws-sdk/client-s3 @aws-sdk/s3-request-presigner

// backend/lib/s3.js
import { S3Client, PutObjectCommand, GetObjectCommand } from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';
import crypto from 'node:crypto';

const s3 = new S3Client({
  region: process.env.AWS_REGION,
  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
  },
});

const BUCKET = process.env.S3_BUCKET;

// Direct upload
export async function uploadToS3(buffer, filename, contentType) {
  const key = \`uploads/\${Date.now()}-\${crypto.randomUUID()}-\${filename}\`;
  await s3.send(new PutObjectCommand({
    Bucket: BUCKET,
    Key: key,
    Body: buffer,
    ContentType: contentType,
  }));
  return \`https://\${BUCKET}.s3.amazonaws.com/\${key}\`;
}

// Presigned URL — client uploads directly
export async function getPresignedUploadUrl(filename, contentType) {
  const key = \`uploads/\${Date.now()}-\${crypto.randomUUID()}-\${filename}\`;
  const url = await getSignedUrl(
    s3,
    new PutObjectCommand({
      Bucket: BUCKET,
      Key: key,
      ContentType: contentType,
    }),
    { expiresIn: 3600 }
  );
  return { uploadUrl: url, publicUrl: \`https://\${BUCKET}.s3.amazonaws.com/\${key}\` };
}

// Express route
router.post('/api/upload/presign', authenticate, async (req, res) => {
  const { filename, contentType } = req.body;
  const { uploadUrl, publicUrl } = await getPresignedUploadUrl(filename, contentType);
  res.json({ uploadUrl, publicUrl });
});

// Frontend
async function uploadFile(file) {
  const { uploadUrl, publicUrl } = await apiFetch('/api/upload/presign', {
    method: 'POST',
    body: JSON.stringify({ filename: file.name, contentType: file.type }),
  });

  await fetch(uploadUrl, {
    method: 'PUT',
    body: file,
    headers: { 'Content-Type': file.type },
  });

  return publicUrl;
}

// ========== 2. SES — send email ==========
// npm install @aws-sdk/client-ses

import { SESClient, SendEmailCommand } from '@aws-sdk/client-ses';

const ses = new SESClient({ region: process.env.AWS_REGION });

export async function sendEmail({ to, subject, html, text }) {
  await ses.send(new SendEmailCommand({
    Source: 'noreply@yourdomain.com',
    Destination: { ToAddresses: [to] },
    Message: {
      Subject: { Data: subject },
      Body: {
        Html: { Data: html },
        Text: { Data: text },
      },
    },
  }));
}

// Usage
await sendEmail({
  to: user.email,
  subject: 'Welcome!',
  html: '<h1>Welcome, {{name}}</h1>',
  text: 'Welcome!',
});

// ========== 3. SQS — background job queue ==========
// npm install @aws-sdk/client-sqs

import { SQSClient, SendMessageCommand, ReceiveMessageCommand, DeleteMessageCommand } from '@aws-sdk/client-sqs';

const sqs = new SQSClient({ region: process.env.AWS_REGION });
const QUEUE_URL = process.env.SQS_QUEUE_URL;

// Producer
export async function enqueueJob(type, data) {
  await sqs.send(new SendMessageCommand({
    QueueUrl: QUEUE_URL,
    MessageBody: JSON.stringify({ type, data }),
    MessageAttributes: {
      type: { DataType: 'String', StringValue: type },
    },
  }));
}

// Worker (separate process)
async function pollQueue() {
  while (true) {
    const { Messages } = await sqs.send(new ReceiveMessageCommand({
      QueueUrl: QUEUE_URL,
      MaxNumberOfMessages: 10,
      WaitTimeSeconds: 20,   // long polling
    }));

    if (!Messages) continue;

    for (const msg of Messages) {
      try {
        const { type, data } = JSON.parse(msg.Body);
        await processJob(type, data);

        await sqs.send(new DeleteMessageCommand({
          QueueUrl: QUEUE_URL,
          ReceiptHandle: msg.ReceiptHandle,
        }));
      } catch (err) {
        console.error('Job failed:', err);
        // Message returns to queue after visibility timeout
      }
    }
  }
}

// ========== 4. Lambda function ==========
// handler.js
import { S3Event } from 'aws-lambda';
import sharp from 'sharp';
import { S3Client, GetObjectCommand, PutObjectCommand } from '@aws-sdk/client-s3';

const s3 = new S3Client();

export const handler = async (event: S3Event) => {
  for (const record of event.Records) {
    const bucket = record.s3.bucket.name;
    const key = record.s3.object.key;

    const original = await s3.send(new GetObjectCommand({ Bucket: bucket, Key: key }));
    const buffer = await original.Body.transformToByteArray();

    // Create thumbnail
    const thumbnail = await sharp(buffer).resize(200, 200).toBuffer();

    await s3.send(new PutObjectCommand({
      Bucket: bucket,
      Key: \`thumbnails/\${key}\`,
      Body: thumbnail,
      ContentType: 'image/jpeg',
    }));
  }

  return { statusCode: 200 };
};

// Deployed via Serverless Framework / SAM / CDK
// Triggered by S3 PutObject events

// ========== 5. Secrets Manager ==========
// npm install @aws-sdk/client-secrets-manager

import { SecretsManagerClient, GetSecretValueCommand } from '@aws-sdk/client-secrets-manager';

const sm = new SecretsManagerClient({ region: process.env.AWS_REGION });

export async function getSecret(secretId) {
  const result = await sm.send(new GetSecretValueCommand({ SecretId: secretId }));
  return JSON.parse(result.SecretString);
}

// On app startup, load secrets
const secrets = await getSecret('prod/myapp');
process.env.DATABASE_URL = secrets.DATABASE_URL;
process.env.JWT_SECRET = secrets.JWT_SECRET;

// ========== 6. CloudWatch logs ==========
// Logs auto-collected from EC2/ECS/Lambda — just console.log
console.log(JSON.stringify({ level: 'info', event: 'login', userId }));

// Or use pino with structured output
import pino from 'pino';
const logger = pino({
  level: process.env.LOG_LEVEL ?? 'info',
  formatters: {
    level(label) { return { level: label }; },
  },
});

logger.info({ userId, event: 'login' }, 'User logged in');

// Query logs with CloudWatch Insights
// fields @timestamp, @message, userId
// | filter event = "login"
// | sort @timestamp desc
// | limit 100

// ========== 7. IAM — least privilege ==========
// ❌ WRONG — overly permissive
// {
//   "Version": "2012-10-17",
//   "Statement": [{ "Effect": "Allow", "Action": "*", "Resource": "*" }]
// }

// ✓ Specific permissions
// {
//   "Version": "2012-10-17",
//   "Statement": [
//     {
//       "Effect": "Allow",
//       "Action": ["s3:GetObject", "s3:PutObject"],
//       "Resource": "arn:aws:s3:::my-bucket/uploads/*"
//     },
//     {
//       "Effect": "Allow",
//       "Action": "secretsmanager:GetSecretValue",
//       "Resource": "arn:aws:secretsmanager:*:*:secret:prod/myapp-*"
//     }
//   ]
// }

// ========== 8. Budget alert (always set!) ==========
// Billing → Budgets → Create budget
// Alert at 50%, 80%, 100% of expected monthly spend
// Email notification — avoid surprise bills

// Or via AWS CLI
// aws budgets create-budget --account-id 123456 \\
//   --budget '{
//     "BudgetName": "Monthly Limit",
//     "BudgetLimit": { "Amount": "100", "Unit": "USD" },
//     "TimeUnit": "MONTHLY",
//     "BudgetType": "COST"
//   }' \\
//   --notifications-with-subscribers '[...]'

// ========== 9. Minimal starter — Vercel + Atlas + Upstash ==========
// For side projects / MVPs
// Frontend: Vercel (free tier)
// Backend: Vercel Serverless Functions / separate Fly.io deploy
// MongoDB: Atlas (free M0 tier)
// Redis: Upstash (free tier)
// Email: Resend (3k/month free)
// Total cost: $0 to start!
`,
  },
  {
    question: "What is AWS Lambda, and how does it differ from EC2?",
    difficulty: 'Medium',
    answer: `**AWS Lambda** is Amazon's **serverless compute** — you upload a function, AWS runs it only when triggered (HTTP request, event, schedule). You don't manage servers.

**EC2** is a virtual machine — you get a full server, you install OS/runtime/code, it runs 24/7, you pay for it 24/7.

**Side by side**:
| | **EC2** | **Lambda** |
|---|---|---|
| **Model** | Virtual machine | Function-as-a-service |
| **Server management** | You manage | AWS manages (serverless) |
| **Runs when** | 24/7 (or scheduled) | Only on invocation |
| **Billing** | Per hour (even idle) | Per request + execution time (ms) |
| **Scaling** | Manual or auto-scaling groups | **Automatic**, instant |
| **Cold start** | None (always warm) | ~100ms-1s on first invocation |
| **Max duration** | Unlimited | **15 minutes per invocation** |
| **State** | Yes — disk, memory | **Stateless** between invocations |
| **Use case** | Long-running backends, DBs, custom OS | APIs, event handlers, cron, image processing |
| **OS access** | Full (Linux/Windows) | None — managed runtime |

**Lambda trigger sources** (why it fires):
- API Gateway (HTTP requests).
- S3 events (file uploaded).
- DynamoDB streams.
- SNS/SQS messages.
- CloudWatch schedules (cron).
- EventBridge.
- Application Load Balancer.

**Lambda pricing** — cheap for low traffic:
- First 1M requests/month free.
- After: $0.20 per million requests.
- Memory × duration: ~$0.0000166667 / GB-second.
- A function that runs 100ms with 256MB memory → ~$0.0000004 per invocation.

**EC2 pricing** — flat monthly:
- t3.small (2 vCPU, 2 GB RAM): ~$15/month.
- t3.medium: ~$30/month.
- Reserved instances get 30-70% discount for 1-3 year commitment.

**Break-even analysis**:
- Low/spiky traffic (< 1M req/month) → Lambda cheaper.
- Steady high traffic → EC2 or ECS cheaper (Lambda per-invocation adds up).

**When to pick Lambda**:
- Event-driven workloads (S3 uploads, SNS, cron).
- Spiky or unpredictable traffic.
- Low to moderate traffic APIs.
- Image/video processing jobs.
- Chatbots, webhooks.
- Short-lived tasks.

**When to pick EC2**:
- Persistent WebSocket connections.
- Long-running jobs (> 15 min).
- Stateful applications (in-memory caches).
- Custom OS, kernel modules.
- Predictable, high, steady traffic.
- Need full OS access.

**Hybrid — serverless containers** (ECS Fargate, App Runner):
- Containers, but AWS manages the host.
- No 15-min timeout like Lambda.
- Still auto-scales to zero (App Runner) or scales out (Fargate).
- Middle ground between EC2 and Lambda.

**Lambda limitations**:
- 15-minute max execution.
- 10 GB max memory, 6 vCPU equivalent.
- No persistent storage (use S3/DynamoDB).
- Cold starts (first invocation after idle).
- Deployment package ≤ 250 MB (unzipped) or 10 GB via container image.

**Cold starts** — the famous Lambda gotcha:
- First invocation after an idle period initializes a new container → ~100ms-2s.
- Keep-warm strategies: provisioned concurrency, scheduled pings.
- Impacts spiky workloads more than high-traffic ones.

**Node.js Lambda example**:
\`\`\`js
export const handler = async (event) => {
  const { name } = JSON.parse(event.body);
  return {
    statusCode: 200,
    body: JSON.stringify({ message: \`Hello \${name}!\` }),
  };
};
\`\`\`

**Deploy with Serverless Framework, SAM, or CDK** — IaC tools.

**Common patterns**:
- **API Gateway + Lambda + DynamoDB** — full serverless backend.
- **S3 upload → Lambda trigger → image resize**.
- **EventBridge cron → Lambda** — scheduled jobs.
- **SNS/SQS → Lambda** — async processing.`,
    hinglish: `### Fundamental farak

**EC2** = virtual machine, 24/7 chalti, tum manage karte, server hamesha on.
**Lambda** = function-as-a-service — code upload, trigger pe chalega, AWS manage karta.

### Side by side

| | **EC2** | **Lambda** |
|---|---|---|
| Model | VM | Function-as-a-service |
| Server mgmt | Tum | AWS (serverless) |
| Runs | 24/7 | Only on trigger |
| Billing | Per hour (even idle) | Per request + ms |
| Scaling | Manual/ASG | **Auto, instant** |
| Cold start | None | 100ms-1s first invocation |
| Max duration | Unlimited | **15 min per invocation** |
| State | Disk, memory | **Stateless** |
| OS access | Full | None, managed runtime |

### Lambda triggers

- **API Gateway** — HTTP
- **S3** — file upload
- **DynamoDB streams**
- **SNS/SQS** — messages
- **CloudWatch** — cron
- **EventBridge**

### Pricing

**Lambda**:
- First 1M req/month **free**
- Then $0.20 per million
- Memory × duration (very cheap)

**EC2**:
- t3.small: ~$15/month flat
- 24/7 running

### Break-even

- **Low/spiky traffic (< 1M req/month)** → Lambda cheaper
- **Steady high traffic** → EC2/ECS cheaper (Lambda per-request adds up)

### Kab Lambda pick karo

- Event-driven (S3, SNS, cron)
- Spiky traffic
- Low-moderate API traffic
- Image/video processing jobs
- Chatbots, webhooks
- Short-lived tasks

### Kab EC2 pick karo

- WebSockets (persistent connections)
- Long jobs (> 15 min)
- Stateful apps (in-memory cache)
- Custom OS, kernel modules
- Predictable high steady traffic
- Full OS access

### Hybrid — Serverless containers

- **ECS Fargate** — containers, AWS manages host
- **App Runner** — simpler, auto-scales to 0
- No 15-min timeout like Lambda
- Middle ground

### Lambda limitations

- 15 min max
- 10 GB max RAM, 6 vCPU equivalent
- No persistent storage (use S3/DynamoDB)
- Cold starts
- 250 MB deployment package (unzipped) or 10 GB via container image

### Cold starts

Idle ke baad first invocation ~100ms-2s.

**Fix**:
- **Provisioned concurrency** — always-warm instances
- **Scheduled pings** — EventBridge every 5 min
- **Avoid big dependencies** — Lambda layers
- **Containers me pre-warm**

### Lambda example

\\\`\\\`\\\`js
export const handler = async (event) => {
  const { name } = JSON.parse(event.body);
  return {
    statusCode: 200,
    body: JSON.stringify({ message: \`Hello \${name}!\` }),
  };
};
\\\`\\\`\\\`

### Deploy tools

- **Serverless Framework** — most popular
- **AWS SAM** — Amazon's own
- **AWS CDK** — IaC in code (TS/Python)
- **Terraform** — multi-cloud IaC

### Common patterns

- **API Gateway + Lambda + DynamoDB** — full serverless backend
- **S3 upload → Lambda → image resize**
- **EventBridge cron → Lambda** — scheduled
- **SNS/SQS → Lambda** — async

### Mistakes

- ❌ Lambda for long-running job (>15 min) — timeout
- ❌ Stateful Lambda — state lost between invocations
- ❌ Heavy cold-start deps (webpack bundle 50MB) — slow
- ❌ Lambda per request cost ignore — high traffic hurts
- ❌ No concurrent limit — DB connections exhaust`,
    example: `// ========== 1. Simple Lambda — API Gateway handler ==========
// handler.js
export const handler = async (event, context) => {
  // event.body is JSON string
  // event.queryStringParameters is object
  // event.pathParameters for /users/{id} etc.

  const { name } = JSON.parse(event.body ?? '{}');

  return {
    statusCode: 200,
    headers: {
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*',
    },
    body: JSON.stringify({ message: \`Hello \${name ?? 'World'}!\` }),
  };
};

// ========== 2. Serverless Framework ==========
// serverless.yml
service: my-mern-api

provider:
  name: aws
  runtime: nodejs20.x
  region: ap-south-1
  memorySize: 512
  timeout: 30
  environment:
    MONGO_URL: \${env:MONGO_URL}
    JWT_SECRET: \${env:JWT_SECRET}
  iam:
    role:
      statements:
        - Effect: Allow
          Action: s3:PutObject
          Resource: arn:aws:s3:::my-uploads/*

functions:
  api:
    handler: src/api.handler
    events:
      - httpApi:
          path: /{proxy+}
          method: ANY

  imageResize:
    handler: src/imageResize.handler
    events:
      - s3:
          bucket: my-uploads
          event: s3:ObjectCreated:*
          rules:
            - prefix: originals/

  dailyDigest:
    handler: src/digest.handler
    events:
      - schedule: cron(0 9 * * ? *)   # 9 AM daily

// Deploy: $ serverless deploy

// ========== 3. Lambda + Express (API Gateway) ==========
// npm install @vendia/serverless-express

// src/api.js
import serverlessExpress from '@vendia/serverless-express';
import express from 'express';
import { User } from './models/User.js';
import mongoose from 'mongoose';

// Reuse Mongoose connection across invocations
let conn = null;

const app = express();
app.use(express.json());

app.get('/users', async (req, res) => {
  if (!conn) conn = await mongoose.connect(process.env.MONGO_URL);
  const users = await User.find();
  res.json(users);
});

app.post('/users', async (req, res) => {
  if (!conn) conn = await mongoose.connect(process.env.MONGO_URL);
  const user = await User.create(req.body);
  res.status(201).json(user);
});

export const handler = serverlessExpress({ app });

// ========== 4. S3-triggered image resize ==========
// src/imageResize.js
import { S3Client, GetObjectCommand, PutObjectCommand } from '@aws-sdk/client-s3';
import sharp from 'sharp';

const s3 = new S3Client();

export const handler = async (event) => {
  for (const record of event.Records) {
    const bucket = record.s3.bucket.name;
    const key = decodeURIComponent(record.s3.object.key.replace(/\\+/g, ' '));

    // Skip if already a thumbnail
    if (key.startsWith('thumbnails/')) continue;

    const original = await s3.send(new GetObjectCommand({ Bucket: bucket, Key: key }));
    const buffer = Buffer.from(await original.Body.transformToByteArray());

    // Generate multiple sizes in parallel
    const sizes = [
      { suffix: 'thumb', width: 200 },
      { suffix: 'medium', width: 800 },
      { suffix: 'large', width: 1600 },
    ];

    await Promise.all(sizes.map(async ({ suffix, width }) => {
      const resized = await sharp(buffer)
        .resize(width, null, { withoutEnlargement: true })
        .webp({ quality: 85 })
        .toBuffer();

      const newKey = key.replace(/^(.*)\\.\\w+$/, \`thumbnails/\${suffix}/$1.webp\`);
      await s3.send(new PutObjectCommand({
        Bucket: bucket,
        Key: newKey,
        Body: resized,
        ContentType: 'image/webp',
      }));
    }));
  }

  return { statusCode: 200 };
};

// ========== 5. Scheduled Lambda (cron) ==========
// src/digest.js
export const handler = async () => {
  await mongoose.connect(process.env.MONGO_URL);

  const activeUsers = await User.find({ lastLogin: { $gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) } });

  await Promise.all(activeUsers.map(user => sendDailyDigest(user)));

  return { count: activeUsers.length };
};

// serverless.yml schedule:
// events:
//   - schedule: cron(0 9 * * ? *)    # 9 AM UTC every day
//   - schedule: rate(5 minutes)       # every 5 min

// ========== 6. SQS → Lambda ==========
// src/processJob.js
export const handler = async (event) => {
  for (const record of event.Records) {
    const { type, data } = JSON.parse(record.body);

    switch (type) {
      case 'send-email':
        await sendEmail(data);
        break;
      case 'process-payment':
        await processPayment(data);
        break;
    }
  }
};

// serverless.yml
// functions:
//   processJob:
//     handler: src/processJob.handler
//     reservedConcurrency: 10        # max 10 parallel invocations
//     events:
//       - sqs:
//           arn: arn:aws:sqs:ap-south-1:123:my-queue
//           batchSize: 10

// ========== 7. Cold start optimization ==========
// 1. Keep dependencies minimal
// 2. Reuse connections (declare outside handler)
// 3. Use provisioned concurrency for critical paths
// 4. Bundle with esbuild (smaller code)

// Bundled with esbuild — smaller cold start
// esbuild src/api.js --bundle --platform=node --target=node20 --outfile=dist/api.js

// Reuse DB connection across invocations
let conn = null;
export const handler = async (event) => {
  if (!conn) {
    conn = await mongoose.connect(process.env.MONGO_URL, {
      maxPoolSize: 1,          // Lambda = 1 request at a time per instance
      serverSelectionTimeoutMS: 5000,
    });
  }
  // ... handler logic
};

// Provisioned concurrency — always-warm instances
// serverless.yml
// functions:
//   api:
//     handler: src/api.handler
//     provisionedConcurrency: 5

// ========== 8. When NOT to use Lambda ==========

// ❌ WebSocket server (persistent connections)
// → Use API Gateway WebSockets + Lambda, OR ECS/EC2

// ❌ Long-running job (> 15 min)
// → Use ECS Fargate or EC2

// ❌ In-memory cache
// → Use ElastiCache (Redis)

// ❌ Heavy cold-start sensitive (login, checkout)
// → Provisioned concurrency, or EC2/ECS

// ========== 9. Cost comparison example ==========
// Scenario: 1M requests/month, 200ms avg execution, 512 MB memory
//
// Lambda:
//   requests: (1M - 1M free) * $0.20/M = $0
//   compute: 1M * 0.2s * 0.5 GB = 100,000 GB-s * $0.0000166 = $1.67
//   TOTAL: ~$2/month
//
// EC2 t3.small (if you need always-on anyway):
//   $15/month regardless of traffic
//
// For 1M req/month, Lambda is 7x cheaper.
// For 100M req/month: Lambda = ~$170, EC2 could still be $15 (if fits).

// ========== 10. Hybrid: Lambda + EC2 ==========
// Common pattern:
// - EC2 for main API (steady traffic, WebSockets)
// - Lambda for event-driven tasks (S3 processing, scheduled jobs)
// - Lambda for infrequent endpoints (admin, webhooks)
`,
  },
  {
    question: "How would you scale a MERN application to handle growth?",
    difficulty: 'Hard',
    answer: `Scaling a MERN app is layered — each layer has its own bottleneck. Attack them in order:

**1. Database — usually the first bottleneck**
- **Add indexes** — single biggest win. See earlier.
- **Query optimization** — \`.explain()\`, avoid full collection scans.
- **Projection** — \`.select('name email')\` not whole doc.
- **Connection pooling** — Mongoose \`maxPoolSize: 10\`.
- **Read replicas** — spread reads across secondaries.
- **Sharding** — partition data when one server can't hold it.
- **Archive old data** — hot/cold separation.

**2. Caching layer**
- **Redis** for session, rate limits, hot data.
- **CDN** (CloudFront/Cloudflare) for static assets.
- **Browser cache** — \`Cache-Control\` headers.
- **Query result caching** — cache expensive aggregations.
- **Application-level memoization**.

\`\`\`ts
async function getPopularPosts() {
  const cached = await redis.get('popular-posts');
  if (cached) return JSON.parse(cached);

  const posts = await Post.find({ featured: true }).lean();
  await redis.setex('popular-posts', 300, JSON.stringify(posts));
  return posts;
}
\`\`\`

**3. Horizontal backend scaling**
- Multiple Node processes / containers behind a **load balancer** (ALB, nginx).
- **Stateless servers** — session in Redis, not in-memory.
- **PM2 cluster mode** — utilize all CPU cores.
- **Auto-scaling groups** — spin up more instances on CPU/memory metrics.
- **Containers** (Docker + ECS/K8s) — faster scaling.

**4. Background job queues**
- Don't do slow work in the request path.
- **BullMQ**, **SQS**, **RabbitMQ**, **Inngest** — process async.

\`\`\`ts
// Request path — fast
app.post('/signup', async (req, res) => {
  const user = await User.create(req.body);
  await emailQueue.add('welcome', { userId: user.id });   // async
  res.status(201).json({ id: user.id });
});

// Worker (separate process)
emailQueue.process('welcome', async (job) => {
  await sendWelcomeEmail(job.data.userId);
});
\`\`\`

**5. CDN for static + images**
- CloudFront, Cloudflare, Fastly.
- Serve React build, images, fonts from edge.
- Cache API responses too (\`s-maxage\` header).

**6. Image + file optimization**
- CDN with image transformations (Cloudinary, imgix).
- Lazy loading, modern formats (WebP, AVIF).
- Signed URLs for user uploads directly to S3.

**7. Database partitioning / sharding**
When one DB can't hold your data or handle the load:
- **Shard by user ID** / tenant / region.
- Each shard holds a subset of data.
- Application routes queries to the right shard.
- MongoDB has native sharding.

**8. Microservices (when monolith hurts)**
- Split: Auth service, Orders service, Notifications service, etc.
- Each has its own DB, scale independently.
- Trade-off: more operational complexity.

**9. Monitoring + observability**
- Metrics: request rate, p95/p99 latency, error rate.
- Logs: structured, centralized (CloudWatch, Datadog, Logtail).
- Tracing: distributed trace per request.
- Alerts on SLO violations.

**10. Edge computing**
- Serve content from the edge closest to users.
- Cloudflare Workers, Vercel Edge Functions, Deno Deploy.
- Reduce round-trip latency globally.

**Prioritization — what to do first**:
1. Profile and measure — don't guess.
2. Fix slow DB queries + add indexes.
3. Add Redis caching for hot reads.
4. Horizontal scale backend (multiple instances + LB).
5. CDN for static.
6. Move slow work to queues.
7. Read replicas.
8. Sharding (last resort — complex).
9. Microservices (only if monolith really hurts).

**MERN-specific tips**:
- **MongoDB Atlas** auto-handles replica sets, scale tier up/down easily.
- **Vercel / Netlify** auto-scale frontend.
- **Serverless backend** (Lambda) scales to zero and up.
- **Mongoose \`.lean()\`** for reads — big perf win.
- **Compound indexes** following ESR.

**Signs of growing pains**:
- p95 latency rising week over week.
- CPU at 80%+ consistently.
- DB connections maxed.
- Users reporting "app is slow".
- Costs scaling faster than revenue.

**Don't over-engineer**:
- 10k DAU → monolith is fine.
- 100k DAU → start adding caching, read replicas.
- 1M DAU → serious sharding, microservices considerations.
- Most MERN apps never need microservices.

**Common anti-patterns**:
- Scaling before measuring.
- Microservices for a small team.
- Adding Redis for data that doesn't need caching.
- Horizontal scale without statelessness.
- Ignoring database — "throw more servers at it."`,
    hinglish: `### Scaling layered attack

### 1. Database — usually first bottleneck

- **Indexes add** (biggest win, usually)
- **Query optimize** — \`.explain()\`, no COLLSCAN
- **Projection** — \`.select()\` only needed fields
- **Connection pool** — \`maxPoolSize: 10\`
- **Read replicas** — reads secondaries pe spread
- **Sharding** — data one server me nahi fit
- **Archive old data** — hot/cold alag

### 2. Caching layer

- **Redis** — session, rate limits, hot data
- **CDN** — static assets (CloudFront, Cloudflare)
- **Browser cache** — \`Cache-Control\` headers
- **Query cache** — expensive aggregations

\\\`\\\`\\\`ts
async function getPopularPosts() {
  const cached = await redis.get('popular-posts');
  if (cached) return JSON.parse(cached);

  const posts = await Post.find({ featured: true }).lean();
  await redis.setex('popular-posts', 300, JSON.stringify(posts));
  return posts;
}
\\\`\\\`\\\`

### 3. Horizontal backend scaling

- Multiple Node processes/containers + **load balancer**
- **Stateless** — session Redis me, not in-memory
- **PM2 cluster mode** — all CPU cores
- **Auto-scaling** — CPU/memory metrics pe spin up
- **Containers** (Docker + ECS/K8s)

### 4. Background job queues

Request path me heavy work NAHI karo. Queue me push, worker kare.

\\\`\\\`\\\`ts
// Fast request
app.post('/signup', async (req, res) => {
  const user = await User.create(req.body);
  await emailQueue.add('welcome', { userId: user.id });
  res.status(201).json({ id: user.id });
});

// Worker (separate process)
emailQueue.process('welcome', async (job) => {
  await sendWelcomeEmail(job.data.userId);
});
\\\`\\\`\\\`

Tools: **BullMQ, SQS, RabbitMQ, Inngest, Trigger.dev**

### 5. CDN for static + images

- CloudFront, Cloudflare, Fastly
- React build, images, fonts edge se serve
- API responses bhi cache (\`s-maxage\` header)

### 6. Image optimization

- CDN with transformations (Cloudinary, imgix)
- Lazy load, WebP/AVIF
- Signed URLs direct S3 upload

### 7. Database sharding

Ek DB data nahi hold karti:
- **Shard by user ID / tenant / region**
- Har shard subset ka data
- App queries right shard pe route
- MongoDB native sharding

### 8. Microservices (jab monolith hurt kare)

- Auth service, Orders service, Notifications service alag
- Har service ka own DB
- Independent scale
- **Cost**: more operational complexity

### 9. Monitoring + observability

- **Metrics**: req rate, p95/p99 latency, error rate
- **Logs**: structured, centralized (Datadog, CloudWatch, Logtail)
- **Tracing**: distributed trace per request (OpenTelemetry)
- **Alerts** on SLO violations

### 10. Edge computing

- Cloudflare Workers, Vercel Edge Functions
- Content closest to user
- Reduce round-trip latency

### Prioritization — order

1. **Profile + measure** — don't guess
2. **Fix DB queries + indexes**
3. **Redis cache** hot reads
4. **Horizontal scale** backend
5. **CDN** static
6. **Queue** slow work
7. **Read replicas**
8. **Sharding** (last resort)
9. **Microservices** (only if really needed)

### MERN-specific tips

- **MongoDB Atlas** — replica sets automatic, scale easy
- **Vercel/Netlify** — auto-scale frontend
- **Mongoose \`.lean()\`** — big perf win reads me
- **Compound indexes** following ESR rule
- **Serverless** (Lambda) — auto-scale 0 to spike

### Scale thresholds (rough guide)

| DAU | Approach |
|---|---|
| < 10k | Monolith fine |
| 10k-100k | Caching + read replicas |
| 100k-1M | Horizontal scale, queues |
| 1M+ | Serious sharding, maybe microservices |

**Most MERN apps never need microservices.**

### Mistakes

- ❌ Scale karne se pehle measure nahi — wrong fix
- ❌ Microservices for small team — complexity nightmare
- ❌ Redis har jagah — un-needed caching
- ❌ Horizontal scale without stateless
- ❌ "More servers" DB ignore karke — bottleneck wahi
- ❌ Premature sharding — hard to undo`,
    example: `// ========== 1. DB optimization — compound index ==========
// Posts: queried by userId, filtered by status, sorted by createdAt
const PostSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  status: { type: String, enum: ['draft', 'published'] },
  createdAt: { type: Date, default: Date.now },
});

// ESR: Equality (userId, status), Sort (createdAt)
PostSchema.index({ userId: 1, status: 1, createdAt: -1 });

// Fast query — uses index
const posts = await Post.find({ userId, status: 'published' })
  .sort({ createdAt: -1 })
  .limit(20)
  .lean();   // .lean() = skip Mongoose doc wrap, 3-5x faster

// ========== 2. Redis caching layer ==========
// lib/cache.js
export async function getCached(key, ttl, fetcher) {
  const cached = await redis.get(key);
  if (cached) return JSON.parse(cached);

  const value = await fetcher();
  await redis.setex(key, ttl, JSON.stringify(value));
  return value;
}

// Cache popular posts for 5 min
const posts = await getCached('popular-posts', 300, async () => {
  return Post.find({ featured: true })
    .sort({ views: -1 })
    .limit(10)
    .populate('authorId', 'name')
    .lean();
});

// Invalidate on update
async function updatePost(id, data) {
  const post = await Post.findByIdAndUpdate(id, data);
  if (post.featured) await redis.del('popular-posts');
  return post;
}

// ========== 3. Stateless backend + Redis sessions ==========
// Multiple backend instances share sessions via Redis
import session from 'express-session';
import RedisStore from 'connect-redis';

app.use(session({
  store: new RedisStore({ client: redis }),
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  cookie: {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    maxAge: 24 * 60 * 60 * 1000,
  },
}));

// Any backend instance can handle any user — no sticky sessions needed

// ========== 4. PM2 cluster mode ==========
// pm2 start app.js -i max       # one worker per CPU core
// pm2 start app.js -i 4         # 4 workers

// ecosystem.config.js
module.exports = {
  apps: [{
    name: 'api',
    script: './dist/server.js',
    instances: 'max',
    exec_mode: 'cluster',
    env: {
      NODE_ENV: 'production',
    },
    max_memory_restart: '500M',
  }],
};

// pm2 start ecosystem.config.js

// ========== 5. Background job queue with BullMQ ==========
// backend/lib/queue.js
import { Queue, Worker } from 'bullmq';
import { redis } from './redis.js';

export const emailQueue = new Queue('emails', { connection: redis });
export const imageQueue = new Queue('images', { connection: redis });

// Add jobs from request handler (fast)
router.post('/upload', authenticate, async (req, res) => {
  const file = req.file;
  const upload = await Upload.create({ userId: req.user.sub, filename: file.filename });

  // Push to queue — don't block response
  await imageQueue.add('resize', { uploadId: upload._id });

  res.status(201).json({ uploadId: upload._id });
});

// Worker process (run separately: $ node worker.js)
new Worker('images', async (job) => {
  if (job.name === 'resize') {
    await resizeImage(job.data.uploadId);
  }
}, { connection: redis, concurrency: 5 });

// ========== 6. Read replica (Mongoose) ==========
// Separate connections for read and write
const dbRead = mongoose.createConnection(process.env.MONGO_READ_URL, {
  readPreference: 'secondaryPreferred',
});
const dbWrite = mongoose.createConnection(process.env.MONGO_WRITE_URL);

// Reads
const UserRead = dbRead.model('User', UserSchema);
const users = await UserRead.find().lean();

// Writes
const UserWrite = dbWrite.model('User', UserSchema);
await UserWrite.create({ email: 'new@user.com' });

// Note: brief replication lag — read-after-write should use primary
const freshUser = await UserWrite.findById(id);   // force primary

// ========== 7. CDN for static + API responses ==========
// Serve API responses with caching headers
app.get('/api/products', async (req, res) => {
  const products = await Product.find({ active: true }).lean();

  res.set({
    'Cache-Control': 'public, max-age=60, s-maxage=300, stale-while-revalidate=86400',
  });
  res.json(products);
});

// Static assets with long cache (hash in filename)
app.use('/assets', express.static('dist/assets', {
  maxAge: '1y',
  immutable: true,
}));

// Vite/Webpack automatically hashes filenames — safe to cache forever

// ========== 8. Horizontal scaling with Docker ==========
// docker-compose.yml for local dev
version: '3.8'
services:
  web:
    build: .
    ports: ["3000:3000"]
    deploy:
      replicas: 4
    environment:
      - MONGO_URL=\${MONGO_URL}
      - REDIS_URL=redis://redis:6379
    depends_on: [mongo, redis]

  nginx:
    image: nginx:alpine
    ports: ["80:80"]
    volumes:
      - ./nginx.conf:/etc/nginx/nginx.conf
    depends_on: [web]

  mongo:
    image: mongo:7
  redis:
    image: redis:7

# nginx.conf — load balance across backend replicas
upstream app {
  least_conn;
  server web:3000;
}

# Deploy with Docker Swarm or Kubernetes for production

// ========== 9. Mongoose connection pool ==========
await mongoose.connect(process.env.MONGO_URL, {
  maxPoolSize: 10,                        // 10 connections per instance
  serverSelectionTimeoutMS: 5000,
  socketTimeoutMS: 45000,
  retryWrites: true,
});

// With 4 backend instances × 10 pool size = 40 concurrent connections
// Make sure DB max_connections >= total

// ========== 10. Monitoring — key metrics ==========
import pino from 'pino';
import pinoHttp from 'pino-http';

const logger = pino({
  level: 'info',
  formatters: { level: (label) => ({ level: label }) },
});

app.use(pinoHttp({
  logger,
  customLogLevel: (req, res, err) => {
    if (res.statusCode >= 500 || err) return 'error';
    if (res.statusCode >= 400) return 'warn';
    return 'info';
  },
}));

// Prometheus metrics
import { collectDefaultMetrics, Counter, Histogram, register } from 'prom-client';
collectDefaultMetrics();

const httpRequests = new Counter({
  name: 'http_requests_total',
  help: 'Total HTTP requests',
  labelNames: ['method', 'route', 'status'],
});

const httpDuration = new Histogram({
  name: 'http_request_duration_seconds',
  help: 'Request duration',
  labelNames: ['method', 'route'],
  buckets: [0.01, 0.05, 0.1, 0.5, 1, 2, 5],
});

app.use((req, res, next) => {
  const end = httpDuration.startTimer({ method: req.method, route: req.path });
  res.on('finish', () => {
    end();
    httpRequests.inc({ method: req.method, route: req.path, status: res.statusCode });
  });
  next();
});

app.get('/metrics', async (req, res) => {
  res.set('Content-Type', register.contentType);
  res.end(await register.metrics());
});

// ========== 11. Autoscaling example (AWS ECS) ==========
// Via Terraform / CDK, scale ECS service based on CPU
// resource "aws_appautoscaling_policy" "api_cpu" {
//   policy_type = "TargetTrackingScaling"
//   target_tracking_scaling_policy_configuration {
//     target_value = 60.0
//     predefined_metric_specification {
//       predefined_metric_type = "ECSServiceAverageCPUUtilization"
//     }
//   }
// }
// Automatically adds containers when CPU > 60%

// ========== 12. Summary — scaling cheat sheet ==========
// Starting app:
//   - Mongoose with indexes
//   - Simple cache for hot reads
//   - Monitor response times

// Growing (10k+ DAU):
//   - Redis for sessions + cache
//   - Multiple backend instances + LB
//   - CDN for frontend
//   - Background queues for slow work

// Scaling further (100k+ DAU):
//   - Read replicas
//   - Compound indexes everywhere
//   - Database query audits
//   - Observability stack

// Enterprise scale (1M+ DAU):
//   - Sharded databases
//   - Possibly microservices
//   - Multi-region
//   - Edge computing
`,
  },
  {
    question: "How would you design a login system for millions of users?",
    difficulty: 'Hard',
    answer: `A login system for millions of users needs **security, scale, and reliability** all together. Here's the architecture.

**Core components**:

**1. Authentication service** — dedicated, stateless, horizontally scalable:
- Exposes \`/signup\`, \`/login\`, \`/refresh\`, \`/logout\`, \`/verify\`, \`/reset-password\`.
- Behind a load balancer.
- Multiple replicas across availability zones.

**2. User store** (MongoDB / PostgreSQL):
- Indexes on \`email\` (unique), \`phone\` (unique).
- Partition/shard by user ID if truly huge.
- Separate collection for sensitive data (hashed passwords).

**3. Password hashing**:
- **bcrypt** or **argon2** (preferred, stronger).
- Cost factor ≥ 10 (bcrypt) or sensible memory/time (argon2).

**4. Token strategy** — JWT + refresh tokens:
- **Access token** — JWT, 15 min expiry, in \`HttpOnly\` cookie.
- **Refresh token** — long-lived (7-30 days), DB-backed, rotate on use.
- Detect refresh token reuse → revoke entire token family (theft alert).

**5. Session cache** — Redis:
- Store refresh token \`jti\` for revocation checks.
- Store blacklist (revoked access tokens if needed).
- Short-lived caches of user data.

**6. Rate limiting**:
- Per-IP for \`/login\` (e.g., 5 attempts per 15 min).
- Per-email for \`/login\` (prevent attacker enumerating).
- Per-IP for \`/signup\`.
- Per-IP for \`/password-reset\`.

**7. Email + SMS service** — SES, Twilio, SendGrid:
- Verification emails.
- Password reset links.
- 2FA codes.

**8. Multi-factor authentication (MFA)**:
- TOTP (Google Authenticator).
- SMS OTP.
- Email magic links.
- WebAuthn / passkeys (modern).

**9. Social auth** — OAuth / OIDC:
- Google, GitHub, Apple sign-in.
- Via Passport.js or Auth.js (NextAuth).

**10. Observability**:
- Metrics: logins/sec, failures, 2FA usage.
- Logs: structured auth events (login, failure, lockout).
- Alerts: brute force, anomaly, geo spike.

**High-level architecture**:
\`\`\`
                    [Cloudflare / WAF / DDoS]
                              ↓
                    [Load Balancer (ALB)]
                              ↓
          ┌──────────────────┼──────────────────┐
     [Auth svc]        [Auth svc]        [Auth svc]
          │                  │                  │
          └──────┬───────────┼──────────┬───────┘
                 ↓           ↓          ↓
          [MongoDB Replica Set]     [Redis cluster]
                 │
          [Secrets Manager]       [SES / Twilio]
\`\`\`

**Flow for login**:
1. User submits email + password + (optional MFA code).
2. Rate-limit checked.
3. User lookup (indexed by email).
4. Password verified with bcrypt.
5. MFA verified (if enabled).
6. Access token + refresh token issued.
7. Refresh token stored in DB + Redis for quick revocation check.
8. Audit log entry.

**Security hardening**:
- HTTPS only.
- Strong password policy (length + complexity, HaveIBeenPwned check).
- Account lockout after N failures.
- Device fingerprinting (log unusual devices).
- Suspicious login detection (geo-IP anomaly).
- Session binding to IP/UA (optional, trade-off UX).
- CAPTCHA after multiple failures.
- Email on new device login.
- Prevent user enumeration — same error for "wrong email" and "wrong password".

**Scaling techniques**:
- Stateless auth servers → horizontal scale.
- DB read replicas for \`/me\`-style lookups.
- Redis cluster for session state.
- Rate limit at edge (Cloudflare) + per-user at app.
- Geo-distributed auth (multi-region → regional endpoints).

**Compliance**:
- GDPR — data deletion on request.
- CCPA, HIPAA (if applicable).
- Audit trail of auth events.
- Password breach notification.

**Build vs buy**:
- **Build**: full control, no vendor lock, moderate effort.
- **Buy**: Auth0, Clerk, Supabase Auth, Firebase Auth, AWS Cognito — faster MVP, less maintenance, costs scale with users.

**Pragmatic architecture for different scales**:
- **Startup (< 10k users)**: monolith + JWT + MongoDB + Redis.
- **Growth (100k users)**: dedicated auth service, read replicas, 2FA, audit logs.
- **Enterprise (millions)**: multi-region, dedicated auth team, SOC2/ISO, SSO, SCIM.

**Common pitfalls**:
- Password in plaintext or weak hash (MD5/SHA-1).
- JWTs in \`localStorage\` → XSS steals.
- No MFA option.
- No account recovery flow.
- Session fixation vulnerabilities.
- Not rotating refresh tokens.
- Not revoking on logout.
- Weak rate limiting.`,
    hinglish: `### Components (millions-ready)

**1. Auth service** — stateless, horizontally scalable, load balancer ke peeche
- \`/signup\`, \`/login\`, \`/refresh\`, \`/logout\`, \`/verify\`, \`/reset-password\`

**2. User store** — MongoDB/Postgres
- \`email\` unique index
- Sharded by user ID (very large scale)
- Sensitive data alag collection

**3. Password hashing** — **bcrypt** (cost ≥ 10) ya **argon2**

**4. Tokens — access + refresh**
- Access: JWT, 15 min, HttpOnly cookie
- Refresh: long-lived (7-30 days), **DB + Redis**, rotate on use
- **Reuse detection** → whole family revoke

**5. Redis** — session cache, refresh jti lookup, blacklist

**6. Rate limiting**
- Per-IP \`/login\` — 5/15min
- Per-email \`/login\` — prevent enumeration
- Per-IP \`/signup\`, \`/reset\`

**7. Email/SMS** — SES, Twilio, SendGrid (verification, reset, 2FA)

**8. MFA**
- TOTP (Google Authenticator)
- SMS OTP
- Email magic links
- **WebAuthn / passkeys** (modern, best)

**9. Social auth** — OAuth/OIDC (Google, GitHub, Apple) via Passport.js / Auth.js

**10. Observability**
- Metrics: logins/sec, failures, 2FA usage
- Logs: structured auth events
- Alerts: brute force, geo spike, anomaly

### High-level architecture

\\\`\\\`\\\`
      [Cloudflare / WAF / DDoS]
                ↓
      [Load Balancer (ALB)]
                ↓
    [Auth svc] [Auth svc] [Auth svc]
                ↓               ↓
  [MongoDB Replica Set]   [Redis cluster]
                │
  [Secrets Manager]  [SES / Twilio]
\\\`\\\`\\\`

### Login flow

1. Email + password + (MFA code)
2. **Rate-limit check**
3. User lookup (email indexed)
4. Password verify (bcrypt compare)
5. MFA verify (if enabled)
6. Access + refresh token issue
7. Refresh token DB + Redis me
8. **Audit log** entry
9. Response + cookies

### Security hardening

- ✅ HTTPS only
- ✅ Strong password + HaveIBeenPwned check
- ✅ Account lockout after N failures
- ✅ Device fingerprint, suspicious login detect
- ✅ Session bind IP/UA (optional)
- ✅ CAPTCHA after N failures
- ✅ Email on new device login
- ✅ **No enumeration** — same error "wrong email/password"

### Scaling techniques

- **Stateless auth servers** → horizontal scale
- **Read replicas** reads ke liye
- **Redis cluster** session state
- **Edge rate limiting** (Cloudflare)
- **Multi-region** (geo-distributed auth)

### Compliance

- GDPR — delete-on-request
- Audit trail of auth events
- Password breach notification

### Build vs buy

| Build karo | Buy karo |
|---|---|
| Full control, no vendor lock, moderate effort | Faster MVP, less maintenance, cost scales with users |
| JWT + Mongoose + bcrypt | Auth0, Clerk, Supabase, Firebase, Cognito |

### Scale-wise architecture

| Scale | Architecture |
|---|---|
| < 10k users | Monolith + JWT + Mongo + Redis |
| 100k users | Dedicated auth service, read replicas, 2FA, audit |
| Millions | Multi-region, auth team, SOC2/ISO, SSO/SCIM |

### Mistakes

- ❌ Plaintext passwords
- ❌ MD5/SHA-1 hash
- ❌ JWT \`localStorage\` — XSS theft
- ❌ No MFA option
- ❌ No recovery flow
- ❌ Weak rate limit
- ❌ Logout pe DB me refresh token delete nahi
- ❌ User enumeration error messages`,
    example: `// ========== 1. High-level design ==========
// Load Balancer (ALB) → Auth Service (multiple instances) → MongoDB + Redis + SES

// Auth service is stateless — any instance can handle any request
// Session state lives in Redis

// ========== 2. User model (Mongoose) ==========
// models/User.js
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const UserSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true, lowercase: true, trim: true, index: true },
  phone: { type: String, unique: true, sparse: true },
  passwordHash: { type: String, required: true, select: false },
  name: { type: String, required: true },
  emailVerified: { type: Boolean, default: false },
  emailVerifyToken: { type: String, select: false },
  passwordResetToken: { type: String, select: false },
  passwordResetExpires: { type: Date, select: false },
  mfa: {
    enabled: { type: Boolean, default: false },
    secret: { type: String, select: false },
  },
  failedLoginAttempts: { type: Number, default: 0 },
  lockUntil: { type: Date },
  lastLogin: Date,
  loginHistory: [{
    at: Date,
    ip: String,
    userAgent: String,
    success: Boolean,
  }],
  createdAt: { type: Date, default: Date.now },
}, { timestamps: true });

UserSchema.index({ createdAt: -1 });

UserSchema.pre('save', async function (next) {
  if (this.isModified('passwordHash') && !this.passwordHash.startsWith('$2')) {
    this.passwordHash = await bcrypt.hash(this.passwordHash, 10);
  }
  next();
});

UserSchema.methods.comparePassword = function (plain) {
  return bcrypt.compare(plain, this.passwordHash);
};

UserSchema.methods.isLocked = function () {
  return this.lockUntil && this.lockUntil > new Date();
};

export const User = mongoose.model('User', UserSchema);

// ========== 3. Refresh token model ==========
// models/RefreshToken.js
const RefreshTokenSchema = new mongoose.Schema({
  jti: { type: String, required: true, unique: true, index: true },
  familyId: { type: String, required: true, index: true },
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  issuedAt: { type: Date, default: Date.now },
  expiresAt: { type: Date, required: true },
  used: { type: Boolean, default: false },
  revokedReason: String,
  userAgent: String,
  ip: String,
}, { timestamps: true });

RefreshTokenSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });   // auto-cleanup
export const RefreshToken = mongoose.model('RefreshToken', RefreshTokenSchema);

// ========== 4. Login route (with rate limiting + lockout) ==========
import rateLimit from 'express-rate-limit';
import RedisStore from 'rate-limit-redis';

const loginLimiter = rateLimit({
  store: new RedisStore({
    sendCommand: (...args) => redis.call(...args),
  }),
  windowMs: 15 * 60 * 1000,
  max: 5,
  keyGenerator: (req) => \`\${req.ip}:\${req.body.email}\`,
  message: { error: 'Too many login attempts' },
  skipSuccessfulRequests: true,
});

router.post('/login', loginLimiter, async (req, res) => {
  const { email, password, mfaCode } = req.body;

  const user = await User.findOne({ email }).select('+passwordHash +mfa.secret');

  // Generic error — don't reveal whether email exists
  if (!user || user.isLocked()) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }

  const passwordOk = await user.comparePassword(password);

  if (!passwordOk) {
    user.failedLoginAttempts += 1;
    if (user.failedLoginAttempts >= 10) {
      user.lockUntil = new Date(Date.now() + 15 * 60 * 1000);
    }
    await user.save();
    await logAuthEvent(user, req, 'failure');
    return res.status(401).json({ error: 'Invalid credentials' });
  }

  // MFA
  if (user.mfa.enabled) {
    if (!mfaCode) return res.status(401).json({ error: 'MFA required', mfaRequired: true });

    const valid = verifyTOTP(user.mfa.secret, mfaCode);
    if (!valid) return res.status(401).json({ error: 'Invalid MFA code' });
  }

  // Success — reset failed attempts
  user.failedLoginAttempts = 0;
  user.lockUntil = undefined;
  user.lastLogin = new Date();
  await user.save();

  await logAuthEvent(user, req, 'success');

  // Issue tokens
  const familyId = crypto.randomUUID();
  const accessToken = issueAccessToken(user._id, { role: user.role });
  const refreshToken = await issueRefreshToken(user._id, familyId, req);

  setAuthCookies(res, accessToken, refreshToken);

  res.json({ id: user._id, email: user.email, name: user.name });
});

async function logAuthEvent(user, req, result) {
  user.loginHistory.unshift({
    at: new Date(),
    ip: req.ip,
    userAgent: req.headers['user-agent'],
    success: result === 'success',
  });
  user.loginHistory = user.loginHistory.slice(0, 20);   // keep last 20
  await user.save();
}

// ========== 5. Signup with email verification ==========
router.post('/signup', signupLimiter, async (req, res) => {
  const { email, password, name } = req.body;

  // Validate password strength
  if (!isStrongPassword(password)) {
    return res.status(400).json({ error: 'Password too weak' });
  }

  // Check HaveIBeenPwned (optional)
  if (await isPwnedPassword(password)) {
    return res.status(400).json({ error: 'Password found in a breach' });
  }

  const existing = await User.findOne({ email });
  if (existing) {
    // Don't reveal — send email that "if account exists, verification was sent"
    return res.json({ ok: true });
  }

  const emailVerifyToken = crypto.randomBytes(32).toString('hex');

  await User.create({
    email,
    passwordHash: password,   // pre-save hook hashes
    name,
    emailVerifyToken,
  });

  await sendVerificationEmail(email, emailVerifyToken);

  res.status(201).json({ ok: true });
});

// ========== 6. Email verification ==========
router.get('/verify-email', async (req, res) => {
  const { token } = req.query;

  const user = await User.findOne({ emailVerifyToken: token });
  if (!user) return res.status(400).json({ error: 'Invalid or expired token' });

  user.emailVerified = true;
  user.emailVerifyToken = undefined;
  await user.save();

  res.redirect('/login?verified=true');
});

// ========== 7. Password reset ==========
router.post('/forgot-password', resetLimiter, async (req, res) => {
  const { email } = req.body;
  const user = await User.findOne({ email });

  if (user) {
    const token = crypto.randomBytes(32).toString('hex');
    user.passwordResetToken = token;
    user.passwordResetExpires = new Date(Date.now() + 15 * 60 * 1000);
    await user.save();

    await sendPasswordResetEmail(email, token);
  }

  // Always return success — don't reveal if email exists
  res.json({ ok: true });
});

router.post('/reset-password', async (req, res) => {
  const { token, newPassword } = req.body;

  const user = await User.findOne({
    passwordResetToken: token,
    passwordResetExpires: { $gt: new Date() },
  });

  if (!user) return res.status(400).json({ error: 'Invalid or expired token' });

  user.passwordHash = newPassword;   // pre-save hook hashes
  user.passwordResetToken = undefined;
  user.passwordResetExpires = undefined;
  await user.save();

  // Revoke all existing sessions
  await RefreshToken.deleteMany({ userId: user._id });

  res.json({ ok: true });
});

// ========== 8. MFA (TOTP) setup ==========
import speakeasy from 'speakeasy';
import QRCode from 'qrcode';

router.post('/mfa/setup', authenticate, async (req, res) => {
  const user = await User.findById(req.user.sub);

  const secret = speakeasy.generateSecret({
    name: \`MyApp (\${user.email})\`,
    length: 32,
  });

  user.mfa.secret = secret.base32;
  await user.save();

  const qrDataUrl = await QRCode.toDataURL(secret.otpauth_url);

  res.json({ secret: secret.base32, qrDataUrl });
});

router.post('/mfa/enable', authenticate, async (req, res) => {
  const { code } = req.body;
  const user = await User.findById(req.user.sub).select('+mfa.secret');

  const valid = speakeasy.totp.verify({
    secret: user.mfa.secret,
    encoding: 'base32',
    token: code,
    window: 1,
  });

  if (!valid) return res.status(400).json({ error: 'Invalid code' });

  user.mfa.enabled = true;
  await user.save();

  res.json({ ok: true });
});

function verifyTOTP(secret, code) {
  return speakeasy.totp.verify({
    secret,
    encoding: 'base32',
    token: code,
    window: 1,
  });
}

// ========== 9. Audit log / metrics ==========
// Per-login metric for monitoring
app.post('/api/auth/login', async (req, res) => {
  // ... login logic
  authLoginCounter.inc({ result: 'success', mfa_used: user.mfa.enabled });
});

// Suspicious login detection (geo anomaly)
async function detectAnomaly(user, ip) {
  const recentLogins = user.loginHistory.slice(0, 5);
  const uniqueCountries = new Set(recentLogins.map(l => geoIP(l.ip)?.country));

  const currentCountry = geoIP(ip)?.country;
  if (uniqueCountries.size > 0 && !uniqueCountries.has(currentCountry)) {
    // Send email alert
    await sendEmail({
      to: user.email,
      subject: 'New login from unusual location',
      html: \`Login detected from \${currentCountry}. If this wasn't you, change your password immediately.\`,
    });
  }
}

// ========== 10. Scale considerations ==========
// - Stateless auth servers → scale horizontally with Load Balancer
// - Redis cluster for session state (replica for HA)
// - MongoDB replica set — reads from secondary for /me endpoints
// - CDN for static assets
// - Multiple regions with region-aware DNS
// - Edge rate limiting (Cloudflare) before reaching your origin
// - Monitor: p95 latency, error rate, login success rate
// - Alert on: brute force spike, login failure rate anomaly
`,
  },
  {
    question: "What challenges have you faced with Microservices, and how did you solve them?",
    difficulty: 'Medium',
    answer: `Microservices sound clean on paper ("small, independent services") but come with real-world pain. Interviewers want to hear which problems you've encountered and what you did about them.

**1. Inter-service communication complexity**
- **Problem**: service A needs data from B. Synchronous HTTP = tight coupling, cascading failures.
- **Solution**: event-driven communication where possible (Kafka, SNS/SQS). For sync calls: circuit breakers (Hystrix pattern, Opossum lib), timeouts, retries with backoff.

**2. Distributed transactions**
- **Problem**: "Order placed, payment charged, inventory decremented" spans 3 services. If one fails, how to rollback?
- **Solution**: **Saga pattern** — each service does its piece and publishes an event; compensation events undo on failure. Or: **outbox pattern** — write event to DB in same transaction as state change.

**3. Debugging across services**
- **Problem**: one user request touches 5 services. Where did it fail? Which service is slow?
- **Solution**: **Distributed tracing** — OpenTelemetry, Jaeger, Datadog APM. Pass a \`traceId\` through all requests. Centralized logging (Datadog, ELK) with correlation IDs.

**4. Data consistency**
- **Problem**: Order service says "placed", Inventory service hasn't decremented yet. Eventual consistency confuses users.
- **Solution**: event sourcing where possible, otherwise accept eventual consistency and design UI for it. Read-your-writes guarantees via caching.

**5. Deployment coordination**
- **Problem**: service A v2 requires service B v2's new endpoint. Deploying out of order breaks production.
- **Solution**: **Backward-compatible changes** (add before remove). Versioned APIs. Feature flags. Contract tests (Pact).

**6. Service discovery**
- **Problem**: how does service A find service B's IP/port?
- **Solution**: service mesh (Istio, Linkerd), DNS-based discovery (Kubernetes services), or Consul / Eureka.

**7. Testing in isolation**
- **Problem**: service A depends on B, C, D. Local dev needs all of them running.
- **Solution**: **Contract testing** (Pact, Spring Cloud Contract) — each service tests against a mock defined by the consumer. **Docker Compose** for local dev. **Testcontainers** for integration tests.

**8. Monitoring + observability**
- **Problem**: metrics scattered across services. "The whole system is slow" — where?
- **Solution**: centralized metrics (Prometheus + Grafana), logs (Loki/ELK), traces (Jaeger/Tempo). Standardize log format across services. SLIs/SLOs per service.

**9. Security between services**
- **Problem**: trust boundary — can any service call any other?
- **Solution**: mutual TLS (mTLS), service mesh enforces, JWT with service claims, API gateway for external traffic.

**10. Shared libraries / code duplication**
- **Problem**: auth logic duplicated across services, or a shared lib creates coupling.
- **Solution**: minimal shared libs (DTO types, auth validation). Avoid "god libs". Accept some duplication for autonomy.

**11. Database per service**
- **Problem**: service A's DB is in shape X, service B's is Y. Joining across is hard.
- **Solution**: embrace it. Services share data via APIs or events, not DBs. If you need to join, maybe one service should own both tables.

**12. Local development complexity**
- **Problem**: can't run 15 services on your laptop.
- **Solution**: run only what you're changing locally; use staging/dev envs for the rest. Ephemeral per-PR environments (Preview Environments).

**13. Infrastructure cost**
- **Problem**: 15 services × 3 instances × multi-region = $$.
- **Solution**: auto-scale down in off-hours. Consolidate small services if cost > benefit.

**14. Team org / Conway's Law**
- **Problem**: services mirror team structure. One team owns 10 services = overhead.
- **Solution**: 1 service per team's "problem domain", not per function. Right-size — microservices aren't always the right answer.

**Advice to share in interview**:
- Start with a **monolith**. Extract services only when the monolith has clear pain (deploys scale, team size, scaling bottleneck).
- Micro**lithic** or modular monolith is often enough.
- "Microservices tax" is real — extra ops, docs, infrastructure, monitoring.
- Not every company needs microservices — know when the trade-off is worth it.

**Real-world war stories to prepare**:
- "We split user and auth too early — ended up needing to call auth from every service, became a performance bottleneck."
- "Added distributed tracing after 6 months of pain debugging across 8 services — should've done it day one."
- "Event-driven with Kafka saved us from sync HTTP cascading failures."`,
    hinglish: `### Common microservices challenges

### 1. Inter-service communication

- **Problem**: Service A → Service B sync HTTP call → cascading failure
- **Solution**: **Event-driven** (Kafka, SNS/SQS) where possible. Sync ke liye: **circuit breaker** (Opossum), timeouts, retries + backoff

### 2. Distributed transactions

- **Problem**: Order service → payment service → inventory service. Beech me fail → rollback kaise?
- **Solution**: **Saga pattern** — har service apna piece kare + event publish. Compensation events undo. Ya **outbox pattern**

### 3. Debugging across services

- **Problem**: Ek user request 5 services touch kare. Kaunsi fail? Kaunsi slow?
- **Solution**: **Distributed tracing** (OpenTelemetry, Jaeger). \`traceId\` har request me pass. Centralized logging (ELK, Datadog) correlation IDs

### 4. Data consistency

- **Problem**: Order service "placed" bole, Inventory decrement nahi. Eventual consistency confusing
- **Solution**: Event sourcing, eventual consistency UI-friendly design, read-your-writes via caching

### 5. Deployment coordination

- **Problem**: Service A v2 needs Service B v2 endpoint. Out of order deploy = broken
- **Solution**: **Backward-compatible** changes. Versioned APIs. Feature flags. **Contract tests** (Pact)

### 6. Service discovery

- **Problem**: Service A ko Service B ka IP/port kaise mile?
- **Solution**: Service mesh (Istio, Linkerd), K8s DNS, Consul/Eureka

### 7. Testing in isolation

- **Problem**: Service A → B, C, D depends. Local dev me sab chalaye?
- **Solution**: **Contract testing** (Pact). **Docker Compose** local. **Testcontainers** integration tests

### 8. Monitoring + observability

- **Problem**: Metrics scattered. "System slow" — kahan?
- **Solution**: Centralized Prometheus + Grafana, Loki/ELK logs, Jaeger traces. **Standardize log format** across services. SLIs/SLOs per service

### 9. Security between services

- **Problem**: Trust boundary — koi bhi service dusri call kare?
- **Solution**: **mTLS** (service mesh enforce), JWT service claims, API gateway external

### 10. Shared libraries

- **Problem**: Auth logic duplicated, ya shared lib creates coupling
- **Solution**: **Minimal shared libs** (types, auth validation). "God libs" avoid. Some duplication accept for autonomy

### 11. Database per service

- **Problem**: Service A DB shape X, Service B Y. Cross-join hard
- **Solution**: Embrace it. API/events se data share, not DB. Agar join zaroori → ek service dono tables own kare

### 12. Local dev complexity

- **Problem**: Laptop pe 15 services kaise chalaye?
- **Solution**: Sirf jo change kar rahe locally. **Preview environments** (per-PR ephemeral)

### 13. Infrastructure cost

- **Problem**: 15 services × 3 instances × multi-region = ₹₹₹₹
- **Solution**: Auto-scale off-hours. Small services consolidate agar cost > benefit

### 14. Team org (Conway's Law)

- **Problem**: Services mirror team structure. 1 team 10 services = overhead
- **Solution**: 1 service per team's problem domain. Right-size

### Interview advice

1. **Monolith se start** karo
2. **Extract services** jab monolith real pain de (deploys, team size, scale bottleneck)
3. **Modular monolith** usually enough
4. **Microservices tax** real — ops, docs, infra, monitoring
5. Har company ko microservices nahi chahiye

### Real war stories (prepare karo)

- "User + auth jaldi split kiya — har service se auth call → performance bottleneck"
- "Distributed tracing 6 months baad added — pehle day 1 se karna chahiye tha"
- "Kafka event-driven ne sync HTTP cascading failures bachaya"

### Mistakes

- ❌ Microservices for small team — overhead > benefit
- ❌ Tracing day 1 se nahi — debug nightmare
- ❌ Sync calls everywhere — cascading failures
- ❌ Shared DB across services — tight coupling
- ❌ Service boundaries by function (frontend/backend) instead of domain
- ❌ No contract tests — breaking changes slip`,
    example: `// ========== 1. Circuit breaker (Opossum) ==========
// npm install opossum

import CircuitBreaker from 'opossum';

const fetchUserFromAuthService = async (userId) => {
  const res = await fetch(\`http://auth-service/users/\${userId}\`, { timeout: 2000 });
  if (!res.ok) throw new Error(\`Auth service error: \${res.status}\`);
  return res.json();
};

const options = {
  timeout: 3000,                // if func takes > 3s, trigger failure
  errorThresholdPercentage: 50,  // open circuit if 50% of requests fail
  resetTimeout: 30000,            // after 30s, try one request
};

const breaker = new CircuitBreaker(fetchUserFromAuthService, options);

breaker.on('open', () => console.warn('[circuit] OPEN — auth service down'));
breaker.on('halfOpen', () => console.log('[circuit] HALF_OPEN — testing'));
breaker.on('close', () => console.log('[circuit] CLOSED — recovered'));

// Fallback — return cached data when circuit open
breaker.fallback((userId) => ({ id: userId, name: 'unknown', cached: true }));

// Usage
app.get('/profile', async (req, res) => {
  try {
    const user = await breaker.fire(req.user.sub);
    res.json(user);
  } catch (err) {
    res.status(503).json({ error: 'Service unavailable' });
  }
});

// ========== 2. Saga pattern — distributed transaction ==========
// Order service orchestrates
// order-service/sagas/placeOrder.js

async function placeOrderSaga(orderData) {
  const sagaId = crypto.randomUUID();
  const compensations = [];

  try {
    // Step 1: Create order
    const order = await Order.create({ ...orderData, status: 'pending' });
    compensations.push(() => Order.findByIdAndUpdate(order._id, { status: 'cancelled' }));

    // Step 2: Reserve inventory via event
    await publishEvent('inventory.reserve.request', {
      sagaId,
      orderId: order._id,
      items: orderData.items,
    });

    // Wait for inventory.reserved event (via message queue listener)
    // ... (handled asynchronously)

    return order;
  } catch (err) {
    // Compensate in reverse order
    for (const compensate of compensations.reverse()) {
      try {
        await compensate();
      } catch (e) {
        console.error('Compensation failed:', e);
        // Alert / retry queue
      }
    }
    throw err;
  }
}

// Event handlers for the saga
subscribeToEvent('inventory.reserved', async (event) => {
  await publishEvent('payment.charge.request', {
    sagaId: event.sagaId,
    orderId: event.orderId,
    amount: event.total,
  });
});

subscribeToEvent('payment.charged', async (event) => {
  await Order.findByIdAndUpdate(event.orderId, { status: 'paid' });
  await publishEvent('order.completed', { orderId: event.orderId });
});

subscribeToEvent('payment.failed', async (event) => {
  // Compensate: cancel order + release inventory
  await Order.findByIdAndUpdate(event.orderId, { status: 'cancelled' });
  await publishEvent('inventory.release.request', { orderId: event.orderId });
});

// ========== 3. Outbox pattern — events + DB in one transaction ==========
// Problem: DB commits, event publish fails. Lost event.
// Solution: Store event in DB in same transaction. Publisher reads from DB.

// In a Mongoose transaction:
const session = await mongoose.startSession();
session.startTransaction();

try {
  const order = await Order.create([orderData], { session });

  // Also write event to outbox
  await Outbox.create([{
    topic: 'order.created',
    payload: { orderId: order[0]._id, userId: order[0].userId },
    status: 'pending',
  }], { session });

  await session.commitTransaction();
} catch (err) {
  await session.abortTransaction();
  throw err;
} finally {
  session.endSession();
}

// Separate publisher process
async function publishOutboxEvents() {
  const pending = await Outbox.find({ status: 'pending' }).limit(100);

  for (const event of pending) {
    try {
      await kafka.publish(event.topic, event.payload);
      event.status = 'published';
      event.publishedAt = new Date();
      await event.save();
    } catch (err) {
      console.error('Publish failed:', err);
      // Retry later
    }
  }
}

setInterval(publishOutboxEvents, 1000);

// ========== 4. Distributed tracing (OpenTelemetry) ==========
// npm install @opentelemetry/api @opentelemetry/sdk-node @opentelemetry/auto-instrumentations-node

// instrumentation.js
import { NodeSDK } from '@opentelemetry/sdk-node';
import { getNodeAutoInstrumentations } from '@opentelemetry/auto-instrumentations-node';
import { OTLPTraceExporter } from '@opentelemetry/exporter-trace-otlp-http';

const sdk = new NodeSDK({
  traceExporter: new OTLPTraceExporter({
    url: 'http://jaeger:4318/v1/traces',
  }),
  serviceName: process.env.SERVICE_NAME,
  instrumentations: [getNodeAutoInstrumentations()],
});

sdk.start();

// Auto-instruments http, express, mongoose, redis
// Traces visible in Jaeger UI with full request flow across services

// ========== 5. Contract tests (Pact) ==========
// Consumer (order service)
// test/pact/auth.pact.test.js
import { PactV3 } from '@pact-foundation/pact';

const provider = new PactV3({
  consumer: 'order-service',
  provider: 'auth-service',
  dir: './pacts',
});

test('fetches user by ID', async () => {
  await provider
    .given('user 123 exists')
    .uponReceiving('a request for user 123')
    .withRequest({
      method: 'GET',
      path: '/users/123',
    })
    .willRespondWith({
      status: 200,
      body: { id: '123', name: 'Anu', email: 'anu@example.com' },
    })
    .executeTest(async (mockServer) => {
      const response = await fetch(\`\${mockServer.url}/users/123\`);
      const user = await response.json();
      expect(user.name).toBe('Anu');
    });
});

// Provider (auth service) — verify against pact
// provider-verify.js
import { Verifier } from '@pact-foundation/pact';

new Verifier({
  providerBaseUrl: 'http://localhost:3001',
  pactUrls: ['./pacts/order-service-auth-service.json'],
}).verifyProvider();

// Run in CI — breaks if provider changes contract

// ========== 6. Service mesh example (Istio) ==========
# istio-gateway.yaml
# apiVersion: networking.istio.io/v1beta1
# kind: VirtualService
# metadata:
#   name: order-service
# spec:
#   hosts: [order-service]
#   http:
#     - timeout: 10s
#       retries:
#         attempts: 3
#         perTryTimeout: 2s
#       route:
#         - destination: { host: order-service, port: { number: 3000 } }

// mTLS automatically enforced between services
// Dashboards automatic via Kiali

// ========== 7. Local dev with Docker Compose ==========
# docker-compose.yml
version: '3.8'
services:
  mongo:
    image: mongo:7
    ports: ["27017:27017"]

  redis:
    image: redis:7

  auth-service:
    build: ./auth-service
    environment:
      - MONGO_URL=mongodb://mongo:27017/auth
      - REDIS_URL=redis://redis:6379
    depends_on: [mongo, redis]

  order-service:
    build: ./order-service
    environment:
      - MONGO_URL=mongodb://mongo:27017/orders
      - AUTH_SERVICE_URL=http://auth-service:3001
    depends_on: [auth-service]

  # ... other services

# docker-compose up — all services locally

// ========== 8. Standardized logging ==========
// Every service uses same format
import pino from 'pino';

const logger = pino({
  level: process.env.LOG_LEVEL ?? 'info',
  base: {
    service: process.env.SERVICE_NAME,
    version: process.env.APP_VERSION,
    env: process.env.NODE_ENV,
  },
  formatters: {
    level(label) { return { level: label }; },
  },
});

logger.info({
  traceId: req.traceId,
  userId: req.user?.sub,
  event: 'order.created',
  orderId: order._id,
}, 'Order created');

// All services push to centralized Loki/ELK
// Dashboards query by service, traceId, userId

// ========== Summary — microservices decision checklist ==========
// Only go microservices if:
// 1. Team > 50 engineers
// 2. Deploys need to be independent (one team shouldn't block another)
// 3. Monolith has real scaling pain (specific module hot)
// 4. Clear domain boundaries (not just "frontend/backend")
// 5. Ops team can handle monitoring/tracing/deployment infra

// Otherwise: modular monolith with clear boundaries
`,
  },
  {
    question: "What are the most important things to check before deploying to production?",
    difficulty: 'Medium',
    answer: `A production deployment checklist saves you from 3 AM pages. Here's what to verify, grouped by category.

**🔒 Security**
- [ ] HTTPS enforced (TLS cert valid, no HTTP).
- [ ] Secrets in env vars / Secrets Manager, NOT in code.
- [ ] \`.env\` is in \`.gitignore\`.
- [ ] CORS configured (specific origins, not \`*\`).
- [ ] CSP headers set (Helmet).
- [ ] Rate limiting on public endpoints (login, signup).
- [ ] Authentication on protected routes.
- [ ] Authorization checks (role + ownership).
- [ ] bcrypt/argon2 for passwords (cost ≥ 10).
- [ ] JWT with strong secret (32+ chars), reasonable expiry.
- [ ] HttpOnly + Secure + SameSite cookies.
- [ ] Input validation (Zod) on all public inputs.
- [ ] \`npm audit\` clean (no high/critical vulns).
- [ ] WAF / DDoS protection (Cloudflare).

**💾 Database**
- [ ] Automated backups scheduled + tested restore.
- [ ] Indexes on frequently queried fields (ESR rule).
- [ ] Connection pooling sized for load.
- [ ] Read replicas if read-heavy.
- [ ] Monitor slow query log.
- [ ] Migrations run successfully in staging.
- [ ] Rollback plan for migrations.

**📊 Monitoring + Observability**
- [ ] Error tracking (Sentry) configured.
- [ ] Structured logging (pino) to centralized system.
- [ ] Metrics dashboard (Grafana / Datadog).
- [ ] Alerts configured (high error rate, high latency, low disk).
- [ ] Health endpoint (\`/api/health\`) returns 200 when OK.
- [ ] Uptime monitoring external (Better Uptime, Pingdom).
- [ ] Log retention policy.

**🚦 Reliability**
- [ ] Graceful shutdown (close DB + Redis connections on SIGTERM).
- [ ] Timeouts on all external calls.
- [ ] Retries with exponential backoff.
- [ ] Circuit breaker on critical paths.
- [ ] Idempotent writes (orders, payments).
- [ ] Background job retries + dead letter queue.
- [ ] Rate limits per user + IP.

**⚡ Performance**
- [ ] Load test — can handle expected traffic?
- [ ] CDN for static assets.
- [ ] Image optimization (WebP, lazy load).
- [ ] Gzip / Brotli compression.
- [ ] Minified JS/CSS.
- [ ] Cache headers set correctly.
- [ ] Core Web Vitals checked (Lighthouse).
- [ ] Database queries explained + indexed.

**🧪 Testing**
- [ ] CI passed on the commit being deployed.
- [ ] Unit tests + integration tests pass.
- [ ] Critical E2E flows tested (login, signup, checkout).
- [ ] Manual smoke test in staging.
- [ ] Rollback plan tested.

**🏗️ Infrastructure**
- [ ] Multiple instances behind load balancer.
- [ ] Auto-scaling configured.
- [ ] Multi-AZ deployment.
- [ ] Disaster recovery plan (backups, failover).
- [ ] Capacity planning (CPU, memory, disk).
- [ ] DNS TTL appropriate for failover speed.
- [ ] CDN cache purge documented.

**📧 Business**
- [ ] Email deliverability (SPF, DKIM, DMARC configured).
- [ ] Payment provider (Stripe, Razorpay) in live mode with webhooks.
- [ ] Legal docs live (Terms, Privacy Policy).
- [ ] Customer support channel ready.
- [ ] Compliance (GDPR, PCI if relevant).

**👥 Team**
- [ ] On-call schedule set.
- [ ] Runbooks for common incidents.
- [ ] Deployment communication plan.
- [ ] Post-mortem template ready.

**🔄 Rollback**
- [ ] Previous version tagged and ready to redeploy.
- [ ] Database migration rollback steps documented.
- [ ] Feature flag to disable new features quickly.
- [ ] Known rollback time < 5 min.

**Pre-deploy specific checklist**:
- [ ] Changelog updated.
- [ ] Documentation updated.
- [ ] Deploy to staging first.
- [ ] Verified in staging.
- [ ] Deploy during low-traffic window (if risky).
- [ ] Deploy announcement in team chat.
- [ ] Watch monitoring dashboards for 15-30 min post-deploy.

**Post-deploy**:
- [ ] Smoke test production (login, create order, etc.).
- [ ] Monitor error rates for 1 hour.
- [ ] Check CPU/memory of new version.
- [ ] Verify key flows work.
- [ ] Update deploy log.

**Red flags that mean "don't deploy now"**:
- 🚨 CI failing.
- 🚨 Known high-severity bug unfixed.
- 🚨 On-call person unavailable.
- 🚨 Late Friday (industry joke, but real risk — no one around for a weekend outage).
- 🚨 During major event (holiday sale) — change freeze.
- 🚨 Last commit to \`main\` was 30 seconds ago (let it bake).

**Tips**:
- **Deploy small, deploy often** — small changes = small blast radius.
- **Feature flags** — ship code dark, enable per % of users.
- **Blue-green / canary** — switch traffic gradually.
- **Change freeze** before holidays.
- **Post-mortem** after incidents, no blame.`,
    hinglish: `### Pre-deploy checklist — categories

### 🔒 Security
- [ ] HTTPS enforced (TLS valid)
- [ ] Secrets env vars me, code me nahi
- [ ] \`.env\` \`.gitignore\` me
- [ ] CORS specific origins (not \`*\`)
- [ ] CSP headers (Helmet)
- [ ] Rate limiting login/signup pe
- [ ] Auth protected routes pe
- [ ] Authorization checks (role + ownership)
- [ ] bcrypt/argon2 passwords (cost ≥ 10)
- [ ] JWT strong secret (32+ chars)
- [ ] HttpOnly + Secure + SameSite cookies
- [ ] Input validation Zod
- [ ] \`npm audit\` clean
- [ ] WAF / DDoS (Cloudflare)

### 💾 Database
- [ ] Automated backups + **restore tested**
- [ ] Indexes frequently queried fields pe
- [ ] Connection pool sized
- [ ] Read replicas (if read-heavy)
- [ ] Slow query log monitor
- [ ] Migrations staging me successful
- [ ] Migration rollback plan

### 📊 Monitoring
- [ ] Error tracking (Sentry)
- [ ] Structured logs (pino) centralized
- [ ] Metrics dashboard (Grafana/Datadog)
- [ ] Alerts (error rate, latency, disk)
- [ ] Health endpoint \`/api/health\`
- [ ] External uptime monitoring (Pingdom, Better Uptime)
- [ ] Log retention policy

### 🚦 Reliability
- [ ] Graceful shutdown (SIGTERM close DB/Redis)
- [ ] Timeouts external calls pe
- [ ] Retries + exponential backoff
- [ ] Circuit breaker critical paths
- [ ] **Idempotent writes** (orders, payments)
- [ ] Job retry + dead letter queue
- [ ] Rate limits per user + IP

### ⚡ Performance
- [ ] **Load test** expected traffic
- [ ] CDN static assets
- [ ] Image optimize (WebP, lazy load)
- [ ] Gzip/Brotli compression
- [ ] JS/CSS minified
- [ ] Cache headers correct
- [ ] Lighthouse CWV check
- [ ] DB queries explained + indexed

### 🧪 Testing
- [ ] CI passed on commit being deployed
- [ ] Unit + integration tests pass
- [ ] Critical E2E (login, signup, checkout)
- [ ] Staging me manual smoke test
- [ ] Rollback plan tested

### 🏗️ Infrastructure
- [ ] Multiple instances + load balancer
- [ ] Auto-scaling configured
- [ ] Multi-AZ
- [ ] DR plan (backups, failover)
- [ ] Capacity planning
- [ ] DNS TTL set for failover

### 📧 Business
- [ ] Email deliverability (SPF/DKIM/DMARC)
- [ ] Payment live mode + webhooks
- [ ] Legal docs live (Terms, Privacy)
- [ ] Customer support channel
- [ ] Compliance (GDPR, PCI)

### 👥 Team
- [ ] On-call schedule
- [ ] Runbooks for common incidents
- [ ] Deploy communication plan
- [ ] Post-mortem template

### 🔄 Rollback
- [ ] Previous version tagged
- [ ] Migration rollback steps
- [ ] Feature flag to disable quickly
- [ ] Known rollback time < 5 min

### Pre-deploy specific
- [ ] Changelog updated
- [ ] Deploy to staging first
- [ ] Deploy low-traffic window
- [ ] Team chat announcement
- [ ] Monitor 15-30 min post-deploy

### Post-deploy
- [ ] Production smoke test (login, create)
- [ ] Monitor errors 1 hour
- [ ] CPU/memory check
- [ ] Deploy log update

### Red flags — DON'T DEPLOY

- 🚨 CI failing
- 🚨 Known high-severity bug unfixed
- 🚨 On-call unavailable
- 🚨 **Friday evening** (industry joke, real risk)
- 🚨 Major event (holiday sale) — change freeze
- 🚨 Last commit 30 sec ago (let it bake)

### Best practices

- **Deploy small, deploy often** — chota change, chota blast radius
- **Feature flags** — code deploy dark, % users pe enable
- **Blue-green / canary** — gradual traffic switch
- **Change freeze** before holidays
- **Blameless post-mortem** after incidents

### Mistakes

- ❌ Checklist as mental process — doc form me rakho, team follow kare
- ❌ Backups "scheduled" but restore kabhi test nahi
- ❌ Deploy Friday night — weekend outage
- ❌ Rollback plan sirf docs me, test nahi
- ❌ Monitoring deploy ke baad dekhna start karna`,
    example: `// ========== 1. Health check endpoint ==========
// app.js
app.get('/api/health', async (req, res) => {
  const checks = {
    ok: true,
    uptime: process.uptime(),
    version: process.env.APP_VERSION ?? 'dev',
    env: process.env.NODE_ENV,
    timestamp: new Date().toISOString(),
    checks: {},
  };

  // DB check
  try {
    await mongoose.connection.db.admin().ping();
    checks.checks.db = { ok: true };
  } catch (err) {
    checks.checks.db = { ok: false, error: err.message };
    checks.ok = false;
  }

  // Redis check
  try {
    const pong = await redis.ping();
    checks.checks.redis = { ok: pong === 'PONG' };
  } catch (err) {
    checks.checks.redis = { ok: false, error: err.message };
    checks.ok = false;
  }

  res.status(checks.ok ? 200 : 503).json(checks);
});

// ========== 2. Graceful shutdown ==========
// server.js
const server = app.listen(PORT, () => console.log(\`Listening on \${PORT}\`));

async function gracefulShutdown(signal) {
  console.log(\`\${signal} received, starting graceful shutdown\`);

  // Stop accepting new requests
  server.close(() => {
    console.log('HTTP server closed');
  });

  // Finish in-flight requests
  await new Promise(r => setTimeout(r, 1000));

  // Close DB connections
  try {
    await mongoose.disconnect();
    console.log('MongoDB disconnected');
  } catch (err) {
    console.error('Mongoose close error:', err);
  }

  // Close Redis
  try {
    await redis.quit();
    console.log('Redis disconnected');
  } catch (err) {
    console.error('Redis close error:', err);
  }

  process.exit(0);
}

process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
process.on('SIGINT', () => gracefulShutdown('SIGINT'));

// Uncaught errors — log and exit
process.on('uncaughtException', (err) => {
  console.error('Uncaught exception:', err);
  // Let supervisor restart the process
  process.exit(1);
});

process.on('unhandledRejection', (reason) => {
  console.error('Unhandled rejection:', reason);
  process.exit(1);
});

// ========== 3. Load testing with k6 ==========
// k6-login.js
import http from 'k6/http';
import { sleep, check } from 'k6';

export const options = {
  scenarios: {
    login_spike: {
      executor: 'ramping-vus',
      stages: [
        { duration: '1m', target: 100 },
        { duration: '3m', target: 100 },
        { duration: '1m', target: 500 },
        { duration: '3m', target: 500 },
        { duration: '1m', target: 0 },
      ],
    },
  },
  thresholds: {
    http_req_duration: ['p(95)<500'],   // 95% of requests < 500ms
    http_req_failed: ['rate<0.01'],      // error rate < 1%
  },
};

export default function () {
  const res = http.post('https://staging.example.com/api/login', JSON.stringify({
    email: 'test@example.com',
    password: 'password123',
  }), {
    headers: { 'Content-Type': 'application/json' },
  });

  check(res, {
    'status 200': (r) => r.status === 200,
    'response time < 500ms': (r) => r.timings.duration < 500,
  });

  sleep(1);
}

// Run: $ k6 run k6-login.js

// ========== 4. Deployment script template ==========
#!/bin/bash
# deploy.sh

set -euo pipefail

VERSION=\${1:-$(git rev-parse --short HEAD)}
ENVIRONMENT=\${2:-staging}

echo "Deploying version $VERSION to $ENVIRONMENT"

# 1. Run tests
npm run test || exit 1

# 2. Build
npm run build

# 3. Check for migrations
MIGRATIONS=$(ls migrations/*.js 2>/dev/null | wc -l)
if [ "$MIGRATIONS" -gt 0 ]; then
  echo "Running migrations..."
  npm run migrate
fi

# 4. Deploy
docker build -t myapp:$VERSION .
docker push registry/myapp:$VERSION

# 5. Rolling update
kubectl set image deployment/api api=registry/myapp:$VERSION
kubectl rollout status deployment/api --timeout=5m

# 6. Health check
for i in 1 2 3 4 5; do
  if curl -f https://api.example.com/api/health; then
    echo "Health check passed"
    break
  fi
  sleep 10
done

# 7. Smoke test
npm run smoke:prod

# 8. Notify team
curl -X POST $SLACK_WEBHOOK -d '{"text":"Deploy '"$VERSION"' to '"$ENVIRONMENT"' complete"}'

echo "Deploy complete"

// ========== 5. Rollback script ==========
#!/bin/bash
# rollback.sh

PREVIOUS=\${1:-$(kubectl rollout history deployment/api | tail -2 | head -1 | awk '{print $1}')}

echo "Rolling back to revision $PREVIOUS"
kubectl rollout undo deployment/api --to-revision=$PREVIOUS
kubectl rollout status deployment/api --timeout=5m

# Health check
curl -f https://api.example.com/api/health

echo "Rollback complete"

// ========== 6. Feature flags ==========
// lib/flags.js
const flags = {
  'new-dashboard': {
    enabledForEveryone: false,
    enabledForUsers: ['user123', 'user456'],
    enabledForPercent: 10,   // 10% of users
  },
};

export function isFeatureEnabled(flagName, user) {
  const flag = flags[flagName];
  if (!flag) return false;

  if (flag.enabledForEveryone) return true;
  if (flag.enabledForUsers?.includes(user.id)) return true;

  if (flag.enabledForPercent) {
    const hash = hashUserId(user.id);
    return hash % 100 < flag.enabledForPercent;
  }

  return false;
}

// Usage
if (isFeatureEnabled('new-dashboard', user)) {
  return <NewDashboard />;
}
return <OldDashboard />;

// ========== 7. Alerting rules (Prometheus) ==========
// prometheus/alerts.yml
groups:
  - name: api
    interval: 30s
    rules:
      - alert: HighErrorRate
        expr: |
          sum(rate(http_requests_total{status=~"5.."}[5m]))
          / sum(rate(http_requests_total[5m])) > 0.01
        for: 5m
        labels:
          severity: critical
        annotations:
          summary: "Error rate > 1%"
          runbook: "https://wiki/runbooks/high-error-rate"

      - alert: HighLatency
        expr: histogram_quantile(0.95, rate(http_request_duration_seconds_bucket[5m])) > 2
        for: 10m
        labels: { severity: warning }
        annotations: { summary: "p95 latency > 2s" }

      - alert: LowDiskSpace
        expr: (node_filesystem_free_bytes / node_filesystem_size_bytes) < 0.15
        for: 5m
        labels: { severity: warning }
        annotations: { summary: "Disk space < 15% on {{ $labels.instance }}" }

// ========== 8. Runbook example ==========
// docs/runbooks/high-error-rate.md
// # Runbook: High Error Rate
//
// ## Symptoms
// - Alert: HighErrorRate firing
// - 5xx errors > 1% for 5+ minutes
//
// ## Immediate actions
// 1. Check status.example.com — any known incidents?
// 2. Check Datadog APM — which service is failing?
// 3. Check recent deploys (last 30 min)
// 4. If recent deploy, consider rollback: \`./rollback.sh\`
//
// ## Diagnosis
// - Grafana dashboard: https://grafana.example.com/d/api
// - Check logs: \`kubectl logs -l app=api --tail=100\`
// - Check DB: slow queries, connection count
// - Check Redis: memory, hit rate
//
// ## Escalation
// - If > 15 min, page CTO
// - Open incident channel #incident-YYYY-MM-DD
`,
  },

  {
    question: "Scenario: Your API is responding slowly — how do you debug it?",
    difficulty: 'Hard',
    answer: `A slow API is a systems problem — the fix is isolating **where** the time is going. Here's the structured approach.

**Step 1 — Measure, don't guess**
First question: is it all requests, some requests, or specific endpoints? Check your monitoring:
- p50, p95, p99 latency per endpoint.
- Error rate.
- Request rate (any traffic spike?).
- Timeline — when did it start?

If no monitoring: add it now (pino-http, prom-client). Flying blind is why it's taking long to debug.

**Step 2 — Rule out the obvious**
- Is one endpoint slow, or all of them? (One = that endpoint's logic. All = infra/DB.)
- Has anything changed recently? (Deploy, config, DB migration, traffic spike.)
- Are external dependencies healthy? (Third-party APIs, payment providers.)
- CPU, memory, disk I/O on the host?
- Database CPU, slow query log, active connections?

**Step 3 — Narrow down the layer**
A request flows: Client → CDN → Load Balancer → App Server → DB → App → Response.

**Add a timing middleware** to pinpoint:
\`\`\`ts
app.use((req, res, next) => {
  const start = process.hrtime.bigint();
  res.on('finish', () => {
    const durMs = Number(process.hrtime.bigint() - start) / 1e6;
    logger.info({ method: req.method, path: req.path, durMs, status: res.statusCode });
  });
  next();
});
\`\`\`

**Add database query timing**:
\`\`\`ts
mongoose.set('debug', (collectionName, methodName, ...args) => {
  const start = Date.now();
  // Mongoose logs each query — add timing if needed
});
\`\`\`

**Step 4 — Common culprits (in order of frequency)**

**🔎 Database**
- Missing index → full collection scan. Fix: \`.explain('executionStats')\`, add indexes.
- Unbounded query → fetching 100k docs. Fix: \`.limit()\`, pagination.
- N+1 queries — looping over results, hitting DB for each. Fix: \`.populate()\`, batch load, DataLoader.
- Slow aggregation — add \`$match\` early, use indexes.
- Not using \`.lean()\` → Mongoose wrapping overhead. Fix: add \`.lean()\` on read-only queries.
- Connection pool exhausted → requests wait for connection. Fix: raise \`maxPoolSize\`.

**🔎 Caching**
- Not caching hot reads → every request hits DB. Fix: add Redis cache.
- Cache invalidation too aggressive → always cold. Fix: tune TTLs.

**🔎 Network / External**
- Slow third-party API (Stripe, SMS, email). Fix: async / queue it; don't block the request.
- DNS resolution slow.
- TLS handshake overhead → use HTTP/2, keep-alive.

**🔎 Application**
- Blocking the event loop (synchronous CPU work like \`bcrypt.hashSync\`, JSON.parse of 50 MB). Fix: use async, offload to worker.
- Memory leak → GC pauses. Fix: heap snapshot (clinic.js, 0x).
- Regex catastrophic backtracking.
- Large JSON serialization.

**🔎 Infrastructure**
- CPU saturated → scale horizontally or vertically.
- Memory pressure → GC thrashing.
- Disk I/O (logs, uploads) → move to SSD / remove sync writes.
- Load balancer misconfigured → traffic unevenly distributed.

**Step 5 — Reproduce + fix**
- Load test (k6, autocannon) to reproduce.
- Profile:
  - \`node --prof app.js\` → \`node --prof-process isolate-*.log\`.
  - \`clinic doctor -- node app.js\`.
  - \`0x\` for flamegraphs.
  - Chrome DevTools attached via inspect.

**Step 6 — Validate**
After fix, re-run load test. Check that p95 improved, no regression elsewhere.

**Step 7 — Prevent regression**
- Add alert on p95 > threshold.
- Add integration test with timing assertion.
- Document in runbook.

**A debugging story example** (good to share in interviews):
> "We had a sudden slowdown on /users. Metrics showed p95 jumped from 50ms to 800ms. Checked — no deploy in 48 hours. Mongo slow query log showed scans on users collection. A new feature added filtering by \`createdAt\` without an index; a bot scraper hammered it. Added compound index on \`(status, createdAt)\`, ratelimited the endpoint, and p95 dropped to 60ms in minutes."

**What to AVOID**:
- Blindly adding more servers before measuring.
- "It's slow — must be the DB" without checking.
- Not using APM (Datadog, NewRelic, Sentry).
- Ignoring p95/p99; "average is fine" hides tail pain.

**Tools to have ready**:
- **APM**: Datadog, NewRelic, Sentry Performance, Dynatrace.
- **Mongo tools**: Compass + Performance Advisor, Atlas Query Profiler.
- **Load test**: k6, autocannon, Artillery.
- **Profile**: clinic.js, 0x, Chrome DevTools.
- **Logs**: structured (pino), centralized.`,
    hinglish: `### Slow API debugging — structured approach

### Step 1 — Measure, don't guess

- p50, p95, p99 latency per endpoint
- Error rate
- Request rate (traffic spike?)
- Timeline — kab start hua?

**No monitoring → add now** (pino-http, prom-client). Blind me time waste.

### Step 2 — Obvious check

- Ek endpoint slow ya sab? (Ek = endpoint logic. Sab = infra/DB)
- Recent change? (Deploy, config, migration, traffic spike)
- External deps healthy? (3rd party APIs, payments)
- CPU, memory, disk I/O host pe?
- DB CPU, slow query log, active connections?

### Step 3 — Layer narrow karo

Request flow: Client → CDN → LB → App → DB → App → Response

**Timing middleware** add karo:
\\\`\\\`\\\`ts
app.use((req, res, next) => {
  const start = process.hrtime.bigint();
  res.on('finish', () => {
    const durMs = Number(process.hrtime.bigint() - start) / 1e6;
    logger.info({ method: req.method, path: req.path, durMs });
  });
  next();
});
\\\`\\\`\\\`

### Step 4 — Common culprits (frequency order)

**🔎 Database** (usually top offender)
- **Missing index** → COLLSCAN. Fix: \`.explain('executionStats')\`, index add
- **Unbounded query** — 100k docs fetch. Fix: \`.limit()\`, pagination
- **N+1** — loop me DB hit har iteration. Fix: \`.populate()\`, batch, DataLoader
- **Slow aggregation** — \`$match\` early, indexes
- **\`.lean()\` nahi** — Mongoose wrapping overhead
- **Connection pool exhausted** — raise \`maxPoolSize\`

**🔎 Caching**
- Hot reads cache nahi — DB har request pe hit
- Cache invalidation aggressive — always cold

**🔎 Network / External**
- 3rd party slow (Stripe, SMS) — async queue
- DNS slow, TLS handshake — HTTP/2, keep-alive

**🔎 Application**
- **Event loop block** — sync CPU work (bcryptSync, JSON.parse 50MB). Fix: async, worker thread
- **Memory leak** → GC pauses. Fix: heap snapshot
- Regex catastrophic backtracking
- Large JSON serialization

**🔎 Infrastructure**
- CPU saturated → scale
- Memory pressure → GC thrash
- Disk I/O (logs, uploads) → SSD, remove sync
- LB misconfig → uneven distribution

### Step 5 — Reproduce + fix

- Load test (k6, autocannon) reproduce
- Profile:
  - \`node --prof app.js\`
  - \`clinic doctor\`
  - \`0x\` for flamegraphs
  - Chrome DevTools inspect

### Step 6 — Validate

Fix ke baad load test re-run. p95 improved? Regression kahin aur?

### Step 7 — Prevent regression

- p95 > threshold alert add
- Integration test with timing assertion
- Runbook document

### War story example

> "Suddenly /users slow. Metrics: p95 50ms → 800ms. No deploy 48h. Mongo slow query log me \`users\` collection pe scans. New filter \`createdAt\` without index, bot scraper hammer kar raha. Compound index \`(status, createdAt)\` add + rate limit → p95 back to 60ms minutes me."

### AVOID

- ❌ Blindly servers add bina measure
- ❌ "Slow = DB" bina check
- ❌ APM nahi (Datadog, NewRelic, Sentry)
- ❌ p95/p99 ignore — avg hides tail pain

### Tools ready rakho

- **APM**: Datadog, NewRelic, Sentry Perf
- **Mongo**: Compass + Performance Advisor, Atlas Profiler
- **Load test**: k6, autocannon, Artillery
- **Profile**: clinic.js, 0x, Chrome DevTools`,
    example: `// ========== 1. Timing middleware ==========
import pino from 'pino';
const logger = pino();

app.use((req, res, next) => {
  const start = process.hrtime.bigint();

  res.on('finish', () => {
    const durMs = Number(process.hrtime.bigint() - start) / 1e6;

    const log = {
      method: req.method,
      path: req.route?.path ?? req.path,
      status: res.statusCode,
      durMs: durMs.toFixed(1),
      userId: req.user?.sub,
    };

    if (durMs > 500) {
      logger.warn(log, 'Slow request');
    } else {
      logger.info(log);
    }
  });

  next();
});

// ========== 2. DB query timing ==========
// Mongoose — log every query duration
mongoose.set('debug', (collectionName, methodName, ...methodArgs) => {
  const start = Date.now();

  const originalCallback = methodArgs.find(a => typeof a === 'function');
  if (originalCallback) {
    const idx = methodArgs.indexOf(originalCallback);
    methodArgs[idx] = function (...results) {
      const dur = Date.now() - start;
      if (dur > 100) {
        logger.warn({ collection: collectionName, method: methodName, dur }, 'Slow query');
      }
      return originalCallback.apply(this, results);
    };
  }
});

// Or use mongoose-explain-slow npm package

// ========== 3. MongoDB slow query identification ==========
// Enable profiler
await db.setProfilingLevel(1, { slowms: 50 });

// Then query slow queries
const slowOps = await db.system.profile
  .find()
  .sort({ ts: -1 })
  .limit(10)
  .toArray();

// Or in Atlas: Profiler tab shows real-time slow ops

// Explain a specific query
const plan = await User.find({ email }).explain('executionStats');
console.log(plan.executionStats);
// Look for: stage: 'COLLSCAN' (bad), 'IXSCAN' (good)
// nReturned vs totalDocsExamined — if very different, index issues

// ========== 4. N+1 detection and fix ==========
// ❌ N+1 — one query to list posts, then N queries for authors
const posts = await Post.find().limit(50);
for (const post of posts) {
  post.author = await User.findById(post.authorId);   // 50 queries!
}

// ✓ Fix — populate (joins in Mongoose)
const posts = await Post.find()
  .populate('authorId', 'name email')
  .limit(50);

// Or with DataLoader (batching)
import DataLoader from 'dataloader';

const userLoader = new DataLoader(async (ids) => {
  const users = await User.find({ _id: { $in: ids } });
  const map = new Map(users.map(u => [u._id.toString(), u]));
  return ids.map(id => map.get(id.toString()));
});

const posts = await Post.find().limit(50);
const authors = await Promise.all(posts.map(p => userLoader.load(p.authorId)));
// One batched query instead of 50

// ========== 5. Caching hot queries ==========
import { redis } from './redis.js';

async function getPopularPosts() {
  const cached = await redis.get('popular:posts');
  if (cached) {
    logger.debug('Cache hit: popular:posts');
    return JSON.parse(cached);
  }

  logger.debug('Cache miss: popular:posts');
  const start = Date.now();
  const posts = await Post.find({ featured: true })
    .sort({ views: -1 })
    .limit(20)
    .lean();
  logger.info({ dur: Date.now() - start }, 'Popular posts fetched');

  await redis.setex('popular:posts', 300, JSON.stringify(posts));
  return posts;
}

// ========== 6. Async heavy work ==========
// ❌ Block response on slow work
app.post('/report/generate', async (req, res) => {
  const report = await generateHugeReport();   // 30 seconds
  await emailReport(report);
  res.json({ ok: true });
});

// ✓ Queue it, return immediately
app.post('/report/generate', async (req, res) => {
  const job = await reportQueue.add('generate', { userId: req.user.sub });
  res.json({ jobId: job.id });
});

// Client polls or uses WebSocket for completion

// ========== 7. Load test with autocannon ==========
// npm install -g autocannon

// Simple
// autocannon -c 100 -d 30 http://localhost:3000/api/users

// POST with body
// autocannon \\
//   -c 50 -d 10 \\
//   -m POST \\
//   -H "Content-Type: application/json" \\
//   -b '{"email":"test@test.com","password":"test123"}' \\
//   http://localhost:3000/api/login

// From Node code
import autocannon from 'autocannon';

const result = await autocannon({
  url: 'http://localhost:3000/api/users',
  connections: 100,
  duration: 30,
});

console.log(result.latency);     // avg, p99, max
console.log(result.throughput);  // req/sec

// ========== 8. Node.js profiling ==========
// 1. CPU profile with built-in
// $ node --prof app.js
// $ # hit it with load
// $ node --prof-process isolate-*.log > profile.txt

// 2. clinic.js (visual flamegraphs)
// $ npm i -g clinic
// $ clinic doctor -- node app.js
// $ # exercises app, generates HTML report

// 3. Flame graph with 0x
// $ npm i -g 0x
// $ 0x app.js

// 4. Chrome DevTools
// $ node --inspect app.js
// chrome://inspect → Open dedicated DevTools → Profiler tab

// ========== 9. APM setup (Datadog example) ==========
// npm install dd-trace

// At top of entry file — BEFORE any other import
import tracer from 'dd-trace';
tracer.init({
  service: 'mern-api',
  env: process.env.NODE_ENV,
  logInjection: true,   // adds trace IDs to logs
});

// Then your app
import express from 'express';
// ...

// Datadog dashboard shows:
// - Trace per request
// - DB query timing
// - External HTTP calls
// - Flamegraphs for slow traces

// ========== 10. Detailed trace with OpenTelemetry ==========
import { trace } from '@opentelemetry/api';
const tracer = trace.getTracer('mern-api');

app.get('/complex-endpoint', async (req, res) => {
  const span = tracer.startSpan('fetchAndProcess');

  try {
    const dataSpan = tracer.startSpan('db.fetch', { parent: span });
    const data = await Model.find();
    dataSpan.end();

    const processSpan = tracer.startSpan('processing', { parent: span });
    const result = heavyProcessing(data);
    processSpan.end();

    const cacheSpan = tracer.startSpan('cache.set', { parent: span });
    await redis.setex('result', 300, JSON.stringify(result));
    cacheSpan.end();

    res.json(result);
  } finally {
    span.end();
  }
});

// Jaeger / Tempo shows waterfall of sub-operations

// ========== 11. Memory leak detection ==========
// Heap snapshot
// $ node --inspect app.js
// chrome://inspect → Memory → Take heap snapshot
// Run load → take another → compare "Comparison" view

// Detect leak with clinic
// $ clinic heapprofiler -- node app.js

// Usually leaks come from:
// - setInterval not cleared
// - Event listeners not removed
// - Big caches without TTL / size limit
// - Closure capturing large objects

// ========== 12. Real-world debug session ==========
// Scenario: /api/dashboard went from 100ms to 3s overnight

// 1. Check metrics (Grafana)
//    p95: 100ms → 3000ms at 2026-03-05 14:00
//    Request rate: normal (no spike)

// 2. Correlate with deploy log
//    Last deploy: 48 hours ago — not related

// 3. Check MongoDB slow query log
//    Many COLLSCAN on orders collection

// 4. Explain the suspect query
//    db.orders.find({ userId: ObjectId("..."), status: "pending", createdAt: { $gte: ... } })
//    .explain() → stage: COLLSCAN, 2M docs examined

// 5. Check indexes
//    db.orders.getIndexes() → missing compound index on (userId, status, createdAt)

// 6. Add index in background
//    db.orders.createIndex(
//      { userId: 1, status: 1, createdAt: -1 },
//      { background: true }
//    )

// 7. Monitor — p95 back to 100ms within minutes

// 8. Update runbook + CI test:
//    describe('Dashboard performance', () => {
//      it('responds in < 500ms', async () => {
//        const start = Date.now();
//        await request(app).get('/api/dashboard');
//        expect(Date.now() - start).toBeLessThan(500);
//      });
//    });
`,
  },
  {
    question: "Scenario: A MongoDB query is slow — how do you find and fix the problem?",
    difficulty: 'Medium',
    answer: `A slow Mongo query is almost always missing or wrong indexes, over-fetching, or a bad query shape. Here's the diagnosis + fix flow.

**Step 1 — Find the slow query**
Options:
- **MongoDB slow query log** (profiler) — logs anything over N ms.
- **MongoDB Atlas Profiler** — UI view of slow ops.
- **APM** (Datadog, NewRelic) — annotates DB calls on request traces.
- **Mongoose debug** — logs every query (local dev).

Enable profiler:
\`\`\`js
await db.setProfilingLevel(1, { slowms: 50 });
// Now any op > 50ms is logged in system.profile collection
\`\`\`

**Step 2 — Explain the query**
\`\`\`js
const plan = await User.find({ email, status: 'active' })
  .explain('executionStats');
console.log(plan.executionStats);
\`\`\`

Look at:
- \`stage\`: **COLLSCAN** = bad (scanning every doc). **IXSCAN** = using index.
- \`nReturned\`: how many docs matched.
- \`totalDocsExamined\`: how many were scanned.
- \`executionTimeMillis\`.

**Ratio \`totalDocsExamined / nReturned\`**:
- 1:1 → perfect index use.
- 100:1 → you're reading 100 docs to return 1 — missing index or wrong one.

**Step 3 — Common causes + fixes**

**❌ Missing index**
\`\`\`js
db.users.find({ email: 'foo@example.com' });   // COLLSCAN
\`\`\`
Fix:
\`\`\`js
db.users.createIndex({ email: 1 }, { unique: true });
\`\`\`

**❌ Wrong index order** (ESR rule):
\`\`\`js
// Query filters by status, sorts by createdAt
db.orders.find({ status: 'pending' }).sort({ createdAt: -1 });

// ❌ Wrong order — index doesn't cover sort
db.orders.createIndex({ createdAt: -1, status: 1 });

// ✓ Equality then Range/Sort
db.orders.createIndex({ status: 1, createdAt: -1 });
\`\`\`

**❌ Not using index for sort** — if sort field isn't in index, Mongo does in-memory sort (slow for big results).

**❌ Overly broad query**
\`\`\`js
// Returning all 50k users
db.users.find();   // → 50k docs in memory
\`\`\`
Fix: \`.limit()\`, pagination, projection.

**❌ Projection too wide**
\`\`\`js
db.users.find({});   // returns all fields, including large arrays
\`\`\`
Fix:
\`\`\`js
db.users.find({}, { name: 1, email: 1 });   // only these fields
\`\`\`

**❌ Not using \`.lean()\`** (Mongoose)
\`\`\`js
const users = await User.find();   // slow — wraps each in Mongoose doc
const users = await User.find().lean();   // raw JS, 3-5x faster for reads
\`\`\`

**❌ Aggregation pipeline order**
\`\`\`js
// ❌ $match last — pipeline processes everything first
db.orders.aggregate([
  { $lookup: ... },
  { $group: ... },
  { $match: { status: 'paid' } },
]);

// ✓ $match first — reduces input
db.orders.aggregate([
  { $match: { status: 'paid' } },
  { $lookup: ... },
  { $group: ... },
]);
\`\`\`

**❌ \`$regex\` without anchoring**
\`\`\`js
db.users.find({ name: /anu/ });     // COLLSCAN
db.users.find({ name: /^anu/ });    // Can use index if indexed
\`\`\`

**❌ Low-cardinality field as primary filter**
\`\`\`js
// 1M docs, only 2 statuses
db.orders.find({ status: 'pending' }).sort({ createdAt: -1 });
\`\`\`
Fix: compound index (status, createdAt) — but also consider if you really need this query pattern.

**Step 4 — Index strategy**
- **Compound index** for multi-field queries.
- **Covered query** — all returned fields are in index → no doc read.
- **Partial index** — index only subset (e.g., active users).
- **TTL index** — auto-expire old docs.

**Step 5 — Rebuild / reindex**
- \`db.collection.reIndex()\` — rebuild all indexes.
- \`createIndex({...}, { background: true })\` — don't lock collection.

**Step 6 — Monitor**
- Alert on query duration p95.
- Index usage stats:
\`\`\`js
db.users.aggregate([{ $indexStats: {} }]);
// Shows how often each index is used
\`\`\`

**Step 7 — Scale up if needed**
If after optimization it's still slow:
- **Shard** the collection.
- **Read replicas** for read-heavy workloads.
- **Pre-aggregate** data (materialized views, counters).
- **Caching** — Redis for hot queries.

**Common pitfalls**:
- Adding indexes without measuring — too many indexes slow writes.
- Not using \`.explain()\` before optimizing.
- Fixing the query but ignoring the real need (do you even need to query this way?).
- Over-indexing — every write updates all indexes.

**Real-world example**:
> "Our product listing was slow — explain() showed scanning 100k docs to return 20. We had an index on \`category\` alone but queries filtered by \`category + inStock + createdAt\`. Added compound index following ESR → from 2s to 20ms."`,
    hinglish: `### Slow Mongo query — debug flow

### Step 1 — Find the slow query

- **Slow query log** (profiler): \`setProfilingLevel(1, { slowms: 50 })\`
- **Atlas Profiler** UI
- **APM** (Datadog)
- **Mongoose debug** local

### Step 2 — Explain karo

\\\`\\\`\\\`js
const plan = await User.find({ email, status: 'active' })
  .explain('executionStats');

console.log(plan.executionStats);
\\\`\\\`\\\`

**Dekho**:
- \`stage\`: **COLLSCAN** = ❌ bad. **IXSCAN** = ✓ good
- \`nReturned\`: matched docs
- \`totalDocsExamined\`: scanned docs
- \`executionTimeMillis\`

**Ratio** \`totalDocsExamined / nReturned\`:
- 1:1 → perfect
- 100:1 → 100 docs scan karke 1 return = missing index

### Step 3 — Common causes

**❌ Missing index**
\\\`\\\`\\\`js
db.users.find({ email: 'x@x.com' });   // COLLSCAN
\\\`\\\`\\\`
Fix: \`db.users.createIndex({ email: 1 }, { unique: true });\`

**❌ Wrong index order** (ESR rule):
\\\`\\\`\\\`js
// Filter: status (Equality), sort: createdAt (Sort)
// ❌ Wrong
db.orders.createIndex({ createdAt: -1, status: 1 });

// ✓ ESR order
db.orders.createIndex({ status: 1, createdAt: -1 });
\\\`\\\`\\\`

**❌ Sort field not in index** — Mongo in-memory sort (slow)

**❌ Over-broad query** — \`.find()\` without limit
Fix: \`.limit()\`, pagination

**❌ Projection wide** — unnecessary fields
Fix: \`.find({}, { name: 1, email: 1 })\`

**❌ \`.lean()\` nahi** (Mongoose)
\\\`\\\`\\\`js
await User.find();        // slow, Mongoose wrapping
await User.find().lean(); // 3-5x faster
\\\`\\\`\\\`

**❌ Aggregation order galat**
\\\`\\\`\\\`js
// ❌ $match last
[{ $lookup }, { $group }, { $match: { status: 'paid' } }]

// ✓ $match first — input reduce
[{ $match: { status: 'paid' } }, { $lookup }, { $group }]
\\\`\\\`\\\`

**❌ \`$regex\` bina anchor**
\\\`\\\`\\\`js
/anu/      // COLLSCAN
/^anu/     // Index usable
\\\`\\\`\\\`

**❌ Low-cardinality filter** (status: pending me 500k docs)
Fix: compound index + consider query pattern

### Step 4 — Index strategy

- **Compound** multi-field queries
- **Covered query** — returned fields all in index → no doc read
- **Partial** — subset only (active users)
- **TTL** — auto-expire old docs

### Step 5 — Rebuild / reindex

- \`db.coll.reIndex()\` — rebuild all
- \`createIndex({...}, { background: true })\` — no lock

### Step 6 — Monitor

Index usage stats:
\\\`\\\`\\\`js
db.users.aggregate([{ $indexStats: {} }]);
\\\`\\\`\\\`

### Step 7 — Scale (if still slow)

- **Shard** collection
- **Read replicas** read-heavy
- **Pre-aggregate** (materialized views, counters)
- **Caching** Redis hot queries

### Mistakes

- ❌ Indexes bina measure — write slow (har write update index)
- ❌ \`.explain()\` nahi — guess work
- ❌ Query fix, actual need ignore (kya zaroori hai yeh query?)
- ❌ Over-indexing — too many indexes

### Real example

> "Product listing slow. explain() → 100k scan to return 20. Index \`category\` tha, lekin query \`category + inStock + createdAt\` filter kar raha. Compound index ESR order me → 2s → 20ms."`,
    example: `// ========== 1. Enable profiler ==========
// Capture any op > 50ms
await db.command({ profile: 1, slowms: 50 });

// Read slow queries
const slow = await db.system.profile
  .find({ millis: { $gt: 100 } })
  .sort({ ts: -1 })
  .limit(20)
  .toArray();

console.log(slow);
// Shows: op, ns (collection), query, nreturned, docsExamined, millis

// ========== 2. Explain a query ==========
// Mongo shell
db.orders.find({ userId: ObjectId('...'), status: 'pending' })
  .sort({ createdAt: -1 })
  .limit(20)
  .explain('executionStats');

// Mongoose
const plan = await Order
  .find({ userId, status: 'pending' })
  .sort({ createdAt: -1 })
  .limit(20)
  .explain('executionStats');

console.log(JSON.stringify(plan, null, 2));

// Key fields:
// executionStats.executionTimeMillis: 1200    ← slow
// executionStats.totalDocsExamined: 500000     ← scanning a lot
// executionStats.nReturned: 20                  ← to return 20
// executionStats.winningPlan.stage: "COLLSCAN"  ← problem

// ========== 3. Add proper indexes ==========
// Compound index following ESR rule
// Query: find({ userId, status }).sort({ createdAt })
//   - Equality: userId, status
//   - Sort: createdAt

OrderSchema.index({ userId: 1, status: 1, createdAt: -1 });

// Now explain shows:
// stage: "IXSCAN"
// totalDocsExamined: 20  (same as nReturned)
// executionTimeMillis: 15

// ========== 4. Covered query — fastest ==========
// Query only returns fields IN the index → no document load
OrderSchema.index({ userId: 1, status: 1, createdAt: -1 });

// Covered — only indexed fields in projection
const orders = await Order
  .find({ userId, status: 'pending' })
  .select('userId status createdAt -_id')   // all in index
  .sort({ createdAt: -1 })
  .lean();

// Explain shows: IXSCAN only, no FETCH stage

// ========== 5. Partial index — index subset ==========
// Only active users get indexed
UserSchema.index(
  { email: 1 },
  { partialFilterExpression: { status: 'active' } }
);

// Smaller index, faster writes

// ========== 6. TTL index — auto-expire ==========
SessionSchema.index(
  { createdAt: 1 },
  { expireAfterSeconds: 86400 }   // 24 hours
);

// Mongo removes docs older than 24h automatically

// ========== 7. Aggregation optimization ==========
// ❌ BAD — $match after $lookup
const badPipeline = [
  { $lookup: { from: 'users', localField: 'userId', foreignField: '_id', as: 'user' } },
  { $unwind: '$user' },
  { $match: { 'user.country': 'IN' } },   // too late
];

// ✓ GOOD — $match early
const goodPipeline = [
  { $match: { createdAt: { $gte: new Date('2026-01-01') } } },
  { $lookup: {
      from: 'users',
      localField: 'userId',
      foreignField: '_id',
      as: 'user',
      pipeline: [
        { $match: { country: 'IN' } },   // filter in lookup
        { $project: { _id: 1, name: 1 } },
      ],
    }
  },
  { $unwind: '$user' },
];

// ========== 8. Projection — minimize payload ==========
// ❌ Full documents when you only need a few fields
const users = await User.find();

// ✓ Select only what you need
const users = await User.find({}, { name: 1, email: 1, avatar: 1 });

// Or exclude heavy fields
const users = await User.find({}, { settings: 0, metadata: 0 });

// ========== 9. Use .lean() for reads ==========
// Measured difference
console.time('with Mongoose');
const users1 = await User.find();
console.timeEnd('with Mongoose');   // ~150ms for 1000 docs

console.time('lean');
const users2 = await User.find().lean();
console.timeEnd('lean');   // ~40ms for 1000 docs

// Use .lean() unless you need methods / virtuals / middleware

// ========== 10. Pagination — use cursors not skip ==========
// ❌ Skip is O(skip)
const page5 = await Post.find()
  .sort({ _id: -1 })
  .skip(400)   // scans 400 docs!
  .limit(100);

// ✓ Keyset / cursor pagination — O(1)
const page1 = await Post.find().sort({ _id: -1 }).limit(100);
const lastId = page1[page1.length - 1]._id;

const page2 = await Post.find({ _id: { $lt: lastId } })
  .sort({ _id: -1 })
  .limit(100);

// ========== 11. Watch index usage ==========
// Which indexes are actually used?
const stats = await db.collection('users').aggregate([
  { $indexStats: {} }
]).toArray();

console.log(stats);
// [
//   { name: '_id_', accesses: { ops: 10000, since: ... } },
//   { name: 'email_1', accesses: { ops: 5000, ... } },
//   { name: 'unused_field_1', accesses: { ops: 0, ... } },   ← drop this
// ]

// Drop unused indexes
await User.collection.dropIndex('unused_field_1');

// ========== 12. Index build on huge collection ==========
// Never lock in production!
await User.collection.createIndex(
  { email: 1 },
  { background: true, unique: true }
);

// Atlas has "Rolling Index Build" — builds on secondaries first
// Monitor via Atlas UI

// ========== 13. Query shape vs instance ==========
// Mongo caches query plans per "query shape"
// Make sure all queries with the same shape use the same syntax
// Otherwise cached plan might be suboptimal for one

// Shape: { userId: ObjectId, status: String }
await Order.find({ userId: '123', status: 'pending' });   // same shape as →
await Order.find({ userId: '456', status: 'paid' });      // this

// Different shape: { userId: ObjectId, createdAt: { $gte: Date } }

// ========== 14. Full workflow — debug + fix ==========
// 1. Alert: /api/dashboard p95 = 3s
// 2. Check logs: "Slow query on orders collection"
// 3. Run explain in Mongoose shell / Compass
//    totalDocsExamined: 2M, nReturned: 50 → index missing
// 4. Identify query shape: { userId, status, createdAt sort }
// 5. Add compound index:
await Order.collection.createIndex(
  { userId: 1, status: 1, createdAt: -1 },
  { background: true, name: 'user_status_createdAt' }
);
// 6. Re-run explain: IXSCAN, totalDocsExamined: 50, millis: 20
// 7. Validate in prod: metric dashboard shows p95 back to 50ms
// 8. Document in runbook + add integration test with timing assertion
`,
  },
  {
    question: "Scenario: A user reports they can see another user's data — how do you handle it?",
    difficulty: 'Hard',
    answer: `This is a **broken authorization bug** — one of the OWASP Top 10 ("Broken Access Control"). Treat it as a **critical security incident**. Here's the playbook.

**Minute 0-5 — Confirm + contain**
1. Take the report seriously — don't dismiss as "user error" until proven.
2. **Reproduce** on a test account if possible.
3. **Scope it**:
   - How many users affected?
   - Which data is exposed? (PII, financial, health?)
   - How long has this been broken?
4. If severe: **pull the affected endpoint offline** (feature flag, maintenance page) while you investigate. Better 5 min downtime than ongoing data leak.

**Minute 5-30 — Diagnose**
Common root causes:

**❌ Missing authorization check**
\`\`\`ts
// BUG — any authenticated user can fetch anyone's order
app.get('/orders/:id', authenticate, async (req, res) => {
  const order = await Order.findById(req.params.id);
  res.json(order);
});

// FIX — check ownership
app.get('/orders/:id', authenticate, async (req, res) => {
  const order = await Order.findById(req.params.id);
  if (!order) return res.status(404).json({ error: 'Not found' });
  if (order.userId.toString() !== req.user.sub && req.user.role !== 'admin') {
    return res.status(403).json({ error: 'Forbidden' });
  }
  res.json(order);
});
\`\`\`

**❌ IDOR — Insecure Direct Object Reference**
- URL params directly reference objects.
- No check that the user owns that object.
- E.g., \`/orders/123\` → anyone can change \`123\` to \`124\`.
- **Fix**: always validate ownership on every GET, PUT, DELETE.

**❌ Cache / CDN serving wrong user's data**
- CDN caching responses without \`Vary: Cookie\` or \`private\`.
- Pages served to anonymous users cached, then served to logged-in users.
- **Fix**: \`Cache-Control: private\` on authenticated responses; include user ID in cache key for Redis.

**❌ Mass assignment**
\`\`\`ts
// BUG — allows user to set their own userId / role
await User.findByIdAndUpdate(id, req.body);

// FIX — whitelist fields
const allowed = ['name', 'email', 'bio'];
const updates = {};
for (const k of allowed) if (k in req.body) updates[k] = req.body[k];
await User.findByIdAndUpdate(id, updates);
\`\`\`

**❌ Session fixation / wrong session**
- Session ID reused across users.
- Wrong user ID set in session.

**❌ Shared singleton cache**
- Cached response from one user served to another.

**❌ Multi-tenant leak**
- No \`tenantId\` filter in query → sees other tenants' data.
\`\`\`ts
// BUG
const users = await User.find();

// FIX
const users = await User.find({ tenantId: req.tenant.id });
\`\`\`

**Minute 30-60 — Fix + deploy**
1. Patch the specific bug.
2. **Audit similar endpoints** — same bug likely exists elsewhere.
3. Write a regression test.
4. Deploy the fix to production.
5. If the data exposure was severe: consider forced logout of all sessions.

**Hour 1-4 — Investigate the blast**
1. **Log analysis** — did this data actually get accessed?
   - Pull access logs filtered to the vulnerable endpoint.
   - Cross-reference: user A accessing user B's data = anomaly.
2. **Quantify** — how many users were affected? What data was exposed?
3. **Legal / compliance** — GDPR requires breach notification within 72 hours if PII was exposed.
4. **Preserve evidence** — don't rotate logs yet; legal may need them.

**Day 1 — Communicate**
1. **Notify the reporting user** — thank them, explain fix, offer any compensation if appropriate.
2. **Notify affected users** — transparent, no legalese. "On date X, we discovered a bug that allowed Y. We fixed it at time Z. Your [specific data] may have been visible to other users. We recommend [action]."
3. **Public post** if widespread.
4. **Internal postmortem** — blameless, root cause, timeline.

**Day 2-7 — Prevent recurrence**
1. **Add automated tests**:
   - For every endpoint: "unauthenticated → 401".
   - For every protected endpoint: "wrong user → 403".
   - Fuzz test with random IDs.
2. **Security review**:
   - All endpoints checked for ownership validation.
   - Mass assignment patterns audited.
   - CDN cache headers audited.
3. **Logging / alerting**:
   - Add audit log for sensitive data access.
   - Alert on unusual access patterns (user accessing many other users' data).
4. **Training**:
   - Share learnings with team.
   - Add to onboarding checklist.

**Code patterns to enforce**:
- **Policy library** — centralized authorization (e.g., CASL, Opa).
- **"Default deny"** — explicit allow check per route, not optional.
- **Resource ownership helper** — one function that loads + checks:
\`\`\`ts
async function loadOrder(req) {
  const order = await Order.findById(req.params.id);
  if (!order) throw new NotFoundError();
  if (order.userId.toString() !== req.user.sub && req.user.role !== 'admin') {
    throw new ForbiddenError();
  }
  return order;
}
\`\`\`

**In interviews, show you'd**:
1. Treat seriously (not "user error").
2. Reproduce + contain.
3. Fix + audit for similar bugs.
4. Communicate transparently.
5. Preventive measures (tests, review, training).

**Common interviewer follow-ups**:
- "How would you know this happened to other users?" → access logs.
- "How do you prevent it from happening again?" → tests + policy library + audit.
- "Who do you notify?" → legal, affected users, publicly if severe.`,
    hinglish: `### Yeh critical security incident hai — OWASP Top 10 "Broken Access Control"

### Minute 0-5 — Confirm + contain

1. **Report seriously lo** — "user error" assume mat karo pehle
2. **Reproduce** test account pe
3. **Scope**:
   - Kitne users affected?
   - Kaunsa data exposed? (PII, financial, health?)
   - Kab se broken?
4. Severe hai → **endpoint offline karo** (feature flag/maintenance) jab tak investigate. 5 min downtime > ongoing leak

### Minute 5-30 — Diagnose

**Common root causes**:

**❌ Missing authorization**
\\\`\\\`\\\`ts
// BUG — koi bhi authenticated anyone's order fetch kar sakta
app.get('/orders/:id', authenticate, async (req, res) => {
  const order = await Order.findById(req.params.id);
  res.json(order);
});

// FIX — ownership check
app.get('/orders/:id', authenticate, async (req, res) => {
  const order = await Order.findById(req.params.id);
  if (!order) return res.status(404).json({ error: 'Not found' });
  if (order.userId.toString() !== req.user.sub && req.user.role !== 'admin') {
    return res.status(403).json({ error: 'Forbidden' });
  }
  res.json(order);
});
\\\`\\\`\\\`

**❌ IDOR** (Insecure Direct Object Reference)
- URL me direct ID (\`/orders/123\` → change karke \`/orders/124\`)
- **Fix**: har GET/PUT/DELETE pe ownership validate

**❌ Cache / CDN wrong user ko data**
- CDN response cache without \`Vary: Cookie\` ya \`private\`
- Anonymous ka cached → logged-in ko serve
- **Fix**: \`Cache-Control: private\` on auth responses; Redis cache key me userId

**❌ Mass assignment**
\\\`\\\`\\\`ts
// BUG — user apna \`role\` set kar sakta
await User.findByIdAndUpdate(id, req.body);

// FIX — whitelist
const allowed = ['name', 'email', 'bio'];
const updates = {};
for (const k of allowed) if (k in req.body) updates[k] = req.body[k];
\\\`\\\`\\\`

**❌ Multi-tenant leak**
\\\`\\\`\\\`ts
// BUG
const users = await User.find();

// FIX
const users = await User.find({ tenantId: req.tenant.id });
\\\`\\\`\\\`

### Minute 30-60 — Fix + deploy

1. Specific bug patch
2. **Similar endpoints audit** — same bug jahan aur ho
3. **Regression test** write
4. Prod deploy
5. Severe → **force logout all sessions**

### Hour 1-4 — Blast investigate

1. **Access logs analyze** — actually data access hua?
   - Vulnerable endpoint ke logs pull
   - Anomaly: user A accessing B's data
2. **Quantify** — kitne affected, kaunsa data
3. **Legal/compliance** — GDPR 72h breach notification
4. **Evidence preserve** — logs rotate mat karo

### Day 1 — Communicate

1. **Reporter ko thanks** + fix explain + compensation if appropriate
2. **Affected users notify** — transparent, "On date X, we discovered Y. Fixed at Z. Your [data] may have been visible. We recommend [action]"
3. **Public post** if widespread
4. **Blameless postmortem** — root cause, timeline

### Day 2-7 — Prevent recurrence

1. **Automated tests**:
   - Every endpoint: "unauthenticated → 401"
   - Protected endpoint: "wrong user → 403"
   - Fuzz with random IDs
2. **Security review**:
   - All endpoints ownership validate
   - Mass assignment audit
   - CDN cache headers audit
3. **Audit log** sensitive data access
4. **Alert** unusual access pattern (user accessing many others)
5. **Training** — team learnings + onboarding checklist

### Code patterns

**Policy library** — centralized auth (CASL, Opa)
**Default deny** — explicit allow per route
**Resource ownership helper**:
\\\`\\\`\\\`ts
async function loadOrder(req) {
  const order = await Order.findById(req.params.id);
  if (!order) throw new NotFoundError();
  if (order.userId.toString() !== req.user.sub && req.user.role !== 'admin') {
    throw new ForbiddenError();
  }
  return order;
}
\\\`\\\`\\\`

### Interview — show kaise handle:

1. **Seriously** lo (not user error)
2. **Reproduce + contain**
3. **Fix + audit** similar bugs
4. **Transparent** communicate
5. **Preventive** measures (tests, review, training)

### Follow-up questions

- "How to know this happened to others?" → **access logs analyze**
- "How prevent in future?" → **tests + policy library + audit**
- "Kisko notify?" → **legal, affected users, public if severe**

### Mistakes

- ❌ "User error" dismiss karna
- ❌ Sirf specific bug fix — similar wahi pattern aur jagah
- ❌ Logs rotate karna (evidence destroy)
- ❌ Silent fix — no notification
- ❌ Future prevent nahi — repeat ho jaaega`,
    example: `// ========== 1. Vulnerable code — common bug ==========
// ❌ BUG — returns order to ANY authenticated user
app.get('/api/orders/:id', authenticate, async (req, res) => {
  const order = await Order.findById(req.params.id);
  if (!order) return res.status(404).json({ error: 'Not found' });
  res.json(order);
});

// ❌ BUG — updates without ownership check
app.patch('/api/users/:id', authenticate, async (req, res) => {
  const user = await User.findByIdAndUpdate(req.params.id, req.body);
  res.json(user);
});

// ❌ BUG — mass assignment lets user set role
app.patch('/api/profile', authenticate, async (req, res) => {
  const user = await User.findByIdAndUpdate(req.user.sub, req.body);
  // req.body could include { role: 'admin' } !
  res.json(user);
});

// ========== 2. Fixed code ==========
// ✓ Ownership check
app.get('/api/orders/:id', authenticate, async (req, res) => {
  const order = await Order.findById(req.params.id);
  if (!order) return res.status(404).json({ error: 'Not found' });

  const isOwner = order.userId.toString() === req.user.sub;
  const isAdmin = req.user.role === 'admin';
  if (!isOwner && !isAdmin) {
    return res.status(403).json({ error: 'Forbidden' });
  }

  res.json(order);
});

// ✓ Only update own profile, whitelist fields
app.patch('/api/users/:id', authenticate, async (req, res) => {
  if (req.params.id !== req.user.sub && req.user.role !== 'admin') {
    return res.status(403).json({ error: 'Forbidden' });
  }

  const allowed = ['name', 'email', 'bio', 'avatar'];
  const updates = {};
  for (const k of allowed) if (k in req.body) updates[k] = req.body[k];

  const user = await User.findByIdAndUpdate(req.params.id, updates, { new: true });
  res.json(user);
});

// ========== 3. Reusable authorization helper ==========
// backend/lib/authz.js
export class ForbiddenError extends Error {
  status = 403;
  constructor(message = 'Forbidden') { super(message); }
}
export class NotFoundError extends Error {
  status = 404;
  constructor(message = 'Not found') { super(message); }
}

// Centralized loader with ownership check
export async function loadOwnedResource(Model, id, req, options = {}) {
  const resource = await Model.findById(id);
  if (!resource) throw new NotFoundError();

  const ownerField = options.ownerField ?? 'userId';
  const isOwner = resource[ownerField]?.toString() === req.user?.sub;
  const isAdmin = req.user?.role === 'admin';

  if (!isOwner && !isAdmin) throw new ForbiddenError();

  return resource;
}

// Usage
app.get('/api/orders/:id', authenticate, async (req, res, next) => {
  try {
    const order = await loadOwnedResource(Order, req.params.id, req);
    res.json(order);
  } catch (err) {
    next(err);
  }
});

app.patch('/api/orders/:id', authenticate, async (req, res, next) => {
  try {
    const order = await loadOwnedResource(Order, req.params.id, req);
    Object.assign(order, pick(req.body, ['status', 'notes']));
    await order.save();
    res.json(order);
  } catch (err) {
    next(err);
  }
});

// ========== 4. Policy library (CASL) ==========
// npm install @casl/ability

import { AbilityBuilder, PureAbility } from '@casl/ability';

function defineAbilitiesFor(user) {
  const { can, cannot, build } = new AbilityBuilder(PureAbility);

  if (user.role === 'admin') {
    can('manage', 'all');
  } else {
    // Users can read/update their own data
    can('read', 'User', { _id: user._id });
    can('update', 'User', { _id: user._id });
    cannot('update', 'User', ['role', 'permissions']);

    // Users can read/update their own orders
    can('read', 'Order', { userId: user._id });
    can('update', 'Order', { userId: user._id });
    can('read', 'Order', { visibility: 'public' });

    // Users can comment
    can('create', 'Comment');
  }

  return build();
}

// Middleware
function authorize(action, subject) {
  return async (req, res, next) => {
    const ability = defineAbilitiesFor(req.user);

    let target = subject;
    if (typeof subject === 'function') {
      target = await subject(req);
    }

    if (!ability.can(action, target)) {
      return res.status(403).json({ error: 'Forbidden' });
    }
    next();
  };
}

// Usage
app.get('/api/orders/:id',
  authenticate,
  async (req, res, next) => {
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ error: 'Not found' });

    const ability = defineAbilitiesFor(req.user);
    if (!ability.can('read', order)) {
      return res.status(403).json({ error: 'Forbidden' });
    }

    res.json(order);
  }
);

// ========== 5. Regression tests ==========
import request from 'supertest';
import { app } from '../app.js';

describe('Order authorization', () => {
  let userA, userB, orderA, tokenA, tokenB;

  beforeEach(async () => {
    userA = await User.create({ email: 'a@test.com', passwordHash: '...' });
    userB = await User.create({ email: 'b@test.com', passwordHash: '...' });
    orderA = await Order.create({ userId: userA._id, total: 100 });
    tokenA = signJwt(userA);
    tokenB = signJwt(userB);
  });

  test('user can read own order', async () => {
    const res = await request(app)
      .get(\`/api/orders/\${orderA._id}\`)
      .set('Cookie', \`token=\${tokenA}\`);

    expect(res.status).toBe(200);
    expect(res.body.userId).toBe(userA._id.toString());
  });

  test('user CANNOT read another user order', async () => {
    const res = await request(app)
      .get(\`/api/orders/\${orderA._id}\`)
      .set('Cookie', \`token=\${tokenB}\`);

    expect(res.status).toBe(403);
    expect(res.body).not.toHaveProperty('total');
  });

  test('user CANNOT update another user order', async () => {
    const res = await request(app)
      .patch(\`/api/orders/\${orderA._id}\`)
      .set('Cookie', \`token=\${tokenB}\`)
      .send({ status: 'cancelled' });

    expect(res.status).toBe(403);

    const unchanged = await Order.findById(orderA._id);
    expect(unchanged.status).not.toBe('cancelled');
  });

  test('user CANNOT elevate own role via mass assignment', async () => {
    const res = await request(app)
      .patch(\`/api/users/\${userA._id}\`)
      .set('Cookie', \`token=\${tokenA}\`)
      .send({ name: 'New', role: 'admin' });

    const user = await User.findById(userA._id);
    expect(user.role).not.toBe('admin');
  });

  test('unauthenticated gets 401', async () => {
    const res = await request(app).get(\`/api/orders/\${orderA._id}\`);
    expect(res.status).toBe(401);
  });
});

// ========== 6. Audit log for sensitive access ==========
// Log every access to sensitive data for audit
AuditLog.create({
  userId: req.user.sub,
  action: 'order.read',
  resourceId: req.params.id,
  resourceType: 'Order',
  ip: req.ip,
  userAgent: req.headers['user-agent'],
  timestamp: new Date(),
});

// Alert on anomaly
async function detectAnomaly() {
  // Users reading > 100 orders in 1 hour are suspicious
  const suspicious = await AuditLog.aggregate([
    { $match: {
        action: 'order.read',
        timestamp: { $gte: new Date(Date.now() - 60 * 60 * 1000) },
    }},
    { $group: { _id: '$userId', count: { $sum: 1 } } },
    { $match: { count: { $gt: 100 } } },
  ]);

  if (suspicious.length > 0) {
    await sendAlert('Suspicious access pattern', suspicious);
  }
}

// ========== 7. CDN safety — don't leak private data ==========
// Authenticated responses should NEVER be cached by CDN
app.use('/api', (req, res, next) => {
  if (req.user) {
    res.set('Cache-Control', 'private, no-store');
  }
  next();
});

// Or on specific routes
app.get('/api/orders', authenticate, (req, res) => {
  res.set('Cache-Control', 'private, no-store');
  // ...
});

// ========== 8. Postmortem template ==========
// # Incident Postmortem: Unauthorized Order Access
//
// ## Summary
// On 2026-03-05, between 14:20 and 14:45 UTC, authenticated users could view other users'
// orders by changing the URL parameter.
//
// ## Impact
// - Affected users: ~1,200
// - Data exposed: order IDs, line items, totals
// - No PII or payment info exposed (stored separately)
// - Logs show 3 users actually attempted the IDOR, no data was leaked externally
//
// ## Timeline
// - 14:20 — A user reported seeing someone else's order
// - 14:22 — On-call engineer reproduced the bug
// - 14:30 — Patch deployed with ownership check
// - 14:45 — All users force-logged-out to invalidate potentially stale sessions
// - 16:00 — Affected users notified via email
//
// ## Root Cause
// The endpoint was added last week without an ownership check. Code review missed it,
// no automated test for this pattern.
//
// ## What went well
// - User reported it quickly
// - Fix was simple and fast
// - Monitoring made audit log analysis quick
//
// ## What didn't go well
// - No test coverage for this
// - PR review didn't catch it
//
// ## Action items
// - [ ] Add "authz" test template to CI for every new endpoint
// - [ ] Policy library (CASL) — pilot in 2 weeks
// - [ ] Training session on common authz pitfalls
// - [ ] Audit all endpoints for similar bugs this week
`,
  },
  {
    question: "Scenario: Your MERN app needs to handle 10,000 concurrent users — what's your plan?",
    difficulty: 'Hard',
    answer: `10k concurrent is a real scale target — the architecture must change from "monolith on one server" to **horizontal, cached, async**. Here's the attack plan.

**Step 1 — Measure current capacity**
Before scaling, benchmark:
- How many concurrent users can one Node instance handle today?
- What's the DB CPU at peak?
- Where's the bottleneck — CPU? DB? network?

**Step 2 — Horizontal backend scaling**
- Multiple Node instances (ECS, K8s, PM2 cluster).
- Load balancer (ALB, nginx).
- **Stateless** — session in Redis, not in-memory.
- Auto-scaling based on CPU / request rate.

With \`t3.medium\` (2 vCPU, 4 GB RAM) each handling ~1k RPS: ~10 instances for 10k users.

**Step 3 — Database scaling**
10k users = many DB connections.
- **Connection pool** sized properly (e.g., 10 per instance × 10 instances = 100).
- **Indexes** — audit all queries, follow ESR.
- **Read replicas** — spread reads across secondaries.
- **Caching** — Redis for hot data (profile, feed).
- **Avoid N+1** — use \`populate\`, DataLoader.
- **MongoDB Atlas M30+** — can handle most 10k-user apps.

**Step 4 — Caching layer**
- Redis cluster for session, hot reads.
- CDN (CloudFront, Cloudflare) for static + cacheable API responses.
- Browser cache (Cache-Control headers).

\`\`\`ts
// Example: cache user profile for 5 min
async function getUser(id) {
  const key = \`user:\${id}\`;
  const cached = await redis.get(key);
  if (cached) return JSON.parse(cached);

  const user = await User.findById(id).lean();
  await redis.setex(key, 300, JSON.stringify(user));
  return user;
}
\`\`\`

**Step 5 — Async + background jobs**
Nothing slow should happen in the request path:
- Email → queue.
- Image processing → queue.
- Reports → queue.
- Notifications → queue.

Tools: BullMQ, SQS, Inngest.

**Step 6 — Real-time features (if needed)**
10k concurrent WebSockets = separate strategy:
- **Socket.IO cluster** with Redis adapter.
- **Dedicated WebSocket servers** (not mixed with HTTP).
- Consider **server-sent events** for one-way.

**Step 7 — CDN + frontend optimization**
- Static build on CDN.
- Image optimization (WebP, lazy load).
- Code splitting, tree shaking.
- Service workers for offline.

**Step 8 — Monitoring + observability**
- APM (Datadog, NewRelic).
- Metrics: p95 latency, error rate, CPU, memory, DB connections.
- Alerts on SLO breaches.
- Distributed tracing.

**Step 9 — Rate limiting + abuse protection**
10k users attract 10k bots:
- Per-IP rate limit (Cloudflare).
- Per-user rate limit (Redis).
- WAF for OWASP rules.

**Step 10 — Deployment + reliability**
- Multi-AZ deployment.
- Rolling or blue-green deploys (zero downtime).
- Graceful shutdown (SIGTERM → close DB).
- Health checks (/api/health).
- Circuit breakers on external deps.

**Concrete architecture for 10k users**:
\`\`\`
                [Cloudflare WAF + CDN]
                         ↓
               [ALB / nginx (multi-AZ)]
                         ↓
       ┌─────────────────┼─────────────────┐
     [Node instance × 10 (ECS Fargate)]
       └─────┬─────────┬─────────┬────────┘
             │         │         │
          [Redis cluster]  [BullMQ workers]
             │
    [MongoDB Atlas M30 — primary + 2 replicas]
             │
        [S3 + CloudFront for media]
\`\`\`

**Estimated cost (monthly, AWS)**:
- 10 × t3.medium (ECS Fargate): ~$300.
- MongoDB Atlas M30: ~$400.
- ElastiCache Redis (cache.t3.micro × 2): ~$30.
- ALB: ~$30.
- CloudFront + S3: ~$50.
- **Total**: ~$800/month for 10k concurrent users.

**Alternatives**:
- **Vercel + Serverless**: pay per request, auto-scale, no infra management. ~$300-500 for similar scale.
- **MongoDB Atlas + Vercel + Upstash Redis**: very low ops.

**Key metrics to target**:
- p95 latency < 300ms.
- Error rate < 0.1%.
- Uptime > 99.9%.
- Zero data loss.

**Pitfalls at 10k users**:
- Forgetting cold start on serverless.
- Rate limiter not shared across instances (use Redis).
- Session in-memory → users randomly logged out.
- DB max_connections hit.
- Logs filling disk.
- No graceful shutdown → dropped requests.

**Interview style**:
Don't just say "add Redis" — explain WHY and the trade-offs. Interviewers love:
1. Measuring first.
2. Picking the simplest solution that works.
3. Trade-offs articulated (cost, complexity, time).
4. Concrete numbers (connection pool size, replicas, etc.).`,
    hinglish: `### 10k concurrent — horizontal + cached + async

### Step 1 — Current capacity measure karo

Scale karne se pehle benchmark:
- Ek instance kitne concurrent handle?
- DB CPU peak pe kya?
- Bottleneck kahan — CPU, DB, network?

### Step 2 — Horizontal backend scaling

- Multiple Node instances (ECS, K8s, PM2 cluster)
- Load balancer (ALB, nginx)
- **Stateless** — session Redis me, not in-memory
- **Auto-scaling** CPU/request rate pe

\`t3.medium\` (2 vCPU, 4GB RAM) each ~1k RPS → ~10 instances for 10k users

### Step 3 — Database scaling

10k users = many DB connections:
- **Connection pool** sized (10 per instance × 10 = 100)
- **Indexes** audit all queries (ESR)
- **Read replicas** reads spread
- **Caching** Redis hot data
- **Avoid N+1** — populate, DataLoader
- **MongoDB Atlas M30+** — most 10k-user apps handle

### Step 4 — Caching layer

- **Redis cluster** session, hot reads
- **CDN** (CloudFront) static + API responses
- **Browser cache** Cache-Control

\\\`\\\`\\\`ts
async function getUser(id) {
  const key = \`user:\${id}\`;
  const cached = await redis.get(key);
  if (cached) return JSON.parse(cached);

  const user = await User.findById(id).lean();
  await redis.setex(key, 300, JSON.stringify(user));
  return user;
}
\\\`\\\`\\\`

### Step 5 — Async + background jobs

Request path me heavy work NAHI:
- Email → queue
- Image processing → queue
- Reports → queue
- Notifications → queue

**Tools**: BullMQ, SQS, Inngest

### Step 6 — Real-time (agar chahiye)

10k concurrent WebSockets:
- **Socket.IO cluster** with Redis adapter
- **Dedicated WS servers** (HTTP se alag)
- SSE for one-way

### Step 7 — CDN + frontend

- Static build CDN pe
- Image optimize (WebP, lazy load)
- Code splitting, tree shaking
- Service workers offline

### Step 8 — Monitoring

- APM (Datadog, NewRelic)
- Metrics: p95, error rate, CPU, memory, DB connections
- SLO alerts
- Distributed tracing

### Step 9 — Rate limit + abuse

10k users attract 10k bots:
- Per-IP (Cloudflare)
- Per-user (Redis)
- WAF OWASP rules

### Step 10 — Deployment reliability

- Multi-AZ
- Rolling / blue-green (zero downtime)
- Graceful shutdown (SIGTERM)
- Health checks \`/api/health\`
- Circuit breakers external deps

### Architecture for 10k users

\\\`\\\`\\\`
      [Cloudflare WAF + CDN]
                ↓
      [ALB / nginx (multi-AZ)]
                ↓
    [Node × 10 (ECS Fargate)]
            ↓       ↓
     [Redis cluster]  [BullMQ workers]
            ↓
  [MongoDB Atlas M30 — primary + 2 replicas]
            ↓
    [S3 + CloudFront for media]
\\\`\\\`\\\`

### Estimated cost (AWS monthly)

| Service | Cost |
|---|---|
| 10 × t3.medium (ECS Fargate) | ~$300 |
| MongoDB Atlas M30 | ~$400 |
| ElastiCache Redis | ~$30 |
| ALB | ~$30 |
| CloudFront + S3 | ~$50 |
| **Total** | **~$800/month** |

### Alternatives

- **Vercel + Serverless**: ~$300-500, auto-scale, no ops
- **MongoDB Atlas + Vercel + Upstash Redis**: minimal ops

### Target metrics

- p95 latency < 300ms
- Error rate < 0.1%
- Uptime > 99.9%
- Zero data loss

### Pitfalls

- ❌ Session in-memory — randomly logout
- ❌ Rate limiter shared nahi — Redis use
- ❌ DB max_connections hit — pool size + replicas
- ❌ Logs disk bhar jata — rotation + remote shipping
- ❌ No graceful shutdown — dropped requests
- ❌ Cold start on serverless miss

### Interview style

Just "Redis add karo" mat bolo — **WHY + trade-offs** explain karo:
1. **Measure first**
2. Simplest working solution
3. Trade-offs articulate (cost, complexity, time)
4. **Concrete numbers** (pool size, replicas, costs)`,
    example: `// ========== 1. Stateless Express — sessions in Redis ==========
import session from 'express-session';
import RedisStore from 'connect-redis';

app.use(session({
  store: new RedisStore({ client: redis, prefix: 'sess:' }),
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  cookie: {
    httpOnly: true,
    secure: true,
    maxAge: 7 * 24 * 60 * 60 * 1000,
    sameSite: 'lax',
  },
}));

// Now any instance handles any user — load balancer can round-robin

// ========== 2. Mongoose connection pool ==========
await mongoose.connect(process.env.MONGO_URL, {
  maxPoolSize: 10,           // 10 connections per instance
  minPoolSize: 2,
  serverSelectionTimeoutMS: 5000,
  socketTimeoutMS: 45000,
  retryWrites: true,
  readPreference: 'secondaryPreferred',   // reads from secondary
});

// With 10 instances × 10 = 100 connections
// Make sure Mongo max_connections >= 150 (buffer)

// ========== 3. Redis cluster connection ==========
import Redis from 'ioredis';

export const redis = new Redis.Cluster([
  { host: 'redis-0.cache.amazonaws.com', port: 6379 },
  { host: 'redis-1.cache.amazonaws.com', port: 6379 },
], {
  redisOptions: {
    password: process.env.REDIS_PASSWORD,
  },
  scaleReads: 'slave',
});

// ========== 4. Multi-layer caching ==========
const CACHE_TTL = {
  user: 300,        // 5 min
  posts: 60,        // 1 min
  stats: 3600,      // 1 hour
};

export async function getCached(key, ttl, fetcher) {
  // L1: In-memory (per instance, limited size)
  if (lruCache.has(key)) return lruCache.get(key);

  // L2: Redis (shared across instances)
  const cached = await redis.get(key);
  if (cached) {
    const parsed = JSON.parse(cached);
    lruCache.set(key, parsed);
    return parsed;
  }

  // L3: Database
  const fresh = await fetcher();

  // Populate caches
  await redis.setex(key, ttl, JSON.stringify(fresh));
  lruCache.set(key, fresh);

  return fresh;
}

import LRU from 'lru-cache';
const lruCache = new LRU({ max: 1000, ttl: 60 * 1000 });

// ========== 5. BullMQ queue setup ==========
import { Queue, Worker } from 'bullmq';

export const emailQueue = new Queue('emails', { connection: redis });
export const imageQueue = new Queue('images', { connection: redis });

// Producer (in request handler — fast)
router.post('/upload', authenticate, async (req, res) => {
  const upload = await Upload.create({ userId: req.user.sub, ...req.body });
  await imageQueue.add('process', { uploadId: upload._id });
  res.status(201).json({ id: upload._id });
});

// Worker (separate process — can scale independently)
new Worker('images', async (job) => {
  await processImage(job.data.uploadId);
}, {
  connection: redis,
  concurrency: 5,
  limiter: { max: 100, duration: 1000 },   // 100 jobs/sec max
});

// ========== 6. Graceful shutdown ==========
const server = app.listen(PORT);

async function shutdown(signal) {
  console.log(\`\${signal} received, shutting down\`);

  // Stop accepting new connections
  server.close();

  // Wait for in-flight requests (max 30s)
  await Promise.race([
    new Promise(r => setTimeout(r, 30000)),
    waitForInflight(),
  ]);

  // Close DB
  await mongoose.disconnect();

  // Close Redis
  await redis.quit();

  // Close queues
  await emailQueue.close();
  await imageQueue.close();

  process.exit(0);
}

process.on('SIGTERM', () => shutdown('SIGTERM'));
process.on('SIGINT', () => shutdown('SIGINT'));

// ========== 7. Rate limiting (Redis-backed) ==========
import rateLimit from 'express-rate-limit';
import RedisStore from 'rate-limit-redis';

const generalLimit = rateLimit({
  store: new RedisStore({ sendCommand: (...args) => redis.call(...args) }),
  windowMs: 60 * 1000,
  max: 100,
  keyGenerator: (req) => req.user?.sub ?? req.ip,
});

app.use('/api/', generalLimit);

// Stricter for login
const loginLimit = rateLimit({
  store: new RedisStore({ sendCommand: (...args) => redis.call(...args) }),
  windowMs: 15 * 60 * 1000,
  max: 5,
  keyGenerator: (req) => \`\${req.ip}:\${req.body.email}\`,
});

app.post('/api/auth/login', loginLimit, handler);

// ========== 8. Socket.IO with Redis adapter ==========
import { Server } from 'socket.io';
import { createAdapter } from '@socket.io/redis-adapter';

const io = new Server(httpServer, {
  cors: { origin: process.env.CLIENT_URL, credentials: true },
});

const pubClient = redis.duplicate();
const subClient = redis.duplicate();

io.adapter(createAdapter(pubClient, subClient));

// Now any instance can emit — all clients across cluster get the message
io.to(\`user:\${userId}\`).emit('notification', data);

// ========== 9. Docker Compose for local dev ==========
// docker-compose.yml
version: '3.8'
services:
  api:
    build: .
    deploy:
      replicas: 3
    environment:
      - MONGO_URL=mongodb://mongo:27017/app
      - REDIS_URL=redis://redis:6379
    depends_on: [mongo, redis]

  nginx:
    image: nginx:alpine
    ports: ["80:80"]
    volumes:
      - ./nginx.conf:/etc/nginx/nginx.conf
    depends_on: [api]

  worker:
    build: .
    command: node dist/worker.js
    deploy:
      replicas: 2
    depends_on: [redis]

  mongo:
    image: mongo:7

  redis:
    image: redis:7

# nginx.conf
upstream api {
  least_conn;
  server api:3000;
}

server {
  listen 80;
  location / {
    proxy_pass http://api;
    proxy_set_header Host $host;
    proxy_set_header X-Real-IP $remote_addr;
  }
}

// ========== 10. ECS Task Definition (production) ==========
// {
//   "family": "mern-api",
//   "containerDefinitions": [{
//     "name": "api",
//     "image": "123.dkr.ecr.us-east-1.amazonaws.com/mern-api:latest",
//     "cpu": 1024,
//     "memory": 2048,
//     "essential": true,
//     "portMappings": [{ "containerPort": 3000 }],
//     "environment": [
//       { "name": "NODE_ENV", "value": "production" }
//     ],
//     "secrets": [
//       { "name": "MONGO_URL", "valueFrom": "arn:...:secret:prod/mongo" },
//       { "name": "JWT_SECRET", "valueFrom": "arn:...:secret:prod/jwt" }
//     ],
//     "logConfiguration": {
//       "logDriver": "awslogs",
//       "options": {
//         "awslogs-group": "mern-api",
//         "awslogs-region": "us-east-1",
//         "awslogs-stream-prefix": "ecs"
//       }
//     },
//     "healthCheck": {
//       "command": ["CMD-SHELL", "wget -q -O - http://localhost:3000/health || exit 1"],
//       "interval": 30,
//       "timeout": 5,
//       "retries": 3
//     }
//   }]
// }

// Auto-scaling: target CPU 60%, min 2, max 20 instances

// ========== 11. Load test script (k6) ==========
import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  scenarios: {
    sustained_load: {
      executor: 'constant-vus',
      vus: 10000,          // 10k concurrent
      duration: '10m',
    },
  },
  thresholds: {
    'http_req_duration': ['p(95)<300', 'p(99)<1000'],
    'http_req_failed': ['rate<0.001'],
  },
};

export default function () {
  const res = http.get('https://api.example.com/feed', {
    headers: { Authorization: 'Bearer ...' },
  });

  check(res, { 'status 200': (r) => r.status === 200 });
  sleep(Math.random() * 3);
}

// $ k6 run load-test.js

// ========== 12. Monitoring setup ==========
import { register, Counter, Histogram, Gauge, collectDefaultMetrics } from 'prom-client';

collectDefaultMetrics();

export const httpRequests = new Counter({
  name: 'http_requests_total',
  help: 'HTTP requests',
  labelNames: ['method', 'route', 'status'],
});

export const httpDuration = new Histogram({
  name: 'http_request_duration_seconds',
  help: 'Request duration',
  labelNames: ['method', 'route'],
  buckets: [0.01, 0.05, 0.1, 0.5, 1, 2, 5, 10],
});

export const dbConnections = new Gauge({
  name: 'mongo_connections_active',
  help: 'Active Mongo connections',
});

setInterval(() => {
  dbConnections.set(mongoose.connection.readyState === 1 ? mongoose.connection.client.topology.s.servers.size : 0);
}, 10000);

app.get('/metrics', async (req, res) => {
  res.set('Content-Type', register.contentType);
  res.end(await register.metrics());
});

// Grafana dashboard queries:
// - Requests/sec: sum(rate(http_requests_total[1m]))
// - p95 latency: histogram_quantile(0.95, rate(http_request_duration_seconds_bucket[5m]))
// - Error rate: sum(rate(http_requests_total{status=~"5.."}[5m])) / sum(rate(http_requests_total[5m]))
`,
  },
  {
    question: "Scenario: A duplicate form submission creates two records — how do you prevent it?",
    difficulty: 'Medium',
    answer: `The fix needs **client-side + server-side** defenses. Client alone is cosmetic; server alone has a bad UX. Combine them.

**Why duplicates happen**:
- User double-clicks submit.
- Slow network → user retries.
- Refresh on confirmation page re-submits the form.
- Flaky mobile network — request succeeds but response lost → user retries.
- Bot / malicious actor.

**Client-side (UX first line)**:
1. **Disable button on submit** until response:
\`\`\`tsx
async function handleSubmit(e) {
  e.preventDefault();
  setSubmitting(true);
  try {
    await apiFetch('/api/orders', { method: 'POST', body: JSON.stringify(data) });
  } finally {
    setSubmitting(false);
  }
}

<button type="submit" disabled={submitting}>
  {submitting ? 'Submitting...' : 'Submit'}
</button>
\`\`\`

2. **Confirmation prompt** for destructive / big actions.

3. **Redirect after success** → user can't refresh the submission.

**Server-side (real protection)**:

**Approach 1 — Idempotency keys** (best for APIs):
Client generates a unique key per submission; server deduplicates.

\`\`\`ts
// Client
const key = crypto.randomUUID();
await fetch('/api/orders', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Idempotency-Key': key,
  },
  body: JSON.stringify(data),
});

// Server
app.post('/api/orders', async (req, res) => {
  const key = req.headers['idempotency-key'];
  if (!key) return res.status(400).json({ error: 'Idempotency-Key required' });

  // Check if we already processed this key
  const existing = await redis.get(\`idem:\${key}\`);
  if (existing) {
    return res.json(JSON.parse(existing));   // return original response
  }

  // Process new order
  const order = await Order.create(req.body);

  // Cache response for 24 hours
  await redis.setex(\`idem:\${key}\`, 86400, JSON.stringify(order));

  res.status(201).json(order);
});
\`\`\`

This is how Stripe, PayPal, etc. do it.

**Approach 2 — Natural unique constraint** (easiest):
If the entity has a natural unique field (order number, email, etc.), enforce it:

\`\`\`ts
// Mongoose
OrderSchema.index({ userId: 1, cartId: 1 }, { unique: true });

try {
  const order = await Order.create({ userId, cartId, items });
  res.status(201).json(order);
} catch (err) {
  if (err.code === 11000) {   // duplicate key
    const existing = await Order.findOne({ userId, cartId });
    return res.status(200).json(existing);
  }
  throw err;
}
\`\`\`

**Approach 3 — Distributed lock** (short-lived):
Lock on user + action for a few seconds:

\`\`\`ts
async function withLock(key, fn) {
  const locked = await redis.set(\`lock:\${key}\`, '1', 'PX', 5000, 'NX');
  if (!locked) throw new Error('Already processing');
  try { return await fn(); }
  finally { await redis.del(\`lock:\${key}\`); }
}

app.post('/api/orders', authenticate, async (req, res) => {
  await withLock(\`order:\${req.user.sub}\`, async () => {
    const order = await Order.create(req.body);
    res.json(order);
  });
});
\`\`\`

**Approach 4 — Nonce / CSRF token**:
Server issues a token with the form; one-time use:

\`\`\`ts
// Server issues
app.get('/form-token', (req, res) => {
  const token = crypto.randomUUID();
  redis.setex(\`form:\${token}\`, 3600, '1');
  res.json({ token });
});

// Server validates (atomic consume)
app.post('/orders', async (req, res) => {
  const consumed = await redis.del(\`form:\${req.body.formToken}\`);
  if (consumed === 0) return res.status(400).json({ error: 'Invalid or used token' });

  const order = await Order.create(req.body);
  res.json(order);
});
\`\`\`

**Approach 5 — Database-level deduplication** (same entity):
When inserting, check if a similar one was created recently:

\`\`\`ts
const recent = await Order.findOne({
  userId,
  total,
  createdAt: { $gte: new Date(Date.now() - 5 * 60 * 1000) },   // last 5 min
});
if (recent) return res.json({ order: recent, duplicate: true });

const order = await Order.create(...);
\`\`\`

**Which to pick?**
- **Payment, orders** → idempotency keys (industry standard).
- **Cart to order** (one user converting their single cart) → unique constraint.
- **Comment, like** → short lock on user+resource.
- **Background job** → dedupe by key in queue.

**Also protect against**:
- **Replay attack** — same request re-sent later. Idempotency key TTL handles this.
- **Concurrent transactions** — database transaction isolation.
- **Race condition** — distributed lock or unique constraint.

**For comments/likes specifically**:
\`\`\`ts
// Like doesn't need idempotency — toggle logic is naturally idempotent
await Like.findOneAndUpdate(
  { userId, postId },
  { userId, postId },
  { upsert: true, new: true }
);

await Post.updateOne(
  { _id: postId },
  { $set: { likeCount: await Like.countDocuments({ postId }) } }
);
\`\`\`

**Testing**:
\`\`\`ts
test('duplicate submit creates only one order', async () => {
  const data = { items: [...], total: 100 };
  const requests = Array(5).fill(null).map(() =>
    request(app)
      .post('/api/orders')
      .set('Idempotency-Key', 'same-key')
      .send(data)
  );
  const responses = await Promise.all(requests);

  responses.forEach(r => expect(r.status).toBe(201));
  const ids = new Set(responses.map(r => r.body.id));
  expect(ids.size).toBe(1);   // all return same order
});
\`\`\`

**Pitfalls**:
- Idempotency keys stored only server-side memory → lost on restart. Use Redis / DB.
- Lock too short → second request slips through. Too long → blocks legitimate retries.
- Not idempotent-aware response — returning different responses for same key.
- Trusting client not to retry — always protect server-side.`,
    hinglish: `### Client + server dono me protect karo. Client alone cosmetic; server alone bad UX.

### Kyun duplicates hote

- Double-click submit
- Slow network → user retry
- Confirmation page refresh → re-submit
- Flaky mobile — req success but response lost → user retry
- Bot / malicious

### Client-side (UX pehli line)

**1. Disable button submit pe**:
\\\`\\\`\\\`jsx
async function handleSubmit(e) {
  e.preventDefault();
  setSubmitting(true);
  try {
    await apiFetch('/api/orders', { method: 'POST', body: JSON.stringify(data) });
  } finally {
    setSubmitting(false);
  }
}

<button type="submit" disabled={submitting}>
  {submitting ? 'Submitting...' : 'Submit'}
</button>
\\\`\\\`\\\`

**2. Confirmation prompt** destructive/big actions pe

**3. Redirect after success** → user refresh na kar paaye

### Server-side (real protection)

**Approach 1 — Idempotency keys** (best for APIs)

Client unique key per submission generate; server dedupe:

\\\`\\\`\\\`ts
// Client
const key = crypto.randomUUID();
await fetch('/api/orders', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Idempotency-Key': key,
  },
  body: JSON.stringify(data),
});

// Server
app.post('/api/orders', async (req, res) => {
  const key = req.headers['idempotency-key'];
  if (!key) return res.status(400).json({ error: 'Idempotency-Key required' });

  const existing = await redis.get(\`idem:\${key}\`);
  if (existing) return res.json(JSON.parse(existing));

  const order = await Order.create(req.body);
  await redis.setex(\`idem:\${key}\`, 86400, JSON.stringify(order));
  res.status(201).json(order);
});
\\\`\\\`\\\`

Stripe, PayPal exactly yahi karte hain.

**Approach 2 — Natural unique constraint**

\\\`\\\`\\\`ts
OrderSchema.index({ userId: 1, cartId: 1 }, { unique: true });

try {
  const order = await Order.create({ userId, cartId, items });
  res.status(201).json(order);
} catch (err) {
  if (err.code === 11000) {
    const existing = await Order.findOne({ userId, cartId });
    return res.json(existing);
  }
  throw err;
}
\\\`\\\`\\\`

**Approach 3 — Distributed lock** (short-lived)

\\\`\\\`\\\`ts
async function withLock(key, fn) {
  const locked = await redis.set(\`lock:\${key}\`, '1', 'PX', 5000, 'NX');
  if (!locked) throw new Error('Already processing');
  try { return await fn(); }
  finally { await redis.del(\`lock:\${key}\`); }
}

app.post('/api/orders', authenticate, async (req, res) => {
  await withLock(\`order:\${req.user.sub}\`, async () => {
    const order = await Order.create(req.body);
    res.json(order);
  });
});
\\\`\\\`\\\`

**Approach 4 — Nonce/CSRF token** — server issues one-time use token

**Approach 5 — Recent-duplicate check**:
\\\`\\\`\\\`ts
const recent = await Order.findOne({
  userId,
  total,
  createdAt: { $gte: new Date(Date.now() - 5 * 60 * 1000) },
});
if (recent) return res.json({ order: recent, duplicate: true });
\\\`\\\`\\\`

### Kaunsa kab?

| Scenario | Approach |
|---|---|
| Payment, orders | **Idempotency keys** (industry std) |
| Cart → order | Natural unique constraint |
| Comment, like | Short lock on user+resource |
| Background job | Dedupe key in queue |

### Like/comment naturally idempotent

\\\`\\\`\\\`ts
// Upsert — idempotent by design
await Like.findOneAndUpdate(
  { userId, postId },
  { userId, postId },
  { upsert: true }
);
\\\`\\\`\\\`

### Testing

\\\`\\\`\\\`ts
test('duplicate submit creates only one', async () => {
  const requests = Array(5).fill(null).map(() =>
    request(app)
      .post('/api/orders')
      .set('Idempotency-Key', 'same-key')
      .send({ items: [...] })
  );
  const responses = await Promise.all(requests);
  const ids = new Set(responses.map(r => r.body.id));
  expect(ids.size).toBe(1);
});
\\\`\\\`\\\`

### Mistakes

- ❌ Idempotency key in-memory only — restart pe lost
- ❌ Lock too short — second req slips. Too long — blocks retries
- ❌ Idempotency key response different — breaking retries
- ❌ Client pe trust — always server protect
- ❌ Natural constraint miss — easy wins skip`,
    example: `// ========== 1. Client-side submit guard ==========
// React form with submit state
function OrderForm() {
  const [submitting, setSubmitting] = useState(false);
  const [idempotencyKey] = useState(() => crypto.randomUUID());

  async function handleSubmit(e) {
    e.preventDefault();
    if (submitting) return;

    setSubmitting(true);
    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Idempotency-Key': idempotencyKey,
        },
        body: JSON.stringify(data),
      });

      if (!res.ok) throw new Error('Failed');

      const order = await res.json();
      navigate(\`/orders/\${order._id}\`);   // redirect prevents refresh resubmit
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      {/* ... */}
      <button type="submit" disabled={submitting}>
        {submitting ? 'Submitting...' : 'Submit Order'}
      </button>
    </form>
  );
}

// ========== 2. Idempotency key middleware ==========
// backend/middleware/idempotency.js
import crypto from 'node:crypto';

export function idempotency(options = {}) {
  const { ttl = 86400 } = options;

  return async (req, res, next) => {
    const key = req.headers['idempotency-key'];

    if (!key) {
      return res.status(400).json({ error: 'Idempotency-Key header required' });
    }

    // Validate key format (UUID-like)
    if (!/^[a-zA-Z0-9-]{8,128}$/.test(key)) {
      return res.status(400).json({ error: 'Invalid Idempotency-Key format' });
    }

    const userId = req.user?.sub ?? 'anon';
    const redisKey = \`idem:\${userId}:\${key}\`;

    // Check for in-progress or completed
    const existing = await redis.get(redisKey);
    if (existing) {
      const data = JSON.parse(existing);
      if (data.status === 'processing') {
        return res.status(409).json({ error: 'Request still processing' });
      }
      return res.status(data.statusCode).json(data.body);
    }

    // Mark as processing
    await redis.setex(redisKey, ttl, JSON.stringify({ status: 'processing' }));

    // Hijack res.json to cache
    const originalJson = res.json.bind(res);
    res.json = function (body) {
      const statusCode = res.statusCode;
      redis.setex(redisKey, ttl, JSON.stringify({
        status: 'completed',
        statusCode,
        body,
        cachedAt: new Date(),
      })).catch(err => console.error('Idem cache error', err));

      return originalJson(body);
    };

    next();
  };
}

// Apply to mutating endpoints
app.post('/api/orders', authenticate, idempotency(), createOrder);
app.post('/api/payments', authenticate, idempotency(), processPayment);

// ========== 3. Natural unique constraint ==========
// Order model — one order per cart
const OrderSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  cartId: { type: mongoose.Schema.Types.ObjectId, ref: 'Cart', required: true },
  items: [{ productId: ObjectId, quantity: Number, price: Number }],
  total: Number,
  status: { type: String, enum: ['pending', 'paid', 'shipped'], default: 'pending' },
}, { timestamps: true });

// Unique index — one order per (userId, cartId)
OrderSchema.index({ userId: 1, cartId: 1 }, { unique: true });

export const Order = mongoose.model('Order', OrderSchema);

// Route handler
router.post('/orders', authenticate, async (req, res) => {
  const { cartId } = req.body;
  const userId = req.user.sub;

  try {
    const order = await Order.create({
      userId,
      cartId,
      items: req.body.items,
      total: req.body.total,
    });
    res.status(201).json(order);
  } catch (err) {
    if (err.code === 11000) {   // duplicate key error
      // Return existing order instead of error
      const existing = await Order.findOne({ userId, cartId });
      return res.status(200).json({ ...existing.toObject(), duplicate: true });
    }
    throw err;
  }
});

// ========== 4. Distributed lock ==========
// backend/lib/lock.js
export class Lock {
  constructor(redis) { this.redis = redis; }

  async acquire(key, ttlMs = 5000) {
    const token = crypto.randomUUID();
    const result = await this.redis.set(
      \`lock:\${key}\`,
      token,
      'PX', ttlMs,
      'NX'
    );
    return result === 'OK' ? token : null;
  }

  async release(key, token) {
    // Lua script — only release if we own it
    const script = \`
      if redis.call("get", KEYS[1]) == ARGV[1] then
        return redis.call("del", KEYS[1])
      else
        return 0
      end
    \`;
    return this.redis.eval(script, 1, \`lock:\${key}\`, token);
  }

  async withLock(key, fn, ttlMs = 5000) {
    const token = await this.acquire(key, ttlMs);
    if (!token) {
      const err = new Error('Already processing');
      err.status = 409;
      throw err;
    }
    try {
      return await fn();
    } finally {
      await this.release(key, token);
    }
  }
}

const lock = new Lock(redis);

// Usage
router.post('/orders', authenticate, async (req, res, next) => {
  try {
    const result = await lock.withLock(
      \`order:\${req.user.sub}:\${req.body.cartId}\`,
      async () => {
        const order = await Order.create({
          userId: req.user.sub,
          cartId: req.body.cartId,
          ...
        });
        return order;
      },
      10000   // 10s
    );
    res.status(201).json(result);
  } catch (err) {
    next(err);
  }
});

// ========== 5. One-time token (nonce) ==========
router.get('/form-token', authenticate, async (req, res) => {
  const token = crypto.randomUUID();
  await redis.setex(\`token:\${req.user.sub}:\${token}\`, 3600, '1');   // 1h TTL
  res.json({ token });
});

router.post('/orders', authenticate, async (req, res) => {
  const { formToken, ...data } = req.body;
  if (!formToken) return res.status(400).json({ error: 'formToken required' });

  // Atomic consume — DEL returns count removed
  const consumed = await redis.del(\`token:\${req.user.sub}:\${formToken}\`);
  if (consumed === 0) {
    return res.status(400).json({ error: 'Invalid or already-used token' });
  }

  const order = await Order.create({ userId: req.user.sub, ...data });
  res.status(201).json(order);
});

// Frontend
async function getFormToken() {
  const res = await fetch('/api/form-token', { credentials: 'include' });
  const { token } = await res.json();
  return token;
}

function OrderForm() {
  const [formToken, setFormToken] = useState('');
  useEffect(() => { getFormToken().then(setFormToken); }, []);

  async function handleSubmit() {
    await fetch('/api/orders', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...data, formToken }),
    });
  }
}

// ========== 6. Recent duplicate detection ==========
router.post('/comments', authenticate, async (req, res) => {
  const { postId, text } = req.body;
  const userId = req.user.sub;

  // Last 60 seconds — same user, same post, same text = duplicate
  const recent = await Comment.findOne({
    userId,
    postId,
    text,
    createdAt: { $gte: new Date(Date.now() - 60 * 1000) },
  });

  if (recent) {
    return res.status(200).json({ ...recent.toObject(), duplicate: true });
  }

  const comment = await Comment.create({ userId, postId, text });
  res.status(201).json(comment);
});

// ========== 7. Upsert for naturally-idempotent ops ==========
// Like/unlike — idempotent toggle
router.post('/posts/:id/like', authenticate, async (req, res) => {
  const existing = await Like.findOne({ userId: req.user.sub, postId: req.params.id });

  if (existing) {
    // Unlike
    await existing.deleteOne();
    await Post.findByIdAndUpdate(req.params.id, { $inc: { likeCount: -1 } });
    return res.json({ liked: false });
  }

  // Like
  await Like.create({ userId: req.user.sub, postId: req.params.id });
  await Post.findByIdAndUpdate(req.params.id, { $inc: { likeCount: 1 } });
  res.json({ liked: true });
});

// Or use upsert — never fails on duplicate
router.put('/posts/:id/view', async (req, res) => {
  await PostView.findOneAndUpdate(
    { userId: req.user.sub, postId: req.params.id, date: today() },
    { $inc: { views: 1 } },
    { upsert: true }
  );
  res.status(204).end();
});

// ========== 8. Dedupe queue jobs ==========
import { Queue } from 'bullmq';

const queue = new Queue('emails', { connection: redis });

// With jobId — duplicate job IDs are rejected
await queue.add('welcome', { userId }, {
  jobId: \`welcome:\${userId}\`,
  removeOnComplete: 1000,
  removeOnFail: 100,
});

// Second add with same jobId → no-op

// ========== 9. Testing idempotency ==========
import request from 'supertest';

test('duplicate POST /orders creates only one order', async () => {
  const data = {
    cartId: 'cart123',
    items: [{ productId: 'p1', quantity: 2 }],
    total: 200,
  };

  // Send 5 identical requests with same idempotency key
  const responses = await Promise.all(
    Array(5).fill(null).map(() =>
      request(app)
        .post('/api/orders')
        .set('Idempotency-Key', 'test-key-123')
        .set('Authorization', \`Bearer \${token}\`)
        .send(data)
    )
  );

  // All should succeed
  responses.forEach(r => expect([200, 201]).toContain(r.status));

  // But only one actual order in DB
  const orders = await Order.find({ cartId: 'cart123' });
  expect(orders).toHaveLength(1);

  // All should return the same order ID
  const ids = new Set(responses.map(r => r.body._id));
  expect(ids.size).toBe(1);
});

test('different idempotency keys create different orders', async () => {
  const data = { cartId: 'cart123', items: [...] };

  const r1 = await request(app)
    .post('/api/orders')
    .set('Idempotency-Key', 'key-1')
    .send(data);

  const r2 = await request(app)
    .post('/api/orders')
    .set('Idempotency-Key', 'key-2')
    .send({ ...data, cartId: 'cart456' });

  expect(r1.body._id).not.toBe(r2.body._id);
});
`,
  },
  {
    question: "Scenario: Your Node.js server crashes under heavy load — what do you check?",
    difficulty: 'Hard',
    answer: `A crashing Node server under load is almost always one of: **memory leak**, **event loop block**, **unhandled rejection**, **resource exhaustion**, or **upstream dependency failure**. Here's the diagnosis flow.

**Step 1 — What does "crash" mean?**
- **OOM (out of memory)** — Node killed by OS or exits with "JavaScript heap out of memory".
- **Uncaught exception / unhandled rejection** — process exits with error.
- **Event loop block** — process looks alive but doesn't respond.
- **File descriptor exhaustion** — "EMFILE: too many open files".
- **Native crash (segfault)** — rare, but happens in native modules.

Check your supervisor logs (PM2, Docker, ECS) for exit code + last output.

**Step 2 — Memory leak**
Symptoms: RSS grows over time, OOM kill after N hours.

**Causes**:
- Global variables / unbounded caches.
- Event listeners not removed.
- Closures holding big objects.
- \`setInterval\` not cleared.
- Stream backpressure ignored.

**Diagnose**:
\`\`\`bash
# Watch RSS
pm2 monit
# Or Node directly
node --inspect-brk app.js
# Chrome DevTools → Memory → Heap snapshot (multiple snapshots, compare)

# clinic.js
clinic doctor -- node app.js
clinic heapprofiler -- node app.js
\`\`\`

**Fix patterns**:
\`\`\`ts
// ❌ Unbounded Map
const cache = new Map();
app.use((req, res, next) => {
  cache.set(req.url, data);   // never cleaned
});

// ✓ LRU with size limit
import LRU from 'lru-cache';
const cache = new LRU({ max: 1000, ttl: 60 * 1000 });

// ❌ Event listener leak
emitter.on('event', handler);   // never removed

// ✓ Clean up
emitter.off('event', handler);
// Or AbortController
const controller = new AbortController();
emitter.on('event', handler, { signal: controller.signal });
// Later: controller.abort();
\`\`\`

**Step 3 — Event loop blocked**
Symptoms: health check fails, requests pile up, CPU at 100%.

**Causes**:
- Synchronous CPU work (\`bcrypt.hashSync\`, JSON.parse of huge data).
- Regex catastrophic backtracking.
- Deeply nested JSON serialization.
- Looping over millions of items.

**Diagnose**:
\`\`\`ts
import { monitorEventLoopDelay } from 'node:perf_hooks';
const h = monitorEventLoopDelay({ resolution: 20 });
h.enable();
setInterval(() => console.log({ p99: h.percentile(99) / 1e6 }), 5000);
\`\`\`
If p99 > 100ms → loop blocked.

**Fix**:
- Use async versions (\`bcrypt.hash\` not \`hashSync\`).
- Move CPU work to Worker Threads.
- Break big loops into chunks + \`setImmediate\`.

\`\`\`ts
// ❌ Blocks
const hash = bcrypt.hashSync(password, 10);

// ✓ Doesn't
const hash = await bcrypt.hash(password, 10);

// Big work → Worker Thread
import { Worker } from 'node:worker_threads';
const worker = new Worker('./heavyWork.js');
worker.postMessage({ data });
worker.on('message', (result) => res.json(result));
\`\`\`

**Step 4 — Unhandled rejection**
Symptoms: random process exits, cryptic stack traces.

\`\`\`ts
// Global handlers
process.on('uncaughtException', (err) => {
  logger.fatal({ err }, 'Uncaught exception');
  // Always exit — process is in unknown state
  process.exit(1);
});

process.on('unhandledRejection', (reason) => {
  logger.fatal({ reason }, 'Unhandled rejection');
  process.exit(1);
});
\`\`\`
Fix: wrap async handlers in try/catch or use \`express-async-errors\`.

**Step 5 — Resource exhaustion**

**File descriptors**:
\`\`\`
EMFILE: too many open files
\`\`\`
Causes: forgetting to \`.end()\` streams, open DB connections, un-closed WebSockets.

\`\`\`bash
# Check
ulimit -n       # soft limit
lsof -p <pid>   # open files for process
\`\`\`
Fix: raise ulimit, close streams, pool connections.

**TCP connections / ephemeral ports**:
Too many outbound HTTP calls can exhaust ports. Use \`http.Agent\` with keep-alive.

**DB connections**:
\`\`\`ts
await mongoose.connect(url, { maxPoolSize: 20 });
\`\`\`
If 50 instances × 20 = 1000 connections. Make sure DB max_connections >= 1500.

**Step 6 — Upstream failure**
If dependencies (Redis, MongoDB, external API) fail, your service should degrade, not crash:
- **Timeouts** — every external call.
- **Retries** — bounded, with backoff.
- **Circuit breaker** — stop hammering a failing service.
- **Fallback** — return cached/default on failure.

**Step 7 — Infrastructure monitoring**
What's the CPU/memory on the host?
- If CPU > 90% → scale horizontally.
- If memory maxed → leak or inefficient code.
- If disk I/O high → logs, swap, uploads.
- If network maxed → slow responses.

**Step 8 — Logs are your friend**
- Before the crash, what was the last activity?
- Any ERROR or FATAL log?
- A specific endpoint flooding?
- A specific user agent?

Structured logging (pino) makes this searchable.

**Step 9 — Prevention**
- Always have supervisor (PM2, systemd, Docker, ECS) auto-restart.
- Health checks (Kubernetes liveness, ALB health check).
- Graceful shutdown on SIGTERM.
- Resource limits in container (prevents one leaky instance from taking down host).
- Monitor + alert on memory, event loop lag, open FDs.
- Load test before big launches.

**Example root causes seen in production**:
1. \`JSON.stringify\` on circular reference caught in unhandled rejection.
2. 10 GB image loaded into memory by \`req.body\` parser.
3. \`setInterval\` for cache cleanup spawned 1000 times on reconnect.
4. Mongoose pool exhausted because slow query holds connection.
5. Memory leak from custom metric library accumulating labels.

**Scripted recovery**:
\`\`\`bash
# ECS / Kubernetes auto-restarts crashed containers
# PM2 for VM
pm2 start app.js --max-memory-restart 500M
# Restarts when RSS > 500 MB (prevents OOM)
\`\`\`

**Interview tips**:
- Start with "I'd look at logs first — what's the error?".
- Describe the systematic diagnosis (memory? event loop? FD?).
- Mention tools (clinic, pm2 monit, Chrome DevTools).
- Talk about prevention (monitoring, graceful shutdown, resource limits).`,
    hinglish: `### Node server crashes — 5 common reasons

1. **Memory leak** → OOM kill
2. **Event loop block** → unresponsive
3. **Unhandled rejection** → process exit
4. **Resource exhaustion** (FD, DB connections)
5. **Upstream failure** cascade

### Step 1 — "Crash" kya matlab?

- **OOM**: "JavaScript heap out of memory"
- **Uncaught exception/rejection**: process exit with error
- **Event loop block**: process alive but unresponsive
- **FD exhaust**: "EMFILE: too many open files"
- **Native crash**: segfault (rare)

Supervisor logs check karo (PM2, Docker, ECS) — exit code + last output.

### Step 2 — Memory leak

**Symptoms**: RSS grow over time, OOM after N hours.

**Causes**:
- Global variables / unbounded caches
- Event listeners never removed
- Closures holding big objects
- \`setInterval\` not cleared
- Stream backpressure ignore

**Diagnose**:
\\\`\\\`\\\`bash
pm2 monit
node --inspect-brk app.js
# Chrome DevTools → Memory → Heap snapshot

# clinic
clinic doctor -- node app.js
clinic heapprofiler -- node app.js
\\\`\\\`\\\`

**Fix**:
\\\`\\\`\\\`ts
// ❌ Unbounded
const cache = new Map();

// ✓ LRU with size limit
import LRU from 'lru-cache';
const cache = new LRU({ max: 1000, ttl: 60 * 1000 });

// ❌ Event listener leak
emitter.on('event', handler);

// ✓ Clean up
const controller = new AbortController();
emitter.on('event', handler, { signal: controller.signal });
// Later: controller.abort();
\\\`\\\`\\\`

### Step 3 — Event loop blocked

**Symptoms**: health check fail, requests pile, CPU 100%.

**Causes**:
- Sync CPU work (\`bcrypt.hashSync\`, JSON.parse huge)
- Regex catastrophic backtracking
- Loop over millions items

**Diagnose**:
\\\`\\\`\\\`ts
import { monitorEventLoopDelay } from 'node:perf_hooks';
const h = monitorEventLoopDelay({ resolution: 20 });
h.enable();
setInterval(() => console.log({ p99: h.percentile(99) / 1e6 }), 5000);
\\\`\\\`\\\`
p99 > 100ms → loop blocked.

**Fix**:
\\\`\\\`\\\`ts
// ❌ Blocks
const hash = bcrypt.hashSync(password, 10);

// ✓ Doesn't
const hash = await bcrypt.hash(password, 10);

// Heavy CPU → Worker Thread
import { Worker } from 'node:worker_threads';
const worker = new Worker('./heavyWork.js');
\\\`\\\`\\\`

### Step 4 — Unhandled rejection

\\\`\\\`\\\`ts
process.on('uncaughtException', (err) => {
  logger.fatal({ err }, 'Uncaught exception');
  process.exit(1);
});

process.on('unhandledRejection', (reason) => {
  logger.fatal({ reason }, 'Unhandled rejection');
  process.exit(1);
});
\\\`\\\`\\\`

Fix: async handlers wrap in try/catch or use \`express-async-errors\`.

### Step 5 — Resource exhaustion

**FD**:
\\\`\\\`\\\`
EMFILE: too many open files
\\\`\\\`\\\`
Causes: streams close nahi, DB connections, WebSockets.

\\\`\\\`\\\`bash
ulimit -n       # soft limit
lsof -p <pid>   # open files
\\\`\\\`\\\`

**DB connections**: \`maxPoolSize\` × instances <= DB max_connections.

### Step 6 — Upstream failure

External deps fail → service degrade, crash NAHI:
- **Timeouts** every external call pe
- **Retries** bounded + backoff
- **Circuit breaker** — stop hammering
- **Fallback** — cached/default

### Step 7 — Infra monitoring

- CPU > 90% → scale horizontal
- Memory maxed → leak
- Disk I/O high → logs, swap, uploads
- Network maxed → slow responses

### Step 8 — Logs friend

Crash se pehle kya hua?
- Last ERROR/FATAL log?
- Specific endpoint flood?
- Specific user agent?

Structured logging (pino) searchable.

### Step 9 — Prevention

- **Supervisor** (PM2, systemd, Docker, ECS) auto-restart
- **Health checks** (K8s liveness, ALB)
- **Graceful shutdown** on SIGTERM
- **Resource limits** container (one leak host nahi girata)
- **Monitor** memory, event loop lag, open FDs
- **Load test** before launches

### Real root causes (seen in prod)

1. JSON.stringify on circular reference
2. 10GB image loaded into memory by body parser
3. setInterval spawned 1000 times on reconnect
4. Mongoose pool exhausted by slow query
5. Custom metric library accumulating labels → leak

### Scripted recovery

\\\`\\\`\\\`bash
pm2 start app.js --max-memory-restart 500M
# Restarts when RSS > 500 MB
\\\`\\\`\\\`

### Interview tips

- "Logs pehle" — what's the error?
- **Systematic diagnosis** (memory/loop/FD)
- **Tools mention** (clinic, pm2 monit, Chrome DevTools)
- **Prevention** (monitoring, graceful shutdown, limits)`,
    example: `// ========== 1. Memory leak detection — custom metric ==========
import v8 from 'node:v8';
import { Gauge } from 'prom-client';

const heapUsedGauge = new Gauge({ name: 'node_heap_used_bytes', help: 'Heap used' });
const heapTotalGauge = new Gauge({ name: 'node_heap_total_bytes', help: 'Heap total' });
const rssGauge = new Gauge({ name: 'node_rss_bytes', help: 'Process RSS' });

setInterval(() => {
  const mem = process.memoryUsage();
  heapUsedGauge.set(mem.heapUsed);
  heapTotalGauge.set(mem.heapTotal);
  rssGauge.set(mem.rss);

  // Alert if RSS > 1 GB
  if (mem.rss > 1024 * 1024 * 1024) {
    logger.warn({ mem }, 'High memory usage');
  }
}, 10000);

// Dump heap snapshot on-demand
app.get('/admin/heap-snapshot', requireAdmin, (req, res) => {
  const filename = \`/tmp/heap-\${Date.now()}.heapsnapshot\`;
  v8.writeHeapSnapshot(filename);
  res.json({ filename });
  // Then load in Chrome DevTools → Memory → Load
});

// ========== 2. Event loop lag monitor ==========
import { monitorEventLoopDelay } from 'node:perf_hooks';
import { Histogram } from 'prom-client';

const loopDelay = new Histogram({
  name: 'node_event_loop_delay_seconds',
  help: 'Event loop delay',
  buckets: [0.001, 0.01, 0.05, 0.1, 0.5, 1],
});

const h = monitorEventLoopDelay({ resolution: 20 });
h.enable();

setInterval(() => {
  loopDelay.observe(h.mean / 1e9);
  const p99ms = h.percentile(99) / 1e6;

  if (p99ms > 100) {
    logger.warn({ p99ms }, 'Event loop lag high');
  }

  h.reset();
}, 10000);

// ========== 3. Uncaught exception handler ==========
import pino from 'pino';
const logger = pino();

process.on('uncaughtException', async (err) => {
  logger.fatal({ err }, 'Uncaught exception, exiting');

  // Try to flush logs
  try {
    await Promise.race([
      new Promise(r => setTimeout(r, 1000)),
      drainLogs(),
    ]);
  } catch {}

  // ALWAYS exit — process is in unknown state
  process.exit(1);
});

process.on('unhandledRejection', async (reason, promise) => {
  logger.fatal({ reason, promise }, 'Unhandled rejection, exiting');
  await drainLogs();
  process.exit(1);
});

// Express async wrapper
import 'express-async-errors';   // or wrap each handler manually

app.get('/some-route', async (req, res) => {
  const data = await somePromise();   // unhandled rejection auto-caught
  res.json(data);
});

// Global error middleware
app.use((err, req, res, next) => {
  logger.error({ err, path: req.path, method: req.method }, 'Request error');
  res.status(err.status ?? 500).json({
    error: process.env.NODE_ENV === 'production' ? 'Server error' : err.message,
  });
});

// ========== 4. Graceful shutdown ==========
const server = app.listen(PORT);

let shuttingDown = false;

async function shutdown(signal) {
  if (shuttingDown) return;
  shuttingDown = true;

  logger.info({ signal }, 'Starting graceful shutdown');

  // 1. Stop accepting new HTTP connections
  server.close(() => logger.info('HTTP server closed'));

  // 2. Wait for in-flight requests (max 30s)
  const forceQuit = setTimeout(() => {
    logger.error('Force quit after 30s');
    process.exit(1);
  }, 30000);

  // 3. Close DB
  try {
    await mongoose.disconnect();
    logger.info('MongoDB disconnected');
  } catch (err) {
    logger.error({ err }, 'MongoDB disconnect error');
  }

  // 4. Close Redis
  try {
    await redis.quit();
    logger.info('Redis disconnected');
  } catch (err) {
    logger.error({ err }, 'Redis disconnect error');
  }

  // 5. Close queues
  try {
    await Promise.all([emailQueue.close(), imageQueue.close()]);
    logger.info('Queues closed');
  } catch (err) {
    logger.error({ err }, 'Queue close error');
  }

  clearTimeout(forceQuit);
  process.exit(0);
}

process.on('SIGTERM', () => shutdown('SIGTERM'));
process.on('SIGINT', () => shutdown('SIGINT'));

// ========== 5. Timeout wrapper for external calls ==========
export async function withTimeout(promise, ms, msg = 'Timeout') {
  let timer;
  const timeout = new Promise((_, reject) => {
    timer = setTimeout(() => reject(new Error(msg)), ms);
  });

  try {
    return await Promise.race([promise, timeout]);
  } finally {
    clearTimeout(timer);
  }
}

// Usage
try {
  const data = await withTimeout(
    fetch('https://external-api.com/data').then(r => r.json()),
    3000,
    'External API timeout'
  );
} catch (err) {
  // Fallback to cached
  const cached = await redis.get('external-data');
  if (cached) return JSON.parse(cached);
  throw err;
}

// ========== 6. Circuit breaker for external deps ==========
import CircuitBreaker from 'opossum';

const fetchUserInfo = async (userId) => {
  const res = await fetch(\`https://api.user-info.com/\${userId}\`);
  if (!res.ok) throw new Error(\`API error: \${res.status}\`);
  return res.json();
};

const breaker = new CircuitBreaker(fetchUserInfo, {
  timeout: 3000,
  errorThresholdPercentage: 50,
  resetTimeout: 30000,
});

breaker.fallback((userId) => ({ id: userId, name: 'unknown', cached: true }));

breaker.on('open', () => {
  logger.warn('Circuit open — external API down');
  metrics.circuitOpenCounter.inc();
});

app.get('/user/:id', async (req, res) => {
  try {
    const user = await breaker.fire(req.params.id);
    res.json(user);
  } catch (err) {
    res.status(503).json({ error: 'Service degraded' });
  }
});

// ========== 7. Keep-alive for outbound connections ==========
import { Agent } from 'node:http';
import { Agent as HttpsAgent } from 'node:https';

export const httpAgent = new Agent({
  keepAlive: true,
  maxSockets: 100,
  maxFreeSockets: 10,
  timeout: 60000,
  keepAliveMsecs: 1000,
});

export const httpsAgent = new HttpsAgent({
  keepAlive: true,
  maxSockets: 100,
  timeout: 60000,
});

// Use in fetch
await fetch(url, { agent: httpsAgent });

// Or set globally for axios
axios.defaults.httpAgent = httpAgent;
axios.defaults.httpsAgent = httpsAgent;

// ========== 8. Health check endpoint ==========
app.get('/health', async (req, res) => {
  const checks = { ok: true, checks: {} };

  // DB check
  try {
    await Promise.race([
      mongoose.connection.db.admin().ping(),
      new Promise((_, r) => setTimeout(() => r(new Error('timeout')), 1000)),
    ]);
    checks.checks.db = { ok: true };
  } catch (err) {
    checks.checks.db = { ok: false, error: err.message };
    checks.ok = false;
  }

  // Redis check
  try {
    const pong = await Promise.race([
      redis.ping(),
      new Promise((_, r) => setTimeout(() => r(new Error('timeout')), 500)),
    ]);
    checks.checks.redis = { ok: pong === 'PONG' };
  } catch (err) {
    checks.checks.redis = { ok: false, error: err.message };
    checks.ok = false;
  }

  // Event loop lag
  const lag = h.percentile(99) / 1e6;
  checks.checks.eventLoop = { lag, ok: lag < 500 };
  if (lag > 500) checks.ok = false;

  // Memory
  const mem = process.memoryUsage();
  checks.checks.memory = {
    rssMb: Math.round(mem.rss / 1024 / 1024),
    ok: mem.rss < 1024 * 1024 * 1024,
  };

  res.status(checks.ok ? 200 : 503).json(checks);
});

// ========== 9. PM2 ecosystem with limits ==========
// ecosystem.config.js
module.exports = {
  apps: [{
    name: 'api',
    script: './dist/server.js',
    instances: 'max',
    exec_mode: 'cluster',
    max_memory_restart: '500M',
    max_restarts: 10,
    min_uptime: '10s',
    error_file: './logs/err.log',
    out_file: './logs/out.log',
    time: true,
    env: {
      NODE_ENV: 'production',
      NODE_OPTIONS: '--max-old-space-size=450',   // limit heap to 450 MB
    },
  }],
};

// Deploy:
// $ pm2 start ecosystem.config.js
// $ pm2 save

// ========== 10. Docker / ECS resource limits ==========
// Dockerfile
FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --production
COPY . .
EXPOSE 3000
# Limit Node heap to container memory minus 100 MB
ENV NODE_OPTIONS="--max-old-space-size=900"
CMD ["node", "dist/server.js"]

// ECS task definition
// "memory": 1024,         // hard limit
// "memoryReservation": 512, // soft reserve
// "cpu": 512,              // 0.5 vCPU
// "healthCheck": {
//   "command": ["CMD", "wget", "-q", "-O", "-", "http://localhost:3000/health"],
//   "interval": 30, "timeout": 5, "retries": 3
// }

// If container exceeds 1024 MB, ECS kills + restarts

// ========== 11. Incident response playbook ==========
// When Node crashes in prod:
//
// 1. Check supervisor restart count (ECS events / PM2 status)
//    Is it crashing repeatedly? Or a one-time blip?
//
// 2. Read the last 100 lines of logs
//    $ kubectl logs -l app=api --tail=100 --previous   # before crash
//
// 3. Check metrics dashboard (Grafana):
//    - Memory climbing over time? → Leak
//    - CPU spike at crash time? → Event loop blocked
//    - FD count? → Resource exhaustion
//    - External API error rate? → Upstream issue
//
// 4. If recent deploy, consider rollback
//
// 5. Dump heap snapshot from a live instance
//    $ kill -USR2 <pid>   # or trigger admin endpoint
//
// 6. Open shell in a running container
//    $ kubectl exec -it api-pod -- sh
//    $ node --inspect ... debug session
//
// 7. Post-mortem:
//    - Root cause
//    - Why monitoring didn't catch it earlier
//    - Prevention (test, alert, guard)
`,
  },
  {
    question: "Scenario: Your database is overloaded — how do you offload traffic and keep uptime?",
    difficulty: 'Hard',
    answer: `A hot database is a 2-sided fix: **reduce load** and **scale capacity**. Do both, in that order — scaling an inefficient DB just delays the real problem.

**Step 1 — Measure the pressure**
What's overloaded?
- CPU on primary.
- Memory / page cache hit rate.
- Disk I/O.
- Connections.
- Slow query log.
- Replication lag.

**Immediate relief (minutes)**:

**1. Identify + kill runaway queries**
\`\`\`js
db.currentOp();   // long-running ops
db.killOp(<opid>);
\`\`\`
A single bad query can tank everything. Kill, then fix.

**2. Rate limit / throttle writes**
If users are hammering a write endpoint, apply rate limits. Push writes to a queue for batch processing.

**3. Scale up (vertical)**
Atlas: tier up with a few clicks. 15-30 min downtime for primary failover, but takes pressure off immediately.

**4. Add more replicas**
Reads can go to secondaries. In Mongoose:
\`\`\`ts
const user = await User.find().read('secondaryPreferred');
\`\`\`

**5. Enable query result caching**
Redis in front of hot queries:
\`\`\`ts
async function getPopularPosts() {
  const cached = await redis.get('popular');
  if (cached) return JSON.parse(cached);
  const posts = await Post.find(...).lean();
  await redis.setex('popular', 300, JSON.stringify(posts));
  return posts;
}
\`\`\`

**Short-term fixes (hours)**:

**1. Audit + optimize hot queries**
- \`db.setProfilingLevel(1, { slowms: 50 })\`.
- Explain each slow query, add missing indexes.
- Use \`.lean()\`, projections, limits.

**2. Add critical indexes**
Background-build to not lock:
\`\`\`js
db.orders.createIndex(
  { userId: 1, status: 1, createdAt: -1 },
  { background: true }
);
\`\`\`

**3. Pagination with cursors (not skip)**
Skip is O(skip). Use \`_id > lastId\`.

**4. Increase connection pool**
If connections maxed, raise \`maxPoolSize\`. Make sure DB allows it.

**5. Move writes to queue**
Instead of hitting DB directly on user action, queue it:
\`\`\`ts
// Request handler — fast
await writeQueue.add('createOrder', data);
res.json({ status: 'queued' });

// Worker — batched DB writes
const batch = [];
worker.on('job', (job) => batch.push(job.data));
setInterval(() => {
  if (batch.length) {
    Order.insertMany(batch.splice(0, 100));
  }
}, 1000);
\`\`\`

**Medium-term (days)**:

**1. Caching strategy**
- Redis for session, hot reads, rate limits.
- Browser cache for static.
- CDN for API responses (with careful cache keys).

**2. Materialized views / aggregates**
For reports:
\`\`\`js
db.orderSummary.createView(
  'orderSummary',
  'orders',
  [{ $group: { _id: '$userId', total: { $sum: '$total' } } }]
);
// Or scheduled job: $merge into a collection every N minutes
\`\`\`

**3. Precomputed counters**
Don't do \`COUNT(*)\` on every page view — store \`viewCount\` field, increment atomically.

**4. Denormalize** for read-heavy paths.

**5. Read replicas + routing**
\`\`\`ts
const dbWrite = mongoose.createConnection(WRITE_URL);
const dbRead = mongoose.createConnection(READ_URL, { readPreference: 'secondary' });
\`\`\`

**Long-term (weeks)**:

**1. Sharding**
Partition data across multiple DBs. MongoDB native support, but complex.

**2. Database per service**
Split by domain (users, orders, notifications) into separate DBs.

**3. CQRS**
- Write optimized DB (Mongo).
- Read optimized store (Elasticsearch, Redis, columnar DB).
- Sync via events.

**4. Event sourcing**
Append-only event log. Read model derived from events.

**5. Separate workloads**
- OLTP (transactional) — MongoDB.
- OLAP (analytics) — Snowflake, BigQuery, Redshift.
- Search — Elasticsearch.
- Cache — Redis.

**Keep uptime during fixes**:
- **Background indexes** (\`{background: true}\`).
- **Rolling deploys** of index changes.
- **Atlas-style managed scaling** — no app downtime.
- **Feature flags** — turn off heavy endpoints temporarily.
- **Graceful degradation** — partial results better than 500s.
- **Read-only mode** for critical crisis (disable new writes, keep reads working).

**Prevention**:
- Load test in staging.
- Monitor DB CPU + slow query log.
- Alert on query time p95.
- Regular index audits.
- Capacity planning — scale **before** red line.

**Pitfalls**:
- Just adding capacity without fixing slow queries → cost explodes.
- Caching everything → stale data bugs.
- Sharding too early → operational burden.
- Microservices too early → distributed complexity.

**Interview framing**:
Think in 3 time horizons:
1. **Now** — kill runaway, add replicas, rate limit.
2. **Days** — index, cache, queue writes.
3. **Weeks** — architectural (CQRS, sharding).

Interviewers look for someone who doesn't just say "scale up" but talks about **both reducing load and growing capacity**.`,
    hinglish: `### 2-sided fix: load reduce + capacity grow

Scale karne se pehle inefficient queries fix karo, warna cost explode hoga.

### Step 1 — Measure pressure

- CPU primary pe
- Memory / page cache hit rate
- Disk I/O
- Connections
- Slow query log
- Replication lag

### Immediate relief (minutes)

**1. Runaway queries kill**
\\\`\\\`\\\`js
db.currentOp();   // long-running
db.killOp(<opid>);
\\\`\\\`\\\`

**2. Rate limit writes**
Users hammer karte → rate limit + queue batch processing.

**3. Scale up vertically** (Atlas tier up — 15-30 min downtime, but instant relief)

**4. More replicas** — reads secondaries pe:
\\\`\\\`\\\`ts
const user = await User.find().read('secondaryPreferred');
\\\`\\\`\\\`

**5. Query cache** Redis me hot queries:
\\\`\\\`\\\`ts
const cached = await redis.get('popular');
if (cached) return JSON.parse(cached);
const posts = await Post.find(...).lean();
await redis.setex('popular', 300, JSON.stringify(posts));
\\\`\\\`\\\`

### Short-term fixes (hours)

**1. Hot queries audit + optimize**
- \`setProfilingLevel(1, { slowms: 50 })\`
- Explain + indexes add
- \`.lean()\`, projections, limits

**2. Critical indexes (background build)**
\\\`\\\`\\\`js
db.orders.createIndex(
  { userId: 1, status: 1, createdAt: -1 },
  { background: true }
);
\\\`\\\`\\\`

**3. Cursor pagination** (skip is O(skip))

**4. Connection pool increase**

**5. Writes → queue** (batch inserts)

### Medium-term (days)

**1. Caching strategy** — Redis session+hot, CDN API, browser static

**2. Materialized views** — pre-aggregated data

**3. Precomputed counters** — \`$inc viewCount\`, not \`COUNT(*)\`

**4. Denormalize** read-heavy paths

**5. Read replicas routing**
\\\`\\\`\\\`ts
const dbWrite = mongoose.createConnection(WRITE_URL);
const dbRead = mongoose.createConnection(READ_URL, { readPreference: 'secondary' });
\\\`\\\`\\\`

### Long-term (weeks)

**1. Sharding** — partition data across DBs (MongoDB native support)

**2. DB per service** — split by domain (users/orders/notifications alag DBs)

**3. CQRS** — write Mongo, read Elasticsearch/Redis, event sync

**4. Event sourcing** — append-only log

**5. Workloads separate**:
- OLTP → MongoDB
- OLAP → Snowflake, BigQuery
- Search → Elasticsearch
- Cache → Redis

### Uptime maintain karte waqt

- **Background indexes**
- **Rolling deploys**
- **Atlas managed scaling** — no app downtime
- **Feature flags** — heavy endpoints temp off
- **Graceful degradation** — partial > 500
- **Read-only mode** crisis me (writes off, reads chalu)

### Prevention

- Load test staging
- Monitor DB CPU + slow queries
- Alert p95 query time
- Index audits regular
- Capacity plan **before** red line

### Mistakes

- ❌ Sirf capacity add, queries fix nahi — cost explode
- ❌ Everything cache — stale bugs
- ❌ Sharding jaldi — ops burden
- ❌ Microservices jaldi — distributed complexity
- ❌ Scale up sirf, horizontal scale nahi

### Interview framing — 3 time horizons

1. **Now**: kill runaway, replicas, rate limit
2. **Days**: index, cache, queue writes
3. **Weeks**: architectural (CQRS, sharding)

**Load reduce + capacity grow** — dono baat karo, interviewer impress.`,
    example: `// ========== 1. Immediate relief — kill runaway queries ==========
// MongoDB shell / Compass
db.currentOp({ "active": true, "secs_running": { "$gt": 10 } });
// Shows ops running > 10 seconds
// [
//   { opid: 1234, op: "query", ns: "app.orders", secs_running: 45, ... }
// ]

db.killOp(1234);   // kill specific op

// Or via Node
const ops = await db.command({ currentOp: 1, secs_running: { $gt: 10 } });
for (const op of ops.inprog) {
  if (op.ns !== 'admin.$cmd') {
    await db.command({ killOp: 1, op: op.opid });
  }
}

// ========== 2. Add replicas + route reads ==========
// Mongoose — read from secondary
const posts = await Post.find()
  .read('secondaryPreferred')   // reads from secondary if available
  .lean();

// Mongoose global default
mongoose.set('read', 'secondaryPreferred');

// Or separate connections for read/write
const readConn = mongoose.createConnection(READ_URL, {
  readPreference: 'secondary',
});
const writeConn = mongoose.createConnection(WRITE_URL);

const UserRead = readConn.model('User', UserSchema);
const UserWrite = writeConn.model('User', UserSchema);

// ========== 3. Cache hot queries in Redis ==========
// Multi-layer cache
import LRU from 'lru-cache';

const memCache = new LRU({ max: 1000, ttl: 30 * 1000 });

export async function cachedQuery(key, ttl, fetcher) {
  // L1: in-memory
  if (memCache.has(key)) {
    metrics.cacheHit.inc({ layer: 'memory' });
    return memCache.get(key);
  }

  // L2: Redis
  const cached = await redis.get(key);
  if (cached) {
    metrics.cacheHit.inc({ layer: 'redis' });
    const parsed = JSON.parse(cached);
    memCache.set(key, parsed);
    return parsed;
  }

  // L3: DB
  metrics.cacheMiss.inc();
  const fresh = await fetcher();

  await redis.setex(key, ttl, JSON.stringify(fresh));
  memCache.set(key, fresh);
  return fresh;
}

// Usage
const posts = await cachedQuery('posts:popular', 300, () =>
  Post.find({ featured: true }).sort({ views: -1 }).limit(20).lean()
);

// ========== 4. Background indexes ==========
// Running indexes in production without locking
await Order.collection.createIndex(
  { userId: 1, status: 1, createdAt: -1 },
  {
    background: true,              // doesn't lock
    name: 'user_status_createdAt',
  }
);

// Check progress
const progress = await db.command({ currentOp: 1, "msg": /Index Build/ });

// Build replica-first (Atlas handles automatically)
// For self-hosted: step through members, build on each secondary, then primary

// ========== 5. Write queue — batch inserts ==========
// Instead of hitting DB on every event, batch
import { Queue, Worker } from 'bullmq';

const writeQueue = new Queue('writes', { connection: redis });

// In request handler — queue it
router.post('/analytics/event', async (req, res) => {
  await writeQueue.add('event', {
    userId: req.user.sub,
    event: req.body.event,
    at: new Date(),
  });
  res.status(202).json({ queued: true });
});

// Worker — batch inserts every second
let batch = [];

new Worker('writes', async (job) => {
  batch.push(job.data);
}, { connection: redis, concurrency: 1 });

setInterval(async () => {
  if (batch.length === 0) return;

  const toInsert = batch.splice(0, 1000);
  try {
    await AnalyticsEvent.insertMany(toInsert, { ordered: false });
  } catch (err) {
    // Re-queue failed
    for (const item of toInsert) {
      await writeQueue.add('event', item, { attempts: 3 });
    }
  }
}, 1000);

// ========== 6. Precomputed counters ==========
// ❌ Expensive on every request
const likeCount = await Like.countDocuments({ postId });

// ✓ Pre-aggregated counter, atomic update
PostSchema.add({ likeCount: { type: Number, default: 0 } });

// On like
await Post.findByIdAndUpdate(postId, { $inc: { likeCount: 1 } });

// On unlike
await Post.findByIdAndUpdate(postId, { $inc: { likeCount: -1 } });

// Periodic reconciliation (correct drift)
async function reconcileCounts() {
  const posts = await Post.find().select('_id likeCount').lean();
  for (const post of posts) {
    const actual = await Like.countDocuments({ postId: post._id });
    if (actual !== post.likeCount) {
      await Post.findByIdAndUpdate(post._id, { $set: { likeCount: actual } });
    }
  }
}
// Run daily at low-traffic time

// ========== 7. Materialized view ==========
// Store pre-computed data
const DailyStatsSchema = new mongoose.Schema({
  date: { type: Date, index: true, unique: true },
  totalOrders: Number,
  totalRevenue: Number,
  topProducts: [{ productId: ObjectId, count: Number }],
});

const DailyStats = mongoose.model('DailyStats', DailyStatsSchema);

// Nightly job (via BullMQ scheduled)
async function computeDailyStats(date) {
  const start = startOfDay(date);
  const end = endOfDay(date);

  const stats = await Order.aggregate([
    { $match: { createdAt: { $gte: start, $lte: end }, status: 'paid' } },
    { $facet: {
        summary: [{ $group: { _id: null, totalOrders: { $sum: 1 }, totalRevenue: { $sum: '$total' } } }],
        topProducts: [
          { $unwind: '$items' },
          { $group: { _id: '$items.productId', count: { $sum: '$items.quantity' } } },
          { $sort: { count: -1 } },
          { $limit: 10 },
        ],
    }},
  ]);

  await DailyStats.findOneAndUpdate(
    { date: start },
    { date: start, ...stats[0] },
    { upsert: true }
  );
}

// Dashboard query — reads precomputed, blazing fast
const stats = await DailyStats.find({
  date: { $gte: new Date(Date.now() - 30 * 86400000) },
}).sort({ date: -1 });

// ========== 8. Read-only mode (emergency) ==========
// Feature flag to disable writes during crisis
const READ_ONLY_MODE = process.env.READ_ONLY_MODE === 'true';

function rejectWrites(req, res, next) {
  if (READ_ONLY_MODE && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(req.method)) {
    return res.status(503).json({
      error: 'Service under maintenance',
      message: 'Write operations temporarily disabled. Try again in a few minutes.',
    });
  }
  next();
}

app.use('/api', rejectWrites);

// Set READ_ONLY_MODE=true in env and redeploy — writes blocked
// Reads still work

// ========== 9. Graceful degradation ==========
async function getFeed(userId) {
  try {
    // Try personalized feed
    return await cachedQuery(\`feed:\${userId}\`, 60, async () => {
      return Post.find({ ... complex query ... }).populate(...).lean();
    });
  } catch (err) {
    logger.warn({ err, userId }, 'Personalized feed failed, falling back');

    // Fallback to generic popular posts
    return cachedQuery('feed:popular', 300, async () => {
      return Post.find({ featured: true }).sort({ views: -1 }).limit(20).lean();
    });
  }
}

// ========== 10. Connection pool sizing ==========
// Monitor active connections
import { Gauge } from 'prom-client';

const mongoConns = new Gauge({ name: 'mongo_connections', help: 'Mongo connections' });

setInterval(() => {
  const serverStatus = mongoose.connection.db?.serverStatus;
  if (serverStatus) {
    mongoConns.set(serverStatus.connections.current);
  }
}, 10000);

// Adjust pool
await mongoose.connect(MONGO_URL, {
  maxPoolSize: 20,        // raise if your DB allows
  minPoolSize: 5,
  waitQueueTimeoutMS: 5000,
});

// ========== 11. Sharding (overview) ==========
// MongoDB sharding — only when single server really can't hold data

// Shard by userId (hashed for even distribution)
// sh.shardCollection("app.orders", { "userId": "hashed" });

// Now orders collection split across shard servers
// Queries by userId go to one shard (fast)
// Queries without userId span all shards (slower)

// ========== 12. CQRS pattern (overview) ==========
// Write to Mongo, read from Elasticsearch
// Mongo = source of truth, ES = optimized for search/analytics

async function createOrder(data) {
  const order = await Order.create(data);   // write to Mongo
  await esClient.index({
    index: 'orders',
    id: order._id.toString(),
    body: {
      userId: order.userId,
      status: order.status,
      total: order.total,
      items: order.items,
      createdAt: order.createdAt,
    },
  });
  return order;
}

// Read for search / dashboard — from ES (fast aggregations)
async function searchOrders(query) {
  const result = await esClient.search({
    index: 'orders',
    body: {
      query: { match: { status: query.status } },
      aggs: {
        total_revenue: { sum: { field: 'total' } },
      },
    },
  });
  return result;
}

// Sync via change stream if ES lags behind
Order.watch().on('change', async (change) => {
  await esClient.update({
    index: 'orders',
    id: change.documentKey._id.toString(),
    body: { doc: change.fullDocument },
  });
});

// ========== 13. Scheduled scaling ==========
// If you know peak hours (shopping sale), pre-scale
// AWS Application Auto Scaling scheduled action:
// Scale from 10 to 50 instances at 9 AM
// Scale back to 10 at midnight
// Prevents cold-scaling during traffic spike
`,
  },

];
