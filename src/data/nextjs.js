export const nextjs = [
  {
    question: "What is Next.js, and what problems does it solve compared to a plain React SPA?",
    difficulty: 'Easy',
    answer: `Next.js is a **React framework** by Vercel that adds production-grade features on top of React: file-based routing, multiple rendering modes (SSR, SSG, ISR, streaming), API routes, image/font optimization, built-in bundling and code splitting.

**Problems it solves vs a plain React SPA (like Vite + React):**
- **Initial load & SEO**: a React SPA ships a blank HTML + JS that must boot before anything renders → bad for SEO and first paint. Next.js pre-renders HTML on the server or at build time so crawlers and users see content immediately.
- **Routing**: SPA needs React Router + manual config. Next.js reads your file structure as routes.
- **Backend endpoints**: SPA needs a separate Node/Express server. Next.js has API routes / route handlers in the same project.
- **Performance defaults**: automatic code splitting per route, image optimization (\`next/image\`), font optimization (\`next/font\`), script loading strategies (\`next/script\`).
- **Deployment**: one-click on Vercel; supports Node, Edge, and static export.

**Trade-off**: more opinionated, bigger learning surface (App Router + Server Components), and server infrastructure needed unless you use static export.`,
    hinglish: `### Simple me samjho

**React SPA (Vite/CRA)** me tum ek blank HTML + bada JS bundle bhejte ho. Browser pehle JS download karta hai, phir React chalakar UI banata hai. Google crawler ko shuru me kuch content nahi dikhta → **SEO problem**. User ko bhi "white screen" delay dikhta hai.

**Next.js** ye problem solve karta hai:
- Server pe (ya build time pe) HTML bana kar bhejta hai → user aur Google ko content turant dikhta hai
- Folder structure = routes (no React Router setup)
- Ek hi project me frontend + backend (\\\`app/api/\\\` endpoints)
- Image, font, script optimization built-in

### Ek analogy

React SPA = **empty restaurant** jahan tum baith ke menu order karte ho, phir kitchen cook karta hai (lambi delay).
Next.js SSR = **ready buffet** — plate (HTML) already laga hua milta hai, tum direct khana shuru kar sakte ho.

### Kab Next.js use karu?

- **Public-facing sites** (marketing, blog, e-commerce) jahan SEO matter karta hai
- **Multi-page apps** with heavy routing
- **Full-stack apps** jahan backend + frontend same project me chahiye

### Kab NOT Next.js?

- Internal dashboard jahan SEO matter nahi karta aur login ke baad hi content aata hai → Vite + React zyada simple hai
- Native mobile app → React Native
- Pure static landing page → Astro / plain HTML`,
    example: `// -------- Plain React SPA (Vite) --------
// index.html — SENT TO BROWSER:
// <html>
//   <body>
//     <div id="root"></div>              ← empty!
//     <script src="/bundle.js"></script>  ← must download + run
//   </body>
// </html>
// User sees nothing until bundle.js loads + React renders.
// Google crawler sees <div id="root"></div> → thinks page is empty.

// -------- Next.js (SSR / SSG) --------
// app/page.tsx — RENDERED ON SERVER:
export default async function HomePage() {
  const products = await fetch('https://api.example.com/products').then(r => r.json());
  return (
    <main>
      <h1>Our Products</h1>
      <ul>
        {products.map(p => <li key={p.id}>{p.name} — \${p.price}</li>)}
      </ul>
    </main>
  );
}

// HTML sent to browser:
// <main>
//   <h1>Our Products</h1>
//   <ul>
//     <li>Shirt — $20</li>
//     <li>Shoe — $40</li>
//   </ul>
// </main>
// User sees content immediately. Google indexes it. ✓

// -------- File-based routing (free) --------
// app/
//   page.tsx           → /
//   about/page.tsx     → /about
//   products/[id]/page.tsx  → /products/123
//   api/health/route.ts     → /api/health  (backend endpoint)
`,
  },
  {
    question: "How does file-based routing work in Next.js (Pages Router vs App Router)?",
    difficulty: 'Easy',
    answer: `In Next.js, **folder structure = URL structure** — no \`react-router\` config.

**Pages Router (\`pages/\` directory, older)**:
- Each file in \`pages/\` becomes a route.
- \`pages/index.tsx\` → \`/\`
- \`pages/about.tsx\` → \`/about\`
- \`pages/blog/[slug].tsx\` → \`/blog/anything\` (dynamic)
- \`pages/api/users.ts\` → \`/api/users\` (backend endpoint)

**App Router (\`app/\` directory, Next.js 13+, default now)**:
- Each folder is a route segment; special files define behavior:
  - \`page.tsx\` → the route's UI (required for a route to exist)
  - \`layout.tsx\` → shared wrapper for this segment + children
  - \`loading.tsx\` → suspense fallback while page loads
  - \`error.tsx\` → error boundary for this segment
  - \`not-found.tsx\` → 404 UI
  - \`route.ts\` → backend endpoint (GET/POST handlers)
- \`app/page.tsx\` → \`/\`
- \`app/about/page.tsx\` → \`/about\`
- \`app/blog/[slug]/page.tsx\` → \`/blog/anything\`

**Key App Router features**: nested layouts, React Server Components by default, streaming with Suspense, co-location of loading/error UI.`,
    hinglish: `### Zero config routing

Normal React me tum karte ho:
\\\`\\\`\\\`jsx
<BrowserRouter>
  <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/about" element={<About />} />
    <Route path="/blog/:slug" element={<Blog />} />
  </Routes>
</BrowserRouter>
\\\`\\\`\\\`

Next.js me tum sirf **folder banate ho**. Woh URL ban jaata hai. Bas.

### Pages Router (purana)

\\\`\\\`\\\`
pages/
  index.tsx        → /
  about.tsx        → /about
  blog/[slug].tsx  → /blog/hello, /blog/world, etc.
  api/users.ts     → /api/users  ← backend endpoint!
\\\`\\\`\\\`

### App Router (naya, default)

Folder hi route hai, par **har folder me \\\`page.tsx\\\` chahiye** route exist karne ke liye. Special files:

| File            | Kya karta hai                           |
|-----------------|----------------------------------------|
| \\\`page.tsx\\\`     | Route ka UI (compulsory)               |
| \\\`layout.tsx\\\`   | Wrapper jo persist karta hai navigation pe |
| \\\`loading.tsx\\\`  | Jab page load ho raha ho — loader dikhao |
| \\\`error.tsx\\\`    | Error boundary (crash handle karo)       |
| \\\`not-found.tsx\\\`| 404 page                                 |
| \\\`route.ts\\\`     | API endpoint (GET/POST)                 |

### Jab confuse ho

- **New project** → App Router use karo (default, future-proof)
- **Old project migration** → Pages Router pe reh sakte ho; dono coexist bhi kar sakte hain`,
    example: `// ========== Pages Router ==========
// File tree:
// pages/
//   index.tsx        → /
//   about.tsx        → /about
//   contact.tsx      → /contact
//   blog/
//     index.tsx      → /blog
//     [slug].tsx     → /blog/hello, /blog/world, etc.
//   api/
//     users.ts       → /api/users

// pages/about.tsx
export default function About() {
  return <h1>About us</h1>;
}

// pages/blog/[slug].tsx
import { useRouter } from 'next/router';
export default function BlogPost() {
  const { slug } = useRouter().query;
  return <h1>Reading: {slug}</h1>;
}

// ========== App Router (recommended) ==========
// File tree:
// app/
//   layout.tsx              → root wrapper (html/body)
//   page.tsx                → /
//   about/
//     page.tsx              → /about
//   blog/
//     layout.tsx            → wraps all /blog/* pages
//     page.tsx              → /blog
//     [slug]/
//       page.tsx            → /blog/hello
//       loading.tsx         → loader while /blog/:slug loads
//       error.tsx           → error UI if it crashes
//   api/
//     users/
//       route.ts            → /api/users

// app/blog/[slug]/page.tsx (Server Component by default!)
export default async function BlogPost({ params }: { params: { slug: string } }) {
  const post = await fetch(\\\`https://api.example.com/posts/\\\${params.slug}\\\`)
    .then(r => r.json());
  return (
    <article>
      <h1>{post.title}</h1>
      <p>{post.body}</p>
    </article>
  );
}

// app/blog/[slug]/loading.tsx
export default function Loading() {
  return <p>Loading post...</p>;  // shown via <Suspense> while fetch pending
}

// app/api/users/route.ts (backend endpoint!)
import { NextResponse } from 'next/server';
export async function GET() {
  return NextResponse.json({ users: [{ id: 1, name: 'Anurudh' }] });
}
export async function POST(req: Request) {
  const body = await req.json();
  return NextResponse.json({ created: body }, { status: 201 });
}
`,
  },
  {
    question: "What are the main differences between the Pages Router and the App Router?",
    difficulty: 'Medium',
    answer: `**Pages Router** (\`pages/\` dir, Next.js ≤ 12 default, still supported):
- Routing: each file in \`pages/\` is a route.
- Data fetching: \`getStaticProps\`, \`getServerSideProps\`, \`getStaticPaths\`.
- Components: **all Client Components** (regular React).
- Layouts: manual (e.g., wrap in \`_app.tsx\`, or per-page \`getLayout\`).
- API: \`pages/api/*\` with Node \`req/res\`.
- Metadata: \`next/head\`.

**App Router** (\`app/\` dir, Next.js 13+, current default):
- Routing: folder-based with special files (\`page\`, \`layout\`, \`loading\`, \`error\`, \`route\`).
- Data fetching: **direct \`fetch\` inside Server Components** (async components); \`cache\` + \`revalidate\` options control caching.
- Components: **React Server Components by default** + mark Client Components with \`"use client"\`.
- Layouts: nested, co-located, persist across navigation (preserves state).
- API: \`route.ts\` handlers using Web Request/Response APIs.
- Metadata: Metadata API (\`export const metadata\` or \`generateMetadata\`).
- Extras: streaming (Suspense), server actions, parallel routes, intercepting routes, route groups.

**Summary**: App Router = modern, server-first, nested; Pages Router = simpler mental model, battle-tested. Can coexist in the same project during migration.`,
    hinglish: `### Ek table me dono compare

| Feature            | Pages Router                | App Router                       |
|--------------------|-----------------------------|----------------------------------|
| Folder             | \\\`pages/\\\`                   | \\\`app/\\\`                          |
| Route file         | \\\`pages/about.tsx\\\`          | \\\`app/about/page.tsx\\\`            |
| Default component  | Client (regular React)      | **Server Component**             |
| Data fetching      | \\\`getServerSideProps\\\`, \\\`getStaticProps\\\` (separate functions) | Direct \\\`await fetch()\\\` inside async component |
| Layouts            | Manual (\\\`_app.tsx\\\`)         | Nested \\\`layout.tsx\\\` (auto)       |
| API endpoint       | \\\`pages/api/users.ts\\\` (Node) | \\\`app/api/users/route.ts\\\` (Web)  |
| Metadata           | \\\`<Head>\\\` from \\\`next/head\\\`  | \\\`export const metadata\\\`          |
| Loading state      | Manual                       | \\\`loading.tsx\\\` + Suspense         |
| Streaming          | No                           | Yes                              |
| State on nav       | Lost (full re-render)        | Preserved in layouts             |

### Kaunsa use karun?

- **Naya project** → App Router (future-proof, default)
- **Simple blog / small site** → Pages Router bhi fine
- **Already Pages me ho** → migrate zaroorat ho tabhi; dono saath me bhi chal sakte hain

### Mental shift jo App Router me zaruri hai

Pages Router me "everything is a client component, fetch on client ya via getServerSideProps".
App Router me **default server** hai — tum async component likhte ho aur server pe fetch hota hai. **State chahiye? → \\\`"use client"\\\` directive add karo top pe**.`,
    example: `// ========== Pages Router style ==========
// pages/products.tsx
import Head from 'next/head';

export async function getServerSideProps() {
  const res = await fetch('https://api.example.com/products');
  const products = await res.json();
  return { props: { products } };
}

export default function ProductsPage({ products }) {
  return (
    <>
      <Head>
        <title>Products</title>
        <meta name="description" content="Our products" />
      </Head>
      <h1>Products</h1>
      <ul>{products.map(p => <li key={p.id}>{p.name}</li>)}</ul>
    </>
  );
}

// ========== App Router style ==========
// app/products/page.tsx (Server Component)
export const metadata = {
  title: 'Products',
  description: 'Our products',
};

export default async function ProductsPage() {
  const res = await fetch('https://api.example.com/products', { next: { revalidate: 60 } });
  const products = await res.json();

  return (
    <>
      <h1>Products</h1>
      <ul>{products.map(p => <li key={p.id}>{p.name}</li>)}</ul>
    </>
  );
}

// app/products/loading.tsx — shown via Suspense while above fetches
export default function Loading() {
  return <p>Loading products...</p>;
}

// app/products/[id]/page.tsx (nested dynamic + layout inheritance)
export default async function ProductPage({ params }: { params: { id: string } }) {
  const product = await fetch(\\\`https://api.example.com/products/\\\${params.id}\\\`).then(r => r.json());
  return <h1>{product.name}</h1>;
}

// Need state/interactivity? Mark as Client:
// app/products/AddToCart.tsx
'use client';
import { useState } from 'react';
export function AddToCart({ productId }: { productId: string }) {
  const [adding, setAdding] = useState(false);
  return <button onClick={() => setAdding(true)}>{adding ? 'Adding...' : 'Add'}</button>;
}
// Then import it in your Server page — it stays client, parent stays server.
`,
  },
  {
    question: "Explain SSR, SSG, and ISR in Next.js — when would you use each?",
    difficulty: 'Medium',
    answer: `Four rendering modes in Next.js:

**1. SSG (Static Site Generation)** — HTML generated at **build time**, served from CDN as a file.
- Pages Router: \`getStaticProps\` (+ \`getStaticPaths\` for dynamic routes).
- App Router: default behavior for Server Components without dynamic data; or \`fetch(..., { cache: 'force-cache' })\`.
- ✅ Fast (CDN), scales infinitely, cheap.
- ❌ Stale until next build — only use for content that rarely changes.
- **Use for**: blog, docs, marketing pages, product landing pages.

**2. SSR (Server-Side Rendering)** — HTML generated on **every request** on the server.
- Pages Router: \`getServerSideProps\`.
- App Router: \`fetch(..., { cache: 'no-store' })\` or use \`cookies()/headers()/searchParams\` (opts into dynamic).
- ✅ Always fresh, can personalize per user/request.
- ❌ Slower TTFB, higher server cost.
- **Use for**: dashboards, logged-in pages, per-user content, highly dynamic data.

**3. ISR (Incremental Static Regeneration)** — SSG + background refresh.
- Pages Router: \`getStaticProps\` with \`revalidate: 60\`.
- App Router: \`fetch(..., { next: { revalidate: 60 } })\`.
- Behavior: serve cached HTML instantly; after \`N\` seconds, next request triggers a background rebuild of that page; subsequent users get the new version.
- ✅ Static speed + eventual freshness.
- **Use for**: e-commerce product pages, news, content that changes every few minutes.

**4. CSR (Client-Side Rendering)** — fetch in \`useEffect\` / React Query inside a Client Component.
- ✅ Simple for private/interactive data.
- ❌ No SEO, loading spinner on first paint.
- **Use for**: dashboards post-login, real-time widgets.

**Rule of thumb**: default to **static/ISR**; opt into SSR only when you truly need per-request freshness.`,
    hinglish: `### Analogy — 4 tarah ki rotis

Imagine ek restaurant hai:

| Mode | Analogy                                       | Kab    |
|------|-----------------------------------------------|--------|
| SSG  | Subah **batch of rotis** bana ke rakh di — order aya to turant serve | Menu daily change nahi hota |
| SSR  | Order aane pe **fresh roti** har baar banate ho | Har banda alag chahta hai (personalized) |
| ISR  | Batch rotis, par **har 10 min me re-bake** — meanwhile purani serve  | Thodi stale OK, super fast chahiye |
| CSR  | Customer khud kitchen me ja ke **roti banata hai** (JS runs in browser) | Private, interactive |

### Decision tree

1. **Content sab users ke liye same?**
   - Haan → SSG (ya ISR agar updates aate hain)
   - Nahi (per-user) → SSR ya CSR
2. **SEO chahiye?**
   - Haan → SSR / SSG / ISR
   - Nahi (private dashboard) → CSR ok
3. **Content kitni baar change hota hai?**
   - Kabhi kabhi (daily/weekly) → SSG
   - Har kuch minute me → ISR
   - Har request pe fresh → SSR

### App Router me simple

Default **static** hai. Tum cache option change karke modes switch karte ho:

- \\\`fetch(url)\\\` → SSG default
- \\\`fetch(url, { cache: 'no-store' })\\\` → SSR
- \\\`fetch(url, { next: { revalidate: 60 } })\\\` → ISR
- Client Component me \\\`useEffect(() => fetch(...))\\\` → CSR

### Gotcha

Agar tumne \\\`cookies()\\\` ya \\\`headers()\\\` call kiya, Next.js automatically page ko **dynamic (SSR)** bana deta hai — static optimization opt-out.`,
    example: `// ========== SSG (Pages Router) ==========
// pages/blog/[slug].tsx
export async function getStaticPaths() {
  const posts = await fetch('https://api.example.com/posts').then(r => r.json());
  return {
    paths: posts.map((p) => ({ params: { slug: p.slug } })),
    fallback: 'blocking',  // new slugs built on-demand
  };
}
export async function getStaticProps({ params }) {
  const post = await fetch(\\\`https://api.example.com/posts/\\\${params.slug}\\\`).then(r => r.json());
  return { props: { post } };
}
export default function Post({ post }) {
  return <article><h1>{post.title}</h1><p>{post.body}</p></article>;
}

// ========== ISR — same page, add revalidate ==========
export async function getStaticProps({ params }) {
  const post = await fetch(\\\`https://api.example.com/posts/\\\${params.slug}\\\`).then(r => r.json());
  return {
    props: { post },
    revalidate: 60,  // re-build in background every 60s when a request hits
  };
}

// ========== SSR (Pages Router) ==========
// pages/dashboard.tsx
export async function getServerSideProps(ctx) {
  const token = ctx.req.cookies.authToken;
  const user = await fetch('https://api.example.com/me', {
    headers: { Authorization: \\\`Bearer \\\${token}\\\` },
  }).then(r => r.json());
  return { props: { user } };
}
export default function Dashboard({ user }) {
  return <h1>Welcome {user.name}</h1>;
}

// ========== App Router — all 3 modes via fetch options ==========
// app/blog/[slug]/page.tsx
export default async function Post({ params }) {
  // SSG (default): cached forever at build time
  const post1 = await fetch(\\\`https://api.example.com/posts/\\\${params.slug}\\\`);

  // ISR: re-fetch in background after 60s
  const post2 = await fetch(\\\`https://api.example.com/posts/\\\${params.slug}\\\`, {
    next: { revalidate: 60 },
  });

  // SSR: always fresh on every request
  const post3 = await fetch(\\\`https://api.example.com/posts/\\\${params.slug}\\\`, {
    cache: 'no-store',
  });

  const post = await post2.json();
  return <article><h1>{post.title}</h1></article>;
}

// ========== CSR inside App Router ==========
'use client';
import useSWR from 'swr';
export default function Prices() {
  const { data } = useSWR('/api/prices', (u) => fetch(u).then(r => r.json()), {
    refreshInterval: 5000,  // poll every 5s
  });
  return <div>BTC: \${data?.btc}</div>;
}
`,
  },
  {
    question: "What is client-side rendering (CSR) in a Next.js app, and where does it typically happen?",
    difficulty: 'Easy',
    answer: `**Client-side rendering (CSR)** is when the browser downloads JavaScript, runs it, and renders UI there — not on the server. In a Next.js app, CSR happens in these specific places even though Next.js is "server-first":

**Where CSR happens in Next.js**:

**1. Client Components (\`"use client"\`)** — their interactive parts run in the browser:
\`\`\`tsx
'use client';
import { useState } from 'react';

export function Counter() {
  const [count, setCount] = useState(0);   // state only works client-side
  return <button onClick={() => setCount(count + 1)}>{count}</button>;
}
\`\`\`
Next.js still ships an initial HTML snapshot (hydration), but subsequent renders happen client-side.

**2. Client-side navigation via \`<Link>\`** — after the first page load, clicking a Next link:
- Fetches the next route's RSC payload (or client chunk).
- Renders it in the browser without a full page reload.

**3. \`useEffect\` data fetching** — explicit client-side pattern:
\`\`\`tsx
'use client';
useEffect(() => {
  fetch('/api/data').then(r => r.json()).then(setData);
}, []);
\`\`\`

**4. Libraries like SWR / React Query** — always client-side in this pattern.

**5. Pages Router with no \`getServerSideProps\`/\`getStaticProps\`** — the page component is shipped as JS and hydrated.

**6. \`ssr: false\` dynamic imports**:
\`\`\`tsx
const Chart = dynamic(() => import('./Chart'), { ssr: false });
// Only renders in the browser
\`\`\`

**CSR vs SSR vs SSG in Next.js**:
| | SSR | SSG | CSR |
|---|---|---|---|
| **When** | Each request | Build time | Browser runtime |
| **HTML** | Fresh per request | Prebuilt, same for everyone | Shell + JS fills it |
| **SEO** | ✓ | ✓ | ❌ (only JS rendered content) |
| **Latency** | Network + render | Instant (cached) | Depends on JS + fetch |
| **Use** | Dynamic data per user | Marketing, blogs | Dashboards after login |

**When CSR is appropriate**:
- Behind-auth pages (dashboards) — SEO not needed, personalization matters.
- Highly interactive UIs (editors, maps, charts).
- Data that changes rapidly / per-user.
- Browser-only libraries.

**When to avoid CSR**:
- Public pages that need SEO (use SSG or SSR).
- First meaningful paint matters (SSR / SSG is faster).
- Low-end devices (CSR has more JS work).

**Pitfalls**:
- Using browser APIs (\`window\`, \`localStorage\`) in render → hydration mismatch. Fix: move into \`useEffect\` or guard with \`typeof window !== 'undefined'\`.
- Fetching in every component instead of lifting data up or using a cache library → waterfalls.
- Forgetting loading states → users see blank screens.
- Treating client components as "SPA pages" — they still get a server-rendered HTML shell for the initial load unless \`ssr: false\`.`,
    hinglish: `### CSR kya hai

Browser JS download karke UI render karta — server pe nahi. Next.js me kuch jagah hoti hai CSR.

### Next.js me CSR kahan hoti hai

**1. Client Components (\`"use client"\`)** — interactive parts browser me run
\\\`\\\`\\\`tsx
'use client';
import { useState } from 'react';

export function Counter() {
  const [count, setCount] = useState(0);   // state client-only
  return <button onClick={() => setCount(count + 1)}>{count}</button>;
}
\\\`\\\`\\\`
Initial HTML snapshot server se aata (hydration), fir subsequent renders client pe.

**2. Client navigation \`<Link>\` ke baad** — first page load ke baad click karne pe:
- Next route ka RSC/JS chunk fetch
- Browser me render (no full reload)

**3. \`useEffect\` data fetching**
\\\`\\\`\\\`tsx
'use client';
useEffect(() => {
  fetch('/api/data').then(r => r.json()).then(setData);
}, []);
\\\`\\\`\\\`

**4. SWR / React Query** libraries — always client-side

**5. Pages Router** without \`getServerSideProps\`/\`getStaticProps\`

**6. \`ssr: false\` dynamic imports**
\\\`\\\`\\\`tsx
const Chart = dynamic(() => import('./Chart'), { ssr: false });
// Browser-only
\\\`\\\`\\\`

### CSR vs SSR vs SSG

| | SSR | SSG | CSR |
|---|---|---|---|
| **When** | Har request | Build time | Browser runtime |
| **HTML** | Fresh per req | Prebuilt | Shell + JS fill |
| **SEO** | ✓ | ✓ | ❌ |
| **Latency** | Network + render | Instant cached | JS + fetch depend |
| **Use** | Dynamic per-user | Marketing/blog | Dashboards post-login |

### CSR kab use karo

- **Auth-protected dashboards** — SEO nahi chahiye
- **Highly interactive** (editors, maps, charts)
- **Rapidly changing data** per-user
- **Browser-only libraries**

### CSR kab AVOID karo

- Public pages — SEO (SSG/SSR use)
- First meaningful paint matters — SSR/SSG faster
- Low-end devices — CSR me more JS work

### Mistakes

- ❌ \`window\`, \`localStorage\` render me — hydration mismatch
- Fix: \`useEffect\` ya \`typeof window !== 'undefined'\` guard
- ❌ Har component me fetch — waterfalls
- ❌ Loading state miss — blank screens
- ❌ Client components ko SPA pages samajhna — initial server HTML shell abhi bhi hota hai`,
    example: `// ========== 1. Classic CSR client component ==========
'use client';
import { useState, useEffect } from 'react';

export default function Dashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;
    fetch('/api/dashboard-data', { credentials: 'include' })
      .then(r => {
        if (!r.ok) throw new Error('Failed');
        return r.json();
      })
      .then(json => { if (!cancelled) setData(json); })
      .catch(err => { if (!cancelled) setError(err.message); })
      .finally(() => { if (!cancelled) setLoading(false); });

    return () => { cancelled = true; };
  }, []);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;
  return <DashboardView data={data} />;
}

// ========== 2. SWR — client-side data fetching ==========
'use client';
import useSWR from 'swr';

const fetcher = (url) => fetch(url).then(r => r.json());

export default function UserList() {
  const { data, error, isLoading } = useSWR('/api/users', fetcher, {
    revalidateOnFocus: true,
    refreshInterval: 30000,
  });

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error loading users</div>;
  return <ul>{data.map(u => <li key={u.id}>{u.name}</li>)}</ul>;
}

// ========== 3. ssr: false — client-only component ==========
// app/charts/page.tsx
'use client';
import dynamic from 'next/dynamic';

// Heavy charting lib that needs browser APIs
const Chart = dynamic(() => import('../components/Chart'), {
  ssr: false,
  loading: () => <div>Loading chart...</div>,
});

export default function ChartsPage() {
  return <div><h1>Analytics</h1><Chart /></div>;
}

// ========== 4. Browser API safety ==========
'use client';
import { useState, useEffect } from 'react';

export function ThemeToggle() {
  // ❌ Reading localStorage during render — hydration mismatch
  // const [theme, setTheme] = useState(localStorage.getItem('theme'));

  // ✓ Read after mount
  const [theme, setTheme] = useState('light');

  useEffect(() => {
    const saved = localStorage.getItem('theme');
    if (saved) setTheme(saved);
  }, []);

  const toggle = () => {
    const next = theme === 'light' ? 'dark' : 'light';
    setTheme(next);
    localStorage.setItem('theme', next);
  };

  return <button onClick={toggle}>{theme}</button>;
}

// ========== 5. Client-side navigation ==========
'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export function Nav() {
  const router = useRouter();

  return (
    <nav>
      {/* Link — automatic client nav + prefetch */}
      <Link href="/about">About</Link>

      {/* Programmatic */}
      <button onClick={() => router.push('/profile')}>Profile</button>
    </nav>
  );
}

// ========== 6. CSR after SSR hydration ==========
// app/products/page.tsx (Server Component)
import ProductList from './ProductList';

export default async function ProductsPage() {
  // Initial render on server — SSR
  const products = await fetchProducts();
  return <ProductList initial={products} />;
}

// app/products/ProductList.tsx (Client Component)
'use client';
import { useState } from 'react';

export default function ProductList({ initial }) {
  // After hydration, this is CSR
  const [filter, setFilter] = useState('');
  const filtered = initial.filter(p => p.name.includes(filter));

  return (
    <div>
      <input value={filter} onChange={e => setFilter(e.target.value)} />
      {filtered.map(p => <div key={p.id}>{p.name}</div>)}
    </div>
  );
}

// ========== 7. Deciding CSR vs SSR ==========
// RULE OF THUMB:
//
// Server Component (default, SSR/SSG):
//   - Marketing/blog/product pages (SEO)
//   - Data not user-specific
//   - Reduces client bundle
//
// Client Component (CSR):
//   - Interactive forms, dashboards
//   - User-specific real-time data
//   - Browser APIs (window, geolocation)
//   - Rich interactions (drag/drop, animations)
`,
  },
  {
    question: "How do dynamic routes work in Next.js (e.g., /posts/123) and how do you access the parameter?",
    difficulty: 'Medium',
    answer: `Dynamic segments use **square brackets** in the file/folder name: \`[param]\`.

**Pages Router:**
- File: \`pages/posts/[id].tsx\` → matches \`/posts/1\`, \`/posts/abc\`, etc.
- Access param in:
  - \`useRouter().query.id\` (client)
  - \`context.params.id\` inside \`getStaticProps\` / \`getServerSideProps\`
- For SSG, you must also provide \`getStaticPaths\` to pre-render which values exist.

**App Router:**
- Folder: \`app/posts/[id]/page.tsx\` → same URL pattern.
- Access via **component prop**: \`({ params }: { params: { id: string } })\` (Server Component).
- In Client Components, use \`useParams()\` from \`next/navigation\`.
- For SSG, add \`generateStaticParams()\` to pre-render specific IDs at build time.

**Multiple params**: \`app/blog/[category]/[slug]/page.tsx\` → \`params\` = \`{ category, slug }\`.

**Catch-all / optional catch-all**: \`[...slug]\` and \`[[...slug]]\` (next question).

**Important**: in App Router (Next.js 15+), \`params\` is a Promise — await it. On older versions it's a plain object.`,
    hinglish: `### Idea

Dynamic route = "URL me koi variable hai". Tum square brackets use karte ho.

**Example**: \\\`/posts/1\\\`, \\\`/posts/2\\\`, \\\`/posts/anything\\\` — teeno ek hi file me handle hoge.

### Pages Router

File: \\\`pages/posts/[id].tsx\\\`

\\\`\\\`\\\`jsx
import { useRouter } from 'next/router';
export default function Post() {
  const { id } = useRouter().query;
  return <h1>Post {id}</h1>;
}
\\\`\\\`\\\`

### App Router (default now)

Folder: \\\`app/posts/[id]/page.tsx\\\`

\\\`\\\`\\\`jsx
// Server Component — params aata hai props me
export default async function Post({ params }) {
  return <h1>Post {params.id}</h1>;
}
\\\`\\\`\\\`

### Multiple params

File: \\\`app/blog/[category]/[slug]/page.tsx\\\`
URL: \\\`/blog/tech/next-js-tips\\\`
\\\`params\\\` = \\\`{ category: 'tech', slug: 'next-js-tips' }\\\`

### SSG me pre-render karna

Dynamic route ke sath SSG use karne ke liye, Next.js ko batana padta hai **kaunse IDs pre-render karne hain build time pe**:

- Pages: \\\`getStaticPaths\\\`
- App: \\\`generateStaticParams\\\`

Agar list dynamic hai (DB se), build time pe DB call karke IDs la sakte ho.

### Gotcha (Next.js 15+)

\\\`params\\\` ab **Promise** hai App Router me, isliye await karna padta hai:

\\\`\\\`\\\`jsx
export default async function Post({ params }) {
  const { id } = await params;   // ← await added in Next 15
  return <h1>Post {id}</h1>;
}
\\\`\\\`\\\``,
    example: `// ========== Pages Router ==========
// pages/posts/[id].tsx
import { useRouter } from 'next/router';

export async function getStaticPaths() {
  const posts = await fetch('https://api.example.com/posts').then(r => r.json());
  return {
    paths: posts.map(p => ({ params: { id: String(p.id) } })),
    fallback: 'blocking',
  };
}

export async function getStaticProps({ params }) {
  const post = await fetch(\\\`https://api.example.com/posts/\\\${params.id}\\\`).then(r => r.json());
  return { props: { post }, revalidate: 60 };
}

export default function PostPage({ post }) {
  // Could also read via router if needed:
  // const { id } = useRouter().query;
  return <article><h1>{post.title}</h1></article>;
}

// ========== App Router (Server Component) ==========
// app/posts/[id]/page.tsx
export async function generateStaticParams() {
  const posts = await fetch('https://api.example.com/posts').then(r => r.json());
  return posts.map((p) => ({ id: String(p.id) }));
}

export default async function PostPage({ params }: { params: { id: string } }) {
  // Next 15: const { id } = await params;
  const post = await fetch(\\\`https://api.example.com/posts/\\\${params.id}\\\`).then(r => r.json());
  return <article><h1>{post.title}</h1></article>;
}

// ========== App Router (Client Component — useParams) ==========
// app/posts/[id]/CommentsClient.tsx
'use client';
import { useParams } from 'next/navigation';

export default function CommentsClient() {
  const { id } = useParams();  // reads [id] segment
  return <p>Comments for post {id}</p>;
}

// ========== Multiple params ==========
// app/blog/[category]/[slug]/page.tsx
export default async function BlogPost({
  params,
}: {
  params: { category: string; slug: string };
}) {
  const url = \\\`https://api.example.com/\\\${params.category}/\\\${params.slug}\\\`;
  const post = await fetch(url).then(r => r.json());
  return <h1>{post.title}</h1>;
}
// URL: /blog/tech/next-js-tips
// params = { category: 'tech', slug: 'next-js-tips' }
`,
  },
  {
    question: "What is a catch-all route and when is it useful?",
    difficulty: 'Medium',
    answer: `A **catch-all route** matches an **unknown number of segments** using the \`[...param]\` syntax.

**Syntax (both routers)**:
- \`[...slug]\` — matches one or more segments (**required**).
- \`[[...slug]]\` — same but **optional**; also matches the parent path.

**Examples**:
- \`app/docs/[...slug]/page.tsx\` matches:
  - \`/docs/getting-started\` → \`params.slug = ['getting-started']\`
  - \`/docs/guides/routing/dynamic\` → \`params.slug = ['guides', 'routing', 'dynamic']\`
  - **Not** \`/docs\` (use optional \`[[...slug]]\` for that).

**Use cases**:
- **CMS-driven pages**: Sanity, Contentful, WordPress where paths are generated.
- **Documentation sites** with nested sections.
- **Legacy URL mapping**: capture any path and look it up in a DB/CMS.
- **Internal file-browser style** UIs: \`/files/a/b/c/d.pdf\`.

**With \`generateStaticParams\`**: pre-build specific slug combinations at build time.

**Gotcha**: catch-all beats a more specific sibling route only when the specific one doesn't exist. Static routes always win over dynamic.`,
    hinglish: `### Problem jo ye solve karta hai

Imagine docs site ho. Paths aise ho sakte hain:
- \\\`/docs/intro\\\`
- \\\`/docs/routing/basics\\\`
- \\\`/docs/data-fetching/server/advanced\\\`

Tum har depth ke liye alag file nahi bana sakte. Catch-all isi liye hai.

### Syntax

| Pattern          | Kya karta hai                                     |
|------------------|---------------------------------------------------|
| \\\`[id]\\\`           | **Ek** segment match karega                       |
| \\\`[...slug]\\\`      | **Ek ya zyada** segments (required)               |
| \\\`[[...slug]]\\\`    | Zero ya zyada (optional) — parent path bhi match |

### \\\`params.slug\\\` ki shape

URL: \\\`/docs/guides/routing/dynamic\\\`
File: \\\`app/docs/[...slug]/page.tsx\\\`
\\\`params.slug\\\` = \\\`['guides', 'routing', 'dynamic']\\\` (**array**, not string)

### Common use cases

1. **CMS-driven page**: Sanity/Contentful me content ka URL koi bhi ho sakta hai → catch-all pakad leta hai, phir DB lookup
2. **Docs site** (Next.js ki apni docs isi pattern se bani hai)
3. **Legacy URLs**: purane site se naye me migrate karte waqt purane URLs catch karne ke liye
4. **File-browser UI**: \\\`/files/folder1/folder2/file.pdf\\\`

### Important rule

**Specific route always wins**. Agar tumhare paas \\\`app/docs/intro/page.tsx\\\` bhi hai aur \\\`app/docs/[...slug]/page.tsx\\\` bhi, \\\`/docs/intro\\\` pe specific wala chalega, catch-all nahi.`,
    example: `// ========== Basic catch-all ==========
// app/docs/[...slug]/page.tsx
export default async function DocsPage({
  params,
}: {
  params: { slug: string[] };
}) {
  const path = params.slug.join('/');   // 'guides/routing/dynamic'
  const doc = await fetch(\\\`https://cms.example.com/docs/\\\${path}\\\`).then(r => r.json());
  return (
    <article>
      <nav>
        Home / {params.slug.map((s, i) => (
          <span key={i}> {s} /</span>
        ))}
      </nav>
      <h1>{doc.title}</h1>
      <div dangerouslySetInnerHTML={{ __html: doc.html }} />
    </article>
  );
}

// URL matches:
// /docs/intro               → params.slug = ['intro']
// /docs/guides/routing      → params.slug = ['guides', 'routing']
// /docs/a/b/c/d/e           → params.slug = ['a','b','c','d','e']
// /docs                     → NO MATCH (use [[...slug]] for this)

// ========== Optional catch-all — matches parent too ==========
// app/shop/[[...filters]]/page.tsx
export default function Shop({ params }: { params: { filters?: string[] } }) {
  const filters = params.filters ?? [];
  // URL /shop              → params.filters = undefined
  // URL /shop/electronics  → params.filters = ['electronics']
  // URL /shop/electronics/sale → params.filters = ['electronics', 'sale']
  return <div>Showing: {filters.join(' > ') || 'all'}</div>;
}

// ========== CMS-driven: resolve any path ==========
// app/[...slug]/page.tsx  (at root — matches anything not caught by another route)
import { notFound } from 'next/navigation';

export default async function CmsPage({ params }: { params: { slug: string[] } }) {
  const path = '/' + params.slug.join('/');
  const page = await fetch(\\\`https://cms.example.com/pages?path=\\\${path}\\\`).then(r => r.json());

  if (!page) notFound();  // triggers app/not-found.tsx

  return <main dangerouslySetInnerHTML={{ __html: page.html }} />;
}

// ========== generateStaticParams for pre-rendering ==========
export async function generateStaticParams() {
  const pages = await fetch('https://cms.example.com/pages').then(r => r.json());
  return pages.map((p) => ({
    slug: p.path.split('/').filter(Boolean),  // '/guides/intro' → ['guides', 'intro']
  }));
}
`,
  },
  {
    question: "Why use next/link instead of a normal <a> tag, and what does prefetching do?",
    difficulty: 'Easy',
    answer: `A normal \`<a href="/about">\` triggers a **full page reload** — browser throws away React state, re-downloads HTML/CSS/JS, reboots everything.

**\`<Link href="/about">\` from \`next/link\`** gives you:
1. **Client-side navigation** — no full reload. Next.js intercepts the click, fetches only the new route's JS/data, swaps the DOM; React state in parent layouts is preserved.
2. **Prefetching** — on hover (desktop) or when the link enters the viewport (production), Next.js downloads the target route's JS chunk and (for App Router) RSC payload in the background. The result: clicking feels **instant**.
3. **Scroll restoration** — browser-like back/forward scroll behavior.
4. **App Router**: prefetches the Server Component tree automatically.

**Props**:
- \`href\` (required): target path.
- \`prefetch\`: \`true | false | null\` — defaults to \`null\` (auto: full prefetch in prod, partial in dev).
- \`replace\`: replace history entry instead of pushing.
- \`scroll\`: scroll to top on navigation (default \`true\`).

**Trade-offs of prefetching**: extra network usage. Disable (\`prefetch={false}\`) for heavy rarely-visited routes, or inside long lists.`,
    hinglish: `### Problem

Normal \\\`<a>\\\` tag use karoge to:
- Browser **pura page reload** karega
- React app pura restart hoga (state, context, scroll — sab gone)
- CSS, JS dubara download hoge

Fat SPA ka faida hi khatam ho jata hai.

### \\\`<Link>\\\` kya karta hai

1. **Click intercept karta hai** → \\\`fetch\\\` se sirf naye route ka data lata hai
2. **DOM ko partially update karta hai** → shared layout wagaira preserve rehta hai
3. **State saved** — context, Zustand store, Redux sab intact
4. **Prefetching** — jab link viewport me aata hai (ya hover pe desktop me), background me target page ka JS pehle hi download kar leta hai → click pe instant feel

### Prefetching trade-off

Fast feel = extra data usage. **Heavy pages ya long lists me \\\`prefetch={false}\\\` daal do**:

\\\`\\\`\\\`jsx
<Link href="/heavy-dashboard" prefetch={false}>Dashboard</Link>
\\\`\\\`\\\`

### Common props

| Prop        | Kaam                                             |
|-------------|--------------------------------------------------|
| \\\`href\\\`      | Target path                                       |
| \\\`prefetch\\\`  | \\\`false\\\` to disable, default auto             |
| \\\`replace\\\`   | History me push ki jagah replace                 |
| \\\`scroll\\\`    | \\\`false\\\` to prevent scroll-to-top on nav       |

### Jab \\\`<a>\\\` use karu?

- **External URLs**: \\\`<a href="https://google.com">\\\` (Next.js Link only for internal)
- **PDFs / download links**: \\\`<a href="/report.pdf" download>\\\`
- **Anchor same page pe**: \\\`<a href="#section">\\\``,
    example: `import Link from 'next/link';

// ========== Basic ==========
export function Nav() {
  return (
    <nav>
      <Link href="/">Home</Link>
      <Link href="/about">About</Link>
      <Link href="/blog">Blog</Link>
    </nav>
  );
}

// ========== Dynamic + query params ==========
export function PostList({ posts }) {
  return posts.map(p => (
    <Link
      key={p.id}
      href={\\\`/posts/\\\${p.slug}?ref=list\\\`}
      prefetch={false}   // long list — don't prefetch every item
    >
      {p.title}
    </Link>
  ));
}

// ========== replace: back button skips the page ==========
<Link href="/login" replace>Log in</Link>
// Clicking this replaces current history entry — browser "back" skips /login

// ========== Programmatic navigation (not with Link — useRouter) ==========
'use client';
import { useRouter } from 'next/navigation';

export function LoginForm() {
  const router = useRouter();
  async function onSubmit(e) {
    e.preventDefault();
    await fetch('/api/login', { method: 'POST' });
    router.push('/dashboard');  // client-side nav
    // router.replace('/dashboard'); // no back-button entry
    // router.refresh();  // refetch Server Components (keeps state)
  }
  return <form onSubmit={onSubmit}>...</form>;
}

// ========== Scroll control ==========
<Link href="/article#section-5" scroll={true}>
  Jump to section 5
</Link>

// ========== WRONG — external link with next/link ==========
// ❌ <Link href="https://google.com">Google</Link>  (works but not ideal)
// ✅ <a href="https://google.com" target="_blank" rel="noopener">Google</a>

// ========== Download link ==========
// ❌ <Link href="/report.pdf">Download</Link>  (does weird things)
// ✅ <a href="/report.pdf" download>Download report</a>
`,
  },
  {
    question: "What is a layout in the App Router, and what problem does it solve?",
    difficulty: 'Easy',
    answer: `A **layout** (\`layout.tsx\`) is a React component that **wraps all pages in its route segment** and **persists across navigation**.

**Key properties**:
- Must render \`{children}\` — where the nested page/layout goes.
- **Nests automatically**: \`app/layout.tsx\` wraps everything; \`app/dashboard/layout.tsx\` wraps all \`/dashboard/*\` pages.
- **Does not re-mount on navigation** between siblings under the same layout — preserves state (scroll position, open sidebar, input focus).
- Root layout (\`app/layout.tsx\`) is **required** and must contain \`<html>\` and \`<body>\` tags.
- Server Component by default; can be a Client Component if you need hooks.

**Problems it solves**:
1. **DRY shared UI** — header/sidebar/footer written once, not per page.
2. **State preservation** — switching tabs in a dashboard doesn't reset the sidebar's collapsed state.
3. **Nested data** — a parent layout can fetch and share context down.
4. **Performance** — smaller DOM updates on navigation; no re-fetching of layout-level resources.

**Difference from Pages Router**: there you used \`_app.tsx\` for a single global layout and manually plumbed per-page layouts via \`getLayout\`. App Router makes nested layouts a first-class, zero-config primitive.`,
    hinglish: `### Idea

Layout = shared wrapper jo tumhare pages ke upar/around rehta hai aur navigation pe **persist** karta hai.

Normal React Router me tum ye manually karte the:

\\\`\\\`\\\`jsx
<Routes>
  <Route element={<DashboardLayout />}>
    <Route path="/dashboard/sales" element={<Sales />} />
    <Route path="/dashboard/users" element={<Users />} />
  </Route>
</Routes>
\\\`\\\`\\\`

Next.js App Router me — folder me \\\`layout.tsx\\\` daal do, bas. Automatic nesting.

### Structure

\\\`\\\`\\\`
app/
  layout.tsx          ← ROOT (compulsory, has <html>, <body>)
  page.tsx            → /
  dashboard/
    layout.tsx        ← wraps all /dashboard/* pages
    page.tsx          → /dashboard
    sales/page.tsx    → /dashboard/sales
    users/page.tsx    → /dashboard/users
\\\`\\\`\\\`

\\\`/dashboard/sales\\\` pe tum jate ho to rendering tree ye hota hai:
\\\`\\\`\\\`
<RootLayout>
  <DashboardLayout>
    <SalesPage />
  </DashboardLayout>
</RootLayout>
\\\`\\\`\\\`

### Problem solved: state preserve

\\\`/dashboard/sales\\\` se \\\`/dashboard/users\\\` pe jao → **DashboardLayout re-mount nahi hoga**. Sidebar ki collapsed state, open dropdown, scroll position — sab preserve!

Agar ye normal \\\`_app.tsx\\\` ya manual wrapper me karte to re-render issue aata.

### Root layout ka rule

\\\`\\\`\\\`jsx
// app/layout.tsx — MUST have html + body
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
\\\`\\\`\\\`

### Pages Router comparison

Pages Router me ek hi global layout (\\\`_app.tsx\\\`). Per-page layouts karne ke liye tum \\\`getLayout\\\` function define karte the aur manually plumb karte the. App Router me nested layouts **built-in, auto, zero-config**.`,
    example: `// ========== Root layout (required) ==========
// app/layout.tsx
import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'My App',
  description: 'Built with Next.js',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <header>Global Header</header>
        {children}
        <footer>© 2026</footer>
      </body>
    </html>
  );
}

// ========== Nested layout for /dashboard ==========
// app/dashboard/layout.tsx
'use client';     // marked client because sidebar has state
import { useState } from 'react';

export default function DashboardLayout({ children }) {
  const [collapsed, setCollapsed] = useState(false);
  // ↑ This state is PRESERVED across /dashboard/sales ↔ /dashboard/users

  return (
    <div className={\\\`layout \\\${collapsed ? 'collapsed' : ''}\\\`}>
      <aside>
        <button onClick={() => setCollapsed(c => !c)}>Toggle</button>
        <nav>
          <Link href="/dashboard/sales">Sales</Link>
          <Link href="/dashboard/users">Users</Link>
        </nav>
      </aside>
      <main>{children}</main>
    </div>
  );
}

// app/dashboard/sales/page.tsx
export default function Sales() {
  return <h1>Sales page</h1>;
}

// app/dashboard/users/page.tsx
export default function Users() {
  return <h1>Users page</h1>;
}

// Navigation flow:
// /dashboard/sales → user collapses sidebar → navigates to /dashboard/users
// Sidebar STAYS COLLAPSED. DashboardLayout did not remount.

// ========== Server layout fetching shared data ==========
// app/products/layout.tsx (Server Component — no 'use client')
export default async function ProductsLayout({ children }) {
  const categories = await fetch('https://api.example.com/categories').then(r => r.json());
  return (
    <div>
      <aside>
        {categories.map(c => (
          <Link key={c.id} href={\\\`/products?cat=\\\${c.slug}\\\`}>{c.name}</Link>
        ))}
      </aside>
      <section>{children}</section>
    </div>
  );
}

// ========== Multiple layouts stack naturally ==========
// app/layout.tsx           → RootLayout
//   app/shop/layout.tsx    → ShopLayout
//     app/shop/[id]/layout.tsx  → ProductLayout
//       app/shop/[id]/page.tsx  → ProductPage
// Render tree:
// <RootLayout><ShopLayout><ProductLayout><ProductPage /></ProductLayout></ShopLayout></RootLayout>
`,
  },
  {
    question: `What are React Server Components (RSC) in Next.js App Router, and the "use client" directive?`,
    difficulty: 'Medium',
    answer: `**React Server Components (RSC)** — components that run **only on the server**, never shipped to the browser as JavaScript.

**In the App Router, every component is a Server Component by default.**

**Server Components can**:
- \`await\` directly inside the function body — call databases, read files, hit internal APIs with secrets.
- Keep server-only dependencies (DB drivers, ORMs, large formatting libs) out of the client bundle.
- Render to HTML on the server; client never gets the component's JS.

**Server Components CANNOT**:
- Use \`useState\`, \`useEffect\`, \`useContext\`, \`useRef\`, or any React hook.
- Attach event handlers (\`onClick\`, \`onChange\` — error at build).
- Use browser-only APIs (\`window\`, \`document\`, \`localStorage\`).

**\`"use client"\` directive** — add as the first line of a file to mark it (and everything it imports) as a **Client Component**:
- Has state, hooks, events, browser APIs.
- Still **pre-rendered** to HTML on the server (SSR) for first paint, then **hydrated** in the browser.
- JS ships to the client.

**Boundary rule**: Server → Client is OK (pass props); Client → Server not directly (import a Server Component inside Client component is blocked). You can **pass a Server Component as \`children\`** from a Server parent into a Client component.

**Why it matters**: smaller JS bundles, better performance, secrets stay on server, direct DB access without an HTTP layer.`,
    hinglish: `### Game changer idea

Normal React me har component browser me chalta hai → JS bhejna padta hai sab ka. Bada bundle, slow load.

**Server Components**: server pe chalo, HTML bhejo, **JS nahi**. Jo components sirf data dikhane ke liye hain unka JS zero.

### Mental model

App Router me **default Server hai**. Tum \\\`"use client"\\\` directive se "ye wala browser me chahiye" bolte ho.

### Server Component kya kar sakta hai

- \\\`async function Component()\\\` likho — body me \\\`await fetch(...)\\\`, DB call, file read
- API keys use karo — never leaked to browser
- Heavy libraries import karo (markdown parser, PDF generator) — browser me kuch nahi jaata

### Server Component kya NAHI kar sakta

- \\\`useState\\\`, \\\`useEffect\\\`, \\\`useContext\\\`, \\\`useRef\\\` — cold error at build
- \\\`onClick={...}\\\`, \\\`onChange={...}\\\` — events = client
- \\\`window\\\`, \\\`localStorage\\\` — browser-only

### \\\`"use client"\\\` directive

File ke top pe \\\`'use client'\\\` likhne se wo file + usme import hui saari files **client-side** ho jaati hain. Bundle me jaayegi.

\\\`\\\`\\\`jsx
'use client';     // ← first line, MUST
import { useState } from 'react';
export function Counter() {
  const [n, setN] = useState(0);
  return <button onClick={() => setN(n + 1)}>{n}</button>;
}
\\\`\\\`\\\`

### Boundary rule

- Server parent → Client child ke props bhej sakte ho (serializable only — no functions, no class instances)
- Client parent → Server child import **nahi kar sakte**
- BUT: Server parent, children prop ke through, Client ke andar Server pass kar sakta hai ✓

### Best practice

**Interactive kam se kam rakho**. Pura page Server rakho, sirf jo interactive buttons/forms hain unko alag Client component me rakho. Bundle chhota, SEO ready, fast.`,
    example: `// ========== Server Component (default) ==========
// app/users/page.tsx — NO 'use client'
import { db } from '@/lib/db';  // server-only DB client

export default async function UsersPage() {
  const users = await db.user.findMany();   // direct DB call! ✓
  // No client JS shipped for this file.
  return (
    <ul>
      {users.map(u => <li key={u.id}>{u.name}</li>)}
    </ul>
  );
}

// ========== Client Component ==========
// app/users/AddUserButton.tsx
'use client';
import { useState } from 'react';

export default function AddUserButton() {
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);

  async function add() {
    setLoading(true);
    await fetch('/api/users', { method: 'POST', body: JSON.stringify({ name }) });
    setLoading(false);
    setName('');
  }

  return (
    <div>
      <input value={name} onChange={e => setName(e.target.value)} />
      <button onClick={add} disabled={loading}>
        {loading ? 'Adding...' : 'Add'}
      </button>
    </div>
  );
}

// ========== Mixing: Server imports Client — OK ==========
// app/users/page.tsx
import AddUserButton from './AddUserButton';   // Client component
import { db } from '@/lib/db';

export default async function UsersPage() {
  const users = await db.user.findMany();
  return (
    <>
      <AddUserButton />
      <ul>{users.map(u => <li key={u.id}>{u.name}</li>)}</ul>
    </>
  );
}

// ========== WRONG — hooks in Server Component ==========
// app/bad/page.tsx
// import { useState } from 'react';   // ❌ ERROR: useState in Server Component
// export default function Bad() {
//   const [n, setN] = useState(0);    // Build fails
//   return <div>{n}</div>;
// }

// ========== WRONG — onClick in Server Component ==========
// app/bad/page.tsx
// export default function Bad() {
//   return <button onClick={() => alert('hi')}>Click</button>;  // ❌ ERROR
// }

// ========== Pattern: Server passes children into Client ==========
// app/ClientShell.tsx
'use client';
import { useState } from 'react';
export default function ClientShell({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <div>
      <button onClick={() => setOpen(o => !o)}>Toggle</button>
      {open && <div>{children}</div>}   {/* children can be Server-rendered! */}
    </div>
  );
}

// app/page.tsx (Server)
import ClientShell from './ClientShell';
import UserList from './UserList';    // Server component

export default function Page() {
  return (
    <ClientShell>
      <UserList />   {/* ← rendered on server, slotted into client shell */}
    </ClientShell>
  );
}
`,
  },
  {
    question: "What is loading.tsx in the App Router, and when does it show up?",
    difficulty: 'Medium',
    answer: `\`loading.tsx\` is a **special file** in the App Router that defines a **Suspense fallback UI** for a route segment. Next.js automatically wraps your \`page.tsx\` (and nested children) with \`<Suspense fallback={<Loading />}>\`.

**When it shows**:
- When navigating into the segment and its Server Component is still awaiting data.
- When data in the segment is re-fetched after a mutation.
- Streamed: the loading UI appears immediately while the real content is streamed in later.

**Scope**: like layouts, it's segment-scoped and **nested**. A \`loading.tsx\` inside \`app/dashboard/\` shows while \`/dashboard/*\` pages load, but not for \`/profile\`.

**What it is NOT**: a blocking spinner for the entire tree. Only the segment below it is wrapped — the parent layout stays visible, so users see navigation/sidebar immediately while content streams.

**Alternative**: wrap any slow subtree in your own \`<Suspense fallback={...}>\` for finer-grained loading boundaries (e.g., only the data table loads, not the whole page).

**Pitfall**: in Client Components, \`loading.tsx\` doesn't trigger on pure client-side state changes — only on navigation / RSC re-renders.`,
    hinglish: `### Idea

\\\`loading.tsx\\\` = route segment ke liye auto Suspense fallback. Next.js tumhari \\\`page.tsx\\\` ko \\\`<Suspense>\\\` me wrap kar deta hai, aur jab tak server data fetch kar raha hai, \\\`loading.tsx\\\` ka UI dikhta hai.

### Visual

\\\`\\\`\\\`
app/
  dashboard/
    layout.tsx      ← stays visible (sidebar, nav)
    loading.tsx     ← this shows while page loads
    page.tsx        ← slow data fetch yahan
    sales/
      loading.tsx   ← this for /dashboard/sales
      page.tsx
\\\`\\\`\\\`

### Streaming ka magic

Pura page block nahi hota. Layout turant dikhta hai, sirf us segment me fallback dikhta hai jahan data load ho raha hai. User ko lagta hai "app fast hai" kyunki navigation turant feel hota hai.

### Important

- **Sirf navigation + RSC re-render pe trigger hota hai** — client-side \\\`setState\\\` pe nahi
- **Nested hota hai** — \\\`/dashboard/sales\\\` ka loading, \\\`/dashboard\\\` ka loading, aur root loading alag-alag ho sakte hain

### Alternative — fine-grained Suspense

Agar page ke ek hisse ke liye hi loader chahiye to \\\`<Suspense>\\\` manually use karo:

\\\`\\\`\\\`jsx
export default function Page() {
  return (
    <>
      <QuickStats />
      <Suspense fallback={<TableSkeleton />}>
        <SlowDataTable />
      </Suspense>
    </>
  );
}
\\\`\\\`\\\`

### Gotcha

Agar tum \\\`'use client'\\\` component ko top-level \\\`page.tsx\\\` bana doge aur usme \\\`useEffect\\\` me fetch karte ho, \\\`loading.tsx\\\` nahi dikhega — kyunki RSC fetch nahi ho rahi, bas client-side rendering hai.`,
    example: `// File tree:
// app/
//   dashboard/
//     layout.tsx
//     loading.tsx    ← fallback for /dashboard/*
//     page.tsx
//     sales/
//       loading.tsx  ← fallback just for /dashboard/sales
//       page.tsx

// app/dashboard/layout.tsx
export default function DashLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="dash">
      <aside>
        <Link href="/dashboard">Overview</Link>
        <Link href="/dashboard/sales">Sales</Link>
      </aside>
      <main>{children}</main>
    </div>
  );
}

// app/dashboard/loading.tsx — shown while dashboard page's data fetches
export default function DashboardLoading() {
  return (
    <div className="skeleton">
      <div className="skeleton-row" />
      <div className="skeleton-row" />
      <div className="skeleton-row" />
    </div>
  );
}

// app/dashboard/page.tsx — slow Server Component
export default async function DashboardPage() {
  const stats = await fetch('https://api.example.com/stats', { cache: 'no-store' })
    .then(r => r.json());
  // While this fetch is in flight, loading.tsx shows ✓
  return (
    <div>
      <h1>Overview</h1>
      <p>Revenue: \${stats.revenue}</p>
    </div>
  );
}

// ========== Fine-grained Suspense (your own) ==========
import { Suspense } from 'react';

async function SlowTable() {
  const rows = await fetch('https://api.example.com/rows', { cache: 'no-store' })
    .then(r => r.json());
  return <table>{/* ... */}</table>;
}

export default function Page() {
  return (
    <>
      <h1>Overview</h1>
      <QuickStats />        {/* renders immediately */}
      <Suspense fallback={<TableSkeleton />}>
        <SlowTable />        {/* streams in when ready */}
      </Suspense>
    </>
  );
}
`,
  },
  {
    question: "What is error.tsx in the App Router, and how is it different from a try/catch?",
    difficulty: 'Medium',
    answer: `\`error.tsx\` is a **route-segment-scoped error boundary** in the App Router. Next.js wraps your segment with it automatically. If the page or any Server Component under it throws (rendering error, fetch failure, etc.), the UI is swapped for your \`error.tsx\` component — the rest of the app stays intact.

**Signature**:
\`\`\`tsx
'use client';  // error.tsx MUST be a Client Component
export default function Error({ error, reset }: { error: Error; reset: () => void }) { ... }
\`\`\`
- \`error\`: the thrown Error (message in prod is sanitized; stack in dev only).
- \`reset()\`: call to attempt re-rendering the segment (retry).

**How it differs from try/catch**:
- **try/catch** catches errors in a single statement/promise. Logic lives inside the function.
- **error.tsx** is declarative, nested, and **catches anything downstream** (renders, async Server Component throws, uncaught promise rejections at the segment boundary). It also gives a **recovery UI with retry button** out of the box.
- **try/catch doesn't catch render errors** in React — only error boundaries do.

**Scope**: like layouts, it's nested. \`app/dashboard/error.tsx\` catches errors inside \`/dashboard/*\` but **not** the layout itself (because the boundary is below the layout). To catch layout errors use \`global-error.tsx\` at the root.

**global-error.tsx**: special fallback at \`app/global-error.tsx\` — replaces the entire HTML (yes, including \`<html>\` and \`<body>\`). Rarely needed.`,
    hinglish: `### Idea

\\\`error.tsx\\\` = segment ka automatic error boundary. Agar us segment me kuch bhi crash hota hai (render error, fetch fail, server component me throw), Next.js tumhari \\\`error.tsx\\\` dikhata hai.

**Must have \\\`'use client'\\\`** — error boundaries React me client-side feature hain.

### Props

\\\`\\\`\\\`jsx
'use client';
export default function Error({ error, reset }) {
  return (
    <div>
      <h2>Kuch gadbad ho gayi!</h2>
      <p>{error.message}</p>
      <button onClick={() => reset()}>Fir try karo</button>
    </div>
  );
}
\\\`\\\`\\\`

- \\\`error\\\` — Error object (prod me message sanitize hoti hai security ke liye)
- \\\`reset()\\\` — segment ko re-render karne ki koshish (retry)

### try/catch vs error.tsx

| try/catch                        | error.tsx                               |
|----------------------------------|-----------------------------------------|
| Code ke andar likhna padta hai   | Declarative — file banayi, done         |
| Sirf wahin kaam, jahan likha     | Pure segment ka subtree cover           |
| Render error nahi pakad sakta    | Render + async + unhandled errors sab  |
| Retry UI khud banani             | \\\`reset()\\\` built-in                   |

### Nested behavior

\\\`\\\`\\\`
app/
  error.tsx            ← catches errors anywhere not caught lower
  dashboard/
    error.tsx          ← catches /dashboard/* errors first
    page.tsx           ← if this throws → dashboard/error.tsx
    sales/
      error.tsx        ← catches /dashboard/sales errors
      page.tsx
\\\`\\\`\\\`

### Gotcha

\\\`error.tsx\\\` apne **sibling layout** ka error nahi pakad sakti — kyunki boundary layout ke andar hoti hai. Layout crash chahiye to \\\`app/global-error.tsx\\\` bana, lekin wo pure HTML replace karta hai (rare case).

### Production me

- Error message user ko sanitized dikhegi (security)
- Development me pura stack trace milega
- Report karna hai Sentry/Datadog pe? \\\`useEffect(() => reportError(error), [error])\\\` lagao`,
    example: `// ========== Basic error boundary ==========
// app/dashboard/error.tsx
'use client';
import { useEffect } from 'react';

export default function DashboardError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log to error tracker (Sentry, Datadog, etc.)
    console.error('Dashboard crashed:', error);
    // reportErrorToSentry(error);
  }, [error]);

  return (
    <div className="error-card">
      <h2>Something went wrong in the dashboard</h2>
      <p>{error.message}</p>
      <button onClick={() => reset()}>Try again</button>
    </div>
  );
}

// app/dashboard/page.tsx — a fetch failure here triggers error.tsx
export default async function DashboardPage() {
  const res = await fetch('https://api.example.com/stats');
  if (!res.ok) throw new Error(\\\`Stats fetch failed: \\\${res.status}\\\`);
  const stats = await res.json();
  return <div>Revenue: \${stats.revenue}</div>;
}

// ========== Global error boundary (last resort) ==========
// app/global-error.tsx — replaces entire HTML if root layout or anywhere above throws
'use client';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  return (
    <html>
      <body>
        <h2>App crashed</h2>
        <button onClick={() => reset()}>Try again</button>
      </body>
    </html>
  );
}

// ========== Comparison: try/catch vs error.tsx ==========
// try/catch — only catches the awaited call
export default async function Page() {
  let data;
  try {
    data = await fetch('/api/x').then(r => r.json());
  } catch (e) {
    return <div>Could not load</div>;  // handled inline
  }
  // ↑ But if the JSX below throws (e.g., data.user.name on undefined),
  //   try/catch does NOT catch it — React does. Here error.tsx kicks in.
  return <h1>{data.user.name}</h1>;
}

// Prefer: let error.tsx handle unexpected errors centrally,
// and use try/catch only when you want a specific recovery per call.
`,
  },
  {
    question: "How do you create a custom 404 experience in Next.js (Pages vs App Router)?",
    difficulty: 'Medium',
    answer: `**Pages Router**: create \`pages/404.tsx\` — any unknown route renders it (also triggered by \`throw { notFound: true }\` from \`getStaticProps\` / \`getServerSideProps\`).
\`\`\`tsx
// pages/404.tsx
export default function NotFound() {
  return <h1>404 — Page not found</h1>;
}
\`\`\`

**App Router**: create \`not-found.tsx\` at root or any segment. Triggered by:
1. Visiting an unknown URL (root \`app/not-found.tsx\`).
2. Calling \`notFound()\` from \`next/navigation\` inside a Server Component — stops rendering and shows the nearest \`not-found.tsx\`.
\`\`\`tsx
// app/not-found.tsx
export default function NotFound() {
  return <h1>404 — Page not found</h1>;
}
\`\`\`

**Scoped not-found**: \`app/products/not-found.tsx\` catches \`notFound()\` calls under \`/products/*\` first. Great for "product not found" vs "page not found".

**Signaling 404 from data fetching**:
- App Router: \`if (!post) notFound()\` after a fetch.
- Pages Router: \`return { notFound: true }\` from \`getStaticProps\`/\`getServerSideProps\`.

**HTTP status**: Next.js sets status **404** on the response so SEO tools and crawlers treat it correctly — don't just render a "not found" page behind a 200.

**Common mistake**: redirecting unknown routes to home — bad for SEO. Return a real 404.`,
    hinglish: `### Dono routers me simple

**Pages Router**:
\\\`\\\`\\\`jsx
// pages/404.tsx
export default function NotFound() {
  return <h1>404 — Page nahi mila</h1>;
}
\\\`\\\`\\\`

**App Router**:
\\\`\\\`\\\`jsx
// app/not-found.tsx
export default function NotFound() {
  return <h1>404 — Page nahi mila</h1>;
}
\\\`\\\`\\\`

### Scoped 404 (App Router ka power)

Tum segment-specific not-found bana sakte ho:

\\\`\\\`\\\`
app/
  not-found.tsx                ← global 404
  products/
    not-found.tsx              ← /products/* ka custom 404 (e.g. "Product not found")
    [id]/page.tsx
\\\`\\\`\\\`

### Fetch me 404 trigger

**App Router** — fetch ke baad check:

\\\`\\\`\\\`jsx
import { notFound } from 'next/navigation';

export default async function ProductPage({ params }) {
  const product = await fetch(\\\`/api/products/\\\${params.id}\\\`).then(r => r.json());
  if (!product) notFound();  // ← nearest not-found.tsx render hoga
  return <h1>{product.name}</h1>;
}
\\\`\\\`\\\`

**Pages Router**:

\\\`\\\`\\\`jsx
export async function getStaticProps({ params }) {
  const product = await fetch(\\\`/api/products/\\\${params.id}\\\`).then(r => r.json());
  if (!product) return { notFound: true };   // triggers pages/404.tsx
  return { props: { product } };
}
\\\`\\\`\\\`

### Zaroori baat — HTTP 404 status

Next.js **real 404 status** set karta hai response pe. Agar tum unknown URLs ko home pe redirect karte ho (200 OK), Google confuse hota hai aur SEO drop hota hai. **Always real 404 serve karo.**

### Mistake

- ❌ Unknown URL → \\\`router.push('/')\\\` me redirect
- ❌ 404 page me response status 200
- ✅ \\\`not-found.tsx\\\` ya \\\`pages/404.tsx\\\` serve karo — Next.js khud 404 status set kar dega`,
    example: `// ========== Pages Router ==========
// pages/404.tsx
import Link from 'next/link';

export default function NotFound() {
  return (
    <main style={{ textAlign: 'center', padding: 80 }}>
      <h1>404</h1>
      <p>This page doesn't exist.</p>
      <Link href="/">Go home</Link>
    </main>
  );
}

// pages/products/[id].tsx — signal 404 from data function
export async function getStaticProps({ params }) {
  const product = await db.product.findUnique({ where: { id: params.id } });
  if (!product) return { notFound: true };  // triggers pages/404.tsx + 404 status
  return { props: { product }, revalidate: 60 };
}

// ========== App Router ==========
// app/not-found.tsx (root 404 — any unknown URL)
import Link from 'next/link';

export default function NotFound() {
  return (
    <main style={{ textAlign: 'center', padding: 80 }}>
      <h1>404</h1>
      <p>This page doesn't exist.</p>
      <Link href="/">Go home</Link>
    </main>
  );
}

// app/products/not-found.tsx (scoped — shown only when notFound() called under /products/*)
import Link from 'next/link';

export default function ProductNotFound() {
  return (
    <main>
      <h1>Product not found</h1>
      <Link href="/products">Browse all products</Link>
    </main>
  );
}

// app/products/[id]/page.tsx
import { notFound } from 'next/navigation';

export default async function ProductPage({ params }: { params: { id: string } }) {
  const product = await db.product.findUnique({ where: { id: params.id } });

  if (!product) notFound();   // → app/products/not-found.tsx (scoped)

  return (
    <article>
      <h1>{product.name}</h1>
      <p>\${product.price}</p>
    </article>
  );
}

// ========== Setting notFound in a route handler ==========
// app/api/items/[id]/route.ts
import { NextResponse } from 'next/server';

export async function GET(req: Request, { params }) {
  const item = await db.item.findUnique({ where: { id: params.id } });
  if (!item) return new NextResponse(null, { status: 404 });  // proper 404
  return NextResponse.json(item);
}
`,
  },
  {
    question: "What are API Routes (Pages) vs Route Handlers (App), and when to use each?",
    difficulty: 'Medium',
    answer: `Both let you build **backend endpoints inside your Next.js project** — same codebase as the frontend, auto-deployed as serverless/edge functions.

**Pages Router — API Routes**:
- File: \`pages/api/users.ts\`.
- Uses **Node-style \`req\`/\`res\`** (like Express).
- \`req.method\` to branch on HTTP verb.
- \`res.status(200).json({...})\` to respond.
- Body parsing automatic for JSON/urlencoded.

**App Router — Route Handlers**:
- File: \`app/api/users/route.ts\`.
- Uses **Web Request/Response APIs** (\`Request\`, \`NextResponse\`, \`Headers\`).
- One exported function per HTTP verb: \`export async function GET(req) {}\`, \`POST\`, \`PUT\`, \`DELETE\`, \`PATCH\`.
- Body: \`await req.json()\` / \`await req.formData()\`.
- Can set runtime: \`export const runtime = 'edge'\` for Edge Runtime.
- Can set caching behavior: \`export const dynamic = 'force-dynamic'\`.

**Key differences**:
| Feature             | Pages API Route        | App Route Handler         |
|---------------------|------------------------|---------------------------|
| Request/Response    | Node \`req\`, \`res\`  | Web \`Request\`, \`NextResponse\` |
| Verbs               | Branch on \`req.method\` | Separate exports          |
| Body parsing        | Auto (configurable)    | Manual (\`await req.json()\`) |
| Streaming responses | Awkward                | First-class (\`ReadableStream\`) |
| Edge runtime        | Supported              | Native fit                |
| File uploads        | Disable body parser    | Use \`formData()\`          |

**When to prefer App Route Handlers**: new projects, streaming, edge, cleaner verb separation. **Prefer API Routes** only when staying on Pages Router or dealing with legacy Node-style libs.`,
    hinglish: `### Dono ka kaam

Dono se tum Next.js project me hi backend endpoints bana sakte ho — alag Express server ki zaroorat nahi.

### Pages Router — API Routes

\\\`\\\`\\\`js
// pages/api/users.js
export default function handler(req, res) {
  if (req.method === 'GET') {
    res.status(200).json({ users: [] });
  } else if (req.method === 'POST') {
    const { name } = req.body;
    res.status(201).json({ created: name });
  } else {
    res.status(405).json({ error: 'Method not allowed' });
  }
}
\\\`\\\`\\\`

**Style**: Express jaisa \\\`req\\\`/\\\`res\\\` — Node-based.

### App Router — Route Handlers

\\\`\\\`\\\`js
// app/api/users/route.js
import { NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json({ users: [] });
}

export async function POST(req) {
  const { name } = await req.json();
  return NextResponse.json({ created: name }, { status: 201 });
}
\\\`\\\`\\\`

**Style**: Web Request/Response — modern, same as service workers, Deno, etc.

### Bade farq

| Cheez               | Pages API              | App Route Handler         |
|---------------------|------------------------|---------------------------|
| req/res style       | Node (req, res)        | Web (Request, NextResponse) |
| Verb handle         | if/else on req.method  | Alag-alag export (GET, POST)|
| Body parse          | Auto                   | Manually \\\`await req.json()\\\` |
| Streaming           | Mushkil                | Easy (ReadableStream)     |
| Edge runtime        | Haan                   | Native fit                |

### Kab kaunsa?

- **New project** → App Route Handlers (modern, cleaner)
- **Already Pages Router pe** → API Routes rakho
- **Mixing** chahiye? Haan, dono ek hi project me ho sakte hain — URL path alag honi chahiye

### Common mistakes

- ❌ App me \\\`res.json()\\\` likhna — error, Web Response hai yahan
- ❌ Pages me \\\`req.json()\\\` await karna — \\\`req.body\\\` already parsed hai
- ❌ Route handler me multiple default export — har verb apna named export hai`,
    example: `// ========== Pages API Route ==========
// pages/api/users/[id].ts
import type { NextApiRequest, NextApiResponse } from 'next';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const { id } = req.query;

  switch (req.method) {
    case 'GET': {
      const user = await db.user.findUnique({ where: { id: String(id) } });
      if (!user) return res.status(404).json({ error: 'Not found' });
      return res.status(200).json(user);
    }
    case 'PUT': {
      const updated = await db.user.update({
        where: { id: String(id) },
        data: req.body,
      });
      return res.status(200).json(updated);
    }
    case 'DELETE': {
      await db.user.delete({ where: { id: String(id) } });
      return res.status(204).end();
    }
    default:
      res.setHeader('Allow', ['GET', 'PUT', 'DELETE']);
      return res.status(405).end(\\\`Method \\\${req.method} Not Allowed\\\`);
  }
}

// Disable body parser for large uploads (Pages Router)
export const config = {
  api: { bodyParser: { sizeLimit: '5mb' } },  // or false to disable entirely
};

// ========== App Route Handler ==========
// app/api/users/[id]/route.ts
import { NextRequest, NextResponse } from 'next/server';

export async function GET(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const user = await db.user.findUnique({ where: { id: params.id } });
  if (!user) return NextResponse.json({ error: 'Not found' }, { status: 404 });
  return NextResponse.json(user);
}

export async function PUT(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const body = await req.json();   // manual parse
  const updated = await db.user.update({ where: { id: params.id }, data: body });
  return NextResponse.json(updated);
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  await db.user.delete({ where: { id: params.id } });
  return new NextResponse(null, { status: 204 });
}

// Opt into Edge Runtime
export const runtime = 'edge';
// export const runtime = 'nodejs';  // default

// Opt out of caching
export const dynamic = 'force-dynamic';

// ========== Streaming response (App only, trivially) ==========
// app/api/stream/route.ts
export async function GET() {
  const stream = new ReadableStream({
    async start(controller) {
      for (let i = 0; i < 5; i++) {
        controller.enqueue(new TextEncoder().encode(\\\`chunk \\\${i}\\n\\\`));
        await new Promise(r => setTimeout(r, 500));
      }
      controller.close();
    },
  });
  return new Response(stream, {
    headers: { 'Content-Type': 'text/event-stream' },
  });
}
`,
  },
  {
    question: "How do you read query parameters in Next.js (Pages Router vs App Router)?",
    difficulty: 'Medium',
    answer: `**Pages Router**:
- Client/Component: \`const router = useRouter(); const q = router.query.q;\` (from \`next/router\`).
- In \`getServerSideProps\`/\`getStaticProps\`: \`context.query\` (SSR) or \`context.params\` (dynamic segments).
- Dynamic segments and query strings both land in \`router.query\`.

**App Router** — three different hooks for three different inputs:
- **\`useSearchParams()\`** (from \`next/navigation\`, **Client Component only**) → read-only \`URLSearchParams\` for the \`?key=value\` part.
- **\`useParams()\`** → the dynamic segments (\`[id]\`) in the URL.
- **\`usePathname()\`** → current pathname.
- **Server Component**: receives \`searchParams\` as a prop: \`async function Page({ searchParams }: { searchParams: { q?: string } }) {}\`.
- **Dynamic segments** come in as \`params\` prop.

**Key differences**:
- App Router separates params vs search params; Pages merges them in \`router.query\`.
- \`useSearchParams()\` is a hook → must be a Client Component.
- Server Components read \`searchParams\` from props → no hook needed.

**Important**: using \`useSearchParams()\` or reading \`searchParams\` in a Server Component **opts the page into dynamic rendering** (SSR).

**To update query**: in App Router use \`useRouter().replace(...)\` or build the URL with \`URLSearchParams\` and \`router.push\`.`,
    hinglish: `### Confusion jo clear karni zaroori hai

App Router me **do alag concept hain**:
1. **Dynamic segment params** (\\\`[id]\\\` wale) → \\\`useParams()\\\` / props.params
2. **Query string (\\\`?q=hello&page=2\\\`)** → \\\`useSearchParams()\\\` / props.searchParams

Pages Router me dono mix ho ke \\\`router.query\\\` me aa jate hain.

### Pages Router

\\\`\\\`\\\`jsx
// pages/search.tsx
import { useRouter } from 'next/router';

export default function Search() {
  const router = useRouter();
  const { q, page } = router.query;   // ?q=next&page=2
  return <p>Searching "{q}" page {page}</p>;
}

// Server-side:
export async function getServerSideProps(ctx) {
  const q = ctx.query.q;
  return { props: { q: q ?? '' } };
}
\\\`\\\`\\\`

### App Router — Server Component

\\\`\\\`\\\`jsx
// app/search/page.tsx (Server Component)
export default function Search({
  searchParams,
}: {
  searchParams: { q?: string; page?: string };
}) {
  const results = fetchResults(searchParams.q);
  return <p>Searching "{searchParams.q}"</p>;
}
\\\`\\\`\\\`

### App Router — Client Component

\\\`\\\`\\\`jsx
'use client';
import { useSearchParams, useParams, usePathname } from 'next/navigation';

export default function Filters() {
  const searchParams = useSearchParams();   // ?q=next&page=2
  const q = searchParams.get('q');          // 'next'
  const page = searchParams.get('page');    // '2'

  const params = useParams();               // { category: 'tech' } for /blog/[category]/...
  const pathname = usePathname();           // '/blog/tech'

  return <p>q={q}, page={page}, path={pathname}</p>;
}
\\\`\\\`\\\`

### Query update karna

\\\`\\\`\\\`jsx
'use client';
import { useRouter, useSearchParams, usePathname } from 'next/navigation';

export function SortButton() {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();

  function sort(by: string) {
    const next = new URLSearchParams(params);
    next.set('sort', by);
    router.push(\\\`\\\${pathname}?\\\${next}\\\`);
  }
  return <button onClick={() => sort('price')}>Sort by price</button>;
}
\\\`\\\`\\\`

### Gotcha

Server Component me \\\`searchParams\\\` prop padhne se pura page **dynamic (SSR)** ban jaata hai — static optimization chali gayi. Agar possible ho to search read client-side karo.`,
    example: `// ========== Pages Router — client ==========
import { useRouter } from 'next/router';

export default function SearchPage() {
  const router = useRouter();
  const q = (router.query.q as string) ?? '';
  const page = parseInt((router.query.page as string) ?? '1', 10);
  return <h1>q="{q}" page={page}</h1>;
}

// Pages Router — server
export async function getServerSideProps(ctx) {
  const q = ctx.query.q ?? '';
  const results = await db.search(q);
  return { props: { results, q } };
}

// ========== App Router — Server Component ==========
// app/search/page.tsx
interface Props {
  params: Record<string, string>;
  searchParams: { q?: string; page?: string; sort?: 'price' | 'date' };
}

export default async function SearchPage({ searchParams }: Props) {
  const q = searchParams.q ?? '';
  const page = parseInt(searchParams.page ?? '1', 10);
  const results = await db.search(q, { page });
  return (
    <>
      <h1>Results for "{q}"</h1>
      <ul>{results.map(r => <li key={r.id}>{r.title}</li>)}</ul>
    </>
  );
}

// ========== App Router — Client Component ==========
// app/search/Filters.tsx
'use client';
import { useRouter, usePathname, useSearchParams } from 'next/navigation';

export function Filters() {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();

  function setSort(value: string) {
    const next = new URLSearchParams(params.toString());
    next.set('sort', value);
    router.push(\\\`\\\${pathname}?\\\${next.toString()}\\\`, { scroll: false });
  }

  return (
    <div>
      <button onClick={() => setSort('price')}>Price</button>
      <button onClick={() => setSort('date')}>Date</button>
    </div>
  );
}

// ========== App Router — reading dynamic segment ==========
// app/blog/[category]/[slug]/page.tsx
export default function Post({
  params,
}: {
  params: { category: string; slug: string };
}) {
  return <h1>{params.category} / {params.slug}</h1>;
}

// Or in a Client Component:
// 'use client';
// import { useParams } from 'next/navigation';
// const { category, slug } = useParams();
`,
  },
  {
    question: "What is middleware in Next.js and what are common use cases?",
    difficulty: 'Medium',
    answer: `**Middleware** is a function that runs **before a request is completed** — on the Edge Runtime, between the request and your route. It can rewrite, redirect, add headers, or return a response directly (short-circuit).

**Setup**:
- One \`middleware.ts\` at project root (next to \`app/\` / \`pages/\`).
- Export a default function and (optionally) a \`config.matcher\` to scope it.
- Receives a \`NextRequest\`; returns \`NextResponse\` (rewrite / redirect / next() / custom response).

**What you can do**:
- **Rewrite**: internally map a URL to a different route (user still sees original URL).
- **Redirect**: send 301/302 to another URL.
- **Set headers / cookies** on request or response.
- **Short-circuit**: return a JSON / HTML / 401 response.
- **Geo / device detection**: use \`req.geo\`, \`req.headers.get('user-agent')\`.

**Common use cases**:
- **Auth gating** — check cookie/JWT; redirect to \`/login\` if not signed in.
- **Locale redirects** — \`/\` → \`/en\` based on \`Accept-Language\`.
- **A/B testing** — rewrite to a variant based on cookie/geo.
- **Bot protection / rate limiting** — short-circuit suspicious requests.
- **Request logging / correlation IDs** — stamp \`x-request-id\` header.

**Constraints**:
- Runs on the **Edge Runtime** — only Web APIs, no Node \`fs\`/\`crypto\` node builtin, limited npm packages.
- Must return quickly (ms); not for heavy lifting.
- One middleware file (can branch on \`request.nextUrl.pathname\`).`,
    hinglish: `### Analogy

Middleware = request ka **bouncer**. Har request pe pehle ye chalti hai, decide karti hai: route pe jaane do, redirect karo, ya khud hi reply bhej do.

### Setup

Ek hi file hoti hai: \\\`middleware.ts\\\` (root me, \\\`app/\\\` ya \\\`pages/\\\` ke next to).

\\\`\\\`\\\`js
// middleware.ts
import { NextResponse, type NextRequest } from 'next/server';

export function middleware(req: NextRequest) {
  // koi logic...
  return NextResponse.next();  // allow — continue to route
}

// Optional: scope kis URL pe chalegi
export const config = {
  matcher: ['/dashboard/:path*', '/admin/:path*'],
};
\\\`\\\`\\\`

### Kya kya kar sakte ho

- \\\`NextResponse.next()\\\` → "aage jaane do"
- \\\`NextResponse.redirect(url)\\\` → 302 redirect
- \\\`NextResponse.rewrite(url)\\\` → internally dusre URL pe map (user URL wahi dikhegi)
- \\\`NextResponse.json({...}, { status: 401 })\\\` → direct reply, route pe pahuncha hi nahi
- \\\`response.cookies.set(...)\\\` → cookie set karo

### Top 5 use cases

1. **Auth check** — logged in nahi? login pe redirect karo
2. **Locale redirect** — browser language dekh ke \\\`/en\\\` / \\\`/hi\\\` pe bhejo
3. **A/B testing** — cookie dekh ke \\\`/home\\\` ko \\\`/home-variant-b\\\` pe rewrite
4. **Rate limit** — suspicious IP ko 429 Response
5. **Logging / correlation ID** — \\\`x-request-id\\\` header stamp karo

### Constraint

Middleware **Edge Runtime** pe chalti hai — Node APIs nahi (no \\\`fs\\\`, no \\\`crypto\\\` module), limited npm packages. Fast rehna chahiye (milliseconds).

### Mistake

- ❌ Heavy DB call middleware me — slow, timeout
- ❌ \\\`import fs from 'fs'\\\` — crash in Edge
- ❌ Har request pe log/analytics — rate limit lag jaati hai Vercel ki`,
    example: `// middleware.ts (project root)
import { NextResponse, type NextRequest } from 'next/server';

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // ========== 1. Auth guard ==========
  if (pathname.startsWith('/dashboard')) {
    const token = req.cookies.get('token')?.value;
    if (!token) {
      const loginUrl = new URL('/login', req.url);
      loginUrl.searchParams.set('from', pathname);
      return NextResponse.redirect(loginUrl);
    }
  }

  // ========== 2. Locale redirect ==========
  if (pathname === '/') {
    const lang = req.headers.get('accept-language')?.split(',')[0] ?? 'en';
    const locale = lang.startsWith('hi') ? 'hi' : 'en';
    return NextResponse.redirect(new URL(\\\`/\\\${locale}\\\`, req.url));
  }

  // ========== 3. A/B test with cookie ==========
  if (pathname === '/home') {
    const variant = req.cookies.get('ab-variant')?.value;
    if (variant === 'B') {
      return NextResponse.rewrite(new URL('/home-b', req.url));
      // user still sees /home in the URL bar; internally renders /home-b
    }
  }

  // ========== 4. Simple IP rate limit (demo — use a real store in prod) ==========
  const ip = req.ip ?? '0.0.0.0';
  if (isBlocked(ip)) {
    return NextResponse.json({ error: 'Too many requests' }, { status: 429 });
  }

  // ========== 5. Add request ID + geo header ==========
  const res = NextResponse.next();
  res.headers.set('x-request-id', crypto.randomUUID());
  res.headers.set('x-geo-country', req.geo?.country ?? 'XX');
  return res;
}

// Scope the middleware — avoid running on static files, images, _next, etc.
export const config = {
  matcher: [
    // Run on everything EXCEPT static assets / internals
    '/((?!_next/static|_next/image|favicon.ico|.*\\\\..*).*)',
  ],
};

function isBlocked(ip: string): boolean {
  // In prod: hit Upstash Redis / Vercel KV
  return false;
}
`,
  },
  {
    question: "What are redirects vs rewrites in Next.js?",
    difficulty: 'Medium',
    answer: `**Redirect** — server sends a \`3xx\` response (usually 301 permanent or 302 temporary). The browser **sees the new URL**, makes a second request, and the URL bar updates.

**Rewrite** — server **internally maps** the request to a different path. The browser **still sees the original URL**; only your Next.js app knows it served a different file.

**Where you configure them**:
1. **\`next.config.js\`** — static rules for whole URL patterns.
   - \`async redirects()\` returns an array: \`{ source, destination, permanent }\`.
   - \`async rewrites()\` returns an array: \`{ source, destination }\`. Can also be \`{ beforeFiles, afterFiles, fallback }\`.
2. **Middleware** — dynamic per-request (auth state, cookie, geo).
3. **Server Component / Route Handler** — call \`redirect('/new')\` from \`next/navigation\`.

**When to use which**:
- **Redirect**: moved page, deprecated URL, canonical SEO, "login required → /login".
- **Rewrite**: proxy to another backend/CDN, pretty URLs over an ugly internal path, A/B testing variants, i18n paths.

**SEO notes**:
- Use \`permanent: true\` (301) for permanent moves — tells search engines to transfer ranking.
- Rewrites are invisible to users, but crawlers see only the original URL.

**Pitfalls**:
- Redirect loops: redirect source matches destination.
- Rewrite to an external URL requires enabling \`experimental.externalDir\` or using \`async rewrites()\` in \`next.config.js\` with a full URL.`,
    hinglish: `### Difference ek line me

- **Redirect** → URL bar me **naya URL** dikhega, 2 requests lagegi
- **Rewrite** → URL bar me **wahi purana URL** dikhega, internally dusra page serve hoga

### Analogy

Office me koi tumhe \\\`Room 5\\\` ja ne ko bolta hai:
- **Redirect** → bouncer bolta hai "Room 5 band hai, Room 6 jao" — tum khud chalke jaate ho, sign bhi \\\`Room 6\\\` ka
- **Rewrite** → bouncer bolta hai "Room 5 jao" par andar actually Room 6 ki services mil rahi hain — tumhe laga Room 5 me ho

### Kahan configure karte ho

\\\`\\\`\\\`js
// next.config.js
module.exports = {
  async redirects() {
    return [
      { source: '/old-blog', destination: '/blog', permanent: true },  // 301
      { source: '/temp-promo', destination: '/sale', permanent: false }, // 302
    ];
  },
  async rewrites() {
    return [
      { source: '/api/weather', destination: 'https://api.weather.com/v1' },
      { source: '/products/:slug', destination: '/shop/items/:slug' },
    ];
  },
};
\\\`\\\`\\\`

### Kab kya use kare

| Case                                   | Redirect ya Rewrite |
|----------------------------------------|---------------------|
| Page move ho gaya permanently          | Redirect (301)      |
| Login nahi hai → /login bhejo          | Redirect            |
| External API ko proxy karna            | Rewrite             |
| Pretty URL (internal ugly path chupao) | Rewrite             |
| A/B testing (same URL, different page) | Rewrite             |
| i18n: / → /en                           | Redirect            |

### Middleware se dynamic rules

\\\`next.config.js\\\` ki rules static hain. Dynamic (auth, cookie, geo) ke liye middleware use karo:

\\\`\\\`\\\`js
if (!token) return NextResponse.redirect(new URL('/login', req.url));
if (variant === 'B') return NextResponse.rewrite(new URL('/home-b', req.url));
\\\`\\\`\\\`

### Gotchas

- **Loops**: \\\`/a → /a\\\` redirect = infinite loop, browser block karega
- **SEO**: permanent (301) use karo jab page permanently move hua, varna Google old URL yaad rakhega
- **Trailing slash**: Next.js by default consistent rakhta hai — custom chahiye to \\\`trailingSlash: true\\\``,
    example: `// ========== next.config.js — static rules ==========
/** @type {import('next').NextConfig} */
module.exports = {
  async redirects() {
    return [
      // Permanent 301 (good for SEO on moved pages)
      {
        source: '/old-blog/:slug',
        destination: '/blog/:slug',
        permanent: true,
      },
      // Temporary 302 (promo page)
      {
        source: '/promo',
        destination: '/sale',
        permanent: false,
      },
      // Query-param redirect
      {
        source: '/search',
        has: [{ type: 'query', key: 'legacy', value: 'true' }],
        destination: '/old-search',
        permanent: false,
      },
    ];
  },

  async rewrites() {
    return [
      // Proxy to an external API (hide the real URL, avoid CORS)
      {
        source: '/api/weather/:city',
        destination: 'https://weather.example.com/api/:city',
      },
      // Pretty URL for an internal path
      {
        source: '/products/:slug',
        destination: '/shop/items/:slug',
      },
    ];
  },
};

// ========== Dynamic redirect from Server Component ==========
// app/dashboard/page.tsx
import { redirect } from 'next/navigation';
import { cookies } from 'next/headers';

export default function Dashboard() {
  const token = cookies().get('token')?.value;
  if (!token) redirect('/login');   // 307 by default
  return <h1>Welcome</h1>;
}

// ========== Dynamic in a Route Handler ==========
// app/api/old-endpoint/route.ts
import { NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.redirect(new URL('/api/new-endpoint', 'https://example.com'));
}

// ========== Middleware: per-request redirect/rewrite ==========
// middleware.ts
import { NextResponse, type NextRequest } from 'next/server';

export function middleware(req: NextRequest) {
  // Redirect: logged-out users away from /dashboard
  if (req.nextUrl.pathname.startsWith('/dashboard')) {
    if (!req.cookies.get('token')) {
      return NextResponse.redirect(new URL('/login', req.url));
    }
  }

  // Rewrite: beta users see a different homepage (URL stays /)
  if (req.nextUrl.pathname === '/' && req.cookies.get('beta')?.value === 'true') {
    return NextResponse.rewrite(new URL('/home-beta', req.url));
  }

  return NextResponse.next();
}

// ========== Rewrite categories (beforeFiles / afterFiles / fallback) ==========
// next.config.js
module.exports = {
  async rewrites() {
    return {
      // Checked BEFORE built-in file matching (overrides pages/)
      beforeFiles: [
        { source: '/legacy-admin/:path*', destination: '/admin/:path*' },
      ],
      // Checked AFTER file matching but BEFORE dynamic routes
      afterFiles: [
        { source: '/api/deprecated/:x', destination: '/api/new/:x' },
      ],
      // Checked when NO other route matches (last-resort proxy)
      fallback: [
        { source: '/:path*', destination: 'https://old-site.example.com/:path*' },
      ],
    };
  },
};
`,
  },
  {
    question: "What is next.config.js used for, and what are common things you configure there?",
    difficulty: 'Easy',
    answer: `\`next.config.js\` is Next.js's **main config file** at the project root. It controls build + runtime behavior. Supports ES modules too (\`next.config.mjs\`).

**Common settings**:
- **\`redirects()\` / \`rewrites()\` / \`headers()\`** — async functions returning arrays of rules.
- **\`images\`**:
  - \`remotePatterns\` — whitelist external image hosts for \`next/image\`.
  - \`formats\` — enable AVIF/WebP.
  - \`deviceSizes\`, \`imageSizes\` — tune responsive breakpoints.
- **\`basePath\`** — serve app at a sub-path (\`/docs\`).
- **\`trailingSlash\`** — add/remove trailing slash consistently.
- **\`output\`**: \`'standalone'\` (minimal Node server for Docker) or \`'export'\` (static HTML).
- **\`i18n\`** — built-in locale routing (Pages Router).
- **\`env\`** — expose env vars to the build (rarely needed; prefer \`.env.local\`).
- **\`experimental\`** — opt into new features (e.g., \`turbo\`, \`serverActions\`, \`typedRoutes\`).
- **\`compiler\`** — Rust-based SWC options: remove console logs, styled-components, emotion.
- **\`webpack(config)\`** — advanced: customize the underlying webpack config.

**Important**: this file runs at build/start time in Node (not shipped to client). Changes require a dev-server restart.`,
    hinglish: `### Kya hai ye?

Project root pe \\\`next.config.js\\\` (ya \\\`.mjs\\\`) — Next.js ka main config. Build + runtime behavior yahan se control hota hai.

### Top settings

| Setting             | Kya karta hai                                    |
|---------------------|--------------------------------------------------|
| \\\`redirects()\\\`      | Static redirect rules                            |
| \\\`rewrites()\\\`       | Internal URL mapping                             |
| \\\`headers()\\\`        | Response headers (CSP, HSTS, caching)            |
| \\\`images\\\`           | External image hosts, formats (AVIF/WebP)        |
| \\\`basePath\\\`         | App ko sub-path pe serve karo (e.g., \\\`/docs\\\`)   |
| \\\`trailingSlash\\\`    | URLs me trailing \\\`/\\\` consistent rakhne ke liye |
| \\\`output\\\`           | \\\`'standalone'\\\` Docker ke liye, \\\`'export'\\\` static |
| \\\`i18n\\\`             | Locale routing (Pages Router me built-in)        |
| \\\`compiler\\\`         | console.log remove, styled-components, emotion   |
| \\\`experimental\\\`     | New features opt-in (turbo, serverActions)       |

### Common example

\\\`\\\`\\\`js
// next.config.js
/** @type {import('next').NextConfig} */
module.exports = {
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'cdn.example.com' },
    ],
    formats: ['image/avif', 'image/webp'],
  },

  async headers() {
    return [{
      source: '/(.*)',
      headers: [
        { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
        { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains' },
      ],
    }];
  },

  compiler: {
    removeConsole: process.env.NODE_ENV === 'production',
  },
};
\\\`\\\`\\\`

### Zaroori baat

- Ye file **Node me chalti hai**, browser me nahi — secrets likh sakte ho (jo build pe use honge)
- Change karne ke baad **dev server restart** karna padta hai (Next.js kabhi kabhi auto-reload nahi karta)
- TypeScript chahiye? \\\`next.config.ts\\\` bhi support hai (Next 15+)

### Mistake

- ❌ \\\`env: { SECRET: 'xyz' }\\\` — ye build time pe inline hota hai, client code me bhi leak ho sakta hai → use \\\`.env.local\\\` with \\\`NEXT_PUBLIC_\\\` prefix rule
- ❌ Webpack override karne pe custom plugin add karna without understanding — build break ho sakta hai`,
    example: `// next.config.js
/** @type {import('next').NextConfig} */
const nextConfig = {
  // ---- Images ----
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'cdn.example.com' },
      { protocol: 'https', hostname: '*.images.unsplash.com' },
    ],
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
  },

  // ---- Security headers ----
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
        ],
      },
      {
        source: '/api/(.*)',
        headers: [
          { key: 'Cache-Control', value: 'no-store, max-age=0' },
        ],
      },
    ];
  },

  // ---- Redirects & rewrites ----
  async redirects() {
    return [
      { source: '/old-blog/:slug', destination: '/blog/:slug', permanent: true },
    ];
  },
  async rewrites() {
    return [
      { source: '/api/weather/:c', destination: 'https://api.weather.com/:c' },
    ];
  },

  // ---- Serving under a sub-path ----
  // basePath: '/docs',

  // ---- Output mode ----
  // output: 'standalone',  // Docker-friendly minimal server
  // output: 'export',      // fully static HTML (no SSR/API)

  // ---- SWC compiler ----
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production',
    // styledComponents: true,
    // emotion: true,
  },

  // ---- Experimental ----
  experimental: {
    typedRoutes: true,
    // serverActions: { bodySizeLimit: '2mb' },
  },

  // ---- Low-level webpack hook (use sparingly) ----
  webpack(config, { isServer }) {
    config.module.rules.push({
      test: /\\.svg$/,
      use: ['@svgr/webpack'],
    });
    return config;
  },
};

module.exports = nextConfig;

// ---- Typed version (Next 15+) ----
// next.config.ts
// import type { NextConfig } from 'next';
// const config: NextConfig = { /* ... */ };
// export default config;
`,
  },
  {
    question: "Where should you put static assets like robots.txt, favicons, or images served as-is?",
    difficulty: 'Easy',
    answer: `Put them in the **\`public/\` directory** at the project root. Files there are served from the **site root** as-is, no processing.

- \`public/robots.txt\` → \`https://site.com/robots.txt\`
- \`public/favicon.ico\` → \`https://site.com/favicon.ico\`
- \`public/images/logo.png\` → \`https://site.com/images/logo.png\`
- \`public/manifest.json\` → \`https://site.com/manifest.json\`
- \`public/sitemap.xml\` → \`https://site.com/sitemap.xml\`

**Properties of \`public/\`**:
- **No build processing** — files are served byte-for-byte.
- **Long cache headers** in production (immutable, cacheable).
- **Everything is public** — don't put secrets here.

**App Router metadata extras** — Next.js auto-handles special files inside \`app/\`:
- \`app/favicon.ico\` → favicon (automatic \`<link>\` injection).
- \`app/icon.png\` / \`app/apple-icon.png\` → icons.
- \`app/opengraph-image.png\` → Open Graph image.
- \`app/robots.ts\` / \`app/sitemap.ts\` → dynamic robots/sitemap generation.
- \`app/manifest.ts\` → PWA manifest.

**Imported vs public**:
- **Import inside components** → file goes through bundler, gets hashed filename (cache-busting), tree-shaken.
- **Public** → fixed URL, no hashing — good for files that external tools reference (robots.txt, OAuth verification files).

**Rule of thumb**: component images → import; external/fixed-URL files → \`public/\`.`,
    hinglish: `### Simple rule

**Project root me \\\`public/\\\` folder bana. Jo bhi file chahiye "as-is" root se, wahan daalo.**

### Mapping examples

\\\`\\\`\\\`
public/robots.txt           → /robots.txt
public/favicon.ico          → /favicon.ico
public/manifest.json        → /manifest.json
public/images/logo.png      → /images/logo.png
public/videos/intro.mp4     → /videos/intro.mp4
\\\`\\\`\\\`

### Properties

- **No processing** — file jaisi hai waisi hi serve hoti hai
- **Long cache** production me (CDN friendly)
- **Public hai** — koi secret ya private file yahan NAHI

### App Router ka magic

Kuch special files automatic pick ho jaati hain \\\`app/\\\` directory me:

| File                      | Effect                                  |
|---------------------------|-----------------------------------------|
| \\\`app/favicon.ico\\\`         | Auto \\\`<link rel="icon">\\\` inject         |
| \\\`app/icon.png\\\`            | App icon                                |
| \\\`app/apple-icon.png\\\`      | iOS home screen icon                    |
| \\\`app/opengraph-image.png\\\` | Social share image                      |
| \\\`app/robots.ts\\\`           | Dynamic robots.txt generate             |
| \\\`app/sitemap.ts\\\`          | Dynamic sitemap.xml generate            |
| \\\`app/manifest.ts\\\`         | PWA manifest                            |

### Import vs public ka difference

- **Import** (\\\`import logo from './logo.png'\\\`) → bundler se jaata hai, hashed filename milta hai (cache-bust)
- **Public** (\\\`<img src="/logo.png">\\\`) → fixed URL, no hash

**Kaunsa use karun?**
- Component ke andar logo, icons → import
- External services (Google verification file, OAuth verify file, robots) → \\\`public/\\\`
- Big static media (videos, PDFs) → \\\`public/\\\`

### Mistake

- ❌ \\\`public/.env\\\` — PUBLIC HAI, secrets leak ho jaayenge
- ❌ User uploaded files \\\`public/\\\` me daalna — build me nahi hoga available, use object storage
- ❌ \\\`public/\\\` me dynamic file generate karne ki koshish — static hai, build time pe lock ho jaati hai`,
    example: `// ========== Project structure ==========
// my-app/
//   app/
//   public/
//     robots.txt           → https://site.com/robots.txt
//     favicon.ico          → https://site.com/favicon.ico  (overridden by app/favicon.ico if present)
//     sitemap.xml          → https://site.com/sitemap.xml
//     images/
//       hero.jpg           → https://site.com/images/hero.jpg
//     videos/
//       promo.mp4          → https://site.com/videos/promo.mp4
//     manifest.json        → https://site.com/manifest.json
//     google-verify.html   → https://site.com/google-verify.html

// ========== Using a public file in JSX ==========
export function Hero() {
  // Note: no import — just the public path
  return <img src="/images/hero.jpg" alt="Hero" />;
}

// ========== OR import (bundled, hashed) ==========
import heroImg from './hero.jpg';   // file sits next to component
import Image from 'next/image';

export function Hero2() {
  return <Image src={heroImg} alt="Hero" />;  // optimized by next/image
}

// ========== App Router dynamic robots.txt ==========
// app/robots.ts
import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: '*', allow: '/', disallow: ['/admin/', '/api/'] },
    ],
    sitemap: 'https://site.com/sitemap.xml',
  };
}

// ========== App Router dynamic sitemap.xml ==========
// app/sitemap.ts
import type { MetadataRoute } from 'next';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await db.post.findMany({ select: { slug: true, updatedAt: true } });
  return [
    { url: 'https://site.com', lastModified: new Date(), priority: 1 },
    ...posts.map(p => ({
      url: \\\`https://site.com/blog/\\\${p.slug}\\\`,
      lastModified: p.updatedAt,
      priority: 0.7,
    })),
  ];
}

// ========== PWA manifest ==========
// app/manifest.ts
import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'My App',
    short_name: 'MyApp',
    start_url: '/',
    display: 'standalone',
    background_color: '#ffffff',
    theme_color: '#000000',
    icons: [
      { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
  };
}
`,
  },
  {
    question: "What does the next/image component optimize, and how do you allow external image hosts?",
    difficulty: 'Medium',
    answer: `\`next/image\` (\`<Image>\`) is Next.js's built-in image component. It wraps \`<img>\` with **automatic optimizations** that are hard to get right manually.

**Optimizations**:
- **Size optimization** — serves correctly sized images per device (\`srcset\`) based on the viewport and layout.
- **Format conversion** — auto-serves AVIF/WebP to supporting browsers, with JPEG/PNG fallback.
- **Lazy loading** — images below the fold are loaded only when scrolled near (\`loading="lazy"\` by default; set \`priority\` on above-the-fold hero).
- **Blur placeholder** — \`placeholder="blur"\` shows a tiny blurred preview while loading (auto-generated for local imports; manual \`blurDataURL\` for remote).
- **Reserve space / no CLS** — enforces \`width\`/\`height\` or \`fill\` → the browser reserves space → Cumulative Layout Shift ≈ 0.
- **Caching** — optimized image is cached by Next.js and your CDN.

**External hosts**: by default Next.js **blocks remote URLs** to prevent abuse. Allow them in \`next.config.js\`:

\`\`\`js
module.exports = {
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'cdn.example.com' },
      { protocol: 'https', hostname: '*.googleusercontent.com' },
    ],
  },
};
\`\`\`

(Old \`domains: ['cdn.example.com']\` still works but \`remotePatterns\` is more secure — can restrict path, port, protocol.)

**Local images**: \`import hero from './hero.jpg'; <Image src={hero} />\` — Next.js reads width/height from the import, no need to pass them.

**Props cheatsheet**: \`src\`, \`alt\` (required), \`width\`+\`height\` OR \`fill\` (fills parent — parent needs \`position: relative\`), \`priority\` (preload), \`sizes\` (responsive), \`placeholder="blur"\`, \`quality\` (default 75).`,
    hinglish: `### \\\`<img>\\\` ki problems jo \\\`<Image>\\\` solve karta hai

Normal \\\`<img>\\\` me:
- Chhoti screen pe bhi full-size image download hoti hai (slow)
- CLS (Cumulative Layout Shift) — jab image load hoti hai, baaki content shift ho jaata hai
- Modern formats (AVIF, WebP) manually serve karne padte hain
- Lazy loading manually karni padti hai

### \\\`next/image\\\` kya karta hai

Automatically:
1. **Device size pe correct size serve** karta hai (\\\`srcset\\\`)
2. **AVIF/WebP serve** karta hai supported browsers ko
3. **Lazy load** by default (\\\`loading="lazy"\\\`); top wali image pe \\\`priority\\\` set karo
4. **Blur placeholder** jab tak image load ho rahi hai
5. **Space reserve** karke CLS prevent karta hai
6. **CDN cache** optimized versions

### Basic use

\\\`\\\`\\\`jsx
import Image from 'next/image';

// Local import (width/height auto detect)
import logo from './logo.png';
<Image src={logo} alt="Logo" />

// Remote URL (width/height required)
<Image src="https://cdn.example.com/hero.jpg" alt="Hero" width={1200} height={600} priority />

// Fill parent container
<div style={{ position: 'relative', height: 400 }}>
  <Image src="/banner.jpg" alt="" fill style={{ objectFit: 'cover' }} />
</div>
\\\`\\\`\\\`

### External host allow karna

Security ke liye Next.js **by default external URLs block** karta hai. \\\`next.config.js\\\` me whitelist:

\\\`\\\`\\\`js
module.exports = {
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'cdn.example.com' },
      { protocol: 'https', hostname: '*.cloudinary.com' },  // wildcard subdomain
      { protocol: 'https', hostname: 'images.unsplash.com', pathname: '/photo-*' },
    ],
  },
};
\\\`\\\`\\\`

Allow nahi kiya to runtime pe error:
> "hostname 'xyz.com' is not configured under images in your next.config.js"

### Important props

| Prop         | Kaam                                           |
|--------------|------------------------------------------------|
| \\\`src\\\`        | URL ya import                                  |
| \\\`alt\\\`        | Mandatory (accessibility)                      |
| \\\`width/height\\\`| Required (ya \\\`fill\\\` use karo)                |
| \\\`priority\\\`   | Above-the-fold (hero) image — preload hoga     |
| \\\`sizes\\\`      | Responsive breakpoints (\\\`"(max-width: 768px) 100vw, 50vw"\\\`) |
| \\\`placeholder\\\`| \\\`"blur"\\\` for low-res preview                   |
| \\\`quality\\\`    | 1-100, default 75                              |

### Gotchas

- \\\`fill\\\` prop use karte ho to parent ko \\\`position: relative\\\` + fixed size do, varna image collapse
- Priority sirf 1-2 images pe lagao (LCP wali); baaki lazy rakho
- Remote image ki actual dimensions jaanna zaroori hai, varna CLS waapas aa jaayegi`,
    example: `// next.config.js — allow external image hosts
module.exports = {
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'cdn.example.com' },
      { protocol: 'https', hostname: '**.googleusercontent.com' },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        pathname: '/photo-*',
      },
    ],
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    minimumCacheTTL: 60,
  },
};

// ========== Local import — dimensions auto-detected ==========
import Image from 'next/image';
import heroImg from '../public/hero.jpg';

export function Hero() {
  return (
    <Image
      src={heroImg}
      alt="Our homepage hero"
      priority           // above-the-fold → preload
      placeholder="blur" // auto blur for local imports
      sizes="(max-width: 768px) 100vw, 1200px"
    />
  );
}

// ========== Remote URL — width/height required ==========
export function Avatar({ user }) {
  return (
    <Image
      src={user.avatarUrl}        // https://cdn.example.com/u/123.jpg
      alt={\\\`\\\${user.name} avatar\\\`}
      width={40}
      height={40}
      className="rounded-full"
    />
  );
}

// ========== Fill mode (unknown size, responsive container) ==========
export function CardImage({ src }) {
  return (
    <div style={{ position: 'relative', width: '100%', aspectRatio: '16/9' }}>
      <Image
        src={src}
        alt=""
        fill
        style={{ objectFit: 'cover' }}
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
      />
    </div>
  );
}

// ========== Blur placeholder for remote (base64) ==========
<Image
  src="https://cdn.example.com/photo.jpg"
  alt=""
  width={800}
  height={600}
  placeholder="blur"
  blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQ..."
/>

// ========== List of images — only first gets priority ==========
export function Gallery({ photos }) {
  return (
    <div className="grid">
      {photos.map((p, i) => (
        <Image
          key={p.id}
          src={p.url}
          alt={p.title}
          width={400}
          height={300}
          priority={i < 2}   // first 2 are above the fold
          sizes="(max-width: 768px) 100vw, 400px"
        />
      ))}
    </div>
  );
}

// ========== OPT OUT of optimization (e.g., GIFs, user avatars with query) ==========
<Image src={url} alt="" width={100} height={100} unoptimized />
`,
  },
  {
    question: "How does styling work in Next.js — Global CSS, CSS Modules, and Tailwind?",
    difficulty: 'Easy',
    answer: `Next.js supports multiple styling approaches with zero setup.

**1. Global CSS** — site-wide styles.
- App Router: import once in \`app/layout.tsx\` → \`import './globals.css'\`.
- Pages Router: import once in \`pages/_app.tsx\`.
- Can only be imported from the entry layout/app file.

**2. CSS Modules** — scoped, no class name collisions.
- File name: \`Button.module.css\`.
- Classes are **hashed** per module (\`button_abc123__def456\`).
- Import gives you an object: \`import s from './Button.module.css'; <button className={s.primary} />\`.

**3. Tailwind CSS** — utility-first; recommended by Next for most apps now.
- Install: \`npm install -D tailwindcss postcss autoprefixer\` + \`npx tailwindcss init -p\`.
- Set \`content\` paths in \`tailwind.config.js\` so it scans your files.
- Add \`@tailwind base; @tailwind components; @tailwind utilities;\` to \`globals.css\`.
- Use utility classes in JSX: \`<button className="px-4 py-2 bg-blue-500 rounded">\`.

**Also supported**:
- **Sass/SCSS** — just \`npm install sass\`; use \`.scss\` / \`.module.scss\`.
- **CSS-in-JS** — styled-components, emotion (need \`compiler\` flag in \`next.config.js\` for App Router).
- **CSS variables** — great for theming + dark mode.

**Pitfall**: Global CSS imported from a Client Component or deep in the tree fails — must be in root layout / \`_app\`.`,
    hinglish: `### Teen main approaches

**1. Global CSS** — ek file, sab pages pe apply
\\\`\\\`\\\`jsx
// app/layout.tsx
import './globals.css';
export default function RootLayout({ children }) {
  return <html><body>{children}</body></html>;
}
\\\`\\\`\\\`

**2. CSS Modules** — component-scoped, no clash
\\\`\\\`\\\`css
/* Button.module.css */
.primary { background: blue; color: white; }
.disabled { opacity: 0.5; }
\\\`\\\`\\\`
\\\`\\\`\\\`jsx
import s from './Button.module.css';
<button className={s.primary}>Save</button>
// Rendered: <button class="Button_primary__abc123">Save</button>
\\\`\\\`\\\`

**3. Tailwind** — sabse popular Next.js me
\\\`\\\`\\\`jsx
<button className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
  Save
</button>
\\\`\\\`\\\`

### Tailwind setup (3 commands)

\\\`\\\`\\\`bash
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
\\\`\\\`\\\`

\\\`tailwind.config.js\\\` me content paths likho:
\\\`\\\`\\\`js
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: { extend: {} },
  plugins: [],
};
\\\`\\\`\\\`

\\\`globals.css\\\` me:
\\\`\\\`\\\`css
@tailwind base;
@tailwind components;
@tailwind utilities;
\\\`\\\`\\\`

### Comparison

| Approach    | Pros                            | Cons                           |
|-------------|---------------------------------|--------------------------------|
| Global CSS  | Simple                          | Naming clash, scaling issue    |
| CSS Modules | Auto scope, co-located          | Extra file per component       |
| Tailwind    | Fast, no file switch, consistent| Learning utility names         |
| CSS-in-JS   | Dynamic styles via JS           | Slower, extra bundle, RSC issues |

### Common mistake

- ❌ Global CSS ko Client Component ke andar import karna — Next build error dega. Sirf root layout / \\\`_app\\\` me import ho sakti hai
- ❌ Tailwind config me \\\`content\\\` galat path dena — classes work nahi karegi (purge ho jati hain)
- ❌ CSS Modules me kebab-case class (\\\`.my-btn\\\`) use karke \\\`s.my-btn\\\` access karna — JS me invalid, \\\`s['my-btn']\\\` use karo`,
    example: `// ========== 1. Global CSS ==========
// app/globals.css
:root {
  --primary: #2563eb;
  --bg: #ffffff;
}
[data-theme='dark'] {
  --bg: #0b1020;
}
body { background: var(--bg); font-family: system-ui; }

// app/layout.tsx
import './globals.css';   // ← ONLY place to import globals
export default function RootLayout({ children }) {
  return <html><body>{children}</body></html>;
}

// ========== 2. CSS Modules ==========
// components/Button.module.css
.primary {
  background: var(--primary);
  color: white;
  padding: 8px 16px;
  border-radius: 6px;
}
.disabled {
  opacity: 0.5;
  pointer-events: none;
}

// components/Button.tsx
import s from './Button.module.css';
export function Button({ disabled, children }) {
  return (
    <button className={\\\`\\\${s.primary} \\\${disabled ? s.disabled : ''}\\\`}>
      {children}
    </button>
  );
}

// ========== 3. Tailwind CSS ==========
// tailwind.config.ts
import type { Config } from 'tailwindcss';
export default {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: { brand: '#2563eb' },
    },
  },
  plugins: [require('@tailwindcss/forms')],
} satisfies Config;

// app/globals.css
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer components {
  .btn-primary {
    @apply px-4 py-2 bg-brand text-white rounded hover:bg-brand/90;
  }
}

// components/Button.tsx
export function TButton({ children }: { children: React.ReactNode }) {
  return (
    <button className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700
                       dark:bg-blue-500 dark:hover:bg-blue-400
                       disabled:opacity-50 transition">
      {children}
    </button>
  );
}

// ========== Sass Modules ==========
// Button.module.scss
.primary {
  background: $primary-color;
  &:hover { background: darken($primary-color, 10%); }
}

// ========== Styled-components (App Router) ==========
// next.config.js
module.exports = {
  compiler: { styledComponents: true },
};
// Then install the official registry: https://github.com/vercel/next.js/tree/canary/examples/with-styled-components
`,
  },
  {
    question: "How do environment variables work in Next.js, and what does NEXT_PUBLIC_ mean?",
    difficulty: 'Medium',
    answer: `Next.js reads env vars from \`.env\`, \`.env.local\`, \`.env.development\`, \`.env.production\` (load order: \`.env.local\` overrides others except in test env).

**The security rule** — by default, env vars are **server-only** (safe for secrets). They are **NOT** sent to the browser.

**\`NEXT_PUBLIC_\` prefix** — vars with this prefix are **inlined into the client bundle at build time**. Anyone can read them in DevTools. Use only for truly public values.

\`\`\`bash
# .env.local
DATABASE_URL=postgres://user:secret@host/db       # ← server only (safe)
JWT_SECRET=supersecret                            # ← server only (safe)
STRIPE_SECRET_KEY=sk_live_xxx                     # ← server only (safe)

NEXT_PUBLIC_SITE_URL=https://example.com           # ← visible to browser
NEXT_PUBLIC_SENTRY_DSN=https://xxx@sentry.io/1     # ← visible to browser
NEXT_PUBLIC_POSTHOG_KEY=phc_xxx                    # ← visible to browser
\`\`\`

**Access**:
- Server (Server Components, Route Handlers, middleware, API routes): \`process.env.DATABASE_URL\`.
- Client components: only \`process.env.NEXT_PUBLIC_*\` work — anything else is \`undefined\`.

**Important**: \`NEXT_PUBLIC_\` vars are **inlined at build time** — changing them requires a new build. Server-only vars are read at runtime (in most hosts).

**Common mistakes**:
- Putting a secret in \`NEXT_PUBLIC_\` → leaked to browser forever.
- Forgetting to set env vars in the hosting provider (Vercel/Docker) → works locally, fails in prod.
- Changing \`.env.local\` while dev server runs → must restart.
- Expecting \`NEXT_PUBLIC_\` to be read on every request — they're frozen at build.`,
    hinglish: `### Default behavior

Next.js me env vars **default server-only** hain. Browser me NAHI bheji jaati. Secrets safe.

### \\\`NEXT_PUBLIC_\\\` prefix ka matlab

Agar var ko **browser me bhi chahiye** (analytics key, public API URL), prefix add karo: \\\`NEXT_PUBLIC_\\\`.

Example \\\`.env.local\\\`:
\\\`\\\`\\\`bash
# Server-only (safe)
DATABASE_URL=postgres://user:pass@host/db
STRIPE_SECRET_KEY=sk_live_xxx

# Browser-visible (DevTools me dikhegi — ONLY public values!)
NEXT_PUBLIC_SITE_URL=https://example.com
NEXT_PUBLIC_POSTHOG_KEY=phc_xxx
\\\`\\\`\\\`

### Access

\\\`\\\`\\\`jsx
// Server Component / Route Handler / middleware
const dbUrl = process.env.DATABASE_URL;   // ✓ works
const stripe = process.env.STRIPE_SECRET_KEY;  // ✓ works
\\\`\\\`\\\`

\\\`\\\`\\\`jsx
'use client';
export function Component() {
  const dbUrl = process.env.DATABASE_URL;   // ❌ undefined in browser
  const site = process.env.NEXT_PUBLIC_SITE_URL;  // ✓ works
  return <p>Site: {site}</p>;
}
\\\`\\\`\\\`

### Files aur load order

| File                | Kab load hoti hai       | Git me commit karna? |
|---------------------|-------------------------|----------------------|
| \\\`.env\\\`              | Hamesha                 | Haan (no secrets)    |
| \\\`.env.local\\\`        | Hamesha (except test)   | **NAHI** (.gitignore)|
| \\\`.env.development\\\`  | \\\`next dev\\\` me          | Haan                 |
| \\\`.env.production\\\`   | \\\`next build / start\\\` me| Haan                 |

**Priority** (upper overrides lower):
1. \\\`.env.local\\\` (highest)
2. \\\`.env.development\\\` / \\\`.env.production\\\`
3. \\\`.env\\\`

### Build vs runtime

- **\\\`NEXT_PUBLIC_*\\\`** → build time pe JS bundle me inline hota hai. Change karne pe REBUILD zaroori.
- **Server-only vars** → runtime pe read hoti hain (most hosts).

### Top mistakes

- ❌ \\\`NEXT_PUBLIC_API_KEY=sk_live_xxx\\\` — browser me jayega, hackers ko gift
- ❌ \\\`.env.local\\\` edit kiya but dev server restart nahi kiya — purani value chalegi
- ❌ Vercel pe env vars set bhoole — local me chalega, prod me crash
- ❌ Expectation ki \\\`NEXT_PUBLIC_\\\` har request pe fresh read hota hai — nope, build time pe frozen

### Debug kaise karo

\\\`\\\`\\\`js
// temporary — check if var is loaded
console.log('env check:', {
  hasDbUrl: !!process.env.DATABASE_URL,
  nodeEnv: process.env.NODE_ENV,
});
\\\`\\\`\\\``,
    example: `// ========== .env.local (never commit) ==========
// # Server-only (secrets)
// DATABASE_URL=postgres://user:secret@localhost/mydb
// JWT_SECRET=supersecretkey
// STRIPE_SECRET_KEY=sk_live_abc123
// SENDGRID_API_KEY=SG.abc123
//
// # Browser-visible
// NEXT_PUBLIC_SITE_URL=http://localhost:3000
// NEXT_PUBLIC_POSTHOG_KEY=phc_abc123
// NEXT_PUBLIC_STRIPE_PK=pk_live_abc123

// ========== .env.production (committed, non-secrets only) ==========
// NEXT_PUBLIC_SITE_URL=https://myapp.com
// NEXT_PUBLIC_POSTHOG_KEY=phc_production_key

// ========== Server Component — access anything ==========
// app/products/page.tsx
export default async function Products() {
  const products = await fetch(\\\`\\\${process.env.API_BASE}/products\\\`, {
    headers: { Authorization: \\\`Bearer \\\${process.env.API_KEY}\\\` },
  }).then(r => r.json());
  return <ul>{products.map(p => <li key={p.id}>{p.name}</li>)}</ul>;
}

// ========== Route Handler ==========
// app/api/charge/route.ts
import Stripe from 'stripe';
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

export async function POST(req: Request) {
  const { amount } = await req.json();
  const intent = await stripe.paymentIntents.create({ amount, currency: 'usd' });
  return Response.json({ clientSecret: intent.client_secret });
}

// ========== Client Component — only NEXT_PUBLIC_ ==========
// app/components/Analytics.tsx
'use client';
import { useEffect } from 'react';

export function Analytics() {
  useEffect(() => {
    // process.env.DATABASE_URL → undefined here!
    posthog.init(process.env.NEXT_PUBLIC_POSTHOG_KEY!, {
      api_host: 'https://app.posthog.com',
    });
  }, []);
  return null;
}

// ========== Runtime validation (prevent silent fails) ==========
// lib/env.ts
import { z } from 'zod';

const envSchema = z.object({
  DATABASE_URL: z.string().url(),
  JWT_SECRET: z.string().min(32),
  NEXT_PUBLIC_SITE_URL: z.string().url(),
});

export const env = envSchema.parse(process.env);
// Now import env instead of process.env — type-safe + validated at startup

// ========== Type definitions (TypeScript autocomplete) ==========
// next-env.d.ts OR a custom env.d.ts
declare namespace NodeJS {
  interface ProcessEnv {
    DATABASE_URL: string;
    JWT_SECRET: string;
    NEXT_PUBLIC_SITE_URL: string;
    NEXT_PUBLIC_POSTHOG_KEY: string;
  }
}

// ========== WRONG — DON'T DO THIS ==========
// .env.local
// NEXT_PUBLIC_STRIPE_SECRET_KEY=sk_live_xxx   ❌ EVERYONE can read this in browser!
// NEXT_PUBLIC_DATABASE_URL=postgres://...     ❌ leaking your DB creds!

// If it starts with NEXT_PUBLIC_ , it's in the client bundle forever.
// Secrets NEVER start with NEXT_PUBLIC_.
`,
  },
  {
    question: "What does next dev vs next build vs next start do, and when do you use each?",
    difficulty: 'Easy',
    answer: `Three top-level Next.js CLI commands:

**\`next dev\`** (\`npm run dev\`) — **development mode**.
- Fast Refresh: edits hot-reload in the browser without losing state.
- Full source maps, verbose error overlays.
- No optimization (slower pages, big bundle) — focused on DX.
- Runs on \`localhost:3000\` by default (\`-p 4000\` to change).

**\`next build\`** (\`npm run build\`) — **production build**.
- Minifies JS/CSS, generates optimized bundles, pre-renders static pages, creates the \`.next/\` output directory.
- Runs type checks (if \`tsconfig\` strict) and ESLint by default.
- Does not start a server — this command only produces artifacts.
- Must run before \`next start\` and before deploy.

**\`next start\`** (\`npm run start\`) — **start the built app in production mode**.
- Serves the \`.next/\` build output.
- Requires \`next build\` to have run first.
- Fast, optimized; no hot reload.
- Used on your own server / Docker / \`npm start\` in PaaS.

**Other useful commands**:
- \`next lint\` — ESLint run.
- \`next telemetry\` — toggle anonymous usage data.
- \`next info\` — print env info for bug reports.

**Workflow**:
- Local dev: \`next dev\`.
- CI: \`next build\` → tests → deploy.
- Production host: either (Vercel builds + serves automatically) or your own box runs \`next start\` behind a reverse proxy.`,
    hinglish: `### Teen main commands — aakhri pehle!

| Command        | Kya karta hai                            | Kab use                      |
|----------------|------------------------------------------|------------------------------|
| \\\`next dev\\\`     | Dev server, hot reload, verbose errors   | Local development            |
| \\\`next build\\\`   | Production bundle generate kare (\\\`.next/\\\`)| CI, before deploy              |
| \\\`next start\\\`   | Built \\\`.next/\\\` ko serve kare            | Production server             |

### Detail

**\\\`next dev\\\`** = \\\`npm run dev\\\`
- Fast Refresh: file save kiya → browser me change turant, state preserved
- Source maps full — easy debugging
- No minification, no optimization — slow bundles but **fast iteration**
- Default port: 3000

**\\\`next build\\\`** = \\\`npm run build\\\`
- Minify, tree-shake, compress, pre-render static pages
- TypeScript type check, ESLint run
- \\\`.next/\\\` folder me output banata hai
- **Server start NAHI karta** — ye sirf artifact bana ke exit ho jata hai

**\\\`next start\\\`** = \\\`npm run start\\\`
- \\\`.next/\\\` folder serve karta hai production mode me
- Fast, optimized
- \\\`next build\\\` pehle chalaana padta hai

### Typical workflow

**Local developer:**
\\\`\\\`\\\`bash
npm run dev    # all day during coding
\\\`\\\`\\\`

**CI/CD:**
\\\`\\\`\\\`bash
npm install
npm run build  # fails if types/ESLint have errors
npm test
# then deploy .next/ to hosting
\\\`\\\`\\\`

**Production server (Docker / VM):**
\\\`\\\`\\\`bash
npm install --production
npm run build
npm run start  # process manager (pm2/systemd) handles lifecycle
\\\`\\\`\\\`

**Vercel**: tumhe sirf \\\`git push\\\` karna hai. Vercel build + start automatic handle karta hai.

### Common mistakes

- ❌ \\\`next dev\\\` ko production me chala dena — bahut slow aur insecure
- ❌ \\\`next build\\\` ke bina \\\`next start\\\` — error: no build found
- ❌ Dev me test karke "fast lagta hai" — build me optimized aur bhi fast hoga
- ❌ Dev me CSS/JS size dekh ke panic — build me minified half ya less hoga

### Extra commands

- \\\`next lint\\\` — manual ESLint
- \\\`next info\\\` — environment info print (bug report ke liye)
- \\\`next telemetry disable\\\` — anonymous data collection band
- \\\`next build --debug\\\` — build me verbose output`,
    example: `// ========== package.json scripts ==========
{
  "scripts": {
    "dev": "next dev",
    "dev:turbo": "next dev --turbo",         // use Turbopack (faster bundler)
    "build": "next build",
    "start": "next start",
    "lint": "next lint"
  }
}

// ========== Dev with custom port + hostname ==========
// $ npm run dev -- -p 4000 -H 0.0.0.0
// server runs on 0.0.0.0:4000 (accessible on LAN)

// ========== Build output ==========
// $ npm run build
//
//    ▲ Next.js 15.0.0
//
//    Creating an optimized production build ...
//    ✓ Compiled successfully
//    ✓ Linting and checking validity of types
//    ✓ Collecting page data
//    ✓ Generating static pages (12/12)
//    ✓ Collecting build traces
//    ✓ Finalizing page optimization
//
//    Route (app)                       Size     First Load JS
//    ┌ ○ /                             1.2 kB   85 kB
//    ├ ○ /about                        0.5 kB   84 kB
//    ├ λ /blog/[slug]                  2.1 kB   86 kB   ← dynamic (SSR)
//    └ ○ /products                     3.4 kB   87 kB
//
//    ○  (Static)   pre-rendered at build time
//    λ  (Dynamic)  server-rendered on demand

// ========== Production start ==========
// $ npm run build
// $ npm run start
//    ▲ Next.js 15.0.0
//    - Local:        http://localhost:3000
//    - Network:      http://192.168.1.5:3000

// ========== Docker-friendly: standalone output ==========
// next.config.js
module.exports = {
  output: 'standalone',  // creates minimal server + deps in .next/standalone
};

// Dockerfile
// FROM node:20-alpine AS deps
// WORKDIR /app
// COPY package.json package-lock.json ./
// RUN npm ci
//
// FROM node:20-alpine AS builder
// WORKDIR /app
// COPY --from=deps /app/node_modules ./node_modules
// COPY . .
// RUN npm run build
//
// FROM node:20-alpine AS runner
// WORKDIR /app
// COPY --from=builder /app/.next/standalone ./
// COPY --from=builder /app/.next/static ./.next/static
// COPY --from=builder /app/public ./public
// EXPOSE 3000
// CMD ["node", "server.js"]

// ========== Static export ==========
// next.config.js
module.exports = {
  output: 'export',  // generates 'out/' directory of pure static HTML
};
// $ next build  → outputs 'out/' folder you can host on any static CDN
// Limitations: no SSR, no API routes, no middleware, no next/image optimization
`,
  },
  {
    question: "How would you deploy a Next.js app to Vercel vs a custom Node server or Docker?",
    difficulty: 'Medium',
    answer: `**Vercel (made by the Next.js team)** — simplest, best DX.
- Push code to GitHub/GitLab/Bitbucket → import repo in Vercel dashboard.
- Vercel detects Next.js, sets build command (\`next build\`) and output dir automatically.
- Set env vars in Project Settings.
- Each push gets a preview URL; \`main\` branch deploys to production.
- Supports all Next features out of the box: SSR, SSG, ISR, Edge Runtime, image optimization, middleware, Server Actions, streaming.
- Pricing: generous free tier; costs scale with usage.

**Custom Node server (VPS, EC2, Fly, Railway, Render, etc.)**:
\`\`\`bash
npm ci
npm run build
npm run start  # or with PM2/systemd
\`\`\`
- You manage the server, reverse proxy (Nginx), SSL, process supervisor.
- Use \`output: 'standalone'\` in \`next.config.js\` → generates \`.next/standalone/server.js\` with all deps — slimmer deploys.
- Set env vars in the OS/platform.
- Features to double-check: ISR on-demand revalidation (needs file system or revalidate tag endpoints), image optimization (needs \`sharp\`), middleware (Node runtime by default; Edge only on Vercel).

**Docker**:
- Multi-stage \`Dockerfile\` using \`output: 'standalone'\` keeps image small (~150MB).
- Copy \`.next/standalone\`, \`.next/static\`, \`public\` into the final layer.
- \`CMD ["node", "server.js"]\` — the standalone entry point.

**Static export (\`output: 'export'\`)** — any static host (S3+CloudFront, GitHub Pages, Netlify static).
- No SSR, no API routes, no middleware, no \`next/image\` optimization (\`unoptimized: true\` required), no ISR.

**Other hosts**: Netlify, Cloudflare Pages, AWS Amplify — each has adapters/plugins for Next features, but check support for middleware + server actions + ISR on your chosen host.`,
    hinglish: `### Vercel = default + easiest

- GitHub repo push karo, Vercel me import
- Auto-detect Next.js, auto-build, auto-deploy
- Env vars UI me set
- Har push pe preview URL (team review easy)
- Features all out of the box — kuch config nahi

**Trade-off**: vendor lock-in; traffic badega to bill badega; data egress charges

### Custom server (Docker / VPS / EC2)

\\\`\\\`\\\`bash
npm ci
npm run build
npm start    # better: pm2 ya systemd
\\\`\\\`\\\`

- Nginx reverse proxy + SSL khud setup karo
- Env vars OS pe
- **Must verify**:
  - ISR on-demand revalidation (file system access)
  - Image optimization — \\\`sharp\\\` installed hona chahiye
  - Middleware — Node runtime me chalegi (Edge Runtime sirf Vercel/Cloudflare pe)
  - Server Actions — kaam karte hain par caching/revalidation routes design ke hisaab se

### Docker — \\\`output: 'standalone'\\\` use karo

\\\`next.config.js\\\` me:
\\\`\\\`\\\`js
module.exports = { output: 'standalone' };
\\\`\\\`\\\`

Isse \\\`.next/standalone/server.js\\\` + minimal \\\`node_modules\\\` generate hoga — image choti rehti hai.

Dockerfile pattern:
\\\`\\\`\\\`dockerfile
FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:20-alpine
WORKDIR /app
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static
COPY --from=builder /app/public ./public
CMD ["node", "server.js"]
\\\`\\\`\\\`

### Static export (\\\`output: 'export'\\\`)

\\\`out/\\\` folder ban jaata hai — pure HTML/CSS/JS. S3, Netlify, GitHub Pages pe deploy kar sakte ho.

**Limitations** (big):
- No SSR, no API routes, no middleware
- \\\`next/image\\\` optimization nahi (\\\`unoptimized: true\\\` karna padega)
- No ISR, no Server Actions
- Dynamic routes ke liye \\\`generateStaticParams\\\` me saari IDs dena padega

### Decision tree

- **Prototype / side project** → Vercel (free, easy)
- **Enterprise / cost control** → Docker on your own cluster
- **Static marketing site** → \\\`output: 'export'\\\` + any CDN
- **Edge features (geo, A/B)** → Vercel ya Cloudflare Pages
- **Team ke paas DevOps hai** → Docker + Kubernetes/Fly/Railway

### Common mistakes

- ❌ Docker image me \\\`node_modules\\\` saari copy karna — bada image. \\\`standalone\\\` output use karo
- ❌ Static export chuna, phir API routes code mein — build error
- ❌ Env vars local me set, prod me set nahi — crash
- ❌ Vercel region far from DB — latency spike; region close rakho`,
    example: `// ========== 1. Vercel deploy (easiest) ==========
// Steps:
// 1. git push to GitHub
// 2. vercel.com → Add New Project → Import repo
// 3. Vercel auto-detects Next.js, no config needed
// 4. Set env vars in Project Settings → Environment Variables
// 5. Every push to main → production; PRs → preview URL
//
// CLI alternative:
// $ npm install -g vercel
// $ vercel          # first time: links project
// $ vercel --prod   # deploy to prod

// ========== 2. Node server (VPS with PM2) ==========
// # On the server:
// git clone repo && cd repo
// npm ci
// npm run build
// npm install -g pm2
// pm2 start npm --name "my-app" -- start
// pm2 save && pm2 startup
//
// # Nginx reverse proxy (/etc/nginx/sites-available/my-app):
// server {
//   listen 80;
//   server_name example.com;
//   location / {
//     proxy_pass http://127.0.0.1:3000;
//     proxy_http_version 1.1;
//     proxy_set_header Upgrade $http_upgrade;
//     proxy_set_header Connection "upgrade";
//     proxy_set_header Host $host;
//     proxy_cache_bypass $http_upgrade;
//   }
// }

// ========== 3. Dockerfile (standalone output) ==========
// next.config.js
module.exports = {
  output: 'standalone',
  images: {
    remotePatterns: [{ protocol: 'https', hostname: 'cdn.example.com' }],
  },
};

// Dockerfile
// # Stage 1: install deps
// FROM node:20-alpine AS deps
// RUN apk add --no-cache libc6-compat
// WORKDIR /app
// COPY package.json package-lock.json ./
// RUN npm ci
//
// # Stage 2: build
// FROM node:20-alpine AS builder
// WORKDIR /app
// COPY --from=deps /app/node_modules ./node_modules
// COPY . .
// ENV NEXT_TELEMETRY_DISABLED 1
// RUN npm run build
//
// # Stage 3: run (minimal image)
// FROM node:20-alpine AS runner
// WORKDIR /app
// ENV NODE_ENV production
// ENV NEXT_TELEMETRY_DISABLED 1
// RUN addgroup --system --gid 1001 nodejs && adduser --system --uid 1001 nextjs
// COPY --from=builder /app/public ./public
// COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
// COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static
// USER nextjs
// EXPOSE 3000
// ENV PORT 3000 HOSTNAME "0.0.0.0"
// CMD ["node", "server.js"]

// Build + run:
// $ docker build -t my-next-app .
// $ docker run -p 3000:3000 \\
//     -e DATABASE_URL="postgres://..." \\
//     -e NEXT_PUBLIC_SITE_URL="https://example.com" \\
//     my-next-app

// ========== 4. Static export ==========
// next.config.js
module.exports = {
  output: 'export',
  images: { unoptimized: true },  // required for static
  trailingSlash: true,            // S3-friendly
};

// Build → outputs 'out/'
// $ npm run build
// $ aws s3 sync out/ s3://my-bucket --delete
// $ aws cloudfront create-invalidation --distribution-id ABC --paths "/*"
`,
  },
  {
    question: "What is dynamic import (next/dynamic) in Next.js and when would you use it?",
    difficulty: 'Medium',
    answer: `\`next/dynamic\` is Next.js's wrapper around \`React.lazy\` + \`Suspense\` that loads a component **asynchronously** — the component's code lives in a separate JS chunk that downloads only when needed.

**Benefits**:
- **Smaller initial bundle** — defer heavy code (charts, editors, maps) until the user actually needs it.
- **Faster TTI (Time to Interactive)** — less JS to parse up front.
- **Conditional loading** — only load a modal/sidebar when user triggers it.
- **Disable SSR for client-only libs** — some libs (Leaflet maps, Chart.js, Quill) depend on \`window\`/\`document\` and crash on the server.

**Signature**:
\`\`\`tsx
import dynamic from 'next/dynamic';

const Heavy = dynamic(() => import('./Heavy'), {
  loading: () => <p>Loading...</p>,
  ssr: false,   // skip server render entirely
});
\`\`\`

**Options**:
- \`loading\` — fallback shown while the chunk downloads.
- \`ssr: false\` — don't render on server (component code never ships to server HTML).

**When to use**:
1. **Client-only libraries** (Leaflet, D3, Monaco editor) → \`ssr: false\`.
2. **Rarely-used UI** (admin panel, settings modal) — split out to shrink the main bundle.
3. **A/B tested variant** — only one variant is loaded per user.
4. **Big dependencies** (PDF generator, markdown editor).

**When NOT**:
- Everything (over-splitting creates many small requests → slower overall).
- Above-the-fold hero/critical UI (SEO + LCP matter).

**App Router**: works the same; prefer plain \`<Suspense>\` + \`import()\` when inside a Server Component context.`,
    hinglish: `### Idea

Normal import: \\\`import Chart from './Chart'\\\` → Chart ki code **initial bundle** me chali jaati hai.

\\\`next/dynamic\\\` use karo: Chart ki code **alag chunk** me ja ke jab chahiye tabhi download hogi.

### Kyun zaroori?

Agar tumhari app me ek heavy chart library (200KB) hai jo sirf ek page pe use hoti hai, baaki pages pe bhi 200KB bhejna waste hai. Dynamic import se woh code sirf us page pe download hogi.

### Syntax

\\\`\\\`\\\`jsx
import dynamic from 'next/dynamic';

const Chart = dynamic(() => import('./Chart'), {
  loading: () => <p>Chart load ho raha hai...</p>,
  ssr: false,  // server pe render NAHI karo (window/document use karta hai)
});

export default function Dashboard() {
  return (
    <div>
      <h1>Dashboard</h1>
      <Chart data={...} />   {/* Chart code jab zaroori ho tabhi download */}
    </div>
  );
}
\\\`\\\`\\\`

### \\\`ssr: false\\\` ka use

Kuch libraries sirf browser me chalti hain (\\\`window\\\`, \\\`document\\\`, \\\`localStorage\\\` use karti hain):
- **Leaflet / Mapbox** — map libraries
- **Chart.js, D3, ApexCharts**
- **Monaco editor, CodeMirror, Quill** — rich text editors
- **FullCalendar**

Agar inhe server pe render karne ki koshish karo to **"window is not defined"** error. \\\`ssr: false\\\` lagao → server HTML me kuch nahi, sirf browser me render.

### Kab use karu?

| Scenario                                  | Dynamic import?            |
|-------------------------------------------|----------------------------|
| Hero/landing component                    | ❌ Static import (SEO)     |
| Settings modal (user rarely opens)        | ✅ Dynamic                 |
| Chart on dashboard (loaded on nav)        | ✅ Dynamic                 |
| Admin panel (only admins see)             | ✅ Dynamic                 |
| Rich text editor on edit page             | ✅ Dynamic + \\\`ssr: false\\\` |
| Shared Button/Input component             | ❌ Over-splitting          |

### Alternative — Server Component + Client island

App Router me: pure heavy logic **Server Component** me rakho (kuch JS client ko jaata hi nahi) + sirf interactive piece Client me. Dynamic import ki zaroorat hi kam ho jaati hai.

### Mistake

- ❌ Har component dynamic karna — chota network requests zyada honge → slower
- ❌ Above-the-fold hero dynamic karna — LCP (Largest Contentful Paint) ruin hoga
- ❌ \\\`ssr: false\\\` bina reason ke lagana — HTML blank, SEO/initial paint issue`,
    example: `// ========== Basic dynamic import ==========
import dynamic from 'next/dynamic';

const HeavyChart = dynamic(() => import('./HeavyChart'), {
  loading: () => <div className="skeleton h-96" />,
});

export default function Dashboard({ data }) {
  return (
    <div>
      <h1>Analytics</h1>
      <HeavyChart data={data} />   {/* chunk downloaded on first render */}
    </div>
  );
}

// ========== Browser-only library — ssr: false ==========
// components/MapView.tsx (uses Leaflet which needs window)
'use client';
import { MapContainer, TileLayer } from 'react-leaflet';
export default function MapView() {
  return (
    <MapContainer center={[28.6, 77.2]} zoom={12} style={{ height: 400 }}>
      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
    </MapContainer>
  );
}

// app/location/page.tsx
import dynamic from 'next/dynamic';

const Map = dynamic(() => import('@/components/MapView'), {
  ssr: false,                       // Leaflet crashes on server
  loading: () => <div>Loading map...</div>,
});

export default function LocationPage() {
  return (
    <div>
      <h1>Find us</h1>
      <Map />
    </div>
  );
}

// ========== Conditional loading — modal ==========
'use client';
import { useState } from 'react';
import dynamic from 'next/dynamic';

const SettingsModal = dynamic(() => import('./SettingsModal'), {
  loading: () => <p>Loading settings...</p>,
});

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button onClick={() => setOpen(true)}>Settings</button>
      {open && <SettingsModal onClose={() => setOpen(false)} />}
      {/* SettingsModal code downloaded only when user clicks */}
    </>
  );
}

// ========== Named export (not default) ==========
const Editor = dynamic(
  () => import('./RichEditor').then(m => m.RichEditor),  // pick named export
  { ssr: false, loading: () => <p>Loading editor...</p> }
);

// ========== App Router alternative — plain Suspense ==========
import { Suspense, lazy } from 'react';

const Chart = lazy(() => import('./Chart'));  // regular React.lazy

export default function Page() {
  return (
    <Suspense fallback={<div>Loading chart...</div>}>
      <Chart />
    </Suspense>
  );
}

// ========== Bundle analyzer (confirm split happened) ==========
// Install: npm i -D @next/bundle-analyzer
// next.config.js:
const withBundleAnalyzer = require('@next/bundle-analyzer')({
  enabled: process.env.ANALYZE === 'true',
});
module.exports = withBundleAnalyzer({});
// Run: ANALYZE=true npm run build  → opens visual report of bundle chunks
`,
  },
  {
    question: "What are next/font and next/script, and why use them instead of plain <link>/<script>?",
    difficulty: 'Medium',
    answer: `**\`next/font\`** — optimized font loading, built-in.

**Problems with normal \`<link href="fonts.googleapis.com/...">\`**:
- Extra request to Google.
- CLS (layout shift) when font loads and metrics differ.
- Privacy (user IP sent to Google).
- No automatic preloading.

**\`next/font\` benefits**:
- **Self-hosts** Google fonts at build time → zero runtime requests to Google.
- **Automatic font-display: swap** + **fallback metrics adjustment** → near-zero CLS.
- **Preload** critical fonts automatically.
- Works with local fonts too (\`next/font/local\`).

Usage (App Router):
\`\`\`tsx
import { Inter } from 'next/font/google';
const inter = Inter({ subsets: ['latin'], display: 'swap' });

export default function Layout({ children }) {
  return <html className={inter.className}><body>{children}</body></html>;
}
\`\`\`

**\`next/script\`** — controls third-party script loading strategy.

**Problems with plain \`<script>\`**:
- Blocks parsing/rendering (slower FCP).
- Hard to coordinate with React hydration.

**\`next/script\` strategies** (\`strategy\` prop):
- **\`beforeInteractive\`** — load before page is interactive; blocks FCP. Use for critical analytics only.
- **\`afterInteractive\`** (default) — load after hydration. Good default for analytics.
- **\`lazyOnload\`** — load during browser idle time. For non-critical (chat widgets, social icons).
- **\`worker\`** (experimental) — run in web worker via Partytown.

Also: \`onLoad\`, \`onError\`, \`onReady\` callbacks to coordinate with your code.`,
    hinglish: `### \\\`next/font\\\` — fonts ka savior

**Normal approach ki problems**:
\\\`\\\`\\\`html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter" />
\\\`\\\`\\\`
- Google ko extra request
- Font load hone tak layout shift (CLS)
- Google ke servers pe user ka IP bhejta hai (privacy)

**\\\`next/font\\\` ka magic**:
- Build time pe font download karke **self-host** kar leta hai
- \\\`font-display: swap\\\` auto + fallback font ki metrics adjust karke CLS ko zero karta hai
- Preload hints auto add

**Usage (App Router)**:
\\\`\\\`\\\`jsx
import { Inter, Roboto_Mono } from 'next/font/google';

const inter = Inter({ subsets: ['latin'], display: 'swap' });
const mono = Roboto_Mono({ subsets: ['latin'] });

// app/layout.tsx
export default function RootLayout({ children }) {
  return (
    <html lang="en" className={\\\`\\\${inter.className} \\\${mono.variable}\\\`}>
      <body>{children}</body>
    </html>
  );
}
\\\`\\\`\\\`

**Local font**:
\\\`\\\`\\\`jsx
import localFont from 'next/font/local';
const myFont = localFont({
  src: './fonts/custom.woff2',
  display: 'swap',
});
\\\`\\\`\\\`

### \\\`next/script\\\` — 3rd party scripts ka control

**Normal \\\`<script>\\\`**: parsing block karta hai, slow FCP.

**\\\`next/script\\\`**: \\\`strategy\\\` prop se decide karo kab load ho:

| Strategy             | Kab chalega                                | Use case                      |
|----------------------|--------------------------------------------|-------------------------------|
| \\\`beforeInteractive\\\` | Page interactive hone se pehle (blocks)   | Critical (polyfills, GTM)     |
| \\\`afterInteractive\\\`  | Hydration ke baad (default)                | Analytics (GA, PostHog)       |
| \\\`lazyOnload\\\`        | Browser idle ho tab                        | Chat widget, social buttons   |
| \\\`worker\\\`            | Web worker me (experimental)               | Heavy 3rd party scripts       |

**Example**:
\\\`\\\`\\\`jsx
import Script from 'next/script';

<Script
  src="https://www.googletagmanager.com/gtag/js?id=G-XXX"
  strategy="afterInteractive"
  onLoad={() => console.log('GA loaded')}
/>

<Script
  src="https://chatwidget.example.com/widget.js"
  strategy="lazyOnload"
/>
\\\`\\\`\\\`

### Mistakes

- ❌ Google Fonts \\\`<link>\\\` use karna Next.js me — CLS + privacy issues
- ❌ Har 3rd party script \\\`beforeInteractive\\\` — slow FCP
- ❌ \\\`<script>\\\` ko JSX me direct likhna — React hydration issue
- ❌ Font ko \\\`inline\\\` import karke har component me — rebuild har baar; layout me ek baar karo`,
    example: `// ========== next/font — Google font ==========
// app/layout.tsx
import { Inter, Roboto_Mono } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',          // show fallback while loading
  variable: '--font-inter', // CSS var for Tailwind use
});

const mono = Roboto_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
});

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={\\\`\\\${inter.variable} \\\${mono.variable}\\\`}>
      <body className={inter.className}>{children}</body>
    </html>
  );
}

// tailwind.config.js — use the CSS variable
module.exports = {
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'monospace'],
      },
    },
  },
};

// ========== next/font — local font ==========
import localFont from 'next/font/local';

const myFont = localFont({
  src: [
    { path: './fonts/MyFont-Regular.woff2', weight: '400', style: 'normal' },
    { path: './fonts/MyFont-Bold.woff2',    weight: '700', style: 'normal' },
    { path: './fonts/MyFont-Italic.woff2',  weight: '400', style: 'italic' },
  ],
  display: 'swap',
  variable: '--font-my',
});

// ========== next/script — Google Analytics ==========
// app/layout.tsx
import Script from 'next/script';

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        {children}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXX"
          strategy="afterInteractive"
        />
        <Script id="ga-init" strategy="afterInteractive">
          {\\\`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-XXXXXX');
          \\\`}
        </Script>
      </body>
    </html>
  );
}

// ========== Lazy-loaded chat widget ==========
<Script
  src="https://widget.intercom.io/widget/APP_ID"
  strategy="lazyOnload"
  onLoad={() => {
    window.Intercom('boot', { app_id: 'APP_ID' });
  }}
/>

// ========== beforeInteractive — only for truly critical scripts ==========
// MUST be in app/layout.tsx (App Router)
import Script from 'next/script';

export default function RootLayout({ children }) {
  return (
    <html>
      <head>
        <Script
          src="https://polyfill.io/v3/polyfill.min.js?features=IntersectionObserver"
          strategy="beforeInteractive"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}

// ========== Script with onReady ==========
'use client';
import Script from 'next/script';
import { useState } from 'react';

export function MapsWrapper() {
  const [ready, setReady] = useState(false);
  return (
    <>
      <Script
        src="https://maps.googleapis.com/maps/api/js?key=XXX"
        strategy="afterInteractive"
        onReady={() => setReady(true)}
      />
      {ready && <div id="map" style={{ height: 400 }} />}
    </>
  );
}
`,
  },
  {
    question: "How can you investigate why a Next.js page is large or slow, and reduce bundle size?",
    difficulty: 'Medium',
    answer: `**Measure first** — don't guess.

**Bundle analysis**:
- \`@next/bundle-analyzer\` → visual treemap of what's in each chunk.
  \`\`\`bash
  npm i -D @next/bundle-analyzer
  ANALYZE=true npm run build
  \`\`\`
- Check \`next build\` output — lists route size + First Load JS per page.

**Common offenders**:
1. **Heavy libraries bundled on all pages** — moment.js, lodash, highlight.js, chart libs.
2. **Importing a whole lib for one function** — \`import _ from 'lodash'\` ships 70KB; prefer \`import debounce from 'lodash/debounce'\`.
3. **Server-only deps leaking to client** — a DB driver imported into a Client Component ships to the browser.
4. **Barrel imports** (\`import { x } from 'big-lib'\`) can defeat tree-shaking if lib isn't ESM.
5. **Large static JSON** bundled instead of fetched.

**Fixes**:
- **Dynamic import** (\`next/dynamic\`) for rarely-used heavy components.
- **Tree-shaking friendly imports** — named sub-paths (\`lodash/debounce\`, \`date-fns/format\`).
- **Replace heavy libs**: \`moment\` → \`date-fns\`/native \`Intl.DateTimeFormat\`.
- **Server Components** — put heavy logic/libs there; client gets zero JS for that code.
- **Code splitting by route** — Next does this automatically; make sure \`_app.tsx\` doesn't import everything.
- **next/image** instead of \`<img>\` to shrink image bytes.
- **next/font** instead of Google \`<link>\`.

**Runtime slowness** — different problem:
- Chrome DevTools: Performance tab (long tasks, main-thread work).
- Network tab: slow API calls → cache / stream / parallelize.
- React DevTools Profiler → wasted renders.
- \`console.time\` in server fetches; log timing in middleware/handlers.

**Perf budgets**: set a target (e.g., First Load JS < 150KB) and track it in CI.`,
    hinglish: `### Pehle measure karo, guess mat karo

**1. Bundle analyzer** install karo:
\\\`\\\`\\\`bash
npm i -D @next/bundle-analyzer
\\\`\\\`\\\`

\\\`next.config.js\\\`:
\\\`\\\`\\\`js
const withBundleAnalyzer = require('@next/bundle-analyzer')({
  enabled: process.env.ANALYZE === 'true',
});
module.exports = withBundleAnalyzer({ /* ...rest */ });
\\\`\\\`\\\`

Run: \\\`ANALYZE=true npm run build\\\` → browser me visual treemap khul jata hai. Dekh lo kaunsi library kitni jagah le rahi hai.

**2. Build output dekho**:
\\\`\\\`\\\`
Route (app)                     Size     First Load JS
/                               1.2 kB   85 kB
/dashboard                      45 kB    180 kB   ← suspicious!
\\\`\\\`\\\`

### Top 5 common offenders

1. **Moment.js** (~70KB) — replace with \\\`date-fns\\\` ya native \\\`Intl\\\`
2. **Lodash full** (\\\`import _ from 'lodash'\\\`) — use path imports: \\\`import debounce from 'lodash/debounce'\\\`
3. **Chart/Map libraries** on every page — dynamic import karo
4. **Server-only code Client Component me import** — DB driver, secret config leak
5. **Big JSON files** code me import — fetch karo instead

### Fixes checklist

- [ ] \\\`next/dynamic\\\` for heavy rare components (editors, charts, maps)
- [ ] Named path imports (\\\`lodash/debounce\\\`, \\\`date-fns/format\\\`)
- [ ] Replace \\\`moment\\\` → \\\`date-fns\\\`; \\\`uuid\\\` → \\\`crypto.randomUUID()\\\`
- [ ] Heavy logic Server Component me (App Router) — zero client JS
- [ ] \\\`next/image\\\` — image bytes kam
- [ ] \\\`next/font\\\` — no external font request
- [ ] Remove unused npm packages (depcheck)
- [ ] \\\`dynamic(..., { ssr: false })\\\` for browser-only libs

### Slow page vs big bundle — alag problem

Big bundle = download time. Slow page = DevTools Performance tab:
- **Long Tasks** (>50ms) — main thread blocked
- **Network tab** — slow API calls (cache karo, parallel fetch)
- **React DevTools Profiler** — wasted re-renders

### Server slowness bhi check karo

Server Component me \\\`console.time\\\` daal ke slow fetch pakdo:
\\\`\\\`\\\`jsx
console.time('fetch-products');
const products = await fetch(url).then(r => r.json());
console.timeEnd('fetch-products');
\\\`\\\`\\\`

### Perf budget set karo

CI me check lagao: "First Load JS > 200KB ho to fail". \\\`size-limit\\\` ya \\\`bundlewatch\\\` packages use karo.`,
    example: `// ========== Install + configure bundle analyzer ==========
// npm i -D @next/bundle-analyzer

// next.config.js
const withBundleAnalyzer = require('@next/bundle-analyzer')({
  enabled: process.env.ANALYZE === 'true',
});

module.exports = withBundleAnalyzer({
  // ...your other config
});

// Run analysis:
// $ ANALYZE=true npm run build
// Opens treemap in browser showing every module's size

// ========== Named path imports — tree-shake friendly ==========
// ❌ WRONG — imports entire lodash (70KB)
import _ from 'lodash';
const result = _.debounce(fn, 300);

// ✓ Named import (some bundlers tree-shake this correctly)
import { debounce } from 'lodash';

// ✓ BEST — path import (always just the one function)
import debounce from 'lodash/debounce';
import format from 'date-fns/format';

// ========== Replace moment with date-fns or native Intl ==========
// ❌ WRONG (moment is ~70KB, no tree-shake)
import moment from 'moment';
moment().format('MMM Do, YYYY');

// ✓ date-fns (modular, tree-shakes)
import { format } from 'date-fns';
format(new Date(), 'MMM do, yyyy');

// ✓ Native (zero KB)
new Intl.DateTimeFormat('en-US', { month: 'short', day: '2-digit', year: 'numeric' })
  .format(new Date());

// ========== Dynamic import heavy chart ==========
import dynamic from 'next/dynamic';

const BarChart = dynamic(() => import('recharts').then(m => m.BarChart), {
  loading: () => <div className="skeleton h-64" />,
  ssr: false,   // Recharts uses window
});

// ========== Move heavy logic to Server Components (App Router) ==========
// ❌ WRONG — 'use client' + heavy markdown parser on client
'use client';
import { remark } from 'remark';         // ~100KB
import remarkHtml from 'remark-html';
export function MarkdownRenderer({ src }) {
  const [html, setHtml] = useState('');
  useEffect(() => {
    remark().use(remarkHtml).process(src).then(f => setHtml(String(f)));
  }, [src]);
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

// ✓ CORRECT — Server Component, remark runs on server, zero client JS
// app/post/[slug]/page.tsx (Server Component — no 'use client')
import { remark } from 'remark';
import remarkHtml from 'remark-html';

export default async function Post({ params }) {
  const src = await getMarkdown(params.slug);
  const html = String(await remark().use(remarkHtml).process(src));
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

// ========== Server-only code — prevent client leak ==========
// lib/db.ts (server-only)
import 'server-only';   // ← errors at build if accidentally imported in a client component
import { Pool } from 'pg';
export const pool = new Pool({ connectionString: process.env.DATABASE_URL });

// ========== Check build output ==========
// $ npm run build
//
// Route (app)                        Size     First Load JS
// ┌ ○ /                              1.2 kB   85 kB    ✓ good
// ├ ○ /about                         0.5 kB   84 kB    ✓
// ├ λ /dashboard                     45 kB    180 kB   ✗ investigate!
// └ ○ /blog                          8 kB     95 kB    acceptable
//
// First Load JS shared by all        82 kB
//
// Target: pages < 150-200 kB First Load JS.

// ========== Set a perf budget in CI ==========
// package.json
{
  "size-limit": [
    { "path": ".next/static/chunks/main-*.js", "limit": "100 KB" },
    { "path": ".next/static/chunks/pages/_app-*.js", "limit": "150 KB" }
  ],
  "scripts": {
    "size": "size-limit"
  }
}
// npm i -D @size-limit/webpack size-limit
// Run in CI: npm run size (fails if over budget)
`,
  },
  {
    question: "In the App Router, how does fetch caching work by default on the server?",
    difficulty: 'Hard',
    answer: `In the App Router, Next.js **extends \`fetch\`** on the server with its own caching layer. The behavior depends on the Next.js version — understand the rules per version:

**Next.js 13–14 (opt-out)**: \`fetch()\` in Server Components was **cached by default** — same URL + method deduped across renders and persisted across requests ("Full Route Cache"). Opt out with \`{ cache: 'no-store' }\` or \`revalidate: 0\`.

**Next.js 15 (opt-in)**: default changed to **no-cache** for \`fetch()\` and route handlers; GET \`page.tsx\` is still statically prerendered where possible, but \`fetch\` is no longer auto-cached. Opt in with \`{ cache: 'force-cache' }\` or \`next: { revalidate: N }\`.

**Fetch options that control behavior**:
- \`cache: 'force-cache'\` — cache response, serve from cache forever (until revalidated).
- \`cache: 'no-store'\` — never cache; always hit origin.
- \`next: { revalidate: 60 }\` — ISR-like: serve from cache; after 60s mark stale, next request triggers background rebuild.
- \`next: { tags: ['posts'] }\` — attach tags; then call \`revalidateTag('posts')\` to invalidate on-demand.

**Dynamic APIs force dynamic rendering** — calling \`cookies()\`, \`headers()\`, or reading \`searchParams\` makes the page dynamic (SSR), bypassing the static cache.

**Route-level knobs** (export from \`page.tsx\` / \`layout.tsx\`):
- \`export const dynamic = 'force-dynamic'\` — treat as SSR.
- \`export const revalidate = 60\` — ISR with 60s window.
- \`export const fetchCache = 'force-no-store'\` — override all fetches in this route.

**Why it matters**: wrong cache config = stale data in prod, or hammering your API on every request. Build output shows ○ (static) vs λ (dynamic) per route — always check.`,
    hinglish: `### Version zaroori hai

**Next.js 13–14 me**: \\\`fetch()\\\` Server Component me **by default cached**. Same URL dusri baar call karoge, network hit nahi hoga.

**Next.js 15+ me**: default **no-cache**. Explicit cache karna padta hai.

### 4 options jo fetch pe control dete hain

\\\`\\\`\\\`jsx
// 1. Static cache — hamesha cached (changes only on rebuild)
await fetch(url, { cache: 'force-cache' });

// 2. Always fresh — SSR behavior
await fetch(url, { cache: 'no-store' });

// 3. ISR — cache 60s, then stale, background rebuild
await fetch(url, { next: { revalidate: 60 } });

// 4. Tag-based invalidation (manual revalidate)
await fetch(url, { next: { tags: ['posts'] } });
// Later, from a server action: revalidateTag('posts');
\\\`\\\`\\\`

### Automatic dynamic triggers

Agar tum ye use karte ho, page auto-dynamic (SSR) ban jaata hai — cache bypass:
- \\\`cookies()\\\` — cookie read
- \\\`headers()\\\` — request headers
- \\\`searchParams\\\` — query string in Server Component
- \\\`draftMode()\\\`

### Route-level control

Pure \\\`page.tsx\\\` ke liye:

\\\`\\\`\\\`jsx
export const dynamic = 'force-dynamic';  // always SSR
export const revalidate = 60;             // ISR 60s
export const fetchCache = 'force-no-store'; // ignore all fetch cache options
\\\`\\\`\\\`

### Build output check karo

\\\`\\\`\\\`
Route (app)              Size     First Load JS
○ /about                 0.5 kB   84 kB     ← static (prerendered)
λ /dashboard             5 kB     90 kB     ← dynamic (SSR each req)
● /blog                  3 kB     88 kB     ← ISR
\\\`\\\`\\\`

### Mistakes

- ❌ Sensitive user data \\\`cache: 'force-cache'\\\` se store karna — dusre user ko leak ho sakta hai
- ❌ \\\`cookies()\\\` likh ke bhool jana — pura page dynamic hogya, static benefit chala gaya
- ❌ \\\`revalidate: 60\\\` lagana user-specific data pe — cache mix ho sakta hai agar tag/key same hai`,
    example: `// ========== Next 15 defaults ==========
// app/products/page.tsx
export default async function Products() {
  // DEFAULT in Next 15: no cache — fetches on every request
  const products = await fetch('https://api.example.com/products').then(r => r.json());
  return <ul>{products.map(p => <li key={p.id}>{p.name}</li>)}</ul>;
}

// ========== Opt INTO static cache ==========
export default async function Products() {
  const products = await fetch('https://api.example.com/products', {
    cache: 'force-cache',   // cached forever (until deploy / revalidate)
  }).then(r => r.json());
  return <ul>{products.map(p => <li key={p.id}>{p.name}</li>)}</ul>;
}

// ========== ISR — refresh in background every 60s ==========
export default async function News() {
  const articles = await fetch('https://api.example.com/news', {
    next: { revalidate: 60 },
  }).then(r => r.json());
  return <ul>{articles.map(a => <li key={a.id}>{a.title}</li>)}</ul>;
}

// ========== Tag-based cache + on-demand invalidation ==========
// app/posts/page.tsx
export default async function Posts() {
  const posts = await fetch('https://api.example.com/posts', {
    next: { tags: ['posts'] },      // tag this fetch
  }).then(r => r.json());
  return <ul>{posts.map(p => <li key={p.id}>{p.title}</li>)}</ul>;
}

// app/api/create-post/route.ts — server action invalidates the tag
import { revalidateTag } from 'next/cache';
import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  const post = await req.json();
  await db.post.create({ data: post });
  revalidateTag('posts');  // next request to /posts refetches
  return NextResponse.json({ ok: true });
}

// ========== Dynamic API forces SSR ==========
// app/profile/page.tsx
import { cookies } from 'next/headers';

export default async function Profile() {
  const token = cookies().get('token')?.value;  // ← reading cookies = dynamic
  const user = await fetch('https://api.example.com/me', {
    headers: { Authorization: \\\`Bearer \\\${token}\\\` },
  }).then(r => r.json());
  // This page can no longer be statically prerendered.
  return <h1>Hi {user.name}</h1>;
}

// ========== Route-level override ==========
// app/live/page.tsx
export const dynamic = 'force-dynamic';   // treat whole route as SSR
export const revalidate = 0;              // never cache

export default async function Live() {
  const stats = await fetch('https://api.example.com/live-stats').then(r => r.json());
  return <div>Users online: {stats.online}</div>;
}

// ========== Opposite — force static even if fetches look dynamic ==========
// app/landing/page.tsx
export const dynamic = 'force-static';
export const fetchCache = 'force-cache';   // ignore per-fetch options

export default async function Landing() {
  const features = await fetch('https://api.example.com/features').then(r => r.json());
  return <section>{features.map(f => <p key={f.id}>{f.name}</p>)}</section>;
}
`,
  },
  {
    question: "How do you force a server request to always fetch fresh data in the App Router?",
    difficulty: 'Medium',
    answer: `Three ways, each at a different granularity:

**1. Per-fetch**: \`cache: 'no-store'\` or \`next: { revalidate: 0 }\`.
\`\`\`tsx
const data = await fetch(url, { cache: 'no-store' }).then(r => r.json());
\`\`\`

**2. Route-level**: export in \`page.tsx\` / \`layout.tsx\`.
\`\`\`tsx
export const dynamic = 'force-dynamic';
// or
export const revalidate = 0;
// or
export const fetchCache = 'force-no-store';  // ignore per-fetch cache options
\`\`\`

**3. Implicit dynamic trigger**: reading \`cookies()\`, \`headers()\`, or using \`searchParams\` in a Server Component automatically opts the route into dynamic rendering (fetches fire each request, no static HTML cache).
\`\`\`tsx
import { cookies } from 'next/headers';
export default async function Page() {
  cookies();  // triggers dynamic
  const data = await fetch(url).then(r => r.json());
  return <div>{/* ... */}</div>;
}
\`\`\`

**Also**: inside a Server Component tree, if **any** fetch is \`no-store\`, that render is dynamic (but other \`force-cache\` fetches still cache).

**When to use which**:
- Per-fetch — fine-grained control (mix cached + fresh in same page).
- Route-level — whole page is time-sensitive (dashboards, live feed).
- Dynamic trigger — fits naturally when you need user cookies/request data anyway.

**Pitfall**: forcing dynamic on everything = SSR on every request = latency + server cost. Prefer per-fetch no-store only where needed.`,
    hinglish: `### 3 options

**Option 1 — Per fetch** (sabse fine):
\\\`\\\`\\\`js
await fetch(url, { cache: 'no-store' });
// ya
await fetch(url, { next: { revalidate: 0 } });
\\\`\\\`\\\`

**Option 2 — Pure route**:
\\\`\\\`\\\`js
// page.tsx ya layout.tsx
export const dynamic = 'force-dynamic';
// ya
export const revalidate = 0;
\\\`\\\`\\\`

**Option 3 — Implicit**: Server Component me \\\`cookies()\\\`, \\\`headers()\\\`, ya \\\`searchParams\\\` use karoge to pura route automatic dynamic ban jaata hai.

### Kaunsa kab?

| Scenario                              | Approach                         |
|---------------------------------------|----------------------------------|
| Ek page me 2 fetch — 1 cached, 1 fresh | Per-fetch option                 |
| Pura page time-sensitive (live chart) | Route-level \\\`dynamic\\\`           |
| User-specific page (login ke andar)   | \\\`cookies()\\\` call karo — implicit |

### Mistake

- ❌ **Har jagah \\\`no-store\\\`** — SSR cost badhega, cache ka faida khatam
- ❌ \\\`force-dynamic\\\` sirf precaution ke liye — build me ○ static page miss ho jaayega
- ❌ \\\`revalidate: 0\\\` vs \\\`cache: 'no-store'\\\` me confuse hona — dono similar hain lekin \\\`no-store\\\` explicit "no cache" hai

### Verify kaise karu?

\\\`next build\\\` ka output dekho:
\\\`\\\`\\\`
○ /about       ← static (prerendered)  ✓ cache working
λ /dashboard   ← dynamic (SSR)         ✓ forced dynamic
● /blog        ← ISR (revalidate)      ✓ revalidate working
\\\`\\\`\\\``,
    example: `// ========== 1. Per-fetch ==========
// app/dashboard/page.tsx
export default async function Dashboard() {
  // Live stats — always fresh
  const stats = await fetch('https://api.example.com/live-stats', {
    cache: 'no-store',
  }).then(r => r.json());

  // Product list — ok to cache for 5 minutes
  const products = await fetch('https://api.example.com/products', {
    next: { revalidate: 300 },
  }).then(r => r.json());

  return (
    <>
      <LiveStatsCard stats={stats} />
      <ProductGrid products={products} />
    </>
  );
}

// ========== 2. Route-level ==========
// app/live/page.tsx
export const dynamic = 'force-dynamic';   // no static optimization anywhere
// All fetches in this route (and its tree) become dynamic unless they explicitly cache.

export default async function Live() {
  const data = await fetch('https://api.example.com/live').then(r => r.json());
  return <div>Users: {data.count}</div>;
}

// ========== Alternative route-level knobs ==========
export const revalidate = 0;              // same effect — no cache
export const fetchCache = 'force-no-store'; // override per-fetch cache options

// ========== 3. Implicit dynamic (via cookies/headers) ==========
import { cookies, headers } from 'next/headers';

export default async function Me() {
  const token = cookies().get('token')?.value;   // ← implicit dynamic
  const userAgent = headers().get('user-agent');

  const me = await fetch('https://api.example.com/me', {
    headers: { Authorization: \\\`Bearer \\\${token}\\\` },
  }).then(r => r.json());

  return <h1>Hi {me.name} ({userAgent})</h1>;
}

// ========== Mixing cache + no-store on same page ==========
export default async function Page() {
  // Expensive marketing block — cache aggressively (static)
  const marketing = await fetch('https://cms.example.com/landing', {
    cache: 'force-cache',
  }).then(r => r.json());

  // Live pricing — fresh each render
  const price = await fetch('https://api.example.com/price', {
    cache: 'no-store',
  }).then(r => r.json());

  // The route becomes dynamic because of the no-store call,
  // but 'marketing' is still memoized within this request (not re-fetched).
  return (
    <>
      <Hero data={marketing} />
      <PriceTicker price={price} />
    </>
  );
}

// ========== Server Action / Route Handler — always fresh by design ==========
// app/api/me/route.ts
export const dynamic = 'force-dynamic';   // for safety
import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';

export async function GET() {
  const token = cookies().get('token')?.value;
  const user = await fetch('https://api.example.com/me', {
    headers: { Authorization: \\\`Bearer \\\${token}\\\` },
    cache: 'no-store',
  }).then(r => r.json());
  return NextResponse.json(user);
}
`,
  },
  {
    question: "What does revalidate mean, and how does it differ from client-side refetching?",
    difficulty: 'Hard',
    answer: `**\`revalidate\`** = how long server-side cached data is considered fresh before Next.js refetches/rebuilds it. It's a **server** cache control — the pre-rendered HTML + fetch cache for that route/fetch.

**Where you set it**:
- \`fetch(url, { next: { revalidate: 60 } })\` — per-fetch.
- \`export const revalidate = 60\` from \`page.tsx\` — route-level.

**Behavior (ISR)**:
1. First request after build → serves cached HTML (or builds it once).
2. Within the window (60s) → serves cached.
3. After window → serves stale **immediately** while triggering background rebuild.
4. Subsequent requests get the new version.

**Client-side refetching** (\`useSWR\`, \`useQuery\`, \`useEffect(fetch)\`):
- Runs in the **browser**, in **Client Components**, after hydration.
- Doesn't change the server's cached HTML — only updates component state in that browser.
- Good for: live widgets, polling, real-time updates, user-specific data post-load.

**Key differences**:
| Dimension           | server \`revalidate\`         | Client refetch                |
|---------------------|-------------------------------|-------------------------------|
| Where runs          | Server                        | Browser                       |
| Affects HTML cache  | Yes                           | No                            |
| Benefits all users  | Yes (next visitor sees fresh) | No (just this user's view)    |
| SEO                 | Yes (crawler sees fresh HTML) | No (crawler sees stale HTML)  |
| Cost per update     | One server render (shared)    | Per-user network call         |
| Freshness window    | ≥ revalidate seconds          | Can be instant / live         |

**Combine**: SSR the initial HTML (good SEO + fast first paint), then client-refetch for real-time ticks.

**On-demand**: call \`revalidatePath('/blog')\` or \`revalidateTag('posts')\` from a server action/route handler to invalidate instantly, bypassing the time window.`,
    hinglish: `### Ek line me

\\\`revalidate\\\` = **server-side cache** ko kitne seconds me stale samajho. Client-side refetch = **browser me** data update, server HTML wahi rehti hai.

### \\\`revalidate\\\` kaise chalta hai

\\\`\\\`\\\`jsx
await fetch(url, { next: { revalidate: 60 } });
\\\`\\\`\\\`

Timeline:
- **t=0**: User aata hai → HTML build hota hai, cache ho jaata hai
- **t=0 to 60s**: har user ko cached HTML milta hai (bahut fast)
- **t=61s**: First user aata hai → **purani cached HTML milti hai immediately** (stale-while-revalidate), background me rebuild start
- **t=62s onwards**: rebuild complete, next user ko naya HTML milta hai

Isse CDN jaisa performance milta hai, but data stale minimum.

### Client-side refetch

\\\`\\\`\\\`jsx
'use client';
import useSWR from 'swr';
const { data } = useSWR('/api/price', fetcher, { refreshInterval: 5000 });
\\\`\\\`\\\`

- Browser me chalta hai, hydration ke baad
- Server HTML affect NAHI karta
- Har user apne browser me data poll karta hai
- Great for live data (chat, stock price)

### Comparison table

| Cheez                       | Server \\\`revalidate\\\` | Client refetch       |
|-----------------------------|------------------------|----------------------|
| Chalta kahan                | Server                 | Browser              |
| HTML cache update           | Haan                   | Nahi                 |
| Sab users ko fayda          | Haan (ek rebuild)      | Nahi (per-user)      |
| SEO ke liye fresh           | Haan                   | Nahi (crawler stale) |
| Cost                        | 1 server render        | Har user alag        |

### Combine karo

Best pattern: server SSR + ISR se initial fast + SEO. Fir client me interval-based refetch sirf jab live update chahiye.

### On-demand invalidation

Agar 60s intezaar nahi karna, instant invalidate chahiye:
\\\`\\\`\\\`js
import { revalidatePath, revalidateTag } from 'next/cache';
revalidatePath('/blog');    // specific path invalidate
revalidateTag('posts');     // sab fetches with tag 'posts' invalidate
\\\`\\\`\\\`

### Mistake

- ❌ \\\`revalidate: 0\\\` = "no cache", confusingly not "revalidate every 0 seconds" (which would be impossible)
- ❌ Expectation ki client refetch se server HTML update hogi — nope, sirf is user ke browser me state update
- ❌ User-specific data pe \\\`revalidate\\\` lagana — doosre user ko leak ho sakta hai`,
    example: `// ========== Server-side revalidate (ISR) ==========
// app/blog/page.tsx
export const revalidate = 60;  // route-level: refresh every 60s

export default async function Blog() {
  const posts = await fetch('https://cms.example.com/posts').then(r => r.json());
  // t=0  → first visitor builds HTML; 60s cache window starts
  // t=30 → cached HTML served instantly to all visitors
  // t=65 → first visitor gets stale HTML, background rebuild kicks off
  // t=66+→ subsequent visitors get fresh HTML
  return <ul>{posts.map(p => <li key={p.id}>{p.title}</li>)}</ul>;
}

// ========== Per-fetch revalidate ==========
export default async function Dashboard() {
  // User count cached 10s
  const users = await fetch('https://api.example.com/user-count', {
    next: { revalidate: 10 },
  }).then(r => r.json());

  // Hero content cached 1 hour
  const hero = await fetch('https://cms.example.com/hero', {
    next: { revalidate: 3600 },
  }).then(r => r.json());

  return <>{/* ... */}</>;
}

// ========== Client-side refetch (SWR polling) ==========
// app/components/PriceTicker.tsx
'use client';
import useSWR from 'swr';

const fetcher = (url: string) => fetch(url).then(r => r.json());

export function PriceTicker({ initialPrice }: { initialPrice: number }) {
  const { data } = useSWR('/api/price', fetcher, {
    refreshInterval: 5000,   // poll every 5s (per user, in browser)
    fallbackData: { price: initialPrice },
  });
  return <span>\${data.price}</span>;
}

// ========== Hybrid: SSR initial + client refetch ==========
// app/stocks/page.tsx — Server Component
import { PriceTicker } from '@/app/components/PriceTicker';

export const revalidate = 300;  // 5 min — SEO + CDN cache

export default async function Stocks() {
  const initial = await fetch('https://api.example.com/aapl').then(r => r.json());
  return (
    <>
      <h1>AAPL Live Price</h1>
      {/* SSR-ed value for first paint + SEO */}
      <PriceTicker initialPrice={initial.price} />
      {/* Client polls every 5s thereafter */}
    </>
  );
}

// ========== On-demand revalidation ==========
// app/api/admin/publish/route.ts
import { revalidateTag, revalidatePath } from 'next/cache';
import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  const { postId } = await req.json();
  await db.post.update({ where: { id: postId }, data: { published: true } });

  // Invalidate immediately — next visitor sees new post, no waiting
  revalidatePath('/blog');          // the list page
  revalidatePath(\\\`/blog/\\\${postId}\\\`); // the post page
  // OR, if you tagged the fetches:
  revalidateTag('posts');

  return NextResponse.json({ ok: true });
}

// ========== Pattern — tag fetches + invalidate on mutation ==========
// app/blog/page.tsx
export default async function Blog() {
  const posts = await fetch('https://cms.example.com/posts', {
    next: { tags: ['posts'] },
  }).then(r => r.json());
  return <ul>{posts.map(p => <li key={p.id}>{p.title}</li>)}</ul>;
}

// Server action — after creating a post, bust the cache
'use server';
import { revalidateTag } from 'next/cache';
export async function createPost(formData: FormData) {
  await db.post.create({ data: { title: formData.get('title') as string } });
  revalidateTag('posts');  // every page using this tag re-fetches on next visit
}
`,
  },
  {
    question: "What is streaming in the App Router, and how do loading.tsx and Suspense relate to it?",
    difficulty: 'Hard',
    answer: `**Streaming** = server sends the HTML **progressively** as parts are ready, instead of waiting for everything. The browser starts rendering what's available while the server keeps pushing the rest.

**How Next.js App Router streams**:
- The server starts with the shell (layout + already-rendered pieces) and sends it immediately.
- Slow data-fetching components are wrapped in \`<Suspense>\` — the server sends the \`fallback\` inline first, then streams the real content with HTML + a tiny script that swaps it in when ready.
- No full page block; users see UI in seconds.

**\`loading.tsx\`** = Next.js's **automatic Suspense boundary** at the route segment level. The server renders the layout + \`loading.tsx\` first, streams them, then fills in \`page.tsx\` when ready.

**Manual \`<Suspense>\`** gives you **finer-grained** boundaries inside a page:
\`\`\`tsx
export default function Page() {
  return (
    <>
      <QuickStats />
      <Suspense fallback={<TableSkeleton />}>
        <SlowRevenueTable />
      </Suspense>
      <Suspense fallback={<ChartSkeleton />}>
        <SlowChart />
      </Suspense>
    </>
  );
}
\`\`\`
Each Suspense boundary streams independently — fastest one appears first.

**Requirements**:
- The slow component must be an **async Server Component** (await inside).
- Fallbacks should render instantly (no data, no async).

**Benefits**:
- Perceived performance — UI appears fast even if some data is slow.
- Better LCP, FCP metrics.
- Resilience — one slow API doesn't block the whole page.

**Gotchas**:
- Streaming doesn't work with static export.
- Some hosts (very old CDNs / proxies) buffer responses and defeat streaming.
- Dynamic APIs (\`cookies()\`, \`headers()\`) outside Suspense still block the shell.`,
    hinglish: `### Idea

Streaming = server HTML **thode-thode karke bhejta hai**, pura wait nahi karta. User ko page jaldi dikhta hai, slow parts baad me "fill in" hote hain.

### Analogy

Normal SSR = restaurant me pura order ek saath aata hai (jab tak har dish ready na ho, kuch nahi milta).

Streaming = **starter, main course, dessert alag-alag serve** — tum starter khate ho jab tak main cook ho raha hai.

### \\\`loading.tsx\\\` = automatic Suspense

App Router me \\\`loading.tsx\\\` ek file banana = Next.js automatically tumhari page ko \\\`<Suspense fallback={<Loading />}>\\\` me wrap kar deta hai.

Flow:
1. Server shell + \\\`loading.tsx\\\` turant bhejta hai
2. Page ka data fetch ho raha hai background me
3. Ready hote hi real content stream ho jaata hai aur loader replace ho jaata hai

### Manual Suspense (fine-grained)

Pure page ke liye nahi, sirf ek section ke liye loader chahiye:

\\\`\\\`\\\`jsx
import { Suspense } from 'react';

export default function Page() {
  return (
    <>
      <QuickStats />   {/* turant render */}

      <Suspense fallback={<TableSkeleton />}>
        <SlowRevenueTable />   {/* async, slow */}
      </Suspense>

      <Suspense fallback={<ChartSkeleton />}>
        <SlowChart />   {/* parallel, independent */}
      </Suspense>
    </>
  );
}
\\\`\\\`\\\`

Dono Suspense **parallel stream** karte hain — jo pehle ready, woh pehle dikhta hai.

### Requirement

- Slow component **\\\`async\\\` Server Component** hona chahiye (await use kare andar)
- Fallback **instant** render ho (no data, no async)

### Benefits

- Perceived performance badh jaati hai
- LCP / FCP improve
- Ek slow API pure page block nahi karti

### Mistakes / Gotchas

- ❌ Streaming \\\`output: 'export'\\\` (static) me kaam nahi karti
- ❌ Fallback me async code — mat likho, varna fallback bhi suspend ho jaayega
- ❌ \\\`cookies()\\\`/\\\`headers()\\\` Suspense ke bahar — pura shell block ho jaata hai
- ❌ Expectation ki Client Component me streaming work karegi — nope, async Server Component zaroori hai`,
    example: `// ========== Automatic Suspense via loading.tsx ==========
// File tree:
// app/
//   dashboard/
//     layout.tsx
//     loading.tsx       ← auto fallback for page.tsx
//     page.tsx

// app/dashboard/loading.tsx
export default function Loading() {
  return (
    <div className="skeleton">
      <div className="skeleton-row" />
      <div className="skeleton-row" />
    </div>
  );
}

// app/dashboard/page.tsx (async Server Component)
export default async function Dashboard() {
  const stats = await fetch('https://api.example.com/stats', { cache: 'no-store' })
    .then(r => r.json());
  // While this fetch is pending:
  //   1. Server streams layout + Loading() immediately
  //   2. When fetch resolves, server streams the rest and swaps Loading out
  return <div>Revenue: \${stats.revenue}</div>;
}

// ========== Fine-grained Suspense inside a page ==========
// app/dashboard/page.tsx
import { Suspense } from 'react';

async function RevenueTable() {
  const rows = await fetch('https://api.example.com/revenue', { cache: 'no-store' })
    .then(r => r.json());
  return (
    <table>
      <tbody>{rows.map(r => <tr key={r.id}><td>{r.amount}</td></tr>)}</tbody>
    </table>
  );
}

async function UsersChart() {
  const data = await fetch('https://api.example.com/users', { cache: 'no-store' })
    .then(r => r.json());
  return <LineChart data={data} />;
}

export default function Dashboard() {
  return (
    <>
      <h1>Dashboard</h1>

      {/* Renders immediately */}
      <QuickLinks />

      <div className="grid">
        <Suspense fallback={<TableSkeleton />}>
          <RevenueTable />   {/* streams in independently */}
        </Suspense>

        <Suspense fallback={<ChartSkeleton />}>
          <UsersChart />     {/* streams in independently */}
        </Suspense>
      </div>
    </>
  );
}
// User sees header + QuickLinks + skeletons immediately,
// then the faster of RevenueTable/UsersChart fills in, then the other.

// ========== Shared layout stays visible during navigation ==========
// app/layout.tsx
export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        <nav>...</nav>   {/* always visible */}
        {children}       {/* streams in per route */}
      </body>
    </html>
  );
}

// ========== Why parallel fetches (not streaming) matter too ==========
// SLOW — sequential (waterfall)
async function Slow() {
  const user = await fetch('/api/user').then(r => r.json());        // 300ms
  const orders = await fetch(\\\`/api/orders?u=\\\${user.id}\\\`).then(r => r.json()); // 300ms
  return <div>{/* total 600ms */}</div>;
}

// FAST — parallel
async function Fast() {
  const [user, metrics] = await Promise.all([
    fetch('/api/user').then(r => r.json()),
    fetch('/api/metrics').then(r => r.json()),
  ]);  // total 300ms
  return <div>{/* ... */}</div>;
}

// ========== DON'T — async fallback ==========
// ❌ WRONG — fallback should be instant
async function Loading() {   // async fallback → Next errors
  const x = await somethingSlow();
  return <p>Loading...</p>;
}

// ✓ CORRECT
function Loading() {
  return <p>Loading...</p>;
}
`,
  },
  {
    question: "How would you implement pagination in Next.js using URL query parameters?",
    difficulty: 'Medium',
    answer: `URL-driven pagination = the current page lives in the query string (e.g., \`?page=2\`). Benefits: shareable links, back/forward works, no state lost on refresh, SEO-friendly.

**Pattern (App Router, SSR)**:
\`\`\`tsx
// app/posts/page.tsx
export default async function Posts({
  searchParams,
}: {
  searchParams: { page?: string };
}) {
  const page = parseInt(searchParams.page ?? '1', 10);
  const limit = 20;
  const posts = await fetchPosts({ page, limit });

  return (
    <>
      <ul>{posts.items.map(p => <li key={p.id}>{p.title}</li>)}</ul>
      <Pagination currentPage={page} totalPages={posts.totalPages} />
    </>
  );
}
\`\`\`

**Pagination links component** — just \`<Link>\` elements with different \`?page=N\`.

**Variants**:
- **Offset/limit**: \`?page=2&limit=20\` → \`OFFSET 20 LIMIT 20\`. Simple but slow for huge datasets.
- **Cursor-based**: \`?cursor=abc123\` → fetch items after cursor. Better for infinite scroll + large tables; stable even when items are added/removed.
- **Infinite scroll**: client-side \`useInfiniteQuery\` + SWR / React Query.

**Avoid common mistakes**:
- Parse \`page\` with \`parseInt\` + guard against \`NaN\` / negatives.
- Cap \`limit\` to prevent abuse (\`Math.min(limit, 100)\`).
- Preserve other query params when switching page (don't lose active filters).
- For SEO: add \`rel="prev"\` / \`rel="next"\` links and canonical tag.

**Client-side (useSearchParams)**:
\`\`\`tsx
'use client';
import { useRouter, useSearchParams, usePathname } from 'next/navigation';
function goToPage(n: number) {
  const params = new URLSearchParams(searchParams.toString());
  params.set('page', String(n));
  router.push(\`\${pathname}?\${params}\`);
}
\`\`\``,
    hinglish: `### Idea

Page number URL ke query me rakho: \\\`/posts?page=2\\\`. Advantages:
- Share kar sakte ho link
- Refresh pe page preserve
- Back button sahi chalta hai
- Google crawler har page separately index kar sakta hai

### App Router — SSR pattern

\\\`\\\`\\\`jsx
// app/posts/page.tsx (Server Component)
export default async function Posts({ searchParams }) {
  const page = parseInt(searchParams.page ?? '1', 10);
  const limit = 20;

  const data = await db.post.findMany({
    skip: (page - 1) * limit,
    take: limit,
    orderBy: { createdAt: 'desc' },
  });
  const total = await db.post.count();
  const totalPages = Math.ceil(total / limit);

  return (
    <>
      <ul>{data.map(p => <li key={p.id}>{p.title}</li>)}</ul>
      <PageNav currentPage={page} totalPages={totalPages} />
    </>
  );
}
\\\`\\\`\\\`

### Nav links — simple approach

\\\`\\\`\\\`jsx
function PageNav({ currentPage, totalPages }) {
  return (
    <nav>
      {currentPage > 1 && (
        <Link href={\\\`/posts?page=\\\${currentPage - 1}\\\`}>← Prev</Link>
      )}
      <span>{currentPage} / {totalPages}</span>
      {currentPage < totalPages && (
        <Link href={\\\`/posts?page=\\\${currentPage + 1}\\\`}>Next →</Link>
      )}
    </nav>
  );
}
\\\`\\\`\\\`

### Preserve other filters

Agar \\\`?page=2&category=tech&sort=new\\\` hai, sirf \\\`page\\\` change karna hai — \\\`URLSearchParams\\\` use karo:

\\\`\\\`\\\`jsx
'use client';
import { useSearchParams, useRouter, usePathname } from 'next/navigation';

function PageNav({ currentPage }) {
  const router = useRouter();
  const pathname = usePathname();
  const sp = useSearchParams();

  function goTo(n) {
    const next = new URLSearchParams(sp.toString());
    next.set('page', String(n));
    router.push(\\\`\\\${pathname}?\\\${next}\\\`);
  }

  return <button onClick={() => goTo(currentPage + 1)}>Next</button>;
}
\\\`\\\`\\\`

### Offset vs Cursor

| Approach   | Pros                            | Cons                                |
|------------|---------------------------------|-------------------------------------|
| Offset/limit | Simple, random jump possible   | Slow on big tables, duplicates when items shift |
| Cursor     | Fast, stable                    | No random jump to "page 50"         |

**Cursor-based**:
\\\`\\\`\\\`
?cursor=abc123
→ fetch WHERE id > 'abc123' LIMIT 20
\\\`\\\`\\\`

### SEO tips

- Har paginated page pe \\\`<link rel="prev"/next">\\\` metadata
- Canonical URL set karo
- Infinite scroll me "Load more" button bhi rakho crawlers ke liye

### Mistakes

- ❌ \\\`parseInt(page)\\\` without fallback — NaN crash
- ❌ Negative/zero page allow — \\\`Math.max(1, page)\\\`
- ❌ \\\`limit\\\` user se directly use — \\\`Math.min(limit, 100)\\\` cap karo
- ❌ Filter preserve nahi — user filter lagata hai, next page click karte hi lost`,
    example: `// ========== SSR paginated list ==========
// app/posts/page.tsx
import Link from 'next/link';
import { db } from '@/lib/db';

interface Props {
  searchParams: { page?: string; category?: string };
}

export default async function Posts({ searchParams }: Props) {
  const page = Math.max(1, parseInt(searchParams.page ?? '1', 10) || 1);
  const limit = 20;
  const category = searchParams.category;

  const where = category ? { category } : {};
  const [items, total] = await Promise.all([
    db.post.findMany({
      where,
      skip: (page - 1) * limit,
      take: limit,
      orderBy: { createdAt: 'desc' },
    }),
    db.post.count({ where }),
  ]);
  const totalPages = Math.max(1, Math.ceil(total / limit));

  return (
    <>
      <ul>{items.map(p => <li key={p.id}><Link href={\\\`/posts/\\\${p.slug}\\\`}>{p.title}</Link></li>)}</ul>
      <Pagination currentPage={page} totalPages={totalPages} currentParams={searchParams} />
    </>
  );
}

// ========== Server-rendered Pagination component ==========
function Pagination({
  currentPage, totalPages, currentParams,
}: {
  currentPage: number;
  totalPages: number;
  currentParams: Record<string, string | undefined>;
}) {
  function pageUrl(p: number) {
    const sp = new URLSearchParams();
    Object.entries(currentParams).forEach(([k, v]) => v != null && sp.set(k, v));
    sp.set('page', String(p));
    return \\\`?\\\${sp.toString()}\\\`;
  }

  return (
    <nav className="pagination">
      {currentPage > 1 && <Link href={pageUrl(currentPage - 1)}>← Prev</Link>}
      <span>Page {currentPage} of {totalPages}</span>
      {currentPage < totalPages && <Link href={pageUrl(currentPage + 1)}>Next →</Link>}
    </nav>
  );
}

// ========== Client-side version (for interactive filtering + pagination) ==========
'use client';
import { useRouter, usePathname, useSearchParams } from 'next/navigation';
import { useTransition } from 'react';

export function PageNav({ currentPage, totalPages }: { currentPage: number; totalPages: number }) {
  const router = useRouter();
  const pathname = usePathname();
  const sp = useSearchParams();
  const [isPending, startTransition] = useTransition();

  function goTo(n: number) {
    const next = new URLSearchParams(sp.toString());
    next.set('page', String(n));
    startTransition(() => {
      router.push(\\\`\\\${pathname}?\\\${next.toString()}\\\`, { scroll: false });
    });
  }

  return (
    <nav>
      <button onClick={() => goTo(currentPage - 1)} disabled={currentPage === 1}>Prev</button>
      {isPending && <span>...</span>}
      <span>Page {currentPage} of {totalPages}</span>
      <button onClick={() => goTo(currentPage + 1)} disabled={currentPage === totalPages}>Next</button>
    </nav>
  );
}

// ========== Cursor-based pagination (better for large / live tables) ==========
// app/feed/page.tsx
export default async function Feed({ searchParams }: { searchParams: { cursor?: string } }) {
  const limit = 20;
  const items = await db.post.findMany({
    cursor: searchParams.cursor ? { id: searchParams.cursor } : undefined,
    skip: searchParams.cursor ? 1 : 0,  // skip the cursor item itself
    take: limit,
    orderBy: { id: 'desc' },
  });
  const nextCursor = items.length === limit ? items[items.length - 1].id : null;

  return (
    <>
      <ul>{items.map(p => <li key={p.id}>{p.title}</li>)}</ul>
      {nextCursor && <Link href={\\\`?cursor=\\\${nextCursor}\\\`}>Load more</Link>}
    </>
  );
}

// ========== Infinite scroll with SWR / React Query ==========
// 'use client';
// import { useInfiniteQuery } from '@tanstack/react-query';
// const q = useInfiniteQuery({
//   queryKey: ['posts'],
//   queryFn: ({ pageParam = 0 }) => fetch(\\\`/api/posts?cursor=\\\${pageParam}\\\`).then(r => r.json()),
//   getNextPageParam: last => last.nextCursor,
// });
// Render q.data.pages.flatMap(p => p.items) + an IntersectionObserver that calls q.fetchNextPage()
`,
  },
  {
    question: "What navigation hooks do you commonly use in the App Router, and what does each do?",
    difficulty: 'Medium',
    answer: `All from \`next/navigation\` (not \`next/router\`, which is Pages Router).

**\`useRouter()\`** — imperative navigation (Client Components only).
- \`router.push(href, options?)\` — client-side nav, adds history entry.
- \`router.replace(href, options?)\` — same, but replaces current history entry.
- \`router.back()\` / \`router.forward()\` — history traversal.
- \`router.refresh()\` — re-fetches the current Server Component tree (without full reload); preserves client state.
- \`router.prefetch(href)\` — manually warm up a route.

**\`usePathname()\`** — current path as a string (\`"/dashboard/sales"\`). Updates reactively on navigation.

**\`useSearchParams()\`** — read-only \`URLSearchParams\` for the current \`?key=value\` string. Use \`.get('q')\`, \`.toString()\`, etc. Note: using this opts the Client Component into dynamic rendering (needs \`<Suspense>\` for prerender).

**\`useParams()\`** — the current route's dynamic segments (\`{ id, slug }\`). Replaces \`router.query\` from Pages Router.

**\`useSelectedLayoutSegment(parallelRoutesKey?)\`** / **\`useSelectedLayoutSegments()\`** — read the active segment(s) below the current layout. Useful for highlighting active nav items.

**Pages Router equivalents** (\`next/router\`):
- \`useRouter()\` → same name but merges query + params + pathname in one object.
- No separate \`usePathname\` / \`useSearchParams\` / \`useParams\`.

**Common pattern** — "set a URL param without navigating":
\`\`\`tsx
const next = new URLSearchParams(useSearchParams().toString());
next.set('sort', 'price');
router.push(\`\${pathname}?\${next}\`, { scroll: false });
\`\`\``,
    hinglish: `### Important import

App Router me navigation hooks \\\`next/navigation\\\` se aate hain — **\\\`next/router\\\` NAHI** (woh Pages Router ka tha).

### Main hooks

**1. \\\`useRouter()\\\`** — imperative nav
\\\`\\\`\\\`jsx
'use client';
import { useRouter } from 'next/navigation';

const router = useRouter();
router.push('/dashboard');         // nav + history entry
router.replace('/login');          // nav + replace (back button skips)
router.back();                      // history back
router.refresh();                   // re-run Server Components (keep state)
router.prefetch('/heavy-page');     // warm up route
\\\`\\\`\\\`

**2. \\\`usePathname()\\\`** — current URL path
\\\`\\\`\\\`jsx
const pathname = usePathname();  // "/dashboard/sales"
\\\`\\\`\\\`

**3. \\\`useSearchParams()\\\`** — query string read
\\\`\\\`\\\`jsx
const sp = useSearchParams();
const q = sp.get('q');           // "hello"
const page = sp.get('page');     // "2"
\\\`\\\`\\\`

**4. \\\`useParams()\\\`** — dynamic segments
\\\`\\\`\\\`jsx
// /blog/[category]/[slug]
const { category, slug } = useParams();
\\\`\\\`\\\`

**5. \\\`useSelectedLayoutSegment()\\\`** — active child segment (nav highlighting)
\\\`\\\`\\\`jsx
// In app/dashboard/layout.tsx
const segment = useSelectedLayoutSegment();
// "sales" for /dashboard/sales
\\\`\\\`\\\`

### \\\`router.refresh()\\\` ka magic

\\\`refresh()\\\` **Server Components re-fetch** karta hai bina full page reload ke. Client state preserved rehti hai (form inputs, Zustand store). Perfect after mutation (form submit, create/update) — fresh data aa jaata hai apne aap.

### Full flow — form submit + refresh

\\\`\\\`\\\`jsx
'use client';
import { useRouter } from 'next/navigation';

export function CreatePost() {
  const router = useRouter();

  async function create(fd: FormData) {
    const res = await fetch('/api/posts', { method: 'POST', body: fd });
    if (res.ok) {
      router.refresh();          // re-render Server Components (new post dikh jayega)
      router.push('/posts');      // navigate
    }
  }

  return <form action={create}>...</form>;
}
\\\`\\\`\\\`

### Pages Router (purana)

Pages Router me ek hi \\\`useRouter\\\` tha jo sab include karta:
\\\`\\\`\\\`jsx
import { useRouter } from 'next/router';  // ← Pages
const router = useRouter();
router.query;    // { page: '2', id: '5' } — dynamic + search mixed
router.pathname; // '/posts/[id]'
router.asPath;   // '/posts/5?page=2'
\\\`\\\`\\\`

### Mistake

- ❌ App Router me \\\`import { useRouter } from 'next/router'\\\` — old import, errors
- ❌ Server Component me hooks use karna — \\\`'use client'\\\` chahiye
- ❌ \\\`useSearchParams()\\\` use kar ke \\\`<Suspense>\\\` miss — build warning, dynamic rendering force
- ❌ Expect karna ki \\\`router.push\\\` await ho sakta hai — nope, fire-and-forget hai`,
    example: `'use client';
import { useRouter, usePathname, useSearchParams, useParams, useSelectedLayoutSegment } from 'next/navigation';

// ========== Nav highlighting with pathname ==========
import Link from 'next/link';

export function Nav() {
  const pathname = usePathname();
  const items = [
    { href: '/', label: 'Home' },
    { href: '/about', label: 'About' },
    { href: '/blog', label: 'Blog' },
  ];
  return (
    <nav>
      {items.map(i => (
        <Link
          key={i.href}
          href={i.href}
          className={pathname === i.href ? 'active' : ''}
        >
          {i.label}
        </Link>
      ))}
    </nav>
  );
}

// ========== Reading dynamic segment ==========
// app/products/[id]/Review.tsx
'use client';
import { useParams } from 'next/navigation';

export function Review() {
  const { id } = useParams();   // from URL [id]
  return <p>Reviews for product {id}</p>;
}

// ========== Programmatic nav after action ==========
'use client';
import { useRouter } from 'next/navigation';

export function LoginForm() {
  const router = useRouter();
  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch('/api/login', { method: 'POST' });
    if (res.ok) {
      router.replace('/dashboard');  // back button won't return to /login
      router.refresh();              // re-fetch Server Components with new session
    }
  }
  return <form onSubmit={onSubmit}>...</form>;
}

// ========== Filter UI that writes to URL ==========
'use client';
import { useRouter, usePathname, useSearchParams } from 'next/navigation';

export function SortSelect() {
  const router = useRouter();
  const pathname = usePathname();
  const sp = useSearchParams();

  function set(key: string, value: string) {
    const next = new URLSearchParams(sp.toString());
    next.set(key, value);
    router.push(\\\`\\\${pathname}?\\\${next.toString()}\\\`, { scroll: false });
  }

  return (
    <select value={sp.get('sort') ?? 'date'} onChange={e => set('sort', e.target.value)}>
      <option value="date">Date</option>
      <option value="price">Price</option>
      <option value="name">Name</option>
    </select>
  );
}

// ========== Active tab via layout segment ==========
// app/dashboard/layout.tsx
'use client';
import Link from 'next/link';
import { useSelectedLayoutSegment } from 'next/navigation';

export default function DashboardLayout({ children }) {
  const segment = useSelectedLayoutSegment();  // "sales", "users", null for /dashboard root

  const tab = (href: string, name: string, key: string | null) => (
    <Link href={href} className={segment === key ? 'active-tab' : 'tab'}>{name}</Link>
  );

  return (
    <>
      <nav>
        {tab('/dashboard', 'Overview', null)}
        {tab('/dashboard/sales', 'Sales', 'sales')}
        {tab('/dashboard/users', 'Users', 'users')}
      </nav>
      <main>{children}</main>
    </>
  );
}

// ========== router.refresh pattern ==========
'use client';
import { useRouter } from 'next/navigation';

export function LikeButton({ postId }: { postId: string }) {
  const router = useRouter();
  async function like() {
    await fetch(\\\`/api/posts/\\\${postId}/like\\\`, { method: 'POST' });
    router.refresh();  // like count in Server Component updates without full reload
  }
  return <button onClick={like}>Like</button>;
}

// ========== Suspense required with useSearchParams (for prerender) ==========
// app/search/page.tsx (if page also uses useSearchParams directly)
import { Suspense } from 'react';

export default function SearchPage() {
  return (
    <Suspense fallback={<p>Loading...</p>}>
      <SearchResults />
    </Suspense>
  );
}

function SearchResults() {
  'use client';
  const sp = useSearchParams();
  return <p>Q: {sp.get('q')}</p>;
}
`,
  },
  {
    question: "How do you do programmatic navigation after a form submit in the App Router?",
    difficulty: 'Easy',
    answer: `Two patterns:

**1. Client Component + \`useRouter\`** (most common):
\`\`\`tsx
'use client';
import { useRouter } from 'next/navigation';

export function CreateForm() {
  const router = useRouter();
  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const fd = new FormData(e.target as HTMLFormElement);
    const res = await fetch('/api/items', { method: 'POST', body: fd });
    if (res.ok) {
      router.push('/items');       // client-side nav
      router.refresh();             // re-fetch Server Components on destination
    }
  }
  return <form onSubmit={onSubmit}>...</form>;
}
\`\`\`

**2. Server Action + \`redirect\`** (App Router, most idiomatic):
\`\`\`tsx
// app/items/new/actions.ts
'use server';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';

export async function createItem(formData: FormData) {
  await db.item.create({ data: { name: formData.get('name') as string } });
  revalidatePath('/items');
  redirect('/items');     // server-side redirect, aborts current render
}

// Form component:
import { createItem } from './actions';
export default function NewItem() {
  return (
    <form action={createItem}>
      <input name="name" />
      <button type="submit">Create</button>
    </form>
  );
}
\`\`\`

**When to use which**:
- **Server Action** → cleanest for simple create/update + redirect. No API endpoint needed. Validation + DB + redirect in one function.
- **useRouter + fetch** → when you want client-side logic between the response and the redirect (error handling, optimistic UI, toasts).

**\`router.push\` options**: \`{ scroll: false }\` to keep scroll position.

**\`redirect()\` behavior**: throws a special error that unwinds rendering — must be called outside try/catch to reach Next.js (or rethrow). Returns \`never\` in TypeScript.`,
    hinglish: `### Do tareeke

**Tareeka 1 — Client Component + \\\`useRouter\\\`** (sabse common):

\\\`\\\`\\\`jsx
'use client';
import { useRouter } from 'next/navigation';

export function CreateForm() {
  const router = useRouter();

  async function onSubmit(e) {
    e.preventDefault();
    const fd = new FormData(e.target);
    const res = await fetch('/api/items', { method: 'POST', body: fd });

    if (res.ok) {
      router.push('/items');     // destination pe jao
      router.refresh();          // Server Components re-fetch (new item dikhega)
    } else {
      const err = await res.json();
      setError(err.message);     // error UI me dikhao
    }
  }

  return <form onSubmit={onSubmit}>...</form>;
}
\\\`\\\`\\\`

**Tareeka 2 — Server Action + \\\`redirect\\\`** (App Router idiomatic):

\\\`\\\`\\\`jsx
// actions.ts
'use server';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';

export async function createItem(formData) {
  await db.item.create({ data: { name: formData.get('name') } });
  revalidatePath('/items');
  redirect('/items');   // server-side redirect
}

// Form me seedha pass karo:
<form action={createItem}>
  <input name="name" />
  <button>Create</button>
</form>
\\\`\\\`\\\`

### Kaunsa kab?

| Scenario                              | Approach              |
|---------------------------------------|-----------------------|
| Simple create → list pe bhejo         | Server Action         |
| Client-side validation, toast message | useRouter + fetch     |
| Optimistic UI (intantly update)       | useRouter + fetch     |
| Multi-step form wizard                | useRouter (steps)     |

### Options

\\\`\\\`\\\`jsx
router.push('/items', { scroll: false });  // scroll preserve
router.replace('/items');                   // no history entry (back skips)
router.refresh();                            // just refresh RSC without nav
\\\`\\\`\\\`

### \\\`redirect()\\\` ka quirk

Ye TypeScript me \\\`never\\\` return karta hai — throw karta hai internally. **try/catch ke bahar call karo**, varna caught ho jaata hai aur redirect kaam nahi karta.

\\\`\\\`\\\`jsx
try {
  await db.create(data);
} catch (e) {
  return { error: 'Failed' };
}
redirect('/success');   // ← try ke BAHAR
\\\`\\\`\\\`

### Mistakes

- ❌ \\\`redirect()\\\` try/catch ke andar — swallow ho jaata hai
- ❌ \\\`router.push\\\` await karne ki koshish — fire-and-forget hai
- ❌ Redirect ke baad \\\`router.refresh()\\\` miss karna — list pe gaye par stale data dikha
- ❌ Server Action me \\\`window.location.href = '...'\\\` — server pe window nahi hai`,
    example: `// ========== Client Component — fetch + router.push ==========
'use client';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

export function CreateItem() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const fd = new FormData(e.currentTarget);
    try {
      const res = await fetch('/api/items', { method: 'POST', body: fd });
      if (!res.ok) throw new Error((await res.json()).message);
      // SUCCESS
      router.push('/items');
      router.refresh();   // re-render /items Server Component with the new item
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={onSubmit}>
      <input name="name" required />
      {error && <p className="error">{error}</p>}
      <button disabled={loading}>{loading ? 'Saving...' : 'Create'}</button>
    </form>
  );
}

// ========== Server Action (simplest) ==========
// app/items/new/actions.ts
'use server';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { db } from '@/lib/db';

export async function createItem(formData: FormData) {
  const name = formData.get('name');
  if (typeof name !== 'string' || !name.trim()) {
    return { error: 'Name required' };
  }
  await db.item.create({ data: { name } });
  revalidatePath('/items');
  redirect('/items');   // ← must be OUTSIDE try/catch
}

// app/items/new/page.tsx
import { createItem } from './actions';

export default function NewItem() {
  return (
    <form action={createItem}>
      <input name="name" required />
      <button type="submit">Create</button>
    </form>
  );
}

// ========== Server Action with useFormState (error messages) ==========
// app/items/new/actions.ts
'use server';
export async function createItem(prev: any, formData: FormData) {
  const name = String(formData.get('name') ?? '').trim();
  if (!name) return { error: 'Name is required' };
  await db.item.create({ data: { name } });
  redirect('/items');
}

// app/items/new/page.tsx
'use client';
import { useFormState, useFormStatus } from 'react-dom';
import { createItem } from './actions';

export default function NewItem() {
  const [state, action] = useFormState(createItem, { error: null });
  return (
    <form action={action}>
      <input name="name" />
      <SubmitButton />
      {state.error && <p className="error">{state.error}</p>}
    </form>
  );
}
function SubmitButton() {
  const { pending } = useFormStatus();
  return <button disabled={pending}>{pending ? 'Saving...' : 'Create'}</button>;
}

// ========== Preserve scroll on list → detail nav ==========
'use client';
import { useRouter } from 'next/navigation';
const router = useRouter();
router.push(\\\`/items/\\\${id}\\\`, { scroll: false });

// ========== Replace (no back-button entry) ==========
router.replace('/dashboard');  // user hits Back → skips login page

// ========== Pattern: optimistic UI with router.refresh ==========
'use client';
import { useOptimistic } from 'react';

export function LikeButton({ postId, initialLikes }) {
  const router = useRouter();
  const [likes, addOptimistic] = useOptimistic(initialLikes, (n: number) => n + 1);

  async function like() {
    addOptimistic(likes);                          // UI jumps instantly
    await fetch(\\\`/api/posts/\\\${postId}/like\\\`, { method: 'POST' });
    router.refresh();                               // sync with server
  }

  return <button onClick={like}>Like ({likes})</button>;
}
`,
  },
  {
    question: "How do server-side redirects work in the App Router, and why prefer them?",
    difficulty: 'Medium',
    answer: `In the App Router, server-side redirects come from \`next/navigation\`:

**\`redirect(url, type?)\`** — used in Server Components, Server Actions, Route Handlers, or middleware.
- Default type: \`replace\` + status \`307\` (temporary).
- \`permanentRedirect(url)\` — same but \`308\` (permanent).

**How it works internally**:
- Throws a special \`NEXT_REDIRECT\` error that unwinds the render.
- Next.js intercepts the error, aborts the current render, and sends the redirect response to the client.
- Because it throws, you must call it **outside try/catch** (or rethrow the error).

**Why prefer server-side over client-side (\`router.push\`)**:
- **Happens before the page renders** → no flash of protected content.
- **Faster** → one request/response vs render-then-navigate.
- **Safer for auth gating** → you can't bypass it with JavaScript disabled.
- **SEO-correct** → crawlers get a proper HTTP redirect, not a JS navigation.

**Where to use**:
- **Auth-gated routes** — check cookie/session, redirect to \`/login\`.
- **Canonical URLs** — enforce \`/products\` over \`/Products\`.
- **Deprecated paths** — permanent redirect to new location.
- **Post-action redirect** — after Server Action creates something.

**Edge cases**:
- Can't be called inside Client Components (import from \`next/navigation\` won't work at runtime there).
- In middleware use \`NextResponse.redirect(url)\` instead.
- Status codes: 307/308 preserve request method; 302/301 may change POST → GET.`,
    hinglish: `### Idea

Server-side redirect = request process hone ke pehle hi server bata deta hai "ye URL nahi, woh URL jao". Client ko kabhi protected content nahi dikhti.

### App Router me do functions

\\\`\\\`\\\`jsx
import { redirect, permanentRedirect } from 'next/navigation';

redirect('/login');           // 307 temporary
permanentRedirect('/new-url'); // 308 permanent (SEO: Google ko batata hai ki hamesha ke liye move)
\\\`\\\`\\\`

### Kahan use karoge?

1. **Server Component**: auth check
\\\`\\\`\\\`jsx
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

export default async function Dashboard() {
  const token = cookies().get('token')?.value;
  if (!token) redirect('/login');
  // ... render
}
\\\`\\\`\\\`

2. **Server Action**: form submit ke baad
\\\`\\\`\\\`jsx
'use server';
import { redirect } from 'next/navigation';

export async function createPost(fd: FormData) {
  await db.post.create({ data: {...} });
  redirect('/posts');
}
\\\`\\\`\\\`

3. **Route Handler**: API endpoint se
\\\`\\\`\\\`jsx
// app/api/old-endpoint/route.ts
import { NextResponse } from 'next/server';
export async function GET() {
  return NextResponse.redirect(new URL('/api/new', req.url));
}
\\\`\\\`\\\`

4. **Middleware**: every request pe
\\\`\\\`\\\`jsx
// middleware.ts
return NextResponse.redirect(new URL('/login', req.url));
\\\`\\\`\\\`

### Server-side vs client-side — kyun server better?

| Aspect                | Server redirect           | Client \\\`router.push\\\`      |
|-----------------------|---------------------------|----------------------------|
| Protected content flash| Nahi (before render)      | Haan (page briefly loads)  |
| Speed                 | 1 roundtrip               | Page load + re-navigate    |
| JS disabled           | Kaam karta hai            | Nahi karta                 |
| SEO                   | Proper HTTP redirect      | JS nav (crawlers confused) |
| Security              | Enforced                  | Bypass possible            |

### Gotcha — try/catch

\\\`redirect()\\\` throw karta hai internally. Agar tumne try/catch me laga diya, catch ne swallow kar liya aur redirect kaam nahi kiya.

\\\`\\\`\\\`jsx
// ❌ WRONG
try {
  await db.create();
  redirect('/success');
} catch (e) { /* ab redirect yahan aa jayega, swallowed */ }

// ✓ CORRECT
try {
  await db.create();
} catch (e) {
  return { error: 'Failed' };
}
redirect('/success');  // ← bahar
\\\`\\\`\\\`

### Mistakes

- ❌ Client Component me \\\`redirect()\\\` import karke use karna — runtime error
- ❌ Middleware me \\\`redirect\\\` use karna — galat tool, \\\`NextResponse.redirect\\\` use karo
- ❌ Permanent redirect bina soche lagana — Google permanent cache karega, undo mushkil`,
    example: `// ========== 1. Auth gate in Server Component ==========
// app/dashboard/page.tsx
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

export default async function Dashboard() {
  const token = cookies().get('session')?.value;
  if (!token) redirect('/login?from=/dashboard');

  const user = await fetch('https://api.example.com/me', {
    headers: { Authorization: \\\`Bearer \\\${token}\\\` },
  }).then(r => r.json());

  if (!user.active) redirect('/account/inactive');

  return <h1>Welcome {user.name}</h1>;
}

// ========== 2. Server Action ==========
// app/products/new/actions.ts
'use server';
import { redirect, permanentRedirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';

export async function createProduct(formData: FormData) {
  const name = String(formData.get('name'));
  const product = await db.product.create({ data: { name } });
  revalidatePath('/products');
  redirect(\\\`/products/\\\${product.id}\\\`);  // throws out of this function
}

// ========== 3. Permanent redirect (moved page) ==========
// app/old-blog/[slug]/page.tsx
import { permanentRedirect } from 'next/navigation';

export default function OldBlog({ params }: { params: { slug: string } }) {
  permanentRedirect(\\\`/blog/\\\${params.slug}\\\`);  // 308 — SEO carries ranking
}

// ========== 4. Route Handler redirect ==========
// app/api/download/[id]/route.ts
import { NextRequest, NextResponse } from 'next/server';

export async function GET(req: NextRequest, { params }: { params: { id: string } }) {
  const signedUrl = await s3.getSignedDownloadUrl(params.id);
  return NextResponse.redirect(signedUrl);  // 307 to S3
}

// ========== 5. Middleware redirect ==========
// middleware.ts
import { NextResponse, type NextRequest } from 'next/server';

export function middleware(req: NextRequest) {
  // Protect /admin/*
  if (req.nextUrl.pathname.startsWith('/admin')) {
    const token = req.cookies.get('token')?.value;
    if (!token || !isAdmin(token)) {
      return NextResponse.redirect(new URL('/login', req.url));
    }
  }

  // Canonical: lowercase URLs
  if (req.nextUrl.pathname !== req.nextUrl.pathname.toLowerCase()) {
    return NextResponse.redirect(
      new URL(req.nextUrl.pathname.toLowerCase(), req.url),
      { status: 308 }  // permanent
    );
  }

  return NextResponse.next();
}

// ========== Redirect with preserved query / search ==========
// app/api/search/route.ts
import { NextResponse } from 'next/server';
export async function GET(req: Request) {
  const u = new URL(req.url);
  if (u.searchParams.get('version') === 'v1') {
    const to = new URL('/api/v2/search', req.url);
    u.searchParams.forEach((v, k) => k !== 'version' && to.searchParams.set(k, v));
    return NextResponse.redirect(to);
  }
  // ...
}

// ========== WRONG — redirect inside try/catch ==========
// ❌ Caught by catch → redirect doesn't happen
export async function badCreate(fd: FormData) {
  try {
    await db.item.create({ data: {...} });
    redirect('/items');   // ← swallowed by catch below
  } catch (e) {
    console.error(e);     // this runs for the NEXT_REDIRECT error!
  }
}

// ✓ CORRECT — redirect outside
export async function goodCreate(fd: FormData) {
  try {
    await db.item.create({ data: {...} });
  } catch (e) {
    return { error: 'Save failed' };
  }
  redirect('/items');  // ← outside try
}

// ========== WRONG — redirect() in Client Component ==========
// 'use client';
// import { redirect } from 'next/navigation';
// export function Thing() {
//   if (something) redirect('/login');  // ← does not work in Client
//   return ...;
// }
// ✓ Use router.push / router.replace from useRouter() instead.
`,
  },
  {
    question: "How can you handle SEO for dynamic pages in the App Router?",
    difficulty: 'Medium',
    answer: `The App Router uses the **Metadata API** — a way to declare page-level \`<title>\`, meta tags, Open Graph, JSON-LD, etc. — from \`page.tsx\` / \`layout.tsx\`.

**Static metadata**:
\`\`\`tsx
import type { Metadata } from 'next';
export const metadata: Metadata = {
  title: 'My App',
  description: 'The best app',
  openGraph: { images: ['/og.png'] },
};
\`\`\`

**Dynamic metadata** — use \`generateMetadata\`, which receives \`params\` + \`searchParams\`:
\`\`\`tsx
export async function generateMetadata(
  { params }: { params: { slug: string } }
): Promise<Metadata> {
  const post = await fetch(\`https://cms.example.com/posts/\${params.slug}\`).then(r => r.json());
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      images: [post.coverImage],
      type: 'article',
    },
    twitter: { card: 'summary_large_image' },
    alternates: { canonical: \`https://site.com/blog/\${params.slug}\` },
    robots: { index: post.published, follow: true },
  };
}
\`\`\`

**Also covered by Metadata API**:
- \`title.template\` for suffixing (\`"%s | My App"\`).
- \`icons\`, \`manifest\`, \`themeColor\`, \`viewport\`.
- \`alternates.languages\` for i18n hreflang.
- \`robots\` field (index/noindex per page).

**Other SEO tools**:
- **\`app/sitemap.ts\`** → dynamic \`sitemap.xml\` from DB.
- **\`app/robots.ts\`** → dynamic \`robots.txt\`.
- **JSON-LD** structured data via a plain \`<script type="application/ld+json">\` in the component.

**Automatic**:
- Semantic HTML (\`<h1>\`, \`<main>\`, \`<article>\`).
- Fast rendering (SSR/SSG) — Google indexes server HTML.
- \`next/image\` → responsive, optimized images → better CWV.
- Correct 404 status for not-found pages.`,
    hinglish: `### Idea

App Router me ek clean **Metadata API** hai — har page/layout apni meta (\\\`<title>\\\`, description, OG image, etc.) declare karta hai.

### Static metadata (simple)

\\\`\\\`\\\`jsx
// app/page.tsx
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'My App',
  description: 'Best app in India',
  openGraph: {
    title: 'My App',
    description: 'Best app in India',
    images: ['/og-image.png'],
  },
};
\\\`\\\`\\\`

### Dynamic metadata — \\\`generateMetadata\\\`

Har blog post ka alag title/description chahiye? Function use karo:

\\\`\\\`\\\`jsx
// app/blog/[slug]/page.tsx
export async function generateMetadata({ params }) {
  const post = await fetch(\\\`/api/posts/\\\${params.slug}\\\`).then(r => r.json());

  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      images: [post.coverImage],
      type: 'article',
      publishedTime: post.publishedAt,
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      images: [post.coverImage],
    },
    alternates: {
      canonical: \\\`https://site.com/blog/\\\${params.slug}\\\`,
    },
  };
}
\\\`\\\`\\\`

### Title template (DRY)

Root layout me template set karo, child pages suffix auto milega:

\\\`\\\`\\\`jsx
// app/layout.tsx
export const metadata = {
  title: { template: '%s | My App', default: 'My App' },
};

// app/about/page.tsx
export const metadata = { title: 'About' };
// Final title: "About | My App"
\\\`\\\`\\\`

### Dynamic sitemap + robots

\\\`\\\`\\\`jsx
// app/sitemap.ts
export default async function sitemap() {
  const posts = await db.post.findMany();
  return [
    { url: 'https://site.com', lastModified: new Date() },
    ...posts.map(p => ({
      url: \\\`https://site.com/blog/\\\${p.slug}\\\`,
      lastModified: p.updatedAt,
    })),
  ];
}
\\\`\\\`\\\`

### JSON-LD structured data

\\\`\\\`\\\`jsx
export default function Post({ post }) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    author: { '@type': 'Person', name: post.author },
    datePublished: post.publishedAt,
  };
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <h1>{post.title}</h1>
    </>
  );
}
\\\`\\\`\\\`

### Automatic SEO wins

- **SSR/SSG** → Google ko full HTML milti hai, JS execute karne ki zaroorat nahi
- **\\\`next/image\\\`** → responsive, optimized, CWV improve
- **Proper 404 status** — \\\`notFound()\\\` call karo, 200 OK se "fake 404" page mat dikhao

### Mistakes

- ❌ Client Component me \\\`<Head>\\\` use karna — App Router me unsupported, Metadata API use karo
- ❌ Dynamic page me static metadata — sab pages ko same title milega
- ❌ OG image missing — social share pe default/blank preview
- ❌ Canonical miss — duplicate content penalty`,
    example: `// ========== Root layout — title template + site defaults ==========
// app/layout.tsx
import type { Metadata } from 'next';

export const metadata: Metadata = {
  metadataBase: new URL('https://site.com'),
  title: {
    template: '%s | My Store',
    default: 'My Store — Best Products Online',
  },
  description: 'Shop the best products online.',
  openGraph: {
    type: 'website',
    siteName: 'My Store',
    locale: 'en_IN',
  },
  twitter: { card: 'summary_large_image' },
  robots: { index: true, follow: true },
  icons: { icon: '/favicon.ico', apple: '/apple-icon.png' },
};

// ========== Dynamic page metadata ==========
// app/products/[id]/page.tsx
import type { Metadata } from 'next';
import { db } from '@/lib/db';
import { notFound } from 'next/navigation';

export async function generateMetadata(
  { params }: { params: { id: string } }
): Promise<Metadata> {
  const product = await db.product.findUnique({ where: { id: params.id } });
  if (!product) return { title: 'Product not found' };

  return {
    title: product.name,                          // → "Nike Shoes | My Store"
    description: product.description.slice(0, 160),
    openGraph: {
      title: product.name,
      description: product.description,
      images: [{
        url: product.image,
        width: 1200,
        height: 630,
        alt: product.name,
      }],
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: product.name,
      images: [product.image],
    },
    alternates: {
      canonical: \\\`/products/\\\${params.id}\\\`,
    },
    robots: product.published
      ? { index: true, follow: true }
      : { index: false, follow: true },
  };
}

export default async function ProductPage({ params }) {
  const product = await db.product.findUnique({ where: { id: params.id } });
  if (!product) notFound();
  return <h1>{product.name}</h1>;
}

// ========== JSON-LD structured data ==========
// app/products/[id]/page.tsx (continued)
export default async function ProductPage({ params }) {
  const product = await db.product.findUnique({ where: { id: params.id } });
  if (!product) notFound();

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.description,
    image: product.image,
    offers: {
      '@type': 'Offer',
      priceCurrency: 'INR',
      price: product.price,
      availability: product.inStock
        ? 'https://schema.org/InStock'
        : 'https://schema.org/OutOfStock',
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: product.rating,
      reviewCount: product.reviewCount,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <h1>{product.name}</h1>
      <p>₹{product.price}</p>
    </>
  );
}

// ========== Dynamic OG image generation ==========
// app/products/[id]/opengraph-image.tsx (yes, .tsx — auto generates OG image)
import { ImageResponse } from 'next/og';

export const alt = 'Product preview';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function Image({ params }: { params: { id: string } }) {
  const product = await db.product.findUnique({ where: { id: params.id } });
  return new ImageResponse(
    (
      <div style={{
        background: 'linear-gradient(to br, #4f46e5, #ec4899)',
        width: '100%', height: '100%',
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center',
        color: 'white', fontSize: 80,
      }}>
        <div>{product?.name ?? 'My Store'}</div>
        <div style={{ fontSize: 40, marginTop: 20 }}>₹{product?.price}</div>
      </div>
    ),
    { ...size }
  );
}

// ========== i18n hreflang ==========
export const metadata: Metadata = {
  alternates: {
    canonical: '/en',
    languages: {
      'en': '/en',
      'hi': '/hi',
      'x-default': '/en',
    },
  },
};
`,
  },
  {
    question: "What is on-demand revalidation, and when would you use it?",
    difficulty: 'Hard',
    answer: `**On-demand revalidation** = explicitly invalidating cached pages/fetches **immediately** (without waiting for the \`revalidate\` interval). Triggered from a Server Action, Route Handler, or webhook — not on a schedule.

**Two primitives from \`next/cache\`**:
- **\`revalidatePath(path, type?)\`** — invalidate the Full Route Cache + Data Cache for a specific path. \`type\` = \`'page'\` (default) or \`'layout'\` (clears entire sub-tree).
- **\`revalidateTag(tag)\`** — invalidate every \`fetch()\` that was called with \`{ next: { tags: ['tag'] } }\`. Works across many pages.

**When to use**:
1. **CMS webhook** — content editor publishes a post → CMS calls your webhook → \`revalidatePath('/blog/[slug]')\` + \`revalidateTag('posts')\`. Static speed + instant freshness.
2. **Admin action** — admin edits a product → the mutation handler bumps the cache.
3. **Server Action after mutation** — create a post inside a form → revalidate the list page so the new post shows up.
4. **Background job** — nightly sync job refreshes computed data and bumps relevant tags.

**Pattern — tag-based** (recommended):
\`\`\`tsx
// in your page
await fetch(url, { next: { tags: ['posts'] } });

// in your action/handler/webhook
revalidateTag('posts');  // every page that used this tag gets re-fetched on next visit
\`\`\`

**Compared to ISR time window**:
- \`revalidate: 60\` — guaranteed freshness within 60s, no action needed, but up to 60s stale.
- On-demand — exact moment of change, but requires wiring (webhook endpoint, action calls).

**Combine**: use ISR with a long window (hours) + on-demand bump on actual changes → best of both.

**Secure webhooks**: validate a secret header before calling \`revalidate*\` — else anyone can flood your origin.`,
    hinglish: `### Problem ye solve karta hai

Normal ISR me tum \\\`revalidate: 300\\\` set karte ho — 5 min baad cache refresh. Lekin agar CMS me editor abhi post publish kiya, user ko 5 min stale dikhega. Buri UX.

**On-demand**: tumhare code se explicitly bolo "abhi ye cache invalidate karo". Instant freshness.

### Do primitives

\\\`\\\`\\\`js
import { revalidatePath, revalidateTag } from 'next/cache';

revalidatePath('/blog');          // specific URL ka cache clear
revalidatePath('/[slug]', 'page'); // dynamic routes ke liye
revalidatePath('/dashboard', 'layout'); // pure sub-tree clear

revalidateTag('posts');            // sab fetches with tag 'posts' invalidate
\\\`\\\`\\\`

### Tag-based pattern (recommended)

\\\`\\\`\\\`jsx
// 1. Fetches pe tag lagao
// app/blog/page.tsx
const posts = await fetch(url, { next: { tags: ['posts'] } }).then(r => r.json());

// app/blog/[slug]/page.tsx
const post = await fetch(singleUrl, { next: { tags: ['posts', \\\`post-\\\${params.slug}\\\`] } });

// 2. Mutation ke baad invalidate
// actions.ts
'use server';
export async function createPost(fd) {
  await db.post.create({ data: {...} });
  revalidateTag('posts');  // list page + specific post pages dono re-fetch
}
\\\`\\\`\\\`

### Common use cases

| Scenario                          | How                                            |
|-----------------------------------|-----------------------------------------------|
| CMS editor publish karta hai      | CMS webhook → API route → \\\`revalidateTag\\\`     |
| Admin product edit kare           | Server action me revalidate                   |
| User comment post kare            | Server action me \\\`revalidatePath('/post/[id]')\\\` |
| Nightly job data refresh kare    | Cron job hits API route with \\\`revalidateTag\\\`  |

### Webhook se trigger (CMS)

\\\`\\\`\\\`jsx
// app/api/revalidate/route.ts
import { revalidateTag } from 'next/cache';
import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  const secret = req.headers.get('x-webhook-secret');
  if (secret !== process.env.WEBHOOK_SECRET) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { type, slug } = await req.json();
  if (type === 'post') {
    revalidateTag('posts');
    revalidateTag(\\\`post-\\\${slug}\\\`);
  }

  return NextResponse.json({ revalidated: true });
}
\\\`\\\`\\\`

### Combine with time-based ISR

Best pattern: **long ISR window + on-demand bumping**.

\\\`\\\`\\\`jsx
await fetch(url, {
  next: {
    revalidate: 3600,        // fallback: refresh every 1 hour anyway
    tags: ['posts'],         // or earlier on actual change
  },
});
\\\`\\\`\\\`

Isse webhook fail bhi ho jaaye to eventually fresh ho hi jaayega.

### Mistakes

- ❌ **Webhook secret miss** — anyone can hammer your origin by calling revalidate repeatedly
- ❌ \\\`revalidatePath('/blog/*')\\\` — wildcards work NAHI karte, specific path ya tag use karo
- ❌ Client component me \\\`revalidateTag\\\` import karna — server-only
- ❌ Expectation ki \\\`revalidate*\\\` call karte hi HTML rebuild ho — nope, next visitor trigger karega rebuild`,
    example: `// ========== 1. Tag-based fetches ==========
// app/blog/page.tsx
export default async function Blog() {
  const posts = await fetch('https://cms.example.com/posts', {
    next: { tags: ['posts'] },
  }).then(r => r.json());
  return <ul>{posts.map(p => <li key={p.id}>{p.title}</li>)}</ul>;
}

// app/blog/[slug]/page.tsx
export default async function Post({ params }: { params: { slug: string } }) {
  const post = await fetch(\\\`https://cms.example.com/posts/\\\${params.slug}\\\`, {
    next: { tags: ['posts', \\\`post-\\\${params.slug}\\\`] },
  }).then(r => r.json());
  return <article><h1>{post.title}</h1><p>{post.body}</p></article>;
}

// ========== 2. Server Action (form submit) ==========
// app/blog/new/actions.ts
'use server';
import { revalidateTag } from 'next/cache';
import { redirect } from 'next/navigation';

export async function createPost(formData: FormData) {
  const post = await db.post.create({
    data: {
      title: String(formData.get('title')),
      body: String(formData.get('body')),
    },
  });
  revalidateTag('posts');   // list page re-fetches on next visit
  redirect(\\\`/blog/\\\${post.slug}\\\`);
}

// ========== 3. Webhook endpoint (from CMS) ==========
// app/api/webhook/cms/route.ts
import { revalidateTag, revalidatePath } from 'next/cache';
import { NextResponse } from 'next/server';
import crypto from 'crypto';

export async function POST(req: Request) {
  // Verify secret
  const body = await req.text();
  const signature = req.headers.get('x-signature') ?? '';
  const expected = crypto
    .createHmac('sha256', process.env.WEBHOOK_SECRET!)
    .update(body)
    .digest('hex');
  if (signature !== expected) {
    return NextResponse.json({ error: 'Invalid signature' }, { status: 401 });
  }

  const payload = JSON.parse(body);
  switch (payload.event) {
    case 'post.published':
    case 'post.updated':
      revalidateTag('posts');
      revalidateTag(\\\`post-\\\${payload.slug}\\\`);
      revalidatePath(\\\`/blog/\\\${payload.slug}\\\`);
      break;
    case 'category.updated':
      revalidateTag('categories');
      break;
  }

  return NextResponse.json({ revalidated: true, event: payload.event });
}

// ========== 4. Admin dashboard action ==========
// app/admin/products/[id]/edit/actions.ts
'use server';
import { revalidateTag, revalidatePath } from 'next/cache';

export async function updateProduct(id: string, formData: FormData) {
  await db.product.update({
    where: { id },
    data: {
      name: String(formData.get('name')),
      price: Number(formData.get('price')),
    },
  });

  revalidateTag('products');              // product list re-fetches
  revalidateTag(\\\`product-\\\${id}\\\`);         // this specific product
  revalidatePath(\\\`/products/\\\${id}\\\`);      // SSR page
  revalidatePath('/products', 'page');    // list page
}

// ========== 5. Nightly cron job ==========
// app/api/cron/refresh-stats/route.ts
import { revalidateTag } from 'next/cache';
import { NextResponse } from 'next/server';

export async function GET(req: Request) {
  if (req.headers.get('authorization') !== \\\`Bearer \\\${process.env.CRON_SECRET}\\\`) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  // Trigger re-build of cached stats pages
  revalidateTag('stats');
  revalidateTag('leaderboard');

  return NextResponse.json({ revalidated: true, at: Date.now() });
}

// ========== Combine ISR + on-demand ==========
await fetch(url, {
  next: {
    revalidate: 3600,     // fallback: every hour anyway
    tags: ['posts'],       // but earlier on explicit change
  },
});
`,
  },
  {
    question: "How would you protect a route that requires authentication in Next.js?",
    difficulty: 'Hard',
    answer: `Protecting routes = server-side verification **before** sensitive content renders. Several layers:

**Layer 1 — Middleware (first line of defense)**
\`\`\`tsx
// middleware.ts
import { NextResponse, type NextRequest } from 'next/server';
export function middleware(req: NextRequest) {
  const token = req.cookies.get('session')?.value;
  if (req.nextUrl.pathname.startsWith('/dashboard') && !token) {
    const url = new URL('/login', req.url);
    url.searchParams.set('from', req.nextUrl.pathname);
    return NextResponse.redirect(url);
  }
  return NextResponse.next();
}
export const config = { matcher: ['/dashboard/:path*', '/admin/:path*'] };
\`\`\`
- Runs on edge, per-request.
- Great for coarse "logged in" checks via cookie presence.
- **Doesn't fully verify the token** — JWT signature check etc. happens in route.

**Layer 2 — Server Component auth check**
\`\`\`tsx
// app/dashboard/page.tsx
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { verifySession } from '@/lib/auth';
export default async function Dashboard() {
  const token = cookies().get('session')?.value;
  const user = token ? await verifySession(token) : null;
  if (!user) redirect('/login');
  return <h1>Welcome {user.name}</h1>;
}
\`\`\`
- Full verification (JWT signature, DB lookup).
- \`redirect()\` happens before any secret data is rendered.

**Layer 3 — Route handlers / Server Actions**
- Every endpoint should re-verify the session (never trust the client).

**Layer 4 — Row-level DB checks**
- \`WHERE user_id = \$sessionUserId\` on every query. Prevents one user reading another's data even if IDs leak.

**Common patterns**:
- Store session cookie as **HttpOnly + Secure + SameSite=Lax** to block JS access + XSS.
- Keep the actual JWT/session id server-side; client gets an opaque cookie only.
- Use libraries (NextAuth/Auth.js, Clerk, Lucia) rather than rolling your own.
- For role-based access: re-check \`user.role === 'admin'\` in Server Components, not just middleware.`,
    hinglish: `### Multi-layer approach zaroori hai

Ek layer trust nahi karna chahiye. Hamesha "defense in depth".

**Layer 1 — Middleware**: fast first check (cookie presence)
\\\`\\\`\\\`jsx
// middleware.ts
export function middleware(req) {
  const token = req.cookies.get('session')?.value;
  if (req.nextUrl.pathname.startsWith('/dashboard') && !token) {
    return NextResponse.redirect(new URL('/login', req.url));
  }
}
export const config = { matcher: ['/dashboard/:path*'] };
\\\`\\\`\\\`

Middleware **sirf cookie exist hai** check karta hai — JWT signature verify nahi karti (edge runtime me heavy crypto slow).

**Layer 2 — Server Component**: full verification
\\\`\\\`\\\`jsx
// app/dashboard/page.tsx
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

export default async function Dashboard() {
  const token = cookies().get('session')?.value;
  const user = token ? await verifySession(token) : null;  // JWT verify + DB lookup
  if (!user) redirect('/login');
  return <h1>Welcome {user.name}</h1>;
}
\\\`\\\`\\\`

**Layer 3 — API endpoints**: har handler me re-verify
\\\`\\\`\\\`jsx
// app/api/user-data/route.ts
export async function GET(req: Request) {
  const user = await getSessionUser();
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const data = await db.item.findMany({ where: { userId: user.id } }); // row-level check!
  return NextResponse.json(data);
}
\\\`\\\`\\\`

**Layer 4 — Database**: har query me \\\`WHERE user_id = ?\\\` lagao. Isse ek user dusre ka data kabhi nahi dekh paayega even if ID leak ho.

### Cookie best practices

\\\`\\\`\\\`js
cookies().set('session', token, {
  httpOnly: true,     // JS access NAHI (XSS protection)
  secure: true,       // sirf HTTPS pe
  sameSite: 'lax',    // CSRF protection
  maxAge: 60 * 60 * 24 * 7,  // 7 days
  path: '/',
});
\\\`\\\`\\\`

### Library use karo

Rolling your own auth tough hai (session management, token rotation, CSRF, OAuth). Use:
- **NextAuth (Auth.js)** — most popular, OAuth + credentials
- **Clerk** — managed service, drop-in
- **Lucia** — minimal, self-hosted, type-safe
- **Supabase Auth** — if using Supabase DB

### Role-based access

\\\`\\\`\\\`jsx
// app/admin/layout.tsx
import { redirect } from 'next/navigation';

export default async function AdminLayout({ children }) {
  const user = await getSessionUser();
  if (!user) redirect('/login');
  if (user.role !== 'admin') redirect('/');
  return <>{children}</>;
}
\\\`\\\`\\\`

### Mistakes

- ❌ Sirf middleware pe depend karna — full verification Server Component me hona chahiye
- ❌ \\\`localStorage\\\` me JWT store karna — XSS se churaya ja sakta hai (use httpOnly cookie)
- ❌ Client-side \\\`if (!isLoggedIn) router.push('/login')\\\` — user ko sensitive data flash ho sakta hai
- ❌ Row-level checks skip — "admin user" ke paas pura data access
- ❌ \\\`sameSite: 'none'\\\` without reason — CSRF vulnerability`,
    example: `// ========== 1. Middleware (first line) ==========
// middleware.ts
import { NextResponse, type NextRequest } from 'next/server';

export function middleware(req: NextRequest) {
  const token = req.cookies.get('session')?.value;
  const { pathname } = req.nextUrl;

  // Protected paths
  if (pathname.startsWith('/dashboard') || pathname.startsWith('/admin')) {
    if (!token) {
      const loginUrl = new URL('/login', req.url);
      loginUrl.searchParams.set('from', pathname);
      return NextResponse.redirect(loginUrl);
    }
  }

  // Already logged in? Kick off /login
  if (pathname === '/login' && token) {
    return NextResponse.redirect(new URL('/dashboard', req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/dashboard/:path*', '/admin/:path*', '/login'],
};

// ========== 2. Session verification helper ==========
// lib/auth.ts
import { cookies } from 'next/headers';
import { jwtVerify } from 'jose';
import 'server-only';

const secret = new TextEncoder().encode(process.env.JWT_SECRET);

export async function getSessionUser() {
  const token = cookies().get('session')?.value;
  if (!token) return null;

  try {
    const { payload } = await jwtVerify(token, secret);
    const user = await db.user.findUnique({
      where: { id: payload.sub as string },
      select: { id: true, name: true, email: true, role: true },
    });
    return user;
  } catch {
    return null;
  }
}

// ========== 3. Server Component full check ==========
// app/dashboard/page.tsx
import { redirect } from 'next/navigation';
import { getSessionUser } from '@/lib/auth';

export default async function Dashboard() {
  const user = await getSessionUser();
  if (!user) redirect('/login?from=/dashboard');
  return <h1>Welcome {user.name}</h1>;
}

// ========== 4. Admin-only layout (role check) ==========
// app/admin/layout.tsx
import { redirect } from 'next/navigation';
import { getSessionUser } from '@/lib/auth';

export default async function AdminLayout({ children }) {
  const user = await getSessionUser();
  if (!user) redirect('/login');
  if (user.role !== 'admin') redirect('/');  // forbidden → home
  return <>{children}</>;
}

// ========== 5. Route handler re-verify ==========
// app/api/me/items/route.ts
import { NextResponse } from 'next/server';
import { getSessionUser } from '@/lib/auth';

export async function GET() {
  const user = await getSessionUser();
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  // Row-level filter — critical
  const items = await db.item.findMany({
    where: { userId: user.id },
  });
  return NextResponse.json(items);
}

export async function DELETE(req: Request) {
  const user = await getSessionUser();
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const { id } = await req.json();
  // Ensure the user owns the item before deleting
  const item = await db.item.findUnique({ where: { id } });
  if (!item || item.userId !== user.id) {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  }
  await db.item.delete({ where: { id } });
  return NextResponse.json({ ok: true });
}

// ========== 6. Setting the session cookie (login) ==========
// app/api/login/route.ts
import { NextResponse } from 'next/server';
import { SignJWT } from 'jose';

export async function POST(req: Request) {
  const { email, password } = await req.json();
  const user = await verifyPassword(email, password);
  if (!user) return NextResponse.json({ error: 'Invalid' }, { status: 401 });

  const token = await new SignJWT({ sub: user.id })
    .setProtectedHeader({ alg: 'HS256' })
    .setExpirationTime('7d')
    .sign(new TextEncoder().encode(process.env.JWT_SECRET));

  const res = NextResponse.json({ ok: true });
  res.cookies.set('session', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 60 * 60 * 24 * 7,
    path: '/',
  });
  return res;
}

// ========== 7. Logout ==========
// app/api/logout/route.ts
export async function POST() {
  const res = NextResponse.json({ ok: true });
  res.cookies.set('session', '', { maxAge: 0, path: '/' });
  return res;
}
`,
  },
  {
    question: "What is NextAuth (Auth.js) and what does it give you in a Next.js app?",
    difficulty: 'Medium',
    answer: `**NextAuth** (rebranded as **Auth.js** v5) is the most popular authentication library for Next.js. It handles the hard parts of auth so you don't roll your own crypto, session, and OAuth flows.

**What you get**:
- **OAuth providers** (Google, GitHub, Apple, Discord, 50+ built-in) — just configure client ID/secret.
- **Credentials provider** — email/password with your own verify function.
- **Email magic links** — passwordless.
- **Sessions** — JWT or database-backed; session cookie handled for you.
- **Callbacks** — hooks into sign-in, session, JWT creation to add custom claims.
- **Adapters** — persist sessions/users to Prisma, Drizzle, MongoDB, Supabase, DynamoDB, etc.
- **CSRF protection** built in.

**Basic setup (App Router, Auth.js v5)**:
\`\`\`ts
// auth.ts (project root)
import NextAuth from 'next-auth';
import Google from 'next-auth/providers/google';

export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [Google],
  callbacks: {
    async session({ session, token }) {
      session.user.id = token.sub!;
      return session;
    },
  },
});

// app/api/auth/[...nextauth]/route.ts
export { GET, POST } from '@/auth';
\`\`\`

**Usage in Server Components**:
\`\`\`ts
import { auth } from '@/auth';
export default async function Page() {
  const session = await auth();
  if (!session?.user) redirect('/login');
  return <p>Hi {session.user.name}</p>;
}
\`\`\`

**In Client Components**: wrap in \`<SessionProvider>\`, then \`useSession()\`.

**Tradeoffs**:
- Pros: battle-tested, free, flexible, supports many providers.
- Cons: config is verbose, docs can lag behind releases, some patterns (like credentials provider) are intentionally restrictive.

**Alternatives**: Clerk (managed, best DX, paid at scale), Supabase Auth, Lucia (minimal, self-hosted), Auth0.`,
    hinglish: `### Kya hai NextAuth?

Next.js ke liye **sabse popular auth library**. OAuth providers (Google, GitHub), email magic links, credentials — sab handle karta hai. Khud JWT, sessions, cookies manage karne ki jhanjhat se bachata hai.

### Setup (Auth.js v5, App Router)

1. Install:
\\\`\\\`\\\`bash
npm install next-auth@beta
\\\`\\\`\\\`

2. Config file:
\\\`\\\`\\\`ts
// auth.ts (root me)
import NextAuth from 'next-auth';
import Google from 'next-auth/providers/google';
import GitHub from 'next-auth/providers/github';

export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [Google, GitHub],
  pages: {
    signIn: '/login',
  },
  callbacks: {
    async session({ session, token }) {
      session.user.id = token.sub!;
      return session;
    },
  },
});
\\\`\\\`\\\`

3. API route:
\\\`\\\`\\\`ts
// app/api/auth/[...nextauth]/route.ts
export { GET, POST } from '@/auth';
\\\`\\\`\\\`

4. Env vars:
\\\`\\\`\\\`bash
AUTH_SECRET=some-random-long-string
AUTH_GOOGLE_ID=xxx
AUTH_GOOGLE_SECRET=yyy
\\\`\\\`\\\`

### Server Component me check

\\\`\\\`\\\`jsx
import { auth } from '@/auth';
import { redirect } from 'next/navigation';

export default async function Dashboard() {
  const session = await auth();
  if (!session?.user) redirect('/login');
  return <h1>Hi {session.user.name}</h1>;
}
\\\`\\\`\\\`

### Client Component me check

\\\`\\\`\\\`jsx
'use client';
import { useSession, signIn, signOut } from 'next-auth/react';

export function UserMenu() {
  const { data: session, status } = useSession();
  if (status === 'loading') return <p>...</p>;
  if (!session) return <button onClick={() => signIn()}>Sign in</button>;
  return <button onClick={() => signOut()}>Sign out ({session.user.name})</button>;
}
\\\`\\\`\\\`

**Note**: Client Components me \\\`useSession\\\` use karne ke liye provider wrap karna padta hai:
\\\`\\\`\\\`jsx
// app/providers.tsx
'use client';
import { SessionProvider } from 'next-auth/react';
export function Providers({ children }) {
  return <SessionProvider>{children}</SessionProvider>;
}
\\\`\\\`\\\`

### Database adapter — persist users

\\\`\\\`\\\`ts
import { PrismaAdapter } from '@auth/prisma-adapter';
import { prisma } from '@/lib/db';

export const { handlers, auth } = NextAuth({
  adapter: PrismaAdapter(prisma),
  providers: [...],
});
\\\`\\\`\\\`

### Benefits vs rolling your own

| Feature                     | Roll your own          | NextAuth           |
|-----------------------------|------------------------|---------------------|
| OAuth flow                  | 100+ lines each provider| 2-line config      |
| CSRF tokens                 | Manual                 | Built-in           |
| Session cookie security     | Easy to misconfig      | Secure defaults    |
| JWT signing / rotation      | Manual + bugs likely   | Handled            |
| Magic link email            | SMTP setup + crypto    | Just config        |

### Alternatives

- **Clerk** — managed service, best DX, paid at scale
- **Supabase Auth** — if Supabase DB
- **Lucia** — minimal, type-safe, DIY
- **Auth0** — enterprise

### Mistakes

- ❌ \\\`AUTH_SECRET\\\` set nahi — JWT sign/verify fail
- ❌ Server me \\\`getServerSession\\\` import karna par Client me \\\`useSession\\\` — separate imports, confusing
- ❌ Client me "sensitive" logic session pe depend karna — session browser me manipulated ho sakti hai
- ❌ Custom credentials provider me password hashing bhool jaana`,
    example: `// ========== 1. Config (Auth.js v5) ==========
// auth.ts
import NextAuth from 'next-auth';
import Google from 'next-auth/providers/google';
import Credentials from 'next-auth/providers/credentials';
import { PrismaAdapter } from '@auth/prisma-adapter';
import { prisma } from '@/lib/db';
import bcrypt from 'bcrypt';

export const { handlers, auth, signIn, signOut } = NextAuth({
  adapter: PrismaAdapter(prisma),
  session: { strategy: 'jwt' },
  pages: { signIn: '/login' },
  providers: [
    Google({
      clientId: process.env.AUTH_GOOGLE_ID,
      clientSecret: process.env.AUTH_GOOGLE_SECRET,
    }),
    Credentials({
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(creds) {
        const user = await prisma.user.findUnique({
          where: { email: creds?.email as string },
        });
        if (!user || !(await bcrypt.compare(creds!.password as string, user.passwordHash))) {
          return null;
        }
        return { id: user.id, name: user.name, email: user.email };
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.sub = user.id;
        token.role = (user as any).role ?? 'user';
      }
      return token;
    },
    async session({ session, token }) {
      session.user.id = token.sub!;
      (session.user as any).role = token.role;
      return session;
    },
  },
});

// ========== 2. API route ==========
// app/api/auth/[...nextauth]/route.ts
export { GET, POST } from '@/auth';

// ========== 3. Middleware (protect routes) ==========
// middleware.ts
export { auth as middleware } from '@/auth';
export const config = { matcher: ['/dashboard/:path*', '/admin/:path*'] };
// NextAuth's auth() middleware redirects unauthenticated users to the signIn page

// ========== 4. Server Component usage ==========
// app/dashboard/page.tsx
import { auth } from '@/auth';
import { redirect } from 'next/navigation';

export default async function Dashboard() {
  const session = await auth();
  if (!session?.user) redirect('/login');
  return (
    <div>
      <h1>Welcome {session.user.name}</h1>
      <p>Role: {(session.user as any).role}</p>
    </div>
  );
}

// ========== 5. Client Component usage ==========
// app/components/UserMenu.tsx
'use client';
import { useSession, signIn, signOut } from 'next-auth/react';

export function UserMenu() {
  const { data: session, status } = useSession();
  if (status === 'loading') return <span>...</span>;
  if (!session) {
    return (
      <>
        <button onClick={() => signIn('google')}>Sign in with Google</button>
        <button onClick={() => signIn('github')}>Sign in with GitHub</button>
      </>
    );
  }
  return (
    <>
      <span>{session.user?.name}</span>
      <button onClick={() => signOut({ callbackUrl: '/' })}>Sign out</button>
    </>
  );
}

// app/providers.tsx
'use client';
import { SessionProvider } from 'next-auth/react';
export function Providers({ children }: { children: React.ReactNode }) {
  return <SessionProvider>{children}</SessionProvider>;
}

// app/layout.tsx — wrap
import { Providers } from './providers';
export default function RootLayout({ children }) {
  return (
    <html><body>
      <Providers>{children}</Providers>
    </body></html>
  );
}

// ========== 6. Server Action using session ==========
// app/posts/actions.ts
'use server';
import { auth } from '@/auth';

export async function createPost(formData: FormData) {
  const session = await auth();
  if (!session?.user) throw new Error('Unauthorized');

  await db.post.create({
    data: {
      title: String(formData.get('title')),
      authorId: session.user.id,
    },
  });
}

// ========== 7. Role-based admin check ==========
// app/admin/layout.tsx
import { auth } from '@/auth';
import { redirect } from 'next/navigation';

export default async function AdminLayout({ children }) {
  const session = await auth();
  if (!session?.user) redirect('/login');
  if ((session.user as any).role !== 'admin') redirect('/');
  return <>{children}</>;
}
`,
  },
  {
    question: "What are common security mistakes with secrets and API keys in Next.js apps?",
    difficulty: 'Medium',
    answer: `**Top security mistakes**:

**1. Using \`NEXT_PUBLIC_\` for secrets**
- Anything prefixed \`NEXT_PUBLIC_\` is **inlined into the client bundle** at build time → visible in DevTools, GitHub, etc.
- \`NEXT_PUBLIC_STRIPE_SECRET_KEY\` → ❌ leaked forever.
- Only **publishable** keys go in \`NEXT_PUBLIC_\` (Stripe publishable pk_*, Google Analytics ID, public Sentry DSN).

**2. Calling third-party APIs directly from the browser with secret keys**
- Browser \`fetch('https://api.openai.com', { headers: { Authorization: 'Bearer sk-live-xxx' } })\` → user sees the key in Network tab.
- **Fix**: route through your own Route Handler → server adds the secret → forwards response.

**3. Importing server modules into Client Components**
- Importing a DB client, ORM, or secret config into a file marked \`'use client'\` (or imported by one) can leak code.
- **Fix**: use \`import 'server-only'\` — build fails if the module ends up in the client bundle.

**4. Storing secrets in \`next.config.js\` \`env\`**
- Anything in \`env: { FOO: '...' }\` is inlined at build time, accessible from the client bundle. Use \`.env.local\` instead.

**5. Logging secrets**
- \`console.log(process.env)\` in a Server Component → leaks via Vercel logs.
- \`console.log(req.headers)\` can leak Authorization headers.

**6. Checking in \`.env.local\` / credentials**
- Add to \`.gitignore\` from day one. Use \`.env.example\` for documentation (keys only, no values).

**7. Hardcoding API keys in source**
- \`const KEY = 'sk-live-xxx'\` → committed to git forever, searchable.

**8. Not rotating leaked secrets**
- Once leaked, revoke and reissue — removing from code/git history isn't enough since caches/mirrors exist.

**9. Trusting client-sent data**
- \`fetch('/api/charge', { body: JSON.stringify({ amount: req.body.amount }) })\` → user can send any amount. Always validate server-side.

**10. Weak cookie attributes**
- Session cookies without \`HttpOnly\`, \`Secure\`, \`SameSite\` are vulnerable to XSS theft and CSRF.`,
    hinglish: `### Top mistakes (bada risk)

**1. \\\`NEXT_PUBLIC_\\\` me secret daalna** ❌

\\\`NEXT_PUBLIC_\\\` prefix wali vars **browser bundle me inline** ho jaati hain. DevTools kholo — dikh gayi.

\\\`\\\`\\\`bash
# ❌ GALAT — ye sabko dikh raha hai
NEXT_PUBLIC_STRIPE_SECRET_KEY=sk_live_xxx
NEXT_PUBLIC_OPENAI_KEY=sk-xxx
NEXT_PUBLIC_DATABASE_PASSWORD=pass123

# ✓ SAHI — sirf server pe
STRIPE_SECRET_KEY=sk_live_xxx
OPENAI_KEY=sk-xxx
DATABASE_URL=postgres://...

# ✓ Public values OK with NEXT_PUBLIC_ prefix
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_live_xxx
NEXT_PUBLIC_GOOGLE_ANALYTICS_ID=G-XXXXX
\\\`\\\`\\\`

**2. Browser se 3rd party API call karna with secret**

\\\`\\\`\\\`jsx
// ❌ WRONG — key Network tab me dikh jayegi
'use client';
async function askAI(q) {
  return fetch('https://api.openai.com/v1/chat', {
    headers: { Authorization: \\\`Bearer \\\${process.env.NEXT_PUBLIC_OPENAI_KEY}\\\` },
    body: JSON.stringify({ q }),
  });
}

// ✓ RIGHT — tumhari API route proxy karti hai
// Client:
async function askAI(q) {
  return fetch('/api/ai', { method: 'POST', body: JSON.stringify({ q }) });
}

// Server (app/api/ai/route.ts):
export async function POST(req) {
  const { q } = await req.json();
  return fetch('https://api.openai.com/v1/chat', {
    headers: { Authorization: \\\`Bearer \\\${process.env.OPENAI_KEY}\\\` },
    body: JSON.stringify({ q }),
  });
}
\\\`\\\`\\\`

**3. Server-only code Client Component me import**

\\\`\\\`\\\`jsx
// ❌ RISK — db.ts Client me import ho gayi → connection string leaked
// lib/db.ts
import { Pool } from 'pg';
export const pool = new Pool({ connectionString: process.env.DATABASE_URL });

// ✓ Prevent with 'server-only' package
// lib/db.ts
import 'server-only';  // ← build fail agar Client Component import kare
import { Pool } from 'pg';
export const pool = new Pool({ connectionString: process.env.DATABASE_URL });
\\\`\\\`\\\`

**4. Secrets log karna**

\\\`\\\`\\\`jsx
console.log(process.env);  // ❌ all env vars in Vercel logs
console.log(req.headers);   // ❌ Authorization header leak
\\\`\\\`\\\`

**5. \\\`.env.local\\\` git me commit**

\\\`\\\`\\\`
# .gitignore (day 1 se)
.env
.env.local
.env*.local
\\\`\\\`\\\`

Commit kar diya? Secret rotate karo — history remove karna enough nahi (mirrors, caches).

**6. Client se bheje data trust karna**

\\\`\\\`\\\`jsx
// ❌ User amount manipulate kar sakta hai
export async function POST(req) {
  const { amount } = await req.json();
  await stripe.charges.create({ amount });  // user ne 0 bheja to free!
}

// ✓ Server se price lao
export async function POST(req) {
  const { productId } = await req.json();
  const product = await db.product.findUnique({ where: { id: productId } });
  await stripe.charges.create({ amount: product.price });
}
\\\`\\\`\\\`

**7. Cookie attributes miss**

\\\`\\\`\\\`js
cookies().set('session', token, {
  httpOnly: true,     // ← XSS se churane se bachao
  secure: true,       // ← HTTPS only
  sameSite: 'lax',    // ← CSRF protection
});
\\\`\\\`\\\`

### Safe pattern summary

1. Secret = **no \\\`NEXT_PUBLIC_\\\`**, in \\\`.env.local\\\`, \\\`.gitignore\\\` me
2. 3rd party API call = **Route Handler proxy karo**
3. DB/secrets module = **\\\`import 'server-only'\\\`**
4. Validate **har request** server-side
5. Cookies = **HttpOnly, Secure, SameSite**
6. Secrets accidentally commit ho jaye = **rotate immediately**`,
    example: `// ========== GALAT patterns ==========

// ❌ 1. Secret in NEXT_PUBLIC_
// .env.local
// NEXT_PUBLIC_API_KEY=sk_live_abc123   ← VISIBLE to anyone in DevTools

// ❌ 2. Secret in next.config.js
module.exports = {
  env: { API_KEY: 'sk_live_abc123' },  // ← inlined at build time
};

// ❌ 3. Hardcoded in source
const API_KEY = 'sk_live_abc123';       // ← git history forever

// ❌ 4. Browser directly calling 3rd party
'use client';
async function search(q) {
  return fetch('https://api.algolia.com/1/indexes/items/query', {
    headers: { 'X-Algolia-API-Key': 'admin-key-xxx' },  // ← admin key in browser!
    body: JSON.stringify({ query: q }),
  });
}

// ❌ 5. Trust client body
export async function POST(req) {
  const { userId, amount } = await req.json();
  await db.transaction({ userId, amount });  // user forges another user's ID!
}

// ========== SAHI patterns ==========

// ✓ 1. Environment separation
// .env.local (never committed)
// DATABASE_URL=postgres://...
// JWT_SECRET=long-random-string
// STRIPE_SECRET_KEY=sk_live_xxx
// OPENAI_API_KEY=sk-xxx
//
// # Public values
// NEXT_PUBLIC_SITE_URL=https://example.com
// NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_live_xxx  (publishable, not secret)

// ✓ 2. server-only guard
// lib/db.ts
import 'server-only';            // ← build error if imported into client bundle
import { Pool } from 'pg';
export const pool = new Pool({ connectionString: process.env.DATABASE_URL });

// ✓ 3. Proxy third-party APIs through your server
// app/api/ai/route.ts
import { NextResponse } from 'next/server';
import { auth } from '@/auth';

export async function POST(req: Request) {
  const session = await auth();
  if (!session?.user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const { prompt } = await req.json();
  const res = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: \\\`Bearer \\\${process.env.OPENAI_API_KEY}\\\`,  // server-only
    },
    body: JSON.stringify({ model: 'gpt-4', messages: [{ role: 'user', content: prompt }] }),
  });
  return NextResponse.json(await res.json());
}

// Client just calls your proxy:
// fetch('/api/ai', { method: 'POST', body: JSON.stringify({ prompt }) });

// ✓ 4. Validate everything server-side
import { z } from 'zod';
import { auth } from '@/auth';
import { NextResponse } from 'next/server';

const schema = z.object({
  productId: z.string().uuid(),
  quantity: z.number().int().min(1).max(100),
});

export async function POST(req: Request) {
  const session = await auth();
  if (!session?.user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const parsed = schema.safeParse(await req.json());
  if (!parsed.success) {
    return NextResponse.json({ error: 'Invalid input' }, { status: 400 });
  }

  const product = await db.product.findUnique({ where: { id: parsed.data.productId } });
  if (!product) return NextResponse.json({ error: 'Not found' }, { status: 404 });

  // Compute amount server-side from DB, not from client!
  const amount = product.price * parsed.data.quantity;
  await stripe.paymentIntents.create({
    amount,
    currency: 'inr',
    metadata: { userId: session.user.id, productId: product.id },
  });
  return NextResponse.json({ ok: true });
}

// ✓ 5. Safe cookies
import { cookies } from 'next/headers';
cookies().set('session', token, {
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production',
  sameSite: 'lax',
  maxAge: 60 * 60 * 24 * 7,
  path: '/',
});

// ✓ 6. .env.example (commit this, not .env.local)
// # Copy to .env.local and fill in
// DATABASE_URL=
// JWT_SECRET=
// STRIPE_SECRET_KEY=
// NEXT_PUBLIC_SITE_URL=

// ✓ 7. .gitignore
// .env
// .env.local
// .env.*.local
// .env.production
`,
  },
  {
    question: "How can XSS happen in a Next.js app, and what's a safer alternative to dangerouslySetInnerHTML?",
    difficulty: 'Medium',
    answer: `**XSS (Cross-Site Scripting)** = injecting malicious JavaScript into your page that runs in the victim's browser → steals cookies, performs actions as the user, defaces UI.

**How React protects you by default**: JSX escapes everything.
\`\`\`tsx
<div>{userInput}</div>   // "<script>" shows as text, not HTML
\`\`\`

**Where XSS creeps in**:
1. **\`dangerouslySetInnerHTML\`** — bypasses React's escaping entirely. If the HTML includes user content, it runs.
2. **Rendering unvalidated markdown/HTML** from a DB.
3. **Setting \`href\` / \`src\` from user input** — \`javascript:alert(1)\` URLs.
4. **\`eval\`, \`new Function\`** — don't use with user data.
5. **Third-party widgets** that inject unsafe scripts.

**Safer alternatives to \`dangerouslySetInnerHTML\`**:
1. **Just render as text**: \`<div>{html}</div>\` — React escapes.
2. **Server-side sanitize** before setting HTML — use \`DOMPurify\` (via \`isomorphic-dompurify\`) or \`sanitize-html\`.
3. **Use a safe renderer**: for Markdown, use \`react-markdown\` with its safe default; it builds React elements, never raw HTML.
4. **CSP header** — Content-Security-Policy restricts what scripts can run, even if HTML is injected. Set in \`next.config.js\` \`headers()\` or middleware.

**URL safety**: before rendering a user-provided URL, validate the protocol:
\`\`\`tsx
const safe = url.startsWith('https://') || url.startsWith('/');
<a href={safe ? url : '#'}>...</a>
\`\`\`

**CSP example** (strict):
\`\`\`
Content-Security-Policy: default-src 'self'; script-src 'self' 'nonce-xxx'; object-src 'none';
\`\`\``,
    hinglish: `### XSS ka matlab

User-provided content ke through browser me **malicious JS inject** ho jati hai. Example: user ne apna "bio" me \\\`<script>fetch('/api/send-token?t=' + document.cookie)</script>\\\` likha. Jab tum uski bio render karte ho, baaki users ke browser me woh script chalti hai → cookie theft.

### React by default safe hai

\\\`\\\`\\\`jsx
<div>{userBio}</div>
// Agar userBio = "<script>alert('hi')</script>"
// Render hoga as TEXT: &lt;script&gt;alert('hi')&lt;/script&gt;
// Script NAHI chalegi ✓
\\\`\\\`\\\`

React automatically HTML escape karta hai.

### XSS kab hoti hai?

**1. \\\`dangerouslySetInnerHTML\\\`** (naam hi warning)
\\\`\\\`\\\`jsx
<div dangerouslySetInnerHTML={{ __html: userBio }} />
// Ab wo script CHALEGI ❌
\\\`\\\`\\\`

**2. User URL render karna**
\\\`\\\`\\\`jsx
<a href={userUrl}>Click</a>
// Agar userUrl = "javascript:alert('xss')" → click pe XSS
\\\`\\\`\\\`

**3. \\\`eval\\\` / \\\`new Function\\\`** with user data — never do

**4. 3rd party widget** jo untrusted script inject kare

### Safer alternatives

**Option 1 — Plain text (default)**
\\\`\\\`\\\`jsx
<div>{userBio}</div>  // escaped, safe
\\\`\\\`\\\`

**Option 2 — Server-side sanitize**
\\\`\\\`\\\`jsx
import DOMPurify from 'isomorphic-dompurify';

// Server Component
const safe = DOMPurify.sanitize(userBio, {
  ALLOWED_TAGS: ['b', 'i', 'em', 'strong', 'a', 'p'],
  ALLOWED_ATTR: ['href', 'target'],
});
<div dangerouslySetInnerHTML={{ __html: safe }} />
\\\`\\\`\\\`

**Option 3 — Safe Markdown renderer**
\\\`\\\`\\\`jsx
import ReactMarkdown from 'react-markdown';

<ReactMarkdown>{userMarkdown}</ReactMarkdown>
// React elements banata hai, raw HTML nahi — scripts ignore
\\\`\\\`\\\`

**Option 4 — Validate URLs before render**
\\\`\\\`\\\`jsx
function safeHref(url: string) {
  if (!url) return '#';
  if (url.startsWith('/')) return url;
  if (url.startsWith('https://')) return url;
  if (url.startsWith('mailto:')) return url;
  return '#';   // reject everything else, including javascript:
}

<a href={safeHref(userUrl)}>Link</a>
\\\`\\\`\\\`

### CSP header — extra layer

\\\`next.config.js\\\` me security headers set karo. Agar XSS ghus bhi jaye, CSP script ko block kar dega.

\\\`\\\`\\\`js
module.exports = {
  async headers() {
    return [{
      source: '/(.*)',
      headers: [{
        key: 'Content-Security-Policy',
        value: "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline';",
      }],
    }];
  },
};
\\\`\\\`\\\`

### Mistakes

- ❌ User content directly \\\`dangerouslySetInnerHTML\\\` me — classic XSS
- ❌ Client-side DOMPurify use karna without SSR — HTML flash before sanitize
- ❌ Href pe URL validate nahi karna — \\\`javascript:\\\` URLs
- ❌ CSP set but \\\`'unsafe-inline'\\\` script-src me — CSP ka faida gaya`,
    example: `// ========== ❌ WRONG — XSS vulnerable ==========
// app/user/[id]/page.tsx
export default async function UserProfile({ params }) {
  const user = await db.user.findUnique({ where: { id: params.id } });
  return (
    <div>
      {/* ❌ DANGER — user.bio me script hogi to chalegi */}
      <div dangerouslySetInnerHTML={{ __html: user.bio }} />
    </div>
  );
}

// ✓ CORRECT — plain text (default)
export default async function UserProfile({ params }) {
  const user = await db.user.findUnique({ where: { id: params.id } });
  return (
    <div>
      <p>{user.bio}</p>   {/* React escapes */}
    </div>
  );
}

// ========== Markdown — safe renderer ==========
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

export default async function Post({ post }) {
  return (
    <article>
      <h1>{post.title}</h1>
      {/* Safely renders markdown — no raw HTML allowed by default */}
      <ReactMarkdown remarkPlugins={[remarkGfm]}>
        {post.body}
      </ReactMarkdown>
    </article>
  );
}

// ========== Need HTML (e.g. from CMS) — sanitize server-side ==========
import DOMPurify from 'isomorphic-dompurify';

export default async function CmsPage({ slug }) {
  const page = await fetch(\\\`https://cms.example.com/\\\${slug}\\\`).then(r => r.json());
  const safeHtml = DOMPurify.sanitize(page.html, {
    ALLOWED_TAGS: ['p', 'h1', 'h2', 'h3', 'a', 'strong', 'em', 'ul', 'ol', 'li', 'img'],
    ALLOWED_ATTR: ['href', 'target', 'src', 'alt', 'title'],
    ALLOWED_URI_REGEXP: /^(https?:|mailto:|\\/)/,  // block javascript:, data:, etc.
  });
  return <article dangerouslySetInnerHTML={{ __html: safeHtml }} />;
}

// ========== Safe href helper ==========
function safeHref(url: string | null | undefined): string {
  if (!url) return '#';
  const trimmed = url.trim();
  if (trimmed.startsWith('/')) return trimmed;
  if (/^https?:\\/\\//i.test(trimmed)) return trimmed;
  if (trimmed.startsWith('mailto:')) return trimmed;
  return '#';
}

export function ProfileLink({ user }) {
  return <a href={safeHref(user.website)} rel="noopener noreferrer" target="_blank">{user.website}</a>;
}

// ========== CSP header (next.config.js) ==========
module.exports = {
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'Content-Security-Policy',
            value: [
              "default-src 'self'",
              "script-src 'self' 'unsafe-inline' https://www.googletagmanager.com",
              "style-src 'self' 'unsafe-inline'",
              "img-src 'self' data: https://cdn.example.com",
              "font-src 'self'",
              "connect-src 'self' https://api.example.com",
              "frame-ancestors 'none'",
              "base-uri 'self'",
              "object-src 'none'",
            ].join('; '),
          },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        ],
      },
    ];
  },
};

// ========== CSP with nonce (stricter, no 'unsafe-inline') ==========
// middleware.ts
import { NextResponse, type NextRequest } from 'next/server';

export function middleware(req: NextRequest) {
  const nonce = Buffer.from(crypto.randomUUID()).toString('base64');
  const csp = \\\`
    default-src 'self';
    script-src 'self' 'nonce-\\\${nonce}' 'strict-dynamic';
    style-src 'self' 'unsafe-inline';
    img-src 'self' blob: data:;
    object-src 'none';
  \\\`.replace(/\\\\s{2,}/g, ' ').trim();

  const res = NextResponse.next();
  res.headers.set('Content-Security-Policy', csp);
  res.headers.set('x-nonce', nonce);
  return res;
}

// Then in Server Components, read the nonce from headers and apply to inline scripts
// import { headers } from 'next/headers';
// const nonce = headers().get('x-nonce');
// <script nonce={nonce} dangerouslySetInnerHTML={{ __html: '...' }} />
`,
  },
  {
    question: "How would you avoid CORS issues when calling a third-party API from a Next.js frontend?",
    difficulty: 'Medium',
    answer: `**CORS problem**: when browser-side JS on \`site.com\` tries to call \`api.other.com\`, the browser enforces the Same-Origin Policy and blocks the response unless the API returns appropriate \`Access-Control-Allow-Origin\` headers. You can't modify a third-party API, so you work around it.

**The Next.js solution** — **proxy through your own server**:

\`\`\`tsx
// Client — same-origin call
await fetch('/api/weather?city=Delhi');

// app/api/weather/route.ts — server-side proxy
export async function GET(req: Request) {
  const city = new URL(req.url).searchParams.get('city');
  const data = await fetch(\`https://api.weather.com/v1/\${city}\`, {
    headers: { 'X-Api-Key': process.env.WEATHER_KEY! },
  }).then(r => r.json());
  return Response.json(data);
}
\`\`\`

- Browser calls your origin → no CORS.
- Your server calls third party (server-to-server has no CORS).
- Bonus: hides your API key.

**Alternatives**:
1. **\`rewrites\`** in \`next.config.js\` — same effect, config-only (no code), good for simple proxying:
   \`\`\`js
   async rewrites() { return [
     { source: '/api/weather/:c', destination: 'https://api.weather.com/v1/:c' }
   ]; }
   \`\`\`
2. **Fetch in a Server Component** — no CORS because server-side.
3. **Serverless function** — same idea, elsewhere.

**When CORS is acceptable client-side**: the third party has \`Access-Control-Allow-Origin: *\` (public APIs). Even then, prefer server proxy to hide keys and add rate limiting.

**Trade-offs of proxying**:
- Extra network hop → slight latency.
- Your server bears the traffic → monitor and cache.
- Caching: use \`revalidate\` or a CDN in front for hot endpoints.`,
    hinglish: `### CORS ka problem

Browser me \\\`site.com\\\` ka JS \\\`api.other.com\\\` ko call karta hai → **Same-Origin Policy** block karti hai unless API ne \\\`Access-Control-Allow-Origin\\\` header bheji ho.

Tum 3rd party API ko modify nahi kar sakte → workaround chahiye.

### Solution — Server pe proxy

Tumhari Next.js API route 3rd party ko call karegi. Browser sirf tumhari origin ko call karega.

**Client**:
\\\`\\\`\\\`jsx
await fetch('/api/weather?city=Delhi');  // same-origin — no CORS
\\\`\\\`\\\`

**Server** (\\\`app/api/weather/route.ts\\\`):
\\\`\\\`\\\`jsx
export async function GET(req) {
  const city = new URL(req.url).searchParams.get('city');
  const res = await fetch(\\\`https://api.weather.com/v1/\\\${city}\\\`, {
    headers: { 'X-Api-Key': process.env.WEATHER_KEY },
  });
  return Response.json(await res.json());
}
\\\`\\\`\\\`

**Dono fayde**:
1. CORS avoid (server-to-server me CORS nahi hoti)
2. API key browser me nahi (secret safe)

### Alternative — rewrites (no code)

\\\`next.config.js\\\`:
\\\`\\\`\\\`js
module.exports = {
  async rewrites() {
    return [{
      source: '/api/weather/:city',
      destination: 'https://api.weather.com/v1/:city',
    }];
  },
};
\\\`\\\`\\\`

**Client**:
\\\`\\\`\\\`jsx
await fetch('/api/weather/Delhi');
// Browser sees request to /api/weather/Delhi (same origin)
// Next.js transparently forwards to https://api.weather.com/v1/Delhi
\\\`\\\`\\\`

**Trade-off**: rewrites me tum header manipulate nahi kar sakte easily (API key add karna etc.) — simple proxy ke liye theek hai.

### Server Component se fetch — no CORS issue

\\\`\\\`\\\`jsx
// app/weather/page.tsx (Server Component)
export default async function Weather() {
  const data = await fetch('https://api.weather.com/v1/Delhi', {
    headers: { 'X-Api-Key': process.env.WEATHER_KEY },
  }).then(r => r.json());
  return <div>{data.temp}°</div>;
}
// Server-to-server call — CORS applies only in browsers
\\\`\\\`\\\`

### Kab CORS directly use karna theek hai?

Agar 3rd party API publicly \\\`Access-Control-Allow-Origin: *\\\` return karti hai (e.g., CoinGecko). Lekin:
- API key browser me chali jaayegi (agar chahiye)
- Rate limiting tumhare control me nahi
- Analytics / monitoring hard

Isliye production me **hamesha proxy recommended**.

### Trade-offs

| Approach            | Pros                            | Cons                          |
|---------------------|---------------------------------|-------------------------------|
| Route Handler proxy | Full control, hide key, cache   | Extra hop, your server load   |
| \\\`rewrites\\\`         | Zero code, transparent          | No header manipulation        |
| Server Component    | Natural, no proxy needed        | Only for server-rendered data |
| Public API, CORS OK | Simplest                        | Key exposed, no control       |

### Mistakes

- ❌ CORS error dekh ke "tumhari API me CORS add karo" solution — agar tumhari API nahi hai to possible hi nahi
- ❌ \\\`mode: 'no-cors'\\\` fetch me use karna — response "opaque" ho jaata hai, data nahi mil sakti
- ❌ Browser extension CORS disable karna — "mera dev me chal raha hai" but user ke browser me nahi`,
    example: `// ========== 1. Route Handler proxy (recommended) ==========
// Client (Client Component)
'use client';
import { useState } from 'react';

export function WeatherWidget() {
  const [data, setData] = useState(null);
  async function load() {
    const res = await fetch('/api/weather?city=Delhi');  // same origin — no CORS
    setData(await res.json());
  }
  return (
    <>
      <button onClick={load}>Get weather</button>
      {data && <div>{data.temp}°</div>}
    </>
  );
}

// Server — app/api/weather/route.ts
import { NextResponse } from 'next/server';

export async function GET(req: Request) {
  const city = new URL(req.url).searchParams.get('city');
  if (!city) return NextResponse.json({ error: 'city required' }, { status: 400 });

  // Server-to-server call — no CORS, API key stays here
  const res = await fetch(\\\`https://api.weather.com/v1/\\\${city}\\\`, {
    headers: { 'X-Api-Key': process.env.WEATHER_API_KEY! },
    next: { revalidate: 300 },  // cache 5 min
  });

  if (!res.ok) {
    return NextResponse.json({ error: 'Upstream failed' }, { status: res.status });
  }

  return NextResponse.json(await res.json());
}

// ========== 2. rewrites (simplest, no code) ==========
// next.config.js
module.exports = {
  async rewrites() {
    return [
      {
        source: '/api/github/:path*',
        destination: 'https://api.github.com/:path*',
      },
      {
        source: '/api/weather/:city',
        destination: 'https://api.weather.com/v1/:city',
      },
    ];
  },
};

// Client
await fetch('/api/github/users/anurudh');  // same origin, forwarded by Next.js

// ========== 3. Server Component — no CORS at all ==========
// app/weather/page.tsx
export default async function WeatherPage() {
  const data = await fetch('https://api.weather.com/v1/Delhi', {
    headers: { 'X-Api-Key': process.env.WEATHER_API_KEY! },
    next: { revalidate: 300 },
  }).then(r => r.json());

  return <div>Delhi: {data.temp}° {data.condition}</div>;
}

// ========== 4. Proxy that also does auth / rate limit / caching ==========
// app/api/gpt/route.ts
import { NextResponse } from 'next/server';
import { auth } from '@/auth';
import { ratelimit } from '@/lib/ratelimit';

export async function POST(req: Request) {
  const session = await auth();
  if (!session?.user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  // Per-user rate limit
  const { success } = await ratelimit.limit(session.user.id);
  if (!success) return NextResponse.json({ error: 'Too many requests' }, { status: 429 });

  const { prompt } = await req.json();

  // Proxy to OpenAI — key hidden, add auth, enforce limits
  const res = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: \\\`Bearer \\\${process.env.OPENAI_API_KEY}\\\`,
    },
    body: JSON.stringify({ model: 'gpt-4', messages: [{ role: 'user', content: prompt }] }),
  });

  return NextResponse.json(await res.json());
}

// Client just calls /api/gpt — no OpenAI key in browser, no CORS, rate-limited.

// ========== Common WRONG attempts ==========

// ❌ 'no-cors' hides the problem, response is opaque (unusable)
await fetch('https://api.weather.com/...', { mode: 'no-cors' });
// → You get a response but can't read it ✗

// ❌ Add CORS headers on YOUR OWN API — does nothing for the 3rd party's response
// Access-Control-Allow-Origin on your route doesn't help a browser call a different origin

// ❌ Browser extension disabling CORS during dev
// Works for you, but real users still get blocked ✗
`,
  },
{
    question: "How do you handle CORS in your own Next.js API if clients from another origin need access?",
    difficulty: 'Hard',
    answer: `When **your Next.js API** is consumed by clients on **different origins** (another SPA, a mobile web app, a partner's domain), you need to send CORS response headers yourself.

**Required headers for a successful CORS response**:
- \`Access-Control-Allow-Origin\` — specific origin (preferred) or \`*\`.
- \`Access-Control-Allow-Methods\` — allowed verbs (\`GET, POST, PUT, DELETE, OPTIONS\`).
- \`Access-Control-Allow-Headers\` — custom request headers your API accepts.
- \`Access-Control-Allow-Credentials: true\` — needed if cookies are sent. **Cannot** combine with \`Allow-Origin: *\`.
- \`Access-Control-Max-Age\` — how long preflight can be cached (seconds).

**Preflight (\`OPTIONS\`)** — browsers send an OPTIONS request first for "non-simple" requests (e.g., with custom headers, non-GET/POST, JSON body on POST). You must respond with CORS headers and status 204.

**App Router pattern** — handle in middleware (global) or per route:

\`\`\`ts
// app/api/public/route.ts
import { NextResponse } from 'next/server';

const ALLOWED = new Set(['https://partner-site.com', 'https://another.com']);

function cors(res: NextResponse, origin: string | null) {
  if (origin && ALLOWED.has(origin)) {
    res.headers.set('Access-Control-Allow-Origin', origin);
    res.headers.set('Access-Control-Allow-Credentials', 'true');
    res.headers.set('Vary', 'Origin');   // for caches
  }
  res.headers.set('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.headers.set('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  return res;
}

export async function OPTIONS(req: Request) {
  return cors(new NextResponse(null, { status: 204 }), req.headers.get('origin'));
}

export async function GET(req: Request) {
  const data = await db.something.findMany();
  return cors(NextResponse.json(data), req.headers.get('origin'));
}
\`\`\`

**Best practices**:
- **Whitelist specific origins** — never \`*\` for authenticated APIs.
- **Don't \`*\` with credentials** — browsers reject this combination.
- **Set \`Vary: Origin\`** so CDNs don't serve the wrong origin's cached response.
- **Only allow the headers/methods you actually need** — tighter CORS = better security.
- **For public APIs** (no auth, no cookies), \`*\` is acceptable but still prefer explicit list.`,
    hinglish: `### Idea

Tumhari Next.js API ko koi aur domain se call ho rahi hai (mobile app, partner site) → **browser block karega** unless tum CORS headers bhejte ho.

### Zaroori headers

| Header                                    | Kaam                                       |
|-------------------------------------------|--------------------------------------------|
| \\\`Access-Control-Allow-Origin\\\`             | Specific origin ya \\\`*\\\`                     |
| \\\`Access-Control-Allow-Methods\\\`            | Konse HTTP verbs allowed                   |
| \\\`Access-Control-Allow-Headers\\\`            | Konse custom request headers allow karne   |
| \\\`Access-Control-Allow-Credentials: true\\\`  | Agar cookies send ho rahi — but \\\`*\\\` ke saath NAHI |
| \\\`Access-Control-Max-Age\\\`                  | Preflight cache seconds                    |

### Preflight (OPTIONS)

Browser "non-simple" requests (custom headers, JSON POST) ke pehle \\\`OPTIONS\\\` request bhejta hai. Tumhe reply karna padta hai 204 + CORS headers.

### Pattern — per-route

\\\`\\\`\\\`ts
// app/api/public/items/route.ts
import { NextResponse } from 'next/server';

const ALLOWED_ORIGINS = ['https://partner.com', 'https://mobile.app.com'];

function withCors(res: NextResponse, origin: string | null) {
  if (origin && ALLOWED_ORIGINS.includes(origin)) {
    res.headers.set('Access-Control-Allow-Origin', origin);
    res.headers.set('Access-Control-Allow-Credentials', 'true');
    res.headers.set('Vary', 'Origin');
  }
  res.headers.set('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.headers.set('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  return res;
}

// Preflight handler
export async function OPTIONS(req: Request) {
  return withCors(new NextResponse(null, { status: 204 }), req.headers.get('origin'));
}

// Actual handler
export async function GET(req: Request) {
  const items = await db.item.findMany();
  return withCors(NextResponse.json(items), req.headers.get('origin'));
}
\\\`\\\`\\\`

### Global pattern — middleware

Agar bahut API routes hain, middleware me ek jagah handle karo:

\\\`\\\`\\\`ts
// middleware.ts
import { NextResponse, type NextRequest } from 'next/server';

const ALLOWED = ['https://partner.com'];

export function middleware(req: NextRequest) {
  if (!req.nextUrl.pathname.startsWith('/api/public')) {
    return NextResponse.next();
  }
  const origin = req.headers.get('origin');
  const allowed = origin && ALLOWED.includes(origin);

  // Preflight
  if (req.method === 'OPTIONS') {
    return new NextResponse(null, {
      status: 204,
      headers: {
        ...(allowed && { 'Access-Control-Allow-Origin': origin, 'Access-Control-Allow-Credentials': 'true' }),
        'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type, Authorization',
        'Access-Control-Max-Age': '86400',
        'Vary': 'Origin',
      },
    });
  }

  const res = NextResponse.next();
  if (allowed) {
    res.headers.set('Access-Control-Allow-Origin', origin!);
    res.headers.set('Access-Control-Allow-Credentials', 'true');
    res.headers.set('Vary', 'Origin');
  }
  return res;
}

export const config = { matcher: '/api/public/:path*' };
\\\`\\\`\\\`

### Best practices

1. **Whitelist specific origins** — production me \\\`*\\\` kabhi nahi (agar auth hai)
2. **\\\`*\\\` + credentials combo invalid** — browser reject karega
3. **\\\`Vary: Origin\\\` lagao** — CDNs cache galat response na kare
4. **Minimum headers allow karo** — tighter = secure
5. **Public API (no auth) me \\\`*\\\` OK** — lekin phir bhi whitelist safer

### Mistakes

- ❌ \\\`Access-Control-Allow-Origin: *\\\` + \\\`Access-Control-Allow-Credentials: true\\\` — browser error
- ❌ OPTIONS preflight nahi handle karna — custom header requests fail
- ❌ \\\`Vary: Origin\\\` miss — CDN galat response serve kare dusre origin ko
- ❌ Har origin reflect karna without whitelist — anyone can call authenticated API`,
    example: `// ========== 1. Per-route CORS helper ==========
// lib/cors.ts
import { NextResponse } from 'next/server';

const ALLOWED_ORIGINS = [
  'https://partner.example.com',
  'https://mobile.example.app',
  ...(process.env.NODE_ENV === 'development' ? ['http://localhost:3001'] : []),
];

export function corsHeaders(origin: string | null) {
  const headers: Record<string, string> = {
    'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-Request-Id',
    'Access-Control-Max-Age': '86400',   // 24 h — browser caches preflight
    'Vary': 'Origin',
  };
  if (origin && ALLOWED_ORIGINS.includes(origin)) {
    headers['Access-Control-Allow-Origin'] = origin;
    headers['Access-Control-Allow-Credentials'] = 'true';
  }
  return headers;
}

export function withCors(res: NextResponse, origin: string | null) {
  Object.entries(corsHeaders(origin)).forEach(([k, v]) => res.headers.set(k, v));
  return res;
}

// ========== 2. Route Handler using the helper ==========
// app/api/public/users/route.ts
import { NextResponse } from 'next/server';
import { withCors } from '@/lib/cors';

export async function OPTIONS(req: Request) {
  return withCors(new NextResponse(null, { status: 204 }), req.headers.get('origin'));
}

export async function GET(req: Request) {
  const users = await db.user.findMany({
    select: { id: true, name: true, email: true },
  });
  return withCors(NextResponse.json(users), req.headers.get('origin'));
}

export async function POST(req: Request) {
  const body = await req.json();
  const user = await db.user.create({ data: body });
  return withCors(NextResponse.json(user, { status: 201 }), req.headers.get('origin'));
}

// ========== 3. Global via middleware ==========
// middleware.ts
import { NextResponse, type NextRequest } from 'next/server';

const ALLOWED = new Set([
  'https://partner.example.com',
  'https://admin.example.com',
]);

export function middleware(req: NextRequest) {
  if (!req.nextUrl.pathname.startsWith('/api/public')) {
    return NextResponse.next();
  }

  const origin = req.headers.get('origin');
  const isAllowed = origin ? ALLOWED.has(origin) : false;

  // Handle preflight
  if (req.method === 'OPTIONS') {
    return new NextResponse(null, {
      status: 204,
      headers: {
        ...(isAllowed && {
          'Access-Control-Allow-Origin': origin!,
          'Access-Control-Allow-Credentials': 'true',
        }),
        'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type, Authorization',
        'Access-Control-Max-Age': '86400',
        'Vary': 'Origin',
      },
    });
  }

  // For actual requests, attach CORS headers to the response
  const res = NextResponse.next();
  if (isAllowed) {
    res.headers.set('Access-Control-Allow-Origin', origin!);
    res.headers.set('Access-Control-Allow-Credentials', 'true');
    res.headers.set('Vary', 'Origin');
  }
  return res;
}

export const config = {
  matcher: '/api/public/:path*',
};

// ========== 4. Public API (no auth) — simple pattern ==========
// app/api/stats/route.ts
export async function GET() {
  const data = await db.stat.findMany();
  return new Response(JSON.stringify(data), {
    headers: {
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*',  // OK for truly public data
      'Cache-Control': 'public, max-age=60',
    },
  });
}

// ========== ❌ WRONG patterns ==========

// ❌ * with credentials — browser rejects
res.headers.set('Access-Control-Allow-Origin', '*');
res.headers.set('Access-Control-Allow-Credentials', 'true');

// ❌ Reflecting any origin (whitelist bypassed)
const origin = req.headers.get('origin');
res.headers.set('Access-Control-Allow-Origin', origin!);  // CSRF vector!

// ❌ Only setting on GET but not handling OPTIONS preflight
export async function GET() { /* returns CORS */ }
// Missing OPTIONS → browser preflight fails for non-simple requests

// ❌ Forgot Vary: Origin
// CDN caches a response for origin A and serves it to origin B — CORS error for B
`,
  },
  {
    question: "How do you read and set cookies in Next.js, and why does server vs client matter?",
    difficulty: 'Medium',
    answer: `In the **App Router**, cookies live behind \`next/headers\` on the server and \`document.cookie\` (or libraries) in the browser.

**Server (Server Components, Route Handlers, Server Actions, middleware)**:
\`\`\`ts
import { cookies } from 'next/headers';

// Read
const token = cookies().get('session')?.value;
const all = cookies().getAll();

// Set / delete — only from Route Handlers, Server Actions, or middleware
cookies().set('theme', 'dark', { path: '/', maxAge: 60*60*24*30 });
cookies().delete('session');

// From middleware — use NextResponse
const res = NextResponse.next();
res.cookies.set('visitorId', nanoid(), { httpOnly: true, secure: true });
return res;
\`\`\`

**Client (\`'use client'\` components)**:
- Non-\`HttpOnly\` cookies via \`document.cookie\` (clunky), or via \`js-cookie\` / \`nookies\`.
- You **cannot** read \`HttpOnly\` cookies from JS — intentionally, to defeat XSS.
- Prefer to set/delete cookies via a Route Handler call, or let the server do it.

**Server vs client — why it matters**:
- **Server reads** the cookie to make decisions **before rendering** (auth gating, theme, feature flags).
- **Server sets** sensitive cookies with \`HttpOnly\` so JS can't read them (prevents cookie theft via XSS).
- **Client** can only see non-\`HttpOnly\` cookies, so keep session tokens server-only.

**Important attributes**:
- \`HttpOnly: true\` — no JS access (critical for session/auth cookies).
- \`Secure: true\` — HTTPS only in prod.
- \`SameSite\`: \`'lax'\` (default, good) / \`'strict'\` (stricter) / \`'none'\` (requires \`Secure\`; cross-site use only).
- \`maxAge\` or \`expires\`.
- \`path\`, \`domain\`.

**Caveat (Next 15+)**: \`cookies()\` returns a Promise — \`await cookies()\` → then \`.get(...)\`.

**Reading cookies makes the route dynamic** (cannot be statically prerendered).`,
    hinglish: `### Server-side cookies — \\\`next/headers\\\`

\\\`\\\`\\\`ts
import { cookies } from 'next/headers';

// Read (Server Component, Route Handler, Middleware me)
const token = cookies().get('session')?.value;
const all = cookies().getAll();

// Set/delete — SIRF Route Handler, Server Action, ya middleware me (Server Component me read-only)
cookies().set('theme', 'dark', {
  path: '/',
  maxAge: 60 * 60 * 24 * 30,  // 30 days
  httpOnly: false,  // theme ko JS access ki zaroorat hai
});

cookies().delete('session');
\\\`\\\`\\\`

### Middleware me

\\\`\\\`\\\`ts
// middleware.ts
export function middleware(req: NextRequest) {
  const res = NextResponse.next();
  res.cookies.set('visitorId', crypto.randomUUID(), {
    httpOnly: true,
    secure: true,
    sameSite: 'lax',
  });
  return res;
}
\\\`\\\`\\\`

### Client-side cookies

\\\`\\\`\\\`jsx
'use client';

// Read non-HttpOnly cookie
const theme = document.cookie
  .split('; ')
  .find(c => c.startsWith('theme='))?.split('=')[1];

// Or use js-cookie library (cleaner)
import Cookies from 'js-cookie';
const theme = Cookies.get('theme');
Cookies.set('theme', 'dark', { expires: 30 });
\\\`\\\`\\\`

**HttpOnly cookies JS se nahi padh sakte** — isi liye session token hamesha HttpOnly rakhna chahiye.

### Server vs Client — kyun matter karta hai?

| Scenario                             | Where cookie should be read/set        |
|--------------------------------------|----------------------------------------|
| Auth gating (sensitive)              | Server (HttpOnly cookie)               |
| Theme / UI preference                 | Either (non-HttpOnly OK)              |
| Server-side user data fetching       | Server (Server Component)              |
| A/B test variant                     | Middleware → set + rewrite             |
| Shopping cart ID                     | Server (HttpOnly for integrity)        |
| Analytics consent                    | Client (user toggle)                   |

### Cookie attributes — security

\\\`\\\`\\\`js
cookies().set('session', token, {
  httpOnly: true,     // ← critical for auth — no JS access
  secure: true,       // ← HTTPS only (production)
  sameSite: 'lax',    // ← CSRF protection
  maxAge: 60 * 60 * 24 * 7,  // 7 days
  path: '/',
});
\\\`\\\`\\\`

### Next 15 note

\\\`cookies()\\\` ab async hai:
\\\`\\\`\\\`ts
const cookieStore = await cookies();
const token = cookieStore.get('session')?.value;
\\\`\\\`\\\`

### Side effect — reading cookies = dynamic page

\\\`cookies()\\\` call karte hi page static optimization lose kar deta hai (SSR banta hai). Ye expected hai — per-user data.

### Mistakes

- ❌ Server Component me \\\`cookies().set(...)\\\` — error, only read allowed
- ❌ Session cookie **HttpOnly: false** — XSS se chori
- ❌ \\\`SameSite: 'none'\\\` without reason — CSRF risk
- ❌ Client me HttpOnly cookie read karne ki koshish — always undefined
- ❌ Static page me \\\`cookies()\\\` call — pura page dynamic ban jaata hai, SSR cost`,
    example: `// ========== Server Component — read only ==========
// app/dashboard/page.tsx
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

export default async function Dashboard() {
  const token = cookies().get('session')?.value;
  if (!token) redirect('/login');

  const user = await fetch('https://api.example.com/me', {
    headers: { Authorization: \\\`Bearer \\\${token}\\\` },
  }).then(r => r.json());

  return <h1>Hi {user.name}</h1>;
}

// ========== Route Handler — set/delete cookies ==========
// app/api/login/route.ts
import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';
import { verifyCredentials, signToken } from '@/lib/auth';

export async function POST(req: Request) {
  const { email, password } = await req.json();
  const user = await verifyCredentials(email, password);
  if (!user) return NextResponse.json({ error: 'Invalid' }, { status: 401 });

  const token = signToken(user.id);

  cookies().set('session', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 60 * 60 * 24 * 7,
    path: '/',
  });

  return NextResponse.json({ ok: true });
}

// app/api/logout/route.ts
export async function POST() {
  cookies().delete('session');
  // Or: cookies().set('session', '', { maxAge: 0 });
  return NextResponse.json({ ok: true });
}

// ========== Server Action — toggle theme ==========
// app/actions/theme.ts
'use server';
import { cookies } from 'next/headers';
import { revalidatePath } from 'next/cache';

export async function toggleTheme() {
  const current = cookies().get('theme')?.value ?? 'light';
  cookies().set('theme', current === 'dark' ? 'light' : 'dark', {
    path: '/',
    maxAge: 60 * 60 * 24 * 365,  // 1 year
    // httpOnly: false (theme can be read by JS if needed)
  });
  revalidatePath('/');
}

// ========== Middleware — set visitor ID on first visit ==========
// middleware.ts
import { NextResponse, type NextRequest } from 'next/server';

export function middleware(req: NextRequest) {
  const res = NextResponse.next();
  if (!req.cookies.get('visitorId')) {
    res.cookies.set('visitorId', crypto.randomUUID(), {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 365,
      path: '/',
    });
  }
  return res;
}

// ========== Client Component — read non-HttpOnly ==========
'use client';
import Cookies from 'js-cookie';
import { useEffect, useState } from 'react';

export function ThemeDisplay() {
  const [theme, setTheme] = useState<string>('light');

  useEffect(() => {
    setTheme(Cookies.get('theme') ?? 'light');
  }, []);

  return <span>Current theme: {theme}</span>;
}

// ========== Client Component — ask server to set cookie ==========
'use client';
import { useRouter } from 'next/navigation';

export function LogoutButton() {
  const router = useRouter();
  async function logout() {
    await fetch('/api/logout', { method: 'POST' });
    router.push('/login');
    router.refresh();
  }
  return <button onClick={logout}>Logout</button>;
}

// ========== Reading cookies in Server Action ==========
'use server';
import { cookies } from 'next/headers';

export async function getPreferences() {
  const theme = cookies().get('theme')?.value;
  const locale = cookies().get('locale')?.value;
  return { theme, locale };
}

// ========== ❌ WRONG patterns ==========

// ❌ Set cookie from Server Component (not allowed)
// app/page.tsx
export default function Page() {
  cookies().set('x', 'y');  // ERROR: cookies can only be modified in Route Handlers/Server Actions/middleware
  return <div />;
}

// ❌ HttpOnly: false on session cookie (XSS can steal)
cookies().set('session', token, { httpOnly: false });

// ❌ Reading HttpOnly cookie from client
'use client';
document.cookie;   // HttpOnly session will NOT appear here
`,
  },
  {
    question: "What causes a hydration mismatch in Next.js, and how do you fix it?",
    difficulty: 'Hard',
    answer: `**Hydration** = after the server sends pre-rendered HTML, React in the browser "attaches" to that HTML and makes it interactive. A **hydration mismatch** happens when the HTML React generates on the client doesn't match what the server rendered → React logs an error and may replace the markup.

**Common causes**:
1. **Non-deterministic values at render time**: \`Date.now()\`, \`Math.random()\`, \`new Date().toLocaleString()\` — server and client compute different values.
2. **\`window\`/\`document\` reads during render**: \`window.innerWidth\`, \`localStorage.getItem\` — undefined on server, a value on client.
3. **Locale/time-zone differences** between server and user.
4. **Conditional rendering based on viewport size** on first render.
5. **Third-party libraries** that inject into the DOM (Google Translate, ad scripts, browser extensions) — they modify HTML before React hydrates.
6. **Nesting errors** (\`<p><div></div></p>\`, \`<a><a></a></a>\`) — browser silently reshuffles DOM.
7. **Reading auth-dependent state** on client only (\`localStorage\`) that server doesn't know about.

**Fixes**:
1. **Move dynamic code into \`useEffect\`** — runs only on client, after hydration:
\`\`\`tsx
const [now, setNow] = useState<Date | null>(null);
useEffect(() => setNow(new Date()), []);
return <span>{now?.toLocaleTimeString()}</span>;
\`\`\`
2. **Guard \`window\` reads**:
\`\`\`tsx
if (typeof window !== 'undefined') { /* ... */ }
\`\`\`
3. **Use \`suppressHydrationWarning\`** on an element whose content you accept will differ (e.g., a locale-formatted date). Covers one element only, not a general escape hatch.
4. **Client-only components** — \`next/dynamic\` with \`{ ssr: false }\`.
5. **Fix nesting errors** (don't put \`<div>\` inside \`<p>\`).
6. **Deterministic rendering** — serialize anything time/locale-sensitive consistently.

**Debugging**: open DevTools console — the error message points to the exact element with "Server:" vs "Client:" markup.`,
    hinglish: `### Hydration kya hai?

Server HTML pre-render karta hai aur bhejta hai. Browser me React "attach" hota hai us HTML pe aur events wire karta hai. Agar server aur client ki HTML match nahi karti → **Hydration Mismatch** error.

### Common causes

**1. Non-deterministic values**
\\\`\\\`\\\`jsx
<span>{Date.now()}</span>   // ❌ server pe 100, client pe 150 — mismatch!
<span>{Math.random()}</span> // ❌ obvious mismatch
<span>{new Date().toLocaleString()}</span> // ❌ timezone different
\\\`\\\`\\\`

**2. \\\`window\\\` / \\\`document\\\` render me use**
\\\`\\\`\\\`jsx
<div>Width: {window.innerWidth}</div>  // ❌ server pe undefined
\\\`\\\`\\\`

**3. \\\`localStorage\\\` read**
\\\`\\\`\\\`jsx
const theme = localStorage.getItem('theme');  // ❌ server pe null, client pe value
return <div className={theme}>...</div>;
\\\`\\\`\\\`

**4. Invalid HTML nesting**
\\\`\\\`\\\`jsx
<p><div>Hi</div></p>   // ❌ browser reshuffle karega, mismatch
<a href="/x"><a href="/y">y</a></a>  // ❌ nested anchors
\\\`\\\`\\\`

**5. Browser extensions / scripts** jo DOM modify karte hain (Google Translate, ad blockers)

### Fixes

**Fix 1 — \\\`useEffect\\\` me dalo** (client-only runs)
\\\`\\\`\\\`jsx
'use client';
import { useEffect, useState } from 'react';

export function Clock() {
  const [now, setNow] = useState<string | null>(null);

  useEffect(() => {
    const update = () => setNow(new Date().toLocaleTimeString());
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);

  // First render: null → "" HTML pe
  // After mount: time dikhne lagta hai
  return <span>{now ?? ''}</span>;
}
\\\`\\\`\\\`

**Fix 2 — Window guard**
\\\`\\\`\\\`jsx
'use client';
const [width, setWidth] = useState(0);

useEffect(() => {
  setWidth(window.innerWidth);
  const onResize = () => setWidth(window.innerWidth);
  window.addEventListener('resize', onResize);
  return () => window.removeEventListener('resize', onResize);
}, []);
\\\`\\\`\\\`

**Fix 3 — \\\`suppressHydrationWarning\\\`** (selective)
\\\`\\\`\\\`jsx
<time suppressHydrationWarning>{new Date().toLocaleString()}</time>
\\\`\\\`\\\`
⚠️ Ek element ke liye hi — general escape hatch nahi.

**Fix 4 — Client-only component**
\\\`\\\`\\\`jsx
import dynamic from 'next/dynamic';
const MapView = dynamic(() => import('./MapView'), { ssr: false });
\\\`\\\`\\\`

**Fix 5 — Nesting fix**
\\\`\\\`\\\`jsx
// ❌ <p><div /></p>
// ✓ <div><div /></div>
\\\`\\\`\\\`

### Debug

DevTools console me error aata hai with:
> "Hydration failed because the server rendered HTML didn't match the client. Server: X, Client: Y"

Element dikha deta hai. Us element se nearest non-deterministic cheez dhundo.

### Mistakes

- ❌ Pura app me \\\`suppressHydrationWarning\\\` daalna — bugs chhup jaate hain
- ❌ Date formatting render me bina timezone fix — har user alag
- ❌ \\\`typeof window !== 'undefined'\\\` initial render me — SSR me kuch dikhega, hydrate pe kuch aur → mismatch
- ❌ \\\`!mounted && null\\\` pattern bhool — common pattern to defer client-only content tak`,
    example: `// ========== ❌ WRONG — hydration mismatches ==========

// 1. Date.now()
export function BadClock() {
  return <span>{Date.now()}</span>;
  // Server renders 1735000000000
  // Client hydrates with 1735000000050 → mismatch error
}

// 2. localStorage read in render
'use client';
export function BadTheme() {
  const theme = typeof window !== 'undefined' ? localStorage.getItem('theme') : 'light';
  return <div className={theme ?? 'light'}>...</div>;
  // Server HTML: class="light"
  // Client hydrates: class="dark" → mismatch
}

// 3. Random
export function BadRandom() {
  return <div id={\\\`id-\\\${Math.random()}\\\`}>Hi</div>;
}

// 4. Timezone-sensitive date
export function BadDate() {
  return <span>{new Date().toLocaleString()}</span>;
  // Server timezone: UTC → "12/30/2026, 5:00 PM"
  // User timezone: IST → "12/30/2026, 10:30 PM" → mismatch
}

// ========== ✓ CORRECT — defer with useEffect ==========
'use client';
import { useEffect, useState } from 'react';

export function Clock() {
  const [now, setNow] = useState<string | null>(null);

  useEffect(() => {
    const tick = () => setNow(new Date().toLocaleTimeString());
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  return <span>{now ?? '\\u00A0'}</span>;  // non-breaking space as stable placeholder
}

// ========== ✓ Theme — defer to useEffect ==========
'use client';
import { useEffect, useState } from 'react';

export function ThemeToggle() {
  // Start with server-safe default
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const stored = (localStorage.getItem('theme') as 'light' | 'dark' | null) ?? 'light';
    setTheme(stored);
    setMounted(true);
  }, []);

  if (!mounted) return null;  // or render with default theme to avoid flash

  return (
    <button onClick={() => {
      const next = theme === 'light' ? 'dark' : 'light';
      setTheme(next);
      localStorage.setItem('theme', next);
    }}>
      Theme: {theme}
    </button>
  );
}

// ========== ✓ Best practice: read theme in Server Component via cookie ==========
// app/layout.tsx (Server Component)
import { cookies } from 'next/headers';

export default function RootLayout({ children }) {
  const theme = cookies().get('theme')?.value ?? 'light';
  // No mismatch — server knows the theme via cookie
  return (
    <html data-theme={theme}>
      <body>{children}</body>
    </html>
  );
}

// ========== ✓ suppressHydrationWarning — selective ==========
export function Timestamp() {
  // Accept server/client difference for display — e.g. "Just now" vs "Jan 1, 2026"
  return (
    <time suppressHydrationWarning>
      {new Intl.DateTimeFormat('en-US').format(new Date())}
    </time>
  );
}

// ========== ✓ Dynamic import with ssr: false (browser-only lib) ==========
import dynamic from 'next/dynamic';

const Chart = dynamic(() => import('./ClientChart'), {
  ssr: false,   // skip server render entirely
  loading: () => <div className="skeleton" />,
});

// ========== ✓ Fix invalid nesting ==========
// ❌ <p>Text <div>Box</div></p>  — browser strips <div>
// ✓ <div>Text <div>Box</div></div>
// ❌ <a href="/x"><a href="/y">Y</a></a>  — browser ignores inner
// ✓ Use <span> for inner content or restructure

// ========== Browser-specific values via custom hook ==========
'use client';
import { useEffect, useState } from 'react';

export function useIsMobile(breakpoint = 768) {
  const [isMobile, setIsMobile] = useState(false);  // safe default
  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < breakpoint);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, [breakpoint]);
  return isMobile;
}

// Component using it renders consistently SSR (false) → updates on client
export function Nav() {
  const isMobile = useIsMobile();
  return isMobile ? <HamburgerMenu /> : <FullNav />;
}
`,
  },
  {
    question: "What is a common pitfall when mixing Server and Client Components in the App Router?",
    difficulty: 'Hard',
    answer: `**The classic pitfall**: accidentally **pulling server-only or heavy code into the client bundle** by importing it from a Client Component.

**The boundary rule**:
- Server → Client: fine. The client-marked file (and everything it transitively imports) ships to the browser.
- Client → Server: cannot directly import a Server Component. But you can pass a Server Component as \`children\` from a Server parent.

**What goes wrong**:
1. \`'use client'\` marks a file as a Client Component. Every module **imported by it** (directly or transitively) also lands in the client bundle.
2. If you import your DB client, a heavy library, or a secret-using module from a Client Component, that code ships to the browser → bundle bloat + leaking secrets.
3. Beginners add \`'use client'\` at the top of a parent "just to be safe" — now the whole subtree is client-side, losing RSC benefits.

**Fixes**:
1. **Keep Server Components as the default**. Only mark leaf interactive components with \`'use client'\`.
2. **Use the \`server-only\` package** on server modules — build errors if accidentally imported into the client.
3. **Pass children, not imports**: wrap a Client Component around \`{children}\`, where children is Server-rendered content passed from a Server parent.
4. **Lift state up to the smallest Client component** — keep data fetching in Server Components above.
5. **Don't put \`'use client'\` at a layout level unless truly needed** — pushes everything below it client-side (except children props from above).

**Other related pitfalls**:
- Passing **non-serializable props** (functions, class instances, Dates with methods) from Server to Client — errors or lossy conversion.
- Expecting \`useState\`/\`useEffect\` to work in Server Components — they don't.
- Expecting server-only APIs (\`cookies()\`, \`headers()\`) in Client Components — they don't exist.`,
    hinglish: `### Bada pitfall

**\\\`'use client'\\\` bina soche lagana** — jis file pe laga diya, woh file + usme import kiye saare modules **browser bundle** me chale jaate hain.

Agar tumne Client Component me DB client, secret config, ya heavy library import ki → sab browser me leak.

### Boundary rules

\\\`\\\`\\\`
Server Component → Client Component: OK (props pass karo)
Client Component → Server Component: NOT via import
                                     YES via children prop from Server parent
\\\`\\\`\\\`

### Galat patterns

**1. Parent pe \\\`'use client'\\\` — pura tree client ban jata hai**
\\\`\\\`\\\`jsx
// app/dashboard/page.tsx
'use client';   // ❌ RSC benefits gone
import { useState } from 'react';

export default function Dashboard() {
  const [count, setCount] = useState(0);
  // ...pura dashboard ab client-side hai
}
\\\`\\\`\\\`

**Fix**: sirf interactive piece client banao:
\\\`\\\`\\\`jsx
// app/dashboard/page.tsx (Server)
export default async function Dashboard() {
  const data = await db.something.findMany();
  return (
    <>
      <h1>Dashboard</h1>
      <StatsList data={data} />   {/* Server */}
      <Counter />                  {/* Client */}
    </>
  );
}

// app/dashboard/Counter.tsx
'use client';
import { useState } from 'react';
export function Counter() {
  const [n, setN] = useState(0);
  return <button onClick={() => setN(n+1)}>{n}</button>;
}
\\\`\\\`\\\`

**2. Server module Client me import — secrets leak**
\\\`\\\`\\\`jsx
// lib/db.ts
import { Pool } from 'pg';
export const pool = new Pool({ connectionString: process.env.DATABASE_URL });

// components/Something.tsx
'use client';
import { pool } from '@/lib/db';   // ❌ db + connection string → browser
\\\`\\\`\\\`

**Fix — \\\`server-only\\\` package use karo**:
\\\`\\\`\\\`jsx
// lib/db.ts
import 'server-only';   // ← build error agar Client import kare
import { Pool } from 'pg';
export const pool = new Pool({ connectionString: process.env.DATABASE_URL });
\\\`\\\`\\\`

### Pattern — children slot karke Server content Client me rakho

Tumhara Client Component "shell" hai (modal, sidebar) jo andar kuch dikhata hai. Andar ki content **Server Component** rakhni hai?

\\\`\\\`\\\`jsx
// ClientShell.tsx
'use client';
import { useState } from 'react';
export function ClientShell({ children }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button onClick={() => setOpen(o => !o)}>Toggle</button>
      {open && <div>{children}</div>}
    </>
  );
}

// app/page.tsx (Server)
import ClientShell from './ClientShell';
import UserList from './UserList';    // Server Component

export default function Page() {
  return (
    <ClientShell>
      <UserList />   {/* Server render, passed as children */}
    </ClientShell>
  );
}
\\\`\\\`\\\`

Yahan \\\`UserList\\\` **server pe render hoti hai** aur \\\`ClientShell\\\` me slot ho jaati hai. ClientShell \\\`UserList\\\` ko import NAHI kar raha — children prop ke through mil raha hai.

### Serializable props rule

Server → Client prop **JSON-serializable** hona chahiye:
- ✓ string, number, boolean, null, arrays, plain objects, Dates (converted to string internally)
- ❌ functions, class instances, Map/Set, Symbols

\\\`\\\`\\\`jsx
<ClientComp
  onClick={() => alert('hi')}   // ❌ function nahi pass ho sakta Server → Client
/>
\\\`\\\`\\\`

### Other pitfalls

- \\\`useState\\\`/\\\`useEffect\\\` Server Component me — build error
- \\\`cookies()\\\`/\\\`headers()\\\` Client Component me — runtime error
- \\\`onClick\\\`/\\\`onChange\\\` Server Component pe — build error

### Mistakes

- ❌ Layout/page pe \\\`'use client'\\\` prophylactically — everything below gets shipped
- ❌ Heavy chart library Client Component me import — bundle bloat
- ❌ Server utility file Client me import without \\\`'use server'\\\` boundary
- ❌ Server → Client me function prop pass — error`,
    example: `// ========== ❌ WRONG patterns ==========

// 1. 'use client' at top-level — everything becomes client
// app/page.tsx
'use client';   // ← now THIS AND EVERYTHING IT IMPORTS ships to browser
import { useState } from 'react';
import { heavyMarkdownParser } from 'remark';
import { db } from '@/lib/db';       // ❌ DB code in browser!

export default function Page() {
  const [n, setN] = useState(0);
  // The whole page is now client-side. RSC benefits gone.
}

// 2. Server module imported by Client Component
// lib/secrets.ts
export const API_KEY = process.env.OPENAI_API_KEY;   // server-only intention

// components/Prompt.tsx
'use client';
import { API_KEY } from '@/lib/secrets';   // ❌ KEY in client bundle

async function ask(q: string) {
  return fetch('https://api.openai.com/...', {
    headers: { Authorization: \\\`Bearer \\\${API_KEY}\\\` },
  });
}

// ========== ✓ CORRECT patterns ==========

// 1. Keep page Server, lift interactivity down
// app/page.tsx (Server)
import { Counter } from './Counter';
import { ProductList } from './ProductList';

export default async function Page() {
  const products = await db.product.findMany();   // server-only ✓
  return (
    <>
      <h1>Shop</h1>
      <ProductList products={products} />   {/* Server component */}
      <Counter />                            {/* Client component */}
    </>
  );
}

// app/Counter.tsx (Client — only the interactive bit)
'use client';
import { useState } from 'react';
export function Counter() {
  const [n, setN] = useState(0);
  return <button onClick={() => setN(n + 1)}>Clicked {n}</button>;
}

// 2. Guard server-only module
// lib/db.ts
import 'server-only';   // ← build-time check
import { Pool } from 'pg';
export const pool = new Pool({ connectionString: process.env.DATABASE_URL });

// If anyone tries 'use client' + import from '@/lib/db' → build error.

// 3. Pass Server children into Client shell
// app/ClientShell.tsx
'use client';
import { useState } from 'react';
export function ClientShell({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button onClick={() => setOpen(o => !o)}>Toggle</button>
      {open && <div>{children}</div>}
    </>
  );
}

// app/page.tsx (Server)
import { ClientShell } from './ClientShell';
import { ServerUserList } from './ServerUserList';

export default function Page() {
  return (
    <ClientShell>
      <ServerUserList />   {/* ← rendered on server, slotted in as children */}
    </ClientShell>
  );
}

// 4. Pass pre-fetched data as props, not re-fetch in client
// Server: fetch once
export default async function Page() {
  const posts = await db.post.findMany();
  return <PostListClient posts={posts} />;
}

// Client: receives serializable props, no duplicate fetch
'use client';
export function PostListClient({ posts }: { posts: Post[] }) {
  const [filter, setFilter] = useState('');
  const visible = posts.filter(p => p.title.includes(filter));
  return (
    <>
      <input value={filter} onChange={e => setFilter(e.target.value)} />
      <ul>{visible.map(p => <li key={p.id}>{p.title}</li>)}</ul>
    </>
  );
}

// ========== ❌ WRONG — passing a function prop Server → Client ==========
// Server
export default function Page() {
  async function save(data: any) {   // ❌ cannot send a function across boundary
    'use server';
    // ...
  }
  return <ClientForm onSubmit={save} />;
}
// Fix: use a Server Action with 'use server' AT THE TOP of a separate module,
// then import that action into the Client Component.

// actions.ts
'use server';
export async function save(data: FormData) {
  await db.something.create({ data: {} });
}

// ClientForm.tsx
'use client';
import { save } from './actions';
export function ClientForm() {
  return <form action={save}>...</form>;
}

// ========== Check your build output ==========
// $ npm run build
//
// Watch for:
//   - First Load JS exploding unexpectedly → a client component pulled in something heavy
//   - "Module not found" for 'fs' / 'path' / 'crypto' → server-only code reached client
//
// Tools:
//   - @next/bundle-analyzer → treemap
//   - import 'server-only' in sensitive modules
`,
  },
  {
    question: `What does it mean that Server Components must pass "serializable" props to Client Components?`,
    difficulty: 'Hard',
    answer: `When a Server Component renders a Client Component and passes props, Next.js has to **serialize** those props (turn into JSON-like data) so they can be:
1. Included in the RSC payload streamed to the browser.
2. Re-hydrated as JS values in the Client Component.

**Serializable** means the value can be safely represented in this cross-boundary format.

**Allowed (serializable)**:
- Primitives: \`string\`, \`number\`, \`boolean\`, \`null\`, \`undefined\`.
- Arrays and plain objects of serializable values.
- \`Date\` (via a special converter).
- \`BigInt\`.
- \`Map\`, \`Set\`.
- \`Promise\` (streamed and resolved on the client).
- \`URL\`.
- JSX / React elements (as children) — React handles these specially.

**NOT allowed**:
- **Functions** — can't serialize (except Server Actions marked with \`'use server'\`, which are referenced, not inlined).
- **Classes / class instances** — methods and prototypes don't serialize.
- **Symbols** (except React element symbols).
- **DOM nodes, streams, file handles**.
- **Objects with circular references**.

**Error you'll see**:
> "Functions cannot be passed directly to Client Components unless you explicitly expose it by marking it with "use server". Or maybe you meant to call this function rather than return it."

**Correct patterns**:
- **Need a callback?** Use a **Server Action** (\`'use server'\` function). Next.js creates a reference; the client calls it over the network.
- **Need to share methods?** Convert to plain data in the Server Component, then wrap in a class/hook on the client.
- **Dates**: pass as \`Date\` — Next serializes, client receives as \`Date\` again.
- **Classes**: convert to plain objects first (\`{ ...instance }\` or a DTO).

**Why this exists**: the RSC model requires sending data, not code, to the client. Functions and classes have identities tied to their runtime closure.`,
    hinglish: `### Ek line me

Server → Client prop pass karte waqt, data **JSON-jaise format** me convert hota hai. Jo cheezein convert nahi ho sakti, pass nahi kar sakte.

### Allowed cheezein

- Primitives: string, number, boolean, null, undefined
- Arrays, plain objects (recursively)
- \\\`Date\\\`, \\\`BigInt\\\`, \\\`Map\\\`, \\\`Set\\\`, \\\`URL\\\`
- \\\`Promise\\\` (streamed, client pe resolve hoti hai)
- JSX / React elements (as children)

### NOT allowed

- **Functions** (except Server Actions with \\\`'use server'\\\`)
- **Class instances** — methods aur prototype lost
- **Symbols** (except React internal)
- **DOM nodes, streams**
- **Circular references**

### Error message

> "Functions cannot be passed directly to Client Components unless you explicitly expose it by marking it with 'use server'"

### Fix patterns

**1. Function prop chahiye? Server Action use karo**
\\\`\\\`\\\`jsx
// actions.ts
'use server';
export async function save(formData: FormData) {
  await db.item.create({ data: { name: formData.get('name') as string } });
}

// Page.tsx (Server Component)
import { save } from './actions';
import { ClientForm } from './ClientForm';
export default function Page() {
  return <ClientForm action={save} />;  // ← reference pass hoti hai, actual function nahi
}

// ClientForm.tsx
'use client';
export function ClientForm({ action }) {
  return <form action={action}>...</form>;
}
\\\`\\\`\\\`

**2. Class instance? Convert to plain object**
\\\`\\\`\\\`jsx
// ❌ Pass instance directly
class User { constructor(public name: string) {} greet() { return 'hi'; } }
<ClientComp user={new User('Anurudh')} />;  // error — methods don't serialize

// ✓ Convert to plain object
<ClientComp user={{ name: 'Anurudh' }} />;   // OK
\\\`\\\`\\\`

**3. Dates OK hai**
\\\`\\\`\\\`jsx
<ClientComp timestamp={new Date()} />;  // ✓ Next serializes/deserializes
\\\`\\\`\\\`

**4. Promise bhi pass kar sakte ho**
\\\`\\\`\\\`jsx
// Server
export default function Page() {
  const dataPromise = fetch(url).then(r => r.json());  // not awaited!
  return <ClientComp dataPromise={dataPromise} />;
}

// Client
'use client';
import { use } from 'react';
export function ClientComp({ dataPromise }) {
  const data = use(dataPromise);  // suspends until resolved
  return <div>{data.name}</div>;
}
\\\`\\\`\\\`

### Why does this restriction exist?

RSC model me server se **data** jaata hai, code nahi. Function closure uski runtime se bandha hota hai — browser me woh scope exist hi nahi karta. Isliye functions serialize nahi ho sakte.

### Mistakes

- ❌ Server se \\\`onClick={() => ...}\\\` Client component ko pass — error
- ❌ Server se class instance pass (ORM model object) — methods lost silently ya error
- ❌ Server se \\\`new Map(...)\\\` pass karna — pehle kaam nahi karta tha, ab works
- ❌ Server se huge object pass karke sab serialize — payload heavy, pehle select karo kya chahiye`,
    example: `// ========== ✓ Allowed — primitives & plain objects ==========
// Server Component
export default async function Page() {
  const user = {
    id: '123',
    name: 'Anurudh',
    joinedAt: new Date(),           // Date → serialized ✓
    tags: ['dev', 'india'],         // Array ✓
    settings: { theme: 'dark' },    // Nested plain object ✓
  };
  return <UserCard user={user} />;
}

// Client Component
'use client';
export function UserCard({ user }: { user: { id: string; name: string; joinedAt: Date; tags: string[]; settings: { theme: string } } }) {
  return (
    <div>
      <h3>{user.name}</h3>
      <time>{user.joinedAt.toLocaleDateString()}</time>   {/* Date is Date again ✓ */}
      <ul>{user.tags.map(t => <li key={t}>{t}</li>)}</ul>
    </div>
  );
}

// ========== ❌ Not allowed — function prop ==========
// Server
export default function BadPage() {
  function handleClick() { console.log('clicked'); }
  return <ClientBtn onClick={handleClick} />;   // ❌ ERROR
}

// ✓ Fix 1 — move the handler into the Client component
'use client';
export function ClientBtn() {
  function handleClick() { console.log('clicked'); }
  return <button onClick={handleClick}>Click</button>;
}

// ✓ Fix 2 — Server Action (reference, not inlined)
// actions.ts
'use server';
export async function logClick() {
  console.log('clicked, server side');
  // persist to DB, etc.
}

// Page.tsx (Server)
import { logClick } from './actions';
import { ClientBtn } from './ClientBtn';
export default function Page() {
  return <ClientBtn onAction={logClick} />;   // ✓ passes a reference
}

// ClientBtn.tsx
'use client';
export function ClientBtn({ onAction }: { onAction: () => Promise<void> }) {
  return <button onClick={() => onAction()}>Click</button>;
}

// ========== ❌ Not allowed — class instance ==========
class UserModel {
  constructor(public name: string, public age: number) {}
  canVote() { return this.age >= 18; }
}

// ❌ Server
const u = new UserModel('Anurudh', 25);
return <ClientProfile user={u} />;   // ERROR — methods can't serialize

// ✓ Pass plain data
return <ClientProfile user={{ name: u.name, age: u.age, canVote: u.canVote() }} />;

// ========== ✓ Allowed — Promise prop ==========
// Server
import { Suspense } from 'react';

export default function Page() {
  // Don't await — pass the Promise and let Client suspend
  const postsPromise = fetch('/api/posts').then(r => r.json());

  return (
    <Suspense fallback={<p>Loading...</p>}>
      <PostsClient postsPromise={postsPromise} />
    </Suspense>
  );
}

// Client
'use client';
import { use } from 'react';
export function PostsClient({ postsPromise }: { postsPromise: Promise<Post[]> }) {
  const posts = use(postsPromise);   // suspends; React resolves it
  return <ul>{posts.map(p => <li key={p.id}>{p.title}</li>)}</ul>;
}

// ========== ✓ Allowed — JSX as children ==========
// Server
import { ClientPanel } from './ClientPanel';
import { ServerContent } from './ServerContent';

export default function Page() {
  return (
    <ClientPanel>
      <ServerContent />   {/* ← Server-rendered JSX passed as children */}
    </ClientPanel>
  );
}

// ClientPanel.tsx
'use client';
export function ClientPanel({ children }: { children: React.ReactNode }) {
  return <div className="panel">{children}</div>;
}

// ========== Common ORM gotcha — Prisma / Drizzle return plain objects ==========
// Safe — returns plain objects (good)
const user = await prisma.user.findUnique({ where: { id: '1' } });
return <ClientCard user={user} />;  // ✓

// Some ORMs return class instances with methods — convert first
// return <ClientCard user={{ ...userInstance.toJSON() }} />;
`,
  },
  {
    question: "In the Pages Router, how do you customize the default App component (_app.tsx) and why?",
    difficulty: 'Medium',
    answer: `In the Pages Router, \`pages/_app.tsx\` is the **root wrapper** for every page. Next.js uses its default \`App\` unless you provide one.

**Why customize it**:
1. **Global providers** — Theme, Auth, Redux, Zustand, React Query, i18n.
2. **Global CSS** — the only place you can \`import 'globals.css'\` in Pages Router.
3. **Persistent layout** — a sidebar/header that doesn't remount on navigation.
4. **Page-level data/loading indicators** (\`router.events\` listener).
5. **SEO defaults** — a wrapping \`<Head>\` with site-wide tags.
6. **Error reporting** — try/catch around rendering, send to Sentry.

**Signature**:
\`\`\`tsx
import type { AppProps } from 'next/app';
import '@/styles/globals.css';

export default function MyApp({ Component, pageProps }: AppProps) {
  return <Component {...pageProps} />;
}
\`\`\`
- \`Component\` — the current page component.
- \`pageProps\` — props returned from the page's data function (\`getServerSideProps\`, \`getStaticProps\`) + \`initialProps\`.

**Per-page layouts** — the common pattern is \`Page.getLayout = (page) => <DashboardLayout>{page}</DashboardLayout>\`; then \`_app.tsx\` calls \`getLayout\` if present. This lets different pages use different wrappers without remounting.

**App Router equivalent**: \`app/layout.tsx\` + \`app/providers.tsx\` — layout is first-class, no \`_app\` needed.

**Gotchas**:
- \`_app.tsx\` **always runs** for every page → avoid heavy sync work.
- It wraps server AND client rendering — keep provider initialization idempotent.
- Setting state in \`_app\` will reset only when \`_app\` itself remounts (which only happens on full reload, not on client-side nav).`,
    hinglish: `### \\\`_app.tsx\\\` ka role

Pages Router me ye **root wrapper** hai — har page iske andar render hota hai. Next.js ka default use hota hai agar tum custom na banao.

### Customize kyun karein?

1. **Global providers** — Redux, React Query, Theme, Auth
2. **Global CSS** — Pages Router me sirf yahin import ho sakti hai
3. **Persistent layout** — header/sidebar jo page change pe remount nahi hoga
4. **Progress bar** — route change pe NProgress start/stop
5. **Default SEO tags** — site-wide \\\`<Head>\\\`
6. **Error reporting** — crash capture

### Basic template

\\\`\\\`\\\`jsx
import type { AppProps } from 'next/app';
import '@/styles/globals.css';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ThemeProvider } from '@/components/ThemeProvider';

const queryClient = new QueryClient();

export default function MyApp({ Component, pageProps }: AppProps) {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <Component {...pageProps} />
      </ThemeProvider>
    </QueryClientProvider>
  );
}
\\\`\\\`\\\`

### Per-page layout pattern

Common interview question! Pages ko batch do layout ke saath (dashboard vs marketing):

\\\`\\\`\\\`jsx
// pages/dashboard/index.tsx
import DashboardLayout from '@/layouts/DashboardLayout';

function DashHome() { return <h1>Dashboard</h1>; }
DashHome.getLayout = (page) => <DashboardLayout>{page}</DashboardLayout>;
export default DashHome;

// pages/_app.tsx
export default function MyApp({ Component, pageProps }) {
  const getLayout = Component.getLayout ?? ((p) => p);
  return getLayout(<Component {...pageProps} />);
}
\\\`\\\`\\\`

Fayda: \\\`DashboardLayout\\\` navigation pe remount nahi hoga, state (sidebar collapsed etc.) preserve.

### App Router me?

App Router me \\\`_app\\\` nahi chahiye — \\\`app/layout.tsx\\\` first-class hai, nested layouts automatic preserve hote hain. Providers ke liye \\\`app/providers.tsx\\\` ('use client') + layout me wrap.

### Gotchas

- \\\`_app.tsx\\\` **har page pe run** hota hai — heavy sync code mat likho
- Server + Client dono pe render hota hai — provider idempotent rakho
- \\\`_app\\\` ka state client-side nav me **preserve** rehta hai; sirf full reload pe reset`,
    example: `// ========== Basic _app.tsx ==========
// pages/_app.tsx
import type { AppProps } from 'next/app';
import Head from 'next/head';
import '@/styles/globals.css';

export default function MyApp({ Component, pageProps }: AppProps) {
  return (
    <>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>My App</title>
      </Head>
      <Component {...pageProps} />
    </>
  );
}

// ========== With providers ==========
import type { AppProps } from 'next/app';
import { useState } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { SessionProvider } from 'next-auth/react';
import { ThemeProvider } from 'next-themes';
import '@/styles/globals.css';

export default function MyApp({ Component, pageProps: { session, ...pageProps } }: AppProps) {
  const [queryClient] = useState(() => new QueryClient({
    defaultOptions: { queries: { staleTime: 60_000 } },
  }));

  return (
    <SessionProvider session={session}>
      <QueryClientProvider client={queryClient}>
        <ThemeProvider attribute="class" defaultTheme="system">
          <Component {...pageProps} />
        </ThemeProvider>
      </QueryClientProvider>
    </SessionProvider>
  );
}

// ========== Per-page layout pattern ==========
// types/page.ts
import type { NextPage } from 'next';
import type { ReactElement, ReactNode } from 'react';
import type { AppProps } from 'next/app';

export type NextPageWithLayout<P = {}> = NextPage<P> & {
  getLayout?: (page: ReactElement) => ReactNode;
};
export type AppPropsWithLayout = AppProps & {
  Component: NextPageWithLayout;
};

// pages/_app.tsx
import type { AppPropsWithLayout } from '@/types/page';
import '@/styles/globals.css';

export default function MyApp({ Component, pageProps }: AppPropsWithLayout) {
  const getLayout = Component.getLayout ?? ((page) => page);
  return getLayout(<Component {...pageProps} />);
}

// pages/dashboard/index.tsx
import type { NextPageWithLayout } from '@/types/page';
import DashboardLayout from '@/layouts/DashboardLayout';

const DashHome: NextPageWithLayout = () => <h1>Dashboard</h1>;

DashHome.getLayout = (page) => <DashboardLayout>{page}</DashboardLayout>;

export default DashHome;

// pages/about.tsx — no layout, uses the plain App wrapper
import type { NextPageWithLayout } from '@/types/page';
const About: NextPageWithLayout = () => <h1>About</h1>;
export default About;

// ========== Route change progress bar ==========
// pages/_app.tsx
import { useEffect } from 'react';
import { useRouter } from 'next/router';
import NProgress from 'nprogress';
import 'nprogress/nprogress.css';

export default function MyApp({ Component, pageProps }: AppProps) {
  const router = useRouter();

  useEffect(() => {
    const start = () => NProgress.start();
    const done = () => NProgress.done();
    router.events.on('routeChangeStart', start);
    router.events.on('routeChangeComplete', done);
    router.events.on('routeChangeError', done);
    return () => {
      router.events.off('routeChangeStart', start);
      router.events.off('routeChangeComplete', done);
      router.events.off('routeChangeError', done);
    };
  }, [router]);

  return <Component {...pageProps} />;
}

// ========== Error reporting ==========
import { ErrorBoundary } from 'react-error-boundary';
import * as Sentry from '@sentry/nextjs';

export default function MyApp({ Component, pageProps }: AppProps) {
  return (
    <ErrorBoundary
      FallbackComponent={({ error }) => <div>Something broke: {error.message}</div>}
      onError={(err, info) => Sentry.captureException(err, { extra: info })}
    >
      <Component {...pageProps} />
    </ErrorBoundary>
  );
}
`,
  },
  {
    question: "In the Pages Router, what is pages/_document.tsx used for, and what should you avoid there?",
    difficulty: 'Hard',
    answer: `\`pages/_document.tsx\` lets you **customize the surrounding HTML document** that Next.js renders. It replaces the default \`<Html>\`, \`<Head>\`, \`<Main />\` (where the app goes), and \`<NextScript />\` elements.

**It runs only on the server** — never on the client. Think of it as the one place to touch \`<html lang>\`, \`<body class>\`, custom font \`<link>\` tags, inline critical CSS, structured data in \`<head>\`, or server-rendered stylesheets (styled-components, emotion).

**Signature**:
\`\`\`tsx
import { Html, Head, Main, NextScript } from 'next/document';

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        <link rel="icon" href="/favicon.ico" />
        {/* preconnect to critical origins, structured data, etc. */}
      </Head>
      <body className="bg-white antialiased">
        <Main />        {/* ← page goes here */}
        <NextScript />  {/* ← Next.js scripts */}
      </body>
    </Html>
  );
}
\`\`\`

**What to AVOID**:
- **No React state or effects** — it runs server-side only; hooks don't make sense.
- **No data fetching** (deprecated); use \`getStaticProps\` / \`getServerSideProps\` on pages instead.
- **No \`<title>\` or meta that changes per page** — use \`next/head\` from the page for that. Only put **global, invariant** tags here (favicon, viewport sometimes).
- **Don't put interactive components** — they won't hydrate correctly.
- **Don't import CSS** — global CSS goes in \`_app.tsx\`.
- **Don't fetch data in it** (the \`getInitialProps\` here is discouraged; also disables static optimization for the whole app).

**App Router equivalent**: no \`_document\`. The root \`app/layout.tsx\` renders \`<html>\` and \`<body>\` directly, so it covers the same use case cleanly.`,
    hinglish: `### \\\`_document.tsx\\\` kya karta hai?

Pages Router me ye wo special file hai jahan tum **HTML document ka outer shell** customize karte ho — \\\`<html>\\\`, \\\`<head>\\\`, \\\`<body>\\\` tags.

**Sirf server pe run hoti hai** — client pe nahi. Isliye interactive code yahan nahi.

### Common use

\\\`\\\`\\\`jsx
// pages/_document.tsx
import { Html, Head, Main, NextScript } from 'next/document';

export default function Document() {
  return (
    <Html lang="en" data-theme="dark">
      <Head>
        {/* Global meta jo har page pe same hai */}
        <link rel="icon" href="/favicon.ico" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
      </Head>
      <body className="bg-white antialiased">
        <Main />        {/* ← page yahan render hota hai */}
        <NextScript />  {/* ← Next.js ke scripts */}
      </body>
    </Html>
  );
}
\\\`\\\`\\\`

### Kaam kya aaya?

- \\\`<html lang>\\\`, \\\`<body class>\\\` set karna
- Favicon, preconnect hints
- Styled-components / emotion ka server-rendered stylesheet inject
- JSON-LD structured data (global, not per-page)

### Kya AVOID karna chahiye?

| ❌ Don't                             | ✅ Do (where instead?)             |
|-------------------------------------|------------------------------------|
| React hooks (\\\`useState\\\`, \\\`useEffect\\\`) | _document server-only hai         |
| Data fetching                       | \\\`getServerSideProps\\\` in pages    |
| Per-page \\\`<title>\\\`, meta tags       | \\\`next/head\\\` in individual pages   |
| Global CSS import                   | \\\`_app.tsx\\\` me import karo         |
| Interactive components              | Server-only renders, hydration fail|

### App Router me zaroorat nahi

App Router me \\\`_document\\\` ka concept hi nahi — \\\`app/layout.tsx\\\` directly \\\`<html>\\\` aur \\\`<body>\\\` render karta hai, dono ek jagah.

### Mistakes

- ❌ \\\`<title>\\\` yahan set karna — har page pe same title ho jaayega
- ❌ \\\`getInitialProps\\\` _document me define karna — pura app ka static optimization off ho jaata hai
- ❌ CSS yahan import karna — error
- ❌ Click handlers, state — won't work`,
    example: `// ========== Minimal valid _document.tsx ==========
// pages/_document.tsx
import { Html, Head, Main, NextScript } from 'next/document';

export default function Document() {
  return (
    <Html lang="en">
      <Head />
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}

// ========== With common additions ==========
import { Html, Head, Main, NextScript } from 'next/document';

export default function Document() {
  return (
    <Html lang="en" data-theme="light">
      <Head>
        {/* Preconnect to origins we'll fetch from */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://cdn.example.com" crossOrigin="anonymous" />

        {/* Favicons, PWA icons */}
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/apple-icon.png" />
        <link rel="manifest" href="/manifest.json" />

        {/* Theme color for mobile browser chrome */}
        <meta name="theme-color" content="#ffffff" />

        {/* Anti-FOUC theme script (set data-theme before React hydrates) */}
        <script
          dangerouslySetInnerHTML={{
            __html: \\\`
              try {
                var t = localStorage.getItem('theme') || 'light';
                document.documentElement.dataset.theme = t;
              } catch(e) {}
            \\\`,
          }}
        />

        {/* Global structured data (Organization info) */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Organization',
              name: 'My Company',
              url: 'https://example.com',
            }),
          }}
        />
      </Head>
      <body className="bg-white text-gray-900 antialiased">
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}

// ========== styled-components SSR integration ==========
// pages/_document.tsx
import Document, { DocumentContext, Html, Head, Main, NextScript } from 'next/document';
import { ServerStyleSheet } from 'styled-components';

export default class MyDocument extends Document {
  static async getInitialProps(ctx: DocumentContext) {
    const sheet = new ServerStyleSheet();
    const originalRenderPage = ctx.renderPage;

    try {
      ctx.renderPage = () =>
        originalRenderPage({
          enhanceApp: (App) => (props) => sheet.collectStyles(<App {...props} />),
        });

      const initialProps = await Document.getInitialProps(ctx);
      return {
        ...initialProps,
        styles: [initialProps.styles, sheet.getStyleElement()],
      };
    } finally {
      sheet.seal();
    }
  }

  render() {
    return (
      <Html lang="en">
        <Head />
        <body>
          <Main />
          <NextScript />
        </body>
      </Html>
    );
  }
}

// ========== ❌ WRONG patterns ==========

// ❌ Hooks don't work (server-only file)
// import { useState } from 'react';
// export default function Document() {
//   const [theme, setTheme] = useState('light');  // ERROR: hooks can't be used here
//   return <Html>...</Html>;
// }

// ❌ Per-page title here — don't
// <title>Home Page</title>   ← Use next/head in pages instead

// ❌ Global CSS import — not allowed
// import '@/styles/globals.css';  ← Move to _app.tsx

// ========== App Router equivalent (no _document needed) ==========
// app/layout.tsx covers BOTH _app and _document responsibilities
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body className="bg-white antialiased">
        {children}
      </body>
    </html>
  );
}
`,
  },
  {
    question: "What are route groups in the App Router, and why are they useful?",
    difficulty: 'Medium',
    answer: `A **route group** uses a folder name wrapped in parentheses — \`(groupName)\` — that is **not** included in the URL path.

**Example**:
\`\`\`
app/
  (marketing)/
    page.tsx          → /
    about/page.tsx    → /about
    layout.tsx        ← wraps / and /about
  (shop)/
    products/page.tsx → /products
    cart/page.tsx     → /cart
    layout.tsx        ← wraps /products and /cart
\`\`\`

**Why they're useful**:
1. **Multiple root layouts** — the marketing site uses one layout (hero fonts, dark theme), the shop uses another (dashboard chrome), even though both live at the root URL. Without route groups, you can only have one root layout.
2. **Organize code** without affecting URLs — group auth pages under \`(auth)/\`, admin pages under \`(admin)/\`, keeping file tree clean.
3. **Opt specific routes into a layout** without touching the URL. E.g., \`(authenticated)\` wraps all logged-in pages; \`(public)\` wraps marketing.
4. **Separate concerns** in a large app — each team's routes in their own group.

**Important**:
- Parentheses are ignored in URL generation.
- You can **nest** them: \`app/(dashboard)/(admin)/users/page.tsx\` → \`/users\`.
- **Cannot have two files with the same resolved path** — e.g., \`app/(a)/page.tsx\` and \`app/(b)/page.tsx\` both resolve to \`/\` — conflict.
- Each group that has a \`layout.tsx\` becomes a layout boundary.

**Not the same as** parallel routes (\`@slot\`) or intercepting routes (\`(.)\`).`,
    hinglish: `### Idea

Normal me folder = URL segment. Lekin agar folder ka naam **\\\`(parentheses)\\\`** me ho, woh URL me nahi dikhta — bas file organization + alag layouts ke liye hota hai.

### Example

\\\`\\\`\\\`
app/
  (marketing)/
    page.tsx           → /
    about/page.tsx     → /about
    layout.tsx         ← marketing pages ka wrapper
  (shop)/
    layout.tsx         ← shop pages ka separate wrapper
    products/page.tsx  → /products
    cart/page.tsx      → /cart
\\\`\\\`\\\`

URL me \\\`/marketing/about\\\` nahi, sirf \\\`/about\\\`. Parentheses invisible.

### Kyun useful?

**1. Multiple root layouts** — Marketing pe hero-style layout, shop pe admin-style. Without route groups, sirf ek \\\`app/layout.tsx\\\` possible.

\\\`\\\`\\\`
app/
  (marketing)/
    layout.tsx    ← hero, dark theme
    page.tsx
  (shop)/
    layout.tsx    ← dashboard chrome, light theme
    products/page.tsx
\\\`\\\`\\\`

**2. Code organization** — URLs clean rakhne ke liye files group karna

\\\`\\\`\\\`
app/
  (auth)/
    login/page.tsx     → /login
    signup/page.tsx    → /signup
    forgot/page.tsx    → /forgot
  (dashboard)/
    layout.tsx         ← auth check + sidebar
    dashboard/page.tsx → /dashboard
    settings/page.tsx  → /settings
\\\`\\\`\\\`

**3. Opt-in layout** — kuch pages ko ek layout milega, kuch ko nahi, URL same tree me

**4. Large team** — har team ka code apne group me

### Nesting

\\\`\\\`\\\`
app/
  (dashboard)/
    (admin)/
      users/page.tsx   → /users
\\\`\\\`\\\`

### Important rules

- Parentheses URL me invisible
- **Conflict**: \\\`app/(a)/page.tsx\\\` aur \\\`app/(b)/page.tsx\\\` — dono \\\`/\\\` resolve karte hain → build error
- Har group jisme \\\`layout.tsx\\\` hai, woh layout boundary banta hai

### Pages Router me

Pages Router me ye feature nahi hai. Multiple layouts manual plumbing karni padti thi \\\`getLayout\\\` function se.

### Mistakes

- ❌ Same URL do groups me duplicate — build fail
- ❌ \\\`(folder)\\\` naam me actual special char use karna
- ❌ Expect karna ki \\\`/marketing/about\\\` URL ban jaayega — nahi, parentheses hide karte hain`,
    example: `// ========== 1. Multiple root layouts via route groups ==========
// File tree:
// app/
//   (marketing)/
//     layout.tsx         → wraps only marketing pages
//     page.tsx           → /
//     about/page.tsx     → /about
//     pricing/page.tsx   → /pricing
//   (dashboard)/
//     layout.tsx         → wraps dashboard pages (different look)
//     dashboard/page.tsx → /dashboard
//     settings/page.tsx  → /settings

// app/(marketing)/layout.tsx
export default function MarketingLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="marketing bg-gradient-to-br from-purple-900 to-black min-h-screen text-white">
      <header className="hero-nav">
        <Link href="/">Home</Link>
        <Link href="/about">About</Link>
        <Link href="/pricing">Pricing</Link>
      </header>
      <main>{children}</main>
      <footer>Marketing footer</footer>
    </div>
  );
}

// app/(dashboard)/layout.tsx
export default function DashboardLayout({ children }) {
  return (
    <div className="dashboard flex">
      <aside className="sidebar">
        <Link href="/dashboard">Overview</Link>
        <Link href="/settings">Settings</Link>
      </aside>
      <main className="flex-1">{children}</main>
    </div>
  );
}

// Note: because there's NO app/layout.tsx at the root in this setup,
// each group's layout must include its own <html> and <body>.

// ========== 2. Organize auth pages separately ==========
// app/
//   (auth)/
//     layout.tsx           → centered card layout
//     login/page.tsx       → /login
//     signup/page.tsx      → /signup
//     forgot/page.tsx      → /forgot
//   (app)/
//     layout.tsx           → auth-required layout
//     dashboard/page.tsx   → /dashboard
//     items/[id]/page.tsx  → /items/:id

// app/(auth)/layout.tsx
export default function AuthLayout({ children }) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="w-full max-w-md bg-white p-8 rounded shadow">{children}</div>
    </div>
  );
}

// app/(app)/layout.tsx
import { auth } from '@/auth';
import { redirect } from 'next/navigation';

export default async function AppLayout({ children }) {
  const session = await auth();
  if (!session?.user) redirect('/login');

  return (
    <div className="flex">
      <Sidebar user={session.user} />
      <main className="flex-1 p-6">{children}</main>
    </div>
  );
}

// ========== 3. Nested groups ==========
// app/
//   (dashboard)/
//     layout.tsx              → sidebar
//     page.tsx                → /
//     (admin)/
//       layout.tsx            → admin-only check
//       users/page.tsx        → /users
//       audit-logs/page.tsx   → /audit-logs
//     profile/page.tsx        → /profile

// app/(dashboard)/(admin)/layout.tsx
import { auth } from '@/auth';
import { redirect } from 'next/navigation';

export default async function AdminLayout({ children }) {
  const session = await auth();
  if (!session?.user || session.user.role !== 'admin') redirect('/');
  return (
    <>
      <div className="admin-banner">Admin area</div>
      {children}
    </>
  );
}

// ========== ❌ Conflict example ==========
// app/
//   (a)/page.tsx     → /
//   (b)/page.tsx     → /         ← BUILD ERROR: two pages resolve to the same path

// ========== Route group vs regular folder ==========
// With parentheses: URL stays clean
// app/(team)/dashboard/page.tsx  → /dashboard

// Without parentheses: part of URL
// app/team/dashboard/page.tsx    → /team/dashboard
`,
  },
  {
    question: "How do nested layouts in the App Router help preserve UI state across navigation?",
    difficulty: 'Hard',
    answer: `Nested layouts in the App Router form a **persistent component tree**: as you navigate between sibling pages under the same layout, React/Next.js **does not unmount the layout** — only the \`children\` slot (the page below) swaps.

**What stays mounted** when you navigate \`/dashboard/sales\` → \`/dashboard/users\`:
- \`app/layout.tsx\` (root)
- \`app/dashboard/layout.tsx\`
- Any state/refs/scroll inside those layouts

**What swaps**:
- The \`children\` slot — i.e., the content inside \`<DashboardLayout>{children}</DashboardLayout>\`.
- The \`sales/page.tsx\` component unmounts; \`users/page.tsx\` mounts.

**Why this matters**:
1. **State preservation** — a sidebar's \`useState\` for \`collapsed\`, a dropdown's open state, scroll position inside a layout's scrollable region — all preserved.
2. **Expensive subscriptions** — a WebSocket started in a layout stays connected during intra-section navigation.
3. **Form draft** typed in a side panel in the layout doesn't vanish when you click a different page link.
4. **Smoother UX** — no re-flash of shared chrome; only the main area updates.

**Pages Router comparison**: your sidebar in \`_app.tsx\` is persisted similarly, but per-route layouts required manual \`getLayout\` plumbing. App Router makes nesting first-class.

**Edge cases**:
- \`router.push(same path)\` doesn't force remount; use \`router.refresh()\` to re-fetch Server Components without remounting Client components.
- A layout file change in dev triggers a reload; production preserves state.
- If you change the layout's props (e.g., different dynamic segment), it re-renders but stays mounted.
- Navigating **across** layouts (to a sibling route group) remounts both — because the layout tree differs.`,
    hinglish: `### Idea

App Router me layouts **persist** karte hain navigation ke beech. Matlab \\\`/dashboard/sales\\\` se \\\`/dashboard/users\\\` pe gaye to **\\\`DashboardLayout\\\` unmount nahi hoga**, sirf uske andar wala page swap hoga.

### Visual

\\\`\\\`\\\`
/dashboard/sales → /dashboard/users navigation

Before:                       After:
<RootLayout>                  <RootLayout>       ← SAME instance
  <DashboardLayout>             <DashboardLayout>  ← SAME instance (state preserved!)
    <SalesPage />                  <UsersPage />    ← NEW (swapped)
  </DashboardLayout>             </DashboardLayout>
</RootLayout>                 </RootLayout>
\\\`\\\`\\\`

### Fayda — state preserve

\\\`DashboardLayout\\\` me \\\`useState\\\` tha \\\`collapsed\\\`? Sidebar open karke navigate karo → **aur bhi open hi rahegi** on next page.

### Real-world examples

**1. Collapsible sidebar**
\\\`\\\`\\\`jsx
// app/dashboard/layout.tsx
'use client';
import { useState } from 'react';

export default function DashboardLayout({ children }) {
  const [collapsed, setCollapsed] = useState(false);
  // ↑ /dashboard/sales → /dashboard/users pe preserve
  return (
    <div>
      <aside className={collapsed ? 'w-16' : 'w-64'}>
        <button onClick={() => setCollapsed(c => !c)}>Toggle</button>
      </aside>
      <main>{children}</main>
    </div>
  );
}
\\\`\\\`\\\`

**2. WebSocket connection**
\\\`\\\`\\\`jsx
'use client';
useEffect(() => {
  const ws = new WebSocket('wss://notifications.example.com');
  ws.onmessage = (e) => showToast(e.data);
  return () => ws.close();
}, []);
// Pure dashboard me navigation — WS live rehti hai
\\\`\\\`\\\`

**3. Form draft in side panel** — user ne tabs switch kar diye, panel ka text intact.

### Pages Router vs App Router

Pages Router me ye manually karna padta tha \\\`getLayout\\\` pattern se. App Router me **built-in, zero config** — bas \\\`layout.tsx\\\` bana, nesting automatic.

### Edge cases

- \\\`router.push(sameUrl)\\\` — nothing remounts
- \\\`router.refresh()\\\` — Server Components re-fetch, Client state preserved
- **Across route groups** navigate karoge (e.g., \\\`(dashboard)\\\` se \\\`(marketing)\\\` me) — layouts differ, sab remount
- Dev me layout file edit → full reload; production me preserve

### Mistakes

- ❌ Expect karna ki pure page ke children change pe layout state bhi change — nope, preserve
- ❌ Heavy data layout me fetch karna assuming "once-load" — pehli visit pe hi hoga, lekin layout sticky rehta hai so state leak possible across different sections
- ❌ Client-only state (localStorage sync) ko layout pe depend karna bina careful init`,
    example: `// ========== File tree ==========
// app/
//   layout.tsx                → root (<html><body>)
//   dashboard/
//     layout.tsx              → sidebar + state
//     page.tsx                → /dashboard
//     sales/page.tsx          → /dashboard/sales
//     users/page.tsx          → /dashboard/users
//     settings/page.tsx       → /dashboard/settings

// ========== DashboardLayout with preserved state ==========
// app/dashboard/layout.tsx
'use client';
import { useState, useEffect, ReactNode } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function DashboardLayout({ children }: { children: ReactNode }) {
  const [collapsed, setCollapsed] = useState(false);
  const [notifications, setNotifications] = useState<string[]>([]);
  const pathname = usePathname();

  // WebSocket for notifications — stays alive across intra-dashboard nav
  useEffect(() => {
    const ws = new WebSocket('wss://realtime.example.com/notifications');
    ws.onmessage = (e) => setNotifications(prev => [...prev, e.data]);
    return () => ws.close();
  }, []);

  return (
    <div className="flex h-screen">
      <aside className={collapsed ? 'w-16' : 'w-64'}>
        <button onClick={() => setCollapsed(c => !c)}>
          {collapsed ? '→' : '←'}
        </button>
        <nav>
          <NavLink href="/dashboard" active={pathname === '/dashboard'}>Overview</NavLink>
          <NavLink href="/dashboard/sales" active={pathname === '/dashboard/sales'}>Sales</NavLink>
          <NavLink href="/dashboard/users" active={pathname === '/dashboard/users'}>Users</NavLink>
          <NavLink href="/dashboard/settings" active={pathname === '/dashboard/settings'}>Settings</NavLink>
        </nav>
        {notifications.length > 0 && <div className="badge">{notifications.length}</div>}
      </aside>
      <main className="flex-1 overflow-auto p-6">{children}</main>
    </div>
  );
}

function NavLink({ href, active, children }) {
  return (
    <Link href={href} className={active ? 'nav-active' : 'nav'}>
      {children}
    </Link>
  );
}

// ========== Pages ==========
// app/dashboard/sales/page.tsx (Server Component)
export default async function Sales() {
  const sales = await fetch('/api/sales', { cache: 'no-store' }).then(r => r.json());
  return <div>{/* table */}</div>;
}

// app/dashboard/users/page.tsx (Server Component)
export default async function Users() {
  const users = await fetch('/api/users', { cache: 'no-store' }).then(r => r.json());
  return <div>{/* list */}</div>;
}

// Navigation flow:
// 1. User at /dashboard/sales → collapses sidebar → notification arrives → counter = 1
// 2. User clicks /dashboard/users
//    - DashboardLayout: STAYS MOUNTED
//      → sidebar still collapsed ✓
//      → notification count = 1 ✓
//      → WebSocket connection intact ✓
//    - sales/page.tsx: UNMOUNTS
//    - users/page.tsx: MOUNTS
//    - Users data fetches server-side, streams in

// ========== router.refresh preserves Client state ==========
// After a mutation, refresh Server Components without remounting Client UI
'use client';
import { useRouter } from 'next/navigation';

export function CreateItemButton() {
  const router = useRouter();
  async function create() {
    await fetch('/api/items', { method: 'POST', body: JSON.stringify({ name: 'x' }) });
    router.refresh();  // ← Server Components re-fetch; my input, scroll, etc. preserved
  }
  return <button onClick={create}>Create</button>;
}

// ========== Across route groups → both remount ==========
// Navigate from (dashboard)/sales to (marketing)/pricing
// → the layout tree differs entirely → DashboardLayout UNMOUNTS
//   (sidebar collapsed state is LOST because we left the section)

// ========== Key prop to force remount within same layout ==========
// If you want to RESET state on param change:
// app/dashboard/[orgId]/layout.tsx
'use client';
export default function OrgLayout({ children, params }: { children: ReactNode; params: { orgId: string } }) {
  // Changing orgId in URL re-renders this layout but keeps it mounted.
  // To force remount of a nested component on orgId change:
  return <div key={params.orgId}>{children}</div>;
}
`,
  },
  {
    question: "What is i18n routing in Next.js, and what problem does it solve?",
    difficulty: 'Medium',
    answer: `**i18n (internationalization) routing** = serving different languages at **locale-prefixed URLs** like \`/en/about\` and \`/fr/about\`.

**Problems it solves**:
1. **Clear URL semantics** — users and search engines immediately see the locale.
2. **SEO** — each locale is a distinct URL Google can index separately; combined with \`hreflang\` tags, each language ranks for its own queries.
3. **Shareable** — \`/fr/pricing\` is a valid link for a French user.
4. **Easy switching** — the locale is a URL prefix you can swap.

**Two approaches in Next.js**:

**A. Pages Router — built-in i18n config**
\`\`\`js
// next.config.js
module.exports = {
  i18n: {
    locales: ['en', 'fr', 'hi'],
    defaultLocale: 'en',
    localeDetection: true,  // auto redirect based on Accept-Language
  },
};
\`\`\`
- Next.js adds locale prefix automatically and sets \`router.locale\` on every page.
- \`getStaticProps\`/\`getServerSideProps\` receive \`locale\` in context.

**B. App Router — DIY with middleware + \`[locale]\` segment** (no built-in i18n since v13)
\`\`\`
app/
  [locale]/
    layout.tsx
    page.tsx
    about/page.tsx
middleware.ts   ← detects locale, redirects / → /en, rewrites URLs
\`\`\`
Libraries that help: \`next-intl\`, \`next-i18next\` (Pages), \`next-international\`, \`paraglide-js\`.

**Translations**:
- Store as JSON per locale (\`messages/en.json\`, \`messages/fr.json\`).
- Load in layout, provide via context to Client Components.
- Server Components read directly (no hydration).

**SEO glue** — add \`hreflang\` via Metadata API:
\`\`\`tsx
alternates: {
  canonical: '/en/about',
  languages: { 'en': '/en/about', 'fr': '/fr/about', 'x-default': '/en/about' },
}
\`\`\``,
    hinglish: `### Idea

Different languages ke liye URLs me prefix add karna — \\\`/en/about\\\`, \\\`/fr/about\\\`, \\\`/hi/about\\\`.

### Problems solve

1. **SEO** — Google har locale ko alag URL samajhta hai → alag ranking
2. **Shareable** — \\\`/fr/pricing\\\` direct French user ko bhejo
3. **Clear semantics** — URL dekhte hi locale pata
4. **Easy switching** — prefix swap karke language toggle

### Pages Router — built-in config

\\\`\\\`\\\`js
// next.config.js
module.exports = {
  i18n: {
    locales: ['en', 'fr', 'hi'],
    defaultLocale: 'en',
    localeDetection: true,   // Accept-Language se auto redirect
  },
};
\\\`\\\`\\\`

Automatic: Next.js \\\`/\\\` ko \\\`/en/\\\` pe redirect karega browser preference ke basis pe. Pages me \\\`useRouter().locale\\\` milega.

\\\`\\\`\\\`jsx
// pages/about.tsx
import { useRouter } from 'next/router';

export default function About() {
  const { locale, locales, push, pathname } = useRouter();
  // locale: 'en', locales: ['en','fr','hi']
  return (
    <>
      <select value={locale} onChange={e => push(pathname, pathname, { locale: e.target.value })}>
        {locales.map(l => <option key={l}>{l}</option>)}
      </select>
      <h1>About — {locale}</h1>
    </>
  );
}
\\\`\\\`\\\`

### App Router — built-in i18n nahi!

v13+ me Next.js ne built-in i18n hata diya. Tumhe khud karna padta hai:

\\\`\\\`\\\`
app/
  [locale]/
    layout.tsx       ← locale read karo
    page.tsx         → /en, /fr, /hi
    about/page.tsx   → /en/about, /fr/about
middleware.ts        ← / ko detect ke / + locale pe redirect
\\\`\\\`\\\`

Middleware me Accept-Language parse karke redirect. Libraries easier:
- **next-intl** (most popular App Router)
- **next-international**
- **paraglide-js**

### Translations store

\\\`\\\`\\\`
messages/
  en.json  → { "welcome": "Welcome", "about": "About us" }
  fr.json  → { "welcome": "Bienvenue", "about": "À propos" }
  hi.json  → { "welcome": "Swagat", "about": "Hamare baare me" }
\\\`\\\`\\\`

Server Component me directly load karo:
\\\`\\\`\\\`jsx
// app/[locale]/page.tsx
import en from '@/messages/en.json';
import fr from '@/messages/fr.json';
import hi from '@/messages/hi.json';

const dict = { en, fr, hi };

export default async function Home({ params: { locale } }) {
  const t = dict[locale];
  return <h1>{t.welcome}</h1>;
}
\\\`\\\`\\\`

### SEO — hreflang tags

\\\`\\\`\\\`jsx
export const metadata = {
  alternates: {
    canonical: '/en/about',
    languages: {
      'en': '/en/about',
      'fr': '/fr/about',
      'hi': '/hi/about',
      'x-default': '/en/about',
    },
  },
};
\\\`\\\`\\\`

### Mistakes

- ❌ App Router me \\\`i18n\\\` config lagana — ignore hota hai
- ❌ hreflang miss karna — Google confused
- ❌ Client Component me dictionary pass karna without memoization — re-render
- ❌ Locale fallback na rakhna — unknown locale pe crash`,
    example: `// ========== Pages Router — built-in config ==========
// next.config.js
module.exports = {
  i18n: {
    locales: ['en', 'fr', 'hi'],
    defaultLocale: 'en',
    localeDetection: true,
    domains: [
      // Optional: different domain per locale
      // { domain: 'example.fr', defaultLocale: 'fr' },
    ],
  },
};

// pages/about.tsx
import { useRouter } from 'next/router';

const translations = {
  en: { title: 'About us', desc: 'We build software.' },
  fr: { title: 'À propos', desc: 'Nous créons des logiciels.' },
  hi: { title: 'Hamare baare me', desc: 'Hum software banate hain.' },
};

export default function About({ t }) {
  const router = useRouter();
  const { locale, locales, asPath } = router;

  function switchLocale(newLocale: string) {
    router.push(asPath, asPath, { locale: newLocale });
  }

  return (
    <>
      <select value={locale} onChange={e => switchLocale(e.target.value)}>
        {locales!.map(l => <option key={l}>{l}</option>)}
      </select>
      <h1>{t.title}</h1>
      <p>{t.desc}</p>
    </>
  );
}

export async function getStaticProps({ locale }: { locale: string }) {
  return { props: { t: translations[locale] ?? translations.en } };
}

// ========== App Router — DIY ==========
// middleware.ts
import { NextRequest, NextResponse } from 'next/server';

const LOCALES = ['en', 'fr', 'hi'];
const DEFAULT_LOCALE = 'en';

function detectLocale(req: NextRequest): string {
  const accept = req.headers.get('accept-language') ?? '';
  const first = accept.split(',')[0]?.split('-')[0];
  return LOCALES.includes(first) ? first : DEFAULT_LOCALE;
}

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // Skip if already has locale prefix
  const hasLocale = LOCALES.some(l =>
    pathname.startsWith(\\\`/\\\${l}/\\\`) || pathname === \\\`/\\\${l}\\\`
  );
  if (hasLocale) return NextResponse.next();

  // Redirect / → /en (or detected locale)
  const locale = detectLocale(req);
  const url = new URL(\\\`/\\\${locale}\\\${pathname}\\\`, req.url);
  return NextResponse.redirect(url);
}

export const config = {
  matcher: ['/((?!_next|api|favicon.ico|.*\\\\..*).*)'],
};

// app/[locale]/layout.tsx
import { notFound } from 'next/navigation';

const LOCALES = ['en', 'fr', 'hi'];

export function generateStaticParams() {
  return LOCALES.map(locale => ({ locale }));
}

export default function LocaleLayout({
  children,
  params: { locale },
}: {
  children: React.ReactNode;
  params: { locale: string };
}) {
  if (!LOCALES.includes(locale)) notFound();
  return (
    <html lang={locale}>
      <body>{children}</body>
    </html>
  );
}

// app/[locale]/page.tsx
import en from '@/messages/en.json';
import fr from '@/messages/fr.json';
import hi from '@/messages/hi.json';
import type { Metadata } from 'next';

const dict = { en, fr, hi } as const;

export async function generateMetadata({ params: { locale } }): Promise<Metadata> {
  const t = dict[locale as keyof typeof dict];
  return {
    title: t.homeTitle,
    alternates: {
      canonical: \\\`/\\\${locale}\\\`,
      languages: {
        en: '/en', fr: '/fr', hi: '/hi',
        'x-default': '/en',
      },
    },
  };
}

export default function Home({ params: { locale } }) {
  const t = dict[locale as keyof typeof dict];
  return (
    <>
      <h1>{t.welcome}</h1>
      <p>{t.description}</p>
      <LocaleSwitcher currentLocale={locale} />
    </>
  );
}

// ========== Locale switcher Client Component ==========
// app/[locale]/LocaleSwitcher.tsx
'use client';
import { useRouter, usePathname } from 'next/navigation';

export function LocaleSwitcher({ currentLocale }: { currentLocale: string }) {
  const router = useRouter();
  const pathname = usePathname();

  function switchTo(newLocale: string) {
    // Replace only the locale segment in the path
    const parts = pathname.split('/');
    parts[1] = newLocale;
    router.push(parts.join('/'));
  }

  return (
    <select value={currentLocale} onChange={e => switchTo(e.target.value)}>
      <option value="en">English</option>
      <option value="fr">Français</option>
      <option value="hi">हिन्दी</option>
    </select>
  );
}

// ========== With next-intl (recommended library) ==========
// Install: npm install next-intl
// next-intl handles the middleware, translations, hooks (useTranslations), SSR,
// formatDate/formatNumber for locale, etc.
// See https://next-intl-docs.vercel.app
`,
  },
  {
    question: "What is basePath and when would you use it?",
    difficulty: 'Medium',
    answer: `**\`basePath\`** is a setting in \`next.config.js\` that **prefixes every route** your Next.js app serves. Instead of running at the domain root, your app lives under a sub-path.

**Example**: with \`basePath: '/docs'\`, your home page is served at \`/docs\` (not \`/\`), API routes at \`/docs/api/*\`, etc.

**When to use**:
1. **Hosting multiple apps on one domain** — one Next.js app at \`/docs\`, another at \`/app\`, both behind a single reverse proxy on \`example.com\`.
2. **Deploying under a reverse-proxy sub-path** — nginx routes \`example.com/mynewapp/*\` → your Next.js app; you set \`basePath: '/mynewapp'\` so URLs resolve correctly.
3. **Monorepo micro-frontends** — each sub-app has its own prefix.
4. **Legacy integrations** — slotting a Next.js app under an existing site's path.

**What Next.js does for you**:
- \`<Link href="/about">\` auto-prefixes to \`/docs/about\`.
- \`router.push('/x')\` auto-prefixes to \`/docs/x\`.
- Static assets (JS chunks, images under \`/_next/*\`) move to \`/docs/_next/*\`.
- \`public/\` files (e.g., \`/favicon.ico\`) serve at \`/docs/favicon.ico\`.

**What you must handle**:
- **External API calls** inside your code: \`/api/x\` needs to be \`/docs/api/x\`. Use \`process.env.NEXT_PUBLIC_BASE_PATH\` constant, or import from \`next/config\`.
- **Hardcoded \`<img src="/foo.png">\`** — switch to \`next/image\` with imports, or import \`basePath\`.
- **Middleware matcher** should still match on real paths (basePath is stripped before matching).

**Pitfall**: if you change \`basePath\` later, all external links/bookmarks break — plan early.

**Related**: \`assetPrefix\` — like basePath but only for static assets (useful when serving JS/images from a CDN at a different origin).`,
    hinglish: `### \\\`basePath\\\` ka matlab

Tumhari app **sub-path pe serve hoti hai**, root pe nahi. E.g., \\\`example.com/docs\\\` pe app chalti hai, \\\`example.com\\\` pe nahi.

### Kab use karte ho?

1. **Ek domain pe multiple apps** — \\\`/docs\\\` pe docs site, \\\`/app\\\` pe main app, dono alag Next.js
2. **Reverse proxy sub-path** — nginx \\\`example.com/mynewapp/*\\\` ko tumhari app pe route karta hai
3. **Monorepo / micro-frontends** — har app ka alag prefix
4. **Legacy integration** — purane site ke andar ek section Next.js ka

### Setup

\\\`\\\`\\\`js
// next.config.js
module.exports = {
  basePath: '/docs',
};
\\\`\\\`\\\`

Isse har URL automatic prefix ho jaata hai:
- Home \\\`/docs\\\`
- About \\\`/docs/about\\\`
- API \\\`/docs/api/users\\\`
- Static \\\`/docs/_next/static/...\\\`

### Next.js khud karta hai

- \\\`<Link href="/about">\\\` → actually \\\`/docs/about\\\` navigate
- \\\`router.push('/x')\\\` → \\\`/docs/x\\\`
- \\\`public/logo.png\\\` → \\\`/docs/logo.png\\\`
- All chunks, images automatic

### Tumhe khud handle karna hai

\\\`\\\`\\\`jsx
// ❌ Hardcoded path (nahi chalega external calls me)
await fetch('/api/users');   // browser me /api/users pe jayega, 404!

// ✓ Use env var
const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? '';
await fetch(\\\`\\\${BASE}/api/users\\\`);
\\\`\\\`\\\`

Ya use \\\`next/config\\\`:
\\\`\\\`\\\`js
import getConfig from 'next/config';
const { publicRuntimeConfig } = getConfig();
\\\`\\\`\\\`

### Hardcoded img sources

\\\`\\\`\\\`jsx
// ❌ <img src="/logo.png" />   → /logo.png (missing basePath)

// ✓ next/image import
import logo from '@/public/logo.png';
<Image src={logo} alt="logo" />  // ← correctly prefixed
\\\`\\\`\\\`

### Env me set karo

\\\`\\\`\\\`bash
# .env
NEXT_PUBLIC_BASE_PATH=/docs
\\\`\\\`\\\`

\\\`\\\`\\\`js
// next.config.js
module.exports = {
  basePath: process.env.NEXT_PUBLIC_BASE_PATH,
};
\\\`\\\`\\\`

Isse dev + prod me same consistent.

### Related: \\\`assetPrefix\\\`

\\\`basePath\\\` saari URLs prefix karta hai. \\\`assetPrefix\\\` **sirf static assets** (JS, CSS, images) ko CDN pe prefix karta hai, routes wahin rahte hain:

\\\`\\\`\\\`js
module.exports = {
  assetPrefix: 'https://cdn.example.com',
};
// /_next/static → https://cdn.example.com/_next/static
// Page URLs same rahte hain
\\\`\\\`\\\`

### Pitfalls

- ❌ \\\`basePath\\\` change karna existing live app pe — saari external links/bookmarks break
- ❌ Hardcoded \\\`fetch('/api/...')\\\` — 404 under basePath
- ❌ \\\`public/\\\` folder me ulte tareeke se images reference — missing prefix
- ❌ Middleware matcher me basePath include karna — strip ho chuka hai matcher se pehle`,
    example: `// ========== Setup ==========
// next.config.js
/** @type {import('next').NextConfig} */
module.exports = {
  basePath: '/docs',
  // (Optional) if you want to disable this during dev
  // basePath: process.env.NODE_ENV === 'production' ? '/docs' : '',
};

// URL mapping after basePath: '/docs'
// app/page.tsx        → /docs
// app/about/page.tsx  → /docs/about
// app/api/x/route.ts  → /docs/api/x
// public/favicon.ico  → /docs/favicon.ico
// /_next/*            → /docs/_next/*

// ========== <Link> and router auto-prefix ==========
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export function Nav() {
  const router = useRouter();
  return (
    <>
      <Link href="/about">About</Link>  {/* renders href="/docs/about" */}
      <button onClick={() => router.push('/dashboard')}>
        Dashboard  {/* navigates to /docs/dashboard */}
      </button>
    </>
  );
}

// ========== Fetching your own API ==========
// ❌ WRONG — will hit / not /docs
await fetch('/api/users');

// ✓ RIGHT — use env var
const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? '';
await fetch(\\\`\\\${BASE}/api/users\\\`);

// Alternative — next/config
// pages/_app.tsx or any file
// import getConfig from 'next/config';
// const { publicRuntimeConfig } = getConfig();
// const basePath = publicRuntimeConfig.basePath;

// Set the env:
// .env.local
// NEXT_PUBLIC_BASE_PATH=/docs

// ========== Images — prefer next/image with imports ==========
// ❌ Hardcoded
// <img src="/logo.png" />   → /logo.png (missing /docs)

// ✓ Use next/image with import
import Image from 'next/image';
import logo from '../public/logo.png';
export function Logo() {
  return <Image src={logo} alt="logo" width={100} height={40} />;
  // next/image handles basePath automatically
}

// If you MUST use <img> with a public path:
const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? '';
<img src={\\\`\\\${BASE}/logo.png\\\`} alt="logo" />

// ========== Middleware ==========
// middleware runs on real URLs. basePath is stripped BEFORE matcher.
// middleware.ts
export function middleware(req: NextRequest) {
  // req.nextUrl.pathname does NOT include basePath
  // so write matchers as if basePath doesn't exist
  if (req.nextUrl.pathname.startsWith('/api')) {
    // ...
  }
  return NextResponse.next();
}
export const config = {
  matcher: ['/api/:path*', '/dashboard/:path*'],
  // not '/docs/api/...'
};

// ========== External redirects — include basePath ==========
// next.config.js
module.exports = {
  basePath: '/docs',
  async redirects() {
    return [
      {
        source: '/old',         // matches /docs/old
        destination: '/new',    // redirects to /docs/new
        permanent: true,
      },
      {
        source: '/external',
        destination: 'https://other-site.com',  // external URLs are NOT prefixed
        permanent: false,
      },
    ];
  },
};

// ========== assetPrefix — serve assets from CDN ==========
// next.config.js (production only)
module.exports = {
  assetPrefix: process.env.NODE_ENV === 'production' ? 'https://cdn.example.com' : '',
};
// /_next/static/chunks/main.js → https://cdn.example.com/_next/static/chunks/main.js
// Page URLs stay on your origin — only static assets go to CDN.

// ========== Nginx behind basePath ==========
// /etc/nginx/sites-available/example.com
// server {
//   server_name example.com;
//   location /docs/ {
//     proxy_pass http://127.0.0.1:3000/;   // trailing slashes matter
//     proxy_set_header Host $host;
//     proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
//     proxy_set_header X-Forwarded-Proto $scheme;
//   }
// }
`,
  },
  {
    question: "How do you share TypeScript types between a Next.js API endpoint and the frontend?",
    difficulty: 'Medium',
    answer: `Share types in a **common module** (e.g., \`/lib/types.ts\` or \`/types/*\`), then import from both the API handler and the UI code.

**Minimum pattern**:
\`\`\`ts
// types/user.ts
export type User = { id: string; name: string; email: string; role: 'admin' | 'user' };
export type CreateUserInput = { name: string; email: string; password: string };
export type ApiResult<T> = { data: T } | { error: string };
\`\`\`

\`\`\`ts
// app/api/users/route.ts
import type { User, CreateUserInput, ApiResult } from '@/types/user';
export async function POST(req: Request): Promise<Response> {
  const body: CreateUserInput = await req.json();
  const user: User = await db.user.create({ data: body });
  const result: ApiResult<User> = { data: user };
  return Response.json(result);
}
\`\`\`

\`\`\`tsx
// app/users/new/page.tsx
import type { CreateUserInput, User, ApiResult } from '@/types/user';
async function createUser(input: CreateUserInput): Promise<User> {
  const res = await fetch('/api/users', { method: 'POST', body: JSON.stringify(input) });
  const json: ApiResult<User> = await res.json();
  if ('error' in json) throw new Error(json.error);
  return json.data;
}
\`\`\`

**Better patterns**:
1. **Infer from schema** — define a **Zod** schema once; derive the type with \`z.infer<typeof schema>\`. The schema validates at runtime (server) **and** gives you the TS type.
   \`\`\`ts
   import { z } from 'zod';
   export const UserSchema = z.object({ id: z.string(), name: z.string(), email: z.string().email() });
   export type User = z.infer<typeof UserSchema>;
   \`\`\`
2. **tRPC** — end-to-end typesafe API. You define procedures on the server; the client gets typed call signatures automatically, no manual types.
3. **GraphQL + codegen** (\`graphql-codegen\`) — generates TS types from your schema.
4. **OpenAPI + \`openapi-typescript\`** — generate types from an OpenAPI spec.

**Avoid duplicate definitions**: never redeclare the same shape in the Client. Always import from one source.

**Caveat**: a type is **compile-time only** — it won't validate runtime data. Always validate API input server-side (Zod, Yup, Joi) regardless of types.`,
    hinglish: `### Idea

Ek file me type define karo. Dono API handler aur UI code waha se import kare. Duplicate nahi.

### Basic pattern

\\\`\\\`\\\`ts
// types/user.ts
export type User = {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'user';
};

export type CreateUserInput = {
  name: string;
  email: string;
  password: string;
};

export type ApiResult<T> = { data: T } | { error: string };
\\\`\\\`\\\`

**Server use**:
\\\`\\\`\\\`ts
// app/api/users/route.ts
import type { CreateUserInput, User, ApiResult } from '@/types/user';

export async function POST(req: Request) {
  const body: CreateUserInput = await req.json();
  const user: User = await db.user.create({ data: body });
  const result: ApiResult<User> = { data: user };
  return Response.json(result);
}
\\\`\\\`\\\`

**Client use**:
\\\`\\\`\\\`tsx
import type { CreateUserInput, User, ApiResult } from '@/types/user';

async function createUser(input: CreateUserInput): Promise<User> {
  const res = await fetch('/api/users', {
    method: 'POST',
    body: JSON.stringify(input),
  });
  const json: ApiResult<User> = await res.json();
  if ('error' in json) throw new Error(json.error);
  return json.data;
}
\\\`\\\`\\\`

### Zod se infer karo — best of both worlds

Zod schema ek baar define karo. Type aur runtime validation dono milti hain:

\\\`\\\`\\\`ts
// types/user.ts
import { z } from 'zod';

export const UserSchema = z.object({
  id: z.string().uuid(),
  name: z.string().min(1).max(100),
  email: z.string().email(),
  role: z.enum(['admin', 'user']),
});

export const CreateUserSchema = UserSchema.pick({ name: true, email: true })
  .extend({ password: z.string().min(8) });

export type User = z.infer<typeof UserSchema>;
export type CreateUserInput = z.infer<typeof CreateUserSchema>;
\\\`\\\`\\\`

API me validation:
\\\`\\\`\\\`ts
export async function POST(req: Request) {
  const body = await req.json();
  const parsed = CreateUserSchema.safeParse(body);
  if (!parsed.success) {
    return Response.json({ error: parsed.error.message }, { status: 400 });
  }
  // parsed.data typed as CreateUserInput automatically
  const user = await db.user.create({ data: parsed.data });
  return Response.json({ data: user });
}
\\\`\\\`\\\`

### Advanced — tRPC

Pure type-safe API, bina type duplicate ke:

\\\`\\\`\\\`ts
// server/trpc.ts
export const appRouter = router({
  user: {
    create: publicProcedure
      .input(CreateUserSchema)
      .mutation(async ({ input }) => {
        return db.user.create({ data: input });
      }),
  },
});
export type AppRouter = typeof appRouter;
\\\`\\\`\\\`

\\\`\\\`\\\`tsx
// client
const user = await trpc.user.create.mutate({ name: 'A', email: 'a@x.com', password: '12345678' });
// Autocomplete + types — zero manual type definition
\\\`\\\`\\\`

### Important caveat

**Type = compile-time only**. Runtime data (user input, API response) validate karo always with Zod/Yup. Type ne bas IDE helped kiya — runtime me koi guarantee nahi.

### Common pattern

\\\`\\\`\\\`
types/
  user.ts        ← shared types
  post.ts
  api.ts         ← common API types (ApiResult, ApiError)
lib/
  api-client.ts  ← fetch wrappers with correct types
\\\`\\\`\\\`

### Mistakes

- ❌ Client me \\\`interface User {...}\\\` aur server me alag \\\`interface User\\\` — drift, mismatched
- ❌ Type as validation — runtime data pe type ko trust karna
- ❌ Server-only types (\\\`Prisma.User\\\` with methods) client me import — browser bundle me ORM code
- ❌ Response body ko \\\`as\\\` se cast karna without validation — bug when API changes`,
    example: `// ========== 1. Shared types file ==========
// types/user.ts
export type User = {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'user';
  createdAt: string;   // ISO string, not Date (JSON-serialized)
};

export type CreateUserInput = {
  name: string;
  email: string;
  password: string;
};

export type UpdateUserInput = Partial<Omit<User, 'id' | 'createdAt'>>;

export type ApiResult<T> = { data: T } | { error: string; code?: string };

// ========== 2. API using the types ==========
// app/api/users/route.ts
import { NextResponse } from 'next/server';
import type { CreateUserInput, User, ApiResult } from '@/types/user';
import { db } from '@/lib/db';

export async function GET(): Promise<NextResponse<ApiResult<User[]>>> {
  const users = await db.user.findMany();
  const payload: ApiResult<User[]> = { data: users.map(serializeUser) };
  return NextResponse.json(payload);
}

export async function POST(req: Request): Promise<NextResponse<ApiResult<User>>> {
  const body = (await req.json()) as CreateUserInput;
  const user = await db.user.create({ data: body });
  return NextResponse.json({ data: serializeUser(user) });
}

function serializeUser(u: any): User {
  return {
    id: u.id,
    name: u.name,
    email: u.email,
    role: u.role,
    createdAt: u.createdAt.toISOString(),   // Date → string
  };
}

// ========== 3. Client fetch wrappers ==========
// lib/api-client.ts
import type { ApiResult, User, CreateUserInput } from '@/types/user';

async function request<T>(url: string, init?: RequestInit): Promise<T> {
  const res = await fetch(url, init);
  const json: ApiResult<T> = await res.json();
  if ('error' in json) throw new Error(json.error);
  return json.data;
}

export const api = {
  users: {
    list: () => request<User[]>('/api/users'),
    create: (input: CreateUserInput) =>
      request<User>('/api/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(input),
      }),
    get: (id: string) => request<User>(\\\`/api/users/\\\${id}\\\`),
  },
};

// Usage from any Client Component:
// 'use client';
// import { api } from '@/lib/api-client';
// const user = await api.users.create({ name, email, password });

// ========== 4. Zod — schema + type together ==========
// types/user.ts
import { z } from 'zod';

export const UserSchema = z.object({
  id: z.string().uuid(),
  name: z.string().min(1).max(100),
  email: z.string().email(),
  role: z.enum(['admin', 'user']),
  createdAt: z.string().datetime(),
});

export const CreateUserSchema = z.object({
  name: z.string().min(1).max(100),
  email: z.string().email(),
  password: z.string().min(8),
});

export const UpdateUserSchema = UserSchema.pick({ name: true, email: true, role: true }).partial();

// Inferred types
export type User = z.infer<typeof UserSchema>;
export type CreateUserInput = z.infer<typeof CreateUserSchema>;
export type UpdateUserInput = z.infer<typeof UpdateUserSchema>;

// ========== Server validates with the SAME schema ==========
// app/api/users/route.ts
import { CreateUserSchema } from '@/types/user';
import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  const body = await req.json();
  const parsed = CreateUserSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: 'Invalid input', details: parsed.error.flatten() },
      { status: 400 },
    );
  }
  // parsed.data is typed as CreateUserInput — safe to use
  const user = await db.user.create({ data: parsed.data });
  return NextResponse.json({ data: user });
}

// ========== 5. tRPC — fully type-safe end-to-end ==========
// server/routers/user.ts
import { router, publicProcedure } from '../trpc';
import { CreateUserSchema } from '@/types/user';

export const userRouter = router({
  list: publicProcedure.query(() => db.user.findMany()),
  create: publicProcedure
    .input(CreateUserSchema)
    .mutation(({ input }) => db.user.create({ data: input })),
});

// server/root.ts
import { router } from './trpc';
import { userRouter } from './routers/user';
export const appRouter = router({ user: userRouter });
export type AppRouter = typeof appRouter;

// Client — fully typed, no imports needed
// const users = await trpc.user.list.query();         // User[]
// const u = await trpc.user.create.mutate({ ... });   // User, input typed
// Autocomplete everywhere. Rename a server field → type error on client.

// ========== Server-only Prisma types — DON'T leak to client ==========
// ❌ WRONG — Prisma.User has all DB fields incl. passwordHash
// import type { User } from '@prisma/client';
// return <ClientProfile user={userFromDb} />;   ← ships passwordHash to client!

// ✓ RIGHT — expose a safe serialized type
// function serialize(u: Prisma.User): User { ... omit passwordHash ... }
// return <ClientProfile user={serialize(userFromDb)} />;
`,
  },
  {
    question: "How would you manage global state in a Next.js app, and when is React Context enough?",
    difficulty: 'Medium',
    answer: `**Default approach**: push state **as low as possible** — most "global" state is actually local to a subtree, and prop drilling 2–3 levels is fine.

**React Context** — for small, cross-cutting state that rarely changes:
- Theme (light/dark).
- Current user / session info.
- Locale.
- UI preferences.

**When Context is enough**:
- Values change infrequently.
- Small payload.
- Simple reads, not complex selectors.
- You don't need DevTools / middleware / undo.

**When Context hurts**:
- **Frequent updates** → every consumer re-renders (no selectors). Mouse position, typing, timers → performance drop.
- **Many unrelated slices** in one context → one update re-renders everyone.
- **Derived state / caching** — Context has no built-in memoization.

**Alternatives**:
| Library       | Best for                                       |
|---------------|------------------------------------------------|
| **Zustand**   | Simple global state with selectors; minimal API |
| **Redux Toolkit** | Large apps, team conventions, time-travel DevTools |
| **Jotai**     | Atomic state; fine-grained reactivity          |
| **Valtio**    | Mutable-style API with proxy                   |
| **SWR / React Query** | Server state (fetch cache + sync) — **NOT** general state |
| **URL (query params)** | Shareable, back-button-friendly state  |

**In the App Router**, important nuances:
- Server state (data from DB/APIs) lives on the server — don't manage it in Zustand/Redux. Fetch in Server Components or use React Query/SWR for client-driven data.
- Providers must wrap in a Client Component (\`'use client'\`) — put them in \`app/providers.tsx\` and import into \`app/layout.tsx\`.
- Keep global state small; most UI state is better co-located with the component.

**Rule of thumb**:
1. Try local state first.
2. Pass as props.
3. For truly global, static-ish state → Context.
4. For complex/frequent updates → Zustand / Redux Toolkit.
5. For server data → React Query / SWR / RSC.
6. For sharable UI state (filters, pagination) → URL.`,
    hinglish: `### Pehla rule — "global" matlab global, local nahi

Zyadatar "global state" actually local hoti hai. Pehle try karo:
1. Local \\\`useState\\\` component me
2. Props se pass karo (2-3 level deep OK)
3. Lifting state up to common parent

Agar wahi state **sach me 5+ unrelated jagah chahiye**, tab global.

### React Context — kab enough?

**✓ Good fit** (rarely changes, small):
- Theme (light/dark)
- Current user / session
- Locale
- Simple feature flags

**❌ Bad fit** (frequent updates, many consumers):
- Mouse position, scroll position
- Live search filter string
- Big data objects

**Problem**: Context me **selectors nahi hote** — koi bhi value change, saare consumers re-render.

### Alternatives

| Library       | Best for                                 |
|---------------|------------------------------------------|
| **Zustand**   | Simple global + selectors + minimal API  |
| **Redux Toolkit** | Big team, DevTools, strict pattern    |
| **Jotai**     | Atomic, fine-grained reactivity          |
| **Valtio**    | Mutable style with proxy                 |
| **SWR / React Query** | **Server state only** (fetch cache)|
| **URL params** | Shareable UI state (filters, pagination)|

### Rule of thumb

1. Local state first
2. Props pass
3. Context — small static-ish (theme, auth)
4. Zustand/Redux — big, frequent, complex
5. React Query/SWR — server data (DB calls)
6. URL — shareable filters/pagination

### Zustand example (simplest global state)

\\\`\\\`\\\`jsx
// store/cart.ts
import { create } from 'zustand';

type CartStore = {
  items: Array<{ id: string; qty: number }>;
  add: (id: string) => void;
  clear: () => void;
};

export const useCart = create<CartStore>((set) => ({
  items: [],
  add: (id) => set(s => ({
    items: [...s.items, { id, qty: 1 }],
  })),
  clear: () => set({ items: [] }),
}));

// Any component:
'use client';
import { useCart } from '@/store/cart';
export function CartButton() {
  const count = useCart(s => s.items.length);  // only re-renders when count changes
  return <button>Cart ({count})</button>;
}
\\\`\\\`\\\`

### App Router me providers setup

Providers Client Component hone chahiye:

\\\`\\\`\\\`jsx
// app/providers.tsx
'use client';
import { ThemeProvider } from 'next-themes';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useState } from 'react';

export function Providers({ children }) {
  const [qc] = useState(() => new QueryClient());
  return (
    <QueryClientProvider client={qc}>
      <ThemeProvider attribute="class">
        {children}
      </ThemeProvider>
    </QueryClientProvider>
  );
}

// app/layout.tsx (Server)
import { Providers } from './providers';
export default function RootLayout({ children }) {
  return (
    <html><body>
      <Providers>{children}</Providers>
    </body></html>
  );
}
\\\`\\\`\\\`

### Important — App Router me server state

**DB data ko Zustand me daalne ki koshish mat karo**. Server Component me fetch karo, ya React Query se client-side cache karo. Zustand/Redux server data ke liye wrong tool hai.

### Mistakes

- ❌ Pure app ka state ek bade Context me daal dena — perf disaster
- ❌ Server data (users list, products) Redux store me — ye React Query ka kaam
- ❌ Local state ko Zustand global me rakhna "just in case" — over-engineering
- ❌ URL-worthy state (filters, sort) ko local me rakhna — share nahi ho sakta`,
    example: `// ========== 1. Context for simple, infrequent state ==========
// contexts/ThemeContext.tsx
'use client';
import { createContext, useContext, useState, ReactNode, useEffect } from 'react';

type Theme = 'light' | 'dark';
const ThemeContext = createContext<{ theme: Theme; toggle: () => void } | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>('light');
  useEffect(() => {
    setTheme((localStorage.getItem('theme') as Theme) ?? 'light');
  }, []);
  const toggle = () => {
    setTheme(t => {
      const next = t === 'light' ? 'dark' : 'light';
      localStorage.setItem('theme', next);
      return next;
    });
  };
  return <ThemeContext.Provider value={{ theme, toggle }}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be inside ThemeProvider');
  return ctx;
}

// ========== 2. Zustand — most practical for medium apps ==========
// store/useCartStore.ts
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

type Item = { id: string; name: string; price: number; qty: number };
type CartState = {
  items: Item[];
  add: (item: Omit<Item, 'qty'>) => void;
  remove: (id: string) => void;
  clear: () => void;
};

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      add: (item) => set(s => {
        const existing = s.items.find(i => i.id === item.id);
        if (existing) {
          return { items: s.items.map(i => i.id === item.id ? { ...i, qty: i.qty + 1 } : i) };
        }
        return { items: [...s.items, { ...item, qty: 1 }] };
      }),
      remove: (id) => set(s => ({ items: s.items.filter(i => i.id !== id) })),
      clear: () => set({ items: [] }),
    }),
    { name: 'cart-storage' },  // localStorage key
  )
);

// Usage — only re-renders when SELECTED slice changes
'use client';
import { useCartStore } from '@/store/useCartStore';

export function CartBadge() {
  const count = useCartStore(s => s.items.length);   // selector
  return <span>Cart ({count})</span>;
}

export function AddButton({ item }) {
  const add = useCartStore(s => s.add);
  return <button onClick={() => add(item)}>Add to cart</button>;
}

// ========== 3. React Query — server state ==========
'use client';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';

export function TodosList() {
  const qc = useQueryClient();
  const todos = useQuery({
    queryKey: ['todos'],
    queryFn: () => fetch('/api/todos').then(r => r.json()),
    staleTime: 60_000,
  });

  const addTodo = useMutation({
    mutationFn: (text: string) =>
      fetch('/api/todos', { method: 'POST', body: JSON.stringify({ text }) }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['todos'] }),
  });

  if (todos.isLoading) return <p>Loading...</p>;
  return <ul>{todos.data.map(t => <li key={t.id}>{t.text}</li>)}</ul>;
}

// ========== 4. URL state for shareable filters ==========
'use client';
import { useRouter, usePathname, useSearchParams } from 'next/navigation';

export function Filters() {
  const router = useRouter();
  const pathname = usePathname();
  const sp = useSearchParams();

  const current = sp.get('category') ?? 'all';

  function set(category: string) {
    const next = new URLSearchParams(sp.toString());
    next.set('category', category);
    router.push(\\\`\\\${pathname}?\\\${next}\\\`);
  }

  return (
    <select value={current} onChange={e => set(e.target.value)}>
      <option value="all">All</option>
      <option value="tech">Tech</option>
      <option value="life">Life</option>
    </select>
  );
}

// ========== 5. Providers in App Router ==========
// app/providers.tsx
'use client';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useState, ReactNode } from 'react';
import { ThemeProvider } from '@/contexts/ThemeContext';

export function Providers({ children }: { children: ReactNode }) {
  const [queryClient] = useState(() =>
    new QueryClient({
      defaultOptions: { queries: { staleTime: 30_000 } },
    })
  );

  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        {children}
      </ThemeProvider>
    </QueryClientProvider>
  );
}

// app/layout.tsx (Server Component)
import { Providers } from './providers';

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}

// ========== Rule of thumb — decision ==========
// Shoe size preference per user?            → useState in that component
// Sidebar open/close for the dashboard?     → useState in DashboardLayout (persists via App Router!)
// Theme across app?                         → Context (rarely changes)
// Shopping cart across pages?               → Zustand (persisted)
// Fetched product list with caching?        → React Query / SWR
// Current filter + pagination?              → URL query params
// Complex app with time-travel debugging?   → Redux Toolkit
`,
  },
  {
    question: "What is SWR (or React Query) useful for in Next.js client components?",
    difficulty: 'Medium',
    answer: `**SWR** and **React Query (TanStack Query)** are **server-state libraries** for Client Components. They solve the many hard problems of "fetching data in a React component" that \`useEffect\` + \`fetch\` doesn't.

**What they give you**:
1. **Caching** — same key = same data, no duplicate fetches across components.
2. **Deduping** — ten components calling the same key → one network request.
3. **Background refetching** — stale data shown immediately, then refreshed on focus/reconnect/interval.
4. **Loading/error states** built in (\`isLoading\`, \`isError\`, \`error\`).
5. **Mutations** with cache invalidation (\`useMutation\` / \`mutate(key)\`).
6. **Optimistic updates** — UI jumps instantly, rolls back on failure.
7. **Pagination/infinite scroll** helpers.
8. **Request cancellation** on unmount.
9. **Retries** with exponential backoff.
10. **Devtools** showing all queries, cache, inflight.

**When to use in Next.js**:
- **Client Components with live data** — dashboards that auto-refresh, notifications, real-time dashboards.
- **User-specific interactive data** post-navigation — search results, filters.
- **When you want optimistic updates / instant UI** on mutations.
- **Multiple components sharing the same data** — avoid prop drilling.

**When NOT to use**:
- **Server Components** — just \`await fetch(...)\`. No need for a hook.
- **Static content** — use SSG / ISR; no client fetch needed.
- **One-time fetches** with no update → \`useEffect\` + \`fetch\` is fine.

**SWR vs React Query**:
- **SWR** — tiny, Vercel-made, simpler API. Perfect for straightforward cases.
- **React Query** — richer features (mutations, offline, persistence, infinite queries), larger API, better for complex apps.

**Pattern**: fetch initial data in Server Component → hydrate into React Query cache → use as live-updating client cache.`,
    hinglish: `### Problem jo ye solve karte hain

\\\`useEffect(() => { fetch(...).then(setData) }, [])\\\` likhna simple lagta hai, but production me:
- Same data multiple components me — duplicate network calls
- Component unmount pe request cancel nahi hoti — race conditions
- Background refresh, stale-while-revalidate manually karo
- Retry, cache, deduping — sab khud banao
- Mutations ke baad cache invalidate — manual

**SWR / React Query** ye sab built-in deti hain.

### Kya milta hai?

1. **Caching** — ek key, same data har jagah
2. **Deduping** — 10 components, 1 network call
3. **Background refetch** on focus, reconnect, interval
4. **isLoading, isError, data** states built-in
5. **Mutations + auto cache invalidate**
6. **Optimistic updates** — UI pehle, server baad me
7. **Pagination / infinite scroll** helpers
8. **Devtools** — cache visualize

### Basic SWR example

\\\`\\\`\\\`jsx
'use client';
import useSWR from 'swr';

const fetcher = (url) => fetch(url).then(r => r.json());

export function UserProfile({ id }) {
  const { data, error, isLoading, mutate } = useSWR(
    \\\`/api/users/\\\${id}\\\`,
    fetcher,
    { refreshInterval: 30000 }   // poll every 30s
  );

  if (isLoading) return <p>Loading...</p>;
  if (error) return <p>Error loading</p>;
  return (
    <>
      <h1>{data.name}</h1>
      <button onClick={() => mutate()}>Refresh</button>
    </>
  );
}
\\\`\\\`\\\`

### Basic React Query example

\\\`\\\`\\\`jsx
'use client';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';

export function TodosList() {
  const qc = useQueryClient();

  const { data, isLoading } = useQuery({
    queryKey: ['todos'],
    queryFn: () => fetch('/api/todos').then(r => r.json()),
    staleTime: 60_000,
  });

  const createMutation = useMutation({
    mutationFn: (text: string) =>
      fetch('/api/todos', { method: 'POST', body: JSON.stringify({ text }) }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['todos'] }),
  });

  if (isLoading) return <p>Loading...</p>;
  return (
    <>
      <ul>{data.map(t => <li key={t.id}>{t.text}</li>)}</ul>
      <button onClick={() => createMutation.mutate('New task')}>Add</button>
    </>
  );
}
\\\`\\\`\\\`

### Kab use karun?

| Scenario                              | SWR/React Query? |
|---------------------------------------|------------------|
| Server Component me DB se data        | ❌ just \\\`await fetch()\\\` |
| Live dashboard (auto refresh)         | ✓ Yes (great fit) |
| Form me data fetch + submit           | ✓ Yes (mutations) |
| Static marketing page                 | ❌ SSG use karo    |
| User-specific interactive data        | ✓ Yes             |
| One-time config load                  | ❌ \\\`useEffect\\\` OK   |

### SWR vs React Query

- **SWR**: chota, Vercel-made, simpler API, basic cases ke liye perfect
- **React Query**: richer (infinite, offline, persistence), complex apps ke liye

### Pattern — SSR + Client hydration

\\\`\\\`\\\`jsx
// app/page.tsx (Server Component)
export default async function Page() {
  const initial = await fetch('/api/products').then(r => r.json());
  return <ProductsClient initialData={initial} />;
}

// ProductsClient.tsx
'use client';
import useSWR from 'swr';
export function ProductsClient({ initialData }) {
  const { data } = useSWR('/api/products', fetcher, {
    fallbackData: initialData,     // SSR data instantly, revalidate on mount
    refreshInterval: 30000,
  });
  return <ul>{data.map(p => <li key={p.id}>{p.name}</li>)}</ul>;
}
\\\`\\\`\\\`

### Mistakes

- ❌ Server Component me useSWR/useQuery — error (hooks Client-only)
- ❌ React Query ko global state ki tarah use karna (UI state) — overkill
- ❌ Server data Zustand me daal ke phir refetch logic manually likhna — ye React Query ka kaam tha
- ❌ Query key dynamic bhi na karna — cache invalidation broken`,
    example: `// ========== 1. SWR setup ==========
// npm install swr
// app/providers.tsx
'use client';
import { SWRConfig } from 'swr';

export function Providers({ children }) {
  return (
    <SWRConfig
      value={{
        fetcher: (url: string) => fetch(url).then(r => {
          if (!r.ok) throw new Error('Failed');
          return r.json();
        }),
        revalidateOnFocus: true,
        revalidateOnReconnect: true,
        dedupingInterval: 2000,
      }}
    >
      {children}
    </SWRConfig>
  );
}

// Component usage
'use client';
import useSWR from 'swr';

export function LiveBalance({ userId }: { userId: string }) {
  const { data, error, isLoading, mutate } = useSWR<{ balance: number }>(
    \\\`/api/users/\\\${userId}/balance\\\`,
    { refreshInterval: 5000 }  // auto-poll
  );

  if (isLoading) return <span>...</span>;
  if (error) return <span>Error</span>;
  return (
    <>
      <span>Balance: ₹{data.balance}</span>
      <button onClick={() => mutate()}>Refresh</button>
    </>
  );
}

// ========== 2. React Query setup ==========
// npm install @tanstack/react-query
// app/providers.tsx
'use client';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { useState } from 'react';

export function Providers({ children }) {
  const [qc] = useState(() => new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 30 * 1000,
        gcTime: 5 * 60 * 1000,
        retry: 2,
        refetchOnWindowFocus: true,
      },
    },
  }));
  return (
    <QueryClientProvider client={qc}>
      {children}
      <ReactQueryDevtools />
    </QueryClientProvider>
  );
}

// ========== 3. Query + Mutation ==========
'use client';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '@/lib/api-client';
import type { User, CreateUserInput } from '@/types/user';

export function UsersAdmin() {
  const qc = useQueryClient();

  const usersQuery = useQuery({
    queryKey: ['users'],
    queryFn: api.users.list,
  });

  const createMutation = useMutation({
    mutationFn: (input: CreateUserInput) => api.users.create(input),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['users'] }),
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => fetch(\\\`/api/users/\\\${id}\\\`, { method: 'DELETE' }),
    onMutate: async (id) => {
      // Optimistic — remove from cache immediately
      await qc.cancelQueries({ queryKey: ['users'] });
      const prev = qc.getQueryData<User[]>(['users']);
      qc.setQueryData<User[]>(['users'], (old) => old?.filter(u => u.id !== id) ?? []);
      return { prev };
    },
    onError: (err, id, context) => {
      if (context?.prev) qc.setQueryData(['users'], context.prev);  // rollback
    },
    onSettled: () => qc.invalidateQueries({ queryKey: ['users'] }),
  });

  if (usersQuery.isLoading) return <p>Loading...</p>;
  if (usersQuery.isError) return <p>Error: {(usersQuery.error as Error).message}</p>;

  return (
    <ul>
      {usersQuery.data!.map(u => (
        <li key={u.id}>
          {u.name}
          <button onClick={() => deleteMutation.mutate(u.id)} disabled={deleteMutation.isPending}>
            Delete
          </button>
        </li>
      ))}
    </ul>
  );
}

// ========== 4. SSR initial + client refresh pattern ==========
// app/products/page.tsx (Server Component)
export default async function Page() {
  const products = await fetch('https://api.example.com/products', {
    next: { revalidate: 60 },
  }).then(r => r.json());

  return <ProductsClient initialProducts={products} />;
}

// app/products/ProductsClient.tsx
'use client';
import useSWR from 'swr';

export function ProductsClient({ initialProducts }) {
  const { data } = useSWR('/api/products', fetcher, {
    fallbackData: initialProducts,   // show SSR data immediately
    refreshInterval: 30_000,
  });
  return <ul>{data.map(p => <li key={p.id}>{p.name}</li>)}</ul>;
}

// ========== 5. Infinite scroll (React Query) ==========
'use client';
import { useInfiniteQuery } from '@tanstack/react-query';

export function Feed() {
  const q = useInfiniteQuery({
    queryKey: ['feed'],
    queryFn: ({ pageParam }) =>
      fetch(\\\`/api/feed?cursor=\\\${pageParam ?? ''}\\\`).then(r => r.json()),
    initialPageParam: null,
    getNextPageParam: (lastPage) => lastPage.nextCursor,
  });

  return (
    <>
      {q.data?.pages.flatMap(p => p.items).map(item => (
        <article key={item.id}>{item.title}</article>
      ))}
      {q.hasNextPage && (
        <button onClick={() => q.fetchNextPage()} disabled={q.isFetchingNextPage}>
          {q.isFetchingNextPage ? 'Loading...' : 'Load more'}
        </button>
      )}
    </>
  );
}

// ========== ❌ WRONG — SWR/useQuery in Server Component ==========
// app/page.tsx
// import useSWR from 'swr';
// export default function Page() {
//   const { data } = useSWR('/api/x', fetcher);  // ERROR: hooks not allowed in RSC
// }
// ✓ Correct: just await the fetch in the Server Component.
`,
  },
  {
    question: "What's a common mistake when using browser APIs (window/document/localStorage) in Next.js?",
    difficulty: 'Easy',
    answer: `**The mistake**: using \`window\`, \`document\`, \`localStorage\`, \`navigator\`, \`matchMedia\`, etc. during **render** — these don't exist on the server (Node has no browser globals), so your component crashes with \`"ReferenceError: window is not defined"\` or causes a hydration mismatch.

**Where it bites you**:
- Server Components / SSR / SSG build time — the code runs in Node.
- Even in Client Components, the **first render** happens on the server (for SSR/pre-render).

**Fix 1 — \`useEffect\`**: browser code runs **after** mount, in the browser only.
\`\`\`tsx
'use client';
const [width, setWidth] = useState(0);
useEffect(() => {
  setWidth(window.innerWidth);
  const onResize = () => setWidth(window.innerWidth);
  window.addEventListener('resize', onResize);
  return () => window.removeEventListener('resize', onResize);
}, []);
\`\`\`

**Fix 2 — Guard**: \`typeof window !== 'undefined'\` before using it.
\`\`\`tsx
if (typeof window !== 'undefined') {
  const theme = localStorage.getItem('theme');
}
\`\`\`
⚠️ But using this **in render** returns different values on server vs client → hydration mismatch. Prefer \`useEffect\`.

**Fix 3 — \`next/dynamic\` with \`ssr: false\`**: skip server render entirely for a component that depends on browser APIs (Leaflet, Chart.js, Monaco editor).
\`\`\`tsx
const Map = dynamic(() => import('./MapView'), { ssr: false });
\`\`\`

**Fix 4 — Cookies instead of \`localStorage\`** for server-aware state (theme, locale). Then the Server Component can read via \`cookies()\` and render correctly on first paint — no flash of wrong theme.

**Other browser-only globals** to watch:
- \`document\`, \`window\`, \`navigator\`, \`location\`.
- \`localStorage\`, \`sessionStorage\`.
- \`matchMedia\`, \`ResizeObserver\`, \`IntersectionObserver\` (construct inside \`useEffect\`).
- Any library that touches \`window\` internally.

**Red flag**: "ReferenceError: window is not defined" or "Hydration failed because the server rendered HTML didn't match the client".`,
    hinglish: `### Problem

\\\`window\\\`, \\\`document\\\`, \\\`localStorage\\\` — ye sab **sirf browser me** hoti hain. Next.js server pe HTML pre-render karta hai (Node me). Node me \\\`window\\\` exist nahi karta → **crash** (\\\`ReferenceError: window is not defined\\\`).

### Error aata hai

\\\`\\\`\\\`
ReferenceError: window is not defined
    at render (app/page.tsx:5)
\\\`\\\`\\\`

Ya agar typeof guard galat jagah laga diya, hydration mismatch.

### Fix 1 — \\\`useEffect\\\` me dalo (best)

\\\`\\\`\\\`jsx
'use client';
import { useEffect, useState } from 'react';

export function WindowSize() {
  const [width, setWidth] = useState(0);   // safe default

  useEffect(() => {
    // Ye code SIRF browser me chalega, mount ke baad
    setWidth(window.innerWidth);
    const onResize = () => setWidth(window.innerWidth);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  return <p>Window: {width}px</p>;
}
\\\`\\\`\\\`

### Fix 2 — \\\`typeof\\\` guard (careful use)

\\\`\\\`\\\`jsx
const isBrowser = typeof window !== 'undefined';
if (isBrowser) {
  const data = localStorage.getItem('key');
}
\\\`\\\`\\\`

⚠️ **Gotcha**: Ye render ke andar lagaya to hydration mismatch — server pe \\\`isBrowser\\\` false, client pe true, alag HTML. \\\`useEffect\\\` preferred.

### Fix 3 — \\\`next/dynamic\\\` with \\\`ssr: false\\\`

Agar pure component hi browser-only lib pe depend karti hai (Leaflet, Chart.js, Monaco):

\\\`\\\`\\\`jsx
import dynamic from 'next/dynamic';

const Map = dynamic(() => import('./MapView'), {
  ssr: false,   // server pe render NAHI karo
  loading: () => <div>Loading map...</div>,
});
\\\`\\\`\\\`

### Fix 4 — Theme/locale ko cookie me rakho

\\\`localStorage\\\` server pe nahi — server ko nahi pata user ka theme — initial render light me, phir dark me flash.

Solution: **cookie** me rakho. Server Component \\\`cookies()\\\` se read karke sahi HTML bhejega.

\\\`\\\`\\\`jsx
// app/layout.tsx (Server)
import { cookies } from 'next/headers';

export default function RootLayout({ children }) {
  const theme = cookies().get('theme')?.value ?? 'light';
  return (
    <html data-theme={theme}>
      <body>{children}</body>
    </html>
  );
}
\\\`\\\`\\\`

No flash, no mismatch.

### Browser-only globals watch list

- \\\`window\\\`, \\\`document\\\`, \\\`navigator\\\`, \\\`location\\\`
- \\\`localStorage\\\`, \\\`sessionStorage\\\`, \\\`indexedDB\\\`
- \\\`matchMedia\\\`, \\\`ResizeObserver\\\`, \\\`IntersectionObserver\\\`
- \\\`Audio\\\`, \\\`Video\\\` constructors
- Koi 3rd party library jo internally \\\`window\\\` use kare

### Mistakes

- ❌ Server Component me \\\`window.innerWidth\\\` access — crash
- ❌ Client Component me render ke andar \\\`typeof window\\\` check — hydration mismatch
- ❌ Theme \\\`localStorage\\\` me store + SSR — "flash of wrong theme"
- ❌ 3rd party lib jo \\\`window\\\` use kare ko direct import + SSR — crash`,
    example: `// ========== ❌ WRONG — direct access in render ==========
// app/page.tsx (Server Component)
export default function Page() {
  const width = window.innerWidth;   // ❌ ReferenceError
  return <div>Width: {width}</div>;
}

// app/components/Theme.tsx
'use client';
export function Theme() {
  const theme = localStorage.getItem('theme');  // ❌ undefined on server, fails or mismatches
  return <div className={theme}>...</div>;
}

// ========== ✓ CORRECT — useEffect ==========
'use client';
import { useEffect, useState } from 'react';

export function WindowSize() {
  const [size, setSize] = useState({ width: 0, height: 0 });

  useEffect(() => {
    const update = () => setSize({ width: window.innerWidth, height: window.innerHeight });
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  return <p>{size.width} × {size.height}</p>;
}

// ========== ✓ Custom hook for browser APIs ==========
'use client';
import { useEffect, useState } from 'react';

export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(false);
  useEffect(() => {
    const mql = window.matchMedia(query);
    setMatches(mql.matches);
    const handler = (e: MediaQueryListEvent) => setMatches(e.matches);
    mql.addEventListener('change', handler);
    return () => mql.removeEventListener('change', handler);
  }, [query]);
  return matches;
}

// Usage
const isMobile = useMediaQuery('(max-width: 768px)');

// ========== ✓ localStorage hook ==========
'use client';
import { useEffect, useState } from 'react';

export function useLocalStorage<T>(key: string, initial: T): [T, (v: T) => void] {
  const [value, setValue] = useState<T>(initial);  // safe default

  useEffect(() => {
    try {
      const raw = localStorage.getItem(key);
      if (raw !== null) setValue(JSON.parse(raw));
    } catch {}
  }, [key]);

  function set(v: T) {
    setValue(v);
    try {
      localStorage.setItem(key, JSON.stringify(v));
    } catch {}
  }

  return [value, set];
}

// ========== ✓ ssr: false for browser-only libraries ==========
import dynamic from 'next/dynamic';

const Map = dynamic(() => import('@/components/LeafletMap'), {
  ssr: false,   // Leaflet reads window during import — skip server
  loading: () => <div className="skeleton h-96" />,
});

const Editor = dynamic(() => import('@/components/MonacoEditor'), {
  ssr: false,
  loading: () => <div>Loading editor...</div>,
});

// ========== ✓ typeof guard — only outside render ==========
// lib/analytics.ts
export function track(event: string, data: Record<string, any>) {
  if (typeof window === 'undefined') return;  // safe: skip on server
  window.posthog?.capture(event, data);
}

// Fine to call from event handlers (user interaction = client)
<button onClick={() => track('click', { id: 'buy' })}>Buy</button>

// ========== ✓ Theme via cookie (no flash, no mismatch) ==========
// app/api/theme/route.ts — set cookie
import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  const { theme } = await req.json();
  cookies().set('theme', theme, { path: '/', maxAge: 60 * 60 * 24 * 365 });
  return NextResponse.json({ ok: true });
}

// app/layout.tsx (Server Component reads cookie synchronously)
import { cookies } from 'next/headers';

export default function RootLayout({ children }) {
  const theme = cookies().get('theme')?.value ?? 'light';
  return (
    <html lang="en" data-theme={theme}>
      <body>{children}</body>
    </html>
  );
}

// ✓ ThemeToggle client component just POSTs to /api/theme then router.refresh()
'use client';
import { useRouter } from 'next/navigation';

export function ThemeToggle({ current }: { current: 'light' | 'dark' }) {
  const router = useRouter();
  async function toggle() {
    const next = current === 'light' ? 'dark' : 'light';
    await fetch('/api/theme', { method: 'POST', body: JSON.stringify({ theme: next }) });
    router.refresh();   // re-renders Server tree with new cookie
  }
  return <button onClick={toggle}>Toggle theme</button>;
}

// ========== IntersectionObserver / ResizeObserver inside useEffect ==========
'use client';
import { useEffect, useRef } from 'react';

export function LazyLoad({ onVisible }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!ref.current) return;
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        onVisible();
        obs.disconnect();
      }
    });
    obs.observe(ref.current);
    return () => obs.disconnect();
  }, [onVisible]);
  return <div ref={ref}>Load me when visible</div>;
}
`,
  },
  {
    question: "How would you handle file uploads in a Next.js API route (App Router)?",
    difficulty: 'Hard',
    answer: `In the App Router, a Route Handler receives the request as a standard **Web Request**. For \`multipart/form-data\` uploads, use \`req.formData()\` to get \`File\` objects.

**Basic upload handler**:
\`\`\`ts
// app/api/upload/route.ts
import { NextResponse } from 'next/server';
import { writeFile } from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';

export async function POST(req: Request) {
  const form = await req.formData();
  const file = form.get('file');
  if (!(file instanceof File)) {
    return NextResponse.json({ error: 'No file' }, { status: 400 });
  }

  // Validate size
  if (file.size > 10 * 1024 * 1024) {
    return NextResponse.json({ error: 'Too large (max 10 MB)' }, { status: 413 });
  }
  // Validate type
  const allowed = ['image/png', 'image/jpeg', 'image/webp'];
  if (!allowed.includes(file.type)) {
    return NextResponse.json({ error: 'Type not allowed' }, { status: 415 });
  }

  // Read bytes
  const bytes = Buffer.from(await file.arrayBuffer());
  const filename = \`\${crypto.randomUUID()}-\${file.name}\`;
  const dest = path.join(process.cwd(), 'public/uploads', filename);
  await writeFile(dest, bytes);

  return NextResponse.json({ url: \`/uploads/\${filename}\` });
}
\`\`\`

**Important concerns**:
1. **Validate size and MIME** on the server — never trust client.
2. **Sanitize filenames** — don't let the user pick \`../../etc/passwd\`. Always generate a UUID or hash.
3. **Scan for malware** if the file is executed later (never execute uploaded files).
4. **Don't store in \`public/\`** in production — serverless platforms (Vercel) have a **read-only filesystem**. Use object storage: **S3, Cloudflare R2, Supabase Storage, Vercel Blob, UploadThing**.
5. **Use presigned URLs** for large files — client uploads directly to S3, your API only generates the URL. Saves bandwidth.
6. **Streaming** large files — \`req.body\` is a \`ReadableStream\` you can pipe to storage without buffering.
7. **Edge runtime limits** — \`edge\` runtime has a 4 MB body limit. Use \`nodejs\` runtime for larger files.
8. **CSRF** — \`same-origin\` is default; if your form is cross-origin, verify origin.

**Client side**:
\`\`\`tsx
'use client';
async function upload(file: File) {
  const fd = new FormData();
  fd.append('file', file);
  await fetch('/api/upload', { method: 'POST', body: fd });
}
\`\`\``,
    hinglish: `### Basic upload handler

\\\`\\\`\\\`ts
// app/api/upload/route.ts
import { NextResponse } from 'next/server';
import { writeFile } from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';

export async function POST(req: Request) {
  const form = await req.formData();
  const file = form.get('file');
  if (!(file instanceof File)) {
    return NextResponse.json({ error: 'No file' }, { status: 400 });
  }
  // Validate size + type
  if (file.size > 10_000_000) return NextResponse.json({ error: 'Too large' }, { status: 413 });
  if (!['image/png','image/jpeg','image/webp'].includes(file.type)) {
    return NextResponse.json({ error: 'Wrong type' }, { status: 415 });
  }
  const bytes = Buffer.from(await file.arrayBuffer());
  const name = \\\`\\\${crypto.randomUUID()}-\\\${file.name}\\\`;
  await writeFile(path.join(process.cwd(), 'public/uploads', name), bytes);
  return NextResponse.json({ url: \\\`/uploads/\\\${name}\\\` });
}
\\\`\\\`\\\`

### Client form

\\\`\\\`\\\`jsx
'use client';
export function Uploader() {
  async function onChange(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    const fd = new FormData();
    fd.append('file', file);
    const res = await fetch('/api/upload', { method: 'POST', body: fd });
    console.log(await res.json());
  }
  return <input type="file" onChange={onChange} />;
}
\\\`\\\`\\\`

### Important concerns

**1. Size + MIME validation server-side** — client input trust mat karo

**2. Filename sanitize** — user \\\`../../etc/passwd\\\` bhej sakta hai → UUID generate karo

**3. \\\`public/\\\` me NAHI (production me)** — Vercel jaise serverless pe filesystem **read-only** hai. Alternatives:
- **S3** / **Cloudflare R2** / **Supabase Storage**
- **Vercel Blob** (Vercel integrated)
- **UploadThing** (Next.js-friendly service)

**4. Presigned URLs** — large files ke liye best pattern:
\\\`\\\`\\\`jsx
// 1. Client API se signed URL maango
const { url } = await fetch('/api/signed-upload-url').then(r => r.json());
// 2. Client directly S3 pe PUT
await fetch(url, { method: 'PUT', body: file });
\\\`\\\`\\\`
Fayda: tumhari API bandwidth bachati hai, large files direct storage pe.

**5. Edge runtime body limit = 4 MB**. Large files ke liye \\\`export const runtime = 'nodejs'\\\` (default).

**6. Progress bar** — \\\`XMLHttpRequest\\\` chahiye (\\\`fetch\\\` me progress nahi), ya chunked upload.

### Vercel Blob example

\\\`\\\`\\\`ts
import { put } from '@vercel/blob';

export async function POST(req: Request) {
  const form = await req.formData();
  const file = form.get('file') as File;
  const blob = await put(file.name, file, { access: 'public' });
  return NextResponse.json(blob);  // { url, pathname }
}
\\\`\\\`\\\`

### Mistakes

- ❌ \\\`public/uploads\\\` me write karna Vercel pe — read-only filesystem, crash
- ❌ User ka filename direct use karna — path traversal (\\\`../../\\\`)
- ❌ MIME validate na karna — \\\`.exe\\\` upload ho sakta hai
- ❌ Size limit na rakhna — DoS, disk full
- ❌ Edge runtime pe large file — 4 MB limit, 413 error`,
    example: `// ========== 1. Basic upload (local dev, small files) ==========
// app/api/upload/route.ts
import { NextResponse } from 'next/server';
import { writeFile, mkdir } from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';

export const runtime = 'nodejs';   // needed for fs; 'edge' has 4MB body limit
export const maxDuration = 60;      // seconds (Vercel plan limit)

const ALLOWED = new Set(['image/png', 'image/jpeg', 'image/webp', 'image/gif']);
const MAX = 10 * 1024 * 1024;       // 10 MB

export async function POST(req: Request) {
  const form = await req.formData();
  const file = form.get('file');

  if (!(file instanceof File)) {
    return NextResponse.json({ error: 'No file provided' }, { status: 400 });
  }
  if (file.size === 0) {
    return NextResponse.json({ error: 'Empty file' }, { status: 400 });
  }
  if (file.size > MAX) {
    return NextResponse.json({ error: \\\`Max \\\${MAX / 1e6} MB\\\` }, { status: 413 });
  }
  if (!ALLOWED.has(file.type)) {
    return NextResponse.json({ error: 'File type not allowed' }, { status: 415 });
  }

  const ext = path.extname(file.name) || '';
  const safeName = \\\`\\\${crypto.randomUUID()}\\\${ext}\\\`;

  const dir = path.join(process.cwd(), 'public', 'uploads');
  await mkdir(dir, { recursive: true });
  const dest = path.join(dir, safeName);

  const bytes = Buffer.from(await file.arrayBuffer());
  await writeFile(dest, bytes);

  return NextResponse.json({ url: \\\`/uploads/\\\${safeName}\\\`, size: file.size });
}

// ========== 2. Client — plain input ==========
// app/upload/page.tsx
'use client';
import { useState } from 'react';

export default function UploadPage() {
  const [url, setUrl] = useState<string | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);

  async function handle(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    const fd = new FormData();
    fd.append('file', file);

    setUploading(true); setErr(null);
    try {
      const res = await fetch('/api/upload', { method: 'POST', body: fd });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error);
      setUrl(json.url);
    } catch (e: any) {
      setErr(e.message);
    } finally {
      setUploading(false);
    }
  }

  return (
    <>
      <input type="file" accept="image/*" onChange={handle} disabled={uploading} />
      {uploading && <p>Uploading...</p>}
      {err && <p>Error: {err}</p>}
      {url && <img src={url} alt="" width={200} />}
    </>
  );
}

// ========== 3. Upload with progress (XHR) ==========
'use client';
export async function uploadWithProgress(file: File, onProgress: (p: number) => void) {
  return new Promise<any>((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    const fd = new FormData();
    fd.append('file', file);

    xhr.upload.onprogress = (e) => {
      if (e.lengthComputable) onProgress(Math.round((e.loaded / e.total) * 100));
    };
    xhr.onload = () => {
      if (xhr.status >= 200 && xhr.status < 300) resolve(JSON.parse(xhr.responseText));
      else reject(new Error('Upload failed'));
    };
    xhr.onerror = () => reject(new Error('Network error'));
    xhr.open('POST', '/api/upload');
    xhr.send(fd);
  });
}

// ========== 4. Vercel Blob (production) ==========
// npm install @vercel/blob
// app/api/upload/route.ts
import { put } from '@vercel/blob';
import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  const form = await req.formData();
  const file = form.get('file') as File;
  if (!file) return NextResponse.json({ error: 'No file' }, { status: 400 });
  if (file.size > 25 * 1024 * 1024) {
    return NextResponse.json({ error: 'Too large' }, { status: 413 });
  }

  const blob = await put(\\\`uploads/\\\${crypto.randomUUID()}-\\\${file.name}\\\`, file, {
    access: 'public',
    addRandomSuffix: false,
  });

  return NextResponse.json(blob);   // { url, pathname, downloadUrl, ... }
}

// ========== 5. S3 presigned URL pattern ==========
// app/api/s3-presign/route.ts
import { S3Client, PutObjectCommand } from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';
import { NextResponse } from 'next/server';

const s3 = new S3Client({ region: process.env.AWS_REGION! });

export async function POST(req: Request) {
  const { filename, contentType } = await req.json();
  if (!filename || !contentType) {
    return NextResponse.json({ error: 'Missing fields' }, { status: 400 });
  }
  const key = \\\`uploads/\\\${crypto.randomUUID()}-\\\${filename}\\\`;

  const url = await getSignedUrl(
    s3,
    new PutObjectCommand({
      Bucket: process.env.S3_BUCKET!,
      Key: key,
      ContentType: contentType,
    }),
    { expiresIn: 300 }   // 5 min
  );
  return NextResponse.json({ url, key });
}

// Client — uploads directly to S3, API only mints URL
'use client';
async function uploadDirectToS3(file: File) {
  const { url, key } = await fetch('/api/s3-presign', {
    method: 'POST',
    body: JSON.stringify({ filename: file.name, contentType: file.type }),
  }).then(r => r.json());

  const putRes = await fetch(url, {
    method: 'PUT',
    headers: { 'Content-Type': file.type },
    body: file,
  });
  if (!putRes.ok) throw new Error('S3 upload failed');

  // Optionally tell your API the upload completed, store 'key' in DB
  await fetch('/api/confirm-upload', {
    method: 'POST',
    body: JSON.stringify({ key, name: file.name, size: file.size }),
  });
}
`,
  },
  {
    question: "How do you set custom response headers (e.g., security headers) in Next.js?",
    difficulty: 'Medium',
    answer: `There are three primary places to set response headers in Next.js:

**1. \`next.config.js\` \`headers()\`** — static, global, applies before rendering:
\`\`\`js
module.exports = {
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
          { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
        ],
      },
      {
        source: '/api/public/:path*',
        headers: [{ key: 'Access-Control-Allow-Origin', value: '*' }],
      },
    ];
  },
};
\`\`\`

**2. Middleware** — dynamic (per request), can read request details:
\`\`\`ts
// middleware.ts
export function middleware(req: NextRequest) {
  const res = NextResponse.next();
  const nonce = Buffer.from(crypto.randomUUID()).toString('base64');
  res.headers.set('Content-Security-Policy', \`script-src 'nonce-\${nonce}' 'self'\`);
  res.headers.set('x-nonce', nonce);
  return res;
}
\`\`\`

**3. Route Handlers / API responses** — per-endpoint:
\`\`\`ts
export async function GET() {
  return new NextResponse(JSON.stringify({ ok: true }), {
    headers: {
      'Content-Type': 'application/json',
      'Cache-Control': 'public, max-age=60, s-maxage=600',
    },
  });
}
\`\`\`

**Common security headers you should set**:
| Header | Purpose |
|---|---|
| \`Content-Security-Policy\` | Defines what scripts, styles, media can load — strong XSS defense |
| \`Strict-Transport-Security\` (HSTS) | Forces HTTPS |
| \`X-Content-Type-Options: nosniff\` | Prevents MIME sniffing |
| \`X-Frame-Options: DENY\` | Blocks clickjacking (deprecated in favor of CSP \`frame-ancestors\`) |
| \`Referrer-Policy\` | Controls Referer leakage |
| \`Permissions-Policy\` | Disables features (camera, mic, geolocation) |

**CORS headers** are a special case — they need to be set on your API routes for cross-origin access. See the CORS questions in this set.

**Cache-related** headers on Server Component responses are generally set by Next.js based on your \`fetch\` cache config and \`revalidate\` export.

**Precedence**: route handler headers > middleware headers > \`next.config.js\` headers (later overrides earlier).`,
    hinglish: `### 3 jagah custom headers set ho sakte hain

**1. \\\`next.config.js\\\`** — static, global, har request pe

\\\`\\\`\\\`js
module.exports = {
  async headers() {
    return [{
      source: '/(.*)',     // har route pe
      headers: [
        { key: 'X-Content-Type-Options', value: 'nosniff' },
        { key: 'X-Frame-Options', value: 'DENY' },
        { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        { key: 'Permissions-Policy', value: 'camera=(), microphone=()' },
        { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
      ],
    }];
  },
};
\\\`\\\`\\\`

**2. Middleware** — dynamic (per-request logic chahiye to)

\\\`\\\`\\\`ts
// middleware.ts
export function middleware(req: NextRequest) {
  const res = NextResponse.next();
  const nonce = crypto.randomUUID();
  res.headers.set('Content-Security-Policy', \\\`script-src 'nonce-\\\${nonce}' 'self'\\\`);
  return res;
}
\\\`\\\`\\\`

**3. Route Handler** — per-endpoint

\\\`\\\`\\\`ts
export async function GET() {
  return NextResponse.json({ ok: true }, {
    headers: { 'Cache-Control': 'public, max-age=60' },
  });
}
\\\`\\\`\\\`

### Important security headers

| Header | Kya karta hai |
|---|---|
| \\\`Content-Security-Policy\\\` | Scripts/styles kya load ho sakti (XSS defense) |
| \\\`Strict-Transport-Security\\\` | HTTPS mandatory |
| \\\`X-Content-Type-Options: nosniff\\\` | Browser MIME sniff na kare |
| \\\`X-Frame-Options: DENY\\\` | Clickjacking block |
| \\\`Referrer-Policy\\\` | Referer leak prevent |
| \\\`Permissions-Policy\\\` | Camera/mic/location block |

### Full starter template

\\\`\\\`\\\`js
// next.config.js
const securityHeaders = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
  { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
  {
    key: 'Content-Security-Policy',
    value: [
      "default-src 'self'",
      "script-src 'self' 'unsafe-inline'",
      "style-src 'self' 'unsafe-inline'",
      "img-src 'self' data: https:",
      "frame-ancestors 'none'",
    ].join('; '),
  },
];

module.exports = {
  async headers() {
    return [{ source: '/(.*)', headers: securityHeaders }];
  },
};
\\\`\\\`\\\`

### Verify

Open DevTools → Network tab → click any page → Headers section me dekhein.

Ya use **securityheaders.com** — public URL scan karke grade (A+ to F) deta hai.

### Mistakes

- ❌ CSP me \\\`'unsafe-inline'\\\` + \\\`'unsafe-eval'\\\` daalke "kaam karne laga" khush ho jaana — CSP ka faida hi gaya
- ❌ HSTS without HTTPS deployed — browsers reject
- ❌ Middleware me \\\`setHeader\\\` call (Node style) instead of \\\`.headers.set\\\` — doesn't work
- ❌ Headers set but reverse proxy overrides — nginx/CDN config bhi check karo`,
    example: `// ========== Complete production-grade security headers ==========
// next.config.js

const ContentSecurityPolicy = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://www.googletagmanager.com",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "img-src 'self' data: blob: https://cdn.example.com",
  "font-src 'self' https://fonts.gstatic.com",
  "connect-src 'self' https://api.example.com wss://realtime.example.com",
  "frame-src 'self' https://www.youtube.com https://player.vimeo.com",
  "frame-ancestors 'none'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "upgrade-insecure-requests",
].join('; ');

const securityHeaders = [
  { key: 'Content-Security-Policy', value: ContentSecurityPolicy },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'X-XSS-Protection', value: '1; mode=block' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  {
    key: 'Permissions-Policy',
    value: 'camera=(), microphone=(), geolocation=(), interest-cohort=()',
  },
  { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
  { key: 'X-DNS-Prefetch-Control', value: 'on' },
];

/** @type {import('next').NextConfig} */
module.exports = {
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: securityHeaders,
      },
      {
        // API routes — different cache + CORS
        source: '/api/public/:path*',
        headers: [
          { key: 'Access-Control-Allow-Origin', value: '*' },
          { key: 'Cache-Control', value: 'public, s-maxage=60, stale-while-revalidate=30' },
        ],
      },
      {
        // Static assets — long cache
        source: '/images/:path*',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' },
        ],
      },
      {
        // Downloads — attachment headers
        source: '/api/download/:path*',
        headers: [
          { key: 'Content-Disposition', value: 'attachment' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
        ],
      },
    ];
  },
};

// ========== Dynamic CSP with nonce via middleware ==========
// middleware.ts
import { NextRequest, NextResponse } from 'next/server';

export function middleware(req: NextRequest) {
  const nonce = Buffer.from(crypto.randomUUID()).toString('base64');

  const csp = \\\`
    default-src 'self';
    script-src 'self' 'nonce-\\\${nonce}' 'strict-dynamic';
    style-src 'self' 'unsafe-inline';
    img-src 'self' blob: data:;
    font-src 'self';
    object-src 'none';
    base-uri 'self';
    form-action 'self';
    frame-ancestors 'none';
    upgrade-insecure-requests;
  \\\`.replace(/\\\\s{2,}/g, ' ').trim();

  const requestHeaders = new Headers(req.headers);
  requestHeaders.set('x-nonce', nonce);
  requestHeaders.set('Content-Security-Policy', csp);

  const res = NextResponse.next({ request: { headers: requestHeaders } });
  res.headers.set('Content-Security-Policy', csp);
  return res;
}

export const config = {
  matcher: [{
    source: '/((?!api|_next/static|_next/image|favicon.ico).*)',
    missing: [
      { type: 'header', key: 'next-router-prefetch' },
      { type: 'header', key: 'purpose', value: 'prefetch' },
    ],
  }],
};

// Use the nonce in Server Components:
// app/layout.tsx
import { headers } from 'next/headers';
import Script from 'next/script';

export default function RootLayout({ children }) {
  const nonce = headers().get('x-nonce') ?? undefined;
  return (
    <html>
      <body>
        {children}
        <Script src="https://analytics.example.com/sdk.js" nonce={nonce} strategy="afterInteractive" />
      </body>
    </html>
  );
}

// ========== Route Handler custom headers ==========
// app/api/users/route.ts
import { NextResponse } from 'next/server';

export async function GET() {
  const users = await db.user.findMany();
  return NextResponse.json(users, {
    headers: {
      'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=30',
      'Content-Language': 'en',
      'X-Total-Count': String(users.length),
    },
  });
}

export async function POST(req: Request) {
  const data = await req.json();
  const user = await db.user.create({ data });
  return NextResponse.json(user, {
    status: 201,
    headers: { Location: \\\`/api/users/\\\${user.id}\\\` },
  });
}

// ========== Downloads ==========
export async function GET(req: Request) {
  const file = await getFile();
  return new NextResponse(file.stream, {
    headers: {
      'Content-Type': 'application/pdf',
      'Content-Disposition': \\\`attachment; filename="report-\\\${Date.now()}.pdf"\\\`,
      'Content-Length': String(file.size),
    },
  });
}
`,
  },
  {
    question: "How would you handle a webhook (e.g., Stripe, GitHub) in a Next.js App Router route?",
    difficulty: 'Medium',
    answer: `A webhook endpoint receives a POST from an external service (Stripe, GitHub, Shopify) and must:

1. **Verify the signature** — otherwise anyone can forge events.
2. **Respond fast with 200** — the sender retries on non-2xx, so acknowledge quickly and defer heavy work.
3. **Be idempotent** — the sender may retry; don't process the same event twice.
4. **Read the raw body** — signatures are computed on raw bytes, not the parsed JSON.

**Stripe example**:
\`\`\`ts
// app/api/stripe/webhook/route.ts
import Stripe from 'stripe';
import { NextResponse } from 'next/server';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);
const secret = process.env.STRIPE_WEBHOOK_SECRET!;

export const runtime = 'nodejs';     // crypto needed
export const dynamic = 'force-dynamic';

export async function POST(req: Request) {
  const rawBody = await req.text();
  const sig = req.headers.get('stripe-signature')!;

  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(rawBody, sig, secret);
  } catch (err: any) {
    return NextResponse.json({ error: \`Bad sig: \${err.message}\` }, { status: 400 });
  }

  // Idempotency — have we seen this event id?
  const seen = await db.processedEvent.findUnique({ where: { id: event.id } });
  if (seen) return NextResponse.json({ ok: true, duplicate: true });

  try {
    switch (event.type) {
      case 'payment_intent.succeeded':
        await handlePaymentSuccess(event.data.object);
        break;
      case 'customer.subscription.deleted':
        await handleCancellation(event.data.object);
        break;
    }
    await db.processedEvent.create({ data: { id: event.id, type: event.type } });
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error('Webhook handler failed:', err);
    return NextResponse.json({ error: 'Handler failed' }, { status: 500 });
    // Stripe will retry
  }
}
\`\`\`

**Key points**:
- Use \`req.text()\` to get the raw body (not \`req.json()\`).
- Store processed event IDs for dedupe; purge after a few days.
- Return 2xx quickly — heavy work goes to a queue (QStash, Inngest, BullMQ).
- Set webhook secret as an env var; never hardcode.
- For App Router, Next.js **doesn't parse the body by default** (unlike Pages Router) — \`req.text()\` just works.
- Set up an endpoint per sender; one shared handler is harder to maintain.
- Log every event ID for audit.`,
    hinglish: `### Webhook ke 4 golden rules

1. **Signature verify** — bina verify ke koi bhi fake event bhej sakta hai
2. **2xx jaldi return** karo — sender retry karega non-2xx pe
3. **Idempotent** raho — same event do baar aaye to duplicate processing nahi
4. **Raw body padho** (\\\`req.text()\\\`) — signature raw bytes pe calculate hoti hai, parsed JSON pe nahi

### Stripe webhook example

\\\`\\\`\\\`ts
// app/api/stripe/webhook/route.ts
import Stripe from 'stripe';
import { NextResponse } from 'next/server';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);
const WEBHOOK_SECRET = process.env.STRIPE_WEBHOOK_SECRET!;

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function POST(req: Request) {
  const rawBody = await req.text();          // ← raw, not json
  const sig = req.headers.get('stripe-signature');
  if (!sig) return NextResponse.json({ error: 'No signature' }, { status: 400 });

  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(rawBody, sig, WEBHOOK_SECRET);
  } catch (err: any) {
    return NextResponse.json({ error: \\\`Bad sig: \\\${err.message}\\\` }, { status: 400 });
  }

  // Idempotency check
  const seen = await db.processedEvent.findUnique({ where: { id: event.id } });
  if (seen) return NextResponse.json({ ok: true, duplicate: true });

  try {
    if (event.type === 'payment_intent.succeeded') {
      const pi = event.data.object as Stripe.PaymentIntent;
      await db.order.update({
        where: { stripePaymentIntentId: pi.id },
        data: { status: 'paid', paidAt: new Date() },
      });
    } else if (event.type === 'customer.subscription.deleted') {
      const sub = event.data.object as Stripe.Subscription;
      await db.user.update({
        where: { stripeCustomerId: sub.customer as string },
        data: { plan: 'free' },
      });
    }

    // Mark processed
    await db.processedEvent.create({
      data: { id: event.id, type: event.type, processedAt: new Date() },
    });

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error('Webhook handler failed:', err);
    return NextResponse.json({ error: 'Handler error' }, { status: 500 });
    // Stripe retry karega
  }
}
\\\`\\\`\\\`

### GitHub webhook — HMAC verify

\\\`\\\`\\\`ts
import crypto from 'node:crypto';

export async function POST(req: Request) {
  const rawBody = await req.text();
  const sig = req.headers.get('x-hub-signature-256');
  const SECRET = process.env.GITHUB_WEBHOOK_SECRET!;

  const expected = 'sha256=' +
    crypto.createHmac('sha256', SECRET).update(rawBody).digest('hex');

  if (!sig || !crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expected))) {
    return NextResponse.json({ error: 'Invalid signature' }, { status: 401 });
  }

  const event = req.headers.get('x-github-event');
  const payload = JSON.parse(rawBody);

  if (event === 'push') await handlePush(payload);
  if (event === 'pull_request') await handlePR(payload);

  return NextResponse.json({ ok: true });
}
\\\`\\\`\\\`

### Heavy work? Queue me daalo

Agar webhook handle me 30+ sec lag raha — sender timeout. Pattern:

\\\`\\\`\\\`ts
// 1. Signature verify
// 2. Validate & dedupe
// 3. Queue me push (QStash, Inngest, BullMQ)
// 4. Return 200 immediately
await queue.add('process-stripe-event', { eventId: event.id });
return NextResponse.json({ ok: true });
\\\`\\\`\\\`

Worker alag se queue se uthayega, time lagne do.

### Local testing

\\\`\\\`\\\`bash
# Stripe CLI
stripe listen --forward-to localhost:3000/api/stripe/webhook

# ngrok (public URL)
ngrok http 3000
\\\`\\\`\\\`

### Mistakes

- ❌ \\\`req.json()\\\` use karna before signature verify — signature mismatch (raw bytes chahiye)
- ❌ Idempotency miss — same event 2 baar process → duplicate charge etc.
- ❌ Heavy sync work — timeout → sender retry → cascade
- ❌ Secret hardcoded — git leak
- ❌ Timing-safe comparison na use karna HMAC verify me — timing attack`,
    example: `// ========== Stripe webhook ==========
// app/api/stripe/webhook/route.ts
import Stripe from 'stripe';
import { NextResponse } from 'next/server';
import { db } from '@/lib/db';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, { apiVersion: '2024-06-20' });
const SECRET = process.env.STRIPE_WEBHOOK_SECRET!;

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function POST(req: Request) {
  const rawBody = await req.text();
  const sig = req.headers.get('stripe-signature');
  if (!sig) return NextResponse.json({ error: 'No signature' }, { status: 400 });

  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(rawBody, sig, SECRET);
  } catch (err: any) {
    console.error('Signature verification failed:', err.message);
    return NextResponse.json({ error: 'Bad signature' }, { status: 400 });
  }

  // Idempotency
  const existing = await db.processedWebhook.findUnique({ where: { id: event.id } });
  if (existing) {
    return NextResponse.json({ ok: true, duplicate: true });
  }

  try {
    switch (event.type) {
      case 'payment_intent.succeeded': {
        const pi = event.data.object as Stripe.PaymentIntent;
        await db.order.update({
          where: { stripePaymentIntentId: pi.id },
          data: { status: 'paid', paidAt: new Date() },
        });
        break;
      }
      case 'customer.subscription.created':
      case 'customer.subscription.updated': {
        const sub = event.data.object as Stripe.Subscription;
        await db.user.update({
          where: { stripeCustomerId: sub.customer as string },
          data: {
            plan: sub.items.data[0].price.lookup_key ?? 'free',
            currentPeriodEnd: new Date(sub.current_period_end * 1000),
          },
        });
        break;
      }
      case 'customer.subscription.deleted': {
        const sub = event.data.object as Stripe.Subscription;
        await db.user.update({
          where: { stripeCustomerId: sub.customer as string },
          data: { plan: 'free' },
        });
        break;
      }
      case 'invoice.payment_failed': {
        const inv = event.data.object as Stripe.Invoice;
        await sendPaymentFailedEmail(inv.customer_email!);
        break;
      }
      default:
        console.log(\\\`Unhandled event type: \\\${event.type}\\\`);
    }

    await db.processedWebhook.create({
      data: { id: event.id, type: event.type, processedAt: new Date() },
    });

    return NextResponse.json({ ok: true });
  } catch (err: any) {
    console.error('Handler error:', err);
    return NextResponse.json({ error: 'Internal error' }, { status: 500 });
  }
}

// ========== GitHub webhook ==========
// app/api/github/webhook/route.ts
import crypto from 'node:crypto';
import { NextResponse } from 'next/server';

const SECRET = process.env.GITHUB_WEBHOOK_SECRET!;

function verifySig(body: string, sig: string | null): boolean {
  if (!sig) return false;
  const expected = 'sha256=' +
    crypto.createHmac('sha256', SECRET).update(body).digest('hex');
  try {
    return crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expected));
  } catch {
    return false;
  }
}

export async function POST(req: Request) {
  const rawBody = await req.text();
  const sig = req.headers.get('x-hub-signature-256');

  if (!verifySig(rawBody, sig)) {
    return NextResponse.json({ error: 'Invalid signature' }, { status: 401 });
  }

  const eventType = req.headers.get('x-github-event');
  const deliveryId = req.headers.get('x-github-delivery');
  const payload = JSON.parse(rawBody);

  // Idempotency via delivery id
  const seen = await db.githubDelivery.findUnique({ where: { id: deliveryId! } });
  if (seen) return NextResponse.json({ ok: true, duplicate: true });

  console.log(\\\`GitHub \\\${eventType} from \\\${payload.repository?.full_name}\\\`);

  switch (eventType) {
    case 'push': {
      await db.commit.createMany({
        data: payload.commits.map((c: any) => ({
          sha: c.id,
          message: c.message,
          author: c.author.email,
          repo: payload.repository.full_name,
        })),
      });
      break;
    }
    case 'pull_request':
      if (payload.action === 'opened') await notifyNewPR(payload.pull_request);
      break;
    case 'ping':
      return NextResponse.json({ pong: true });
  }

  await db.githubDelivery.create({ data: { id: deliveryId!, eventType: eventType! } });
  return NextResponse.json({ ok: true });
}

// ========== Queue pattern for heavy work ==========
// app/api/webhook/route.ts
import { qstash } from '@/lib/qstash';

export async function POST(req: Request) {
  const rawBody = await req.text();
  const sig = req.headers.get('x-signature');

  // 1. Verify
  if (!verify(rawBody, sig)) {
    return NextResponse.json({ error: 'Bad sig' }, { status: 400 });
  }

  const event = JSON.parse(rawBody);

  // 2. Dedupe
  if (await db.processedEvent.findUnique({ where: { id: event.id } })) {
    return NextResponse.json({ ok: true, duplicate: true });
  }

  // 3. Queue — return fast
  await qstash.publishJSON({
    url: \\\`\\\${process.env.NEXT_PUBLIC_SITE_URL}/api/worker/process-event\\\`,
    body: event,
  });

  await db.processedEvent.create({ data: { id: event.id } });

  // 4. 200 OK immediately — sender happy, work continues async
  return NextResponse.json({ ok: true, queued: true });
}
`,
  },
  {
    question: "How do you validate request input and return consistent error responses in API routes?",
    difficulty: 'Medium',
    answer: `**Golden rules**: validate every input at the boundary, return consistent error shape, use correct HTTP status codes.

**Validation — Zod** is the de-facto standard in Next.js (type-safe + runtime check):
\`\`\`ts
// app/api/users/route.ts
import { NextResponse } from 'next/server';
import { z } from 'zod';

const CreateUser = z.object({
  name: z.string().min(1).max(100),
  email: z.string().email(),
  age: z.number().int().min(13).max(120).optional(),
});

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const parsed = CreateUser.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: 'Validation failed', fields: parsed.error.flatten().fieldErrors },
      { status: 400 }
    );
  }
  const user = await db.user.create({ data: parsed.data });
  return NextResponse.json({ data: user }, { status: 201 });
}
\`\`\`

**Consistent error shape** — make all APIs return the same structure:
\`\`\`ts
// types/api.ts
export type ApiError = {
  error: string;             // human-readable
  code?: string;             // machine-readable (e.g. 'VALIDATION_ERROR')
  fields?: Record<string, string[]>;  // per-field errors
  requestId?: string;
};
\`\`\`

**HTTP status codes**:
| Code | When |
|---|---|
| 200 | Success with body |
| 201 | Created (POST) |
| 204 | Success, no body (DELETE) |
| 400 | Bad request — malformed, failed validation |
| 401 | Unauthorized — no/invalid token |
| 403 | Forbidden — authenticated but not allowed |
| 404 | Not found |
| 409 | Conflict — duplicate, version mismatch |
| 413 | Payload too large |
| 415 | Unsupported media type |
| 422 | Unprocessable entity (semantic validation) |
| 429 | Too many requests (rate limit) |
| 500 | Internal server error |

**Centralize error handling** — wrap handlers with a helper:
\`\`\`ts
export function withErrorHandler(handler) {
  return async (req, ctx) => {
    try {
      return await handler(req, ctx);
    } catch (err) {
      if (err instanceof ZodError) {
        return NextResponse.json({ error: 'Validation', fields: err.flatten().fieldErrors }, { status: 400 });
      }
      console.error(err);
      return NextResponse.json({ error: 'Internal' }, { status: 500 });
    }
  };
}
\`\`\`

**Never**:
- Return raw DB errors — leak schema.
- Return stack traces in production.
- Use 200 for errors (\`{ ok: false }\` with 200 is an anti-pattern).`,
    hinglish: `### Golden rules

1. **Boundary pe validate** — API route, Server Action, form submit
2. **Consistent error shape** — har API same structure se error return kare
3. **Sahi status code** — client decisions status code pe based hote hain
4. **Never expose internals** — DB errors, stack traces leak mat karo

### Zod validation (standard)

\\\`\\\`\\\`ts
// app/api/users/route.ts
import { NextResponse } from 'next/server';
import { z } from 'zod';

const CreateUserSchema = z.object({
  name: z.string().min(1).max(100),
  email: z.string().email(),
  age: z.number().int().min(13).max(120).optional(),
});

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);

  const parsed = CreateUserSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({
      error: 'Validation failed',
      code: 'VALIDATION_ERROR',
      fields: parsed.error.flatten().fieldErrors,
    }, { status: 400 });
  }

  // parsed.data is TYPED and validated
  const user = await db.user.create({ data: parsed.data });
  return NextResponse.json({ data: user }, { status: 201 });
}
\\\`\\\`\\\`

### Consistent error shape

\\\`\\\`\\\`ts
// types/api.ts
export type ApiError = {
  error: string;         // human message
  code?: string;         // machine-readable code
  fields?: Record<string, string[]>;
  requestId?: string;
};

export type ApiSuccess<T> = { data: T };
export type ApiResponse<T> = ApiSuccess<T> | ApiError;
\\\`\\\`\\\`

Client me handle:
\\\`\\\`\\\`jsx
const res = await fetch('/api/users', {...});
const json = await res.json();

if ('error' in json) {
  if (json.fields) {
    // per-field error show karo
    setFieldErrors(json.fields);
  } else {
    showToast(json.error);
  }
  return;
}
// json.data — safe
\\\`\\\`\\\`

### HTTP status codes — cheat sheet

| Code | Kab |
|---|---|
| 200 | Success + body |
| 201 | POST se create kiya |
| 204 | Success + no body (DELETE) |
| 400 | Malformed / validation fail |
| 401 | Login nahi ya invalid token |
| 403 | Login hai but access nahi |
| 404 | Resource nahi mila |
| 409 | Conflict (duplicate) |
| 413 | Payload too large (upload) |
| 415 | Unsupported media type |
| 422 | Semantic validation fail |
| 429 | Rate limit |
| 500 | Server error |

### Centralized error handler

\\\`\\\`\\\`ts
// lib/api-handler.ts
import { ZodError } from 'zod';
import { NextResponse } from 'next/server';

export function withErrorHandler<T extends Function>(handler: T): T {
  return (async (req: Request, ctx: any) => {
    try {
      return await handler(req, ctx);
    } catch (err: any) {
      if (err instanceof ZodError) {
        return NextResponse.json({
          error: 'Validation failed',
          code: 'VALIDATION_ERROR',
          fields: err.flatten().fieldErrors,
        }, { status: 400 });
      }
      if (err.code === 'P2002') {   // Prisma unique constraint
        return NextResponse.json({
          error: 'Already exists',
          code: 'DUPLICATE',
        }, { status: 409 });
      }
      console.error(err);
      return NextResponse.json({
        error: 'Internal server error',
        code: 'INTERNAL',
      }, { status: 500 });
    }
  }) as any;
}

// Usage
export const POST = withErrorHandler(async (req: Request) => {
  const body = await req.json();
  const parsed = CreateUserSchema.parse(body);  // throws ZodError → handled
  const user = await db.user.create({ data: parsed });
  return NextResponse.json({ data: user }, { status: 201 });
});
\\\`\\\`\\\`

### Mistakes

- ❌ 200 OK pe \\\`{ ok: false, error: '...' }\\\` return karna — HTTP status matlab hota hai
- ❌ DB error raw forward — \\\`PrismaClientKnownRequestError: ...\\\` leak
- ❌ Stack traces production me — information disclosure
- ❌ Type assertion \\\`as CreateUserInput\\\` validation ki jagah — runtime kuch bhi aa sakta hai
- ❌ Inconsistent shapes (ek API \\\`message\\\`, dusri \\\`error\\\`, teesri \\\`err\\\`) — client code kharab`,
    example: `// ========== 1. Schema library ==========
// lib/schemas.ts
import { z } from 'zod';

export const CreateUserSchema = z.object({
  name: z.string().min(1, 'Name required').max(100),
  email: z.string().email('Invalid email'),
  password: z.string().min(8, 'Min 8 characters'),
  age: z.number().int().min(13).max(120).optional(),
});
export type CreateUserInput = z.infer<typeof CreateUserSchema>;

export const UpdateUserSchema = CreateUserSchema.partial();
export type UpdateUserInput = z.infer<typeof UpdateUserSchema>;

export const IdParamSchema = z.object({ id: z.string().uuid() });

// ========== 2. Centralized error handler ==========
// lib/api-handler.ts
import { ZodError } from 'zod';
import { NextResponse } from 'next/server';
import { Prisma } from '@prisma/client';

export function errorResponse(err: unknown): NextResponse {
  // Zod validation
  if (err instanceof ZodError) {
    return NextResponse.json({
      error: 'Validation failed',
      code: 'VALIDATION_ERROR',
      fields: err.flatten().fieldErrors,
    }, { status: 400 });
  }

  // Prisma
  if (err instanceof Prisma.PrismaClientKnownRequestError) {
    if (err.code === 'P2002') {
      return NextResponse.json({
        error: 'Resource already exists',
        code: 'DUPLICATE',
      }, { status: 409 });
    }
    if (err.code === 'P2025') {
      return NextResponse.json({
        error: 'Resource not found',
        code: 'NOT_FOUND',
      }, { status: 404 });
    }
  }

  // Custom app errors
  if (err instanceof HttpError) {
    return NextResponse.json({ error: err.message, code: err.code }, { status: err.status });
  }

  console.error('Unhandled:', err);
  return NextResponse.json({
    error: 'Internal server error',
    code: 'INTERNAL',
    requestId: crypto.randomUUID(),
  }, { status: 500 });
}

export class HttpError extends Error {
  constructor(public status: number, message: string, public code?: string) {
    super(message);
  }
}

export function withErrorHandler<T extends (...args: any[]) => Promise<Response>>(handler: T): T {
  return (async (...args: any[]) => {
    try {
      return await handler(...args);
    } catch (err) {
      return errorResponse(err);
    }
  }) as T;
}

// ========== 3. Full CRUD route ==========
// app/api/users/[id]/route.ts
import { NextResponse } from 'next/server';
import { CreateUserSchema, UpdateUserSchema, IdParamSchema } from '@/lib/schemas';
import { withErrorHandler, HttpError } from '@/lib/api-handler';
import { auth } from '@/auth';
import { db } from '@/lib/db';

export const GET = withErrorHandler(async (
  _req: Request,
  { params }: { params: { id: string } }
) => {
  const { id } = IdParamSchema.parse(params);
  const user = await db.user.findUnique({ where: { id } });
  if (!user) throw new HttpError(404, 'User not found', 'NOT_FOUND');
  return NextResponse.json({ data: user });
});

export const PATCH = withErrorHandler(async (
  req: Request,
  { params }: { params: { id: string } }
) => {
  const session = await auth();
  if (!session?.user) throw new HttpError(401, 'Unauthorized', 'UNAUTHORIZED');

  const { id } = IdParamSchema.parse(params);
  if (session.user.id !== id && session.user.role !== 'admin') {
    throw new HttpError(403, 'Forbidden', 'FORBIDDEN');
  }

  const body = await req.json();
  const data = UpdateUserSchema.parse(body);

  const updated = await db.user.update({ where: { id }, data });
  return NextResponse.json({ data: updated });
});

export const DELETE = withErrorHandler(async (
  _req: Request,
  { params }: { params: { id: string } }
) => {
  const session = await auth();
  if (!session?.user || session.user.role !== 'admin') {
    throw new HttpError(403, 'Forbidden', 'FORBIDDEN');
  }
  const { id } = IdParamSchema.parse(params);
  await db.user.delete({ where: { id } });
  return new NextResponse(null, { status: 204 });
});

// ========== 4. Query string validation ==========
// app/api/posts/route.ts
const PostsQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(20),
  sort: z.enum(['newest', 'oldest', 'popular']).default('newest'),
  search: z.string().optional(),
});

export const GET = withErrorHandler(async (req: Request) => {
  const sp = Object.fromEntries(new URL(req.url).searchParams);
  const { page, limit, sort, search } = PostsQuerySchema.parse(sp);

  const where = search ? { title: { contains: search } } : {};
  const orderBy = sort === 'popular' ? { views: 'desc' as const } : { createdAt: sort === 'newest' ? 'desc' : 'asc' };

  const [items, total] = await Promise.all([
    db.post.findMany({ where, orderBy, skip: (page - 1) * limit, take: limit }),
    db.post.count({ where }),
  ]);

  return NextResponse.json({
    data: items,
    pagination: { page, limit, total, totalPages: Math.ceil(total / limit) },
  });
});

// ========== 5. Client-side handling ==========
'use client';
async function createUser(input: CreateUserInput) {
  const res = await fetch('/api/users', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(input),
  });
  const json = await res.json();

  if (!res.ok) {
    if (res.status === 400 && json.fields) {
      // Show per-field errors
      Object.entries(json.fields).forEach(([field, errors]) => {
        setFieldError(field, (errors as string[])[0]);
      });
      throw new Error('Validation failed');
    }
    if (res.status === 409) {
      throw new Error('That email is already registered');
    }
    throw new Error(json.error ?? 'Request failed');
  }

  return json.data;
}
`,
  },
{
    question: "How do you set up logging and debugging in a Next.js app (dev vs production)?",
    difficulty: 'Medium',
    answer: `**Development** is easy — \`console.log\` prints to the terminal (server code) or browser console (client code). Next.js ships source maps, so stack traces point to your source.

**Production** needs more structure because:
- \`console.log\` output disappears unless aggregated.
- You need **structured JSON logs** so log aggregators (Datadog, Logtail, CloudWatch) can parse and search.
- Errors should be captured with context (user, request id, route) and shipped to a service (Sentry, Rollbar).
- Client-side errors never reach your server unless you send them.

**Structured server logging** — use \`pino\` or similar:
\`\`\`ts
// lib/logger.ts
import pino from 'pino';

export const logger = pino({
  level: process.env.LOG_LEVEL ?? 'info',
  ...(process.env.NODE_ENV === 'development' && {
    transport: { target: 'pino-pretty' },
  }),
});

// Use:
logger.info({ userId: '123', route: '/api/users' }, 'User created');
logger.error({ err, userId: '123' }, 'Payment failed');
\`\`\`

**Error tracking — Sentry** captures both server and client errors with source maps, user context, breadcrumbs:
\`\`\`bash
npm install @sentry/nextjs
npx @sentry/wizard@latest -i nextjs
\`\`\`
Sets up \`sentry.client.config.ts\`, \`sentry.server.config.ts\`, wraps your \`next.config.js\`.

**Request IDs** — tag every request so you can correlate logs:
\`\`\`ts
// middleware.ts
export function middleware(req: NextRequest) {
  const id = req.headers.get('x-request-id') ?? crypto.randomUUID();
  const res = NextResponse.next({ request: { headers: new Headers({ ...req.headers, 'x-request-id': id }) } });
  res.headers.set('x-request-id', id);
  return res;
}
\`\`\`

**Debug tips**:
- **Chrome DevTools for Node**: run \`NODE_OPTIONS='--inspect' next dev\` and open \`chrome://inspect\`.
- **VS Code debugger**: add launch config for Next.js (\`pwa-node\`, \`npm run dev\`).
- **\`debug\` env flag**: Next.js logs internals with \`DEBUG=next:*\`.
- **React DevTools browser extension** — component tree, hooks, perf.
- **React Server Components Inspector** (future) — Next.js is adding tooling.

**Production rules**:
- Never log passwords, tokens, PII.
- Log at appropriate levels (debug, info, warn, error, fatal).
- Sample high-volume logs (don't log every healthcheck).
- Use correlation IDs to trace requests across services.`,
    hinglish: `### Dev vs Prod — zameen asmaan ka farak

**Dev**: \\\`console.log\\\` enough. Server logs terminal me, client logs browser console me. Source maps auto.

**Prod**:
- \\\`console.log\\\` kahin visible nahi (except platform logs)
- Structured JSON chahiye for aggregators (Datadog, Logtail)
- Errors ko Sentry/Rollbar bhejna chahiye context ke saath
- Client-side errors server tak nahi aati unless tum bhejo

### Structured logging — pino

\\\`\\\`\\\`ts
// lib/logger.ts
import pino from 'pino';

export const logger = pino({
  level: process.env.LOG_LEVEL ?? 'info',
  ...(process.env.NODE_ENV === 'development' && {
    transport: { target: 'pino-pretty' },
  }),
});

// Usage — object first, message second (pino convention)
logger.info({ userId: '123', route: '/api/users' }, 'User created');
logger.warn({ ip, path }, 'Rate limit approaching');
logger.error({ err, userId: '123' }, 'Payment failed');
\\\`\\\`\\\`

Prod me JSON output — Datadog/Grafana parse kar sakte.

### Sentry — error tracking

\\\`\\\`\\\`bash
npm install @sentry/nextjs
npx @sentry/wizard@latest -i nextjs
\\\`\\\`\\\`

Auto setup karti hai:
- \\\`sentry.client.config.ts\\\` — browser errors
- \\\`sentry.server.config.ts\\\` — Node errors
- \\\`next.config.js\\\` wrap — source maps upload

Manual capture:
\\\`\\\`\\\`ts
import * as Sentry from '@sentry/nextjs';

try {
  // ...
} catch (err) {
  Sentry.captureException(err, {
    user: { id: userId },
    tags: { route: '/api/users' },
    extra: { input },
  });
  throw err;
}
\\\`\\\`\\\`

### Request IDs — logs correlate karo

\\\`\\\`\\\`ts
// middleware.ts
export function middleware(req: NextRequest) {
  const requestId = req.headers.get('x-request-id') ?? crypto.randomUUID();
  const headers = new Headers(req.headers);
  headers.set('x-request-id', requestId);
  const res = NextResponse.next({ request: { headers } });
  res.headers.set('x-request-id', requestId);
  return res;
}

// API route me use karo
import { headers } from 'next/headers';

export async function GET() {
  const reqId = headers().get('x-request-id');
  logger.info({ reqId }, 'Fetching users');
  // ... har log me reqId
}
\\\`\\\`\\\`

### Debug — tools

**1. Chrome DevTools for Node**
\\\`\\\`\\\`bash
NODE_OPTIONS='--inspect' npm run dev
# → open chrome://inspect
\\\`\\\`\\\`

**2. VS Code debugger** — \\\`.vscode/launch.json\\\`
\\\`\\\`\\\`json
{
  "type": "pwa-node",
  "request": "launch",
  "name": "Next.js debug",
  "runtimeExecutable": "npm",
  "runtimeArgs": ["run", "dev"],
  "skipFiles": ["<node_internals>/**"],
  "serverReadyAction": {
    "pattern": "started server on .+, url: (https?://.+)",
    "uriFormat": "%s",
    "action": "debugWithChrome"
  }
}
\\\`\\\`\\\`

**3. Next.js internal logs**
\\\`\\\`\\\`bash
DEBUG=next:* npm run dev
\\\`\\\`\\\`

**4. React DevTools** — browser extension, component tree + hooks

### Client-side errors ko server pe bhejo

\\\`\\\`\\\`jsx
'use client';
import { ErrorBoundary } from 'react-error-boundary';
import * as Sentry from '@sentry/nextjs';

<ErrorBoundary
  FallbackComponent={({ error }) => <div>Error: {error.message}</div>}
  onError={(err, info) => Sentry.captureException(err, { extra: info })}
>
  <App />
</ErrorBoundary>
\\\`\\\`\\\`

### Mistakes

- ❌ \\\`console.log(req.headers)\\\` — Authorization header leak to log aggregator
- ❌ \\\`console.log(user)\\\` — PII/passwords leak
- ❌ Har healthcheck log — storage wasted
- ❌ Stack trace response me bhejna — info disclosure
- ❌ No request ID — multi-service debugging nightmare
- ❌ Source maps upload na karna — Sentry errors me minified code`,
    example: `// ========== 1. Logger setup ==========
// lib/logger.ts
import pino from 'pino';

const isDev = process.env.NODE_ENV === 'development';

export const logger = pino({
  level: process.env.LOG_LEVEL ?? (isDev ? 'debug' : 'info'),
  base: {
    env: process.env.NODE_ENV,
    service: 'webapp',
  },
  redact: {
    paths: ['password', 'token', 'authorization', '*.password', 'req.headers.cookie'],
    censor: '[REDACTED]',
  },
  ...(isDev && {
    transport: {
      target: 'pino-pretty',
      options: { colorize: true, translateTime: 'HH:MM:ss' },
    },
  }),
});

// Child logger with context
export function createRequestLogger(reqId: string, extra: Record<string, any> = {}) {
  return logger.child({ reqId, ...extra });
}

// ========== 2. Middleware for request IDs ==========
// middleware.ts
import { NextRequest, NextResponse } from 'next/server';

export function middleware(req: NextRequest) {
  const requestId = req.headers.get('x-request-id') ?? crypto.randomUUID();

  const requestHeaders = new Headers(req.headers);
  requestHeaders.set('x-request-id', requestId);

  const res = NextResponse.next({ request: { headers: requestHeaders } });
  res.headers.set('x-request-id', requestId);
  return res;
}

export const config = { matcher: '/((?!_next/static|_next/image|favicon.ico).*)' };

// ========== 3. Usage in Route Handler ==========
// app/api/users/route.ts
import { NextResponse } from 'next/server';
import { headers } from 'next/headers';
import { createRequestLogger } from '@/lib/logger';

export async function POST(req: Request) {
  const reqId = headers().get('x-request-id') ?? '';
  const log = createRequestLogger(reqId, { route: '/api/users', method: 'POST' });

  log.info('Request received');

  try {
    const body = await req.json();
    log.debug({ body }, 'Parsed body');

    const user = await db.user.create({ data: body });
    log.info({ userId: user.id }, 'User created');

    return NextResponse.json({ data: user }, { status: 201 });
  } catch (err) {
    log.error({ err }, 'Failed to create user');
    return NextResponse.json({ error: 'Internal error' }, { status: 500 });
  }
}

// ========== 4. Sentry integration ==========
// sentry.client.config.ts
import * as Sentry from '@sentry/nextjs';

Sentry.init({
  dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,
  tracesSampleRate: 0.1,         // 10% of transactions
  replaysOnErrorSampleRate: 1.0, // Capture replays on errors
  environment: process.env.NODE_ENV,
  integrations: [
    Sentry.replayIntegration({
      maskAllText: true,         // privacy
      blockAllMedia: true,
    }),
  ],
});

// sentry.server.config.ts
Sentry.init({
  dsn: process.env.SENTRY_DSN,
  tracesSampleRate: 0.1,
  environment: process.env.NODE_ENV,
  // Scrub sensitive data from errors
  beforeSend(event, hint) {
    if (event.request?.headers) {
      delete event.request.headers['authorization'];
      delete event.request.headers['cookie'];
    }
    return event;
  },
});

// Manual capture with context
import * as Sentry from '@sentry/nextjs';

export async function POST(req: Request) {
  try {
    // ...
  } catch (err) {
    Sentry.withScope((scope) => {
      scope.setTag('route', '/api/payments');
      scope.setUser({ id: userId });
      scope.setExtra('payload', body);
      Sentry.captureException(err);
    });
    throw err;
  }
}

// ========== 5. Error boundary for Client ==========
// app/components/ErrorBoundary.tsx
'use client';
import { ErrorBoundary } from 'react-error-boundary';
import * as Sentry from '@sentry/nextjs';

function FallbackUI({ error, resetErrorBoundary }) {
  return (
    <div className="p-6">
      <h2>Something went wrong</h2>
      <pre>{error.message}</pre>
      <button onClick={resetErrorBoundary}>Try again</button>
    </div>
  );
}

export function AppErrorBoundary({ children }) {
  return (
    <ErrorBoundary
      FallbackComponent={FallbackUI}
      onError={(err, info) => {
        Sentry.captureException(err, { extra: info });
      }}
    >
      {children}
    </ErrorBoundary>
  );
}

// ========== 6. VS Code debug config ==========
// .vscode/launch.json
// {
//   "version": "0.2.0",
//   "configurations": [
//     {
//       "name": "Next.js: debug server-side",
//       "type": "node-terminal",
//       "request": "launch",
//       "command": "npm run dev"
//     },
//     {
//       "name": "Next.js: debug client-side",
//       "type": "chrome",
//       "request": "launch",
//       "url": "http://localhost:3000"
//     },
//     {
//       "name": "Next.js: debug full stack",
//       "type": "node-terminal",
//       "request": "launch",
//       "command": "npm run dev",
//       "serverReadyAction": {
//         "pattern": "started server on .+, url: (https?://.+)",
//         "uriFormat": "%s",
//         "action": "debugWithChrome"
//       }
//     }
//   ]
// }

// ========== 7. Browser debugging shortcuts ==========
// - console.log() → browser console (client) OR terminal (server)
// - debugger;   → pauses execution when DevTools open
// - console.table(data), console.trace(), console.time('label') / console.timeEnd('label')
// - $0 in DevTools Console → currently selected DOM element
// - DEBUG=next:* npm run dev → Next.js internal logs
`,
  },
  {
    question: "How do you prevent Cumulative Layout Shift (CLS) in Next.js, especially with images and fonts?",
    difficulty: 'Medium',
    answer: `**CLS** is a Core Web Vital that measures unexpected layout shifts — text jumping when fonts load, images shoving content down when they finally appear, ads pushing content.

**Images** — reserve the space before they load:
1. **\`next/image\` with explicit \`width\` and \`height\`** — Next.js creates a placeholder box with the correct aspect ratio. No shift.
2. **Or imported image**: \`import pic from './pic.png'\` + \`<Image src={pic} />\` → width/height inferred from the import.
3. **Or \`fill\` with a parent that has fixed dimensions + \`position: relative\`**.
4. **\`sizes\` prop** so the browser picks the right size at first paint.
5. **\`priority\`** for above-the-fold images so they're preloaded.

**Fonts** — avoid FOUT (flash of unstyled text) and FOIT (flash of invisible text):
1. **\`next/font/google\`** — Next.js self-hosts Google Fonts, inlines CSS, and applies \`font-display: swap\` with **automatic size-adjust fallback** so the fallback font matches the custom font's metrics closely → minimal shift when the real font loads.
2. **\`next/font/local\`** for custom fonts in \`public/\`.
3. Always specify \`display: 'swap'\` (default in \`next/font\`).

**Other causes of CLS**:
- **Dynamic content above fixed content** — a banner or alert that appears asynchronously. Reserve space with \`min-height\`.
- **Ads** — reserve a fixed slot even if ad fails.
- **Lazy-loaded sections** — use skeletons that match the final size.
- **Embedded media** (YouTube, Twitter embeds) — wrap in a container with aspect-ratio.

**Measure CLS**:
- Lighthouse / PageSpeed Insights.
- Chrome DevTools → Performance panel.
- Real User Monitoring (Vercel Speed Insights, SpeedCurve, Sentry).

**Target**: CLS ≤ 0.1 (good). 0.1–0.25 needs improvement. > 0.25 poor.`,
    hinglish: `### CLS kya hai?

**Cumulative Layout Shift** — Core Web Vital. Matlab page load ke dauran content kitni baar jump karta hai. User click karne jaa raha hota hai aur button shift ho jaata hai — khatarnak UX.

**Target**: CLS ≤ 0.1 good hota hai.

### Images — space pehle reserve karo

**Problem**: \\\`<img>\\\` ka dimensions pata nahi, load hone pe suddenly 300px appear → neeche ka content push.

**Solution 1 — \\\`next/image\\\` with width/height**:
\\\`\\\`\\\`jsx
import Image from 'next/image';

<Image src="/photo.jpg" width={600} height={400} alt="" />
// ↑ Next.js placeholder box bana deta hai correct aspect ratio me → no shift
\\\`\\\`\\\`

**Solution 2 — Imported image (best)**:
\\\`\\\`\\\`jsx
import photo from '@/public/photo.jpg';
<Image src={photo} alt="" />
// ↑ width/height auto-inferred
\\\`\\\`\\\`

**Solution 3 — \\\`fill\\\` with container**:
\\\`\\\`\\\`jsx
<div style={{ position: 'relative', width: '100%', aspectRatio: '16/9' }}>
  <Image src="/cover.jpg" fill alt="" />
</div>
\\\`\\\`\\\`

**Above-the-fold hero image**:
\\\`\\\`\\\`jsx
<Image src={hero} alt="" priority />
// ↑ preloads, LCP better
\\\`\\\`\\\`

### Fonts — FOUT/FOIT avoid

**Problem**: Custom font load hote hi text size/weight change → entire layout shifts.

**Solution — \\\`next/font/google\\\`**:
\\\`\\\`\\\`jsx
// app/layout.tsx
import { Inter } from 'next/font/google';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',   // show fallback immediately, swap when ready
  variable: '--font-inter',
});

export default function RootLayout({ children }) {
  return (
    <html className={inter.variable}>
      <body style={{ fontFamily: 'var(--font-inter), sans-serif' }}>
        {children}
      </body>
    </html>
  );
}
\\\`\\\`\\\`

**Kya karta hai**:
- Font ko self-host (Google ke servers se nahi)
- CSS inline (no extra request)
- **size-adjust automatic** — fallback font ka metrics custom font se match → almost no shift

**Custom font**:
\\\`\\\`\\\`jsx
import localFont from 'next/font/local';

const myFont = localFont({
  src: [
    { path: './fonts/Custom-Regular.woff2', weight: '400' },
    { path: './fonts/Custom-Bold.woff2', weight: '700' },
  ],
  display: 'swap',
  variable: '--font-custom',
});
\\\`\\\`\\\`

### Doosre causes

**1. Dynamic banner/alert above content**
\\\`\\\`\\\`jsx
<div style={{ minHeight: 60 }}>  {/* space reserve */}
  {alert && <Banner />}
</div>
\\\`\\\`\\\`

**2. Ads** — fixed slot banao even if ad fail
\\\`\\\`\\\`jsx
<div style={{ width: 300, height: 250 }}>
  <AdSlot />
</div>
\\\`\\\`\\\`

**3. Lazy-loaded sections** — skeleton same size ka dikhao
\\\`\\\`\\\`jsx
<Suspense fallback={<Skeleton className="w-full h-96" />}>
  <HeavyComponent />
</Suspense>
\\\`\\\`\\\`

**4. Embeds** (YouTube, Twitter) — aspect-ratio wrapper
\\\`\\\`\\\`jsx
<div style={{ aspectRatio: '16/9', width: '100%' }}>
  <iframe src="..." />
</div>
\\\`\\\`\\\`

### Measure CLS

- **Lighthouse** (DevTools → Lighthouse tab)
- **PageSpeed Insights** (pagespeed.web.dev)
- **Chrome DevTools → Performance → Core Web Vitals**
- **Vercel Speed Insights** — real user data

### Mistakes

- ❌ \\\`<img>\\\` (native) without width/height — CLS guaranteed
- ❌ \\\`font-display: block\\\` — FOIT (invisible text) 3s
- ❌ Custom font via \\\`<link>\\\` instead of \\\`next/font\\\` — no auto size-adjust
- ❌ Lazy section bina placeholder — jump when loads`,
    example: `// ========== 1. next/image — no CLS ==========
import Image from 'next/image';
import heroImg from '@/public/hero.jpg';  // static import

export function Hero() {
  return (
    <section>
      {/* Width/height from import — exact reserve */}
      <Image src={heroImg} alt="Hero" priority placeholder="blur" />
    </section>
  );
}

// Remote image — explicit dimensions
<Image
  src="https://cdn.example.com/photo.jpg"
  alt=""
  width={800}
  height={600}
  sizes="(max-width: 768px) 100vw, 800px"
/>

// Fill mode — needs sized parent
<div style={{ position: 'relative', aspectRatio: '16 / 9', width: '100%' }}>
  <Image src="/banner.jpg" alt="" fill style={{ objectFit: 'cover' }} />
</div>

// ========== 2. next/font setup ==========
// app/layout.tsx
import { Inter, Playfair_Display } from 'next/font/google';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
  adjustFontFallback: true,   // auto-tune fallback metrics (default true)
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-playfair',
});

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={\\\`\\\${inter.variable} \\\${playfair.variable}\\\`}>
      <body className="font-sans">{children}</body>
    </html>
  );
}

// globals.css
/*
:root {
  font-family: var(--font-inter), system-ui, sans-serif;
}
h1, h2, h3 {
  font-family: var(--font-playfair), Georgia, serif;
}
*/

// ========== 3. Local font ==========
// app/fonts.ts
import localFont from 'next/font/local';

export const brandFont = localFont({
  src: [
    { path: '../public/fonts/Brand-Regular.woff2', weight: '400', style: 'normal' },
    { path: '../public/fonts/Brand-Bold.woff2', weight: '700', style: 'normal' },
  ],
  display: 'swap',
  variable: '--font-brand',
  // CRITICAL: match fallback metrics as closely as possible
  fallback: ['system-ui', 'arial'],
  adjustFontFallback: 'Arial',
});

// ========== 4. Reserve space for dynamic content ==========
'use client';
import { useEffect, useState } from 'react';

export function Banner() {
  const [msg, setMsg] = useState<string | null>(null);

  useEffect(() => {
    fetch('/api/announcement').then(r => r.json()).then(d => setMsg(d.message));
  }, []);

  // Reserve space so banner appearing doesn't push content
  return (
    <div style={{ minHeight: 60 }} className="banner-wrapper">
      {msg && <div className="banner">{msg}</div>}
    </div>
  );
}

// ========== 5. Aspect-ratio for video embeds ==========
export function YouTubeEmbed({ videoId }: { videoId: string }) {
  return (
    <div style={{ aspectRatio: '16 / 9', width: '100%' }}>
      <iframe
        src={\\\`https://www.youtube.com/embed/\\\${videoId}\\\`}
        style={{ width: '100%', height: '100%', border: 0 }}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />
    </div>
  );
}

// ========== 6. Skeleton that matches loaded dimensions ==========
import { Suspense } from 'react';

export function ProductsPage() {
  return (
    <>
      <h1>Products</h1>
      <Suspense fallback={<ProductsSkeleton />}>
        <ProductsList />
      </Suspense>
    </>
  );
}

function ProductsSkeleton() {
  // Same grid, same tile dimensions as loaded version
  return (
    <div className="grid grid-cols-4 gap-4">
      {Array.from({ length: 12 }).map((_, i) => (
        <div key={i} className="aspect-square bg-gray-200 animate-pulse rounded" />
      ))}
    </div>
  );
}

// ========== 7. Ad slot with reserved space ==========
export function AdSlot() {
  return (
    <div
      style={{
        width: 300,
        height: 250,
        background: '#f0f0f0',   // placeholder color while ad loads
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {/* <AdNetworkComponent /> */}
      <span>Ad</span>
    </div>
  );
}

// ========== 8. Measure CLS in dev ==========
'use client';
import { useEffect } from 'react';

export function CLSMonitor() {
  useEffect(() => {
    if (process.env.NODE_ENV !== 'development') return;

    let cls = 0;
    const observer = new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        if (!(entry as any).hadRecentInput) {
          cls += (entry as any).value;
          console.log('CLS:', cls.toFixed(4));
        }
      }
    });
    observer.observe({ type: 'layout-shift', buffered: true });
    return () => observer.disconnect();
  }, []);
  return null;
}
`,
  },
  {
    question: "How do you provide global providers (theme, auth, query client) in the App Router?",
    difficulty: 'Medium',
    answer: `In the App Router, providers (React Context providers) must be **Client Components** because they use \`useState\`, \`useContext\`, \`useEffect\`. But \`app/layout.tsx\` should ideally stay a **Server Component**.

**Pattern**: put all providers in a separate \`'use client'\` file, then import into the Server layout.

\`\`\`tsx
// app/providers.tsx
'use client';

import { useState, ReactNode } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { SessionProvider } from 'next-auth/react';
import { ThemeProvider } from 'next-themes';

export function Providers({ children }: { children: ReactNode }) {
  // Create once per client mount — avoid re-creating on every render
  const [queryClient] = useState(() =>
    new QueryClient({
      defaultOptions: { queries: { staleTime: 60_000 } },
    })
  );

  return (
    <SessionProvider>
      <QueryClientProvider client={queryClient}>
        <ThemeProvider attribute="class" defaultTheme="system">
          {children}
        </ThemeProvider>
      </QueryClientProvider>
    </SessionProvider>
  );
}
\`\`\`

\`\`\`tsx
// app/layout.tsx (Server Component)
import { Providers } from './providers';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
\`\`\`

**Key points**:
1. **The layout stays Server** — can still use \`cookies()\`, \`async\` data fetch — because \`children\` can be Server Components rendered on the server and passed through the Client provider.
2. **State via \`useState(() => new QueryClient())\`** — don't create \`new QueryClient()\` inline; it'd reset on every re-render.
3. **Order matters** — if ThemeProvider reads cookies, it needs to be inside SessionProvider etc.
4. **Scoped providers** are better than global — e.g., \`Dashboard\` layout can have its own providers for dashboard-only state.
5. **Server-friendly libraries** (like Next.js Metadata API) don't need providers.

**Gotcha**: when you do \`<SessionProvider>\` for NextAuth, you can also pass \`session\` from the server — fetch \`await auth()\` in the layout, pass as prop, so the first client render has it already.

**Smaller alternative**: Zustand/Jotai don't need a Provider at all; you can \`useStore\` directly from any Client Component. Only context-based libraries need wrapping.`,
    hinglish: `### Idea

App Router me \\\`app/layout.tsx\\\` Server Component hai (default). Providers (Context) \\\`useState\\\`/\\\`useContext\\\` use karte hain → Client Component chahiye.

**Pattern**: Providers alag \\\`'use client'\\\` file me, layout me import.

### Setup

\\\`\\\`\\\`jsx
// app/providers.tsx
'use client';
import { useState, ReactNode } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { SessionProvider } from 'next-auth/react';
import { ThemeProvider } from 'next-themes';

export function Providers({ children }: { children: ReactNode }) {
  // useState se create → re-render pe recreate NAHI
  const [queryClient] = useState(() =>
    new QueryClient({ defaultOptions: { queries: { staleTime: 60_000 } } })
  );

  return (
    <SessionProvider>
      <QueryClientProvider client={queryClient}>
        <ThemeProvider attribute="class" defaultTheme="system">
          {children}
        </ThemeProvider>
      </QueryClientProvider>
    </SessionProvider>
  );
}

// app/layout.tsx (Server Component)
import { Providers } from './providers';

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
\\\`\\\`\\\`

### Important points

**1. Layout Server rehti hai**
Providers Client Component hai, but \\\`children\\\` as Server Content pass hoti hai (children prop pattern). So layout me \\\`cookies()\\\`, async fetch kar sakte ho.

**2. \\\`useState(() => new QueryClient())\\\`**
Agar inline \\\`new QueryClient()\\\` likhoge, har re-render pe naya banega — cache reset. \\\`useState\\\` ke saath once hi banta hai.

**3. Order matters**
Agar \\\`ThemeProvider\\\` session pe depend kare, use \\\`SessionProvider\\\` ke andar rakho.

**4. Scoped providers**
Har jagah global providers daalne ki zaroorat nahi. Dashboard-specific state → dashboard layout me providers:
\\\`\\\`\\\`jsx
// app/dashboard/providers.tsx
'use client';
export function DashboardProviders({ children }) {
  return (
    <DashboardStateProvider>
      <RealtimeProvider>
        {children}
      </RealtimeProvider>
    </DashboardStateProvider>
  );
}
\\\`\\\`\\\`

**5. Zustand/Jotai me provider nahi chahiye**
\\\`\\\`\\\`jsx
// Direct use karo kisi bhi Client Component me
const count = useCartStore(s => s.items.length);
\\\`\\\`\\\`

### Session pass karna from server

\\\`\\\`\\\`jsx
// app/layout.tsx
import { auth } from '@/auth';
import { Providers } from './providers';

export default async function RootLayout({ children }) {
  const session = await auth();   // server-side
  return (
    <html><body>
      <Providers session={session}>
        {children}
      </Providers>
    </body></html>
  );
}

// app/providers.tsx
'use client';
export function Providers({ children, session }) {
  return (
    <SessionProvider session={session}>  {/* first render already has session */}
      {children}
    </SessionProvider>
  );
}
\\\`\\\`\\\`

### Mistakes

- ❌ \\\`'use client'\\\` layout me daal dena — pura app Client ban jaata
- ❌ \\\`const qc = new QueryClient()\\\` inline — re-render pe reset
- ❌ Providers bahut deep nest kar dena — complex debugging
- ❌ Ek provider jo rarely use hota hai globally wrap — unnecessary subscribers`,
    example: `// ========== 1. Full providers setup ==========
// app/providers.tsx
'use client';

import { ReactNode, useState } from 'react';
import { QueryClient, QueryClientProvider, HydrationBoundary } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { SessionProvider } from 'next-auth/react';
import { ThemeProvider } from 'next-themes';
import { Toaster } from 'sonner';
import type { Session } from 'next-auth';

interface ProvidersProps {
  children: ReactNode;
  session?: Session | null;
  dehydratedState?: unknown;
}

export function Providers({ children, session, dehydratedState }: ProvidersProps) {
  const [queryClient] = useState(() =>
    new QueryClient({
      defaultOptions: {
        queries: {
          staleTime: 30 * 1000,
          gcTime: 5 * 60 * 1000,
          retry: 2,
          refetchOnWindowFocus: process.env.NODE_ENV === 'production',
        },
      },
    })
  );

  return (
    <SessionProvider session={session}>
      <QueryClientProvider client={queryClient}>
        <HydrationBoundary state={dehydratedState}>
          <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
          >
            {children}
            <Toaster richColors position="top-right" />
          </ThemeProvider>
        </HydrationBoundary>
        <ReactQueryDevtools initialIsOpen={false} />
      </QueryClientProvider>
    </SessionProvider>
  );
}

// ========== 2. Root layout (Server Component) ==========
// app/layout.tsx
import { Providers } from './providers';
import { auth } from '@/auth';
import { Inter } from 'next/font/google';
import { cookies } from 'next/headers';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const session = await auth();
  const theme = cookies().get('theme')?.value ?? 'system';

  return (
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <body>
        <Providers session={session}>
          {children}
        </Providers>
      </body>
    </html>
  );
}

// ========== 3. Scoped providers for a section ==========
// app/dashboard/providers.tsx
'use client';
import { ReactNode, useState } from 'react';
import { DashboardContext } from './context';

export function DashboardProviders({ children }: { children: ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [currentOrg, setCurrentOrg] = useState<string | null>(null);

  return (
    <DashboardContext.Provider value={{ sidebarOpen, setSidebarOpen, currentOrg, setCurrentOrg }}>
      {children}
    </DashboardContext.Provider>
  );
}

// app/dashboard/layout.tsx
import { DashboardProviders } from './providers';

export default function DashboardLayout({ children }) {
  return (
    <DashboardProviders>
      <div className="flex">
        <Sidebar />
        <main className="flex-1">{children}</main>
      </div>
    </DashboardProviders>
  );
}

// ========== 4. SSR prefetch + hydrate pattern (React Query) ==========
// app/products/page.tsx (Server)
import { QueryClient, dehydrate } from '@tanstack/react-query';
import { ProductsListClient } from './ProductsListClient';

export default async function ProductsPage() {
  const qc = new QueryClient();
  await qc.prefetchQuery({
    queryKey: ['products'],
    queryFn: () => fetch('https://api.example.com/products').then(r => r.json()),
  });

  return (
    <ProductsListClient dehydratedState={dehydrate(qc)} />
  );
}

// ProductsListClient.tsx
'use client';
import { HydrationBoundary, useQuery } from '@tanstack/react-query';

export function ProductsListClient({ dehydratedState }: { dehydratedState: unknown }) {
  return (
    <HydrationBoundary state={dehydratedState}>
      <InnerList />
    </HydrationBoundary>
  );
}

function InnerList() {
  const { data } = useQuery({
    queryKey: ['products'],
    queryFn: () => fetch('/api/products').then(r => r.json()),
  });
  return <ul>{data?.map(p => <li key={p.id}>{p.name}</li>)}</ul>;
}

// ========== 5. Context (DIY, when no library needed) ==========
// contexts/CartContext.tsx
'use client';
import { createContext, useContext, useState, ReactNode } from 'react';

type Item = { id: string; qty: number };
type CartCtx = { items: Item[]; add: (id: string) => void; remove: (id: string) => void };

const CartContext = createContext<CartCtx | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<Item[]>([]);
  const add = (id: string) => setItems(prev => [...prev, { id, qty: 1 }]);
  const remove = (id: string) => setItems(prev => prev.filter(i => i.id !== id));
  return <CartContext.Provider value={{ items, add, remove }}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart outside CartProvider');
  return ctx;
}

// ========== Common gotcha: QueryClient recreated each render ==========
// ❌ WRONG
export function BadProviders({ children }) {
  const qc = new QueryClient();   // new instance EVERY render — cache lost
  return <QueryClientProvider client={qc}>{children}</QueryClientProvider>;
}

// ✓ RIGHT
export function GoodProviders({ children }) {
  const [qc] = useState(() => new QueryClient());   // one instance
  return <QueryClientProvider client={qc}>{children}</QueryClientProvider>;
}
`,
  },
  {
    question: "What's your strategy for testing a Next.js app — component tests vs end-to-end?",
    difficulty: 'Medium',
    answer: `A typical pyramid for a Next.js app:

**1. Unit tests (bottom, most)** — Jest/Vitest + React Testing Library
- Pure utility functions, hooks, isolated components.
- Fast (< 1s), run in Node (jsdom for DOM).
- Example: validate a helper, test a \`useDebounce\` hook, test a Button component's props.

**2. Integration tests (middle)** — RTL with mocked APIs
- A form component with its submit flow (mock \`fetch\`).
- Server Component logic (can be tricky — Vitest supports via \`vitest-environment-happy-dom\`; also \`@testing-library/react\` from v15 supports some RSC).
- Route handlers tested as plain functions.

**3. End-to-end (top, few)** — Playwright or Cypress
- Launches a real browser, hits your dev server (or prod build).
- Tests critical user journeys: signup → onboarding → first action, checkout, dashboard load.
- Catches integration bugs between Next.js, DB, auth, external services.
- Slow (seconds per test); run on CI, not every save.

**For Next.js specifically**:

**Route handlers** — just call the exported function:
\`\`\`ts
import { GET } from '@/app/api/users/route';
const res = await GET(new Request('http://test/api/users'));
expect(await res.json()).toEqual({ data: [] });
\`\`\`

**Server Components** — testing library has basic support, or snapshot the HTML. For complex logic, extract into pure functions and test those.

**Pages** — E2E is usually more valuable than snapshot tests.

**Playwright setup**:
\`\`\`bash
npm init playwright@latest
\`\`\`

\`\`\`ts
// e2e/login.spec.ts
import { test, expect } from '@playwright/test';

test('login flow', async ({ page }) => {
  await page.goto('/login');
  await page.fill('input[name=email]', 'test@example.com');
  await page.fill('input[name=password]', 'password');
  await page.click('button[type=submit]');
  await expect(page).toHaveURL('/dashboard');
});
\`\`\`

**CI pipeline**:
- Lint + typecheck (fast)
- Unit tests (fast)
- Build
- E2E against the built app

**What NOT to test**:
- Next.js framework itself.
- CSS styles via snapshots (brittle).
- Implementation details (prefer behavior).`,
    hinglish: `### Testing pyramid

\\\`\\\`\\\`
         /\\
        /E2E\\        Few, slow (minutes), real browser
       /------\\
      /Integr. \\     Some, moderate (RTL, mocked APIs)
     /----------\\
    /    Unit    \\   Many, fast (ms, pure functions)
   /--------------\\
\\\`\\\`\\\`

### Level 1 — Unit (Jest/Vitest + RTL)

Pure functions, hooks, isolated components. Fast.

\\\`\\\`\\\`jsx
// lib/formatCurrency.test.ts
import { formatCurrency } from './formatCurrency';

test('formats INR', () => {
  expect(formatCurrency(1234.5, 'INR')).toBe('₹1,234.50');
});

// components/Button.test.tsx
import { render, screen } from '@testing-library/react';
import { Button } from './Button';

test('renders label', () => {
  render(<Button>Click</Button>);
  expect(screen.getByRole('button', { name: 'Click' })).toBeInTheDocument();
});
\\\`\\\`\\\`

### Level 2 — Integration (RTL + mocks)

Form with API call, hooks with state flow.

\\\`\\\`\\\`jsx
import { render, screen, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { LoginForm } from './LoginForm';

test('submit calls API with form values', async () => {
  const fetchMock = vi.spyOn(global, 'fetch').mockResolvedValue(
    new Response(JSON.stringify({ ok: true }))
  );

  render(<LoginForm />);
  await userEvent.type(screen.getByLabelText(/email/i), 'a@x.com');
  await userEvent.type(screen.getByLabelText(/password/i), 'pass1234');
  await userEvent.click(screen.getByRole('button', { name: /login/i }));

  expect(fetchMock).toHaveBeenCalledWith('/api/login',
    expect.objectContaining({ method: 'POST' })
  );
});
\\\`\\\`\\\`

**Route handlers directly test karo**:
\\\`\\\`\\\`ts
import { GET } from '@/app/api/users/route';

test('GET returns users', async () => {
  const res = await GET(new Request('http://localhost/api/users'));
  expect(res.status).toBe(200);
  const data = await res.json();
  expect(data).toHaveProperty('data');
});
\\\`\\\`\\\`

### Level 3 — E2E (Playwright)

Real user journeys. Slow but catches integration bugs.

\\\`\\\`\\\`bash
npm init playwright@latest
\\\`\\\`\\\`

\\\`\\\`\\\`ts
// e2e/checkout.spec.ts
import { test, expect } from '@playwright/test';

test('complete checkout', async ({ page }) => {
  await page.goto('/login');
  await page.getByLabel('Email').fill('demo@example.com');
  await page.getByLabel('Password').fill('demo123');
  await page.getByRole('button', { name: 'Login' }).click();

  await expect(page).toHaveURL('/dashboard');

  await page.goto('/products');
  await page.getByText('Add to cart').first().click();
  await page.goto('/cart');
  await page.getByRole('button', { name: 'Checkout' }).click();

  await expect(page.getByText('Order placed')).toBeVisible();
});
\\\`\\\`\\\`

### Next.js specific — Server Components

Tough to unit test directly. Pattern:
1. Business logic ko pure functions me nikalo — unit test
2. Component ka snapshot ya E2E test karo

\\\`\\\`\\\`ts
// app/products/getProducts.ts (pure fn)
export async function getProducts(filter?: string) {
  const all = await db.product.findMany();
  return filter ? all.filter(p => p.name.includes(filter)) : all;
}

// getProducts.test.ts — easy to test
// app/products/page.tsx uses getProducts — E2E test for UI
\\\`\\\`\\\`

### CI pipeline

\\\`\\\`\\\`yaml
# .github/workflows/ci.yml
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
      - run: npm ci
      - run: npm run lint
      - run: npm run typecheck
      - run: npm test                  # unit + integration
      - run: npm run build
      - run: npx playwright install
      - run: npm run e2e               # Playwright
\\\`\\\`\\\`

### What NOT to test

- ❌ Next.js framework itself
- ❌ CSS style snapshots (brittle)
- ❌ Implementation details (test behavior)
- ❌ Every possible edge case in E2E (expensive)

### Mistakes

- ❌ Sirf E2E tests — slow, flaky
- ❌ Sirf unit tests — integration bugs miss
- ❌ Server Component ko RTL se directly render karna without setup — errors
- ❌ Real DB me E2E chalana — slow, state pollution`,
    example: `// ========== Vitest config ==========
// vitest.config.ts
import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    setupFiles: ['./test/setup.ts'],
    globals: true,
  },
  resolve: {
    alias: { '@': '/src' },
  },
});

// test/setup.ts
import '@testing-library/jest-dom';
import { cleanup } from '@testing-library/react';
import { afterEach, vi } from 'vitest';

afterEach(() => cleanup());

// Mock next/navigation for components that use it
vi.mock('next/navigation', () => ({
  useRouter: () => ({ push: vi.fn(), refresh: vi.fn() }),
  usePathname: () => '/',
  useSearchParams: () => new URLSearchParams(),
}));

// ========== Component test ==========
// components/SearchBar.test.tsx
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { SearchBar } from './SearchBar';

describe('SearchBar', () => {
  it('calls onSearch after debounce', async () => {
    const user = userEvent.setup();
    const onSearch = vi.fn();
    render(<SearchBar onSearch={onSearch} />);

    await user.type(screen.getByRole('textbox'), 'react');
    // Wait for debounce
    await new Promise(r => setTimeout(r, 400));
    expect(onSearch).toHaveBeenCalledWith('react');
  });

  it('clears input on reset', async () => {
    const user = userEvent.setup();
    render(<SearchBar onSearch={() => {}} />);

    const input = screen.getByRole('textbox') as HTMLInputElement;
    await user.type(input, 'hello');
    await user.click(screen.getByRole('button', { name: /clear/i }));

    expect(input.value).toBe('');
  });
});

// ========== Route handler test ==========
// app/api/users/route.test.ts
import { GET, POST } from './route';
import { describe, it, expect, vi } from 'vitest';
import { db } from '@/lib/db';

vi.mock('@/lib/db', () => ({
  db: { user: { findMany: vi.fn(), create: vi.fn() } },
}));

describe('/api/users', () => {
  it('GET returns 200 with users', async () => {
    (db.user.findMany as any).mockResolvedValue([{ id: '1', name: 'A' }]);

    const res = await GET();
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ data: [{ id: '1', name: 'A' }] });
  });

  it('POST 400 on invalid body', async () => {
    const req = new Request('http://test', {
      method: 'POST',
      body: JSON.stringify({ name: '' }),  // invalid
    });
    const res = await POST(req);
    expect(res.status).toBe(400);
  });
});

// ========== Hook test ==========
// hooks/useCounter.test.ts
import { renderHook, act } from '@testing-library/react';
import { useCounter } from './useCounter';

test('increments and decrements', () => {
  const { result } = renderHook(() => useCounter(5));

  expect(result.current.count).toBe(5);

  act(() => result.current.inc());
  expect(result.current.count).toBe(6);

  act(() => result.current.dec());
  expect(result.current.count).toBe(5);
});

// ========== Playwright E2E ==========
// playwright.config.ts
import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './e2e',
  use: {
    baseURL: 'http://localhost:3000',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
  },
  webServer: {
    command: 'npm run build && npm start',
    url: 'http://localhost:3000',
    reuseExistingServer: !process.env.CI,
  },
  projects: [
    { name: 'chromium', use: { browserName: 'chromium' } },
    { name: 'webkit', use: { browserName: 'webkit' } },
  ],
});

// e2e/auth.spec.ts
import { test, expect } from '@playwright/test';

test.describe('Authentication', () => {
  test('redirects to login when not authenticated', async ({ page }) => {
    await page.goto('/dashboard');
    await expect(page).toHaveURL(/\\/login/);
  });

  test('completes login flow', async ({ page }) => {
    await page.goto('/login');
    await page.getByLabel('Email').fill('demo@example.com');
    await page.getByLabel('Password').fill('demo1234');
    await page.getByRole('button', { name: 'Sign in' }).click();

    await expect(page).toHaveURL('/dashboard');
    await expect(page.getByText(/welcome/i)).toBeVisible();
  });

  test('shows validation errors', async ({ page }) => {
    await page.goto('/login');
    await page.getByRole('button', { name: 'Sign in' }).click();
    await expect(page.getByText('Email is required')).toBeVisible();
    await expect(page.getByText('Password is required')).toBeVisible();
  });
});

// e2e/checkout.spec.ts
test('product purchase', async ({ page }) => {
  // Login (reuse auth state)
  await page.goto('/login');
  await page.getByLabel('Email').fill('demo@example.com');
  await page.getByLabel('Password').fill('demo1234');
  await page.getByRole('button', { name: 'Sign in' }).click();

  // Browse → add to cart → checkout
  await page.goto('/products');
  await page.getByRole('article').first().getByRole('button', { name: /add to cart/i }).click();

  await page.goto('/cart');
  await expect(page.getByText(/1 item/i)).toBeVisible();

  await page.getByRole('button', { name: 'Proceed to checkout' }).click();
  await page.getByLabel('Address').fill('123 Test St');
  await page.getByLabel('City').fill('Delhi');
  await page.getByRole('button', { name: 'Place order' }).click();

  await expect(page.getByText(/order confirmed/i)).toBeVisible();
});

// package.json
// {
//   "scripts": {
//     "test": "vitest run",
//     "test:watch": "vitest",
//     "e2e": "playwright test",
//     "e2e:ui": "playwright test --ui"
//   }
// }
`,
  },
  {
    question: "What are common causes of 404s after deploying a Next.js app, and how do you debug them?",
    difficulty: 'Medium',
    answer: `A page that worked in \`npm run dev\` returning **404 after deploy** usually comes down to:

**1. File not included in the build**
- File added after \`npm run build\` ran — rebuild.
- Static export (\`output: 'export'\`) didn't generate the page (dynamic routes without \`generateStaticParams\`).
- File named with wrong case on case-insensitive dev (Mac/Windows) vs case-sensitive prod (Linux): \`About.tsx\` vs \`about.tsx\`.

**2. Dynamic routes missing params for SSG**
- \`app/blog/[slug]/page.tsx\` with \`generateStaticParams\` that returned no entry for that slug.
- Fix: include the slug, or enable \`dynamicParams: true\` to fall back to SSR, or use \`dynamic = 'force-dynamic'\`.

**3. Trailing slash mismatch**
- Server redirects \`/about\` → \`/about/\` (or vice versa). Hard-coded links to one form 404 on the other.
- Fix: set \`trailingSlash\` consistently in \`next.config.js\`.

**4. basePath or assetPrefix mismatch**
- Deployed under \`/docs\` but \`basePath\` not set → \`/\` works, but static assets 404.
- Or \`basePath\` set but links use \`/foo\` not \`/docs/foo\` (then Next.js auto-prefixes, so usually fine — but hardcoded \`<a href>\` won't).

**5. Middleware rewrite/redirect**
- A middleware returning \`NextResponse.rewrite\` to a path that doesn't exist.
- A matcher that matched too broadly.

**6. Reverse proxy misconfiguration**
- nginx not forwarding the subpath correctly.
- CDN not configured for all paths.

**7. Case-sensitivity**
- Linux filesystem is case-sensitive; Mac/Windows aren't. File named \`Header.tsx\` but imported as \`./header\` breaks on deploy.

**8. Internationalized routing**
- Visiting \`/about\` without locale when \`localeDetection: true\` → redirect loop or 404 if default locale not set.

**9. Env vars missing in prod**
- API fails, fallback renders 404.

**Debug steps**:
1. Reproduce locally with \`npm run build && npm start\` — this is the real build.
2. Check build output for route list (\`npm run build\` prints routes).
3. Check deploy logs for errors / warnings.
4. Check platform's "Functions" or routing panel (Vercel, Netlify).
5. Verify file case-sensitivity: \`ls -la app/\`.
6. Check middleware with \`console.log(req.nextUrl.pathname)\`.
7. Check CDN caches — purge and retry.`,
    hinglish: `### Common causes

**1. File build me include nahi hui**
- File add ki but \\\`npm run build\\\` dobara nahi chalaya
- Static export me \\\`generateStaticParams\\\` miss — dynamic routes generate nahi hue
- **Case-sensitivity**: \\\`About.tsx\\\` vs \\\`about.tsx\\\` — Mac/Windows pe same, Linux pe alag → prod me 404

**2. Dynamic route params SSG me missing**
\\\`\\\`\\\`jsx
// app/blog/[slug]/page.tsx
export function generateStaticParams() {
  return [{ slug: 'hello' }];   // 'world' nahi
}
// /blog/hello ✓
// /blog/world → 404 (unless dynamicParams: true)
\\\`\\\`\\\`
Fix: entry add karo ya \\\`export const dynamicParams = true;\\\` (default) ya \\\`export const dynamic = 'force-dynamic'\\\`

**3. Trailing slash mismatch**
- Platform \\\`/about\\\` ko \\\`/about/\\\` pe redirect karta
- Config: \\\`trailingSlash: true\\\` ya \\\`false\\\` consistent rakho

**4. \\\`basePath\\\` mismatch**
- Deploy \\\`/docs\\\` pe, par config me \\\`basePath\\\` nahi set
- Ya hardcoded \\\`<a href="/foo">\\\` (basePath nahi lagta manual)

**5. Middleware rewrite/redirect buggy**
- \\\`NextResponse.rewrite(new URL('/typo', req.url))\\\` — typo route exist nahi
- Matcher too broad — API routes bhi middleware se pass kar rahi

**6. Reverse proxy misconfig**
- nginx/CDN subpath forward nahi kar raha
- Vercel/Netlify functions config galat

**7. i18n routing issues**
- Default locale set nahi, user base URL hit kiya — 404 ya redirect loop

**8. Env vars prod me missing**
- API call fail → fallback 404

### Debug steps

**Step 1 — Local me prod simulate**
\\\`\\\`\\\`bash
npm run build
npm start
# localhost:3000 me check karo
\\\`\\\`\\\`

Agar yahan bhi 404 → config/code issue. Agar yahan sahi → deploy platform issue.

**Step 2 — Build output dekho**
\\\`\\\`\\\`bash
npm run build
# Routes list print hoti hai:
# ○ /about                     Static
# ● /blog/[slug]               Dynamic
#   ├ /blog/hello
# λ /api/users                 Serverless Function
\\\`\\\`\\\`

Agar route list me nahi → file include nahi hui.

**Step 3 — Case check**
\\\`\\\`\\\`bash
ls -la app/      # Linux-style listing
\\\`\\\`\\\`

**Step 4 — Deploy logs**
- Vercel: dashboard → Deployments → latest → Build Logs
- Netlify: similar
- Errors/warnings me clue milega

**Step 5 — Middleware debug**
\\\`\\\`\\\`ts
export function middleware(req: NextRequest) {
  console.log('MW:', req.nextUrl.pathname);   // logs me check
  // ...
}
\\\`\\\`\\\`

**Step 6 — Platform routing panel**
- Vercel: Functions tab → check har route listed hai
- Deployment URL + specific path try karo

**Step 7 — CDN cache**
Purge karo, retry karo. Kabhi kabhi old 404 response cache me chipka hota hai.

### Cheat sheet

| Symptom | Likely cause |
|---|---|
| Works in dev, 404 in prod | Case mismatch, build cache, missing params |
| All pages 404 | basePath, reverse proxy |
| Some dynamic routes 404 | generateStaticParams incomplete |
| API routes 404 | Runtime mismatch, deploy platform config |
| Pages render but assets 404 | assetPrefix, CDN issue |

### Mistakes

- ❌ "Dev me chal raha, prod me nahi" dekh ke tension — \\\`npm start\\\` pehle check karo
- ❌ Case mismatch Linux me — hamesha file naam consistent rakho
- ❌ \\\`dynamicParams: false\\\` set karke sochna sab routes work karenge
- ❌ Middleware matcher broad, API routes bhi pass kar rahi — exclude \\\`/api\\\``,
    example: `// ========== Debug checklist in action ==========

// 1. Check build output
// $ npm run build
//
// Route (app)                                Size     First Load JS
// ┌ ○ /                                      142 B          87 kB
// ├ ● /blog/[slug]                           5 kB           92 kB
// │   ├ /blog/hello
// │   └ /blog/world
// ├ ƒ /api/users                             0 B            0 B
// └ λ /dashboard                             3 kB           90 kB
//
// Symbols:
//   ○  Static  (prerendered as static content)
//   ●  SSG     (prerendered as static HTML, generated for each path)
//   ƒ  Dynamic (server-rendered on demand)
//   λ  Serverless function

// If your route isn't in this list → not built. Check:
// - File location (must be inside app/)
// - File name (page.tsx exactly, not Page.tsx)
// - 'use client' doesn't disqualify (RSC + Client both show)

// ========== 2. Case sensitivity trap ==========
// ❌ WRONG — file is app/about/page.tsx but import uses ./About
import Hero from './Hero';           // file is Hero.tsx — works locally
// Deploy to Linux → import fails if file is hero.tsx

// Enforce consistent naming: rename to match.
// git mv hero.tsx Hero.tsx
// Linux cares; many developers miss this since Mac/Windows don't.

// ========== 3. generateStaticParams coverage ==========
// app/blog/[slug]/page.tsx
export async function generateStaticParams() {
  const posts = await db.post.findMany({ select: { slug: true } });
  return posts.map(p => ({ slug: p.slug }));
}

// Default: if slug not pre-generated, fall back to SSR (dynamicParams: true)
// Set dynamicParams: false to 404 any unknown slug
export const dynamicParams = true;   // default — forgive missing slugs

// Common mistake:
// generateStaticParams returns [] → all /blog/* paths 404

// ========== 4. Trailing slash ==========
// next.config.js
module.exports = {
  trailingSlash: true,   // /about becomes /about/
  // or omit for no trailing slash (default)
};

// If platform (nginx, CDN) forces one style, match your config to it.
// Mismatch → 301 redirect loops or 404s.

// ========== 5. basePath pitfall ==========
// next.config.js
module.exports = {
  basePath: '/docs',   // app lives at example.com/docs
};

// Automatic:
// - <Link href="/about"> → /docs/about ✓
// - router.push('/x') → /docs/x ✓
// - public/logo.png → /docs/logo.png ✓

// Manual fixes needed:
// - fetch('/api/x') → fetch(\\\`\\\${process.env.NEXT_PUBLIC_BASE_PATH}/api/x\\\`)
// - <img src="/logo.png"> → use next/image or prefix manually

// ========== 6. Middleware debugging ==========
// middleware.ts
import { NextRequest, NextResponse } from 'next/server';

export function middleware(req: NextRequest) {
  console.log('[MW]', req.method, req.nextUrl.pathname);

  // Example bug:
  if (req.nextUrl.pathname.startsWith('/admin')) {
    // ❌ typo — '/log-in' doesn't exist, user sees 404
    return NextResponse.rewrite(new URL('/log-in', req.url));
    // ✓ correct
    // return NextResponse.rewrite(new URL('/login', req.url));
  }

  return NextResponse.next();
}

// Restrict matcher so API routes aren't affected
export const config = {
  matcher: [
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
};

// ========== 7. Local prod simulation ==========
// package.json
// {
//   "scripts": {
//     "build": "next build",
//     "start": "next start",
//     "prod": "next build && next start"
//   }
// }

// Reproduce production locally before deploying:
// $ npm run prod
// Visit each page you suspect — reveals most 404s

// ========== 8. 404 via static export with missing dynamic routes ==========
// next.config.js
module.exports = {
  output: 'export',   // no server — only static HTML
};

// Every dynamic route MUST have generateStaticParams covering all possible paths
// Any URL not pre-rendered → 404 (no fallback possible)

// If your routes depend on user data (profiles, posts), static export may not fit.
// Switch to standard deploy or ISR.

// ========== 9. i18n defaults ==========
// pages/_app.tsx or middleware for App Router

// If visiting / and no localeDetection, redirect to default locale
// In App Router, handle in middleware:
export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const hasLocale = ['en', 'fr', 'hi'].some(l => pathname.startsWith(\\\`/\\\${l}\\\`));
  if (!hasLocale) {
    return NextResponse.redirect(new URL('/en' + pathname, req.url));
  }
  return NextResponse.next();
}

// ========== Deployment-platform specific ==========

// Vercel: check Functions tab for every route; non-serverless routes should be "Static"
// Netlify: _redirects file or netlify.toml for custom rewrites
// Docker: ensure your server starts, port maps, process doesn't crash
// Nginx reverse proxy: proxy_pass trailing slashes matter
`,
  },
  {
    question: `Why might a Next.js feature "work in dev but break after build" — and how do you diagnose it?`,
    difficulty: 'Hard',
    answer: `This is one of the most common frustrations. The dev server uses on-demand compilation and has forgiving defaults; the production build is strict, static-optimized, and runs minified JS.

**Top causes**:

**1. Ignored TypeScript / ESLint errors in dev**
- Dev tolerates warnings; \`next build\` fails on errors (unless you set \`typescript.ignoreBuildErrors\` — don't).
- Fix: run \`npm run build\` before committing.

**2. Server vs Client module leaks**
- Dev lets a server-only module slip into the client; bundler might handle it. Prod throws.
- Fix: \`import 'server-only'\`.

**3. Static optimization surprise**
- Dev always SSRs; prod tries to statically prerender. If the page uses \`cookies()\`, \`headers()\`, \`useSearchParams\`, or \`fetch\` with no-cache, it becomes dynamic — good. But if it uses \`Date.now()\` at render, you get a build-time snapshot in prod → stale.
- Fix: add \`export const dynamic = 'force-dynamic'\` or move time logic to Client.

**4. Env variable differences**
- Dev reads \`.env.local\`; prod uses platform's env vars. Missing \`NEXT_PUBLIC_*\` → undefined in client bundle.
- Fix: set env in deploy platform.

**5. Case-sensitive imports**
- Mac/Windows are case-insensitive; Linux CI/prod is case-sensitive. \`./header\` vs \`./Header\`.

**6. \`dynamic(() => import(...))\` with \`ssr: false\` but referenced at build**
- Dev may lazy-import without issue; prod may try to pre-render.

**7. Package only works in Node not browser (or vice versa)**
- Dev is more forgiving; prod bundler errors.

**8. Hydration mismatches**
- Dev warns clearly; prod silently fails or re-renders with wrong markup.
- Fix: see hydration mismatch Q.

**9. Build cache stale**
- Old build artifacts in \`.next/\` or CDN. Rebuild clean.

**10. Different Node versions**
- Dev uses local Node; prod uses platform Node. Features differ (Buffer, globals).

**Diagnose checklist**:
1. Reproduce with \`npm run build && npm start\` locally. This is the #1 trick.
2. Check \`npm run build\` output for warnings.
3. Compare dev vs prod Chrome Network tab.
4. Enable production source maps (temporarily) to see real errors: \`productionBrowserSourceMaps: true\`.
5. Check client bundle: \`npx @next/bundle-analyzer\` to see if server code leaked.
6. Platform logs — Vercel/Netlify logs show server errors.

**Golden rule**: always run \`npm run build\` locally before pushing.`,
    hinglish: `### Problem

Dev me sab sahi, deploy ke baad crash/missing feature. Bada frustrating but patterns pata hain.

### Dev vs Build — key differences

| Thing | Dev | Build/Prod |
|---|---|---|
| TypeScript errors | Warning, runs | **Fails** build |
| Compilation | On-demand (lazy) | Upfront, strict |
| Code | Un-minified | Minified + tree-shaken |
| Static optimization | Off (always SSR) | On (static where possible) |
| Fast refresh | Yes | No |
| Source maps | Full | Hidden by default |
| Env | \\\`.env.local\\\` | Platform's env vars |

### Top causes

**1. TS/ESLint errors ignored in dev**
Dev run karta rahta hai with warnings. Build me fail. Run \\\`npm run build\\\` pehle commit.

**2. Server module Client me leak**
\\\`\\\`\\\`jsx
// 'use client' file me yeh import — dev tolerates sometimes
import { db } from '@/lib/db';  // ❌

// Fix: db.ts me
import 'server-only';   // ← build fail agar Client import kare
\\\`\\\`\\\`

**3. Static optimization surprise**
Dev har page SSR karta hai. Prod static optimize karta hai.

\\\`\\\`\\\`jsx
export default function Page() {
  return <div>Now: {Date.now()}</div>;   // Dev: fresh, Prod: build time snapshot!
}
\\\`\\\`\\\`

Fix:
- \\\`export const dynamic = 'force-dynamic';\\\`
- Ya client component me Date.now() rakho

**4. Env vars**
\\\`\\\`\\\`bash
# Dev — .env.local
NEXT_PUBLIC_API_URL=http://localhost:3001

# Prod — Vercel dashboard me set karo
# Bina set kiye undefined → crash
\\\`\\\`\\\`

**5. Case sensitivity (already covered)**
Mac/Win OK, Linux fails. \\\`./Header\\\` vs \\\`./header\\\`.

**6. \\\`ssr: false\\\` dynamic import build time issue**
\\\`\\\`\\\`jsx
const Chart = dynamic(() => import('./Chart'), { ssr: false });
// Dev me lazy load, prod me pre-render try
// Chart file me window reference → build time crash
\\\`\\\`\\\`

**7. Hydration mismatch**
Dev me loud warning, prod me silently broken (text rebuild, flicker).

**8. Build cache stale**
\\\`\\\`\\\`bash
rm -rf .next
npm run build
\\\`\\\`\\\`

**9. Node version mismatch**
Local Node 20, prod Node 18 — features (Promise.withResolvers, structuredClone) alag.

### Diagnose steps

**Step 1 — Local me prod simulate (HAMESHA)**
\\\`\\\`\\\`bash
npm run build && npm start
# http://localhost:3000 — real prod experience
\\\`\\\`\\\`

Yeh 90% issues catch karega.

**Step 2 — Build output warnings dekho**
\\\`\\\`\\\`bash
npm run build
# Any warning about:
# - "hydration mismatch"
# - "ssr: false with reference during build"
# - "Module not found"
# → investigate
\\\`\\\`\\\`

**Step 3 — Enable prod source maps (temp)**
\\\`\\\`\\\`js
// next.config.js
module.exports = {
  productionBrowserSourceMaps: true,
};
\\\`\\\`\\\`
Prod me actual error trace dikhega (bundle size badhega — temporary).

**Step 4 — Bundle analyzer**
\\\`\\\`\\\`bash
npm install -D @next/bundle-analyzer
ANALYZE=true npm run build
\\\`\\\`\\\`
Treemap dekhein — server code leak ho raha? Heavy library accidentally bundled?

**Step 5 — Compare dev vs prod Network tab**
- Dev me jo request ja rahi vs prod me — kaunsa 404 ho raha?
- Static assets path check karo (basePath/assetPrefix issues)

**Step 6 — Deploy platform logs**
Vercel/Netlify logs me server errors ki pehli line.

**Step 7 — Minimal reproducer**
Issue isolate karo chhote component me — frameworks bug ya tumhari code?

### Prevent — pre-commit rule

\\\`\\\`\\\`json
// package.json
{
  "scripts": {
    "pre-commit": "npm run lint && npm run typecheck && npm run build"
  }
}
\\\`\\\`\\\`

Husky pre-commit hook laga do. Dev-only merge rok do.

### Mistakes

- ❌ \\\`npm run dev\\\` me sab dikha ke "deploy karte hain" — bug waiting
- ❌ Build errors \\\`typescript.ignoreBuildErrors: true\\\` se chhupana
- ❌ \\\`.env.local\\\` commit karna thinking prod me kaam karega
- ❌ Issue ko "framework ka bug" bolna without minimal reproducer
- ❌ CI me prod build na chalana — slip through`,
    example: `// ========== Debug workflow ==========

// STEP 1: Reproduce locally
// $ rm -rf .next
// $ npm run build
// $ npm start
// Open http://localhost:3000 and reproduce the issue

// STEP 2: If build fails, read the WHOLE error output

// Common error patterns:

// (A) Type error that only shows up in build
// $ npm run build
// Error: Type 'string | undefined' is not assignable to type 'string'.
//   at app/page.tsx:12:5
// → Dev tolerated; build strict. Fix the type.

// (B) Module not found due to case
// Error: Can't resolve './header' in '/vercel/path0/app'
// → File is Header.tsx on disk; fix the import to './Header'

// (C) Server-only import in client bundle
// Error: 'fs' module is not supported in the browser
// → A Client Component imports something that uses 'fs'
// → Trace the import chain, add 'server-only' to server-only modules

// ========== Prevent static optimization surprise ==========

// ❌ Problem — Date.now() at render time
// app/time/page.tsx
export default function Page() {
  return <div>Server time: {new Date().toISOString()}</div>;
  // Dev: current time each visit
  // Prod: build-time snapshot forever (statically pre-rendered!)
}

// ✓ Fix 1 — Force dynamic
export const dynamic = 'force-dynamic';
export default function Page() {
  return <div>Server time: {new Date().toISOString()}</div>;
}

// ✓ Fix 2 — Client component (hydrates on render)
'use client';
export default function Page() {
  const [now, setNow] = useState<string>('');
  useEffect(() => setNow(new Date().toISOString()), []);
  return <div>Time: {now}</div>;
}

// ✓ Fix 3 — Opt into revalidation
export const revalidate = 60;  // regenerate every 60s

// ========== Bundle analyzer ==========
// next.config.js
const withBundleAnalyzer = require('@next/bundle-analyzer')({
  enabled: process.env.ANALYZE === 'true',
});

module.exports = withBundleAnalyzer({
  // ... other config
});

// $ ANALYZE=true npm run build
// Opens interactive treemap in browser
// Look for:
// - Unexpected large modules in client bundle
// - Duplicate copies of the same library (lodash often)
// - Server-only code (like Prisma) that shouldn't ship

// ========== Env var pitfall ==========

// ❌ WRONG — only dev works
// .env.local (committed by mistake? gitignore!)
NEXT_PUBLIC_API_URL=http://localhost:3001

// Deploy — same var NOT set in Vercel dashboard
// → fetch(process.env.NEXT_PUBLIC_API_URL + '/x')
//   → fetch('undefined/x') → error

// ✓ Fix:
// 1. Add to platform (Vercel/Netlify) env vars
// 2. Use build-time check:
if (!process.env.NEXT_PUBLIC_API_URL) {
  throw new Error('NEXT_PUBLIC_API_URL not set');
}

// ========== Production source maps (temporary) ==========
// next.config.js
module.exports = {
  productionBrowserSourceMaps: true,   // enable temporarily
};

// After deploy, open Chrome DevTools → Sources
// Breakpoints and stack traces show YOUR CODE, not minified

// Remove when done — larger bundle + reveals source

// ========== CI script to catch issues early ==========
// package.json
{
  "scripts": {
    "ci": "npm run lint && npm run typecheck && npm run test && npm run build"
  }
}

// GitHub Actions
// .github/workflows/ci.yml
// jobs:
//   ci:
//     runs-on: ubuntu-latest    # ← Linux! Catches case issues
//     steps:
//       - uses: actions/checkout@v4
//       - uses: actions/setup-node@v4
//         with: { node-version: '20' }   # ← match prod version
//       - run: npm ci
//       - run: npm run ci

// ========== Checklist before deploying ==========

// [ ] npm run build succeeds locally
// [ ] npm start works locally (reproduce real-world)
// [ ] All env vars set in deploy platform
// [ ] .env.local in .gitignore
// [ ] Node version matches between local, CI, and prod
// [ ] No TypeScript errors (no ignoreBuildErrors)
// [ ] No ESLint errors (no ignoreDuringBuilds)
// [ ] Dev tools open during build — no console warnings
// [ ] All tests pass
// [ ] Preview deploy (Vercel/Netlify provide this) verified

// ========== Debug a running production deploy ==========

// (A) Add a temporary diagnostic route
// app/__debug/env/route.ts
import { NextResponse } from 'next/server';
export async function GET() {
  return NextResponse.json({
    NODE_ENV: process.env.NODE_ENV,
    NODE_VERSION: process.version,
    HAS_DB_URL: Boolean(process.env.DATABASE_URL),  // don't expose actual value!
    HAS_API_KEY: Boolean(process.env.API_KEY),
    // ... key presence check, never values
  });
}

// REMOVE this before production or protect with auth

// (B) Compare dev vs prod build output
// $ npm run build > build-output-prod.txt
// $ diff <(cat dev-routes.txt) <(cat prod-routes.txt)
// → Does every route you expect show up in prod build?

// (C) Vercel/Netlify logs
// Vercel: dashboard → Functions tab → click function → Logs
// Real-time server-side errors
`,
  },
  {
    question: "How do you connect to a database from Server Components (e.g., with Prisma) in the App Router?",
    difficulty: 'Hard',
    answer: `In the App Router, Server Components can **directly \`await\` database queries** — no API layer needed. The pattern is:

**1. Create a single DB client instance** (connection pooling):
\`\`\`ts
// lib/db.ts
import { PrismaClient } from '@prisma/client';
import 'server-only';

const globalForPrisma = global as unknown as { prisma: PrismaClient };

export const prisma = globalForPrisma.prisma ?? new PrismaClient({
  log: process.env.NODE_ENV === 'development' ? ['query', 'error', 'warn'] : ['error'],
});

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma;
\`\`\`

The \`globalThis\` trick avoids creating hundreds of connections during Next.js dev hot-reloads.

**2. Use directly in a Server Component**:
\`\`\`tsx
// app/users/page.tsx
import { prisma } from '@/lib/db';

export default async function UsersPage() {
  const users = await prisma.user.findMany({
    select: { id: true, name: true, email: true },
  });
  return <ul>{users.map(u => <li key={u.id}>{u.name}</li>)}</ul>;
}
\`\`\`

**3. Mutations via Server Actions**:
\`\`\`ts
// app/users/actions.ts
'use server';
import { prisma } from '@/lib/db';
import { revalidatePath } from 'next/cache';

export async function createUser(formData: FormData) {
  await prisma.user.create({
    data: { name: String(formData.get('name')), email: String(formData.get('email')) },
  });
  revalidatePath('/users');
}
\`\`\`

**Serverless caveat**: on Vercel / AWS Lambda, each function instance can open its own DB connection. Many concurrent requests → connection pool exhausted. Solutions:
- **PgBouncer / Supavisor** for Postgres — connection pooling middleware.
- **Prisma Data Proxy / Accelerate** — global connection pooling.
- **Neon serverless driver** — HTTP-based, no persistent connections.
- **Planetscale** — connectionless MySQL via HTTP.

**Never**:
- Create a new \`PrismaClient\` per request — exhausts the pool.
- Import \`lib/db.ts\` into a Client Component — server-only code shipped to browser (use \`import 'server-only'\`).`,
    hinglish: `### Idea

App Router me Server Component me **seedha \`await\` DB query** kar sakte ho — alag API layer banane ki zaroorat nahi.

### 1. Singleton DB client

\\\`\\\`\\\`ts
// lib/db.ts
import { PrismaClient } from '@prisma/client';
import 'server-only';   // ← Client bundle me leak na ho

const globalForPrisma = global as unknown as { prisma: PrismaClient };

export const prisma = globalForPrisma.prisma ?? new PrismaClient({
  log: process.env.NODE_ENV === 'development' ? ['query', 'error'] : ['error'],
});

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma;
\\\`\\\`\\\`

**\`globalThis\` trick**: Next.js dev me hot-reload hota rehta hai. Har reload pe naya \`PrismaClient\` → sau connections. Global singleton se ek hi connection bana rehta hai.

### 2. Server Component me direct use

\\\`\\\`\\\`jsx
// app/users/page.tsx
import { prisma } from '@/lib/db';

export default async function UsersPage() {
  const users = await prisma.user.findMany({
    select: { id: true, name: true, email: true },
  });
  return <ul>{users.map(u => <li key={u.id}>{u.name}</li>)}</ul>;
}
\\\`\\\`\\\`

No \`fetch\`, no API, no \`useEffect\` — bas \`await\`.

### 3. Mutations — Server Actions

\\\`\\\`\\\`ts
// app/users/actions.ts
'use server';
import { prisma } from '@/lib/db';
import { revalidatePath } from 'next/cache';

export async function createUser(formData: FormData) {
  await prisma.user.create({
    data: {
      name: String(formData.get('name')),
      email: String(formData.get('email')),
    },
  });
  revalidatePath('/users');
}
\\\`\\\`\\\`

Form directly action call karta hai — no manual fetch.

### Serverless pe connection pooling

Vercel/AWS Lambda pe har function instance apna connection open kar sakta hai. 100 concurrent requests → 100 connections → DB kharab.

**Solutions**:
- **PgBouncer / Supavisor** (Supabase) — Postgres ke saath pooling
- **Prisma Accelerate** — global pool, connectionless
- **Neon serverless driver** — HTTP-based, no persistent
- **Planetscale** — MySQL via HTTP, connectionless

### Mistakes

- ❌ Server Component me \`new PrismaClient()\` har request — pool exhausted
- ❌ \`lib/db.ts\` Client Component me import — browser me ORM + connection string
- ❌ \`server-only\` import miss — leak risk
- ❌ Serverless pe connection pooling ignore — intermittent DB errors
- ❌ Transactions bhool jaana multi-step mutations me`,
    example: `// ========== 1. lib/db.ts (singleton) ==========
import { PrismaClient } from '@prisma/client';
import 'server-only';

const globalForPrisma = global as unknown as { prisma: PrismaClient };

export const prisma = globalForPrisma.prisma ?? new PrismaClient({
  log: process.env.NODE_ENV === 'development' ? ['query', 'error', 'warn'] : ['error'],
  datasources: {
    db: { url: process.env.DATABASE_URL },
  },
});

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma;

// ========== 2. Server Component — direct query ==========
// app/posts/page.tsx
import { prisma } from '@/lib/db';
import Link from 'next/link';

export const revalidate = 60;   // ISR — regenerate every 60s

export default async function PostsPage() {
  const posts = await prisma.post.findMany({
    where: { published: true },
    orderBy: { createdAt: 'desc' },
    select: {
      id: true,
      slug: true,
      title: true,
      author: { select: { name: true } },
    },
    take: 20,
  });

  return (
    <ul>
      {posts.map(p => (
        <li key={p.id}>
          <Link href={\`/posts/\${p.slug}\`}>{p.title}</Link>
          <span> by {p.author.name}</span>
        </li>
      ))}
    </ul>
  );
}

// ========== 3. Dynamic route with notFound ==========
// app/posts/[slug]/page.tsx
import { prisma } from '@/lib/db';
import { notFound } from 'next/navigation';

export default async function Post({ params }: { params: { slug: string } }) {
  const post = await prisma.post.findUnique({
    where: { slug: params.slug, published: true },
    include: { author: true, tags: true },
  });
  if (!post) notFound();

  return (
    <article>
      <h1>{post.title}</h1>
      <div>{post.content}</div>
    </article>
  );
}

// ========== 4. Server Actions for mutations ==========
// app/posts/actions.ts
'use server';
import { z } from 'zod';
import { auth } from '@/auth';
import { prisma } from '@/lib/db';
import { revalidatePath, revalidateTag } from 'next/cache';
import { redirect } from 'next/navigation';

const CreatePostSchema = z.object({
  title: z.string().min(1).max(200),
  content: z.string().min(1),
  tags: z.array(z.string()).max(5),
});

export async function createPost(formData: FormData) {
  const session = await auth();
  if (!session?.user) throw new Error('Unauthorized');

  const parsed = CreatePostSchema.safeParse({
    title: formData.get('title'),
    content: formData.get('content'),
    tags: formData.getAll('tags'),
  });
  if (!parsed.success) {
    return { error: parsed.error.flatten().fieldErrors };
  }

  const post = await prisma.post.create({
    data: {
      ...parsed.data,
      authorId: session.user.id,
      tags: { connect: parsed.data.tags.map(id => ({ id })) },
    },
  });

  revalidatePath('/posts');
  redirect(\`/posts/\${post.slug}\`);
}

export async function deletePost(id: string) {
  const session = await auth();
  if (!session?.user) throw new Error('Unauthorized');

  const post = await prisma.post.findUnique({ where: { id } });
  if (!post || post.authorId !== session.user.id) {
    throw new Error('Forbidden');
  }

  await prisma.post.delete({ where: { id } });
  revalidatePath('/posts');
}

// ========== 5. Transactions for multi-step ==========
export async function transferCredits(fromId: string, toId: string, amount: number) {
  'use server';
  await prisma.$transaction(async (tx) => {
    const sender = await tx.user.findUnique({ where: { id: fromId } });
    if (!sender || sender.credits < amount) throw new Error('Insufficient');

    await tx.user.update({ where: { id: fromId }, data: { credits: { decrement: amount } } });
    await tx.user.update({ where: { id: toId },   data: { credits: { increment: amount } } });
    await tx.transfer.create({ data: { fromId, toId, amount } });
  });
  revalidatePath('/wallet');
}

// ========== 6. Parallel queries ==========
export default async function Dashboard() {
  // Run queries in parallel (not sequential!)
  const [users, posts, comments] = await Promise.all([
    prisma.user.count(),
    prisma.post.count(),
    prisma.comment.count(),
  ]);
  return <Stats users={users} posts={posts} comments={comments} />;
}

// ========== 7. Serverless — use Accelerate for pooling ==========
// npx prisma generate --accelerate
// lib/db.ts
// import { withAccelerate } from '@prisma/extension-accelerate';
// export const prisma = new PrismaClient().$extends(withAccelerate());

// ========== 8. Neon serverless driver (HTTP) ==========
// For Postgres on Neon — no persistent connection
// npm install @neondatabase/serverless
// lib/db.ts
// import { neon } from '@neondatabase/serverless';
// export const sql = neon(process.env.DATABASE_URL!);
// const users = await sql\`SELECT id, name FROM users\`;

// ========== ❌ WRONG patterns ==========

// ❌ New client per request
export default async function Bad() {
  const prisma = new PrismaClient();   // exhausts pool!
  return <div>{(await prisma.user.count())}</div>;
}

// ❌ Importing DB client into Client Component
// 'use client';
// import { prisma } from '@/lib/db';   // ERROR with server-only
`,
  },
  {
    question: "How would you integrate a headless CMS (Sanity, Contentful, Strapi) with Next.js?",
    difficulty: 'Medium',
    answer: `A **headless CMS** stores content (pages, posts, products) and exposes it via API. Next.js fetches that content and renders pages. The integration pattern is nearly identical regardless of which CMS you pick.

**Architecture**:
\`\`\`
[Content Editor] → [CMS] → [API/GraphQL] → [Next.js fetch in Server Component] → [HTML]
                                                                                    ↓
                                                              [ISR / webhook revalidation]
\`\`\`

**Typical flow**:

**1. Fetch at build time (SSG/ISR)** for most content pages:
\`\`\`tsx
// app/blog/[slug]/page.tsx
import { getPost, getAllPostSlugs } from '@/lib/cms';

export async function generateStaticParams() {
  const slugs = await getAllPostSlugs();
  return slugs.map(slug => ({ slug }));
}

export default async function Post({ params }: { params: { slug: string } }) {
  const post = await getPost(params.slug);
  return <article dangerouslySetInnerHTML={{ __html: post.html }} />;
}

export const revalidate = 300;  // ISR — refetch every 5 minutes
\`\`\`

**2. Webhook from CMS to revalidate on publish**:
\`\`\`ts
// app/api/revalidate/route.ts
import { revalidatePath, revalidateTag } from 'next/cache';
import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  const secret = req.headers.get('x-webhook-secret');
  if (secret !== process.env.CMS_WEBHOOK_SECRET) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const { type, slug } = await req.json();
  if (type === 'post') revalidatePath(\`/blog/\${slug}\`);
  if (type === 'all') revalidateTag('cms');
  return NextResponse.json({ revalidated: true });
}
\`\`\`

**3. Draft/Preview mode** for editors to see unpublished changes.

**4. Image handling** — most CMSs return CDN URLs; configure \`next.config.js\` \`images.remotePatterns\`.

**CMS picks**:
- **Sanity** — JS-based schema, real-time, great DX, GROQ query language.
- **Contentful** — polished UI, GraphQL, mature, paid at scale.
- **Strapi** — self-hosted, open source, REST + GraphQL.
- **Hygraph (GraphCMS)** — GraphQL-first.
- **Payload** — code-first schema, self-hosted.
- **DatoCMS** — content locales, GraphQL.
- **MDX files in repo** (not CMS) — if content changes with code.

**Pattern — abstract the client**:
\`\`\`ts
// lib/cms.ts — all CMS calls here, swap providers without touching pages
export async function getPost(slug: string) { ... }
export async function getAllPostSlugs() { ... }
\`\`\``,
    hinglish: `### Idea

Headless CMS content store karta hai, API deta hai. Next.js fetch karta hai Server Component me, HTML render karta hai.

### Flow

\\\`\\\`\\\`
Editor → CMS admin → publish →
  CMS DB → GraphQL/REST API →
    Next.js Server Component fetch →
      Static HTML generate →
        User ko serve

    + Webhook → Next.js revalidate endpoint → fresh page
\\\`\\\`\\\`

### Basic Sanity example

**1. Lib file — CMS calls ek jagah**
\\\`\\\`\\\`ts
// lib/sanity.ts
import { createClient } from '@sanity/client';

export const sanity = createClient({
  projectId: process.env.SANITY_PROJECT_ID!,
  dataset: 'production',
  apiVersion: '2024-01-01',
  useCdn: true,
});

export async function getAllPosts() {
  return sanity.fetch(\`*[_type == "post"] | order(publishedAt desc) {
    _id, title, "slug": slug.current, excerpt, publishedAt
  }\`);
}

export async function getPost(slug: string) {
  return sanity.fetch(
    \`*[_type == "post" && slug.current == $slug][0] {
      title, body, author->{name}, publishedAt
    }\`,
    { slug }
  );
}
\\\`\\\`\\\`

**2. Server Component me fetch**
\\\`\\\`\\\`jsx
// app/blog/[slug]/page.tsx
import { getPost } from '@/lib/sanity';
import { notFound } from 'next/navigation';

export default async function Post({ params }: { params: { slug: string } }) {
  const post = await getPost(params.slug);
  if (!post) notFound();
  return (
    <article>
      <h1>{post.title}</h1>
      <p>by {post.author.name}</p>
      <PortableText value={post.body} />
    </article>
  );
}

export const revalidate = 300;   // 5 min ISR
\\\`\\\`\\\`

**3. generateStaticParams for prerendering**
\\\`\\\`\\\`jsx
export async function generateStaticParams() {
  const slugs = await sanity.fetch(\`*[_type == "post"].slug.current\`);
  return slugs.map((slug: string) => ({ slug }));
}
\\\`\\\`\\\`

**4. Webhook for instant updates**
\\\`\\\`\\\`ts
// app/api/revalidate/route.ts
import { revalidatePath, revalidateTag } from 'next/cache';
import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  const sig = req.headers.get('sanity-webhook-signature');
  if (sig !== process.env.SANITY_WEBHOOK_SECRET) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const body = await req.json();
  if (body._type === 'post') {
    revalidatePath(\`/blog/\${body.slug.current}\`);
  }
  return NextResponse.json({ revalidated: true });
}
\\\`\\\`\\\`

### Contentful example

\\\`\\\`\\\`ts
// lib/contentful.ts
import { createClient } from 'contentful';

export const contentful = createClient({
  space: process.env.CONTENTFUL_SPACE_ID!,
  accessToken: process.env.CONTENTFUL_ACCESS_TOKEN!,
});

export async function getPost(slug: string) {
  const res = await contentful.getEntries({
    content_type: 'post',
    'fields.slug': slug,
    limit: 1,
  });
  return res.items[0];
}
\\\`\\\`\\\`

### Image handling

CMS CDN se images aati hain. \`next.config.js\` me whitelist:

\\\`\\\`\\\`js
module.exports = {
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'cdn.sanity.io' },
      { protocol: 'https', hostname: 'images.ctfassets.net' },
    ],
  },
};
\\\`\\\`\\\`

### Picks

- **Sanity** — JS schema, real-time, GROQ
- **Contentful** — polished UI, GraphQL, mature
- **Strapi** — self-hosted, OSS, REST+GraphQL
- **Payload** — code-first schema, self-host
- **DatoCMS** — multilingual, GraphQL
- **MDX files in repo** — content code ke saath (tech blog style)

### Abstract the client (important pattern)

\\\`\\\`\\\`ts
// lib/cms.ts — provider-agnostic interface
export async function getPost(slug: string): Promise<Post> { ... }
export async function getAllPostSlugs(): Promise<string[]> { ... }
\\\`\\\`\\\`

Baad me CMS switch karna ho, sirf \`lib/cms.ts\` change — pages untouched.

### Mistakes

- ❌ Client Component me CMS API token exposed — \`NEXT_PUBLIC_\` me daala (publishable OK, private key NOT)
- ❌ Webhook secret check miss — koi bhi revalidate kar sakta
- ❌ \`remotePatterns\` set nahi — \`next/image\` 500
- ❌ ISR revalidate time bahut chota (5s) — CMS pe load`,
    example: `// ========== Sanity setup ==========
// npm install @sanity/client next-sanity @portabletext/react

// sanity.config.ts (studio)
// sanity.types.ts (generated from schema)

// lib/sanity.ts
import { createClient } from '@sanity/client';
import imageUrlBuilder from '@sanity/image-url';

const config = {
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET ?? 'production',
  apiVersion: '2024-01-01',
  useCdn: true,
};

export const sanity = createClient(config);
const builder = imageUrlBuilder(config);
export const urlFor = (source: any) => builder.image(source);

// Query helpers
export async function getAllPosts() {
  return sanity.fetch(
    \`*[_type == "post" && defined(slug.current)] | order(publishedAt desc) {
      _id, title, "slug": slug.current, excerpt, publishedAt,
      "author": author->{ name, "slug": slug.current, image },
      mainImage
    }\`,
    {},
    { next: { tags: ['post'] } }    // tag for revalidateTag
  );
}

export async function getPostBySlug(slug: string) {
  return sanity.fetch(
    \`*[_type == "post" && slug.current == $slug][0] {
      title, publishedAt, mainImage, body,
      "author": author->{ name, image, bio },
      "related": *[_type == "post" && slug.current != $slug][0...3] {
        _id, title, "slug": slug.current
      }
    }\`,
    { slug },
    { next: { tags: [\`post:\${slug}\`, 'post'] } }
  );
}

// ========== Blog listing ==========
// app/blog/page.tsx
import Link from 'next/link';
import Image from 'next/image';
import { getAllPosts, urlFor } from '@/lib/sanity';

export const revalidate = 300;

export default async function Blog() {
  const posts = await getAllPosts();
  return (
    <main>
      <h1>Blog</h1>
      <div className="grid grid-cols-3 gap-6">
        {posts.map((post: any) => (
          <article key={post._id}>
            {post.mainImage && (
              <Image
                src={urlFor(post.mainImage).width(400).url()}
                alt=""
                width={400}
                height={300}
              />
            )}
            <h2><Link href={\`/blog/\${post.slug}\`}>{post.title}</Link></h2>
            <p>{post.excerpt}</p>
            <time>{new Date(post.publishedAt).toLocaleDateString()}</time>
          </article>
        ))}
      </div>
    </main>
  );
}

// ========== Single post with PortableText ==========
// app/blog/[slug]/page.tsx
import { PortableText } from '@portabletext/react';
import { notFound } from 'next/navigation';
import { getPostBySlug } from '@/lib/sanity';

export async function generateStaticParams() {
  const slugs = await sanity.fetch<string[]>(\`*[_type == "post"].slug.current\`);
  return slugs.map(slug => ({ slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const post = await getPostBySlug(params.slug);
  return {
    title: post?.title,
    description: post?.excerpt,
    openGraph: {
      images: post?.mainImage ? [urlFor(post.mainImage).width(1200).url()] : [],
    },
  };
}

export default async function Post({ params }: { params: { slug: string } }) {
  const post = await getPostBySlug(params.slug);
  if (!post) notFound();

  return (
    <article className="prose mx-auto">
      <h1>{post.title}</h1>
      <p>By {post.author.name} · {new Date(post.publishedAt).toLocaleDateString()}</p>
      <PortableText
        value={post.body}
        components={{
          types: {
            image: ({ value }) => (
              <Image src={urlFor(value).width(800).url()} alt={value.alt ?? ''} width={800} height={600} />
            ),
          },
        }}
      />
    </article>
  );
}

// ========== Webhook for revalidation ==========
// app/api/revalidate/route.ts
import { revalidatePath, revalidateTag } from 'next/cache';
import { NextResponse } from 'next/server';
import { isValidSignature, SIGNATURE_HEADER_NAME } from '@sanity/webhook';

export async function POST(req: Request) {
  const body = await req.text();
  const signature = req.headers.get(SIGNATURE_HEADER_NAME) ?? '';

  if (!(await isValidSignature(body, signature, process.env.SANITY_WEBHOOK_SECRET!))) {
    return NextResponse.json({ error: 'Invalid signature' }, { status: 401 });
  }

  const data = JSON.parse(body);
  if (data._type === 'post') {
    revalidateTag(\`post:\${data.slug?.current}\`);
    revalidateTag('post');
    revalidatePath(\`/blog/\${data.slug?.current}\`);
    revalidatePath('/blog');
  }

  return NextResponse.json({ revalidated: true, id: data._id });
}

// ========== Contentful setup ==========
// npm install contentful
// lib/contentful.ts
import { createClient, EntrySkeletonType } from 'contentful';

export const contentful = createClient({
  space: process.env.CONTENTFUL_SPACE_ID!,
  accessToken: process.env.CONTENTFUL_ACCESS_TOKEN!,
});

export async function getPost(slug: string) {
  const res = await contentful.getEntries({
    content_type: 'post',
    'fields.slug': slug,
    limit: 1,
  });
  return res.items[0];
}

// ========== Abstracted provider-agnostic interface ==========
// lib/cms.ts (switch providers behind the scenes)
type Post = { title: string; slug: string; body: unknown; publishedAt: string };

const USE = process.env.CMS_PROVIDER ?? 'sanity';

export async function getPost(slug: string): Promise<Post | null> {
  if (USE === 'sanity') {
    const p = await import('./sanity').then(m => m.getPostBySlug(slug));
    return p && { title: p.title, slug, body: p.body, publishedAt: p.publishedAt };
  }
  if (USE === 'contentful') {
    const p = await import('./contentful').then(m => m.getPost(slug));
    return p && { title: p.fields.title, slug, body: p.fields.body, publishedAt: p.fields.publishedAt };
  }
  throw new Error('No CMS');
}

// ========== Remote images config ==========
// next.config.js
module.exports = {
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'cdn.sanity.io' },
      { protocol: 'https', hostname: 'images.ctfassets.net' },
      { protocol: 'https', hostname: 'media.graphassets.com' },
    ],
  },
};
`,
  },
  {
    question: "What are Server Actions in Next.js, and when would you use them instead of a Route Handler?",
    difficulty: 'Hard',
    answer: `**Server Actions** are **async functions** marked with \`'use server'\` that run only on the server but can be **called directly from Client Components or passed to \`<form action>\`**. Next.js handles the network call transparently — no \`fetch\`, no URL to maintain, no JSON schema to sync.

**Declaring**:
\`\`\`ts
// app/actions/post.ts
'use server';

import { prisma } from '@/lib/db';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

export async function createPost(formData: FormData) {
  const title = String(formData.get('title'));
  const post = await prisma.post.create({ data: { title } });
  revalidatePath('/posts');
  redirect(\`/posts/\${post.id}\`);
}
\`\`\`

**Three ways to invoke**:

**1. Via \`<form action={serverAction}>\`** — progressive enhancement (works without JS):
\`\`\`tsx
import { createPost } from '@/app/actions/post';
<form action={createPost}>
  <input name="title" />
  <button type="submit">Create</button>
</form>
\`\`\`

**2. Via \`useFormState\`** (now \`useActionState\` in React 19) for returning validation errors:
\`\`\`tsx
const [state, action] = useFormState(createPost, { error: null });
<form action={action}>...</form>
\`\`\`

**3. Called from Client Components** like a regular function:
\`\`\`tsx
'use client';
import { createPost } from '@/app/actions/post';

<button onClick={async () => { await createPost(formData); }}>Save</button>
\`\`\`

**When to prefer over Route Handlers**:
- **Form submissions** — Server Action + \`<form action>\` works even without JS.
- **Mutations tied to UI** — create/update/delete triggered by a button in your own app.
- **Co-location** — the action lives next to the component that uses it.
- **Automatic revalidation** — call \`revalidatePath\` / \`revalidateTag\` directly, no manual cache invalidation from the client.
- **End-to-end type safety** — arguments are typed, no JSON schema drift.

**When to use Route Handlers instead**:
- **Public API** consumed by other apps/clients.
- **Webhooks** (Stripe, GitHub) that external services POST to.
- **File uploads** needing streaming.
- **Non-form GET endpoints** (JSON APIs).
- **Clients that aren't React** (mobile apps hitting your backend).

**Caveats**:
- Always validate arguments — Server Actions are public HTTP endpoints under the hood.
- Must re-check auth inside the action.
- Side effects (DB writes, emails) happen server-side only.`,
    hinglish: `### Idea

Server Actions = \`'use server'\` marked async functions jo **server pe chalti hain** but tum unhe Client Component se ya \`<form action>\` me direct call kar sakte ho — jaise local function.

Next.js background me network call handle karta hai. Tum \`fetch\`, URL, JSON schema sync — kuch nahi likhte.

### Simple declare

\\\`\\\`\\\`ts
// app/actions/post.ts
'use server';

import { prisma } from '@/lib/db';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

export async function createPost(formData: FormData) {
  const title = String(formData.get('title'));
  const post = await prisma.post.create({ data: { title } });
  revalidatePath('/posts');
  redirect(\`/posts/\${post.id}\`);
}
\\\`\\\`\\\`

### 3 tareeke se use karo

**1. \`<form action>\` — JS ke bina bhi chalega**

\\\`\\\`\\\`jsx
import { createPost } from '@/app/actions/post';

export default function NewPostPage() {
  return (
    <form action={createPost}>
      <input name="title" required />
      <button type="submit">Create</button>
    </form>
  );
}
\\\`\\\`\\\`

JS off? Form still submit karegi — browser direct POST karega. Progressive enhancement ka classic example.

**2. \`useActionState\` (React 19) — errors return karne ke liye**

\\\`\\\`\\\`jsx
'use client';
import { useActionState } from 'react';
import { createPost } from '@/app/actions/post';

export function Form() {
  const [state, action, pending] = useActionState(createPost, { error: null });
  return (
    <form action={action}>
      <input name="title" />
      {state.error && <p style={{ color: 'red' }}>{state.error}</p>}
      <button disabled={pending}>Submit</button>
    </form>
  );
}
\\\`\\\`\\\`

Action signature: \`(prevState, formData) => newState\`.

**3. Normal function call Client me**

\\\`\\\`\\\`jsx
'use client';
import { deletePost } from '@/app/actions/post';

<button onClick={() => deletePost(id)}>Delete</button>
\\\`\\\`\\\`

### Kab Server Action, kab Route Handler?

| Scenario | Use |
|---|---|
| Form submit in tumhari app | **Server Action** (progressive enhancement) |
| Delete button in Client Component | **Server Action** (co-located) |
| Stripe webhook | **Route Handler** (external POST) |
| Public API for mobile app | **Route Handler** |
| File upload | **Route Handler** (better streaming) |
| Non-form JSON endpoint | **Route Handler** |

### Security — Server Actions internally HTTP endpoints hain

\\\`\\\`\\\`ts
'use server';

export async function deletePost(id: string) {
  // ❌ Kuch bhi delete kar do without check
  await prisma.post.delete({ where: { id } });
}

// ✓ Hamesha auth + ownership verify
import { auth } from '@/auth';

export async function deletePost(id: string) {
  const session = await auth();
  if (!session?.user) throw new Error('Unauthorized');

  const post = await prisma.post.findUnique({ where: { id } });
  if (!post || post.authorId !== session.user.id) {
    throw new Error('Forbidden');
  }

  await prisma.post.delete({ where: { id } });
  revalidatePath('/posts');
}
\\\`\\\`\\\`

### Mistakes

- ❌ \`'use server'\` ko \`'use client'\` samajh lena — exact opposite!
- ❌ Server Action me auth skip — koi bhi ID bhej ke delete
- ❌ Input validation skip — SQL injection or bad data
- ❌ Server Action me \`window\` access — server pe hai
- ❌ Action argument non-serializable (function, class) — error`,
    example: `// ========== 1. Basic form + Server Action ==========
// app/todos/actions.ts
'use server';

import { z } from 'zod';
import { auth } from '@/auth';
import { prisma } from '@/lib/db';
import { revalidatePath } from 'next/cache';

const CreateTodoSchema = z.object({
  text: z.string().min(1).max(200),
});

export async function createTodo(prevState: any, formData: FormData) {
  const session = await auth();
  if (!session?.user) return { error: 'Unauthorized' };

  const parsed = CreateTodoSchema.safeParse({
    text: formData.get('text'),
  });
  if (!parsed.success) {
    return { error: parsed.error.issues[0].message };
  }

  await prisma.todo.create({
    data: { text: parsed.data.text, userId: session.user.id },
  });

  revalidatePath('/todos');
  return { error: null, success: true };
}

export async function deleteTodo(id: string) {
  const session = await auth();
  if (!session?.user) throw new Error('Unauthorized');

  const todo = await prisma.todo.findUnique({ where: { id } });
  if (!todo || todo.userId !== session.user.id) throw new Error('Forbidden');

  await prisma.todo.delete({ where: { id } });
  revalidatePath('/todos');
}

export async function toggleTodo(id: string) {
  const session = await auth();
  if (!session?.user) throw new Error('Unauthorized');

  const todo = await prisma.todo.findUnique({ where: { id } });
  if (!todo || todo.userId !== session.user.id) throw new Error('Forbidden');

  await prisma.todo.update({
    where: { id },
    data: { done: !todo.done },
  });
  revalidatePath('/todos');
}

// ========== 2. Page + form ==========
// app/todos/page.tsx (Server Component)
import { prisma } from '@/lib/db';
import { auth } from '@/auth';
import { CreateTodoForm } from './CreateTodoForm';
import { TodoItem } from './TodoItem';

export default async function TodosPage() {
  const session = await auth();
  const todos = await prisma.todo.findMany({
    where: { userId: session!.user.id },
    orderBy: { createdAt: 'desc' },
  });

  return (
    <main>
      <h1>Todos</h1>
      <CreateTodoForm />
      <ul>
        {todos.map(t => <TodoItem key={t.id} todo={t} />)}
      </ul>
    </main>
  );
}

// app/todos/CreateTodoForm.tsx (Client — needs useActionState)
'use client';
import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { createTodo } from './actions';

export function CreateTodoForm() {
  const [state, action] = useActionState(createTodo, { error: null });
  return (
    <form action={action}>
      <input name="text" required placeholder="What needs doing?" />
      <SubmitButton />
      {state.error && <p style={{ color: 'red' }}>{state.error}</p>}
    </form>
  );
}

function SubmitButton() {
  const { pending } = useFormStatus();   // automatic — no prop drilling
  return <button type="submit" disabled={pending}>{pending ? '...' : 'Add'}</button>;
}

// app/todos/TodoItem.tsx (Client)
'use client';
import { useTransition } from 'react';
import { deleteTodo, toggleTodo } from './actions';

export function TodoItem({ todo }: { todo: any }) {
  const [pending, startTransition] = useTransition();
  return (
    <li>
      <input
        type="checkbox"
        checked={todo.done}
        disabled={pending}
        onChange={() => startTransition(() => toggleTodo(todo.id))}
      />
      <span style={{ textDecoration: todo.done ? 'line-through' : 'none' }}>{todo.text}</span>
      <button disabled={pending} onClick={() => startTransition(() => deleteTodo(todo.id))}>
        Delete
      </button>
    </li>
  );
}

// ========== 3. Optimistic update ==========
'use client';
import { useOptimistic, startTransition } from 'react';
import { addComment } from './actions';

export function CommentList({ initial }: { initial: Comment[] }) {
  const [comments, addOptimistic] = useOptimistic(
    initial,
    (state: Comment[], text: string) => [...state, { id: 'temp', text, pending: true }]
  );

  async function submit(formData: FormData) {
    const text = String(formData.get('text'));
    addOptimistic(text);   // UI updates INSTANTLY
    await addComment(text); // server call in background
  }

  return (
    <>
      <ul>{comments.map(c => <li key={c.id}>{c.text} {c.pending && '(sending...)'}</li>)}</ul>
      <form action={submit}>
        <input name="text" />
        <button>Add</button>
      </form>
    </>
  );
}

// ========== 4. Server Action from event handler (non-form) ==========
'use client';
import { useTransition } from 'react';
import { likePost } from './actions';

export function LikeButton({ postId }: { postId: string }) {
  const [pending, startTransition] = useTransition();
  return (
    <button
      disabled={pending}
      onClick={() => startTransition(() => likePost(postId))}
    >
      {pending ? '❤️...' : '❤️ Like'}
    </button>
  );
}

// ========== 5. Server Action returning data for Client ==========
'use server';
export async function searchUsers(query: string) {
  if (query.length < 2) return [];
  const users = await prisma.user.findMany({
    where: { name: { contains: query, mode: 'insensitive' } },
    take: 10,
  });
  return users;
}

// Client — typed autocomplete!
'use client';
import { useState } from 'react';
import { searchUsers } from './actions';

export function UserSearch() {
  const [results, setResults] = useState<any[]>([]);
  return (
    <input onChange={async (e) => setResults(await searchUsers(e.target.value))} />
  );
}

// ========== ❌ Server Actions without validation ==========
// 'use server';
// export async function transfer(fromId: string, toId: string, amount: number) {
//   await db.transfer({ from: fromId, to: toId, amount });   // ANY amount!
// }
//
// ✓ Fix: verify session user matches fromId, amount > 0, user has balance
`,
  },
  {
    question: "What are useFormState and useFormStatus (and the new useActionState), and what problem do they solve?",
    difficulty: 'Medium',
    answer: `These are React hooks that work with **Server Actions and \`<form action>\`** to give you form state and submission status **without manually tracking state yourself**.

**\`useFormStatus\`** (from \`react-dom\`) — returns the parent form's current submission state. Only works inside a component rendered *inside* the \`<form>\`.
\`\`\`tsx
'use client';
import { useFormStatus } from 'react-dom';

function SubmitButton() {
  const { pending, data, method, action } = useFormStatus();
  return <button disabled={pending}>{pending ? 'Saving...' : 'Save'}</button>;
}
\`\`\`
- No prop drilling — the button knows automatically.
- Perfect for disabling buttons and showing spinners during submit.

**\`useActionState\`** (React 19, replaces \`useFormState\`) — pairs a Server Action with React state, so the action can **return something** (like an error message) that re-renders the form:
\`\`\`tsx
'use client';
import { useActionState } from 'react';
import { createUser } from './actions';

export function Form() {
  const [state, formAction, isPending] = useActionState(createUser, { error: null });
  return (
    <form action={formAction}>
      <input name="email" />
      {state.error && <p>{state.error}</p>}
      <button disabled={isPending}>Create</button>
    </form>
  );
}
\`\`\`

The action signature becomes: \`(prevState, formData) => newState\`.

**Problems they solve**:
1. **No manual \`isSubmitting\` state** — React tracks it for you.
2. **Progressive enhancement** — if JS hasn't loaded, the form still submits via HTML.
3. **Return validation errors** from the server naturally (as state), no client-side \`try/catch\`.
4. **Pending transitions work** for optimistic UI (use with \`useOptimistic\`).

**When NOT to use**:
- Form uses a client-side library (React Hook Form + Zod) that already manages state.
- You need complex multi-step wizards (prefer explicit state).

**Migration note**: \`useFormState\` from \`react-dom\` → \`useActionState\` from \`react\` in React 19. Same API, new location.`,
    hinglish: `### Problem jo solve karte hain

Pehle form me "isSubmitting", "isDisabled", "error", "success" state manually manage karni padti thi. Ye hooks automatically karte hain, **Server Actions ke saath**.

### \`useFormStatus\` — submit status

Parent form ka current state deta hai. Form ke **andar render hone wale** component me use hota hai.

\\\`\\\`\\\`jsx
'use client';
import { useFormStatus } from 'react-dom';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending}>
      {pending ? 'Saving...' : 'Save'}
    </button>
  );
}

// Parent me use:
<form action={myAction}>
  <input name="x" />
  <SubmitButton />   {/* button automatically pending state know karta hai */}
</form>
\\\`\\\`\\\`

**Fayda**: props pass karne ki zaroorat nahi, button khud se pata lagata hai.

### \`useActionState\` — state + action pair (React 19)

Server Action **kuch return kare** (like error) aur form re-render ho — iske liye.

\\\`\\\`\\\`jsx
'use client';
import { useActionState } from 'react';
import { createUser } from './actions';

export function Form() {
  const [state, formAction, isPending] = useActionState(
    createUser,
    { error: null }   // initial state
  );

  return (
    <form action={formAction}>
      <input name="email" required />
      <input name="password" required />
      {state.error && <p style={{ color: 'red' }}>{state.error}</p>}
      <button disabled={isPending}>Register</button>
    </form>
  );
}
\\\`\\\`\\\`

Action ki signature badal jati hai:
\\\`\\\`\\\`ts
// Normal action
export async function createUser(formData: FormData) { ... }

// With useActionState
export async function createUser(prevState: any, formData: FormData) {
  const email = String(formData.get('email'));
  if (!isValidEmail(email)) {
    return { error: 'Invalid email' };   // ← re-renders form with this state
  }
  await db.user.create({ data: { email } });
  return { error: null, success: true };
}
\\\`\\\`\\\`

### Combined pattern

\\\`\\\`\\\`jsx
'use client';
import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { createPost } from './actions';

function SubmitBtn() {
  const { pending } = useFormStatus();
  return <button disabled={pending}>{pending ? '...' : 'Create'}</button>;
}

export function PostForm() {
  const [state, action] = useActionState(createPost, { error: null });

  return (
    <form action={action}>
      <input name="title" />
      {state.error && <p>{state.error}</p>}
      <SubmitBtn />
    </form>
  );
}
\\\`\\\`\\\`

### Key benefit — progressive enhancement

JS off ho browser me? \`<form action={serverAction}>\` **phir bhi submit karega** (HTML native form submit). React load hone pe fancy state wire ho jayegi.

Classic React with useState me — JS off = form dead.

### Migration — React 18 → 19

| Old (React 18 + react-dom) | New (React 19) |
|---|---|
| \`useFormState\` from 'react-dom' | \`useActionState\` from 'react' |
| 2 return values: \`[state, action]\` | 3: \`[state, action, pending]\` |

\`useFormStatus\` same jagah on, bas use karo.

### Mistakes

- ❌ \`useFormStatus\` form ke **bahar** use karna — always undefined
- ❌ Action signature bhoolna — \`(prevState, formData)\` nahi \`(formData)\`
- ❌ Server Action me \`return\` se page redirect karna — useActionState state nahi update hogi
- ❌ Initial state object me \`error\` omit — undefined checks tootenge`,
    example: `// ========== Server Action ==========
// app/signup/actions.ts
'use server';

import { z } from 'zod';
import bcrypt from 'bcrypt';
import { prisma } from '@/lib/db';

const SignupSchema = z.object({
  email: z.string().email('Invalid email'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
  name: z.string().min(1, 'Name required'),
});

export async function signUp(prevState: any, formData: FormData) {
  const parsed = SignupSchema.safeParse({
    email: formData.get('email'),
    password: formData.get('password'),
    name: formData.get('name'),
  });

  if (!parsed.success) {
    return {
      error: null,
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  const existing = await prisma.user.findUnique({ where: { email: parsed.data.email } });
  if (existing) {
    return { error: 'Email already registered', fieldErrors: null };
  }

  await prisma.user.create({
    data: {
      ...parsed.data,
      password: await bcrypt.hash(parsed.data.password, 10),
    },
  });

  return { error: null, fieldErrors: null, success: true };
}

// ========== Client form with useActionState ==========
// app/signup/SignupForm.tsx
'use client';
import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { signUp } from './actions';

const initialState = { error: null as string | null, fieldErrors: null as any, success: false };

export function SignupForm() {
  const [state, action] = useActionState(signUp, initialState);

  if (state.success) {
    return <p>✓ Check your email to verify.</p>;
  }

  return (
    <form action={action} className="space-y-4">
      <div>
        <label htmlFor="name">Name</label>
        <input id="name" name="name" required />
        {state.fieldErrors?.name && <p className="error">{state.fieldErrors.name[0]}</p>}
      </div>
      <div>
        <label htmlFor="email">Email</label>
        <input id="email" name="email" type="email" required />
        {state.fieldErrors?.email && <p className="error">{state.fieldErrors.email[0]}</p>}
      </div>
      <div>
        <label htmlFor="password">Password</label>
        <input id="password" name="password" type="password" required />
        {state.fieldErrors?.password && <p className="error">{state.fieldErrors.password[0]}</p>}
      </div>
      {state.error && <p className="error">{state.error}</p>}
      <SubmitButton />
    </form>
  );
}

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending}>
      {pending ? 'Creating account...' : 'Sign up'}
    </button>
  );
}

// ========== Page ==========
// app/signup/page.tsx
import { SignupForm } from './SignupForm';

export default function Page() {
  return (
    <main>
      <h1>Create account</h1>
      <SignupForm />
    </main>
  );
}

// ========== Pattern — reset form after success ==========
'use client';
import { useActionState, useRef, useEffect } from 'react';
import { addComment } from './actions';

export function CommentForm({ postId }: { postId: string }) {
  const formRef = useRef<HTMLFormElement>(null);
  const [state, action] = useActionState(addComment, { success: false });

  useEffect(() => {
    if (state.success) formRef.current?.reset();
  }, [state.success]);

  return (
    <form ref={formRef} action={action}>
      <input type="hidden" name="postId" value={postId} />
      <textarea name="text" required />
      <SubmitBtn />
    </form>
  );
}

// ========== Pattern — multiple pending indicators ==========
'use client';
import { useFormStatus } from 'react-dom';

function FormSpinner() {
  const { pending } = useFormStatus();
  return pending ? <div className="spinner" /> : null;
}

function FormProgress() {
  const { pending } = useFormStatus();
  return pending ? <progress /> : null;
}

<form action={action}>
  <input name="x" />
  <FormSpinner />
  <FormProgress />
  <SubmitButton />
</form>

// ========== ❌ Common mistake — using outside form ==========
// This button is OUTSIDE any <form>
function BadButton() {
  const { pending } = useFormStatus();   // ← always {pending: false}
  return <button disabled={pending}>Submit</button>;
}

<BadButton />   {/* no form around it */}
<form action={...}>
  <input />
</form>
`,
  },
  {
    question: "What is Draft Mode (Preview Mode) in Next.js, and when would you use it?",
    difficulty: 'Medium',
    answer: `**Draft Mode** lets you **bypass static generation** and render pages with fresh server-side data — specifically for CMS editors who want to **preview unpublished content** before it goes live.

**Why you need it**: your production site uses SSG/ISR, so posts are pre-rendered from published content. An editor just drafted a new blog post and wants to see what it'll look like. Without Draft Mode, they'd have to publish it to see it rendered — bad workflow.

**How it works**:
1. An editor clicks "Preview" in the CMS.
2. CMS redirects to a Next.js route like \`/api/draft?secret=xxx&slug=my-post\`.
3. That route calls \`draftMode().enable()\` — Next.js sets a cookie.
4. Subsequent requests from the same browser skip static cache and re-render on the server, fetching from **draft** API.
5. \`/api/disable-draft\` turns it off (\`draftMode().disable()\`).

**App Router example**:

\`\`\`ts
// app/api/draft/route.ts
import { draftMode } from 'next/headers';
import { redirect } from 'next/navigation';
import { NextResponse } from 'next/server';

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const secret = searchParams.get('secret');
  const slug = searchParams.get('slug');

  if (secret !== process.env.DRAFT_SECRET) {
    return NextResponse.json({ error: 'Invalid secret' }, { status: 401 });
  }

  draftMode().enable();
  redirect(\`/blog/\${slug}\`);
}
\`\`\`

**In the page** — check draft mode and fetch accordingly:
\`\`\`tsx
// app/blog/[slug]/page.tsx
import { draftMode } from 'next/headers';

export default async function Post({ params }: { params: { slug: string } }) {
  const { isEnabled: isDraft } = draftMode();
  const post = isDraft
    ? await cms.getDraft(params.slug)
    : await cms.getPublished(params.slug);

  return (
    <article>
      {isDraft && <div className="banner">PREVIEW MODE — unpublished content</div>}
      <h1>{post.title}</h1>
    </article>
  );
}
\`\`\`

**Disable draft mode**:
\`\`\`ts
// app/api/disable-draft/route.ts
export async function GET() {
  draftMode().disable();
  return NextResponse.json({ ok: true });
}
\`\`\`

**Pages Router equivalent**: \`setPreviewData\` / \`clearPreviewData\` on \`res\`.

**Caveats**:
- Secret in the preview URL must match an env var — otherwise anyone can enable draft mode.
- Draft mode is per-cookie, per-browser — safe for editors.
- Pages become dynamic (no static) while draft is on.`,
    hinglish: `### Problem jo solve karta hai

Tumhari site SSG/ISR pe hai — published posts hi render hote hain. Editor ne naya post draft kiya, dekhna hai kaisa lagega **publish karne se pehle**. Normal flow me — nahi dikh sakta.

**Draft Mode** editor ko allow karta hai: cookie set karo, saari pages ab draft data fetch karengi, bypass static cache.

### Flow

1. Editor CMS me "Preview" button daba
2. CMS redirect karta \`https://site.com/api/draft?secret=XYZ&slug=my-post\`
3. Route handler \`draftMode().enable()\` — cookie set
4. Phir \`/blog/my-post\` pe redirect
5. Ab page draft content fetch karega (SSG cache skip)
6. Editor done → \`/api/disable-draft\` → cookie remove

### Enable route

\\\`\\\`\\\`ts
// app/api/draft/route.ts
import { draftMode } from 'next/headers';
import { redirect } from 'next/navigation';
import { NextResponse } from 'next/server';

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const secret = searchParams.get('secret');
  const slug = searchParams.get('slug');

  // Security — secret match zaroori
  if (secret !== process.env.DRAFT_SECRET) {
    return NextResponse.json({ error: 'Invalid' }, { status: 401 });
  }

  draftMode().enable();   // cookie set hoti hai
  redirect(\`/blog/\${slug}\`);
}
\\\`\\\`\\\`

### Page me check

\\\`\\\`\\\`jsx
// app/blog/[slug]/page.tsx
import { draftMode } from 'next/headers';
import { cms } from '@/lib/cms';

export default async function Post({ params }: { params: { slug: string } }) {
  const { isEnabled: isDraft } = draftMode();

  const post = isDraft
    ? await cms.getDraft(params.slug)       // draft API
    : await cms.getPublished(params.slug);  // published API

  return (
    <article>
      {isDraft && (
        <div className="preview-banner">
          🔍 PREVIEW MODE — unpublished content
          <a href="/api/disable-draft">Exit preview</a>
        </div>
      )}
      <h1>{post.title}</h1>
      <div>{post.content}</div>
    </article>
  );
}
\\\`\\\`\\\`

### Disable route

\\\`\\\`\\\`ts
// app/api/disable-draft/route.ts
import { draftMode } from 'next/headers';
import { NextResponse } from 'next/server';

export async function GET() {
  draftMode().disable();
  return NextResponse.redirect(new URL('/', 'http://x').origin + '/');
}
\\\`\\\`\\\`

### CMS setup

Sanity me preview URL config:
\\\`\\\`\\\`
https://yoursite.com/api/draft?secret=xyz&slug={{slug.current}}
\\\`\\\`\\\`

Contentful similar settings panel.

### Important — security

- Secret hamesha env var me — hardcoded nahi
- Secret long random — easy guess nahi
- Secret leak ho jaye to rotate immediately

### Caveats

- Draft mode on hote hi pages **dynamic** ban jati hain (SSG skip) — slow
- Cookie browser-specific hai — editor ke device pe safe
- Public shares me preview mode nahi dikhta — jab tak koi secret URL na use kare

### Mistakes

- ❌ Secret check skip — koi bhi draft mode enable kar sakta
- ❌ Draft mode on rakhna permanently — pura site slow
- ❌ \`draftMode()\` Client Component me use — Server-only
- ❌ Banner na dikhana — editor confused, lagta published hai`,
    example: `// ========== 1. Enable draft mode ==========
// app/api/draft/route.ts
import { draftMode } from 'next/headers';
import { redirect } from 'next/navigation';
import { NextResponse } from 'next/server';

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const secret = searchParams.get('secret');
  const slug = searchParams.get('slug') ?? '';

  if (secret !== process.env.NEXT_DRAFT_SECRET) {
    return NextResponse.json({ error: 'Invalid secret' }, { status: 401 });
  }

  // Optional — verify slug exists to prevent open redirect
  if (!/^[a-z0-9-]+$/.test(slug)) {
    return NextResponse.json({ error: 'Bad slug' }, { status: 400 });
  }

  draftMode().enable();
  redirect(\`/blog/\${slug}\`);
}

// ========== 2. Disable draft mode ==========
// app/api/disable-draft/route.ts
import { draftMode } from 'next/headers';
import { redirect } from 'next/navigation';

export async function GET() {
  draftMode().disable();
  redirect('/');
}

// ========== 3. Page that respects draft mode ==========
// app/blog/[slug]/page.tsx
import { draftMode } from 'next/headers';
import { notFound } from 'next/navigation';
import { sanity } from '@/lib/sanity';
import { PreviewBanner } from './PreviewBanner';

async function fetchPost(slug: string, isDraft: boolean) {
  const query = \`*[_type == "post" && slug.current == $slug][0] {
    title, body, publishedAt, _updatedAt
  }\`;

  return sanity
    .withConfig({
      useCdn: !isDraft,          // CDN for live, no CDN for drafts
      perspective: isDraft ? 'previewDrafts' : 'published',
      token: isDraft ? process.env.SANITY_READ_TOKEN : undefined,
    })
    .fetch(query, { slug });
}

export default async function Post({ params }: { params: { slug: string } }) {
  const { isEnabled: isDraft } = draftMode();
  const post = await fetchPost(params.slug, isDraft);
  if (!post) notFound();

  return (
    <article>
      {isDraft && <PreviewBanner />}
      <h1>{post.title}</h1>
      <time>Updated: {new Date(post._updatedAt).toLocaleString()}</time>
      <div>{/* render body */}</div>
    </article>
  );
}

// ========== 4. Preview banner (client component with exit link) ==========
// app/blog/[slug]/PreviewBanner.tsx
'use client';
import { useRouter } from 'next/navigation';

export function PreviewBanner() {
  const router = useRouter();

  async function exit() {
    await fetch('/api/disable-draft');
    router.refresh();
  }

  return (
    <div
      style={{
        position: 'sticky',
        top: 0,
        background: 'rgb(255, 215, 0)',
        padding: '8px 16px',
        textAlign: 'center',
        zIndex: 100,
      }}
    >
      🔍 PREVIEW MODE — unpublished content
      <button onClick={exit} style={{ marginLeft: 12 }}>Exit preview</button>
    </div>
  );
}

// ========== 5. CMS configuration (Sanity) ==========
// In Sanity Studio's sanity.config.ts
// presentationTool({
//   previewUrl: {
//     origin: 'https://your-site.com',
//     preview: '/blog/:slug',
//     previewMode: {
//       enable: '/api/draft?secret=\${process.env.SANITY_PREVIEW_SECRET}&slug=',
//       disable: '/api/disable-draft',
//     },
//   },
// })

// ========== 6. Contentful preview URL in web app settings ==========
// Content type → Settings → Preview URL
// https://your-site.com/api/draft?secret={preview-secret}&slug={entry.fields.slug}

// ========== 7. Env vars ==========
// .env.local
// NEXT_DRAFT_SECRET=very-long-random-string-only-editors-know
// SANITY_READ_TOKEN=sk...  (for draft queries)

// ========== 8. Make a route always dynamic (for drafts) ==========
// app/blog/[slug]/page.tsx
export const dynamic = 'force-dynamic';  // optional — skip static optimization when desired
// Or let draftMode() do it automatically — reading draftMode makes the route dynamic

// ========== Common pattern — preview redirect from CMS button ==========
// User flow:
// 1. Editor opens post in Sanity → clicks "Open preview"
// 2. Browser → /api/draft?secret=XXX&slug=my-post
// 3. Route verifies secret → calls draftMode().enable() → redirect /blog/my-post
// 4. Page renders using draft data + shows preview banner
// 5. Editor clicks "Exit preview" → /api/disable-draft → cookie cleared
// 6. Site back to normal (static cache)

// ========== ❌ WRONG — no secret check ==========
export async function GET() {
  draftMode().enable();      // ❌ anyone can enable
  redirect('/');
}
`,
  },
  {
    question: "What is the difference between the Edge runtime and the Node.js runtime in Next.js?",
    difficulty: 'Hard',
    answer: `Next.js can run your server code on one of two runtimes:

**Node.js runtime** (default):
- Full Node.js — all APIs, all npm packages.
- Runs on traditional servers or serverless functions (AWS Lambda, Vercel Functions).
- Cold starts of 100-500ms+ for larger apps.
- Can use \`fs\`, \`crypto\` (full), native modules, Prisma, Node streams.

**Edge runtime**:
- Lightweight V8 isolates, running at CDN edges globally (Cloudflare Workers-style).
- Very fast cold starts (< 10ms) because no Node boot.
- Globally distributed → low latency for users worldwide.
- **Restricted API surface** — a subset of Web APIs: \`fetch\`, \`Request\`, \`Response\`, \`crypto.subtle\`, \`Streams\`, \`TextEncoder\`, etc.
- **No Node modules**: no \`fs\`, no \`net\`, no native modules, no \`child_process\`.
- Body size limits (4 MB on Vercel), execution time limits.

**Opt in with \`export const runtime\`**:
\`\`\`ts
// app/api/x/route.ts
export const runtime = 'edge';   // or 'nodejs' (default)
\`\`\`

**Where Edge wins**:
- Middleware (always on Edge in Next.js).
- Simple API routes doing lightweight transforms, header manipulation, geolocation, A/B testing.
- Streaming responses to many global users.
- Rendering pages that only need \`fetch\` to an API.

**Where Node wins**:
- Prisma / native ORMs (though Prisma Accelerate works on Edge).
- Large npm dependencies (Sharp, Puppeteer, bcrypt native).
- Heavy CPU work.
- Long-running tasks.
- Anything needing filesystem.

**Gotchas**:
- A library that imports \`fs\` at the top level will fail on Edge even if the code path isn't reached.
- Some libraries have Edge-compatible builds (\`iron-session/edge\`, \`@vercel/blob\`).
- \`bcrypt\` → use \`bcryptjs\` or \`@noble/hashes\` on Edge.
- JWT verification: use \`jose\` (works on Edge), not \`jsonwebtoken\` (Node-only).

**Vercel pricing** — Edge Functions are often cheaper per invocation, so lightweight routes benefit cost-wise.`,
    hinglish: `### 2 runtimes

| | Node.js runtime | Edge runtime |
|---|---|---|
| Base | Full Node.js | V8 isolates at CDN edges |
| Cold start | 100-500ms+ | < 10ms |
| Location | Region-specific | Globally distributed |
| APIs | **All** Node + Web | **Subset** of Web APIs only |
| npm packages | Any | Edge-compatible only |
| Size limit | Large | Small bundle |
| Default | ✓ | — |

### Opt in

\\\`\\\`\\\`ts
// app/api/x/route.ts
export const runtime = 'edge';
// or
export const runtime = 'nodejs';   // default
\\\`\\\`\\\`

### Edge pe kya chalta hai?

**Allowed**:
- \`fetch\`, \`Request\`, \`Response\`, \`Headers\`
- \`crypto.subtle\`, \`TextEncoder\`, \`Streams\`
- \`Blob\`, \`FormData\`, \`URL\`

**NOT allowed**:
- \`fs\`, \`net\`, \`child_process\`, \`path\`
- Native modules (bcrypt, sharp, puppeteer)
- Most ORMs (Prisma — except via Accelerate)
- Long-running / CPU-heavy work

### Edge kab use karo?

✓ **Middleware** — har request pe chalti hai, speed matter
✓ **Simple API routes** — geolocation, header manipulation, A/B testing
✓ **Streaming** — har region ke users ko fast stream
✓ **Lightweight fetches** — Public API proxy

### Node kab use karo?

✓ **DB queries** (Prisma, Drizzle direct)
✓ **File uploads** (\`fs\`)
✓ **Heavy libraries** (Sharp image processing, Puppeteer PDF)
✓ **Long-running tasks**
✓ **Legacy code** that uses Node modules

### Common pitfalls

**1. Top-level import that breaks Edge**
\\\`\\\`\\\`ts
export const runtime = 'edge';
import fs from 'fs';   // ❌ Build error even if not called
\\\`\\\`\\\`

**2. Library with Node deps**
\\\`\\\`\\\`ts
import jwt from 'jsonwebtoken';   // ❌ uses Node 'crypto' module
// ✓ Use 'jose' instead for Edge
\\\`\\\`\\\`

**3. bcrypt on Edge**
\\\`\\\`\\\`ts
import bcrypt from 'bcrypt';   // ❌ native
// ✓ Use 'bcryptjs' (pure JS) or '@noble/hashes'
\\\`\\\`\\\`

### Example — Edge API route

\\\`\\\`\\\`ts
// app/api/geo/route.ts
import { NextResponse } from 'next/server';

export const runtime = 'edge';

export async function GET(req: Request) {
  // Edge me geo data automatic
  const country = (req.headers.get('x-vercel-ip-country') ?? 'IN').toUpperCase();
  const city = req.headers.get('x-vercel-ip-city') ?? 'Delhi';
  return NextResponse.json({ country, city });
}
\\\`\\\`\\\`

### Example — Edge streaming

\\\`\\\`\\\`ts
// app/api/stream/route.ts
export const runtime = 'edge';

export async function GET() {
  const encoder = new TextEncoder();
  const stream = new ReadableStream({
    async start(controller) {
      for (let i = 0; i < 10; i++) {
        controller.enqueue(encoder.encode(\`chunk \${i}\\n\`));
        await new Promise(r => setTimeout(r, 200));
      }
      controller.close();
    },
  });
  return new Response(stream, {
    headers: { 'Content-Type': 'text/plain', 'Transfer-Encoding': 'chunked' },
  });
}
\\\`\\\`\\\`

### Vercel pricing hint

Edge Functions usually cheaper per invocation. Lightweight routes save cost on Edge.

### Mistakes

- ❌ Edge pe Prisma import — build fail
- ❌ Node-only library + \`runtime = 'edge'\` — error at runtime
- ❌ Sab routes Edge pe daalna — complex routes break
- ❌ Middleware me heavy work — Edge limits tight`,
    example: `// ========== Default Node.js runtime ==========
// app/api/users/route.ts  (no runtime export = 'nodejs')
import { prisma } from '@/lib/db';
import { NextResponse } from 'next/server';

export async function GET() {
  const users = await prisma.user.findMany();   // Prisma — needs Node
  return NextResponse.json(users);
}

// ========== Opt into Edge ==========
// app/api/geo/route.ts
import { NextResponse } from 'next/server';
import { geolocation, ipAddress } from '@vercel/functions';

export const runtime = 'edge';

export async function GET(req: Request) {
  const geo = geolocation(req);
  const ip = ipAddress(req);
  return NextResponse.json({
    ip,
    country: geo.country,
    city: geo.city,
    region: geo.region,
    latency: Date.now(),
  });
}

// ========== Edge streaming AI response ==========
// app/api/chat/route.ts
import { OpenAI } from 'openai';
import { OpenAIStream, StreamingTextResponse } from 'ai';

export const runtime = 'edge';

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export async function POST(req: Request) {
  const { messages } = await req.json();

  const response = await openai.chat.completions.create({
    model: 'gpt-4',
    stream: true,
    messages,
  });

  const stream = OpenAIStream(response);
  return new StreamingTextResponse(stream);
}

// ========== Middleware is Edge by default ==========
// middleware.ts
import { NextRequest, NextResponse } from 'next/server';
import { geolocation } from '@vercel/functions';

export function middleware(req: NextRequest) {
  const { country } = geolocation(req);

  // Country-based routing
  if (country === 'DE' && !req.nextUrl.pathname.startsWith('/de')) {
    return NextResponse.redirect(new URL(\`/de\${req.nextUrl.pathname}\`, req.url));
  }

  // Add header for downstream use
  const res = NextResponse.next();
  res.headers.set('x-country', country ?? '');
  return res;
}

export const config = { matcher: '/((?!_next|api).*)' };

// ========== Edge-compatible packages ==========
// JWT
import * as jose from 'jose';   // ✓ Edge
// NOT jsonwebtoken

// Hashing
import { scrypt, randomBytes } from 'node:crypto';          // ❌ Edge
import { pbkdf2, randomBytes as rb } from '@noble/hashes'; // ✓ Edge
import bcrypt from 'bcryptjs';                              // ✓ Edge (pure JS)

// Database (Edge-compatible)
import { neon } from '@neondatabase/serverless';           // ✓ Edge (HTTP)
import { PlanetScaleDialect } from 'kysely-planetscale';  // ✓ Edge
import { createClient } from '@supabase/supabase-js';      // ✓ Edge

// Session
import { getIronSession } from 'iron-session/edge';  // ✓ (dedicated edge build)

// ========== Checking the runtime at runtime ==========
export async function GET() {
  const isEdge = typeof EdgeRuntime !== 'undefined';
  return Response.json({ runtime: isEdge ? 'edge' : 'nodejs' });
}

// ========== Hybrid — Node by default, Edge for specific routes ==========
// app/
//   api/
//     users/route.ts         → Node (Prisma)
//     geo/route.ts           → Edge (export const runtime = 'edge')
//     webhook/route.ts       → Node (needs crypto for signature verify)
//     stream/route.ts        → Edge (lightweight streaming)

// ========== Page-level runtime ==========
// app/live/page.tsx
export const runtime = 'edge';
export const revalidate = 0;   // no cache

export default async function LiveData() {
  const data = await fetch('https://api.example.com/live').then(r => r.json());
  return <div>Server time: {data.time}</div>;
}

// ========== ❌ WRONG — importing Node module in Edge ==========
// app/api/x/route.ts
export const runtime = 'edge';
import fs from 'node:fs';  // ❌ Build error:
// "The Edge Runtime does not support Node.js 'fs' module."

// ✓ Use fetch instead, or move to Node runtime
export const runtime = 'nodejs';
import fs from 'node:fs';  // ✓

// ========== Vercel limits summary ==========
// Edge Functions:
// - Cold start: <10ms
// - Max duration: 25-30s (depending on plan)
// - Max body: 4 MB
// - Max memory: 128 MB
// - Deployed globally

// Node Serverless Functions:
// - Cold start: 100-500ms
// - Max duration: 10s hobby / 60s pro / 900s enterprise
// - Max body: 4.5 MB (pro: configurable up to 100 MB)
// - Deployed in one region (unless multi-region)
`,
  },
  {
    question: "How do you stream a response from an API route or Server Component in Next.js?",
    difficulty: 'Hard',
    answer: `Streaming lets you send data to the client **progressively**, chunk by chunk, instead of waiting for the full response. Great for AI chat, large data exports, slow upstream APIs.

**Two kinds of streaming in Next.js**:

**A. Server Component / page streaming** via React Suspense:
\`\`\`tsx
// app/page.tsx
import { Suspense } from 'react';

export default function Page() {
  return (
    <>
      <h1>Dashboard</h1>              {/* sent immediately */}
      <Suspense fallback={<div>Loading stats...</div>}>
        <Stats />                      {/* streams in when ready */}
      </Suspense>
      <Suspense fallback={<div>Loading orders...</div>}>
        <Orders />                     {/* streams in when ready */}
      </Suspense>
    </>
  );
}

async function Stats() {
  const data = await slowFetch();  // 2s
  return <div>{data.total}</div>;
}
\`\`\`
- The fast parts appear first; slow parts fill in as their data resolves.
- Uses React 18's \`renderToPipeableStream\` / \`renderToReadableStream\` under the hood.
- No explicit streaming code — just \`<Suspense>\`.

**B. Route Handler streaming** via Web Streams API:
\`\`\`ts
// app/api/stream/route.ts
export const runtime = 'edge';  // or 'nodejs'

export async function GET() {
  const encoder = new TextEncoder();

  const stream = new ReadableStream({
    async start(controller) {
      for (let i = 0; i < 5; i++) {
        controller.enqueue(encoder.encode(\`chunk \${i}\\n\`));
        await new Promise(r => setTimeout(r, 500));
      }
      controller.close();
    },
  });

  return new Response(stream, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Transfer-Encoding': 'chunked',
    },
  });
}
\`\`\`

**Server-Sent Events (SSE)** for real-time updates:
\`\`\`ts
export async function GET() {
  const stream = new ReadableStream({
    async start(controller) {
      const encoder = new TextEncoder();
      for (let i = 0; i < 10; i++) {
        const msg = \`data: \${JSON.stringify({ count: i })}\\n\\n\`;
        controller.enqueue(encoder.encode(msg));
        await new Promise(r => setTimeout(r, 1000));
      }
      controller.close();
    },
  });
  return new Response(stream, {
    headers: {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache',
      'Connection': 'keep-alive',
    },
  });
}
\`\`\`

**AI SDK** streams LLM responses:
\`\`\`ts
import { streamText } from 'ai';
import { openai } from '@ai-sdk/openai';

export async function POST(req: Request) {
  const { messages } = await req.json();
  const result = streamText({ model: openai('gpt-4'), messages });
  return result.toTextStreamResponse();
}
\`\`\`

**Benefits**:
- **TTFB (Time to First Byte)** drops — browser gets *something* fast.
- **User perception** of speed improves.
- **Lower memory** on the server (no need to buffer whole response).

**Caveats**:
- CDN/proxies may buffer unless \`Cache-Control: no-store\` is set.
- Some load balancers close long connections.
- Browser connections per host limited (~6) — many SSE connections = problems.`,
    hinglish: `### Streaming kyun?

Normal response: server pura data ready → ek baar me bhejta. User wait karta.

Streaming: data chunk-by-chunk bhejte ja, user partial dekhta ja. Perception of speed bahut better.

### 2 types

**A. Server Component / page streaming (React Suspense)**
**B. Route Handler streaming (Web Streams API)**

### A. Suspense-based (App Router magic)

\\\`\\\`\\\`jsx
import { Suspense } from 'react';

export default function Page() {
  return (
    <>
      <h1>Dashboard</h1>              {/* first byte, instantly */}
      <Suspense fallback={<Spinner />}>
        <Stats />                      {/* 2s wait, then streams in */}
      </Suspense>
      <Suspense fallback={<Spinner />}>
        <Orders />                     {/* 1s wait, streams in */}
      </Suspense>
    </>
  );
}

async function Stats() {
  const data = await slowApi('stats');   // 2s
  return <StatsUI data={data} />;
}

async function Orders() {
  const data = await slowApi('orders');  // 1s
  return <OrdersUI data={data} />;
}
\\\`\\\`\\\`

**What user sees**:
- 0ms: \`<h1>Dashboard</h1>\` + both spinners
- 1s: Orders appear, Stats still loading
- 2s: Stats appear, done

**Zero streaming code** — React/Next.js handles it with Suspense.

### B. Route Handler streaming

\\\`\\\`\\\`ts
// app/api/stream/route.ts
export const runtime = 'edge';

export async function GET() {
  const encoder = new TextEncoder();

  const stream = new ReadableStream({
    async start(controller) {
      for (let i = 0; i < 5; i++) {
        controller.enqueue(encoder.encode(\`chunk \${i}\\n\`));
        await new Promise(r => setTimeout(r, 500));
      }
      controller.close();
    },
  });

  return new Response(stream, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Transfer-Encoding': 'chunked',
    },
  });
}
\\\`\\\`\\\`

### Server-Sent Events (SSE) — real-time

\\\`\\\`\\\`ts
// app/api/events/route.ts
export const runtime = 'edge';

export async function GET() {
  const encoder = new TextEncoder();
  const stream = new ReadableStream({
    async start(controller) {
      for (let i = 0; i < 100; i++) {
        const msg = \`data: \${JSON.stringify({ count: i, time: Date.now() })}\\n\\n\`;
        controller.enqueue(encoder.encode(msg));
        await new Promise(r => setTimeout(r, 1000));
      }
      controller.close();
    },
  });

  return new Response(stream, {
    headers: {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache',
      'Connection': 'keep-alive',
      'X-Accel-Buffering': 'no',   // nginx — don't buffer
    },
  });
}
\\\`\\\`\\\`

**Client (SSE)**:
\\\`\\\`\\\`jsx
'use client';
useEffect(() => {
  const source = new EventSource('/api/events');
  source.onmessage = (e) => {
    const data = JSON.parse(e.data);
    setCount(data.count);
  };
  return () => source.close();
}, []);
\\\`\\\`\\\`

### AI chat example (Vercel AI SDK)

\\\`\\\`\\\`ts
import { streamText } from 'ai';
import { openai } from '@ai-sdk/openai';

export const runtime = 'edge';

export async function POST(req: Request) {
  const { messages } = await req.json();
  const result = streamText({ model: openai('gpt-4'), messages });
  return result.toTextStreamResponse();
}
\\\`\\\`\\\`

**Client**:
\\\`\\\`\\\`jsx
'use client';
import { useChat } from 'ai/react';

export function Chat() {
  const { messages, input, handleInputChange, handleSubmit } = useChat();
  return (
    <>
      {messages.map(m => <div key={m.id}>{m.content}</div>)}
      <form onSubmit={handleSubmit}>
        <input value={input} onChange={handleInputChange} />
      </form>
    </>
  );
}
\\\`\\\`\\\`

### Benefits

- **TTFB** (Time to First Byte) drop — kuch instantly appear
- **User perception** fast lagta
- **Less memory** — poora data buffer nahi

### Pitfalls

- CDN/proxy buffer kar sakte — \`Cache-Control: no-store\` + \`X-Accel-Buffering: no\`
- Load balancers connection timeout
- Browser max 6 connections per host — bahut SSE open = issue
- Serverless cold start — first chunk delay

### Mistakes

- ❌ \`await\` entire loop before \`controller.enqueue\` — streaming ka point gaya
- ❌ \`Cache-Control: public\` streaming pe — CDN cache saari response
- ❌ Suspense bina loading.tsx — har page pura wait karega
- ❌ SSE close na karna client side — connection leak`,
    example: `// ========== 1. Page-level streaming with Suspense ==========
// app/dashboard/page.tsx
import { Suspense } from 'react';

export default function Dashboard() {
  return (
    <div>
      <h1>Dashboard</h1>

      {/* Appears immediately */}
      <WelcomeBanner />

      {/* Streams in as each data source resolves */}
      <div className="grid grid-cols-2 gap-4">
        <Suspense fallback={<SkeletonCard />}>
          <SalesStats />          {/* 2s DB query */}
        </Suspense>
        <Suspense fallback={<SkeletonCard />}>
          <TopProducts />         {/* 3s external API */}
        </Suspense>
      </div>

      <Suspense fallback={<SkeletonTable />}>
        <RecentOrders />          {/* 1.5s */}
      </Suspense>
    </div>
  );
}

async function SalesStats() {
  const data = await prisma.order.aggregate({ _sum: { total: true } });
  return <div>Total sales: ₹{data._sum.total}</div>;
}

async function TopProducts() {
  const products = await fetch('https://api.example.com/top', {
    next: { revalidate: 300 },
  }).then(r => r.json());
  return <ul>{products.map((p: any) => <li key={p.id}>{p.name}</li>)}</ul>;
}

async function RecentOrders() {
  const orders = await prisma.order.findMany({ take: 10, orderBy: { createdAt: 'desc' } });
  return <table>{/* orders */}</table>;
}

// ========== 2. Basic streaming Route Handler ==========
// app/api/numbers/route.ts
export const runtime = 'edge';

export async function GET() {
  const encoder = new TextEncoder();

  const stream = new ReadableStream({
    async start(controller) {
      for (let i = 1; i <= 10; i++) {
        controller.enqueue(encoder.encode(\`\${i}\\n\`));
        await new Promise(r => setTimeout(r, 300));
      }
      controller.close();
    },
    cancel(reason) {
      console.log('Stream cancelled:', reason);
    },
  });

  return new Response(stream, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'no-store',
      'X-Accel-Buffering': 'no',
    },
  });
}

// ========== 3. JSON streaming (one object per line) ==========
export async function GET() {
  const encoder = new TextEncoder();

  const stream = new ReadableStream({
    async start(controller) {
      for await (const row of db.user.findManyAsStream()) {
        controller.enqueue(encoder.encode(JSON.stringify(row) + '\\n'));
      }
      controller.close();
    },
  });

  return new Response(stream, {
    headers: { 'Content-Type': 'application/x-ndjson' },
  });
}

// ========== 4. SSE for real-time notifications ==========
// app/api/notifications/route.ts
export const runtime = 'edge';

export async function GET(req: Request) {
  const encoder = new TextEncoder();
  let timer: any;

  const stream = new ReadableStream({
    start(controller) {
      const send = (data: unknown) => {
        controller.enqueue(encoder.encode(\`data: \${JSON.stringify(data)}\\n\\n\`));
      };

      send({ type: 'connected', time: Date.now() });

      timer = setInterval(() => {
        send({ type: 'tick', time: Date.now() });
      }, 5000);

      req.signal.addEventListener('abort', () => {
        clearInterval(timer);
        controller.close();
      });
    },
    cancel() {
      clearInterval(timer);
    },
  });

  return new Response(stream, {
    headers: {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache, no-transform',
      'Connection': 'keep-alive',
      'X-Accel-Buffering': 'no',
    },
  });
}

// Client — subscribe
'use client';
import { useEffect, useState } from 'react';

export function NotificationFeed() {
  const [events, setEvents] = useState<any[]>([]);

  useEffect(() => {
    const source = new EventSource('/api/notifications');

    source.onmessage = (e) => {
      setEvents(prev => [...prev, JSON.parse(e.data)]);
    };

    source.onerror = () => {
      source.close();
    };

    return () => source.close();   // important — cleanup
  }, []);

  return <ul>{events.map((e, i) => <li key={i}>{JSON.stringify(e)}</li>)}</ul>;
}

// ========== 5. AI streaming with Vercel AI SDK ==========
// app/api/chat/route.ts
import { streamText, convertToCoreMessages } from 'ai';
import { openai } from '@ai-sdk/openai';

export const runtime = 'edge';
export const maxDuration = 30;

export async function POST(req: Request) {
  const { messages } = await req.json();

  const result = streamText({
    model: openai('gpt-4o'),
    messages: convertToCoreMessages(messages),
    system: 'You are a helpful assistant.',
  });

  return result.toDataStreamResponse();
}

// app/chat/page.tsx
'use client';
import { useChat } from 'ai/react';

export default function Chat() {
  const { messages, input, handleInputChange, handleSubmit, isLoading } = useChat();

  return (
    <div className="flex flex-col max-w-xl mx-auto">
      <div className="flex-1 overflow-auto">
        {messages.map(m => (
          <div key={m.id} className={m.role === 'user' ? 'text-right' : ''}>
            <strong>{m.role}:</strong> {m.content}
          </div>
        ))}
      </div>
      <form onSubmit={handleSubmit}>
        <input value={input} onChange={handleInputChange} disabled={isLoading} />
        <button type="submit" disabled={isLoading}>Send</button>
      </form>
    </div>
  );
}

// ========== 6. Fetch from client and consume stream ==========
async function consumeStream() {
  const res = await fetch('/api/numbers');
  if (!res.body) return;

  const reader = res.body.getReader();
  const decoder = new TextDecoder();
  let done = false;
  let buffer = '';

  while (!done) {
    const { value, done: d } = await reader.read();
    done = d;
    if (value) {
      buffer += decoder.decode(value, { stream: true });
      // process chunks as they arrive
      const lines = buffer.split('\\n');
      buffer = lines.pop() ?? '';
      for (const line of lines) {
        console.log('got:', line);
      }
    }
  }
}
`,
  },
{
    question: "How would you implement rate limiting in a Next.js API?",
    difficulty: 'Medium',
    answer: `**Rate limiting** protects your API from abuse: brute-force logins, scraping, runaway loops, DoS. You limit how many requests a client can make per time window.

**Design choices**:
- **Key** — what identifies "a client"? IP, user id, API key, email, or a combo. Behind a proxy, read \`X-Forwarded-For\`.
- **Algorithm** — fixed window, sliding window, token bucket. Sliding window is most common.
- **Storage** — in-memory (works for single instance only), Redis (horizontal scale), edge KV (Upstash, Cloudflare KV).
- **Response** — \`429 Too Many Requests\` with \`Retry-After\` header.

**Simple middleware with Upstash Ratelimit** (works on Edge):
\`\`\`ts
// middleware.ts
import { Ratelimit } from '@upstash/ratelimit';
import { Redis } from '@upstash/redis';
import { NextResponse, type NextRequest } from 'next/server';

const ratelimit = new Ratelimit({
  redis: Redis.fromEnv(),
  limiter: Ratelimit.slidingWindow(10, '10 s'),  // 10 req per 10s
  analytics: true,
});

export async function middleware(req: NextRequest) {
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0] ?? 'anon';
  const { success, limit, remaining, reset } = await ratelimit.limit(ip);

  if (!success) {
    return NextResponse.json({ error: 'Too many requests' }, {
      status: 429,
      headers: {
        'X-RateLimit-Limit': String(limit),
        'X-RateLimit-Remaining': String(remaining),
        'X-RateLimit-Reset': String(reset),
        'Retry-After': String(Math.ceil((reset - Date.now()) / 1000)),
      },
    });
  }

  return NextResponse.next();
}

export const config = { matcher: '/api/:path*' };
\`\`\`

**Per-user or per-API-key** (inside a route handler):
\`\`\`ts
const session = await auth();
const key = session?.user?.id ?? \`ip:\${ip}\`;
const { success } = await ratelimit.limit(key);
if (!success) return NextResponse.json({ error: '429' }, { status: 429 });
\`\`\`

**Tiered limits** — free users get 10/min, paid get 1000/min:
\`\`\`ts
const limit = plan === 'pro' ? proLimit : freeLimit;
const { success } = await limit.limit(userId);
\`\`\`

**Don't do**: in-memory counters on Vercel — each cold start / region has its own memory. Works locally, fails in prod.

**For expensive endpoints** (sign up, password reset, AI generation), use a stricter limit than general endpoints.

**Beyond rate limit**:
- **Bot detection** (Cloudflare Turnstile, hCaptcha).
- **WAF rules** on your CDN.
- **Monitoring** — alert on sudden spikes.`,
    hinglish: `### Kyun chahiye?

- Brute-force login prevent
- Scraping/bot abuse
- Runaway loops crash na kare
- Fair resource use per user
- DoS mitigation (first layer)

### Design decisions

**Key** — client kaise identify karoge?
- IP address (simplest, but shared IPs/VPN issues)
- User ID (logged-in users)
- API key (external clients)
- Combo (\`userId || ip\`)

**Algorithm** — most common: **sliding window**
- Fixed window: 100 req per minute (boundary bursts possible)
- Sliding window: last 60 seconds me 100 req (smoother)
- Token bucket: burst allowed, refill rate

**Storage** — **Redis** best for distributed
- In-memory: single server only (Vercel pe DON'T)
- Redis: horizontal scale
- Edge KV: Upstash, Cloudflare

### Simple with Upstash Ratelimit

\\\`\\\`\\\`ts
// lib/ratelimit.ts
import { Ratelimit } from '@upstash/ratelimit';
import { Redis } from '@upstash/redis';

export const ratelimit = new Ratelimit({
  redis: Redis.fromEnv(),
  limiter: Ratelimit.slidingWindow(10, '10 s'),  // 10 per 10 sec
  analytics: true,
});
\\\`\\\`\\\`

### Middleware me apply

\\\`\\\`\\\`ts
// middleware.ts
import { ratelimit } from '@/lib/ratelimit';
import { NextResponse, type NextRequest } from 'next/server';

export async function middleware(req: NextRequest) {
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0]
    ?? req.headers.get('x-real-ip')
    ?? 'anon';

  const { success, limit, remaining, reset } = await ratelimit.limit(ip);

  if (!success) {
    return NextResponse.json({ error: 'Too many requests' }, {
      status: 429,
      headers: {
        'X-RateLimit-Limit': String(limit),
        'X-RateLimit-Remaining': String(remaining),
        'X-RateLimit-Reset': String(reset),
        'Retry-After': String(Math.ceil((reset - Date.now()) / 1000)),
      },
    });
  }

  return NextResponse.next();
}

export const config = { matcher: '/api/:path*' };
\\\`\\\`\\\`

### Per-user limit (inside route)

\\\`\\\`\\\`ts
export async function POST(req: Request) {
  const session = await auth();
  const key = session?.user?.id ?? \`ip:\${ip}\`;

  const { success } = await ratelimit.limit(key);
  if (!success) {
    return NextResponse.json({ error: 'Rate limited' }, { status: 429 });
  }

  // process request
}
\\\`\\\`\\\`

### Tiered limits — plan ke hisab se

\\\`\\\`\\\`ts
const freeLimit = new Ratelimit({ redis, limiter: Ratelimit.slidingWindow(10, '1 m') });
const proLimit  = new Ratelimit({ redis, limiter: Ratelimit.slidingWindow(1000, '1 m') });

const limit = user.plan === 'pro' ? proLimit : freeLimit;
const { success } = await limit.limit(user.id);
\\\`\\\`\\\`

### Expensive endpoints — strict

Login/password-reset/AI-generation ke liye tighter limit:

\\\`\\\`\\\`ts
const loginLimit = new Ratelimit({
  redis,
  limiter: Ratelimit.slidingWindow(5, '1 m'),  // only 5 login attempts/min
});
\\\`\\\`\\\`

### Pitfalls

- ❌ In-memory counter Vercel pe — har cold start naya counter
- ❌ Pure IP me — NAT/VPN behind users together block
- ❌ Rate limit response me \`Retry-After\` miss — client chain retry kar sakta
- ❌ Login endpoint pe loose limit — brute force easy
- ❌ Auth after rate check — attacker wasted tumhari Redis calls

### Beyond rate limiting

- **Cloudflare Turnstile / hCaptcha** — bot detection
- **WAF rules** — CDN level block
- **Monitoring** — sudden spike alert
- **IP blocklist** — repeat offenders`,
    example: `// ========== 1. Upstash Redis + Ratelimit ==========
// npm install @upstash/ratelimit @upstash/redis
// .env.local
// UPSTASH_REDIS_REST_URL=https://...
// UPSTASH_REDIS_REST_TOKEN=xxx

// lib/ratelimit.ts
import { Ratelimit } from '@upstash/ratelimit';
import { Redis } from '@upstash/redis';

const redis = Redis.fromEnv();

export const limiters = {
  // General API — generous
  api: new Ratelimit({
    redis,
    limiter: Ratelimit.slidingWindow(100, '1 m'),
    analytics: true,
    prefix: 'rl:api',
  }),

  // Login — strict
  login: new Ratelimit({
    redis,
    limiter: Ratelimit.slidingWindow(5, '1 m'),
    analytics: true,
    prefix: 'rl:login',
  }),

  // AI generation — very strict (expensive)
  ai: new Ratelimit({
    redis,
    limiter: Ratelimit.slidingWindow(20, '1 h'),
    analytics: true,
    prefix: 'rl:ai',
  }),

  // Signup — prevent abuse
  signup: new Ratelimit({
    redis,
    limiter: Ratelimit.slidingWindow(3, '1 h'),
    analytics: true,
    prefix: 'rl:signup',
  }),
};

// ========== 2. Per-route application ==========
// app/api/login/route.ts
import { NextResponse } from 'next/server';
import { limiters } from '@/lib/ratelimit';
import { headers } from 'next/headers';

function getClientIp() {
  const h = headers();
  return h.get('x-forwarded-for')?.split(',')[0].trim()
    ?? h.get('x-real-ip')
    ?? 'anon';
}

export async function POST(req: Request) {
  const ip = getClientIp();
  const { email } = await req.json();

  // Rate limit by BOTH ip and email — defeat enumeration too
  const ipCheck = await limiters.login.limit(\`ip:\${ip}\`);
  if (!ipCheck.success) {
    return rateLimitResponse(ipCheck);
  }

  const emailCheck = await limiters.login.limit(\`email:\${email.toLowerCase()}\`);
  if (!emailCheck.success) {
    return rateLimitResponse(emailCheck);
  }

  // Now verify credentials...
  const user = await verifyCredentials(email, password);
  if (!user) return NextResponse.json({ error: 'Invalid' }, { status: 401 });

  // Issue session
  return NextResponse.json({ ok: true });
}

function rateLimitResponse(result: { limit: number; remaining: number; reset: number }) {
  const retryAfter = Math.ceil((result.reset - Date.now()) / 1000);
  return NextResponse.json(
    { error: \`Too many attempts. Try again in \${retryAfter}s\` },
    {
      status: 429,
      headers: {
        'X-RateLimit-Limit': String(result.limit),
        'X-RateLimit-Remaining': String(result.remaining),
        'X-RateLimit-Reset': String(result.reset),
        'Retry-After': String(retryAfter),
      },
    }
  );
}

// ========== 3. Tiered by plan ==========
// app/api/ai/generate/route.ts
import { auth } from '@/auth';
import { limiters } from '@/lib/ratelimit';
import { Ratelimit } from '@upstash/ratelimit';
import { Redis } from '@upstash/redis';

const PRO_LIMIT = new Ratelimit({
  redis: Redis.fromEnv(),
  limiter: Ratelimit.slidingWindow(500, '1 h'),
  prefix: 'rl:ai:pro',
});

export async function POST(req: Request) {
  const session = await auth();
  if (!session?.user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const limit = session.user.plan === 'pro' ? PRO_LIMIT : limiters.ai;
  const { success, reset } = await limit.limit(session.user.id);

  if (!success) {
    const retryAfter = Math.ceil((reset - Date.now()) / 1000);
    return NextResponse.json(
      { error: 'Quota exceeded', upgrade: session.user.plan === 'free' },
      { status: 429, headers: { 'Retry-After': String(retryAfter) } }
    );
  }

  // Generate...
}

// ========== 4. Middleware-based global ==========
// middleware.ts
import { NextRequest, NextResponse } from 'next/server';
import { limiters } from '@/lib/ratelimit';

export async function middleware(req: NextRequest) {
  // Skip static assets
  if (req.nextUrl.pathname.startsWith('/_next')) return NextResponse.next();

  const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? 'anon';
  const { success, limit, remaining, reset } = await limiters.api.limit(ip);

  const res = success
    ? NextResponse.next()
    : NextResponse.json({ error: 'Too many requests' }, { status: 429 });

  res.headers.set('X-RateLimit-Limit', String(limit));
  res.headers.set('X-RateLimit-Remaining', String(remaining));
  res.headers.set('X-RateLimit-Reset', String(reset));
  return res;
}

export const config = {
  matcher: ['/api/:path*', '/((?!_next|favicon.ico).*)'],
};

// ========== 5. Client gracefully handles 429 ==========
'use client';
async function callApi(url: string, body: any) {
  const res = await fetch(url, {
    method: 'POST',
    body: JSON.stringify(body),
    headers: { 'Content-Type': 'application/json' },
  });

  if (res.status === 429) {
    const retryAfter = Number(res.headers.get('Retry-After') ?? '60');
    const json = await res.json();
    throw new RateLimitError(json.error, retryAfter);
  }

  if (!res.ok) throw new Error('Request failed');
  return res.json();
}

class RateLimitError extends Error {
  constructor(message: string, public retryAfter: number) {
    super(message);
  }
}

// ========== 6. In-memory for local dev / single-instance ==========
// (DON'T use in production serverless — memory not shared)
const hits = new Map<string, { count: number; windowStart: number }>();

function simpleRateLimit(key: string, limit: number, windowMs: number) {
  const now = Date.now();
  const entry = hits.get(key);

  if (!entry || now - entry.windowStart > windowMs) {
    hits.set(key, { count: 1, windowStart: now });
    return { success: true, remaining: limit - 1 };
  }

  entry.count++;
  return {
    success: entry.count <= limit,
    remaining: Math.max(0, limit - entry.count),
  };
}

// Cleanup — prevent memory leak
setInterval(() => {
  const now = Date.now();
  for (const [k, v] of hits) {
    if (now - v.windowStart > 60_000) hits.delete(k);
  }
}, 60_000);

// ========== Alternative — Vercel KV ==========
// npm install @vercel/kv
// import { kv } from '@vercel/kv';
// Similar pattern, Vercel-native
`,
  },
  {
    question: "What are parallel routes (@slot) in the App Router, and when would you use them?",
    difficulty: 'Hard',
    answer: `**Parallel routes** let a single layout render **multiple pages in parallel**, each in its own named "slot", with independent loading/error states. The syntax is a folder prefixed with \`@\` — \`@sidebar\`, \`@team\`, \`@chat\`.

**Basic shape**:
\`\`\`
app/
  layout.tsx          ← receives children + each @slot as props
  page.tsx            → children
  @analytics/
    page.tsx          → slot 1
  @team/
    page.tsx          → slot 2
\`\`\`

\`\`\`tsx
// app/layout.tsx
export default function Layout({
  children,
  analytics,
  team,
}: {
  children: React.ReactNode;
  analytics: React.ReactNode;
  team: React.ReactNode;
}) {
  return (
    <div className="grid grid-cols-3">
      <div>{children}</div>
      <aside>{analytics}</aside>
      <aside>{team}</aside>
    </div>
  );
}
\`\`\`

Each slot has its own **loading, error, and sub-routes** — so complex dashboards don't block each other.

**Use cases**:
1. **Dashboards** — stats, chart, team list, notifications, each loads and errors independently.
2. **Modals** — intercept a route and render over current UI (combined with intercepting routes).
3. **Conditional rendering** — show one of two views (admin vs user) at the same path.
4. **Split views** — email list on left + preview on right, both nav-aware.

**default.tsx** — fallback when no slot has a matching page:
\`\`\`tsx
// @modal/default.tsx
export default function Default() { return null; }
\`\`\`
Without this, navigating away from the slot's route causes 404s inside the slot.

**Example — modal via parallel + intercepting**:
\`\`\`
app/
  layout.tsx          ← renders children + modal
  page.tsx
  photos/[id]/page.tsx       → /photos/123 (full page)
  @modal/
    default.tsx
    (.)photos/[id]/page.tsx  → intercepts /photos/123 as a modal
\`\`\`
Clicking a photo card opens a modal; refreshing shows the full page.

**Benefits**:
- Each slot's loading/error is independent → no "whole dashboard waits for the slow widget".
- Conditional UI based on state without re-architecture.
- Better separation of concerns.

**Downsides**:
- Mental model is unusual — team ramp-up takes time.
- Debugging URL + slot interactions is tricky.
- Not every use case needs it — often simple components suffice.`,
    hinglish: `### Idea

Normal route me ek layout + ek page (\`children\`). Parallel routes me ek layout multiple pages ko **side-by-side** render kar sakta hai, har ek apna slot ("named child").

Folder prefix \`@\` se — \`@analytics\`, \`@team\`.

### Structure

\\\`\\\`\\\`
app/
  layout.tsx          ← children + slots receive karta hai
  page.tsx            → 'children' slot
  @analytics/
    page.tsx          → 'analytics' slot
  @team/
    page.tsx          → 'team' slot
\\\`\\\`\\\`

### Layout me receive

\\\`\\\`\\\`jsx
// app/layout.tsx
export default function Layout({
  children,
  analytics,
  team,
}: {
  children: React.ReactNode;
  analytics: React.ReactNode;
  team: React.ReactNode;
}) {
  return (
    <div className="grid grid-cols-3 gap-4">
      <main>{children}</main>
      <aside>{analytics}</aside>
      <aside>{team}</aside>
    </div>
  );
}
\\\`\\\`\\\`

Har slot ki apni **loading.tsx**, **error.tsx**, sub-routes. Independent.

### Use case 1 — Dashboard

Dashboard me stats, chart, team, notifications — har ek apni speed se load ho, ek slow ho to baaki na rukein.

\\\`\\\`\\\`
app/dashboard/
  layout.tsx
  @stats/page.tsx + loading.tsx
  @chart/page.tsx + loading.tsx
  @team/page.tsx + loading.tsx
  page.tsx    (default children)
\\\`\\\`\\\`

### Use case 2 — Modal (with intercepting routes)

\\\`\\\`\\\`
app/
  layout.tsx
  page.tsx
  photos/
    [id]/page.tsx    → /photos/123 full page
  @modal/
    default.tsx      → returns null
    (.)photos/
      [id]/page.tsx  → intercepts /photos/123 as modal
\\\`\\\`\\\`

User click photo → modal khulta hai. Refresh → full page dikhti. URL same.

### \`default.tsx\` — important

Slot ke paas default page nahi to Next.js nahi jaanta kya render kare → 404. \`default.tsx\` fallback hai.

\\\`\\\`\\\`jsx
// @modal/default.tsx
export default function Default() {
  return null;   // render nothing when not matched
}
\\\`\\\`\\\`

### Use case 3 — Conditional (admin vs user view)

\\\`\\\`\\\`jsx
// app/@admin/page.tsx — only renders when user is admin
import { auth } from '@/auth';
export default async function AdminView() {
  const session = await auth();
  if (session?.user?.role !== 'admin') return null;
  return <AdminDashboard />;
}

// app/@user/page.tsx
export default function UserView() { return <UserDashboard />; }
\\\`\\\`\\\`

### Benefits

- Har slot independent loading/error — slow widget baki nahi rokta
- Conditional UI without big refactor
- Separation of concerns

### Drawbacks

- Mental model unusual — team ramp-up tough
- URL + slot interactions debug hard
- Simple cases me overkill — regular component enough

### Mistakes

- ❌ \`default.tsx\` miss karna — 404s when slot no match
- ❌ Har chhoti cheez parallel route — complexity bina reason
- ❌ Slot content me global state use karna — timing issues
- ❌ Modal pattern bina intercepting routes — refresh pe modal ki jagah empty`,
    example: `// ========== 1. Dashboard with independent sections ==========
// File tree:
// app/dashboard/
//   layout.tsx
//   page.tsx
//   @stats/
//     page.tsx
//     loading.tsx
//   @chart/
//     page.tsx
//     loading.tsx
//     error.tsx
//   @notifications/
//     page.tsx
//     loading.tsx

// app/dashboard/layout.tsx
export default function DashboardLayout({
  children,
  stats,
  chart,
  notifications,
}: {
  children: React.ReactNode;
  stats: React.ReactNode;
  chart: React.ReactNode;
  notifications: React.ReactNode;
}) {
  return (
    <div className="dashboard-grid">
      <header>Dashboard</header>
      <main>{children}</main>
      <section className="stats">{stats}</section>
      <section className="chart">{chart}</section>
      <aside className="notifications">{notifications}</aside>
    </div>
  );
}

// app/dashboard/@stats/page.tsx (Server Component)
async function fetchStats() {
  const res = await fetch('https://api.example.com/stats', { next: { revalidate: 60 } });
  return res.json();
}

export default async function Stats() {
  const stats = await fetchStats();   // 1s
  return (
    <div>
      <h3>Overview</h3>
      <p>Users: {stats.users}</p>
      <p>Revenue: ₹{stats.revenue}</p>
    </div>
  );
}

// app/dashboard/@stats/loading.tsx
export default function Loading() {
  return <div className="skeleton">Loading stats...</div>;
}

// app/dashboard/@chart/page.tsx
async function fetchChartData() {
  const res = await fetch('https://api.example.com/chart', { next: { revalidate: 300 } });
  return res.json();
}

export default async function Chart() {
  const data = await fetchChartData();   // 3s slow
  return <ChartComponent data={data} />;
}

// app/dashboard/@chart/error.tsx
'use client';
export default function Error({ error, reset }: { error: Error; reset: () => void }) {
  return (
    <div className="error">
      <p>Chart failed: {error.message}</p>
      <button onClick={reset}>Retry</button>
    </div>
  );
}

// app/dashboard/@notifications/page.tsx
export default async function Notifications() {
  const notifs = await fetch('/api/notifications', { cache: 'no-store' }).then(r => r.json());
  return <ul>{notifs.map((n: any) => <li key={n.id}>{n.text}</li>)}</ul>;
}

// ========== 2. Modal via parallel + intercepting routes ==========
// File tree:
// app/
//   layout.tsx           ← renders children + modal
//   page.tsx
//   photos/
//     [id]/page.tsx      → /photos/123 full page (direct link)
//   @modal/
//     default.tsx        → returns null
//     (.)photos/
//       [id]/page.tsx    → intercepts /photos/123 from client-side nav

// app/layout.tsx
export default function RootLayout({
  children,
  modal,
}: {
  children: React.ReactNode;
  modal: React.ReactNode;
}) {
  return (
    <html>
      <body>
        {children}
        {modal}
        <div id="modal-root" />
      </body>
    </html>
  );
}

// app/@modal/default.tsx
export default function Default() {
  return null;
}

// app/@modal/(.)photos/[id]/page.tsx (intercepted — renders in modal)
import { PhotoModal } from './PhotoModal';

export default async function Page({ params }: { params: { id: string } }) {
  const photo = await db.photo.findUnique({ where: { id: params.id } });
  return <PhotoModal photo={photo!} />;
}

// app/@modal/(.)photos/[id]/PhotoModal.tsx
'use client';
import { useRouter } from 'next/navigation';
import { createPortal } from 'react-dom';
import { useEffect, useState } from 'react';

export function PhotoModal({ photo }: { photo: any }) {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  return createPortal(
    <div className="backdrop" onClick={() => router.back()}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <h2>{photo.title}</h2>
        <img src={photo.url} alt="" />
        <button onClick={() => router.back()}>Close</button>
      </div>
    </div>,
    document.getElementById('modal-root')!
  );
}

// app/photos/[id]/page.tsx (full page when accessed directly or refreshed)
import { notFound } from 'next/navigation';

export default async function Photo({ params }: { params: { id: string } }) {
  const photo = await db.photo.findUnique({ where: { id: params.id } });
  if (!photo) notFound();
  return (
    <main>
      <h1>{photo.title}</h1>
      <img src={photo.url} alt="" />
    </main>
  );
}

// ========== 3. Conditional slot based on auth ==========
// File tree:
// app/
//   layout.tsx
//   @admin/page.tsx      ← shown only when admin
//   @user/page.tsx       ← shown only when not admin

// app/layout.tsx
import { auth } from '@/auth';

export default async function Layout({
  children,
  admin,
  user,
}: any) {
  const session = await auth();
  const isAdmin = session?.user?.role === 'admin';

  return (
    <html><body>
      {children}
      {isAdmin ? admin : user}
    </body></html>
  );
}

// ========== 4. Split view — email client ==========
// app/mail/
//   layout.tsx
//   @list/page.tsx
//   @preview/
//     default.tsx
//     [id]/page.tsx

// app/mail/layout.tsx
export default function MailLayout({
  list,
  preview,
}: {
  list: React.ReactNode;
  preview: React.ReactNode;
}) {
  return (
    <div className="flex h-screen">
      <div className="w-1/3 border-r">{list}</div>
      <div className="flex-1">{preview}</div>
    </div>
  );
}

// app/mail/@preview/default.tsx
export default function NoSelection() {
  return <div className="p-6 text-gray-500">Select an email to view</div>;
}

// app/mail/@preview/[id]/page.tsx
export default async function Preview({ params }: { params: { id: string } }) {
  const email = await db.email.findUnique({ where: { id: params.id } });
  return <EmailView email={email!} />;
}
`,
  },
  {
    question: "What are intercepting routes in the App Router, and when would you use them?",
    difficulty: 'Hard',
    answer: `**Intercepting routes** let you **render a different UI for a route depending on how the user got there**. Clicking a link soft-navigates into an "intercepted" version; a hard reload or direct visit shows the full page.

**The classic use case**: showing a photo/profile/card as a **modal overlay** when clicked from a grid, but as a **full page** when visited directly.

**Syntax** — prefix the folder name:
- \`(.)segment\` — same level
- \`(..)segment\` — one level up
- \`(..)(..)segment\` — two levels up
- \`(...)segment\` — from the root

**Example — photo modal**:
\`\`\`
app/
  layout.tsx
  photos/
    page.tsx           → /photos (grid)
    [id]/page.tsx      → /photos/123 (full page)
  @modal/
    default.tsx
    (.)photos/
      [id]/page.tsx    → intercepts /photos/123 from client-nav → modal
\`\`\`

**Flow**:
1. User at \`/photos\` clicks a photo \`<Link href="/photos/123">\`.
2. Next.js intercepts → renders \`@modal/(.)photos/[id]/page.tsx\` **over** \`/photos\`. URL updates to \`/photos/123\`.
3. User closes modal (\`router.back()\`) → back to \`/photos\`.
4. User refreshes while URL is \`/photos/123\` → intercept doesn't apply → \`photos/[id]/page.tsx\` renders the full page.

This gives you the best of both: a snappy modal UX **and** a shareable, bookmarkable URL that renders meaningful content.

**Other uses**:
- Login form as a modal when triggered from a navbar link, but a full page when deep-linked.
- Quick-view product cards with full product pages behind the same URL.
- Edit dialogs that have proper pages too.

**Combined with parallel routes (\`@modal\`)** — parallel routes provide the "slot" to render the intercepted UI without taking over the main \`<main>\`.

**Caveats**:
- Only intercepts **client-side navigations** — direct URL / refresh falls through to the full page.
- Needs a \`default.tsx\` in the parallel slot.
- Can be confusing to debug — test both soft nav and refresh.
- Overuse clutters the file tree — use sparingly.`,
    hinglish: `### Idea

Normal routes me ek URL = ek page. Intercepting routes: **same URL, different UI** depending on **kaise aaye ho**.

- **Link click karke** aaye → intercepted version (e.g., modal)
- **Direct URL hit / refresh** → full page

Best for **modal that has a shareable URL**.

### Syntax

Folder naam ke aage:
- \`(.)segment\` — same level pe
- \`(..)segment\` — ek level upar
- \`(..)(..)segment\` — do levels upar
- \`(...)segment\` — root se

### Classic example — photo modal

\\\`\\\`\\\`
app/
  layout.tsx
  photos/
    page.tsx            → /photos (grid)
    [id]/page.tsx       → /photos/123 (FULL page)
  @modal/
    default.tsx
    (.)photos/
      [id]/page.tsx     → intercepts /photos/123 as MODAL (from client nav)
\\\`\\\`\\\`

**Flow**:
1. User \`/photos\` pe hai, photo card click
2. Link \`/photos/123\` pe — Next.js dekhta "client nav hai" → intercept
3. \`@modal/(.)photos/[id]/page.tsx\` modal me render
4. URL \`/photos/123\` update (shareable, browser back works)
5. Modal close → back to \`/photos\`
6. User refresh karega to → intercept apply nahi → \`photos/[id]/page.tsx\` full page

Best of both: modal UX + proper URL.

### Combined with parallel routes

Modal content kahan render ho? Parallel route slot me (\`@modal\`).

\\\`\\\`\\\`jsx
// app/layout.tsx
export default function Layout({ children, modal }) {
  return (
    <html><body>
      {children}
      {modal}   {/* modal slot */}
      <div id="modal-root" />
    </body></html>
  );
}
\\\`\\\`\\\`

### Other use cases

**Login modal**:
\\\`\\\`\\\`
app/
  login/page.tsx                → /login full page
  @modal/
    (.)login/page.tsx           → login as modal
\\\`\\\`\\\`

**Edit dialog**:
\\\`\\\`\\\`
app/
  posts/[id]/edit/page.tsx      → /posts/5/edit full page
  @modal/
    (.)posts/[id]/edit/page.tsx → edit modal from post detail
\\\`\\\`\\\`

**Product quick-view**:
\\\`\\\`\\\`
app/
  products/[id]/page.tsx        → /products/5 full page
  @modal/
    (.)products/[id]/page.tsx   → quick-view modal
\\\`\\\`\\\`

### \`default.tsx\` zaroori hai

Parallel slot me jab koi match nahi — Next.js 404 kar sakta hai without default.

\\\`\\\`\\\`jsx
// @modal/default.tsx
export default function Default() { return null; }
\\\`\\\`\\\`

### Caveats

- **Sirf client-side nav intercept** — refresh pe full page dikhti (ye feature hai, bug nahi)
- **\`default.tsx\` miss** → 404 in slot
- Debug tough — dono scenarios test karo (soft nav + refresh)
- Overuse se file tree complicated

### Mistakes

- ❌ Full page version nahi banana — refresh pe sirf 404
- ❌ Modal me \`useRouter().back()\` ki jagah \`push('/photos')\` — history break
- ❌ Modal content me heavy work — intercept slow
- ❌ Intercept folder galat level pe — \`(.)\` vs \`(..)\` confuse`,
    example: `// ========== Full example: photo gallery with modal ==========
// File tree:
// app/
//   layout.tsx
//   page.tsx                      → /
//   photos/
//     page.tsx                    → /photos (grid)
//     [id]/page.tsx               → /photos/:id (full page)
//   @modal/
//     default.tsx                 → returns null
//     (.)photos/
//       [id]/page.tsx             → intercepts /photos/:id (modal)

// app/layout.tsx
export default function RootLayout({
  children,
  modal,
}: {
  children: React.ReactNode;
  modal: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        {children}
        {modal}
        <div id="modal-root" />
      </body>
    </html>
  );
}

// app/@modal/default.tsx
export default function Default() {
  return null;
}

// app/photos/page.tsx (grid)
import Link from 'next/link';
import Image from 'next/image';

const photos = [
  { id: '1', title: 'Beach', url: '/photos/1.jpg' },
  { id: '2', title: 'Mountain', url: '/photos/2.jpg' },
  { id: '3', title: 'City', url: '/photos/3.jpg' },
];

export default function PhotosGrid() {
  return (
    <main>
      <h1>Gallery</h1>
      <div className="grid grid-cols-3 gap-4">
        {photos.map(p => (
          <Link key={p.id} href={\`/photos/\${p.id}\`}>
            <Image src={p.url} alt={p.title} width={300} height={200} />
            <p>{p.title}</p>
          </Link>
        ))}
      </div>
    </main>
  );
}

// app/photos/[id]/page.tsx (FULL page — on refresh or direct nav)
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';

const photos = [
  { id: '1', title: 'Beach', url: '/photos/1.jpg', desc: 'A beautiful beach' },
  // ...
];

export default function PhotoPage({ params }: { params: { id: string } }) {
  const photo = photos.find(p => p.id === params.id);
  if (!photo) notFound();

  return (
    <main className="max-w-3xl mx-auto">
      <Link href="/photos">← Back to gallery</Link>
      <h1>{photo.title}</h1>
      <Image src={photo.url} alt={photo.title} width={1200} height={800} />
      <p>{photo.desc}</p>
    </main>
  );
}

// app/@modal/(.)photos/[id]/page.tsx (INTERCEPTED — as modal)
import { Modal } from './Modal';
import Image from 'next/image';

export default function PhotoModal({ params }: { params: { id: string } }) {
  const photo = photos.find(p => p.id === params.id);
  if (!photo) return null;

  return (
    <Modal>
      <h2>{photo.title}</h2>
      <Image src={photo.url} alt={photo.title} width={800} height={600} />
      <p>{photo.desc}</p>
    </Modal>
  );
}

// app/@modal/(.)photos/[id]/Modal.tsx
'use client';
import { useRouter } from 'next/navigation';
import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';

export function Modal({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    ref.current?.showModal();
  }, []);

  function onDismiss() {
    router.back();
  }

  if (typeof window === 'undefined') return null;

  return createPortal(
    <div className="backdrop" onClick={onDismiss}>
      <dialog ref={ref} className="modal" onClick={e => e.stopPropagation()}>
        <button onClick={onDismiss} aria-label="Close">×</button>
        {children}
      </dialog>
    </div>,
    document.getElementById('modal-root')!
  );
}

// ========== Login modal example ==========
// app/
//   login/page.tsx                → /login (full page)
//   @modal/
//     (.)login/page.tsx           → intercepts to modal from header "Sign in" link

// app/@modal/(.)login/page.tsx
import { Modal } from '@/components/Modal';
import { LoginForm } from '@/components/LoginForm';

export default function LoginModal() {
  return (
    <Modal>
      <h2>Sign in</h2>
      <LoginForm />
    </Modal>
  );
}

// ========== Levels explained ==========
// app/
//   feed/
//     page.tsx
//     @modal/
//       default.tsx
//       (.)post/[id]/page.tsx     → Intercepts /feed/post/:id    (same level)
//       (..)profile/[id]/page.tsx → Intercepts /profile/:id      (one level up)
//       (..)(..)login/page.tsx    → Intercepts /login            (two up — won't work in practice; just for illustration)
//       (...)search/page.tsx      → Intercepts /search           (from root)

// ========== ❌ Common pitfall — no default.tsx ==========
// app/
//   @modal/
//     (.)photos/[id]/page.tsx   ← intercept exists
//   layout.tsx                  ← reads modal slot
//
// Visit /photos (no :id matching @modal) → React can't render modal slot → error/404
// Fix: add app/@modal/default.tsx that returns null

// ========== Testing checklist ==========
// 1. From /photos, click a card → opens modal (intercept works)
// 2. Close modal → back on /photos (browser history correct)
// 3. In modal, refresh page → full page renders (fallback works)
// 4. Direct visit /photos/3 → full page
// 5. Browser forward/back → modal re-opens/closes correctly
`,
  },
  {
    question: "How do you generate a sitemap.xml in a Next.js App Router project?",
    difficulty: 'Medium',
    answer: `The App Router has a dedicated **\`sitemap.ts\`** file convention at the root of \`app/\`. Export a default function that returns an array of \`{ url, lastModified, changeFrequency, priority }\` entries. Next.js serves it at \`/sitemap.xml\`.

**Basic static sitemap**:
\`\`\`ts
// app/sitemap.ts
import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://example.com';
  return [
    { url: base,              lastModified: new Date(), changeFrequency: 'daily',   priority: 1 },
    { url: \`\${base}/about\`,   lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: \`\${base}/pricing\`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
  ];
}
\`\`\`

**Dynamic — pull from DB/CMS**:
\`\`\`ts
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = 'https://example.com';

  const posts = await prisma.post.findMany({
    where: { published: true },
    select: { slug: true, updatedAt: true },
  });
  const products = await prisma.product.findMany({ select: { slug: true, updatedAt: true } });

  return [
    { url: base,        lastModified: new Date(), priority: 1 },
    { url: \`\${base}/blog\`, lastModified: new Date(), priority: 0.9 },
    ...posts.map(p => ({
      url: \`\${base}/blog/\${p.slug}\`,
      lastModified: p.updatedAt,
      changeFrequency: 'weekly' as const,
      priority: 0.7,
    })),
    ...products.map(p => ({
      url: \`\${base}/products/\${p.slug}\`,
      lastModified: p.updatedAt,
      priority: 0.6,
    })),
  ];
}
\`\`\`

**Multiple sitemaps** — for large sites (> 50,000 URLs), split into several sitemap files:
\`\`\`ts
// app/sitemap.ts (sitemap index)
export async function generateSitemaps() {
  const totalPosts = await prisma.post.count();
  const perSitemap = 50_000;
  return Array.from({ length: Math.ceil(totalPosts / perSitemap) }, (_, i) => ({ id: i }));
}

export default async function sitemap({ id }: { id: number }): Promise<MetadataRoute.Sitemap> {
  const start = id * 50_000;
  const posts = await prisma.post.findMany({ skip: start, take: 50_000, select: { slug: true, updatedAt: true } });
  return posts.map(p => ({ url: \`https://example.com/blog/\${p.slug}\`, lastModified: p.updatedAt }));
}
\`\`\`

**Pages Router**: create \`pages/sitemap.xml.tsx\` with \`getServerSideProps\` that returns raw XML.

**Register with search engines** — submit sitemap URL in Google Search Console, Bing Webmaster Tools. Also reference it in \`robots.txt\`.

**Common pitfalls**:
- Don't include private pages (dashboard, admin).
- Use real URLs (your production domain), not relative.
- Respect the 50,000-URL / 50 MB per-sitemap limit; split if larger.
- Dates must be \`Date\` or ISO strings.`,
    hinglish: `### App Router me \`sitemap.ts\` file

\`app/\` root me \`sitemap.ts\` banao — default export function jo array return kare. Next.js automatic \`/sitemap.xml\` serve karega.

### Static

\\\`\\\`\\\`ts
// app/sitemap.ts
import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://example.com';
  return [
    { url: base,              lastModified: new Date(), changeFrequency: 'daily',   priority: 1 },
    { url: \`\${base}/about\`,   lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: \`\${base}/blog\`,    lastModified: new Date(), changeFrequency: 'weekly',  priority: 0.9 },
  ];
}
\\\`\\\`\\\`

### Dynamic — DB/CMS se

\\\`\\\`\\\`ts
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = 'https://example.com';

  const posts = await prisma.post.findMany({
    where: { published: true },
    select: { slug: true, updatedAt: true },
  });

  const staticPages: MetadataRoute.Sitemap = [
    { url: base,              lastModified: new Date(), priority: 1 },
    { url: \`\${base}/about\`,   lastModified: new Date(), priority: 0.8 },
    { url: \`\${base}/pricing\`, lastModified: new Date(), priority: 0.8 },
    { url: \`\${base}/blog\`,    lastModified: new Date(), priority: 0.9 },
  ];

  const postUrls: MetadataRoute.Sitemap = posts.map(p => ({
    url: \`\${base}/blog/\${p.slug}\`,
    lastModified: p.updatedAt,
    changeFrequency: 'weekly',
    priority: 0.7,
  }));

  return [...staticPages, ...postUrls];
}
\\\`\\\`\\\`

### 50,000+ URLs — split sitemaps

\\\`\\\`\\\`ts
// app/sitemap.ts
export async function generateSitemaps() {
  const total = await prisma.post.count();
  const per = 50_000;
  return Array.from({ length: Math.ceil(total / per) }, (_, i) => ({ id: i }));
}

export default async function sitemap({ id }: { id: number }): Promise<MetadataRoute.Sitemap> {
  const start = id * 50_000;
  const posts = await prisma.post.findMany({ skip: start, take: 50_000 });
  return posts.map(p => ({
    url: \`https://example.com/blog/\${p.slug}\`,
    lastModified: p.updatedAt,
  }));
}
\\\`\\\`\\\`

URLs: \`/sitemap/0.xml\`, \`/sitemap/1.xml\`, etc.

### Pages Router

\\\`\\\`\\\`tsx
// pages/sitemap.xml.tsx
export async function getServerSideProps({ res }) {
  const posts = await getAllPosts();
  res.setHeader('Content-Type', 'text/xml');
  res.write(generateXml(posts));
  res.end();
  return { props: {} };
}
export default function Sitemap() { return null; }
\\\`\\\`\\\`

### Register with search engines

1. **Google Search Console** → Sitemaps → submit \`https://example.com/sitemap.xml\`
2. **Bing Webmaster Tools** → similar
3. \`robots.txt\` me reference:
\\\`\\\`\\\`
Sitemap: https://example.com/sitemap.xml
\\\`\\\`\\\`

### Mistakes

- ❌ Private URLs include karna (dashboard, admin) — SEO polluted
- ❌ Relative URLs — Google expects absolute
- ❌ 50,000+ URLs ek file me — limit violation, ignored
- ❌ \`Date\` object ki jagah string — format issues
- ❌ Dev me check karke bhul jaana prod domain — localhost URLs sitemap me`,
    example: `// ========== 1. Basic static sitemap ==========
// app/sitemap.ts
import type { MetadataRoute } from 'next';

const BASE = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://example.com';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    {
      url: BASE,
      lastModified: now,
      changeFrequency: 'daily',
      priority: 1,
    },
    {
      url: \`\${BASE}/about\`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: \`\${BASE}/pricing\`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: \`\${BASE}/blog\`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: \`\${BASE}/contact\`,
      lastModified: now,
      changeFrequency: 'yearly',
      priority: 0.5,
    },
  ];
}

// ========== 2. Dynamic — blog + product pages ==========
// app/sitemap.ts
import type { MetadataRoute } from 'next';
import { prisma } from '@/lib/db';

const BASE = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://example.com';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [posts, products, categories] = await Promise.all([
    prisma.post.findMany({
      where: { published: true },
      select: { slug: true, updatedAt: true },
    }),
    prisma.product.findMany({
      where: { active: true },
      select: { slug: true, updatedAt: true },
    }),
    prisma.category.findMany({ select: { slug: true, updatedAt: true } }),
  ]);

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: BASE, lastModified: new Date(), changeFrequency: 'daily', priority: 1 },
    { url: \`\${BASE}/about\`, lastModified: new Date(), priority: 0.8 },
    { url: \`\${BASE}/pricing\`, lastModified: new Date(), priority: 0.9 },
    { url: \`\${BASE}/blog\`, lastModified: new Date(), priority: 0.9 },
    { url: \`\${BASE}/shop\`, lastModified: new Date(), priority: 0.9 },
  ];

  const blogUrls: MetadataRoute.Sitemap = posts.map(p => ({
    url: \`\${BASE}/blog/\${p.slug}\`,
    lastModified: p.updatedAt,
    changeFrequency: 'weekly',
    priority: 0.7,
  }));

  const productUrls: MetadataRoute.Sitemap = products.map(p => ({
    url: \`\${BASE}/products/\${p.slug}\`,
    lastModified: p.updatedAt,
    changeFrequency: 'daily',
    priority: 0.6,
  }));

  const categoryUrls: MetadataRoute.Sitemap = categories.map(c => ({
    url: \`\${BASE}/shop/\${c.slug}\`,
    lastModified: c.updatedAt,
    changeFrequency: 'weekly',
    priority: 0.5,
  }));

  return [...staticRoutes, ...blogUrls, ...productUrls, ...categoryUrls];
}

// ========== 3. Split sitemaps for >50k URLs ==========
// app/sitemap.ts
import type { MetadataRoute } from 'next';
import { prisma } from '@/lib/db';

const PER_SITEMAP = 50_000;
const BASE = 'https://example.com';

export async function generateSitemaps() {
  const total = await prisma.product.count({ where: { active: true } });
  const count = Math.ceil(total / PER_SITEMAP);
  return Array.from({ length: count }, (_, i) => ({ id: i }));
}

export default async function sitemap({ id }: { id: number }): Promise<MetadataRoute.Sitemap> {
  const products = await prisma.product.findMany({
    where: { active: true },
    select: { slug: true, updatedAt: true },
    orderBy: { id: 'asc' },
    skip: id * PER_SITEMAP,
    take: PER_SITEMAP,
  });

  return products.map(p => ({
    url: \`\${BASE}/products/\${p.slug}\`,
    lastModified: p.updatedAt,
  }));
}
// Output: /sitemap/0.xml, /sitemap/1.xml, /sitemap/2.xml
// And /sitemap.xml (sitemap index) listing them all

// ========== 4. Pages Router equivalent ==========
// pages/sitemap.xml.tsx
import { GetServerSideProps } from 'next';

function generateXml(items: { url: string; lastmod: string }[]) {
  return \`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  \${items.map(i => \`<url><loc>\${i.url}</loc><lastmod>\${i.lastmod}</lastmod></url>\`).join('\\n  ')}
</urlset>\`;
}

export const getServerSideProps: GetServerSideProps = async ({ res }) => {
  const posts = await getAllPosts();
  const xml = generateXml([
    { url: 'https://example.com', lastmod: new Date().toISOString() },
    ...posts.map(p => ({
      url: \`https://example.com/blog/\${p.slug}\`,
      lastmod: p.updatedAt.toISOString(),
    })),
  ]);
  res.setHeader('Content-Type', 'text/xml');
  res.write(xml);
  res.end();
  return { props: {} };
};

export default function Sitemap() { return null; }

// ========== 5. Alternative — sitemap ONLY of indexable URLs ==========
// Exclude noindex pages, drafts, admin
import type { MetadataRoute } from 'next';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const indexable = await prisma.post.findMany({
    where: {
      published: true,
      robots: 'index',           // custom field
    },
    select: { slug: true, updatedAt: true },
  });
  return indexable.map(p => ({
    url: \`https://example.com/blog/\${p.slug}\`,
    lastModified: p.updatedAt,
  }));
}
`,
  },
  {
    question: "How do you set up robots.txt and canonical URLs in Next.js?",
    difficulty: 'Easy',
    answer: `**robots.txt** tells search-engine crawlers which paths they may crawl. **Canonical URLs** tell them which URL is the authoritative version of a page (prevents duplicate-content penalties when the same content is accessible via multiple URLs).

**robots.txt (App Router)** — create \`app/robots.ts\`:
\`\`\`ts
// app/robots.ts
import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  const base = 'https://example.com';
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/admin/', '/api/', '/dashboard/'],
      },
      {
        userAgent: 'GPTBot',       // disallow a specific crawler
        disallow: '/',
      },
    ],
    sitemap: \`\${base}/sitemap.xml\`,
    host: base,
  };
}
\`\`\`

Served at \`/robots.txt\`.

**Alternative** — put a static \`robots.txt\` in \`public/\`:
\`\`\`
# public/robots.txt
User-agent: *
Allow: /
Disallow: /admin/
Sitemap: https://example.com/sitemap.xml
\`\`\`

**Canonical URL** — set with the Metadata API on each page:
\`\`\`ts
// app/blog/[slug]/page.tsx
export async function generateMetadata({ params }) {
  const post = await getPost(params.slug);
  return {
    title: post.title,
    alternates: {
      canonical: \`https://example.com/blog/\${params.slug}\`,
      languages: {
        en: \`https://example.com/en/blog/\${params.slug}\`,
        fr: \`https://example.com/fr/blog/\${params.slug}\`,
        'x-default': \`https://example.com/blog/\${params.slug}\`,
      },
    },
  };
}
\`\`\`

Renders as \`<link rel="canonical" href="..." />\` in \`<head>\`.

**When canonicals matter**:
- Same page reachable via multiple URLs (trailing slash, query strings, UTM params).
- Localized versions of the same content.
- Product pages with filter/sort params.
- Paginated content.

**Root defaults** in \`app/layout.tsx\`:
\`\`\`ts
import type { Metadata } from 'next';

export const metadata: Metadata = {
  metadataBase: new URL('https://example.com'),
  alternates: { canonical: '/' },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large' },
  },
};
\`\`\`

**Noindex a page** when needed:
\`\`\`ts
export const metadata = { robots: { index: false, follow: true } };
\`\`\`

**Pitfalls**:
- Don't block pages in robots.txt that you want deindexed — use \`noindex\` meta instead. Blocked pages can still be indexed from external links, just without the content.
- Canonical URLs must be absolute.
- Make sure \`canonical\` matches what sitemap.xml lists.`,
    hinglish: `### \`robots.txt\` — kya karta hai

Crawlers (Google, Bing, GPTBot) ko batata hai kaunse paths crawl kar sakte, kaunse nahi.

**App Router** — \`app/robots.ts\`:

\\\`\\\`\\\`ts
import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  const base = 'https://example.com';
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/admin/', '/api/', '/dashboard/'],
      },
      {
        userAgent: 'GPTBot',
        disallow: '/',   // GPT training se exclude
      },
    ],
    sitemap: \`\${base}/sitemap.xml\`,
    host: base,
  };
}
\\\`\\\`\\\`

Served at \`/robots.txt\`.

**Static alternative** — \`public/robots.txt\`:
\\\`\\\`\\\`
User-agent: *
Allow: /
Disallow: /admin/
Disallow: /api/
Sitemap: https://example.com/sitemap.xml
\\\`\\\`\\\`

### Canonical URL — kya karta hai

Jab same content multiple URLs pe accessible ho, Google ko batana "yeh authoritative URL hai". Duplicate content penalty avoid.

**Common scenarios jab chahiye**:
- Trailing slash (\`/about\` vs \`/about/\`)
- Query strings (\`?utm_source=x\`, \`?ref=y\`)
- Filter/sort params (\`?sort=newest\`, \`?category=tech\`)
- Localized versions (en/fr/hi)
- Paginated listings

### Per-page canonical (Metadata API)

\\\`\\\`\\\`ts
// app/blog/[slug]/page.tsx
export async function generateMetadata({ params }) {
  return {
    title: 'My Post',
    alternates: {
      canonical: \`https://example.com/blog/\${params.slug}\`,
      languages: {
        en: \`https://example.com/en/blog/\${params.slug}\`,
        hi: \`https://example.com/hi/blog/\${params.slug}\`,
        'x-default': \`https://example.com/blog/\${params.slug}\`,
      },
    },
  };
}
\\\`\\\`\\\`

HTML me generate:
\\\`\\\`\\\`html
<link rel="canonical" href="https://example.com/blog/my-post" />
<link rel="alternate" hreflang="en" href="https://example.com/en/blog/my-post" />
<link rel="alternate" hreflang="hi" href="https://example.com/hi/blog/my-post" />
\\\`\\\`\\\`

### Root defaults

\\\`\\\`\\\`ts
// app/layout.tsx
export const metadata = {
  metadataBase: new URL('https://example.com'),
  alternates: { canonical: '/' },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};
\\\`\\\`\\\`

### Noindex specific page

\\\`\\\`\\\`ts
// app/internal/page.tsx
export const metadata = {
  robots: { index: false, follow: true },
};
\\\`\\\`\\\`

HTML: \`<meta name="robots" content="noindex, follow" />\`

### Mistakes

- ❌ \`robots.txt\` me block karke sochna page deindex hoga — nahi, block se content hidden hota but URL still index ho sakta external links se. **Noindex meta tag use karo** for deindex
- ❌ Canonical relative URL — Google absolute expect karta
- ❌ Canonical sitemap se mismatch — confuses crawlers
- ❌ Har page pe same canonical (home ki) — harmful`,
    example: `// ========== 1. robots.ts — App Router ==========
// app/robots.ts
import type { MetadataRoute } from 'next';

const BASE = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://example.com';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: ['/'],
        disallow: [
          '/admin/',
          '/api/',
          '/dashboard/',
          '/_next/',
          '/user/*/settings',
          '/*?*utm_*',          // block query-string variations
        ],
      },
      // Block AI training crawlers
      { userAgent: 'GPTBot', disallow: '/' },
      { userAgent: 'CCBot', disallow: '/' },
      { userAgent: 'Google-Extended', disallow: '/' },
      // Allow search crawlers with higher crawl rate for some paths
      {
        userAgent: 'Googlebot',
        allow: ['/', '/blog/', '/products/'],
        crawlDelay: 0,
      },
    ],
    sitemap: [
      \`\${BASE}/sitemap.xml\`,
      \`\${BASE}/news-sitemap.xml\`,
    ],
    host: BASE,
  };
}

// ========== 2. Root metadata with canonical + defaults ==========
// app/layout.tsx
import type { Metadata } from 'next';

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'https://example.com'),
  title: {
    default: 'Example | Great Product',
    template: '%s | Example',
  },
  description: 'The best product for X',
  alternates: {
    canonical: '/',
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'google-site-verification-token',
    yandex: 'yandex-token',
    other: {
      'msvalidate.01': 'bing-token',
    },
  },
};

// ========== 3. Per-page canonical ==========
// app/blog/[slug]/page.tsx
import type { Metadata } from 'next';
import { getPostBySlug } from '@/lib/cms';

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const post = await getPostBySlug(params.slug);
  if (!post) return { title: 'Not found' };

  const url = \`https://example.com/blog/\${params.slug}\`;
  return {
    title: post.title,
    description: post.excerpt,
    alternates: {
      canonical: url,
      languages: {
        en: \`https://example.com/en/blog/\${params.slug}\`,
        hi: \`https://example.com/hi/blog/\${params.slug}\`,
        'x-default': url,
      },
    },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      url,
      type: 'article',
      publishedTime: post.publishedAt,
      authors: [post.author.name],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.excerpt,
    },
  };
}

// ========== 4. Query-string canonical (e-commerce filters) ==========
// app/shop/page.tsx — filters shouldn't create dupes
import type { Metadata } from 'next';

export async function generateMetadata({
  searchParams,
}: {
  searchParams: { category?: string };
}): Promise<Metadata> {
  const canonical = searchParams.category
    ? \`https://example.com/shop?category=\${searchParams.category}\`
    : \`https://example.com/shop\`;

  return {
    title: searchParams.category ? \`\${searchParams.category} products\` : 'Shop all',
    alternates: { canonical },
    // Don't index filter combos — only main listings
    robots: {
      index: !searchParams.category || ['tech', 'books'].includes(searchParams.category),
      follow: true,
    },
  };
}

// ========== 5. Noindex internal/duplicate pages ==========
// app/thank-you/page.tsx
export const metadata = {
  robots: { index: false, follow: false },
};

// app/preview/[slug]/page.tsx
export const metadata = {
  robots: { index: false, follow: true },
};

// ========== 6. Pages Router robots.txt ==========
// pages/robots.txt.tsx
import { GetServerSideProps } from 'next';

export const getServerSideProps: GetServerSideProps = async ({ res }) => {
  const txt = \`User-agent: *
Allow: /
Disallow: /admin/
Disallow: /api/

Sitemap: https://example.com/sitemap.xml\`;
  res.setHeader('Content-Type', 'text/plain');
  res.write(txt);
  res.end();
  return { props: {} };
};
export default function Robots() { return null; }

// ========== 7. Static robots.txt (simplest) ==========
// public/robots.txt
// User-agent: *
// Allow: /
// Disallow: /admin/
// Disallow: /api/
// Disallow: /private/
//
// User-agent: GPTBot
// Disallow: /
//
// Sitemap: https://example.com/sitemap.xml

// ========== Verify ==========
// $ curl https://example.com/robots.txt
// $ curl https://example.com/sitemap.xml
// Check rendered HTML for <link rel="canonical" href="..." />

// ========== Test tools ==========
// - Google Search Console → Settings → Open robots.txt report
// - rich-results.google.com
// - search.google.com/test/mobile-friendly
// - https://technicalseo.com/tools/robots-txt/
`,
  },
  {
    question: "What is structured data (JSON-LD), and how do you add it to Next.js pages?",
    difficulty: 'Medium',
    answer: `**Structured data** is JSON-formatted metadata embedded in your page using schema.org vocabulary. Search engines parse it to generate **rich results** — star ratings, recipe cards, breadcrumbs, FAQ accordions, event listings, product cards with prices.

**Format** (recommended by Google): **JSON-LD** in a \`<script type="application/ld+json">\` tag inside \`<head>\` or \`<body>\`.

**Add to a Next.js page** (App Router):
\`\`\`tsx
// app/blog/[slug]/page.tsx
import { getPostBySlug } from '@/lib/cms';

export default async function Post({ params }) {
  const post = await getPostBySlug(params.slug);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    image: post.coverImage,
    author: { '@type': 'Person', name: post.author.name },
    datePublished: post.publishedAt,
    dateModified: post.updatedAt,
    publisher: {
      '@type': 'Organization',
      name: 'Example Co',
      logo: { '@type': 'ImageObject', url: 'https://example.com/logo.png' },
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <article>...</article>
    </>
  );
}
\`\`\`

**Common schema types**:
| Type | Use |
|---|---|
| \`Article\` / \`BlogPosting\` / \`NewsArticle\` | Blog & news posts |
| \`Product\` + \`Offer\` | E-commerce pages |
| \`Recipe\` | Cooking/food blogs |
| \`FAQPage\` | FAQ pages |
| \`BreadcrumbList\` | Navigation trails |
| \`Organization\` | Company info (sitewide) |
| \`Event\` | Event listings |
| \`Course\` | Educational content |
| \`VideoObject\` | Video pages |
| \`LocalBusiness\` | Physical businesses |

**Rich results benefits**:
- Higher CTR from search.
- More screen real estate in SERPs.
- Voice assistants read your data.
- Better accessibility.

**Testing**:
- **Google Rich Results Test** (search.google.com/test/rich-results) — paste URL, see which rich results you qualify for.
- **Schema Markup Validator** (validator.schema.org) — validates your JSON-LD.

**Don't**:
- Include data not visible on the page (penalty).
- Fake ratings — Google removes rich results and can penalize.
- Nest multiple conflicting types.

**Pro tip** — use the \`Organization\` schema sitewide in root layout, then page-specific schemas per page. Combine via \`@graph\` for complex pages.`,
    hinglish: `### Idea

Structured data (JSON-LD) = page me embedded metadata jo search engines ko batata hai "yeh page kya hai" in standardized vocabulary (schema.org).

**Fayda**: Google **rich results** dikhata hai search me — star ratings, recipe cards, FAQ accordions, breadcrumbs, product price. Higher CTR.

### Format — JSON-LD in \`<script>\` tag

\\\`\\\`\\\`jsx
<script
  type="application/ld+json"
  dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
/>
\\\`\\\`\\\`

### Blog post example

\\\`\\\`\\\`jsx
// app/blog/[slug]/page.tsx
export default async function Post({ params }) {
  const post = await getPostBySlug(params.slug);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    image: post.coverImage,
    author: { '@type': 'Person', name: post.author.name, url: \`https://example.com/@\${post.author.handle}\` },
    datePublished: post.publishedAt,
    dateModified: post.updatedAt,
    publisher: {
      '@type': 'Organization',
      name: 'Example Co',
      logo: { '@type': 'ImageObject', url: 'https://example.com/logo.png' },
    },
    mainEntityOfPage: { '@type': 'WebPage', '@id': \`https://example.com/blog/\${post.slug}\` },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <article>...</article>
    </>
  );
}
\\\`\\\`\\\`

### Common schema types

| Schema | Use for |
|---|---|
| \`BlogPosting\` / \`Article\` | Blogs, news |
| \`Product\` + \`Offer\` | E-commerce |
| \`Recipe\` | Cooking |
| \`FAQPage\` | FAQs |
| \`BreadcrumbList\` | Navigation |
| \`Organization\` | Company info |
| \`Event\` | Events |
| \`VideoObject\` | Videos |
| \`LocalBusiness\` | Physical shops |
| \`Course\` | Educational |

### Product page example

\\\`\\\`\\\`jsx
const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Product',
  name: product.name,
  image: product.images,
  description: product.description,
  sku: product.sku,
  brand: { '@type': 'Brand', name: product.brand },
  offers: {
    '@type': 'Offer',
    url: \`https://example.com/products/\${product.slug}\`,
    priceCurrency: 'INR',
    price: product.price,
    availability: 'https://schema.org/InStock',
  },
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: product.rating,
    reviewCount: product.reviewCount,
  },
};
\\\`\\\`\\\`

### FAQ example

\\\`\\\`\\\`jsx
const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map(faq => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: { '@type': 'Answer', text: faq.answer },
  })),
};
\\\`\\\`\\\`

### Testing tools

1. **Google Rich Results Test** — search.google.com/test/rich-results
2. **Schema Markup Validator** — validator.schema.org
3. **Search Console** → Enhancements me rich result status

### Mistakes

- ❌ Page pe jo content NAHI dikh raha, structured data me daalna — Google penalty
- ❌ Fake ratings — spam, penalty
- ❌ Multiple conflicting types ek page pe — rich result miss
- ❌ JSON-LD me \`\${variable}\` leak — invalid JSON
- ❌ Dev me test karke bhul jaana prod URLs me update — stale data`,
    example: `// ========== 1. BlogPosting with helper ==========
// lib/schema.ts
export function blogPostingSchema(post: {
  slug: string;
  title: string;
  excerpt: string;
  coverImage: string;
  author: { name: string; handle: string };
  publishedAt: string;
  updatedAt: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    '@id': \`https://example.com/blog/\${post.slug}\`,
    headline: post.title,
    description: post.excerpt,
    image: [post.coverImage],
    author: {
      '@type': 'Person',
      name: post.author.name,
      url: \`https://example.com/@\${post.author.handle}\`,
    },
    datePublished: post.publishedAt,
    dateModified: post.updatedAt,
    publisher: {
      '@type': 'Organization',
      name: 'Example Co',
      logo: {
        '@type': 'ImageObject',
        url: 'https://example.com/logo.png',
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': \`https://example.com/blog/\${post.slug}\`,
    },
  };
}

// app/blog/[slug]/page.tsx
import { blogPostingSchema } from '@/lib/schema';
import { getPostBySlug } from '@/lib/cms';
import { notFound } from 'next/navigation';

export default async function Post({ params }: { params: { slug: string } }) {
  const post = await getPostBySlug(params.slug);
  if (!post) notFound();

  const jsonLd = blogPostingSchema(post);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <article>
        <h1>{post.title}</h1>
        <div>{post.body}</div>
      </article>
    </>
  );
}

// ========== 2. Product with Offer + rating ==========
// app/products/[slug]/page.tsx
export default async function Product({ params }: { params: { slug: string } }) {
  const product = await getProduct(params.slug);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    image: product.images,
    description: product.description,
    sku: product.sku,
    mpn: product.mpn,
    brand: { '@type': 'Brand', name: product.brand },
    offers: {
      '@type': 'Offer',
      url: \`https://example.com/products/\${product.slug}\`,
      priceCurrency: 'INR',
      price: product.price.toFixed(2),
      priceValidUntil: product.priceValidUntil,
      availability: product.inStock
        ? 'https://schema.org/InStock'
        : 'https://schema.org/OutOfStock',
      itemCondition: 'https://schema.org/NewCondition',
      seller: { '@type': 'Organization', name: 'Example Co' },
    },
    aggregateRating: product.reviewCount > 0 ? {
      '@type': 'AggregateRating',
      ratingValue: product.averageRating,
      reviewCount: product.reviewCount,
    } : undefined,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <main>
        <h1>{product.name}</h1>
        <p>₹{product.price}</p>
      </main>
    </>
  );
}

// ========== 3. FAQPage ==========
// app/faq/page.tsx
const faqs = [
  { q: 'Do you offer refunds?', a: 'Yes, within 30 days of purchase.' },
  { q: 'How long does shipping take?', a: '3-5 business days in India.' },
  { q: 'Can I cancel my subscription?', a: 'Yes, any time from account settings.' },
];

export default function FAQ() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(({ q, a }) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a },
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <main>
        <h1>FAQ</h1>
        {faqs.map(f => (
          <details key={f.q}>
            <summary>{f.q}</summary>
            <p>{f.a}</p>
          </details>
        ))}
      </main>
    </>
  );
}

// ========== 4. BreadcrumbList ==========
// app/products/[category]/[slug]/page.tsx
const breadcrumbJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://example.com' },
    { '@type': 'ListItem', position: 2, name: 'Shop', item: 'https://example.com/shop' },
    { '@type': 'ListItem', position: 3, name: category, item: \`https://example.com/shop/\${category}\` },
    { '@type': 'ListItem', position: 4, name: product.name },
  ],
};

// ========== 5. Recipe ==========
const recipeJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Recipe',
  name: 'Paneer Butter Masala',
  image: 'https://example.com/paneer.jpg',
  author: { '@type': 'Person', name: 'Anurudh' },
  datePublished: '2026-10-01',
  description: 'Classic Indian creamy paneer dish',
  prepTime: 'PT10M',
  cookTime: 'PT30M',
  totalTime: 'PT40M',
  recipeYield: '4 servings',
  recipeCategory: 'Main course',
  recipeCuisine: 'Indian',
  recipeIngredient: [
    '400g paneer',
    '2 tomatoes',
    '1 cup cream',
    '2 tbsp butter',
  ],
  recipeInstructions: [
    { '@type': 'HowToStep', text: 'Blend tomatoes into purée.' },
    { '@type': 'HowToStep', text: 'Heat butter in a pan.' },
    { '@type': 'HowToStep', text: 'Add purée and simmer.' },
    { '@type': 'HowToStep', text: 'Add paneer and cream; simmer 5 min.' },
  ],
  nutrition: { '@type': 'NutritionInformation', calories: '350 kcal' },
  aggregateRating: { '@type': 'AggregateRating', ratingValue: 4.8, reviewCount: 120 },
};

// ========== 6. Root Organization schema (sitewide) ==========
// app/layout.tsx
const orgJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Example Co',
  url: 'https://example.com',
  logo: 'https://example.com/logo.png',
  sameAs: [
    'https://twitter.com/example',
    'https://linkedin.com/company/example',
  ],
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: '+91-80-1234-5678',
    contactType: 'customer service',
    areaServed: 'IN',
    availableLanguage: ['English', 'Hindi'],
  },
};

export default function RootLayout({ children }) {
  return (
    <html>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}

// ========== Testing ==========
// 1. Google Rich Results Test: search.google.com/test/rich-results
//    Paste URL → see which rich results you qualify for
// 2. Schema Markup Validator: validator.schema.org
// 3. Google Search Console → Enhancements tab
// 4. View source → verify <script type="application/ld+json"> is there
`,
  },
  {
    question: "How do you add Open Graph and Twitter card meta tags in Next.js?",
    difficulty: 'Easy',
    answer: `**Open Graph (OG)** tags make your pages display rich previews when shared on Facebook, LinkedIn, WhatsApp, Discord. **Twitter cards** do the same on Twitter/X.

The App Router's **Metadata API** handles both in one place via \`metadata\` export or \`generateMetadata\`.

**Root-level defaults** in \`app/layout.tsx\`:
\`\`\`ts
import type { Metadata } from 'next';

export const metadata: Metadata = {
  metadataBase: new URL('https://example.com'),
  title: { default: 'Example Co', template: '%s | Example Co' },
  description: 'Short tagline about your site.',
  openGraph: {
    type: 'website',
    siteName: 'Example Co',
    images: [{ url: '/og-default.png', width: 1200, height: 630, alt: 'Example Co' }],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@example',
    creator: '@example',
  },
};
\`\`\`

**Per-page override**:
\`\`\`ts
// app/blog/[slug]/page.tsx
export async function generateMetadata({ params }) {
  const post = await getPost(params.slug);
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      url: \`/blog/\${params.slug}\`,
      type: 'article',
      publishedTime: post.publishedAt,
      authors: [post.author.name],
      images: [{ url: post.coverImage, width: 1200, height: 630, alt: post.title }],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.excerpt,
      images: [post.coverImage],
    },
  };
}
\`\`\`

Renders as:
\`\`\`html
<meta property="og:title" content="..." />
<meta property="og:description" content="..." />
<meta property="og:image" content="..." />
<meta property="og:url" content="..." />
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="..." />
<meta name="twitter:image" content="..." />
\`\`\`

**Dynamic OG images** — generate on the fly with the \`ImageResponse\` API:
\`\`\`tsx
// app/og/route.tsx
import { ImageResponse } from 'next/og';

export const runtime = 'edge';

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const title = searchParams.get('title') ?? 'Hello';
  return new ImageResponse(
    (
      <div style={{ fontSize: 60, color: 'white', background: '#000', width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        {title}
      </div>
    ),
    { width: 1200, height: 630 }
  );
}
\`\`\`

Then use \`https://example.com/og?title=My Post\` as the OG image URL.

**File convention** — put \`opengraph-image.png\` (1200×630) in any route folder and Next.js auto-serves it as the OG image for that route.

**Testing**:
- **opengraph.xyz** — paste URL, see previews across platforms.
- **Twitter Card Validator** — Twitter's official checker.
- **Facebook Sharing Debugger** — view FB's cached version.

**Common pitfalls**:
- Image must be ≥ 1200×630 for most platforms.
- Must be absolute URL (use \`metadataBase\`).
- Image path must be accessible publicly (no auth).
- Change in OG image — platforms cache; re-share after cache purge.`,
    hinglish: `### Idea

Open Graph (OG) = **Facebook/LinkedIn/WhatsApp/Discord** pe share karte waqt jo rich preview dikhti hai.
Twitter Cards = **Twitter/X** pe same cheez.

Dono Metadata API me ek saath handle hoti hain.

### Root defaults (layout.tsx)

\\\`\\\`\\\`ts
// app/layout.tsx
import type { Metadata } from 'next';

export const metadata: Metadata = {
  metadataBase: new URL('https://example.com'),
  title: { default: 'Example Co', template: '%s | Example Co' },
  description: 'Short tagline about your site.',
  openGraph: {
    type: 'website',
    siteName: 'Example Co',
    images: [{
      url: '/og-default.png',   // relative, metadataBase se prefix
      width: 1200,
      height: 630,
      alt: 'Example Co',
    }],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@example',
    creator: '@example',
  },
};
\\\`\\\`\\\`

### Per-page override

\\\`\\\`\\\`ts
// app/blog/[slug]/page.tsx
export async function generateMetadata({ params }) {
  const post = await getPost(params.slug);
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      url: \`/blog/\${params.slug}\`,
      type: 'article',
      publishedTime: post.publishedAt,
      authors: [post.author.name],
      images: [{
        url: post.coverImage,
        width: 1200,
        height: 630,
        alt: post.title,
      }],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.excerpt,
      images: [post.coverImage],
    },
  };
}
\\\`\\\`\\\`

### Dynamic OG images (next/og)

Har post ke liye custom OG image banao on-the-fly:

\\\`\\\`\\\`jsx
// app/og/route.tsx
import { ImageResponse } from 'next/og';

export const runtime = 'edge';

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const title = searchParams.get('title') ?? 'Hello';

  return new ImageResponse(
    (
      <div
        style={{
          fontSize: 60,
          color: 'white',
          background: 'linear-gradient(135deg, #0f172a, #1e293b)',
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: 40,
        }}
      >
        {title}
      </div>
    ),
    { width: 1200, height: 630 }
  );
}
\\\`\\\`\\\`

Fir use karo:
\\\`\\\`\\\`ts
openGraph: {
  images: [\`/og?title=\${encodeURIComponent(post.title)}\`],
}
\\\`\\\`\\\`

### File convention — opengraph-image.png

Kisi bhi route folder me \`opengraph-image.png\` (1200×630) rakho — Next.js auto-serve karega as OG image.

\\\`\\\`\\\`
app/
  opengraph-image.png              → default for '/'
  blog/
    opengraph-image.png            → default for /blog/*
    [slug]/
      opengraph-image.tsx          → dynamic per slug
\\\`\\\`\\\`

### Testing tools

- **opengraph.xyz** — all platforms preview
- **Twitter Card Validator** — cards.twitter.com
- **Facebook Sharing Debugger** — developers.facebook.com/tools/debug
- **LinkedIn Post Inspector** — linkedin.com/post-inspector

### Mistakes

- ❌ \`metadataBase\` set nahi — relative URLs broken
- ❌ Image 1200×630 nahi (ya too small) — crop/distort
- ❌ Image URL public nahi — auth required se not accessible
- ❌ Platform cache update nahi — purge via FB debugger ke "Scrape Again"
- ❌ \`twitter: { card }\` miss — default "summary" (small)`,
    example: `// ========== 1. Root layout with full defaults ==========
// app/layout.tsx
import type { Metadata } from 'next';

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'https://example.com'),
  title: {
    default: 'Example Co — Build better software',
    template: '%s | Example Co',
  },
  description: 'The best tool for X',
  keywords: ['saas', 'devtools', 'productivity'],
  authors: [{ name: 'Example Co', url: 'https://example.com' }],
  creator: 'Example Co',
  publisher: 'Example Co',
  robots: { index: true, follow: true },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: '/',
    siteName: 'Example Co',
    title: 'Example Co — Build better software',
    description: 'The best tool for X',
    images: [
      {
        url: '/og-default.png',   // becomes https://example.com/og-default.png
        width: 1200,
        height: 630,
        alt: 'Example Co',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@example',
    creator: '@example',
    title: 'Example Co — Build better software',
    description: 'The best tool for X',
    images: ['/og-default.png'],
  },
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon-16x16.png',
    apple: '/apple-touch-icon.png',
  },
  manifest: '/site.webmanifest',
};

// ========== 2. Per-page override — blog post ==========
// app/blog/[slug]/page.tsx
import type { Metadata } from 'next';
import { getPostBySlug } from '@/lib/cms';

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const post = await getPostBySlug(params.slug);
  if (!post) return { title: 'Not found' };

  const url = \`/blog/\${params.slug}\`;
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      type: 'article',
      url,
      title: post.title,
      description: post.excerpt,
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt,
      authors: [post.author.name],
      tags: post.tags,
      images: [
        {
          url: post.coverImage ?? \`/api/og?title=\${encodeURIComponent(post.title)}\`,
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.excerpt,
      creator: post.author.twitter ?? '@example',
      images: [post.coverImage ?? \`/api/og?title=\${encodeURIComponent(post.title)}\`],
    },
    alternates: {
      canonical: url,
    },
  };
}

// ========== 3. Dynamic OG image with ImageResponse ==========
// app/api/og/route.tsx
import { ImageResponse } from 'next/og';
import { NextRequest } from 'next/server';

export const runtime = 'edge';

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const title = searchParams.get('title')?.slice(0, 100) ?? 'Example';
  const subtitle = searchParams.get('subtitle') ?? '';

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          justifyContent: 'center',
          padding: 80,
          background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)',
          color: 'white',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ fontSize: 32, opacity: 0.6, marginBottom: 20 }}>Example Co</div>
        <div style={{ fontSize: 72, fontWeight: 800, lineHeight: 1.1 }}>{title}</div>
        {subtitle && <div style={{ fontSize: 28, marginTop: 20, opacity: 0.8 }}>{subtitle}</div>}
      </div>
    ),
    {
      width: 1200,
      height: 630,
    }
  );
}

// Usage in generateMetadata:
// images: [\`/api/og?title=\${encodeURIComponent(title)}&subtitle=\${encodeURIComponent(subtitle)}\`]

// ========== 4. File-convention OG image (per route) ==========
// app/blog/[slug]/opengraph-image.tsx
import { ImageResponse } from 'next/og';
import { getPostBySlug } from '@/lib/cms';

export const alt = 'Blog post cover';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function Image({ params }: { params: { slug: string } }) {
  const post = await getPostBySlug(params.slug);

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          background: '#0f172a',
          color: 'white',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: 80,
          fontSize: 60,
          fontFamily: 'sans-serif',
          textAlign: 'center',
        }}
      >
        {post?.title ?? 'Blog'}
      </div>
    ),
    { ...size }
  );
}
// Next.js auto-registers this for /blog/:slug OG image

// ========== 5. Static opengraph-image per route ==========
// app/about/opengraph-image.png       ← just drop a PNG here
// app/pricing/opengraph-image.jpg     ← Next.js serves it for /pricing

// ========== 6. twitter-image file convention ==========
// Same as opengraph-image but Twitter-specific:
// app/blog/[slug]/twitter-image.tsx
// Falls back to opengraph-image if not defined

// ========== 7. Test checklist ==========
// After deploy:
// - View page source — verify <meta property="og:*"> tags
// - opengraph.xyz → paste URL
// - FB Debugger: developers.facebook.com/tools/debug/ → "Scrape Again"
// - Twitter Card Validator: cards-dev.twitter.com/validator
// - LinkedIn Post Inspector: linkedin.com/post-inspector/
// - Share in WhatsApp web → see if preview renders
// - Share in Discord → see embed
`,
  },
{
    question: "What are the basics of making a Next.js app accessible (a11y)?",
    difficulty: 'Medium',
    answer: `Accessibility means your app is usable by **everyone**, including people using screen readers, keyboard only, high contrast, or voice control. Most of it is standard HTML/ARIA, not Next.js-specific — but a few things matter in the framework context.

**Fundamentals**:

**1. Semantic HTML first** — use the right element for the job:
- \`<button>\` for buttons, not \`<div onClick>\`.
- \`<a href>\` for navigation, not \`<div>\` with click handlers.
- \`<nav>\`, \`<main>\`, \`<header>\`, \`<footer>\`, \`<article>\`, \`<section>\` landmarks.
- \`<form>\`, \`<label htmlFor>\`, \`<fieldset>\`, \`<legend>\`.

**2. Keyboard navigation**:
- All interactive elements must be reachable with \`Tab\`.
- Visible focus indicators (\`:focus-visible\`).
- Modals must trap focus and return it on close.
- \`Escape\` closes modals.

**3. Screen-reader support**:
- Images: \`<Image alt="meaningful text">\`; decorative: \`alt=""\`.
- Icons: \`aria-label\` on icon-only buttons.
- Live updates: \`aria-live="polite"\` for toasts; \`aria-live="assertive"\` for critical.
- Hidden text for screen readers: \`sr-only\` utility.

**4. Color contrast**: WCAG AA: 4.5:1 for body text, 3:1 for large text and UI elements.

**5. Forms**:
- Every input has a \`<label>\`.
- Errors tied to inputs via \`aria-describedby\`.
- \`aria-invalid="true"\` on invalid inputs.
- Don't rely on color alone to indicate state.

**Next.js-specific**:
- **\`next/link\` and \`next/navigation\`** — client-side route changes don't trigger screen readers' usual page-load announcements. Next.js v13+ announces the new page's \`<h1>\` or title automatically. Make sure each page has a meaningful \`<h1>\`.
- **Focus management on navigation** — Next.js resets focus to the body on route change. For forms spanning routes or complex flows, manage focus explicitly.
- **Loading states** — \`loading.tsx\` renders during async transitions; add proper live-region semantics (\`role="status"\`, \`aria-live="polite"\`).
- **\`<html lang>\`** — set in root layout (critical for screen readers).

**Tools**:
- **axe DevTools** browser extension — scans a page for issues.
- **Lighthouse** → Accessibility audit.
- **WAVE** (webaim.org/extension) — visual overlays.
- **Keyboard test** — can you use your site with only Tab/Shift+Tab/Enter/Space/Esc?
- **Screen reader** — VoiceOver (Mac), NVDA (Windows, free), JAWS, TalkBack (Android), VoiceOver (iOS).

**Headless UI libraries** (Radix UI, Headless UI, React Aria) give you accessible primitives out of the box — use these instead of hand-rolling modals/menus/tabs.`,
    hinglish: `### Fundamentals

**1. Semantic HTML first** — har element apna kaam kare
- \`<button>\` for buttons — NOT \`<div onClick>\`
- \`<a href>\` for links — NOT \`<div>\`
- \`<nav>\`, \`<main>\`, \`<header>\`, \`<article>\` landmarks

**2. Keyboard navigate** — sab kuch Tab se reach ho
\\\`\\\`\\\`css
button:focus-visible, a:focus-visible, input:focus-visible {
  outline: 2px solid #3b82f6;
  outline-offset: 2px;
}
\\\`\\\`\\\`

**3. Screen reader**
\\\`\\\`\\\`jsx
{/* Icon-only button — label batao */}
<button aria-label="Close">×</button>

{/* Decorative image */}
<Image src="/decor.png" alt="" />

{/* Live update (toast) */}
<div aria-live="polite">{toast}</div>

{/* Hidden text */}
<span className="sr-only">Opens in new tab</span>
\\\`\\\`\\\`

**4. Color contrast** — WCAG AA: 4.5:1 text, 3:1 large/UI

**5. Forms**
\\\`\\\`\\\`jsx
<label htmlFor="email">Email</label>
<input
  id="email"
  type="email"
  aria-invalid={!!error}
  aria-describedby={error ? 'email-error' : undefined}
/>
{error && <p id="email-error">{error}</p>}
\\\`\\\`\\\`

### Next.js-specific

**\`<html lang>\`** — root layout me (critical for SR)

\\\`\\\`\\\`jsx
// app/layout.tsx
export default function Layout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
\\\`\\\`\\\`

**Client-side nav announcements** — Next.js v13+ automatic, lekin har page ka meaningful \`<h1>\` hona chahiye.

**Loading states**
\\\`\\\`\\\`jsx
// loading.tsx
export default function Loading() {
  return (
    <div role="status" aria-live="polite">
      <span className="sr-only">Loading...</span>
      <Spinner aria-hidden="true" />
    </div>
  );
}
\\\`\\\`\\\`

**Modals** — focus trap + escape key + focus restore
\\\`\\\`\\\`jsx
'use client';
import { useEffect, useRef } from 'react';

export function Modal({ open, onClose, children }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const previousActive = document.activeElement as HTMLElement;
    const firstFocusable = ref.current?.querySelector<HTMLElement>('button, a, input');
    firstFocusable?.focus();

    function onKeydown(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
    }
    document.addEventListener('keydown', onKeydown);

    return () => {
      document.removeEventListener('keydown', onKeydown);
      previousActive?.focus();   // restore focus
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      ref={ref}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      className="modal"
    >
      {children}
    </div>
  );
}
\\\`\\\`\\\`

### Headless UI libraries — use karo

Bana mat lo scratch se — accessible primitives already exist:
- **Radix UI** (radix-ui.com) — unstyled, fully accessible
- **Headless UI** — Tailwind team, works great with Next.js
- **React Aria** (Adobe) — hooks-based

### Testing tools

1. **axe DevTools** — browser extension, instant audit
2. **Lighthouse** → Accessibility tab
3. **WAVE** (webaim.org/extension) — visual overlays
4. **Keyboard test** — mouse off, Tab/Shift+Tab/Enter/Esc only se navigate
5. **Screen reader**:
   - Mac: VoiceOver (Cmd+F5)
   - Windows: NVDA (free)
   - Mobile: TalkBack (Android), VoiceOver (iOS)

### Quick checklist

- [ ] \`<html lang>\` set
- [ ] Semantic HTML (\`<button>\`, \`<a>\`, landmarks)
- [ ] All images have \`alt\` (empty for decorative)
- [ ] Icon buttons have \`aria-label\`
- [ ] Forms labels + error messaging
- [ ] Focus visible on all interactive
- [ ] Modals: focus trap + Escape + focus return
- [ ] Color contrast ≥ 4.5:1
- [ ] Keyboard-only navigation works
- [ ] axe DevTools passes
- [ ] Lighthouse a11y score 95+

### Mistakes

- ❌ \`<div onClick={...}>\` button — not keyboard accessible, no SR role
- ❌ \`<a onClick={...} href="#">\` — use \`<button>\` instead
- ❌ Icon-only button bina \`aria-label\` — screen reader blank hears
- ❌ Modal me focus trap nahi — Tab se bahar jaa sakta
- ❌ Color-only error indicator — colorblind users miss
- ❌ Autoplay with sound — a11y disaster`,
    example: `// ========== 1. Semantic landmark structure ==========
// app/layout.tsx
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <a href="#main" className="skip-link">Skip to main content</a>

        <header>
          <nav aria-label="Primary">
            <Link href="/">Home</Link>
            <Link href="/about">About</Link>
          </nav>
        </header>

        <main id="main">{children}</main>

        <footer>
          <nav aria-label="Footer">...</nav>
        </footer>
      </body>
    </html>
  );
}

// globals.css
// .skip-link {
//   position: absolute;
//   left: -10000px;
// }
// .skip-link:focus {
//   left: 1rem;
//   top: 1rem;
//   background: white;
//   padding: 0.5rem 1rem;
//   border: 2px solid black;
//   z-index: 1000;
// }

// ========== 2. Accessible form ==========
'use client';
import { useState } from 'react';

export function LoginForm() {
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});

  return (
    <form noValidate>
      <div>
        <label htmlFor="email">Email address</label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          required
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? 'email-error' : undefined}
        />
        {errors.email && (
          <p id="email-error" role="alert">{errors.email}</p>
        )}
      </div>

      <div>
        <label htmlFor="password">Password</label>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
          minLength={8}
          aria-invalid={!!errors.password}
          aria-describedby={\`password-help \${errors.password ? 'password-error' : ''}\`.trim()}
        />
        <p id="password-help">Must be at least 8 characters.</p>
        {errors.password && (
          <p id="password-error" role="alert">{errors.password}</p>
        )}
      </div>

      <button type="submit">Sign in</button>
    </form>
  );
}

// ========== 3. Accessible icon-only button ==========
export function IconButton({ onClick, label, icon }) {
  return (
    <button
      onClick={onClick}
      aria-label={label}      // what SR reads
      type="button"
    >
      {icon}
    </button>
  );
}

// ========== 4. Accessible modal with focus trap ==========
// npm install focus-trap-react
'use client';
import FocusTrap from 'focus-trap-react';
import { useEffect } from 'react';

export function Modal({
  open,
  onClose,
  title,
  children,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}) {
  useEffect(() => {
    if (!open) return;
    const handler = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', handler);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handler);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <FocusTrap>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        className="fixed inset-0 bg-black/50 flex items-center justify-center"
        onClick={onClose}
      >
        <div
          className="bg-white p-6 rounded max-w-md w-full"
          onClick={e => e.stopPropagation()}
        >
          <h2 id="modal-title">{title}</h2>
          {children}
          <button onClick={onClose} aria-label="Close dialog">×</button>
        </div>
      </div>
    </FocusTrap>
  );
}

// ========== 5. Live region for toasts ==========
'use client';
import { useState, useEffect } from 'react';

export function ToastContainer() {
  const [toasts, setToasts] = useState<string[]>([]);

  return (
    <div
      role="status"
      aria-live="polite"
      aria-atomic="true"
      className="fixed bottom-4 right-4 space-y-2"
    >
      {toasts.map((t, i) => <div key={i} className="toast">{t}</div>)}
    </div>
  );
}

// Critical error toast
<div role="alert" aria-live="assertive">
  Payment failed
</div>

// ========== 6. Accessible loading state ==========
// app/dashboard/loading.tsx
export default function Loading() {
  return (
    <div role="status" aria-live="polite" className="flex items-center justify-center p-8">
      <span className="sr-only">Loading dashboard...</span>
      <svg
        aria-hidden="true"
        className="animate-spin h-8 w-8"
        viewBox="0 0 24 24"
      >
        <circle cx="12" cy="12" r="10" strokeWidth="4" stroke="currentColor" fill="none" strokeDasharray="30 30" />
      </svg>
    </div>
  );
}

// ========== 7. Images with proper alt ==========
import Image from 'next/image';

// Informative
<Image src="/hero.jpg" alt="Team celebrating product launch" width={1200} height={600} />

// Decorative (purely visual)
<Image src="/divider.svg" alt="" aria-hidden="true" width={100} height={2} />

// Functional (in a link)
<Link href="/">
  <Image src="/logo.png" alt="Example Co home" width={120} height={40} />
</Link>

// ========== 8. Headless UI example (Radix Dialog) ==========
// npm install @radix-ui/react-dialog
import * as Dialog from '@radix-ui/react-dialog';

export function MyDialog() {
  return (
    <Dialog.Root>
      <Dialog.Trigger>Open</Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 bg-black/50" />
        <Dialog.Content className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white p-6 rounded">
          <Dialog.Title>Confirm</Dialog.Title>
          <Dialog.Description>Are you sure?</Dialog.Description>
          <Dialog.Close>Cancel</Dialog.Close>
          <button>Confirm</button>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
// Radix handles focus trap, escape, aria-* attributes, etc.

// ========== Audit commands ==========
// $ npm install -D @axe-core/react
// Add to app in dev only:
// if (process.env.NODE_ENV !== 'production') {
//   import('@axe-core/react').then((axe) => {
//     axe.default(React, ReactDOM, 1000);
//   });
// }

// $ npm install -D eslint-plugin-jsx-a11y
// Add to .eslintrc:
// extends: ['plugin:jsx-a11y/recommended']
`,
  },
  {
    question: "How do you set a performance budget and measure Core Web Vitals in Next.js?",
    difficulty: 'Medium',
    answer: `A **performance budget** is a set of agreed limits for metrics that affect UX — bundle size, LCP, CLS, INP — so regressions are caught in CI, not production.

**Core Web Vitals** (Google's user-perception metrics):
- **LCP** (Largest Contentful Paint) — main content visible. Good ≤ 2.5s.
- **INP** (Interaction to Next Paint, replaced FID) — interaction responsiveness. Good ≤ 200ms.
- **CLS** (Cumulative Layout Shift) — visual stability. Good ≤ 0.1.

Also useful:
- **FCP** (First Contentful Paint) — first text/image rendered.
- **TTFB** (Time to First Byte) — server response time.
- **TBT** (Total Blocking Time) — main-thread blocked by JS.

**Set a bundle budget** in \`next.config.js\`:
\`\`\`js
module.exports = {
  experimental: {
    optimizePackageImports: ['lodash-es', 'date-fns'],
  },
};
\`\`\`

Use **@next/bundle-analyzer** to see what's heavy:
\`\`\`bash
npm install -D @next/bundle-analyzer
\`\`\`
\`\`\`js
const withBundleAnalyzer = require('@next/bundle-analyzer')({
  enabled: process.env.ANALYZE === 'true',
});
module.exports = withBundleAnalyzer({ /* ... */ });
\`\`\`
\`\`\`bash
ANALYZE=true npm run build
\`\`\`

**Measure Core Web Vitals in production** — use Vercel Speed Insights (free in hobby):
\`\`\`tsx
// app/layout.tsx
import { SpeedInsights } from '@vercel/speed-insights/next';

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        {children}
        <SpeedInsights />
      </body>
    </html>
  );
}
\`\`\`

Or **manual reporting**:
\`\`\`ts
// app/instrumentation-client.ts  (new in Next 15)
import { onCLS, onLCP, onINP, onTTFB } from 'web-vitals';

export function register() {
  onCLS(send);
  onLCP(send);
  onINP(send);
  onTTFB(send);
}
function send(metric) {
  navigator.sendBeacon('/api/metrics', JSON.stringify(metric));
}
\`\`\`

**CI with Lighthouse CI** — catches regressions before merge:
\`\`\`yaml
# .github/workflows/lighthouse.yml
- uses: treosh/lighthouse-ci-action@v10
  with:
    urls: |
      https://staging.example.com
      https://staging.example.com/blog
    uploadArtifacts: true
    temporaryPublicStorage: true
\`\`\`
And **\`lighthouserc.json\`** with asserts:
\`\`\`json
{
  "ci": {
    "assert": {
      "assertions": {
        "categories:performance": ["error", { "minScore": 0.9 }],
        "largest-contentful-paint": ["error", { "maxNumericValue": 2500 }],
        "cumulative-layout-shift": ["error", { "maxNumericValue": 0.1 }]
      }
    }
  }
}
\`\`\`

**Quick wins**:
- Use \`next/image\` with priority on hero.
- Use \`next/font\` for fonts.
- \`next/dynamic\` for heavy components.
- Prefer Server Components over Client.
- Avoid \`'use client'\` at layout level.
- Compress images (WebP/AVIF via \`next/image\`).`,
    hinglish: `### Performance budget kya hai?

Agreement: "humara LCP 2.5s se niche rahega, bundle 200kb se chota, CLS 0.1 se kam". CI me enforce karo — regress ho to merge block.

### Core Web Vitals (Google's UX metrics)

| Metric | Matlab | Good | Needs Improvement | Poor |
|---|---|---|---|---|
| **LCP** | Main content visible | ≤ 2.5s | ≤ 4s | > 4s |
| **INP** | Interaction responsiveness | ≤ 200ms | ≤ 500ms | > 500ms |
| **CLS** | Layout stability | ≤ 0.1 | ≤ 0.25 | > 0.25 |

Supporting:
- **FCP** — first text/image render
- **TTFB** — server response time
- **TBT** — main thread blocked by JS

### Bundle analyzer

\\\`\\\`\\\`bash
npm install -D @next/bundle-analyzer
\\\`\\\`\\\`

\\\`\\\`\\\`js
// next.config.js
const withBundleAnalyzer = require('@next/bundle-analyzer')({
  enabled: process.env.ANALYZE === 'true',
});

module.exports = withBundleAnalyzer({
  experimental: {
    optimizePackageImports: ['lodash-es', 'date-fns', 'lucide-react'],
  },
});
\\\`\\\`\\\`

\\\`\\\`\\\`bash
ANALYZE=true npm run build
\\\`\\\`\\\`

Interactive treemap — kya heavy hai dekho, kya accidentally bundled.

### Measure in production

**Option 1 — Vercel Speed Insights** (free hobby plan)

\\\`\\\`\\\`jsx
// app/layout.tsx
import { SpeedInsights } from '@vercel/speed-insights/next';

export default function Layout({ children }) {
  return (
    <html>
      <body>
        {children}
        <SpeedInsights />
      </body>
    </html>
  );
}
\\\`\\\`\\\`

Real user data — har page ki real-world CWV score.

**Option 2 — Manual web-vitals**

\\\`\\\`\\\`ts
// instrumentation-client.ts
import { onCLS, onLCP, onINP, onTTFB, onFCP } from 'web-vitals';

export function register() {
  onCLS(send);
  onLCP(send);
  onINP(send);
  onTTFB(send);
  onFCP(send);
}

function send(metric) {
  const body = JSON.stringify({
    name: metric.name,
    value: metric.value,
    rating: metric.rating,
    url: location.pathname,
  });
  navigator.sendBeacon('/api/metrics', body);
}
\\\`\\\`\\\`

### Lighthouse CI — regressions block in PR

\\\`\\\`\\\`yaml
# .github/workflows/lighthouse.yml
on: [pull_request]
jobs:
  lh:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: treosh/lighthouse-ci-action@v10
        with:
          urls: |
            https://preview-url/
            https://preview-url/blog
          configPath: './lighthouserc.json'
\\\`\\\`\\\`

\\\`\\\`\\\`json
// lighthouserc.json
{
  "ci": {
    "collect": { "numberOfRuns": 3 },
    "assert": {
      "assertions": {
        "categories:performance": ["error", { "minScore": 0.9 }],
        "largest-contentful-paint": ["error", { "maxNumericValue": 2500 }],
        "cumulative-layout-shift": ["error", { "maxNumericValue": 0.1 }],
        "interactive": ["warn", { "maxNumericValue": 3500 }]
      }
    }
  }
}
\\\`\\\`\\\`

PR me score degrade → CI fail → merge block.

### Quick wins

- **\`next/image\`** har image pe, \`priority\` hero pe
- **\`next/font\`** fonts — size-adjust automatic (no CLS)
- **\`next/dynamic\`** heavy libs lazy load
- **Server Components** prefer — less JS to client
- **Avoid \`'use client'\` at layout** — pura tree client ban jata
- **Compress images** WebP/AVIF (next/image auto)
- **Code splitting** — route-based (automatic in App Router)

### Tools

- **Vercel Speed Insights** — real user
- **Lighthouse CI** — synthetic, pre-merge
- **PageSpeed Insights** — pagespeed.web.dev (field + lab data)
- **Chrome DevTools → Performance** — profile locally
- **WebPageTest.org** — detailed waterfall
- **web.dev/measure** — comprehensive audit

### Mistakes

- ❌ Dev me score dekhna — dev much slower than prod
- ❌ Budget set but CI me enforce nahi — regressions slip
- ❌ Hero image \`priority\` nahi — LCP degraded
- ❌ Large third-party scripts synchronously load — INP suffer
- ❌ Lighthouse once check karke bhul jaana — baad me regression`,
    example: `// ========== 1. Bundle analyzer setup ==========
// next.config.js
const withBundleAnalyzer = require('@next/bundle-analyzer')({
  enabled: process.env.ANALYZE === 'true',
});

/** @type {import('next').NextConfig} */
module.exports = withBundleAnalyzer({
  // Only ship what you use from big libs
  experimental: {
    optimizePackageImports: [
      'lodash-es',
      'date-fns',
      'lucide-react',
      '@mui/material',
      '@headlessui/react',
    ],
  },

  // Image optimization
  images: {
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    minimumCacheTTL: 60,
  },
});

// Run: $ ANALYZE=true npm run build
// Opens treemap showing per-route bundle sizes

// ========== 2. Vercel Speed Insights (easiest) ==========
// npm install @vercel/speed-insights
// app/layout.tsx
import { SpeedInsights } from '@vercel/speed-insights/next';
import { Analytics } from '@vercel/analytics/react';

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
        <SpeedInsights sampleRate={1} />
        <Analytics />
      </body>
    </html>
  );
}

// ========== 3. Manual web-vitals reporting ==========
// npm install web-vitals
// app/web-vitals.tsx
'use client';
import { useReportWebVitals } from 'next/web-vitals';

export function WebVitals() {
  useReportWebVitals((metric) => {
    const body = JSON.stringify({
      name: metric.name,
      value: metric.value,
      rating: metric.rating,
      delta: metric.delta,
      id: metric.id,
      navigationType: metric.navigationType,
      url: location.pathname,
    });

    if (navigator.sendBeacon) {
      navigator.sendBeacon('/api/metrics', body);
    } else {
      fetch('/api/metrics', { body, method: 'POST', keepalive: true });
    }
  });

  return null;
}

// app/layout.tsx
import { WebVitals } from './web-vitals';

export default function Layout({ children }) {
  return (
    <html>
      <body>
        {children}
        <WebVitals />
      </body>
    </html>
  );
}

// API endpoint to collect
// app/api/metrics/route.ts
import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  const data = await req.json();
  // Send to your analytics / DB / Datadog / etc.
  console.log('[metric]', data);
  // await db.webVitals.create({ data });
  return new NextResponse(null, { status: 204 });
}

// ========== 4. Lighthouse CI configuration ==========
// lighthouserc.json
{
  "ci": {
    "collect": {
      "numberOfRuns": 3,
      "startServerCommand": "npm run start",
      "url": [
        "http://localhost:3000",
        "http://localhost:3000/blog",
        "http://localhost:3000/products"
      ],
      "settings": {
        "chromeFlags": "--no-sandbox"
      }
    },
    "assert": {
      "preset": "lighthouse:recommended",
      "assertions": {
        "categories:performance": ["error", { "minScore": 0.9 }],
        "categories:accessibility": ["error", { "minScore": 0.95 }],
        "categories:best-practices": ["error", { "minScore": 0.9 }],
        "categories:seo": ["error", { "minScore": 0.95 }],
        "largest-contentful-paint": ["error", { "maxNumericValue": 2500 }],
        "cumulative-layout-shift": ["error", { "maxNumericValue": 0.1 }],
        "first-contentful-paint": ["warn", { "maxNumericValue": 1800 }],
        "interactive": ["warn", { "maxNumericValue": 3500 }],
        "max-potential-fid": ["warn", { "maxNumericValue": 100 }],
        "total-byte-weight": ["warn", { "maxNumericValue": 500000 }]
      }
    },
    "upload": {
      "target": "temporary-public-storage"
    }
  }
}

// ========== 5. GitHub Action ==========
// .github/workflows/lighthouse.yml
name: Lighthouse CI
on: [pull_request]
jobs:
  lighthouse:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: '20'
      - run: npm ci
      - run: npm run build
      - run: npm install -g @lhci/cli
      - run: lhci autorun
        env:
          LHCI_GITHUB_APP_TOKEN: \${{ secrets.LHCI_GITHUB_APP_TOKEN }}

// ========== 6. Reducing bundle — code splitting ==========
import dynamic from 'next/dynamic';

const Chart = dynamic(() => import('@/components/Chart'), {
  ssr: false,
  loading: () => <div className="h-96 skeleton" />,
});

const PDFViewer = dynamic(() => import('@/components/PDFViewer'), {
  ssr: false,
});

// ========== 7. Debounce heavy effects ==========
'use client';
import { useEffect, useState } from 'react';

export function Search() {
  const [query, setQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedQuery(query), 300);
    return () => clearTimeout(timer);
  }, [query]);

  // debouncedQuery used for API call — not every keystroke
}

// ========== 8. Debug performance in Chrome DevTools ==========
// 1. Open DevTools → Performance tab
// 2. Click record → interact with page → stop
// 3. Analyze flame chart — see expensive components
// 4. Red bars = long tasks (>50ms) blocking main thread
//
// Also:
// - Network → Throttle to "Slow 3G" / "Fast 3G"
// - Rendering → "Paint flashing" → see repaints
// - Memory → heap snapshots for leaks
`,
  },
  {
    question: "How do you deploy a Next.js app with Docker in standalone output mode?",
    difficulty: 'Medium',
    answer: `Next.js can produce a **self-contained output** optimized for Docker: minimal node_modules, only the needed files, tiny final image. Perfect for Kubernetes, AWS ECS, Fly.io, self-hosted servers.

**Enable standalone output** in \`next.config.js\`:
\`\`\`js
module.exports = {
  output: 'standalone',
};
\`\`\`

When you run \`npm run build\`, Next.js creates \`.next/standalone/\` containing a minimal \`server.js\` + only the npm packages actually used. The whole thing is self-sufficient.

**Multi-stage Dockerfile**:
\`\`\`dockerfile
# syntax=docker/dockerfile:1

### Stage 1 — install deps
FROM node:20-alpine AS deps
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci

### Stage 2 — build
FROM node:20-alpine AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
ENV NEXT_TELEMETRY_DISABLED=1
RUN npm run build

### Stage 3 — runtime (small image)
FROM node:20-alpine AS runner
WORKDIR /app

ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1

RUN addgroup --system --gid 1001 nodejs \\
 && adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs

EXPOSE 3000
ENV PORT=3000
ENV HOSTNAME="0.0.0.0"

CMD ["node", "server.js"]
\`\`\`

**Build and run**:
\`\`\`bash
docker build -t myapp .
docker run -p 3000:3000 -e DATABASE_URL=xxx myapp
\`\`\`

**Resulting image**: ~150-250 MB (vs 1GB+ without standalone).

**\`.dockerignore\`** — don't copy junk:
\`\`\`
node_modules
.next
.git
.env*.local
npm-debug.log
Dockerfile
README.md
.github
coverage
\`\`\`

**Environment variables**:
- **Build-time**: \`NEXT_PUBLIC_*\` must be present during \`npm run build\` (baked into client bundle).
- **Runtime**: server-only vars (DATABASE_URL, API keys) pass at \`docker run -e\` time.

**Health check** — add a route:
\`\`\`ts
// app/api/health/route.ts
export const dynamic = 'force-dynamic';
export async function GET() {
  return Response.json({ ok: true, uptime: process.uptime() });
}
\`\`\`

**Dockerfile with cache mounts (faster rebuilds)**:
\`\`\`dockerfile
FROM node:20-alpine AS deps
WORKDIR /app
COPY package.json package-lock.json ./
RUN --mount=type=cache,target=/root/.npm npm ci
\`\`\`

**Deploy targets**:
- **Fly.io** — \`flyctl launch\` auto-detects Next.js standalone.
- **AWS ECS / EKS** — push to ECR.
- **Google Cloud Run** — serverless container.
- **Self-hosted** with nginx reverse proxy.

**Pitfalls**:
- Forgetting to copy \`public/\` and \`.next/static/\` — assets 404.
- Not setting \`HOSTNAME="0.0.0.0"\` — container only listens on 127.0.0.1.
- Missing env vars at build time (baked \`NEXT_PUBLIC_*\`).
- Using \`npm start\` in standalone mode — runs the wrong server; use \`node server.js\`.`,
    hinglish: `### Standalone output — tiny Docker image

\`next.config.js\` me:
\\\`\\\`\\\`js
module.exports = {
  output: 'standalone',
};
\\\`\\\`\\\`

\`npm run build\` ke baad \`.next/standalone/\` me minimal server + sirf needed npm packages. Image 150-250 MB (normal 1GB+).

### Multi-stage Dockerfile

\\\`\\\`\\\`dockerfile
# syntax=docker/dockerfile:1

### Stage 1 — deps
FROM node:20-alpine AS deps
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci

### Stage 2 — build
FROM node:20-alpine AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
ENV NEXT_TELEMETRY_DISABLED=1
RUN npm run build

### Stage 3 — runtime
FROM node:20-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1

RUN addgroup --system --gid 1001 nodejs \\
 && adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs

EXPOSE 3000
ENV PORT=3000
ENV HOSTNAME="0.0.0.0"

CMD ["node", "server.js"]
\\\`\\\`\\\`

### Build + run

\\\`\\\`\\\`bash
docker build -t myapp .
docker run -p 3000:3000 -e DATABASE_URL=... myapp
\\\`\\\`\\\`

### \`.dockerignore\`

\\\`\\\`\\\`
node_modules
.next
.git
.env*.local
npm-debug.log
Dockerfile
README.md
.github
coverage
\\\`\\\`\\\`

Isse context chota rehta, build fast.

### Env vars — 2 types

**Build-time** (\`NEXT_PUBLIC_*\`): client bundle me bake ho jati hain — build time pe present honi chahiye
\\\`\\\`\\\`dockerfile
ENV NEXT_PUBLIC_API_URL=https://api.example.com
RUN npm run build
\\\`\\\`\\\`

**Runtime** (server-only like DATABASE_URL): \`docker run -e\` se pass
\\\`\\\`\\\`bash
docker run -e DATABASE_URL=xxx -e JWT_SECRET=yyy myapp
\\\`\\\`\\\`

### Health check endpoint

\\\`\\\`\\\`ts
// app/api/health/route.ts
export const dynamic = 'force-dynamic';

export async function GET() {
  return Response.json({
    ok: true,
    uptime: process.uptime(),
    timestamp: Date.now(),
  });
}
\\\`\\\`\\\`

Dockerfile me:
\\\`\\\`\\\`dockerfile
HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \\
  CMD wget --spider -q http://localhost:3000/api/health || exit 1
\\\`\\\`\\\`

### Deploy targets

- **Fly.io** — \`flyctl launch\` auto-detects
- **AWS ECS / EKS** — ECR me push
- **Google Cloud Run** — serverless container
- **Railway**, **Render** — simple PaaS
- **Self-hosted** — nginx reverse proxy

### Nginx reverse proxy (self-hosted)

\\\`\\\`\\\`nginx
upstream nextjs {
  server 127.0.0.1:3000;
}

server {
  listen 80;
  server_name example.com;

  location /_next/static/ {
    proxy_cache_valid 200 365d;
    expires 365d;
    proxy_pass http://nextjs;
  }

  location / {
    proxy_pass http://nextjs;
    proxy_set_header Host \$host;
    proxy_set_header X-Real-IP \$remote_addr;
    proxy_set_header X-Forwarded-For \$proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto \$scheme;
  }
}
\\\`\\\`\\\`

### Mistakes

- ❌ \`public/\` ya \`.next/static\` copy bhoolna — 404
- ❌ \`HOSTNAME="0.0.0.0"\` set nahi — container 127.0.0.1 pe sunta, externally unreachable
- ❌ \`NEXT_PUBLIC_*\` env runtime pe dena — build time me baked, runtime me koi effect nahi
- ❌ \`npm start\` CMD me — standalone me server.js directly chahiye
- ❌ Alpine image + native modules (Prisma) issue — use \`node:20-slim\` for native bindings`,
    example: `// ========== 1. next.config.js ==========
/** @type {import('next').NextConfig} */
module.exports = {
  output: 'standalone',   // required for minimal Docker image

  images: {
    // If using next/image with remote URLs
    remotePatterns: [
      { protocol: 'https', hostname: 'cdn.example.com' },
    ],
  },

  // Optional: disable telemetry in build
  experimental: {
    // ...
  },
};

// ========== 2. Dockerfile (production-grade) ==========
# syntax=docker/dockerfile:1

#---------- Stage 1: install dependencies
FROM node:20-alpine AS deps
RUN apk add --no-cache libc6-compat
WORKDIR /app

# Copy only files needed for install (better caching)
COPY package.json package-lock.json* ./
# If using pnpm/yarn:
# COPY pnpm-lock.yaml ./
# COPY yarn.lock ./

RUN --mount=type=cache,target=/root/.npm npm ci --prefer-offline --no-audit

#---------- Stage 2: build
FROM node:20-alpine AS builder
WORKDIR /app

COPY --from=deps /app/node_modules ./node_modules
COPY . .

# Build-time env (NEXT_PUBLIC_* must be present here)
ARG NEXT_PUBLIC_SITE_URL
ENV NEXT_PUBLIC_SITE_URL=$NEXT_PUBLIC_SITE_URL
ENV NEXT_TELEMETRY_DISABLED=1

RUN npm run build

# If using Prisma, generate client here
# RUN npx prisma generate

#---------- Stage 3: runtime (smallest)
FROM node:20-alpine AS runner
WORKDIR /app

ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1

# Non-root user for security
RUN addgroup --system --gid 1001 nodejs \\
 && adduser --system --uid 1001 nextjs

# Copy only standalone server + public + .next/static
COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs

EXPOSE 3000

ENV PORT=3000
ENV HOSTNAME="0.0.0.0"

# Optional health check
HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \\
  CMD wget --spider -q http://localhost:3000/api/health || exit 1

CMD ["node", "server.js"]

// ========== 3. .dockerignore ==========
# Node
node_modules
npm-debug.log*
yarn-debug.log*
.yarn

# Next.js
.next
out

# Env (secrets)
.env
.env.local
.env.*.local

# Git
.git
.gitignore

# Editors
.vscode
.idea

# OS
.DS_Store
Thumbs.db

# Build output
dist
build

# Tests
coverage
.nyc_output

# Docs
README.md
*.md

# Docker (not needed inside container)
Dockerfile
docker-compose.yml

# CI
.github
.circleci

// ========== 4. Build & run ==========
# Build with build-time args
docker build \\
  --build-arg NEXT_PUBLIC_SITE_URL=https://example.com \\
  -t myapp:latest \\
  .

# Run with runtime env
docker run -p 3000:3000 \\
  -e DATABASE_URL=postgres://... \\
  -e JWT_SECRET=very-long-secret \\
  -e STRIPE_SECRET_KEY=sk_live_... \\
  myapp:latest

# Logs
docker logs -f <container-id>

// ========== 5. docker-compose.yml (full stack) ==========
version: '3.8'
services:
  web:
    build:
      context: .
      args:
        NEXT_PUBLIC_SITE_URL: https://example.com
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
      - DATABASE_URL=postgres://user:pass@db:5432/myapp
      - JWT_SECRET=\${JWT_SECRET}
    depends_on:
      db:
        condition: service_healthy
    restart: unless-stopped

  db:
    image: postgres:16-alpine
    environment:
      POSTGRES_USER: user
      POSTGRES_PASSWORD: pass
      POSTGRES_DB: myapp
    volumes:
      - pgdata:/var/lib/postgresql/data
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U user"]
      interval: 10s
      retries: 5

  redis:
    image: redis:7-alpine
    restart: unless-stopped

volumes:
  pgdata:

// Run: docker-compose up -d

// ========== 6. Health check endpoint ==========
// app/api/health/route.ts
export const dynamic = 'force-dynamic';

export async function GET() {
  const checks = {
    ok: true,
    uptime: Math.floor(process.uptime()),
    memory: process.memoryUsage().rss,
    timestamp: new Date().toISOString(),
  };

  try {
    // Optional: verify critical deps
    // await prisma.$queryRaw\`SELECT 1\`;
    return Response.json(checks, { status: 200 });
  } catch (err) {
    return Response.json({ ...checks, ok: false }, { status: 503 });
  }
}

// ========== 7. Fly.io deployment ==========
# fly.toml (auto-generated by flyctl launch)
app = "myapp"
primary_region = "bom"  # Mumbai

[build]

[http_service]
  internal_port = 3000
  force_https = true
  auto_stop_machines = true
  auto_start_machines = true
  min_machines_running = 0

[[http_service.checks]]
  grace_period = "10s"
  interval = "30s"
  method = "GET"
  timeout = "5s"
  path = "/api/health"

# Deploy: flyctl deploy

// ========== 8. Nginx reverse proxy (self-hosted) ==========
# /etc/nginx/sites-available/example.com
upstream nextjs {
  server 127.0.0.1:3000;
  keepalive 32;
}

server {
  listen 80;
  server_name example.com;
  return 301 https://$host$request_uri;
}

server {
  listen 443 ssl http2;
  server_name example.com;

  ssl_certificate /etc/letsencrypt/live/example.com/fullchain.pem;
  ssl_certificate_key /etc/letsencrypt/live/example.com/privkey.pem;

  gzip on;
  gzip_types text/plain text/css application/javascript application/json;

  # Long cache for immutable static assets
  location /_next/static/ {
    proxy_cache_valid 200 1y;
    expires 1y;
    add_header Cache-Control "public, immutable";
    proxy_pass http://nextjs;
  }

  location /public/ {
    expires 30d;
    proxy_pass http://nextjs;
  }

  location / {
    proxy_pass http://nextjs;
    proxy_http_version 1.1;
    proxy_set_header Upgrade $http_upgrade;
    proxy_set_header Connection "upgrade";
    proxy_set_header Host $host;
    proxy_set_header X-Real-IP $remote_addr;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto $scheme;
    proxy_read_timeout 60s;
  }
}
`,
  },
  {
    question: "How do you set up basic monitoring and observability for a Next.js app in production?",
    difficulty: 'Medium',
    answer: `Observability has three pillars:
1. **Logs** — structured, searchable text of what happened.
2. **Metrics** — numeric time series (request count, latency, error rate).
3. **Traces** — track a single request across services (database → API → upstream).

**Logs** — covered in the earlier logging question. Use \`pino\`, ship to Datadog/Logtail/CloudWatch. Add request IDs.

**Metrics** — Web Vitals + server metrics:
- **Vercel Analytics** / **Speed Insights** — real user metrics (RUM) built-in on Vercel.
- **Grafana + Prometheus** — self-hosted metrics; scrape from your Node process via \`prom-client\`.
- **Datadog, New Relic** — managed, agent-based.
- **PostHog** — product analytics + metrics, OSS option.

**Traces** — distributed tracing:
- **OpenTelemetry** is the standard. Next.js has built-in OTel support.
- Integrates with Jaeger, Zipkin, Honeycomb, Grafana Tempo, Datadog APM, etc.

**Set up OpenTelemetry** in Next.js:
\`\`\`ts
// instrumentation.ts (project root)
export async function register() {
  if (process.env.NEXT_RUNTIME === 'nodejs') {
    await import('./instrumentation.node');
  }
}
\`\`\`

\`\`\`ts
// instrumentation.node.ts
import { registerOTel } from '@vercel/otel';

registerOTel({
  serviceName: 'my-nextjs-app',
  // Exports via OTLP to any OTel-compatible backend
});
\`\`\`

\`\`\`js
// next.config.js
module.exports = {
  experimental: { instrumentationHook: true },  // not needed in Next 15+
};
\`\`\`

Next.js auto-instruments routes and fetch calls — you see each request's spans in your tracing backend.

**Error tracking** — Sentry integrates with Next.js and captures JS errors + source-mapped stack traces.

**Uptime & status pages**:
- **Better Uptime, UptimeRobot, Pingdom** — ping your /health endpoint.
- Alert channels: Slack, PagerDuty, SMS.

**Alerts** — set thresholds:
- Error rate > 1% for 5 min → page oncall.
- p95 latency > 2s for 10 min → warning.
- Disk > 85% → warning.
- No request in 10 min at peak hours → investigate.

**Dashboards** — build one per critical flow:
- User journey: signup → login → first action → retention.
- API: request count, p50/p95 latency, error rate by route.
- Infrastructure: CPU, memory, DB connections, cache hit rate.

**Business metrics** — track signups, revenue, feature usage — not just technical metrics.

**Vercel-managed setup** (fastest):
- Speed Insights + Analytics in \`app/layout.tsx\`.
- Sentry for errors.
- Logs flow to Vercel; connect Datadog/Logtail via log drains.
- Alerts in Vercel dashboard.`,
    hinglish: `### 3 pillars of observability

| Pillar | Kya | Tools |
|---|---|---|
| **Logs** | Kya hua | pino, Datadog, Logtail, CloudWatch |
| **Metrics** | Kitna/kaisa | Grafana, Prometheus, Datadog |
| **Traces** | Request journey | OpenTelemetry, Jaeger, Honeycomb |

### Logs (quick recap)

\`pino\` + request ID middleware, Datadog/Logtail me ship. Sensitive data redact. Structured JSON.

### Metrics setup

**Vercel Analytics + Speed Insights** (easiest, free hobby):
\\\`\\\`\\\`jsx
// app/layout.tsx
import { SpeedInsights } from '@vercel/speed-insights/next';
import { Analytics } from '@vercel/analytics/react';

export default function Layout({ children }) {
  return (
    <html><body>
      {children}
      <SpeedInsights />
      <Analytics />
    </body></html>
  );
}
\\\`\\\`\\\`

**Self-hosted Prometheus metrics**:
\\\`\\\`\\\`ts
// app/api/metrics/route.ts
import { register, Counter, Histogram } from 'prom-client';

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

export async function GET() {
  return new Response(await register.metrics(), {
    headers: { 'Content-Type': register.contentType },
  });
}
\\\`\\\`\\\`

Fir Prometheus /api/metrics scrape karega.

### Traces — OpenTelemetry

\\\`\\\`\\\`bash
npm install @vercel/otel @opentelemetry/api
\\\`\\\`\\\`

\\\`\\\`\\\`ts
// instrumentation.ts (project root)
export async function register() {
  if (process.env.NEXT_RUNTIME === 'nodejs') {
    await import('./instrumentation.node');
  }
}

// instrumentation.node.ts
import { registerOTel } from '@vercel/otel';

registerOTel({
  serviceName: 'my-nextjs-app',
  // Default export via OTLP
});
\\\`\\\`\\\`

Auto-instrumented: fetch calls, Route Handlers, Server Components. Spans backend me dikhte (Honeycomb, Jaeger, Datadog APM).

Custom spans:
\\\`\\\`\\\`ts
import { trace } from '@opentelemetry/api';

const tracer = trace.getTracer('my-app');

export async function doWork() {
  return tracer.startActiveSpan('doWork', async (span) => {
    try {
      const result = await heavyOp();
      span.setAttribute('result.size', result.length);
      return result;
    } finally {
      span.end();
    }
  });
}
\\\`\\\`\\\`

### Error tracking — Sentry

\\\`\\\`\\\`bash
npm install @sentry/nextjs
npx @sentry/wizard@latest -i nextjs
\\\`\\\`\\\`

Auto-captures errors (server + client), source maps, user context, breadcrumbs, release tracking.

### Uptime monitoring

- **Better Uptime** / **UptimeRobot** / **Pingdom**
- \`/api/health\` endpoint ko ping karte rehte
- Slack, PagerDuty, SMS alerts

### Alerts — thresholds

| Metric | Threshold | Severity |
|---|---|---|
| Error rate | > 1% for 5min | **Page** |
| p95 latency | > 2s for 10min | Warning |
| Memory | > 90% | Warning |
| Disk | > 85% | Warning |
| 0 requests in 10min (peak) | Investigate | Warning |
| Payment failure rate > 5% | **Page** | Critical |

### Dashboards

Per critical flow banao:
- **User journey**: signup → login → activation → retention
- **API**: req/sec, p50/p95 latency, error rate by route
- **Infra**: CPU, RAM, DB connections, cache hit rate
- **Business**: signups, revenue, feature adoption

### Vercel-managed stack (fastest)

1. SpeedInsights + Analytics
2. Sentry for errors
3. Vercel logs → Datadog/Logtail via log drain
4. Vercel alerts dashboard

### Mistakes

- ❌ Sirf technical metrics — business metrics miss (signups, revenue)
- ❌ Logs me PII leak — GDPR issue
- ❌ 100% sampling tracing — expensive, high volume me
- ❌ Alert fatigue — every warning = page; prioritize
- ❌ No runbook — alert aya, oncall kya kare pata nahi`,
    example: `// ========== 1. OpenTelemetry setup ==========
// npm install @vercel/otel @opentelemetry/api

// instrumentation.ts (project root — Next detects automatically)
export async function register() {
  if (process.env.NEXT_RUNTIME === 'nodejs') {
    const { registerOTel } = await import('@vercel/otel');
    registerOTel({
      serviceName: 'my-nextjs-app',
      // Configured via OTEL_* env vars OR explicitly:
      // traceExporter: new OTLPTraceExporter({
      //   url: 'https://api.honeycomb.io/v1/traces',
      //   headers: { 'x-honeycomb-team': process.env.HONEYCOMB_API_KEY! },
      // }),
    });
  }
}

// .env
// OTEL_SERVICE_NAME=my-nextjs-app
// OTEL_EXPORTER_OTLP_ENDPOINT=https://api.honeycomb.io/v1/traces
// OTEL_EXPORTER_OTLP_HEADERS=x-honeycomb-team=YOUR_KEY

// ========== 2. Custom spans ==========
// lib/tracing.ts
import { trace, SpanStatusCode } from '@opentelemetry/api';

const tracer = trace.getTracer('my-nextjs-app');

export async function withSpan<T>(
  name: string,
  fn: () => Promise<T>,
  attributes: Record<string, string | number | boolean> = {}
): Promise<T> {
  return tracer.startActiveSpan(name, async (span) => {
    try {
      Object.entries(attributes).forEach(([k, v]) => span.setAttribute(k, v));
      const result = await fn();
      span.setStatus({ code: SpanStatusCode.OK });
      return result;
    } catch (err) {
      span.setStatus({ code: SpanStatusCode.ERROR, message: (err as Error).message });
      span.recordException(err as Error);
      throw err;
    } finally {
      span.end();
    }
  });
}

// Usage
import { withSpan } from '@/lib/tracing';

export async function GET(req: Request) {
  const posts = await withSpan('fetch-posts', async () => {
    return prisma.post.findMany();
  }, { 'db.table': 'post' });

  return Response.json(posts);
}

// ========== 3. Prometheus metrics endpoint ==========
// npm install prom-client

// lib/metrics.ts
import { register, Counter, Histogram, Gauge, collectDefaultMetrics } from 'prom-client';

collectDefaultMetrics();   // Node CPU, memory, GC, event loop

export const httpRequests = new Counter({
  name: 'http_requests_total',
  help: 'Total HTTP requests',
  labelNames: ['method', 'route', 'status'] as const,
});

export const httpDuration = new Histogram({
  name: 'http_request_duration_seconds',
  help: 'HTTP request duration',
  labelNames: ['method', 'route'] as const,
  buckets: [0.01, 0.05, 0.1, 0.25, 0.5, 1, 2.5, 5, 10],
});

export const dbConnections = new Gauge({
  name: 'db_active_connections',
  help: 'Active DB connections',
});

export { register };

// app/api/metrics/route.ts
import { register } from '@/lib/metrics';

export async function GET() {
  return new Response(await register.metrics(), {
    headers: { 'Content-Type': register.contentType },
  });
}

// Use in your routes
import { httpRequests, httpDuration } from '@/lib/metrics';

export async function GET() {
  const end = httpDuration.startTimer({ method: 'GET', route: '/api/users' });
  try {
    const users = await prisma.user.findMany();
    httpRequests.inc({ method: 'GET', route: '/api/users', status: '200' });
    return Response.json(users);
  } catch (err) {
    httpRequests.inc({ method: 'GET', route: '/api/users', status: '500' });
    throw err;
  } finally {
    end();
  }
}

// ========== 4. Sentry setup ==========
// npm install @sentry/nextjs
// npx @sentry/wizard@latest -i nextjs
// Creates:
//   - sentry.client.config.ts
//   - sentry.server.config.ts
//   - sentry.edge.config.ts
//   - wraps next.config.js with withSentryConfig

// sentry.client.config.ts
import * as Sentry from '@sentry/nextjs';

Sentry.init({
  dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,
  tracesSampleRate: 0.1,
  replaysSessionSampleRate: 0.1,
  replaysOnErrorSampleRate: 1,
  integrations: [
    Sentry.replayIntegration({ maskAllText: true, blockAllMedia: true }),
  ],
  environment: process.env.NEXT_PUBLIC_ENV,
  beforeSend(event) {
    // Scrub sensitive data
    if (event.request?.cookies) delete event.request.cookies;
    return event;
  },
});

// ========== 5. Health endpoint ==========
// app/api/health/route.ts
import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function GET() {
  const checks: Record<string, any> = {
    ok: true,
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
    version: process.env.APP_VERSION ?? 'dev',
  };

  // Check DB
  try {
    await prisma.$queryRaw\`SELECT 1\`;
    checks.db = 'ok';
  } catch (err) {
    checks.db = 'error';
    checks.ok = false;
  }

  // Check Redis
  try {
    await redis.ping();
    checks.redis = 'ok';
  } catch {
    checks.redis = 'error';
    checks.ok = false;
  }

  return NextResponse.json(checks, { status: checks.ok ? 200 : 503 });
}

// ========== 6. Uptime monitoring with Better Uptime ==========
// 1. Sign up at betteruptime.com
// 2. Add monitor → URL: https://example.com/api/health
// 3. Check every: 30s
// 4. Alerts: Slack #alerts, SMS to oncall
// 5. On-call rotation via schedule

// ========== 7. Grafana dashboard JSON (simplified) ==========
// Dashboard: HTTP metrics
// - Panel: Request rate (rate(http_requests_total[5m]))
// - Panel: p95 latency (histogram_quantile(0.95, rate(http_request_duration_seconds_bucket[5m])))
// - Panel: Error rate (sum(rate(http_requests_total{status=~"5.."}[5m])) / sum(rate(http_requests_total[5m])))
// - Panel: Memory (process_resident_memory_bytes)

// ========== 8. Alert rules (Prometheus) ==========
// groups:
//   - name: nextjs-app
//     rules:
//       - alert: HighErrorRate
//         expr: sum(rate(http_requests_total{status=~"5.."}[5m])) / sum(rate(http_requests_total[5m])) > 0.01
//         for: 5m
//         labels: { severity: critical }
//         annotations:
//           summary: "Error rate > 1% for 5 minutes"
//           runbook: "https://wiki/runbooks/high-error-rate"
//
//       - alert: HighLatency
//         expr: histogram_quantile(0.95, rate(http_request_duration_seconds_bucket[5m])) > 2
//         for: 10m
//         labels: { severity: warning }
//         annotations:
//           summary: "p95 latency > 2s"

// ========== 9. Business metrics example ==========
import { trace } from '@opentelemetry/api';

export async function trackSignup(userId: string, plan: string, source: string) {
  // Custom event
  const span = trace.getTracer('biz').startSpan('user.signup');
  span.setAttributes({
    'user.id': userId,
    'user.plan': plan,
    'user.source': source,
  });
  span.end();

  // Also send to product analytics (PostHog, Mixpanel)
  await fetch('https://app.posthog.com/capture', {
    method: 'POST',
    body: JSON.stringify({
      api_key: process.env.POSTHOG_KEY,
      event: 'user_signed_up',
      distinct_id: userId,
      properties: { plan, source },
    }),
  });
}
`,
  },
  {
    question: "What is Partial Prerendering (PPR) in Next.js, and what problem does it solve?",
    difficulty: 'Hard',
    answer: `**Partial Prerendering (PPR)** is a Next.js rendering model (experimental in 14, stable in 15+) that combines **static** and **dynamic** rendering in the **same page**. The static shell loads instantly; dynamic parts stream in as they become ready.

**Old trade-off**:
- **Static** (SSG) → fast but can't show personalized data (user name, cart count, prices).
- **Dynamic** (SSR) → personalized but TTFB suffers because every request re-renders everything.

**PPR gives you both**: the page's layout, nav, footer, and above-the-fold shell are **prerendered at build**; dynamic parts (wrapped in \`<Suspense>\`) are **streamed per request**.

**Example**:
\`\`\`tsx
// app/page.tsx
import { Suspense } from 'react';
import { cookies } from 'next/headers';

export const experimental_ppr = true;

export default function Home() {
  return (
    <>
      {/* All of this is prerendered at build */}
      <Header />
      <Hero />
      <ProductGrid />

      {/* Dynamic — streams in at request time */}
      <Suspense fallback={<CartSkeleton />}>
        <UserCart />
      </Suspense>
    </>
  );
}

async function UserCart() {
  const userId = cookies().get('userId')?.value;   // dynamic — forces streaming
  const cart = await fetchCart(userId);
  return <div>{cart.items.length} items</div>;
}
\`\`\`

The user sees the full prerendered page instantly; the cart count appears once the server resolves it — zero blocking.

**Enable in \`next.config.js\`**:
\`\`\`js
module.exports = {
  experimental: { ppr: 'incremental' },  // opt-in per route
  // or ppr: true (all routes)
};
\`\`\`

**Dynamic signals** inside a Suspense boundary that trigger streaming:
- \`cookies()\`, \`headers()\`, \`draftMode()\`
- \`searchParams\`
- \`fetch\` with \`cache: 'no-store'\` or \`next: { revalidate: 0 }\`

Outside a Suspense boundary, these force the whole page dynamic — defeating PPR. That's why you **must wrap dynamic parts in Suspense**.

**Before PPR**: you had to choose per route — ISR with revalidate (stale data for some users) or SSR (slower TTFB for all).

**After PPR**: static shell for everyone + personalized bits streamed → best of both.

**Catches**:
- Still experimental — API may change.
- Only Vercel/supported runtimes have full PPR benefits (requires streaming infra).
- Must be deliberate about Suspense boundaries.
- Debugging mix of static + dynamic is new territory.

**Related**: \`loading.tsx\` + Suspense already give you partial streaming within a single request; PPR extends this by prerendering the shell at build time, so there's no server render at all for the static portion.`,
    hinglish: `### Problem PPR solve karta hai

**Trade-off pehle**:
- **Static (SSG)** → fast TTFB, lekin personalized data nahi (user name, cart, prices)
- **Dynamic (SSR)** → personalized but slow TTFB

**PPR**: ek hi page me **dono** — static shell (instant), dynamic parts (stream in).

### Visual

\\\`\\\`\\\`
Normal SSR:
Request → [server renders WHOLE page] → HTML sent → user sees

PPR:
Request → [prerendered shell INSTANT] → [dynamic parts stream when ready]
         ↑ zero wait for user                ↑ background
\\\`\\\`\\\`

### Example

\\\`\\\`\\\`jsx
// app/page.tsx
import { Suspense } from 'react';
import { cookies } from 'next/headers';

export const experimental_ppr = true;

export default function Home() {
  return (
    <>
      {/* Prerendered at BUILD */}
      <Header />
      <Hero />
      <ProductGrid />

      {/* Dynamic — streams per request */}
      <Suspense fallback={<CartSkeleton />}>
        <UserCart />
      </Suspense>
    </>
  );
}

async function UserCart() {
  const userId = cookies().get('userId')?.value;  // dynamic signal
  const cart = await fetchCart(userId);
  return <span>Cart: {cart.items.length}</span>;
}
\\\`\\\`\\\`

### Enable

\\\`\\\`\\\`js
// next.config.js
module.exports = {
  experimental: {
    ppr: 'incremental',   // opt-in per route
    // or: ppr: true    (all routes)
  },
};
\\\`\\\`\\\`

Per-route:
\\\`\\\`\\\`jsx
// app/page.tsx
export const experimental_ppr = true;
\\\`\\\`\\\`

### Dynamic signals — Suspense ke ANDAR hone chahiye

Yeh signals dynamic render force karte hain:
- \`cookies()\`, \`headers()\`, \`draftMode()\`
- \`searchParams\` prop
- \`fetch\` with \`cache: 'no-store'\` or \`revalidate: 0\`

**Suspense ke bahar** inhe use kiya → pura page dynamic → PPR benefit gaya.
**Suspense ke andar** → sirf us component streams → shell static rehta.

### E-commerce example

\\\`\\\`\\\`jsx
export const experimental_ppr = true;

export default function Product({ params }) {
  return (
    <>
      {/* Static for all users — prerendered */}
      <ProductDetails id={params.id} />
      <RelatedProducts id={params.id} />
      <Footer />

      {/* Dynamic per user */}
      <Suspense fallback={<div>Loading cart...</div>}>
        <CartButton />
      </Suspense>

      <Suspense fallback={<div>Loading stock...</div>}>
        <LiveStock id={params.id} />
      </Suspense>

      <Suspense fallback={<div>Loading recommendations...</div>}>
        <PersonalizedRecs />
      </Suspense>
    </>
  );
}
\\\`\\\`\\\`

### Before vs After

| Scenario | Pre-PPR | PPR |
|---|---|---|
| E-commerce PDP (static shell + live cart) | Choose SSR (slow) or SSG (stale cart) | Both |
| Blog with user comment count | Same dilemma | Both |
| Dashboard with static chrome + live data | Had to SSR | Both |

### Caveats

- **Experimental** — API may change (stable soon in Next 15+)
- **Vercel/edge** best supported; self-hosted me partial
- **Suspense boundaries careful** — galat jagah = PPR broken
- **Debugging** new territory — dev tools catching up

### \`loading.tsx\` se farak

\`loading.tsx\` + Suspense already give **per-request streaming**. PPR extra: **shell prerender at build**, zero server time for static part.

### Mistakes

- ❌ Dynamic signal (\`cookies()\`) Suspense ke BAHAR use — pura page dynamic
- ❌ \`experimental_ppr = true\` per-route bhoolna agar incremental mode on
- ❌ Suspense fallback me important content — flash of loader UX
- ❌ "PPR on karke sab fast ho jayega" expect — Suspense boundaries deliberately plan karni padti`,
    example: `// ========== 1. Enable PPR ==========
// next.config.js
/** @type {import('next').NextConfig} */
module.exports = {
  experimental: {
    ppr: 'incremental',   // opt-in per route
    // ppr: true,          // all routes
  },
};

// ========== 2. Basic PPR page ==========
// app/page.tsx
import { Suspense } from 'react';
import { cookies } from 'next/headers';

export const experimental_ppr = true;

export default function Home() {
  return (
    <main>
      {/* Static for all — prerendered */}
      <h1>Welcome to our store</h1>
      <HeroBanner />
      <FeaturedProducts />

      {/* Dynamic per user — streamed */}
      <Suspense fallback={<CartBadgeSkeleton />}>
        <UserCartBadge />
      </Suspense>

      <Footer />
    </main>
  );
}

async function UserCartBadge() {
  const userId = cookies().get('userId')?.value;
  if (!userId) return <span>0 items</span>;

  const cart = await fetchCart(userId);
  return <span>{cart.items.length} items in cart</span>;
}

function CartBadgeSkeleton() {
  return <span className="skeleton w-16 h-4" />;
}

// ========== 3. E-commerce Product Detail Page (PDP) ==========
// app/products/[slug]/page.tsx
import { Suspense } from 'react';
import { cookies } from 'next/headers';
import { notFound } from 'next/navigation';

export const experimental_ppr = true;

export default async function ProductPage({ params }: { params: { slug: string } }) {
  // This is STATIC — cached at build / revalidated via ISR
  const product = await getProduct(params.slug);
  if (!product) notFound();

  return (
    <article>
      {/* All prerendered — same for everyone, instant */}
      <ProductImages images={product.images} />
      <h1>{product.name}</h1>
      <p>{product.description}</p>
      <ProductSpecs product={product} />

      {/* Streamed per request */}
      <Suspense fallback={<PriceSkeleton />}>
        <LivePrice productId={product.id} />
      </Suspense>

      <Suspense fallback={<StockSkeleton />}>
        <StockStatus productId={product.id} />
      </Suspense>

      <Suspense fallback={<RecommendationsSkeleton />}>
        <PersonalizedRecs userId={cookies().get('userId')?.value} />
      </Suspense>

      {/* More static content */}
      <ReviewsStatic productId={product.id} />
    </article>
  );
}

async function LivePrice({ productId }: { productId: string }) {
  // No-cache fetch — dynamic
  const price = await fetch(\`https://api.example.com/price/\${productId}\`, {
    cache: 'no-store',
  }).then(r => r.json());

  return (
    <div>
      <span className="price">₹{price.current}</span>
      {price.discount > 0 && (
        <>
          <span className="original">₹{price.original}</span>
          <span className="save">Save {price.discount}%</span>
        </>
      )}
    </div>
  );
}

async function StockStatus({ productId }: { productId: string }) {
  const stock = await fetch(\`/api/stock/\${productId}\`, {
    cache: 'no-store',
  }).then(r => r.json());

  if (stock.quantity === 0) return <p className="out-of-stock">Out of stock</p>;
  if (stock.quantity < 10) return <p className="low-stock">Only {stock.quantity} left!</p>;
  return <p className="in-stock">In stock</p>;
}

async function PersonalizedRecs({ userId }: { userId?: string }) {
  if (!userId) return null;

  const recs = await fetch(\`/api/recommendations?userId=\${userId}\`, {
    cache: 'no-store',
  }).then(r => r.json());

  return (
    <section>
      <h3>Recommended for you</h3>
      <ul>{recs.map((r: any) => <li key={r.id}>{r.name}</li>)}</ul>
    </section>
  );
}

// ========== 4. Dashboard with mix of static + dynamic ==========
// app/dashboard/page.tsx
import { Suspense } from 'react';
import { auth } from '@/auth';

export const experimental_ppr = true;

export default function Dashboard() {
  return (
    <>
      {/* Static chrome — same for all signed-in users */}
      <DashboardHeader />
      <NavSidebar />

      <main>
        {/* Static — generic welcome */}
        <section>
          <h1>Dashboard</h1>
          <p>Welcome back!</p>
        </section>

        {/* Dynamic per user */}
        <Suspense fallback={<UserNameSkeleton />}>
          <UserGreeting />
        </Suspense>

        <Suspense fallback={<StatsSkeleton />}>
          <UserStats />
        </Suspense>

        <Suspense fallback={<ActivitySkeleton />}>
          <RecentActivity />
        </Suspense>
      </main>
    </>
  );
}

async function UserGreeting() {
  const session = await auth();
  return <h2>Hello, {session?.user?.name}!</h2>;
}

// ========== 5. ❌ Breaking PPR — dynamic signal OUTSIDE Suspense ==========
export const experimental_ppr = true;

export default function BadPage() {
  const session = await auth();   // ❌ cookies() reached OUTSIDE Suspense
  // → entire page becomes dynamic, no prerender

  return (
    <>
      <Header />
      <p>Hi, {session?.user?.name}</p>
      <ProductGrid />
    </>
  );
}

// ✓ FIX — move dynamic into a Suspense boundary
export default function GoodPage() {
  return (
    <>
      <Header />
      <Suspense fallback={<span>Loading...</span>}>
        <UserGreeting />
      </Suspense>
      <ProductGrid />
    </>
  );
}

async function UserGreeting() {
  const session = await auth();
  return <p>Hi, {session?.user?.name}</p>;
}

// ========== 6. Monitoring PPR ==========
// Chrome DevTools → Network tab → observe:
// - Initial HTML: has shell + Suspense fallbacks
// - Streaming chunks: dynamic parts replace fallbacks progressively

// Vercel analytics shows separate TTFB for static vs dynamic parts

// ========== Related — why loading.tsx isn't enough ==========
// loading.tsx: entire page's server work happens FIRST, loading shown while rendering
// PPR: part of page is ALREADY prerendered — zero server time for shell
//
// They compose: a PPR route can have loading.tsx that shows while static+dynamic initial render happens
`,
  },
  {
    question: "How do you optimize images in Next.js, and what are common pitfalls?",
    difficulty: 'Medium',
    answer: `The **\`next/image\` component** is Next.js's optimized image solution. It handles format conversion (WebP/AVIF), responsive sizing, lazy loading, blur placeholders, and prevents layout shift.

**Basic usage**:
\`\`\`tsx
import Image from 'next/image';
import photo from '@/public/photo.jpg';

// Imported — dimensions inferred, blurDataURL available
<Image src={photo} alt="Office" placeholder="blur" />

// Remote — must specify width/height
<Image
  src="https://cdn.example.com/pic.jpg"
  width={800}
  height={600}
  alt=""
  sizes="(max-width: 768px) 100vw, 800px"
/>

// Fill a container
<div style={{ position: 'relative', aspectRatio: '16 / 9' }}>
  <Image src="/banner.jpg" alt="" fill style={{ objectFit: 'cover' }} />
</div>
\`\`\`

**What Next.js does for you**:
1. **Format conversion** — serves AVIF → WebP → original based on browser.
2. **Responsive sizes** — generates multiple widths, uses \`srcset\`.
3. **Lazy loading** — \`loading="lazy"\` by default (except \`priority\`).
4. **Blur placeholder** — \`placeholder="blur"\` prevents blank space.
5. **CLS prevention** — reserves space via width/height.
6. **Caching** — optimized images cached at CDN / \`.next/cache\`.

**Configure remote patterns** (required for non-local images):
\`\`\`js
module.exports = {
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'cdn.sanity.io' },
      { protocol: 'https', hostname: 'images.unsplash.com', pathname: '/photo-*' },
    ],
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 86400,  // 1 day
  },
};
\`\`\`

**Priority** — mark LCP images (hero, above-the-fold):
\`\`\`tsx
<Image src={hero} alt="" priority />
\`\`\`
Preloaded, loaded eagerly — better LCP.

**Sizes prop** — tell browser how wide the image will be at each breakpoint:
\`\`\`tsx
<Image
  src={photo}
  sizes="(max-width: 640px) 100vw,
         (max-width: 1024px) 50vw,
         800px"
  alt=""
  fill
/>
\`\`\`
Without \`sizes\`, browser picks a large size by default.

**Common pitfalls**:
- ❌ Not setting \`priority\` on hero → LCP suffers.
- ❌ No \`sizes\` prop with \`fill\` → downloads oversized images.
- ❌ Missing \`remotePatterns\` → runtime error.
- ❌ Loading hundreds of images without pagination → IntersectionObserver overload.
- ❌ Using \`<img>\` instead of \`<Image>\` → no optimization, CLS, bad LCP.
- ❌ \`quality={100}\` everywhere → huge files; 75 is a good default.
- ❌ SVG with \`<Image>\` — pass through static, better as inline SVG or regular \`<img>\`.
- ❌ Stock photo CDNs returning JPEG → Next.js can't improve already-compressed images much; configure your CDN to send the real original.

**Image CDN alternatives**: Cloudinary, imgix, Vercel's built-in image optimization, Cloudflare Images — handle more transformations (watermarks, cropping, background removal).`,
    hinglish: `### \`next/image\` basics

Automatic: format convert (AVIF/WebP), responsive \`srcset\`, lazy load, blur placeholder, CLS prevention.

\\\`\\\`\\\`jsx
import Image from 'next/image';

// Static import — width/height auto
import photo from '@/public/photo.jpg';
<Image src={photo} alt="Office" placeholder="blur" />

// Remote — width/height required
<Image
  src="https://cdn.example.com/pic.jpg"
  width={800}
  height={600}
  alt=""
  sizes="(max-width: 768px) 100vw, 800px"
/>

// Fill container
<div style={{ position: 'relative', aspectRatio: '16/9' }}>
  <Image src="/banner.jpg" alt="" fill style={{ objectFit: 'cover' }} />
</div>
\\\`\\\`\\\`

### Config

\\\`\\\`\\\`js
// next.config.js
module.exports = {
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'cdn.sanity.io' },
      { protocol: 'https', hostname: 'images.unsplash.com' },
    ],
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 86400,
  },
};
\\\`\\\`\\\`

### Priority — hero/above-fold images

\\\`\\\`\\\`jsx
<Image src={hero} alt="" priority />
\\\`\\\`\\\`

Preload, eager load → LCP better.

### \`sizes\` prop — critical for \`fill\` or responsive

Browser ko batao — kaise widths chahiye different breakpoints pe:

\\\`\\\`\\\`jsx
<Image
  src={photo}
  sizes="(max-width: 640px) 100vw,
         (max-width: 1024px) 50vw,
         800px"
  alt=""
  fill
/>
\\\`\\\`\\\`

Bina \`sizes\`, browser biggest download kar leta.

### Quality tuning

\\\`\\\`\\\`jsx
<Image src={photo} alt="" quality={75} />  {/* default 75, 1-100 */}
\\\`\\\`\\\`

75 sweet spot — barely noticeable loss, big file saving. Thumbnails \`quality={60}\` OK.

### Common pitfalls

- ❌ **Hero pe \`priority\` nahi** — LCP degrade
- ❌ **\`fill\` + no \`sizes\`** — oversized download
- ❌ **\`remotePatterns\` miss** — runtime error
- ❌ **100s images bina pagination** — IntersectionObserver overload
- ❌ **\`<img>\` use karna** — no optimization
- ❌ **\`quality={100}\`** — huge, 75 kaafi
- ❌ **SVG \`<Image>\` me** — SVG scalable, direct use karo

### Image CDN alternatives

- **Cloudinary** — most features, transformations, free tier generous
- **imgix** — fast, powerful
- **Vercel Image Optimization** — built-in on Vercel
- **Cloudflare Images** — cheap, simple

### Pattern — CMS image helper

\\\`\\\`\\\`jsx
import { urlFor } from '@/lib/sanity';

<Image
  src={urlFor(post.mainImage).width(1200).quality(80).url()}
  alt={post.title}
  width={1200}
  height={675}
  priority={isHero}
  sizes="(max-width: 768px) 100vw, 1200px"
/>
\\\`\\\`\\\`

### Mistakes

- ❌ CMS CDN already compress karta — Next.js \`/_next/image\` ke through re-compress = double overhead
- ❌ Same \`priority\` 10 images pe — concept broken, only above-fold
- ❌ \`loading="lazy"\` + \`priority\` both — conflict
- ❌ \`layout="fill"\` (old API) use karna — new is \`fill\``,
    example: `// ========== 1. Hero image (LCP critical) ==========
// app/page.tsx
import Image from 'next/image';
import hero from '@/public/hero.jpg';

export default function Home() {
  return (
    <section className="relative">
      <Image
        src={hero}
        alt="Team collaborating"
        priority                    // ← critical for LCP
        placeholder="blur"           // ← blur-up while loading
        sizes="100vw"                // ← full viewport width
        className="object-cover"
      />
      <h1>Build something amazing</h1>
    </section>
  );
}

// ========== 2. Responsive gallery ==========
export function Gallery({ photos }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {photos.map((p, i) => (
        <div key={p.id} style={{ position: 'relative', aspectRatio: '1' }}>
          <Image
            src={p.url}
            alt={p.caption ?? ''}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            style={{ objectFit: 'cover' }}
            priority={i < 3}        // only first 3 are above the fold
            placeholder="blur"
            blurDataURL={p.blurHash}
          />
        </div>
      ))}
    </div>
  );
}

// ========== 3. Blog post cover ==========
import Image from 'next/image';
import { getPostBySlug } from '@/lib/cms';

export default async function Post({ params }: { params: { slug: string } }) {
  const post = await getPostBySlug(params.slug);
  return (
    <article>
      <Image
        src={post.coverImage.url}
        alt={post.coverImage.alt ?? ''}
        width={1200}
        height={630}
        priority
        sizes="(max-width: 1200px) 100vw, 1200px"
      />
      <h1>{post.title}</h1>
    </article>
  );
}

// ========== 4. Thumbnail — lower quality ==========
export function Thumbnail({ src, title }) {
  return (
    <Image
      src={src}
      alt={title}
      width={200}
      height={200}
      quality={60}        // low quality OK for small image
      sizes="200px"
      loading="lazy"
    />
  );
}

// ========== 5. CMS image (Sanity) ==========
import imageUrlBuilder from '@sanity/image-url';
import { sanityClient } from '@/lib/sanity';

const builder = imageUrlBuilder(sanityClient);
const urlFor = (source: any) => builder.image(source);

export function CmsImage({ image, alt, priority }) {
  return (
    <Image
      src={urlFor(image).width(1200).quality(80).auto('format').url()}
      alt={alt}
      width={1200}
      height={675}
      priority={priority}
      placeholder="blur"
      blurDataURL={urlFor(image).width(20).quality(20).url()}
      sizes="(max-width: 768px) 100vw, 1200px"
    />
  );
}

// ========== 6. Avatar with fallback ==========
'use client';
import { useState } from 'react';

export function Avatar({ src, name, size = 40 }) {
  const [errored, setErrored] = useState(false);

  if (!src || errored) {
    return (
      <div
        style={{ width: size, height: size }}
        className="bg-gray-200 rounded-full flex items-center justify-center"
      >
        {name?.[0]?.toUpperCase() ?? '?'}
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={name ?? 'Avatar'}
      width={size}
      height={size}
      className="rounded-full"
      onError={() => setErrored(true)}
    />
  );
}

// ========== 7. External image with sizing uncertainty ==========
// For user-uploaded content where you don't know dimensions:
export function UserImage({ src, alt }) {
  return (
    <div style={{ position: 'relative', aspectRatio: '16/9' }}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(max-width: 768px) 100vw, 800px"
        style={{ objectFit: 'contain' }}
      />
    </div>
  );
}

// ========== 8. next.config.js — comprehensive ==========
/** @type {import('next').NextConfig} */
module.exports = {
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'cdn.sanity.io' },
      { protocol: 'https', hostname: 'images.ctfassets.net' },
      { protocol: 'https', hostname: 'lh3.googleusercontent.com' },   // Google avatars
      { protocol: 'https', hostname: 'avatars.githubusercontent.com' },
      { protocol: 'https', hostname: 'res.cloudinary.com' },
    ],
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 60 * 60 * 24,   // 1 day
    dangerouslyAllowSVG: false,       // SVGs can be XSS vectors
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
};

// ========== 9. Cloudinary (alternative CDN) ==========
import { CldImage } from 'next-cloudinary';
// npm install next-cloudinary

<CldImage
  src="sample"
  width={800}
  height={600}
  alt=""
  crop="fill"
  gravity="auto"      // auto-detect focal point
  quality="auto"
  format="auto"
/>

// ========== 10. Static generation ==========
// For SSG — next/image works but at build time, images are optimized once
// Images in public/ are served as-is; <Image> optimizes on request

// For truly static export (output: 'export'):
module.exports = {
  images: {
    unoptimized: true,     // no runtime optimization — images served as-is
  },
};
// Use a service like Cloudinary for optimization in static-export mode

// ========== ❌ WRONG patterns ==========

// ❌ <img> instead of <Image>
<img src="/hero.jpg" width="1200" height="800" />
// No optimization, no srcset, no AVIF, no lazy, probable CLS

// ❌ No priority on hero
<Image src={hero} alt="" />   // LCP suffers — browser lazy-loads

// ❌ No sizes with fill
<Image src="/bg.jpg" fill />  // Browser defaults to largest size

// ❌ 100 quality on everything
<Image src={photo} alt="" quality={100} />  // Huge files

// ❌ Remote URL not whitelisted
<Image src="https://random.com/x.jpg" width={400} height={300} />
// Runtime: "hostname not configured under images in next.config.js"

// ❌ SVG inefficiency
<Image src="/icon.svg" width={24} height={24} alt="" />
// SVG is already scalable — inline <svg> or <img> is fine
`,
  },
  {
    question: "What is next/third-parties, and how does it help with Google Analytics or YouTube embeds?",
    difficulty: 'Medium',
    answer: `**\`@next/third-parties\`** is an official Next.js package that provides optimized, standardized ways to load common third-party scripts (Google Analytics, GTM, Tag Manager, YouTube, Google Maps) with performance best practices baked in — correct \`strategy\`, proper lazy loading, no layout shift.

**Install**:
\`\`\`bash
npm install @next/third-parties
\`\`\`

**Google Analytics 4**:
\`\`\`tsx
// app/layout.tsx
import { GoogleAnalytics } from '@next/third-parties/google';

export default function Layout({ children }) {
  return (
    <html>
      <body>
        {children}
        <GoogleAnalytics gaId="G-XXXXXXX" />
      </body>
    </html>
  );
}
\`\`\`

Loads with \`strategy="afterInteractive"\`, sends \`page_view\` on route change automatically.

**Custom events**:
\`\`\`tsx
'use client';
import { sendGAEvent } from '@next/third-parties/google';

<button onClick={() => sendGAEvent('event', 'buttonClicked', { value: 'buy' })}>
  Buy
</button>
\`\`\`

**Google Tag Manager**:
\`\`\`tsx
import { GoogleTagManager } from '@next/third-parties/google';

<GoogleTagManager gtmId="GTM-XXXXXXX" />
\`\`\`

**YouTube embed (lite)** — massively lighter than default iframe:
\`\`\`tsx
import { YouTubeEmbed } from '@next/third-parties/google';

<YouTubeEmbed videoid="ogfYd705cRs" height={400} />
\`\`\`
Renders a thumbnail with play button; loads the iframe only on click. Saves ~500 KB on page load.

**Google Maps embed**:
\`\`\`tsx
import { GoogleMapsEmbed } from '@next/third-parties/google';

<GoogleMapsEmbed
  apiKey="your-key"
  height={400}
  width="100%"
  mode="place"
  q="Taj+Mahal,Agra"
/>
\`\`\`

**Benefits over hand-rolling**:
- Correct \`next/script\` strategy for each type.
- Deferred loading to not block main thread.
- Facade pattern (YouTube lite) for heavy embeds.
- Automatic SPA route-change tracking (GA).

**For other third-parties** not in the package, use \`next/script\` with the right strategy:
- \`beforeInteractive\` — critical scripts (polyfills) that MUST run before hydration.
- \`afterInteractive\` (default) — analytics, tag managers.
- \`lazyOnload\` — low priority (chat widgets, recommendation engines).
- \`worker\` (experimental) — run in a web worker.

\`\`\`tsx
import Script from 'next/script';

<Script src="https://cdn.example.com/widget.js" strategy="lazyOnload" />
\`\`\`

**Pitfalls**:
- Loading everything \`beforeInteractive\` → blocks rendering.
- Not using \`YouTubeEmbed\` for lots of videos → MB of JS per iframe.
- Third-party scripts can break CSP — add nonces or whitelist.`,
    hinglish: `### \`@next/third-parties\` kya hai

Official Next.js package — common third-party scripts (GA, GTM, YouTube, Maps) ko performance-optimized way me load karta hai. Pre-configured strategy, lazy loading, no CLS.

\\\`\\\`\\\`bash
npm install @next/third-parties
\\\`\\\`\\\`

### Google Analytics 4

\\\`\\\`\\\`jsx
// app/layout.tsx
import { GoogleAnalytics } from '@next/third-parties/google';

export default function Layout({ children }) {
  return (
    <html>
      <body>
        {children}
        <GoogleAnalytics gaId="G-XXXXXXX" />
      </body>
    </html>
  );
}
\\\`\\\`\\\`

Automatic:
- \`afterInteractive\` strategy
- Route change pe \`page_view\` fire
- gtag ready

**Custom events**:
\\\`\\\`\\\`jsx
'use client';
import { sendGAEvent } from '@next/third-parties/google';

<button onClick={() => sendGAEvent('event', 'buttonClicked', { value: 'buy' })}>
  Buy
</button>
\\\`\\\`\\\`

### Google Tag Manager

\\\`\\\`\\\`jsx
import { GoogleTagManager } from '@next/third-parties/google';
<GoogleTagManager gtmId="GTM-XXXXXXX" />
\\\`\\\`\\\`

### YouTube embed (LITE) — huge save

\\\`\\\`\\\`jsx
import { YouTubeEmbed } from '@next/third-parties/google';

<YouTubeEmbed videoid="ogfYd705cRs" height={400} />
\\\`\\\`\\\`

**Pehle**: har YouTube iframe ~500 KB JS/CSS load karta tha.
**Ab**: thumbnail + play button. Click karne pe hi actual iframe. **500 KB saved per video.**

### Google Maps

\\\`\\\`\\\`jsx
import { GoogleMapsEmbed } from '@next/third-parties/google';

<GoogleMapsEmbed
  apiKey="your-key"
  height={400}
  width="100%"
  mode="place"
  q="Taj+Mahal,Agra"
/>
\\\`\\\`\\\`

### \`next/script\` — generic third-parties

\\\`\\\`\\\`jsx
import Script from 'next/script';

<Script src="https://cdn.example.com/widget.js" strategy="lazyOnload" />
\\\`\\\`\\\`

**Strategies**:
| Strategy | Kab |
|---|---|
| \`beforeInteractive\` | Polyfills, critical scripts (RARE) |
| \`afterInteractive\` (default) | Analytics, tag managers |
| \`lazyOnload\` | Chat widgets, low priority |
| \`worker\` (experimental) | Web worker me run |

### Facebook Pixel example

\\\`\\\`\\\`jsx
<Script
  id="fb-pixel"
  strategy="afterInteractive"
  dangerouslySetInnerHTML={{
    __html: \`
      !function(f,b,e,v,n,t,s){...}
      fbq('init', 'YOUR_PIXEL_ID');
      fbq('track', 'PageView');
    \`,
  }}
/>
\\\`\\\`\\\`

### Benefits over manual \`<script>\`

- Correct strategy automatic
- Deferred load, main thread blocked nahi
- Facade pattern for heavy embeds (YouTube lite)
- Route change tracking automatic (GA)

### Mistakes

- ❌ Sab scripts \`beforeInteractive\` — rendering block
- ❌ Har YouTube video default iframe — MBs ka JS
- ❌ CSP me third-party script allow nahi — blocked
- ❌ Chat widget \`afterInteractive\` — unnecessarily high priority
- ❌ Multiple analytics scripts loaded — duplicate events`,
    example: `// ========== 1. Google Analytics 4 ==========
// app/layout.tsx
import { GoogleAnalytics } from '@next/third-parties/google';

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
        {process.env.NODE_ENV === 'production' && (
          <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_ID!} />
        )}
      </body>
    </html>
  );
}

// Custom events from any Client Component
'use client';
import { sendGAEvent } from '@next/third-parties/google';

export function BuyButton({ productId, price }) {
  function handle() {
    sendGAEvent('event', 'add_to_cart', {
      currency: 'INR',
      value: price,
      items: [{ item_id: productId, quantity: 1 }],
    });
    // ... actual add-to-cart logic
  }
  return <button onClick={handle}>Add to cart</button>;
}

// ========== 2. Google Tag Manager ==========
import { GoogleTagManager, sendGTMEvent } from '@next/third-parties/google';

<GoogleTagManager gtmId="GTM-XXXXXXX" />

// Push dataLayer events
sendGTMEvent({ event: 'buttonClicked', value: 'checkout' });

// ========== 3. YouTube embed (lightweight) ==========
import { YouTubeEmbed } from '@next/third-parties/google';

export function Video() {
  return (
    <section>
      <h2>Product demo</h2>
      <YouTubeEmbed
        videoid="dQw4w9WgXcQ"
        height={400}
        params="controls=0&modestbranding=1"
      />
    </section>
  );
}

// ========== 4. Google Maps embed ==========
import { GoogleMapsEmbed } from '@next/third-parties/google';

export function OfficeMap() {
  return (
    <div className="aspect-video">
      <GoogleMapsEmbed
        apiKey={process.env.NEXT_PUBLIC_GOOGLE_MAPS_KEY!}
        height={400}
        width="100%"
        mode="place"
        q="MG+Road,Bangalore"
      />
    </div>
  );
}

// ========== 5. next/script — generic third-parties ==========
import Script from 'next/script';

// Facebook Pixel
<Script
  id="fb-pixel"
  strategy="afterInteractive"
  dangerouslySetInnerHTML={{
    __html: \`
      !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){
        n.callMethod? n.callMethod.apply(n,arguments):n.queue.push(arguments)};
        if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
        n.queue=[];t=b.createElement(e);t.async=!0;
        t.src=v;s=b.getElementsByTagName(e)[0];
        s.parentNode.insertBefore(t,s)}(window,document,'script',
        'https://connect.facebook.net/en_US/fbevents.js');
      fbq('init', '\${process.env.NEXT_PUBLIC_FB_PIXEL_ID}');
      fbq('track', 'PageView');
    \`,
  }}
/>

// Intercom chat widget — low priority
<Script
  id="intercom"
  strategy="lazyOnload"
  dangerouslySetInnerHTML={{
    __html: \`
      window.intercomSettings = { app_id: "\${process.env.NEXT_PUBLIC_INTERCOM_ID}" };
    \`,
  }}
/>

// Hotjar
<Script id="hotjar" strategy="afterInteractive">
{\`
  (function(h,o,t,j,a,r){
    h.hj=h.hj||function(){(h.hj.q=h.hj.q||[]).push(arguments)};
    h._hjSettings={hjid:\${process.env.NEXT_PUBLIC_HOTJAR_ID},hjsv:6};
    a=o.getElementsByTagName('head')[0];
    r=o.createElement('script');r.async=1;
    r.src=t+h._hjSettings.hjid+j+h._hjSettings.hjsv;
    a.appendChild(r);
  })(window,document,'https://static.hotjar.com/c/hotjar-','.js?sv=');
\`}
</Script>

// Stripe — needed before interaction, but not blocking initial render
<Script src="https://js.stripe.com/v3/" strategy="afterInteractive" />

// ========== 6. ❌ Common pitfalls ==========

// ❌ Chat widget loaded too eagerly
<Script src="https://widget.example.com/chat.js" strategy="beforeInteractive" />
// → Blocks hydration for low-priority feature

// ❌ Multiple analytics, each initializing
<GoogleAnalytics gaId="G-1" />
<GoogleAnalytics gaId="G-2" />      {/* second one — rare, intentional check */}

// ❌ Inline script without id
<Script dangerouslySetInnerHTML={{ __html: '...' }} />   // needs id!

// ✓ Correct — with id
<Script id="my-inline" dangerouslySetInnerHTML={{ __html: '...' }} />

// ========== 7. Loading strategies cheat sheet ==========
// beforeInteractive: polyfills only — blocks hydration
<Script src="/polyfills.js" strategy="beforeInteractive" />

// afterInteractive (default): analytics, tag managers
<Script src="https://analytics.example.com/t.js" strategy="afterInteractive" />

// lazyOnload: chat, recommendations
<Script src="https://widget.example.com/chat.js" strategy="lazyOnload" />

// worker: offload to web worker (experimental)
<Script src="https://heavy.example.com/analytics.js" strategy="worker" />

// ========== 8. Conditional loading (dev vs prod) ==========
{process.env.NODE_ENV === 'production' && (
  <>
    <GoogleAnalytics gaId="G-XXX" />
    <GoogleTagManager gtmId="GTM-XXX" />
    <Script id="fb-pixel" strategy="afterInteractive" dangerouslySetInnerHTML={{ __html: '...' }} />
  </>
)}

// ========== 9. Script loading callback ==========
<Script
  src="https://pay.google.com/gp/p/js/pay.js"
  strategy="afterInteractive"
  onReady={() => {
    console.log('Google Pay ready');
    // Initialize GPay
  }}
  onError={(e) => console.error('GPay failed:', e)}
/>
`,
  },
  {
    question: "What's a solid pattern for handling forms (validation, loading, errors) in Next.js?",
    difficulty: 'Medium',
    answer: `There's no one true answer, but for most apps the solid pattern is:

**Server Action + \`useActionState\` + \`useFormStatus\`** — progressive enhancement, server-side validation (authoritative), typed inputs.

**For complex client-side forms** (long multi-step, dynamic fields, real-time validation): **React Hook Form + Zod** on the client; submit to a Server Action or Route Handler.

**Pattern A — Server Action, simple form** (recommended for most):
\`\`\`ts
// app/signup/actions.ts
'use server';
import { z } from 'zod';
import { auth } from '@/auth';
import { prisma } from '@/lib/db';

const Schema = z.object({
  email: z.string().email('Invalid email'),
  password: z.string().min(8, 'Min 8 chars'),
});

export async function signUp(prevState: any, formData: FormData) {
  const parsed = Schema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    return { fieldErrors: parsed.error.flatten().fieldErrors };
  }
  await prisma.user.create({ data: parsed.data });
  redirect('/welcome');
}
\`\`\`

\`\`\`tsx
'use client';
import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { signUp } from './actions';

export function SignupForm() {
  const [state, action] = useActionState(signUp, { fieldErrors: {} });
  return (
    <form action={action} noValidate>
      <label>Email<input name="email" required /></label>
      {state.fieldErrors?.email && <p>{state.fieldErrors.email[0]}</p>}

      <label>Password<input name="password" type="password" required /></label>
      {state.fieldErrors?.password && <p>{state.fieldErrors.password[0]}</p>}

      <SubmitBtn />
    </form>
  );
}

function SubmitBtn() {
  const { pending } = useFormStatus();
  return <button disabled={pending}>{pending ? '...' : 'Sign up'}</button>;
}
\`\`\`

**Pattern B — React Hook Form + Zod** (complex forms):
\`\`\`tsx
'use client';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

const Schema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
});
type Form = z.infer<typeof Schema>;

export function SignupForm() {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<Form>({
    resolver: zodResolver(Schema),
  });

  async function onSubmit(data: Form) {
    const res = await fetch('/api/signup', {
      method: 'POST',
      body: JSON.stringify(data),
      headers: { 'Content-Type': 'application/json' },
    });
    // handle response
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <input {...register('email')} />
      {errors.email && <p>{errors.email.message}</p>}
      <input type="password" {...register('password')} />
      {errors.password && <p>{errors.password.message}</p>}
      <button disabled={isSubmitting}>Sign up</button>
    </form>
  );
}
\`\`\`

**Checklist**:
- ✓ Server-side validation ALWAYS (never trust client)
- ✓ Show inline errors next to fields
- ✓ Disable submit while pending
- ✓ Preserve form state on error (don't clear inputs)
- ✓ Redirect on success (or clear form)
- ✓ Accessibility: labels, \`aria-invalid\`, \`aria-describedby\`
- ✓ Focus first error field on submit failure
- ✓ Autocomplete attributes
- ✓ HTML native constraints (\`required\`, \`type="email"\`)
- ✓ Prevent double-submit
- ✓ Consider optimistic UI for low-risk actions

**Avoid**:
- Client-only validation (easily bypassed)
- Clearing inputs on error (frustrating UX)
- Generic "Error occurred" (be specific)
- No loading state (user clicks twice)`,
    hinglish: `### 2 primary patterns

**Pattern A — Server Action + useActionState** (simple forms, progressive enhancement)
**Pattern B — React Hook Form + Zod** (complex forms, long, multi-step, dynamic fields)

### Pattern A — Server Action

\\\`\\\`\\\`ts
// app/signup/actions.ts
'use server';
import { z } from 'zod';
import { redirect } from 'next/navigation';
import { prisma } from '@/lib/db';

const Schema = z.object({
  email: z.string().email('Invalid email'),
  password: z.string().min(8, 'Min 8 chars'),
  name: z.string().min(1, 'Name required'),
});

export async function signUp(prevState: any, formData: FormData) {
  const parsed = Schema.safeParse(Object.fromEntries(formData));

  if (!parsed.success) {
    return {
      fieldErrors: parsed.error.flatten().fieldErrors,
      values: Object.fromEntries(formData),   // preserve input
    };
  }

  // Check duplicate
  const existing = await prisma.user.findUnique({ where: { email: parsed.data.email } });
  if (existing) {
    return { error: 'Email already registered', values: Object.fromEntries(formData) };
  }

  await prisma.user.create({ data: parsed.data });
  redirect('/welcome');
}
\\\`\\\`\\\`

\\\`\\\`\\\`jsx
'use client';
import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { signUp } from './actions';

export function SignupForm() {
  const [state, action] = useActionState(signUp, {
    fieldErrors: {} as any,
    error: null as string | null,
    values: {} as any,
  });

  return (
    <form action={action} noValidate>
      <div>
        <label htmlFor="name">Name</label>
        <input
          id="name"
          name="name"
          defaultValue={state.values?.name}   // ← preserve on error
          aria-invalid={!!state.fieldErrors?.name}
          aria-describedby={state.fieldErrors?.name ? 'name-err' : undefined}
          autoComplete="name"
          required
        />
        {state.fieldErrors?.name && <p id="name-err">{state.fieldErrors.name[0]}</p>}
      </div>

      <div>
        <label htmlFor="email">Email</label>
        <input
          id="email"
          name="email"
          type="email"
          defaultValue={state.values?.email}
          autoComplete="email"
          required
        />
        {state.fieldErrors?.email && <p>{state.fieldErrors.email[0]}</p>}
      </div>

      <div>
        <label htmlFor="password">Password</label>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete="new-password"
          required
          minLength={8}
        />
        {state.fieldErrors?.password && <p>{state.fieldErrors.password[0]}</p>}
      </div>

      {state.error && <p role="alert">{state.error}</p>}

      <SubmitBtn />
    </form>
  );
}

function SubmitBtn() {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending}>
      {pending ? 'Creating account...' : 'Sign up'}
    </button>
  );
}
\\\`\\\`\\\`

### Pattern B — React Hook Form + Zod

Complex scenarios:
- Multi-step wizards
- 20+ fields
- Dynamic arrays (add/remove items)
- Real-time validation feedback
- Watched values
- Dependent fields

\\\`\\\`\\\`jsx
'use client';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

const Schema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
  confirmPassword: z.string(),
}).refine(d => d.password === d.confirmPassword, {
  message: 'Passwords must match',
  path: ['confirmPassword'],
});

type FormValues = z.infer<typeof Schema>;

export function ComplexForm() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting, isValid },
    setError,
  } = useForm<FormValues>({
    resolver: zodResolver(Schema),
    mode: 'onBlur',   // validate on field blur
  });

  async function onSubmit(data: FormValues) {
    try {
      const res = await fetch('/api/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const json = await res.json();

      if (!res.ok) {
        if (json.fieldErrors) {
          Object.entries(json.fieldErrors).forEach(([field, msg]) => {
            setError(field as any, { message: (msg as string[])[0] });
          });
          return;
        }
        throw new Error(json.error);
      }

      // Success
      router.push('/welcome');
    } catch (err) {
      alert(err);
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <input {...register('email')} />
      {errors.email && <p>{errors.email.message}</p>}

      <input type="password" {...register('password')} />
      {errors.password && <p>{errors.password.message}</p>}

      <input type="password" {...register('confirmPassword')} />
      {errors.confirmPassword && <p>{errors.confirmPassword.message}</p>}

      <button disabled={isSubmitting || !isValid}>
        {isSubmitting ? 'Submitting...' : 'Sign up'}
      </button>
    </form>
  );
}
\\\`\\\`\\\`

### Universal checklist

✓ **Server-side validation always** — client-side bypass hota
✓ **Inline errors** next to fields
✓ **Disable submit during pending** — no double-submit
✓ **Preserve input on error** — don't clear typed data
✓ **Labels + \`aria-invalid\` + \`aria-describedby\`** — a11y
✓ **Focus first error field** on submit fail
✓ **autocomplete attrs** — browser helps users
✓ **HTML native constraints** (\`required\`, \`type="email"\`) — minimum
✓ **Specific errors** — not "Something went wrong"
✓ **Success feedback** — redirect or success message

### Mistakes

- ❌ Client-only validation ("Zod enough") — server bypass
- ❌ Inputs clear on error — user retype
- ❌ Button not disabled during submit — double submit
- ❌ Generic error messages
- ❌ No autocomplete attr — password managers suffer
- ❌ \`type="button"\` submit ke liye — form submit nahi
- ❌ No \`noValidate\` with custom validation — browser + custom conflict`,
    example: `// ========== Server Action complete example ==========
// app/signup/actions.ts
'use server';
import { z } from 'zod';
import { redirect } from 'next/navigation';
import { prisma } from '@/lib/db';
import bcrypt from 'bcryptjs';
import { signIn } from '@/auth';

const Schema = z.object({
  name: z.string().min(1, 'Name required').max(100),
  email: z.string().email('Invalid email'),
  password: z.string().min(8, 'Minimum 8 characters'),
  terms: z.literal('on', { errorMap: () => ({ message: 'Must accept terms' }) }),
});

export type SignupState = {
  fieldErrors?: Record<string, string[]>;
  error?: string | null;
  values?: Record<string, string>;
};

export async function signUp(
  _prevState: SignupState,
  formData: FormData
): Promise<SignupState> {
  const raw = Object.fromEntries(formData);
  const parsed = Schema.safeParse(raw);

  if (!parsed.success) {
    return {
      fieldErrors: parsed.error.flatten().fieldErrors,
      values: raw as any,
    };
  }

  const { name, email, password } = parsed.data;

  // Duplicate check
  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) {
    return {
      error: 'That email is already registered',
      values: raw as any,
    };
  }

  // Create user
  await prisma.user.create({
    data: {
      name,
      email,
      passwordHash: await bcrypt.hash(password, 10),
    },
  });

  // Auto-login
  await signIn('credentials', { email, password, redirect: false });

  redirect('/welcome');
}

// app/signup/page.tsx (Server Component — wrapper)
import { SignupForm } from './SignupForm';
export default function Page() {
  return (
    <main>
      <h1>Create account</h1>
      <SignupForm />
    </main>
  );
}

// app/signup/SignupForm.tsx
'use client';
import { useActionState, useRef, useEffect } from 'react';
import { useFormStatus } from 'react-dom';
import { signUp, type SignupState } from './actions';

const initialState: SignupState = { fieldErrors: {}, error: null, values: {} };

export function SignupForm() {
  const [state, action] = useActionState(signUp, initialState);
  const firstErrorRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (state.fieldErrors && Object.keys(state.fieldErrors).length > 0) {
      firstErrorRef.current?.focus();
    }
  }, [state.fieldErrors]);

  return (
    <form action={action} noValidate className="space-y-4 max-w-md">
      <div>
        <label htmlFor="name" className="block">Name</label>
        <input
          id="name"
          name="name"
          defaultValue={state.values?.name ?? ''}
          autoComplete="name"
          required
          aria-invalid={!!state.fieldErrors?.name}
          aria-describedby={state.fieldErrors?.name ? 'name-err' : undefined}
          ref={state.fieldErrors?.name ? firstErrorRef : undefined}
          className={state.fieldErrors?.name ? 'border-red-500' : ''}
        />
        {state.fieldErrors?.name && (
          <p id="name-err" className="text-red-500">{state.fieldErrors.name[0]}</p>
        )}
      </div>

      <div>
        <label htmlFor="email" className="block">Email</label>
        <input
          id="email"
          name="email"
          type="email"
          defaultValue={state.values?.email ?? ''}
          autoComplete="email"
          required
          aria-invalid={!!state.fieldErrors?.email}
        />
        {state.fieldErrors?.email && <p className="text-red-500">{state.fieldErrors.email[0]}</p>}
      </div>

      <div>
        <label htmlFor="password" className="block">Password</label>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete="new-password"
          required
          minLength={8}
          aria-invalid={!!state.fieldErrors?.password}
        />
        {state.fieldErrors?.password && <p className="text-red-500">{state.fieldErrors.password[0]}</p>}
      </div>

      <label className="flex items-center gap-2">
        <input type="checkbox" name="terms" required />
        <span>I accept the terms</span>
      </label>
      {state.fieldErrors?.terms && <p className="text-red-500">{state.fieldErrors.terms[0]}</p>}

      {state.error && (
        <p role="alert" className="text-red-500">{state.error}</p>
      )}

      <SubmitButton />
    </form>
  );
}

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="bg-blue-500 text-white px-4 py-2 rounded disabled:opacity-50"
    >
      {pending ? 'Creating account...' : 'Sign up'}
    </button>
  );
}

// ========== React Hook Form + Zod ==========
// npm install react-hook-form zod @hookform/resolvers

// app/checkout/page.tsx
'use client';
import { useForm, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

const Schema = z.object({
  shippingAddress: z.object({
    name: z.string().min(1),
    street: z.string().min(1),
    city: z.string().min(1),
    zip: z.string().regex(/^\\d{6}$/, 'Invalid PIN'),
  }),
  items: z.array(z.object({
    productId: z.string(),
    quantity: z.number().int().min(1),
  })).min(1, 'At least one item'),
  giftMessage: z.string().max(200).optional(),
});

type FormValues = z.infer<typeof Schema>;

export default function Checkout() {
  const {
    register,
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
    watch,
  } = useForm<FormValues>({
    resolver: zodResolver(Schema),
    defaultValues: { items: [{ productId: '', quantity: 1 }] },
  });

  const { fields, append, remove } = useFieldArray({ control, name: 'items' });
  const giftMessage = watch('giftMessage');

  async function onSubmit(data: FormValues) {
    const res = await fetch('/api/checkout', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (res.ok) router.push('/thank-you');
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <fieldset>
        <legend>Shipping</legend>
        <input placeholder="Name" {...register('shippingAddress.name')} />
        {errors.shippingAddress?.name && <p>{errors.shippingAddress.name.message}</p>}

        <input placeholder="Street" {...register('shippingAddress.street')} />
        <input placeholder="City" {...register('shippingAddress.city')} />
        <input placeholder="PIN" {...register('shippingAddress.zip')} />
      </fieldset>

      <fieldset>
        <legend>Items</legend>
        {fields.map((f, i) => (
          <div key={f.id}>
            <input placeholder="Product ID" {...register(\`items.\${i}.productId\` as const)} />
            <input
              type="number"
              placeholder="Qty"
              {...register(\`items.\${i}.quantity\` as const, { valueAsNumber: true })}
            />
            <button type="button" onClick={() => remove(i)}>Remove</button>
          </div>
        ))}
        <button type="button" onClick={() => append({ productId: '', quantity: 1 })}>
          Add item
        </button>
      </fieldset>

      <label>
        Gift message ({(giftMessage ?? '').length}/200)
        <textarea maxLength={200} {...register('giftMessage')} />
      </label>

      <button disabled={isSubmitting}>{isSubmitting ? 'Placing...' : 'Place order'}</button>
    </form>
  );
}

// ========== API endpoint for complex forms ==========
// app/api/checkout/route.ts
import { NextResponse } from 'next/server';
import { z } from 'zod';

const Schema = z.object({ /* same as client */ });

export async function POST(req: Request) {
  const parsed = Schema.safeParse(await req.json());
  if (!parsed.success) {
    return NextResponse.json({
      error: 'Validation',
      fieldErrors: parsed.error.flatten().fieldErrors,
    }, { status: 400 });
  }

  const order = await createOrder(parsed.data);
  return NextResponse.json({ order });
}
`,
  },
  {
    question: "What is cache tagging in Next.js, and how does revalidateTag work for complex invalidation?",
    difficulty: 'Hard',
    answer: `**Cache tags** let you group related fetched data under named "tags", then invalidate all of them in one call. Much more flexible than \`revalidatePath\` for complex apps.

**Basic usage**:
\`\`\`ts
// Any fetch in a Server Component
const posts = await fetch('https://api.example.com/posts', {
  next: { tags: ['posts', 'posts:all'] },
});
\`\`\`

**Invalidate** anywhere (Server Action, Route Handler):
\`\`\`ts
import { revalidateTag } from 'next/cache';
revalidateTag('posts');    // every fetch tagged 'posts' marked stale
\`\`\`

Next request to a page using that fetch → re-fetches from upstream, re-renders.

**Compared with \`revalidatePath\`**:
| | \`revalidatePath\` | \`revalidateTag\` |
|---|---|---|
| Granularity | Per URL/pattern | Per data concept |
| Cross-route | No | Yes — invalidates anywhere the tag is used |
| Setup | Nothing | Must tag the fetches |

**Granular tagging pattern**:
\`\`\`ts
// lib/cms.ts
export async function getPost(slug: string) {
  return fetch(\`https://cms/post/\${slug}\`, {
    next: { tags: [\`post:\${slug}\`, 'post'] },
  }).then(r => r.json());
}

export async function getAllPosts() {
  return fetch('https://cms/posts', {
    next: { tags: ['post'] },
  }).then(r => r.json());
}
\`\`\`

**Invalidate just one post + listings**:
\`\`\`ts
'use server';
import { revalidateTag } from 'next/cache';

export async function editPost(slug: string, data: PostData) {
  await db.post.update({ where: { slug }, data });
  revalidateTag(\`post:\${slug}\`);   // that post's detail page
  revalidateTag('post');             // all listings showing this post
}
\`\`\`

**In \`unstable_cache\`** (for non-fetch work like DB queries):
\`\`\`ts
import { unstable_cache } from 'next/cache';

export const getPostFromDb = unstable_cache(
  async (slug: string) => prisma.post.findUnique({ where: { slug } }),
  ['post'],                  // cache key prefix
  { tags: ['post'], revalidate: 300 }
);
\`\`\`

**Webhook pattern** — CMS sends on publish:
\`\`\`ts
// app/api/revalidate/route.ts
export async function POST(req: Request) {
  const { type, slug } = await req.json();
  if (type === 'post') revalidateTag(\`post:\${slug}\`);
  if (type === 'all')  revalidateTag('post');
  return Response.json({ ok: true });
}
\`\`\`

**Multi-tag invalidation**:
\`\`\`ts
// Invalidate per-user + global listing
revalidateTag(\`user:\${userId}:posts\`);
revalidateTag('posts');
\`\`\`

**Benefits**:
- Clean separation: tag by data concept, not URL.
- One mutation invalidates everywhere the data appears.
- Composable: a page may use multiple tagged fetches.

**Pitfalls**:
- Tag not set → \`revalidateTag\` does nothing (silently).
- Over-tagging (\`'all'\` everywhere) → every invalidation purges too much.
- Tags only work for fetches made via \`next/cache\` (Server Components, \`fetch\`, \`unstable_cache\`).`,
    hinglish: `### Idea

Fetch calls ko tags do; same tag share karne wali saari calls ek saath invalidate ho.

\\\`\\\`\\\`ts
// Tag karo
const posts = await fetch('https://api/posts', {
  next: { tags: ['posts', 'post'] },
});

// Invalidate
import { revalidateTag } from 'next/cache';
revalidateTag('posts');   // saari 'posts' tagged fetches stale
\\\`\\\`\\\`

### \`revalidatePath\` vs \`revalidateTag\`

| | \`revalidatePath\` | \`revalidateTag\` |
|---|---|---|
| Granularity | URL based | Data concept |
| Cross-route | No | Yes |
| Setup | None | Tag karni padti fetches |

### Granular pattern — per-item + collection

\\\`\\\`\\\`ts
// lib/cms.ts
export async function getPost(slug: string) {
  return fetch(\`https://cms/post/\${slug}\`, {
    next: { tags: [\`post:\${slug}\`, 'post'] },  // specific + global
  }).then(r => r.json());
}

export async function getAllPosts() {
  return fetch('https://cms/posts', {
    next: { tags: ['post'] },
  }).then(r => r.json());
}
\\\`\\\`\\\`

**Invalidate ek post + related listings**:
\\\`\\\`\\\`ts
'use server';
import { revalidateTag } from 'next/cache';

export async function editPost(slug: string, data: any) {
  await db.post.update({ where: { slug }, data });
  revalidateTag(\`post:\${slug}\`);   // detail page
  revalidateTag('post');             // har listing
}
\\\`\\\`\\\`

### \`unstable_cache\` — DB queries ke liye

\`fetch\` nahi? \`unstable_cache\` wrap karo:

\\\`\\\`\\\`ts
import { unstable_cache } from 'next/cache';
import { prisma } from '@/lib/db';

export const getCachedPost = unstable_cache(
  async (slug: string) => {
    return prisma.post.findUnique({
      where: { slug },
      include: { author: true },
    });
  },
  ['post'],   // key prefix
  {
    tags: ['post'],
    revalidate: 300,   // 5 min ISR
  }
);
\\\`\\\`\\\`

### Webhook pattern

CMS publish karti hai → webhook \`revalidateTag\` call → fresh content.

\\\`\\\`\\\`ts
// app/api/revalidate/route.ts
import { revalidateTag } from 'next/cache';

export async function POST(req: Request) {
  const sig = req.headers.get('x-signature');
  if (sig !== process.env.WEBHOOK_SECRET) {
    return new Response('Unauthorized', { status: 401 });
  }

  const { type, slug } = await req.json();

  if (type === 'post:updated') revalidateTag(\`post:\${slug}\`);
  if (type === 'post:deleted') { revalidateTag(\`post:\${slug}\`); revalidateTag('post'); }
  if (type === 'bulk')         revalidateTag('post');

  return Response.json({ ok: true });
}
\\\`\\\`\\\`

### Multi-tag — composable

\\\`\\\`\\\`ts
// User-scoped + global
const userPosts = await fetch(\`/api/posts?user=\${userId}\`, {
  next: { tags: [\`user:\${userId}:posts\`, 'posts'] },
});

// Invalidate just this user's
revalidateTag(\`user:\${userId}:posts\`);

// Or everyone's
revalidateTag('posts');
\\\`\\\`\\\`

### Taxonomy ideas

| Tag pattern | Example |
|---|---|
| Entity type | \`post\`, \`product\`, \`user\` |
| Entity instance | \`post:abc-123\` |
| Scope | \`user:42:posts\`, \`org:1:products\` |
| Section | \`sidebar\`, \`footer\` |
| Global | \`navigation\`, \`settings\` |

### Benefits

- Data concept pe reason karte hain, URLs pe nahi
- Ek mutation → saari related data refresh
- Composable — ek page ke multiple tagged fetches

### Pitfalls

- ❌ Tag set nahi, \`revalidateTag\` silently nothing
- ❌ Over-tagging ('all' har jagah) — har invalidation nuclear
- ❌ Dynamic function (cookies, headers) wali fetch tag se cached nahi hoti — bypass
- ❌ Client-side fetch pe tags work nahi — sirf server cache ke liye

### Mistakes

- ❌ \`revalidateTag\` Client Component me — can't (server only)
- ❌ Same tag different meaning for different features — collision
- ❌ \`revalidate: 0\` + tags — tags useless (always stale)
- ❌ Fetch with \`cache: 'no-store'\` + tags — tags nahi apply hoti`,
    example: `// ========== 1. Tagged fetches in CMS lib ==========
// lib/cms.ts
import 'server-only';

const BASE = 'https://cms.example.com';

export async function getPost(slug: string) {
  const res = await fetch(\`\${BASE}/posts/\${slug}\`, {
    next: {
      tags: [\`post:\${slug}\`, 'post'],
      revalidate: 3600,   // 1 hour ISR as safety
    },
  });
  return res.json();
}

export async function getAllPosts() {
  const res = await fetch(\`\${BASE}/posts\`, {
    next: { tags: ['post'], revalidate: 3600 },
  });
  return res.json();
}

export async function getPostsByCategory(category: string) {
  const res = await fetch(\`\${BASE}/posts?category=\${category}\`, {
    next: {
      tags: [\`category:\${category}\`, 'post'],
      revalidate: 3600,
    },
  });
  return res.json();
}

// ========== 2. Pages consuming the fetches ==========
// app/blog/page.tsx (Server Component)
import { getAllPosts } from '@/lib/cms';

export default async function BlogIndex() {
  const posts = await getAllPosts();
  return (
    <main>
      <h1>Blog</h1>
      <ul>{posts.map((p: any) => <li key={p.id}>{p.title}</li>)}</ul>
    </main>
  );
}

// app/blog/[slug]/page.tsx
import { getPost } from '@/lib/cms';

export default async function Post({ params }: { params: { slug: string } }) {
  const post = await getPost(params.slug);
  return (
    <article>
      <h1>{post.title}</h1>
      <div>{post.body}</div>
    </article>
  );
}

// ========== 3. Server Actions invalidate tags ==========
// app/admin/posts/actions.ts
'use server';
import { revalidateTag } from 'next/cache';
import { prisma } from '@/lib/db';
import { auth } from '@/auth';
import { redirect } from 'next/navigation';

export async function updatePost(slug: string, formData: FormData) {
  const session = await auth();
  if (session?.user?.role !== 'editor') throw new Error('Forbidden');

  await prisma.post.update({
    where: { slug },
    data: {
      title: String(formData.get('title')),
      body: String(formData.get('body')),
    },
  });

  // Invalidate specific post + any listing showing it
  revalidateTag(\`post:\${slug}\`);
  revalidateTag('post');

  redirect(\`/blog/\${slug}\`);
}

export async function deletePost(slug: string) {
  await prisma.post.delete({ where: { slug } });
  revalidateTag(\`post:\${slug}\`);
  revalidateTag('post');
  revalidateTag('sitemap');
}

export async function publishBulk(slugs: string[]) {
  await prisma.post.updateMany({
    where: { slug: { in: slugs } },
    data: { published: true },
  });

  // Invalidate each + global listing
  slugs.forEach(s => revalidateTag(\`post:\${s}\`));
  revalidateTag('post');
}

// ========== 4. unstable_cache for DB queries ==========
// lib/db-cache.ts
import { unstable_cache } from 'next/cache';
import { prisma } from '@/lib/db';

export const getCachedUser = unstable_cache(
  async (id: string) => {
    return prisma.user.findUnique({
      where: { id },
      select: { id: true, name: true, email: true, avatar: true },
    });
  },
  ['user'],
  { tags: ['user'], revalidate: 3600 }
);

export const getCachedUserPosts = unstable_cache(
  async (userId: string) => {
    return prisma.post.findMany({
      where: { authorId: userId, published: true },
      orderBy: { createdAt: 'desc' },
    });
  },
  ['user-posts'],
  { tags: ['post', 'user-posts'], revalidate: 300 }
);

// Usage in page
// app/users/[id]/page.tsx
import { getCachedUser, getCachedUserPosts } from '@/lib/db-cache';

export default async function UserPage({ params }) {
  const [user, posts] = await Promise.all([
    getCachedUser(params.id),
    getCachedUserPosts(params.id),
  ]);
  // renders
}

// ========== 5. Webhook endpoint ==========
// app/api/revalidate/route.ts
import { revalidateTag, revalidatePath } from 'next/cache';
import { NextResponse } from 'next/server';
import crypto from 'node:crypto';

export async function POST(req: Request) {
  const body = await req.text();
  const signature = req.headers.get('x-webhook-signature');

  // Verify HMAC
  const expected = crypto
    .createHmac('sha256', process.env.CMS_WEBHOOK_SECRET!)
    .update(body)
    .digest('hex');

  if (signature !== expected) {
    return NextResponse.json({ error: 'Invalid signature' }, { status: 401 });
  }

  const event = JSON.parse(body);

  switch (event.type) {
    case 'post.published':
    case 'post.updated':
      revalidateTag(\`post:\${event.slug}\`);
      revalidateTag('post');
      break;

    case 'post.deleted':
      revalidateTag(\`post:\${event.slug}\`);
      revalidateTag('post');
      revalidatePath('/sitemap.xml');
      break;

    case 'category.updated':
      revalidateTag(\`category:\${event.slug}\`);
      revalidateTag('post');
      break;

    case 'settings.updated':
      revalidateTag('settings');
      revalidatePath('/', 'layout');   // cascading — all pages under /
      break;

    default:
      console.log('Unknown event:', event.type);
  }

  return NextResponse.json({ revalidated: true, event: event.type });
}

// ========== 6. Per-user caching ==========
export async function getUserDashboard(userId: string) {
  return unstable_cache(
    async () => {
      const [posts, stats] = await Promise.all([
        prisma.post.findMany({ where: { authorId: userId } }),
        prisma.stat.findMany({ where: { userId } }),
      ]);
      return { posts, stats };
    },
    [\`user-dashboard:\${userId}\`],
    { tags: [\`user:\${userId}\`, 'user-dashboard'], revalidate: 60 }
  )();
}

// Invalidate just this user
revalidateTag(\`user:\${userId}\`);

// Or all dashboards
revalidateTag('user-dashboard');

// ========== 7. Nested / layered tags ==========
// Product with reviews — invalidate on new review
export async function getProduct(slug: string) {
  return fetch(\`https://cms/products/\${slug}\`, {
    next: { tags: [\`product:\${slug}\`, 'product'] },
  }).then(r => r.json());
}

export async function getProductReviews(slug: string) {
  return fetch(\`https://cms/products/\${slug}/reviews\`, {
    next: { tags: [\`product:\${slug}:reviews\`, \`product:\${slug}\`, 'reviews'] },
  }).then(r => r.json());
}

// New review posted
'use server';
export async function addReview(productSlug: string, review: any) {
  await db.review.create({ data: { ...review, productSlug } });
  revalidateTag(\`product:\${productSlug}:reviews\`);   // just reviews
  // The parent product fetch is tagged 'product:slug' too — but we don't need to refresh the product's own data
}

// ========== ❌ Common mistakes ==========

// ❌ Expecting tag to work without setting it
const data = await fetch('/api/x');  // no tags
revalidateTag('x');   // does nothing — no tag was ever set

// ❌ Tag set but using cache: 'no-store'
const data = await fetch('/api/x', {
  cache: 'no-store',
  next: { tags: ['x'] },   // tag pointless — fetch is uncached
});

// ❌ Calling revalidateTag from Client Component
'use client';
import { revalidateTag } from 'next/cache';   // ❌ Server-only
// Use a Server Action instead.
`,
  },
  {
    question: "How do you validate environment variables at build/start time?",
    difficulty: 'Medium',
    answer: `Missing or wrong env vars cause runtime crashes deep in your app. Validate them **once, at boot**, so you fail fast with a clear error.

**Zod pattern** (most popular):
\`\`\`ts
// env.ts (project root)
import { z } from 'zod';

const EnvSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  DATABASE_URL: z.string().url(),
  JWT_SECRET: z.string().min(32, 'JWT secret must be at least 32 chars'),
  STRIPE_SECRET_KEY: z.string().startsWith('sk_'),
  NEXT_PUBLIC_SITE_URL: z.string().url(),
  NEXT_PUBLIC_POSTHOG_KEY: z.string().optional(),
});

const parsed = EnvSchema.safeParse(process.env);
if (!parsed.success) {
  console.error('❌ Invalid environment variables:');
  console.error(parsed.error.flatten().fieldErrors);
  throw new Error('Invalid env');   // crashes build/start
}

export const env = parsed.data;
\`\`\`

Import \`env\` everywhere instead of \`process.env\`:
\`\`\`ts
import { env } from '@/env';
await fetch(env.NEXT_PUBLIC_SITE_URL + '/api/x');
\`\`\`

**Benefits**:
- **Typed** — no more \`process.env.X!\` with type assertions.
- **Fail early** — build or server start crashes with an actionable message, not a 500 later.
- **Documented** — the schema IS the documentation.
- **Autocomplete** — IDE knows every env var.

**Split client vs server vars** — \`NEXT_PUBLIC_*\` are safe to expose; others aren't:
\`\`\`ts
// env/server.ts (server-only)
import 'server-only';
import { z } from 'zod';

export const serverEnv = z.object({
  DATABASE_URL: z.string().url(),
  JWT_SECRET: z.string().min(32),
}).parse(process.env);

// env/client.ts
export const clientEnv = z.object({
  NEXT_PUBLIC_SITE_URL: z.string().url(),
  NEXT_PUBLIC_POSTHOG_KEY: z.string().optional(),
}).parse({
  // IMPORTANT: Must inline NEXT_PUBLIC_* here so they're bundled at build time
  NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL,
  NEXT_PUBLIC_POSTHOG_KEY: process.env.NEXT_PUBLIC_POSTHOG_KEY,
});
\`\`\`

**t3-env** library — formalizes this pattern:
\`\`\`bash
npm install @t3-oss/env-nextjs zod
\`\`\`
\`\`\`ts
import { createEnv } from '@t3-oss/env-nextjs';
import { z } from 'zod';

export const env = createEnv({
  server: {
    DATABASE_URL: z.string().url(),
    JWT_SECRET: z.string().min(32),
  },
  client: {
    NEXT_PUBLIC_SITE_URL: z.string().url(),
  },
  runtimeEnv: {
    DATABASE_URL: process.env.DATABASE_URL,
    JWT_SECRET: process.env.JWT_SECRET,
    NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL,
  },
});
\`\`\`
Builds fail if any required env var missing. Autocomplete and types for every var.

**.env.example** — commit this, not .env.local:
\`\`\`bash
# .env.example
DATABASE_URL=
JWT_SECRET=
NEXT_PUBLIC_SITE_URL=
STRIPE_SECRET_KEY=
\`\`\`

**In CI** — check env vars present before build:
\`\`\`yaml
- run: node -e "const e = require('./env.ts'); console.log('env OK')"
\`\`\`

**Pitfalls**:
- Don't use \`z.string().optional()\` for things that are secretly required later.
- \`NEXT_PUBLIC_*\` vars must be set at **build time** (baked into bundle).
- Validating in a server-only file but trying to use in a Client Component — won't work.`,
    hinglish: `### Problem

\`process.env.X\` kahin undefined, kahin typo. Prod me runtime crash deep me — debug tough.

**Solution**: validate ek baar, boot time pe, with Zod. Fail fast, clear error.

### Basic pattern

\\\`\\\`\\\`ts
// env.ts (project root)
import { z } from 'zod';

const EnvSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  DATABASE_URL: z.string().url(),
  JWT_SECRET: z.string().min(32),
  STRIPE_SECRET_KEY: z.string().startsWith('sk_'),
  NEXT_PUBLIC_SITE_URL: z.string().url(),
  NEXT_PUBLIC_POSTHOG_KEY: z.string().optional(),
});

const parsed = EnvSchema.safeParse(process.env);

if (!parsed.success) {
  console.error('❌ Invalid environment variables:');
  console.error(parsed.error.flatten().fieldErrors);
  throw new Error('Invalid env');
}

export const env = parsed.data;
\\\`\\\`\\\`

### Usage — \`process.env.X\` ki jagah \`env.X\`

\\\`\\\`\\\`ts
import { env } from '@/env';

await fetch(env.NEXT_PUBLIC_SITE_URL + '/api/x');
const payload = jwt.sign({ id: user.id }, env.JWT_SECRET);
\\\`\\\`\\\`

**Fayde**:
- Typed — autocomplete chalti
- Fail early — build fail instead of runtime 500
- Schema = documentation
- IDE me every var known

### Server vs Client separation

\`NEXT_PUBLIC_*\` client bundle me jaati hain; baki server-only.

\\\`\\\`\\\`ts
// env/server.ts
import 'server-only';
import { z } from 'zod';

export const serverEnv = z.object({
  DATABASE_URL: z.string().url(),
  JWT_SECRET: z.string().min(32),
}).parse(process.env);

// env/client.ts
import { z } from 'zod';

export const clientEnv = z.object({
  NEXT_PUBLIC_SITE_URL: z.string().url(),
  NEXT_PUBLIC_POSTHOG_KEY: z.string().optional(),
}).parse({
  // IMPORTANT — inline karo, Next.js build time bake karegi
  NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL,
  NEXT_PUBLIC_POSTHOG_KEY: process.env.NEXT_PUBLIC_POSTHOG_KEY,
});
\\\`\\\`\\\`

### t3-env library — best way

\\\`\\\`\\\`bash
npm install @t3-oss/env-nextjs zod
\\\`\\\`\\\`

\\\`\\\`\\\`ts
// env.ts
import { createEnv } from '@t3-oss/env-nextjs';
import { z } from 'zod';

export const env = createEnv({
  server: {
    DATABASE_URL: z.string().url(),
    JWT_SECRET: z.string().min(32),
    STRIPE_SECRET_KEY: z.string().startsWith('sk_'),
  },
  client: {
    NEXT_PUBLIC_SITE_URL: z.string().url(),
    NEXT_PUBLIC_POSTHOG_KEY: z.string().optional(),
  },
  runtimeEnv: {
    DATABASE_URL: process.env.DATABASE_URL,
    JWT_SECRET: process.env.JWT_SECRET,
    STRIPE_SECRET_KEY: process.env.STRIPE_SECRET_KEY,
    NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL,
    NEXT_PUBLIC_POSTHOG_KEY: process.env.NEXT_PUBLIC_POSTHOG_KEY,
  },
});
\\\`\\\`\\\`

t3-env automatically:
- Server vars client me import pe error throw karta
- Client vars validate karta
- Build fail agar missing

### .env.example — commit karo

\\\`\\\`\\\`bash
# .env.example — in repo
DATABASE_URL=
JWT_SECRET=
STRIPE_SECRET_KEY=
NEXT_PUBLIC_SITE_URL=
NEXT_PUBLIC_POSTHOG_KEY=
\\\`\\\`\\\`

New dev kaam shuru kare → \`cp .env.example .env.local\`, values fill, done.

### CI check

\\\`\\\`\\\`yaml
# .github/workflows/ci.yml
- name: Validate env
  env:
    DATABASE_URL: \${{ secrets.DATABASE_URL }}
    JWT_SECRET: \${{ secrets.JWT_SECRET }}
    # ... all required
  run: node -e "require('./env.ts')"
\\\`\\\`\\\`

### Mistakes

- ❌ Build fail dekh ke \`z.string().optional()\` lagana workaround — really required
- ❌ Server var \`NEXT_PUBLIC_\` prefix lagana secret ko — client bundle leak
- ❌ Client var ko \`process.env\` se read karna runtime pe — build time me bake ho gayi
- ❌ \`.env.local\` git me commit — secrets leak
- ❌ env validate file me \`import 'server-only'\` miss — client me import attempt`,
    example: `// ========== 1. Vanilla Zod pattern ==========
// env.ts (project root)
import { z } from 'zod';

const EnvSchema = z.object({
  // Runtime
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  PORT: z.coerce.number().int().positive().default(3000),

  // Database
  DATABASE_URL: z.string().url(),
  DATABASE_POOL_SIZE: z.coerce.number().int().positive().default(10),
  REDIS_URL: z.string().url().optional(),

  // Auth
  JWT_SECRET: z.string().min(32, 'JWT_SECRET must be at least 32 characters'),
  SESSION_COOKIE_MAX_AGE: z.coerce.number().int().positive().default(60 * 60 * 24 * 7),

  // External services
  STRIPE_SECRET_KEY: z.string().startsWith('sk_', 'Must start with sk_'),
  STRIPE_WEBHOOK_SECRET: z.string().startsWith('whsec_'),
  OPENAI_API_KEY: z.string().startsWith('sk-').optional(),
  SENDGRID_API_KEY: z.string().startsWith('SG.'),

  // Public (client-safe)
  NEXT_PUBLIC_SITE_URL: z.string().url(),
  NEXT_PUBLIC_SENTRY_DSN: z.string().url().optional(),
  NEXT_PUBLIC_GA_ID: z.string().regex(/^G-/).optional(),
  NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY: z.string().startsWith('pk_'),

  // Feature flags
  FEATURE_NEW_CHECKOUT: z.coerce.boolean().default(false),
});

const parsed = EnvSchema.safeParse(process.env);

if (!parsed.success) {
  console.error('❌ Invalid environment variables:');
  const flat = parsed.error.flatten().fieldErrors;
  for (const [key, errors] of Object.entries(flat)) {
    console.error(\`  \${key}: \${errors?.join(', ')}\`);
  }
  throw new Error('Environment validation failed. See errors above.');
}

export const env = parsed.data;

// ========== 2. Usage everywhere ==========
// lib/db.ts
import { env } from '@/env';
import { Pool } from 'pg';

export const pool = new Pool({
  connectionString: env.DATABASE_URL,
  max: env.DATABASE_POOL_SIZE,
});

// lib/stripe.ts
import { env } from '@/env';
import Stripe from 'stripe';

export const stripe = new Stripe(env.STRIPE_SECRET_KEY);

// ========== 3. t3-env (recommended) ==========
// env.ts
import { createEnv } from '@t3-oss/env-nextjs';
import { z } from 'zod';

export const env = createEnv({
  server: {
    DATABASE_URL: z.string().url(),
    JWT_SECRET: z.string().min(32),
    STRIPE_SECRET_KEY: z.string().startsWith('sk_'),
    STRIPE_WEBHOOK_SECRET: z.string().startsWith('whsec_'),
    SENDGRID_API_KEY: z.string(),
    OPENAI_API_KEY: z.string().optional(),
  },
  client: {
    NEXT_PUBLIC_SITE_URL: z.string().url(),
    NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY: z.string().startsWith('pk_'),
    NEXT_PUBLIC_SENTRY_DSN: z.string().url().optional(),
    NEXT_PUBLIC_GA_ID: z.string().optional(),
  },
  runtimeEnv: {
    DATABASE_URL: process.env.DATABASE_URL,
    JWT_SECRET: process.env.JWT_SECRET,
    STRIPE_SECRET_KEY: process.env.STRIPE_SECRET_KEY,
    STRIPE_WEBHOOK_SECRET: process.env.STRIPE_WEBHOOK_SECRET,
    SENDGRID_API_KEY: process.env.SENDGRID_API_KEY,
    OPENAI_API_KEY: process.env.OPENAI_API_KEY,
    NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL,
    NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY: process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY,
    NEXT_PUBLIC_SENTRY_DSN: process.env.NEXT_PUBLIC_SENTRY_DSN,
    NEXT_PUBLIC_GA_ID: process.env.NEXT_PUBLIC_GA_ID,
  },
  emptyStringAsUndefined: true,
  skipValidation: !!process.env.SKIP_ENV_VALIDATION,
});

// Server-side (import freely)
// app/api/stripe/webhook/route.ts
import { env } from '@/env';
const stripe = new Stripe(env.STRIPE_SECRET_KEY);

// Client-side (only public vars accessible, enforced by t3-env)
'use client';
import { env } from '@/env';
console.log(env.NEXT_PUBLIC_SITE_URL);  // OK
// console.log(env.JWT_SECRET);           // TypeScript error — server-only

// ========== 4. .env.example ==========
// .env.example (commit this)

// # Environment (do not change)
// NODE_ENV=development

// # Database — PostgreSQL connection string
// DATABASE_URL=postgresql://user:password@localhost:5432/myapp
// DATABASE_POOL_SIZE=10
// REDIS_URL=redis://localhost:6379

// # Auth — must be at least 32 characters
// JWT_SECRET=please-generate-via-openssl-rand-base64-32

// # Stripe (test keys for dev)
// STRIPE_SECRET_KEY=sk_test_
// STRIPE_WEBHOOK_SECRET=whsec_
// NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_

// # Email
// SENDGRID_API_KEY=SG.

// # Public
// NEXT_PUBLIC_SITE_URL=http://localhost:3000
// NEXT_PUBLIC_SENTRY_DSN=
// NEXT_PUBLIC_GA_ID=

// # Feature flags (true/false)
// FEATURE_NEW_CHECKOUT=false

// ========== 5. .env.local (gitignored, real values) ==========
// .env.local
// JWT_SECRET=YourActualRandomSecretAtLeast32CharactersLong
// DATABASE_URL=postgresql://real-connection-string
// STRIPE_SECRET_KEY=sk_test_actual_key_here
// ...

// .gitignore
// .env
// .env.local
// .env.*.local

// ========== 6. Validate on build in CI ==========
// package.json
// {
//   "scripts": {
//     "validate-env": "node -r @swc-node/register env.ts",
//     "build": "npm run validate-env && next build"
//   }
// }

// GitHub Actions
// .github/workflows/ci.yml
// jobs:
//   build:
//     runs-on: ubuntu-latest
//     env:
//       DATABASE_URL: \${{ secrets.DATABASE_URL }}
//       JWT_SECRET: \${{ secrets.JWT_SECRET }}
//       STRIPE_SECRET_KEY: \${{ secrets.STRIPE_SECRET_KEY }}
//       # ... all required env vars
//     steps:
//       - uses: actions/checkout@v4
//       - run: npm ci
//       - run: npm run build
//       # Build fails if env is invalid

// ========== 7. Dev-time helper to generate secrets ==========
// scripts/gen-secret.ts
// node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"
// → outputs a 44-char base64 string, perfect for JWT_SECRET

// ========== 8. Docker — build-time env ==========
// Dockerfile
// ARG NEXT_PUBLIC_SITE_URL
// ENV NEXT_PUBLIC_SITE_URL=$NEXT_PUBLIC_SITE_URL
// RUN npm run build   # Public vars baked in here

// # docker build --build-arg NEXT_PUBLIC_SITE_URL=https://example.com .

// ========== 9. Skip validation in special cases ==========
// For Docker build when some vars are only available at runtime:
// SKIP_ENV_VALIDATION=true npm run build   # t3-env skips
// Use sparingly — defeats the purpose
`,
  },
  {
    question: "How do you implement dark mode in Next.js without flash of wrong theme?",
    difficulty: 'Medium',
    answer: `The challenge: your server renders HTML without knowing the user's theme preference, so the first paint may be in the wrong theme — "flash of wrong theme" (FOUT-like effect).

**Best pattern**: store theme in a **cookie**, read in the Server Component layout, apply as HTML attribute. Zero flash.

\`\`\`tsx
// app/layout.tsx (Server Component)
import { cookies } from 'next/headers';

export default function RootLayout({ children }) {
  const theme = cookies().get('theme')?.value ?? 'system';

  return (
    <html lang="en" data-theme={theme} suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
\`\`\`

**Toggle via Server Action**:
\`\`\`ts
// app/actions/theme.ts
'use server';
import { cookies } from 'next/headers';
import { revalidatePath } from 'next/cache';

export async function setTheme(theme: 'light' | 'dark' | 'system') {
  cookies().set('theme', theme, {
    path: '/',
    maxAge: 60 * 60 * 24 * 365,   // 1 year
  });
  revalidatePath('/', 'layout');
}
\`\`\`

**CSS** — key off \`data-theme\`:
\`\`\`css
:root { --bg: #fff; --fg: #000; }
[data-theme='dark'] { --bg: #0f172a; --fg: #f8fafc; }
@media (prefers-color-scheme: dark) {
  [data-theme='system'] { --bg: #0f172a; --fg: #f8fafc; }
}
\`\`\`

**System preference tracking (no flash)** — inline script in \`<head>\` runs before React:
\`\`\`tsx
export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: \`
          try {
            const stored = localStorage.getItem('theme');
            const system = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
            const resolved = stored === 'system' || !stored ? system : stored;
            document.documentElement.dataset.theme = resolved;
          } catch (e) {}
        \`}} />
      </head>
      <body>{children}</body>
    </html>
  );
}
\`\`\`
Runs synchronously before paint → no flash.

**Easier: use \`next-themes\`** — handles all of the above:
\`\`\`bash
npm install next-themes
\`\`\`
\`\`\`tsx
// app/providers.tsx
'use client';
import { ThemeProvider } from 'next-themes';

export function Providers({ children }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      {children}
    </ThemeProvider>
  );
}
\`\`\`
\`\`\`tsx
// app/layout.tsx
export default function Layout({ children }) {
  return (
    <html suppressHydrationWarning>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
\`\`\`
\`\`\`tsx
// Any Client Component
'use client';
import { useTheme } from 'next-themes';

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  return <button onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>Toggle</button>;
}
\`\`\`

**Tailwind integration** — enable class strategy:
\`\`\`js
// tailwind.config.js
module.exports = {
  darkMode: 'class',   // reads .dark on <html>
};
\`\`\`

**Key points**:
- Use \`suppressHydrationWarning\` on \`<html>\` when attribute set before React hydrates.
- Cookie approach gives SSR-correct theme (no flash).
- \`localStorage\` + inline script also works but risks flash if script runs late.
- Avoid \`localStorage\` + React state alone (that's the classic flash scenario).`,
    hinglish: `### Problem — "flash of wrong theme"

Server render karta hai bina user ke theme jane — first paint wrong theme me. Phir client-side \`useEffect\` theme fix karta — flash dikhta.

### Best pattern — Cookie me store, Server Component read

**Zero flash** because server already knows the theme.

\\\`\\\`\\\`jsx
// app/layout.tsx (Server Component)
import { cookies } from 'next/headers';

export default function RootLayout({ children }) {
  const theme = cookies().get('theme')?.value ?? 'system';

  return (
    <html lang="en" data-theme={theme} suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
\\\`\\\`\\\`

### Toggle via Server Action

\\\`\\\`\\\`ts
// app/actions/theme.ts
'use server';
import { cookies } from 'next/headers';
import { revalidatePath } from 'next/cache';

export async function setTheme(theme: 'light' | 'dark' | 'system') {
  cookies().set('theme', theme, {
    path: '/',
    maxAge: 60 * 60 * 24 * 365,
  });
  revalidatePath('/', 'layout');
}
\\\`\\\`\\\`

### CSS — \`data-theme\` pe key

\\\`\\\`\\\`css
:root {
  --bg: #ffffff;
  --fg: #000000;
}

[data-theme='dark'] {
  --bg: #0f172a;
  --fg: #f8fafc;
}

@media (prefers-color-scheme: dark) {
  [data-theme='system'] {
    --bg: #0f172a;
    --fg: #f8fafc;
  }
}

body {
  background: var(--bg);
  color: var(--fg);
  transition: background-color 0.2s, color 0.2s;
}
\\\`\\\`\\\`

### System preference — inline script (localStorage pattern)

Agar cookie se jyada flexibility chahiye, \`localStorage\` + inline script:

\\\`\\\`\\\`jsx
<html lang="en" suppressHydrationWarning>
  <head>
    <script dangerouslySetInnerHTML={{ __html: \`
      try {
        const stored = localStorage.getItem('theme');
        const system = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
        const resolved = stored === 'system' || !stored ? system : stored;
        document.documentElement.dataset.theme = resolved;
      } catch (e) {}
    \`}} />
  </head>
  <body>...</body>
</html>
\\\`\\\`\\\`

Inline script synchronously chalti pehla paint se pehle — flash avoid.

### Easy mode — \`next-themes\`

\\\`\\\`\\\`bash
npm install next-themes
\\\`\\\`\\\`

\\\`\\\`\\\`jsx
// app/providers.tsx
'use client';
import { ThemeProvider } from 'next-themes';

export function Providers({ children }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      {children}
    </ThemeProvider>
  );
}

// app/layout.tsx
import { Providers } from './providers';

export default function Layout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}

// Any Client Component
'use client';
import { useTheme } from 'next-themes';

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  return (
    <button onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>
      {theme === 'dark' ? '☀️' : '🌙'}
    </button>
  );
}
\\\`\\\`\\\`

\`next-themes\` automatic:
- Inline script inject
- localStorage persist
- System preference track
- SSR-safe

### Tailwind — class strategy

\\\`\\\`\\\`js
// tailwind.config.js
module.exports = {
  darkMode: 'class',   // reads .dark on <html>
};
\\\`\\\`\\\`

\\\`\\\`\\\`jsx
<div className="bg-white dark:bg-gray-900 text-black dark:text-white">
  Content
</div>
\\\`\\\`\\\`

### Approach comparison

| Approach | Pros | Cons |
|---|---|---|
| Cookie + Server | Zero flash | Requires server (no static export) |
| Inline script + localStorage | Works static | Script runs synchronously |
| React state only | Simplest code | **Flash guaranteed** |
| \`next-themes\` | All handled | Extra dep |

### Mistakes

- ❌ Theme sirf \`useEffect\` me set — flash guaranteed
- ❌ \`suppressHydrationWarning\` miss — React warning spam
- ❌ Server-side cookie read without providing to client — mismatch
- ❌ Transition on \`body\` without initial no-transition — animation on load
- ❌ Dark mode styles without light — inverse issue`,
    example: `// ========== 1. Cookie-based (Server-aware, zero flash) ==========
// app/layout.tsx
import { cookies } from 'next/headers';
import './globals.css';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const theme = cookies().get('theme')?.value ?? 'system';

  return (
    <html lang="en" data-theme={theme} suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}

// app/actions/theme.ts
'use server';
import { cookies } from 'next/headers';
import { revalidatePath } from 'next/cache';

export type Theme = 'light' | 'dark' | 'system';

export async function setTheme(theme: Theme) {
  cookies().set('theme', theme, {
    path: '/',
    maxAge: 60 * 60 * 24 * 365,
    sameSite: 'lax',
  });
  revalidatePath('/', 'layout');
}

// app/components/ThemeToggle.tsx
'use client';
import { useTransition } from 'react';
import { setTheme, type Theme } from '@/app/actions/theme';

export function ThemeToggle({ current }: { current: Theme }) {
  const [pending, startTransition] = useTransition();

  function switchTo(theme: Theme) {
    startTransition(() => setTheme(theme));
  }

  return (
    <select
      value={current}
      onChange={e => switchTo(e.target.value as Theme)}
      disabled={pending}
    >
      <option value="light">Light</option>
      <option value="dark">Dark</option>
      <option value="system">System</option>
    </select>
  );
}

// globals.css
// :root {
//   --bg: #ffffff;
//   --fg: #0f172a;
//   --accent: #3b82f6;
// }
//
// [data-theme='dark'] {
//   --bg: #0f172a;
//   --fg: #f8fafc;
//   --accent: #60a5fa;
// }
//
// @media (prefers-color-scheme: dark) {
//   [data-theme='system'] {
//     --bg: #0f172a;
//     --fg: #f8fafc;
//     --accent: #60a5fa;
//   }
// }
//
// body {
//   background: var(--bg);
//   color: var(--fg);
// }

// ========== 2. Inline script approach (localStorage + system) ==========
// app/layout.tsx
const themeScript = \`
(function() {
  try {
    const stored = localStorage.getItem('theme');
    const system = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    const resolved = (!stored || stored === 'system') ? system : stored;
    document.documentElement.dataset.theme = resolved;
    document.documentElement.classList.toggle('dark', resolved === 'dark');
  } catch (e) {}
})();
\`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}

// Client toggle
'use client';
import { useEffect, useState } from 'react';

export function ThemeToggle() {
  const [theme, setThemeState] = useState<'light' | 'dark' | 'system'>('system');

  useEffect(() => {
    setThemeState((localStorage.getItem('theme') as any) ?? 'system');
  }, []);

  function switchTo(next: 'light' | 'dark' | 'system') {
    localStorage.setItem('theme', next);
    setThemeState(next);
    const system = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    const resolved = next === 'system' ? system : next;
    document.documentElement.dataset.theme = resolved;
    document.documentElement.classList.toggle('dark', resolved === 'dark');
  }

  return (
    <div className="theme-switcher">
      <button onClick={() => switchTo('light')} aria-pressed={theme === 'light'}>Light</button>
      <button onClick={() => switchTo('dark')} aria-pressed={theme === 'dark'}>Dark</button>
      <button onClick={() => switchTo('system')} aria-pressed={theme === 'system'}>System</button>
    </div>
  );
}

// ========== 3. next-themes (easiest, best DX) ==========
// npm install next-themes

// app/providers.tsx
'use client';
import { ThemeProvider as NextThemesProvider } from 'next-themes';
import type { ThemeProviderProps } from 'next-themes/dist/types';

export function ThemeProvider({ children, ...props }: ThemeProviderProps) {
  return <NextThemesProvider {...props}>{children}</NextThemesProvider>;
}

// app/layout.tsx
import { ThemeProvider } from './providers';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}

// Toggle component
'use client';
import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';

export function ThemeToggle() {
  const { theme, setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  // Prevent hydration mismatch — don't show until mounted
  useEffect(() => setMounted(true), []);
  if (!mounted) return <div className="w-8 h-8" />;

  return (
    <button
      onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
      aria-label={\`Switch to \${resolvedTheme === 'dark' ? 'light' : 'dark'} mode\`}
      className="p-2 rounded hover:bg-gray-200 dark:hover:bg-gray-800"
    >
      {resolvedTheme === 'dark' ? '☀️' : '🌙'}
    </button>
  );
}

// ========== 4. Tailwind config for class-based dark mode ==========
// tailwind.config.js
module.exports = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  darkMode: 'class',   // or ['class', '[data-theme="dark"]']
  theme: {
    extend: {
      colors: {
        background: 'var(--bg)',
        foreground: 'var(--fg)',
      },
    },
  },
};

// Usage in JSX
// <div className="bg-white dark:bg-gray-900 text-black dark:text-white">
//   <h1 className="text-2xl font-bold">Hello</h1>
// </div>

// ========== 5. Prevent transition flash on load ==========
// globals.css
// /* No transitions during initial load */
// .preload * {
//   transition: none !important;
// }
//
// body {
//   transition: background-color 0.2s ease, color 0.2s ease;
// }

// App.tsx — remove preload class after mount
// useEffect(() => {
//   const timer = setTimeout(() => document.body.classList.remove('preload'), 100);
//   return () => clearTimeout(timer);
// }, []);

// ========== 6. Read current theme in Server Component ==========
// For rendering theme-dependent UI server-side
import { cookies } from 'next/headers';
import Image from 'next/image';

export default function Header() {
  const theme = cookies().get('theme')?.value ?? 'system';

  // Pick logo based on theme
  const logo = theme === 'dark' ? '/logo-white.png' : '/logo-dark.png';
  return <Image src={logo} alt="Logo" width={120} height={40} />;
}
`,
  },
{
    question: "What are common patterns for role-based access / protected routes in Next.js?",
    difficulty: 'Medium',
    answer: `There's no single approach — you combine middleware + layout + per-route checks for defense in depth.

**Layer 1 — Middleware** (fast first gate, edge-runtime):
\`\`\`ts
// middleware.ts
import { NextResponse, type NextRequest } from 'next/server';

export function middleware(req: NextRequest) {
  const token = req.cookies.get('session')?.value;
  const path = req.nextUrl.pathname;

  if (path.startsWith('/dashboard') && !token) {
    const url = new URL('/login', req.url);
    url.searchParams.set('from', path);
    return NextResponse.redirect(url);
  }
  return NextResponse.next();
}

export const config = { matcher: ['/dashboard/:path*', '/admin/:path*'] };
\`\`\`
Fast, but limited — can't fully verify tokens (edge crypto cost), can't read DB.

**Layer 2 — Layout check** (per-section auth):
\`\`\`tsx
// app/(app)/layout.tsx
import { auth } from '@/auth';
import { redirect } from 'next/navigation';

export default async function AppLayout({ children }) {
  const session = await auth();
  if (!session?.user) redirect('/login');
  return <>{children}</>;
}
\`\`\`

**Layer 3 — Role check in sub-layout**:
\`\`\`tsx
// app/(app)/admin/layout.tsx
import { auth } from '@/auth';
import { redirect } from 'next/navigation';

export default async function AdminLayout({ children }) {
  const session = await auth();
  if (!session?.user) redirect('/login');
  if (session.user.role !== 'admin') redirect('/');
  return <>{children}</>;
}
\`\`\`

**Layer 4 — Per-mutation check** (Server Actions / Route Handlers):
\`\`\`ts
'use server';
import { auth } from '@/auth';

export async function deletePost(id: string) {
  const session = await auth();
  if (!session?.user) throw new Error('Unauthorized');

  const post = await prisma.post.findUnique({ where: { id } });
  if (!post) throw new Error('Not found');
  if (post.authorId !== session.user.id && session.user.role !== 'admin') {
    throw new Error('Forbidden');
  }

  await prisma.post.delete({ where: { id } });
}
\`\`\`

**Layer 5 — DB row-level filter** — even if someone bypasses the check, queries are scoped:
\`\`\`ts
const myPosts = await prisma.post.findMany({ where: { authorId: session.user.id } });
\`\`\`

**Auth helper** (reusable):
\`\`\`ts
// lib/auth-guards.ts
import 'server-only';
import { auth } from '@/auth';
import { redirect } from 'next/navigation';

export async function requireUser() {
  const session = await auth();
  if (!session?.user) redirect('/login');
  return session.user;
}

export async function requireRole(role: string | string[]) {
  const user = await requireUser();
  const roles = Array.isArray(role) ? role : [role];
  if (!roles.includes(user.role)) redirect('/');
  return user;
}

export async function requireOwner(resource: { authorId: string }) {
  const user = await requireUser();
  if (user.id !== resource.authorId && user.role !== 'admin') {
    redirect('/');
  }
  return user;
}
\`\`\`

**Advanced — permission-based (not just roles)**:
\`\`\`ts
export type Permission = 'post:create' | 'post:delete:any' | 'admin:panel';

const ROLE_PERMISSIONS = {
  admin: ['post:create', 'post:delete:any', 'admin:panel'],
  editor: ['post:create'],
  user: [],
} satisfies Record<string, Permission[]>;

export function hasPermission(user: User, perm: Permission) {
  return ROLE_PERMISSIONS[user.role]?.includes(perm);
}
\`\`\`

**Client-side** — hide UI the user can't use, but never trust it for security:
\`\`\`tsx
'use client';
import { useSession } from 'next-auth/react';

export function DeleteButton({ post }) {
  const { data: session } = useSession();
  if (session?.user?.id !== post.authorId) return null;
  return <button>Delete</button>;
}
\`\`\``,
    hinglish: `### Defense in depth — multiple layers

**Rule**: trust kuch bhi nahi. Har layer apna check kare.

### Layer 1 — Middleware (fast gate)

\\\`\\\`\\\`ts
// middleware.ts
import { NextResponse, type NextRequest } from 'next/server';

export function middleware(req: NextRequest) {
  const token = req.cookies.get('session')?.value;
  const path = req.nextUrl.pathname;

  // Protected paths
  if ((path.startsWith('/dashboard') || path.startsWith('/admin')) && !token) {
    const url = new URL('/login', req.url);
    url.searchParams.set('from', path);
    return NextResponse.redirect(url);
  }

  // Redirect logged-in from auth pages
  if (path === '/login' && token) {
    return NextResponse.redirect(new URL('/dashboard', req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/dashboard/:path*', '/admin/:path*', '/login'],
};
\\\`\\\`\\\`

Middleware fast hai (edge). Lekin:
- Cookie exist check only (full JWT verify heavy)
- DB touch nahi kar sakti
- Isliye "first layer" — final answer nahi

### Layer 2 — Layout check (per-section)

\\\`\\\`\\\`jsx
// app/(app)/layout.tsx
import { auth } from '@/auth';
import { redirect } from 'next/navigation';

export default async function AppLayout({ children }) {
  const session = await auth();   // full JWT verify + DB lookup
  if (!session?.user) redirect('/login');
  return <>{children}</>;
}
\\\`\\\`\\\`

Yahan **full auth verify** hoti hai.

### Layer 3 — Role check in sub-layout

\\\`\\\`\\\`jsx
// app/(app)/admin/layout.tsx
import { auth } from '@/auth';
import { redirect } from 'next/navigation';

export default async function AdminLayout({ children }) {
  const session = await auth();
  if (!session?.user) redirect('/login');
  if (session.user.role !== 'admin') redirect('/');
  return <>{children}</>;
}
\\\`\\\`\\\`

### Layer 4 — Per-mutation check (Server Action / Route Handler)

Har sensitive mutation me re-verify, kyunki:
- User direct API call kar sakta (middleware bypass impossible, but check zaroori)
- Ownership verify karna hai (admin ki har user ki post nahi)

\\\`\\\`\\\`ts
'use server';
import { auth } from '@/auth';

export async function deletePost(id: string) {
  const session = await auth();
  if (!session?.user) throw new Error('Unauthorized');

  const post = await prisma.post.findUnique({ where: { id } });
  if (!post) throw new Error('Not found');

  // Ownership check
  if (post.authorId !== session.user.id && session.user.role !== 'admin') {
    throw new Error('Forbidden');
  }

  await prisma.post.delete({ where: { id } });
}
\\\`\\\`\\\`

### Layer 5 — DB row-level filter

Har query me scope lagao:

\\\`\\\`\\\`ts
// ❌ WRONG — admin bhi sab dekh sakta hai, lekin regular user bhi
const posts = await prisma.post.findMany();

// ✓ Scoped query
const myPosts = await prisma.post.findMany({
  where: { authorId: session.user.id },
});
\\\`\\\`\\\`

### Reusable auth helpers

\\\`\\\`\\\`ts
// lib/auth-guards.ts
import 'server-only';
import { auth } from '@/auth';
import { redirect } from 'next/navigation';

export async function requireUser() {
  const session = await auth();
  if (!session?.user) redirect('/login');
  return session.user;
}

export async function requireRole(role: string | string[]) {
  const user = await requireUser();
  const roles = Array.isArray(role) ? role : [role];
  if (!roles.includes(user.role)) redirect('/');
  return user;
}

export async function requireOwner(resource: { authorId: string }) {
  const user = await requireUser();
  if (user.id !== resource.authorId && user.role !== 'admin') {
    throw new Error('Forbidden');
  }
  return user;
}
\\\`\\\`\\\`

### Permission-based (better than role-based for large apps)

\\\`\\\`\\\`ts
export type Permission =
  | 'post:create'
  | 'post:edit:own'
  | 'post:delete:own'
  | 'post:delete:any'
  | 'admin:panel';

const ROLES = {
  admin: ['post:create', 'post:delete:any', 'admin:panel'],
  editor: ['post:create', 'post:edit:own', 'post:delete:own'],
  user: [],
} satisfies Record<string, Permission[]>;

export function can(user: { role: string }, perm: Permission): boolean {
  return ROLES[user.role as keyof typeof ROLES]?.includes(perm) ?? false;
}

// Usage
if (!can(session.user, 'post:delete:any')) {
  throw new Error('Forbidden');
}
\\\`\\\`\\\`

### Client-side — UI only, never security

\\\`\\\`\\\`jsx
'use client';
import { useSession } from 'next-auth/react';

export function DeleteButton({ post }) {
  const { data: session } = useSession();
  if (session?.user?.id !== post.authorId && session?.user?.role !== 'admin') {
    return null;   // HIDE button
  }
  return <button onClick={deletePost}>Delete</button>;
}
\\\`\\\`\\\`

Button hide karo — but server pe bhi check! User DevTools me \`display: none\` remove kar sakta.

### Mistakes

- ❌ Sirf middleware pe depend karna — DB level check skip
- ❌ Client-side role check — user manipulate kar sakta
- ❌ Server Action me ownership check skip — user A, user B ki post delete
- ❌ Role string match hard-code every file — maintenance nightmare
- ❌ Permission list code me scattered — hard to audit`,
    example: `// ========== 1. middleware.ts — fast first-pass ==========
import { NextResponse, type NextRequest } from 'next/server';

export function middleware(req: NextRequest) {
  const token = req.cookies.get('session')?.value;
  const path = req.nextUrl.pathname;

  // Public paths
  const publicPaths = ['/', '/login', '/signup', '/pricing', '/about'];
  if (publicPaths.includes(path)) {
    // Redirect logged-in users away from auth pages
    if ((path === '/login' || path === '/signup') && token) {
      return NextResponse.redirect(new URL('/dashboard', req.url));
    }
    return NextResponse.next();
  }

  // Protected paths — require session cookie
  if (!token) {
    const url = new URL('/login', req.url);
    url.searchParams.set('from', path);
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|api).*)'],
};

// ========== 2. Auth guard helpers ==========
// lib/auth-guards.ts
import 'server-only';
import { auth } from '@/auth';
import { redirect } from 'next/navigation';
import { forbidden, notFound } from 'next/navigation';   // Next 15+

export async function requireUser() {
  const session = await auth();
  if (!session?.user) redirect('/login');
  return session.user;
}

export async function requireRole(role: string | string[]) {
  const user = await requireUser();
  const allowed = Array.isArray(role) ? role : [role];
  if (!allowed.includes(user.role)) {
    throw new Error('Forbidden');
  }
  return user;
}

export async function requireAdmin() {
  return requireRole('admin');
}

// ========== 3. Permission system ==========
// lib/permissions.ts
export type Permission =
  | 'post:create'
  | 'post:read'
  | 'post:edit:own'
  | 'post:edit:any'
  | 'post:delete:own'
  | 'post:delete:any'
  | 'user:invite'
  | 'user:remove'
  | 'admin:panel'
  | 'billing:manage';

const ROLE_PERMISSIONS = {
  admin: [
    'post:create', 'post:read', 'post:edit:any', 'post:delete:any',
    'user:invite', 'user:remove', 'admin:panel', 'billing:manage',
  ],
  editor: [
    'post:create', 'post:read', 'post:edit:own', 'post:delete:own',
  ],
  user: ['post:read'],
} as const satisfies Record<string, readonly Permission[]>;

export function can(
  user: { role: keyof typeof ROLE_PERMISSIONS },
  perm: Permission
): boolean {
  return (ROLE_PERMISSIONS[user.role] as readonly Permission[]).includes(perm);
}

export function canOwn(
  user: { id: string; role: keyof typeof ROLE_PERMISSIONS },
  perm: 'edit' | 'delete',
  resource: { authorId: string }
): boolean {
  const any = perm === 'edit' ? 'post:edit:any' : 'post:delete:any';
  const own = perm === 'edit' ? 'post:edit:own' : 'post:delete:own';
  if (can(user, any)) return true;
  return resource.authorId === user.id && can(user, own);
}

// ========== 4. Section layout — require auth ==========
// app/(app)/layout.tsx
import { requireUser } from '@/lib/auth-guards';
import { Sidebar } from './Sidebar';

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const user = await requireUser();   // redirect to /login if not signed in

  return (
    <div className="flex h-screen">
      <Sidebar user={user} />
      <main className="flex-1 overflow-auto">{children}</main>
    </div>
  );
}

// app/(app)/admin/layout.tsx
import { requireAdmin } from '@/lib/auth-guards';

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const user = await requireAdmin();   // only admins pass
  return <>{children}</>;
}

// ========== 5. Server Actions with per-resource check ==========
// app/posts/actions.ts
'use server';
import { requireUser } from '@/lib/auth-guards';
import { can, canOwn } from '@/lib/permissions';
import { prisma } from '@/lib/db';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

export async function createPost(formData: FormData) {
  const user = await requireUser();
  if (!can(user, 'post:create')) throw new Error('Forbidden');

  const post = await prisma.post.create({
    data: {
      title: String(formData.get('title')),
      content: String(formData.get('content')),
      authorId: user.id,
    },
  });
  revalidatePath('/posts');
  redirect(\`/posts/\${post.id}\`);
}

export async function editPost(id: string, formData: FormData) {
  const user = await requireUser();

  const post = await prisma.post.findUnique({ where: { id } });
  if (!post) throw new Error('Not found');

  if (!canOwn(user, 'edit', post)) throw new Error('Forbidden');

  await prisma.post.update({
    where: { id },
    data: {
      title: String(formData.get('title')),
      content: String(formData.get('content')),
    },
  });
  revalidatePath(\`/posts/\${id}\`);
}

export async function deletePost(id: string) {
  const user = await requireUser();

  const post = await prisma.post.findUnique({ where: { id } });
  if (!post) return;

  if (!canOwn(user, 'delete', post)) throw new Error('Forbidden');

  await prisma.post.delete({ where: { id } });
  revalidatePath('/posts');
}

// ========== 6. Route Handlers with checks ==========
// app/api/admin/users/route.ts
import { NextResponse } from 'next/server';
import { requireRole } from '@/lib/auth-guards';
import { prisma } from '@/lib/db';

export async function GET() {
  try {
    await requireRole('admin');
  } catch {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  }

  const users = await prisma.user.findMany();
  return NextResponse.json(users);
}

// ========== 7. Row-level DB filters ==========
// Lower bound of safety — even if higher checks fail, data scoped
export async function getMyPosts() {
  const user = await requireUser();

  return prisma.post.findMany({
    where: { authorId: user.id },   // ALWAYS filter by user
    orderBy: { createdAt: 'desc' },
  });
}

// For multi-tenant apps
export async function getOrgData(orgId: string) {
  const user = await requireUser();

  // Verify user belongs to org
  const membership = await prisma.orgMember.findUnique({
    where: { userId_orgId: { userId: user.id, orgId } },
  });
  if (!membership) throw new Error('Forbidden');

  return prisma.data.findMany({
    where: { orgId },   // scope by org
  });
}

// ========== 8. Client-side UI hiding ==========
// app/components/DeleteButton.tsx
'use client';
import { useSession } from 'next-auth/react';
import { can, canOwn } from '@/lib/permissions';

export function DeleteButton({ post }: { post: any }) {
  const { data: session } = useSession();
  if (!session?.user) return null;

  const user = session.user as any;
  if (!canOwn(user, 'delete', post)) return null;   // hide if can't

  return (
    <form action={async () => {
      await fetch(\`/api/posts/\${post.id}\`, { method: 'DELETE' });
    }}>
      <button type="submit">Delete</button>
    </form>
  );
}

// Button hidden client-side — but server STILL checks permissions
// (user could inspect & remove display: none; server block saves them)

// ========== Testing permissions ==========
// __tests__/permissions.test.ts
import { can, canOwn } from '@/lib/permissions';

test('admin can delete any post', () => {
  const admin = { id: 'a', role: 'admin' as const };
  const post = { authorId: 'b' };
  expect(canOwn(admin, 'delete', post)).toBe(true);
});

test('user can delete only own post', () => {
  const user = { id: 'a', role: 'user' as const };
  const ownPost = { authorId: 'a' };
  const otherPost = { authorId: 'b' };
  expect(canOwn(user, 'delete', ownPost)).toBe(false);   // user role doesn't have post:delete:own
  expect(canOwn(user, 'delete', otherPost)).toBe(false);
});
`,
  },
  {
    question: "What does 'progressive enhancement' mean in Next.js, and how do you achieve it?",
    difficulty: 'Medium',
    answer: `**Progressive enhancement** = build the baseline experience so it works **without JavaScript**, then layer on JS-powered interactivity on top. A user with JS disabled, a slow connection where JS didn't load, or a crawler/accessibility tool, can still use the core features.

**Why it matters**:
- First paint is HTML — users see content even before JS loads.
- Accessibility tools (screen readers, voice control) get real HTML.
- SEO crawlers see content.
- Slow connections / partial loads still work.
- Users with JS extensions blocking scripts still get the core.

**Next.js is uniquely good at this** because:
- Server Components render HTML on the server.
- \`<form action={serverAction}>\` submits via browser's native form POST.
- \`<Link>\` degrades to a plain \`<a href>\`.

**Example — login form that works without JS**:

\`\`\`ts
// app/login/actions.ts
'use server';
import { redirect } from 'next/navigation';
import { cookies } from 'next/headers';
import { verifyPassword } from '@/lib/auth';

export async function login(formData: FormData) {
  const email = String(formData.get('email'));
  const password = String(formData.get('password'));

  const user = await verifyPassword(email, password);
  if (!user) {
    // Redirect with query param — form can re-render with error
    redirect('/login?error=invalid');
  }

  cookies().set('session', createSessionToken(user));
  redirect('/dashboard');
}
\`\`\`

\`\`\`tsx
// app/login/page.tsx (Server Component — no JS needed)
import { login } from './actions';

export default function Login({ searchParams }: { searchParams: { error?: string } }) {
  return (
    <form action={login}>
      {searchParams.error === 'invalid' && <p>Invalid email or password</p>}

      <label>Email<input name="email" type="email" required /></label>
      <label>Password<input name="password" type="password" required /></label>
      <button type="submit">Sign in</button>
    </form>
  );
}
\`\`\`

**With JS**: Server Action fires, no full page reload, shows pending state.
**Without JS**: Browser does native form POST, server redirects, page reloads — login still works.

**Enhancement layer** — add client-only UX:
\`\`\`tsx
'use client';
import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';

export function EnhancedLogin() {
  const [state, action] = useActionState(login, {});
  return (
    <form action={action}>
      {state.error && <p>{state.error}</p>}
      <SubmitBtn />
    </form>
  );
}

function SubmitBtn() {
  const { pending } = useFormStatus();
  return <button disabled={pending}>{pending ? 'Signing in...' : 'Sign in'}</button>;
}
\`\`\`
With JS: inline errors, loading state. Without JS: redirects + query-param errors.

**Patterns**:
- **Forms** use \`<form action>\`, not click handlers posting JSON.
- **Links** use \`<Link>\` (renders \`<a href>\`).
- **Navigation** via URLs, not router state.
- **State via URL params** — filters, sorts, pagination survive without JS.
- **Server-rendered fallbacks** for Suspense boundaries.
- **Media controls** — browser native \`<video controls>\` fallback.

**Not every feature needs it** — a live chat obviously needs JS. But login, signup, search, add-to-cart, basic navigation, forms — these benefit from working without JS.`,
    hinglish: `### Progressive enhancement ka matlab

**Baseline** experience JavaScript ke bina kaam kare. Phir JS available ho to **upar layer** add karo for better UX.

**Opposite** (anti-pattern): sab kuch JS pe depend — JS fail → nothing works.

### Kyun matter karta hai?

- **First paint HTML hai** — JS load hone se pehle content dikhta
- **Accessibility tools** real HTML parse karti hain
- **SEO crawlers** content dekhte
- **Slow connection** / JS fail → still works
- **Browser extensions** blocking scripts

### Next.js is uniquely good

- Server Components → server pe HTML
- \`<form action={serverAction}>\` → browser ka native POST
- \`<Link>\` → \`<a href>\` degrade

### Example — Login form (works without JS)

**Server Action**:
\\\`\\\`\\\`ts
// app/login/actions.ts
'use server';
import { redirect } from 'next/navigation';
import { cookies } from 'next/headers';

export async function login(formData: FormData) {
  const email = String(formData.get('email'));
  const password = String(formData.get('password'));

  const user = await verifyPassword(email, password);
  if (!user) {
    // Query param me error — form re-render karega
    redirect('/login?error=invalid');
  }

  cookies().set('session', createToken(user));
  redirect('/dashboard');
}
\\\`\\\`\\\`

**Page (Server Component, no JS needed)**:
\\\`\\\`\\\`jsx
// app/login/page.tsx
import { login } from './actions';

export default function Login({ searchParams }: { searchParams: { error?: string } }) {
  return (
    <form action={login}>
      {searchParams.error === 'invalid' && (
        <p role="alert">Invalid email or password</p>
      )}
      <label>Email<input name="email" type="email" required /></label>
      <label>Password<input name="password" type="password" required /></label>
      <button type="submit">Sign in</button>
    </form>
  );
}
\\\`\\\`\\\`

**With JS**: Server Action fires via fetch, no reload, button disable, better UX.
**Without JS**: Native form POST → server handles → redirect → page reload. Login **still works**.

### Enhancement layer (optional)

\\\`\\\`\\\`jsx
'use client';
import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';

export function LoginForm() {
  const [state, action] = useActionState(login, { error: null });
  return (
    <form action={action}>
      {state.error && <p>{state.error}</p>}
      <input name="email" />
      <input name="password" type="password" />
      <SubmitBtn />
    </form>
  );
}

function SubmitBtn() {
  const { pending } = useFormStatus();
  return <button disabled={pending}>{pending ? 'Signing in...' : 'Sign in'}</button>;
}
\\\`\\\`\\\`

JS off ho to bhi: form submit hota, page reload, redirect works.

### Key patterns

**Forms** — \`<form action>\` not onClick fetch
\\\`\\\`\\\`jsx
// ❌ Anti-pattern
<button onClick={() => fetch('/api/x', { method: 'POST', body: ... })}>Save</button>

// ✓ Progressive
<form action={saveAction}>
  <button>Save</button>
</form>
\\\`\\\`\\\`

**Links** — \`<Link>\` (renders \`<a href>\`)
\\\`\\\`\\\`jsx
// ❌ Anti-pattern
<button onClick={() => router.push('/x')}>Go</button>

// ✓ Progressive
<Link href="/x">Go</Link>
\\\`\\\`\\\`

**State via URL** — pagination/filters/sort work without JS
\\\`\\\`\\\`jsx
// URL: /posts?page=2&sort=newest
export default async function Posts({ searchParams }) {
  const page = Number(searchParams.page ?? 1);
  // ... render with those params
  return (
    <>
      <PostsList />
      <nav>
        <Link href={\`?page=\${page - 1}\`}>Prev</Link>
        <Link href={\`?page=\${page + 1}\`}>Next</Link>
      </nav>
    </>
  );
}
\\\`\\\`\\\`

### Kab NAHI chahiye

- Real-time chat (needs WebSocket, obviously JS)
- Rich editor (ProseMirror, Monaco)
- Canvas games, drawing apps
- Infinite scroll (though pagination should be a fallback)

### Testing

**Test without JS**:
1. Chrome DevTools → Cmd/Ctrl+Shift+P → "Disable JavaScript"
2. Reload page
3. Try core flows: login, signup, search, navigate, add to cart
4. All should work (slower, more reloads, OK)

### Mistakes

- ❌ \`onClick\` handler for everything — JS fail = dead
- ❌ URL state me \`useState\` + no URL sync — share nahi, back button broken
- ❌ \`useRouter().push\` for links — \`<Link>\` use karo
- ❌ Loading states in client state — Server Components can show skeleton
- ❌ Blindly adding \`'use client'\` — RSC benefits gaye`,
    example: `// ========== 1. Progressive form — login ==========
// app/login/actions.ts
'use server';
import { redirect } from 'next/navigation';
import { cookies } from 'next/headers';
import { verifyPassword, signToken } from '@/lib/auth';

export async function loginAction(formData: FormData) {
  const email = String(formData.get('email') ?? '').trim();
  const password = String(formData.get('password') ?? '');
  const from = String(formData.get('from') ?? '/dashboard');

  if (!email || !password) {
    redirect(\`/login?error=missing&from=\${encodeURIComponent(from)}\`);
  }

  const user = await verifyPassword(email, password);
  if (!user) {
    redirect(\`/login?error=invalid&from=\${encodeURIComponent(from)}\`);
  }

  cookies().set('session', signToken(user), {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 60 * 60 * 24 * 7,
    path: '/',
  });

  redirect(from);
}

// app/login/page.tsx (Server Component — works without JS)
import { loginAction } from './actions';
import { LoginForm } from './LoginForm';

export default function Login({ searchParams }: { searchParams: { error?: string; from?: string } }) {
  const errorMessages: Record<string, string> = {
    missing: 'Please enter both email and password',
    invalid: 'Invalid email or password',
  };

  // Static HTML form works without JS
  // Client enhancement happens only if JS loads
  return (
    <main>
      <h1>Sign in</h1>
      <LoginForm initialError={searchParams.error ? errorMessages[searchParams.error] : null} from={searchParams.from} />
    </main>
  );
}

// app/login/LoginForm.tsx — Client enhancement
'use client';
import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { loginAction } from './actions';

export function LoginForm({ initialError, from }: { initialError: string | null; from?: string }) {
  return (
    <form action={loginAction} className="space-y-4">
      {initialError && <p role="alert" className="text-red-500">{initialError}</p>}
      <input type="hidden" name="from" value={from ?? '/dashboard'} />

      <div>
        <label htmlFor="email">Email</label>
        <input id="email" name="email" type="email" required autoComplete="email" />
      </div>

      <div>
        <label htmlFor="password">Password</label>
        <input id="password" name="password" type="password" required autoComplete="current-password" />
      </div>

      <SubmitButton />
    </form>
  );
}

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending}>
      {pending ? 'Signing in...' : 'Sign in'}
    </button>
  );
}

// ========== 2. Search — URL-based ==========
// app/search/page.tsx (Server Component)
import { SearchForm } from './SearchForm';
import { searchPosts } from '@/lib/search';

export default async function Search({ searchParams }: { searchParams: { q?: string; page?: string } }) {
  const q = searchParams.q ?? '';
  const page = Number(searchParams.page ?? '1');

  const results = q ? await searchPosts(q, page) : [];

  return (
    <main>
      <h1>Search</h1>

      {/* Form posts as GET → URL query string */}
      <form method="GET">
        <input name="q" defaultValue={q} placeholder="Search..." />
        <button type="submit">Search</button>
      </form>

      {results.length > 0 && (
        <>
          <ul>{results.map(r => <li key={r.id}>{r.title}</li>)}</ul>
          <nav>
            {page > 1 && <a href={\`?q=\${q}&page=\${page - 1}\`}>Prev</a>}
            <a href={\`?q=\${q}&page=\${page + 1}\`}>Next</a>
          </nav>
        </>
      )}
    </main>
  );
}

// Client enhancement — instant search with debounce
// Still submits as form if JS off
'use client';
import { useRouter, useSearchParams, usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';

export function SearchForm({ initialQuery }: { initialQuery: string }) {
  const router = useRouter();
  const pathname = usePathname();
  const [query, setQuery] = useState(initialQuery);

  useEffect(() => {
    const timer = setTimeout(() => {
      const url = new URL(pathname, window.location.origin);
      if (query) url.searchParams.set('q', query);
      router.push(url.pathname + url.search);
    }, 300);
    return () => clearTimeout(timer);
  }, [query, pathname, router]);

  return (
    <form method="GET">
      <input
        name="q"
        value={query}
        onChange={e => setQuery(e.target.value)}
        placeholder="Search..."
      />
      <noscript>
        <button type="submit">Search</button>
      </noscript>
    </form>
  );
}

// ========== 3. Pagination — URL-based ==========
// Works with and without JS
export default async function Posts({ searchParams }: { searchParams: { page?: string; sort?: string } }) {
  const page = Number(searchParams.page ?? '1');
  const sort = searchParams.sort ?? 'newest';
  const posts = await getPosts({ page, sort });

  return (
    <>
      {/* Filter — plain links */}
      <nav>
        <a href="?sort=newest" aria-current={sort === 'newest'}>Newest</a>
        <a href="?sort=popular" aria-current={sort === 'popular'}>Popular</a>
      </nav>

      <ul>{posts.map(p => <li key={p.id}>{p.title}</li>)}</ul>

      <nav>
        {page > 1 && <Link href={{ query: { ...searchParams, page: page - 1 } }}>Prev</Link>}
        <Link href={{ query: { ...searchParams, page: page + 1 } }}>Next</Link>
      </nav>
    </>
  );
}

// ========== 4. Navigation — <Link> everywhere ==========
import Link from 'next/link';

// ✓ Progressive — works without JS as plain <a>
<Link href="/dashboard">Dashboard</Link>

// ❌ Not progressive — JS required to navigate
'use client';
import { useRouter } from 'next/navigation';
const router = useRouter();
<button onClick={() => router.push('/dashboard')}>Dashboard</button>

// ========== 5. Add to cart — progressive ==========
// app/cart/actions.ts
'use server';
import { cookies } from 'next/headers';
import { revalidatePath } from 'next/cache';

export async function addToCart(formData: FormData) {
  const productId = String(formData.get('productId'));
  const cart = JSON.parse(cookies().get('cart')?.value ?? '[]');
  cart.push({ productId, quantity: 1 });
  cookies().set('cart', JSON.stringify(cart), { path: '/', maxAge: 60 * 60 * 24 * 7 });
  revalidatePath('/cart');
}

// Product page
export default function Product({ product }: { product: any }) {
  return (
    <article>
      <h1>{product.name}</h1>
      <p>₹{product.price}</p>
      <form action={addToCart}>
        <input type="hidden" name="productId" value={product.id} />
        <button type="submit">Add to cart</button>
      </form>
    </article>
  );
}

// ========== Testing checklist — JS off ==========
// 1. Chrome DevTools → Cmd/Ctrl+Shift+P → "Disable JavaScript" → reload
// 2. Try:
//    ✓ Can you log in?
//    ✓ Can you sign up?
//    ✓ Can you search?
//    ✓ Can you navigate to all main pages?
//    ✓ Can you add to cart?
//    ✓ Can you see product details?
//    ✓ Can you submit forms?
// 3. Re-enable JS and verify enhancements:
//    ✓ No full page reloads for in-app navigation
//    ✓ Instant search (debounced)
//    ✓ Loading states on form submit
//    ✓ Toast notifications
`,
  },
  {
    question: "What's the difference between error.tsx, global-error.tsx, and not-found.tsx in the App Router?",
    difficulty: 'Medium',
    answer: `All three are **file conventions** that handle error/missing states, but at different scopes:

**\`not-found.tsx\`** — handles the "resource not found" case (404). Triggered when:
- You call \`notFound()\` from Server Component / Server Action.
- A URL doesn't match any route.

\`\`\`tsx
// app/not-found.tsx (global 404)
export default function NotFound() {
  return (
    <main>
      <h2>Page not found</h2>
      <p>The page you're looking for doesn't exist.</p>
      <Link href="/">Return home</Link>
    </main>
  );
}

// app/blog/[slug]/not-found.tsx (scoped — only for blog routes)
export default function BlogNotFound() {
  return <p>Blog post not found</p>;
}

// app/blog/[slug]/page.tsx
import { notFound } from 'next/navigation';

export default async function Post({ params }: { params: { slug: string } }) {
  const post = await getPost(params.slug);
  if (!post) notFound();   // → renders nearest not-found.tsx
  return <article>{post.title}</article>;
}
\`\`\`

**\`error.tsx\`** — handles **unexpected errors thrown** during render / Server Action. Must be a **Client Component**.

\`\`\`tsx
// app/dashboard/error.tsx
'use client';
import { useEffect } from 'react';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log to Sentry or similar
    console.error(error);
  }, [error]);

  return (
    <div>
      <h2>Something went wrong!</h2>
      <p>{error.message}</p>
      <button onClick={reset}>Try again</button>
    </div>
  );
}
\`\`\`
- Catches errors in the route segment and nested routes.
- Doesn't catch errors in the same layout as the error.tsx (use \`global-error\` for that).
- \`reset()\` re-renders the segment.

**\`global-error.tsx\`** — catch errors in the **root layout** itself. Must render \`<html>\` and \`<body>\` because the root layout failed.

\`\`\`tsx
// app/global-error.tsx
'use client';

export default function GlobalError({ error, reset }: { error: Error; reset: () => void }) {
  return (
    <html>
      <body>
        <h2>Something went very wrong</h2>
        <button onClick={reset}>Try again</button>
      </body>
    </html>
  );
}
\`\`\`

**Hierarchy**:
\`\`\`
app/
  layout.tsx
  error.tsx            ← catches errors in sibling page.tsx
  global-error.tsx     ← catches errors in app/layout.tsx itself
  not-found.tsx        ← global 404
  blog/
    layout.tsx
    error.tsx          ← catches errors inside blog/*
    not-found.tsx      ← scoped 404 for blog routes
    [slug]/
      page.tsx
      error.tsx        ← catches errors in this page specifically
\`\`\`

**Error bubbles up** — nearest error.tsx wins. Root \`global-error.tsx\` is the last resort.

**For a custom 404 metadata** (robots, title):
\`\`\`tsx
// app/not-found.tsx
export const metadata = {
  title: 'Page not found',
  robots: { index: false },
};
\`\`\`

**Pitfalls**:
- \`error.tsx\` must be Client Component (uses state/effects).
- Don't throw in error.tsx — infinite loop.
- \`global-error.tsx\` doesn't fire in dev (dev shows error overlay).
- \`notFound()\` can be called from Server Actions too — redirects to nearest 404 page.`,
    hinglish: `### 3 file conventions — alag scope

| File | Trigger | Where |
|---|---|---|
| \`not-found.tsx\` | 404 — route match nahi, ya \`notFound()\` call | Any folder |
| \`error.tsx\` | Unexpected error thrown | Any folder, catches siblings + nested |
| \`global-error.tsx\` | Root layout itself fail | Only at \`app/\` root |

### \`not-found.tsx\` — 404 handling

\\\`\\\`\\\`jsx
// app/not-found.tsx (global default 404)
import Link from 'next/link';

export default function NotFound() {
  return (
    <main>
      <h2>404 — Page not found</h2>
      <Link href="/">Return home</Link>
    </main>
  );
}

// app/blog/[slug]/not-found.tsx (scoped — only blog)
export default function BlogNotFound() {
  return <p>Blog post not found</p>;
}
\\\`\\\`\\\`

Trigger:
\\\`\\\`\\\`jsx
// app/blog/[slug]/page.tsx
import { notFound } from 'next/navigation';

export default async function Post({ params }) {
  const post = await getPost(params.slug);
  if (!post) notFound();   // → nearest not-found.tsx renders
  return <article>{post.title}</article>;
}
\\\`\\\`\\\`

Metadata:
\\\`\\\`\\\`ts
export const metadata = {
  title: 'Not found',
  robots: { index: false },   // 404 ko Google me index na kare
};
\\\`\\\`\\\`

### \`error.tsx\` — unexpected errors

**Must be Client Component** (uses hooks).

\\\`\\\`\\\`jsx
// app/dashboard/error.tsx
'use client';
import { useEffect } from 'react';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Sentry etc. log
    console.error(error);
  }, [error]);

  return (
    <div>
      <h2>Something went wrong!</h2>
      <p>{error.message}</p>
      <button onClick={reset}>Try again</button>
    </div>
  );
}
\\\`\\\`\\\`

- Current segment + nested routes catch karta
- **Same layout** me error.tsx NAHI apply hoti (upar wali layout catch karegi ya global-error)
- \`reset()\` segment re-render

### \`global-error.tsx\` — root layout fail

Agar \`app/layout.tsx\` khud crash kare, normal \`error.tsx\` kaam nahi — root layout toh tha hi nahi. **\`global-error.tsx\`** step in karta hai.

\\\`\\\`\\\`jsx
// app/global-error.tsx
'use client';

export default function GlobalError({ error, reset }) {
  return (
    <html>          {/* ← khud render karo */}
      <body>
        <h2>Something went very wrong</h2>
        <button onClick={reset}>Try again</button>
      </body>
    </html>
  );
}
\\\`\\\`\\\`

### Hierarchy

\\\`\\\`\\\`
app/
  layout.tsx
  error.tsx            ← sibling pages ke errors
  global-error.tsx     ← app/layout.tsx crash
  not-found.tsx        ← global 404
  blog/
    layout.tsx
    error.tsx          ← blog section errors
    not-found.tsx      ← blog-specific 404
    [slug]/
      page.tsx
      error.tsx        ← this page specifically
\\\`\\\`\\\`

Error bubble up karti — nearest error.tsx wins. Global-error last resort.

### Also loading.tsx

Related: \`loading.tsx\` Suspense fallback for pending data.

\\\`\\\`\\\`jsx
// app/dashboard/loading.tsx
export default function Loading() {
  return <div role="status">Loading dashboard...</div>;
}
\\\`\\\`\\\`

### Mistakes

- ❌ \`error.tsx\` Server Component banana — error (must be Client)
- ❌ \`error.tsx\` me throw — infinite loop
- ❌ \`global-error.tsx\` me \`<html>\` miss — broken render
- ❌ \`notFound()\` Client Component me direct — Server Component / Action me only
- ❌ Expect karna ki \`error.tsx\` same-layout errors catch karegi — nahi, parent catches`,
    example: `// ========== 1. Global not-found.tsx ==========
// app/not-found.tsx
import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Page not found',
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <main className="text-center py-20">
      <h1 className="text-6xl font-bold">404</h1>
      <p className="text-xl mt-4">Page not found</p>
      <p className="mt-2 text-gray-600">The page you're looking for doesn't exist.</p>
      <Link href="/" className="mt-6 inline-block underline">
        Return home
      </Link>
    </main>
  );
}

// ========== 2. Scoped not-found ==========
// app/blog/[slug]/not-found.tsx
import Link from 'next/link';

export default function BlogNotFound() {
  return (
    <main className="py-10">
      <h2>Blog post not found</h2>
      <p>This post may have been moved or deleted.</p>
      <Link href="/blog">Browse all posts</Link>
    </main>
  );
}

// app/blog/[slug]/page.tsx
import { notFound } from 'next/navigation';
import { getPostBySlug } from '@/lib/cms';

export default async function Post({ params }: { params: { slug: string } }) {
  const post = await getPostBySlug(params.slug);
  if (!post) notFound();   // → renders /blog/[slug]/not-found.tsx

  return (
    <article>
      <h1>{post.title}</h1>
      <div>{post.body}</div>
    </article>
  );
}

// ========== 3. error.tsx ==========
// app/dashboard/error.tsx
'use client';
import { useEffect } from 'react';
import * as Sentry from '@sentry/nextjs';

export default function DashboardError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    Sentry.captureException(error);
  }, [error]);

  return (
    <div className="p-6 border border-red-200 bg-red-50 rounded">
      <h2 className="text-xl font-bold">Something went wrong in dashboard</h2>
      <p className="mt-2 text-sm text-gray-700">{error.message}</p>
      {error.digest && <p className="mt-1 text-xs text-gray-500">Error ID: {error.digest}</p>}
      <button
        onClick={reset}
        className="mt-4 bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
      >
        Try again
      </button>
    </div>
  );
}

// ========== 4. global-error.tsx — root fallback ==========
// app/global-error.tsx
'use client';
import { useEffect } from 'react';
import * as Sentry from '@sentry/nextjs';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    Sentry.captureException(error, { tags: { fatal: true } });
  }, [error]);

  return (
    <html lang="en">
      <body className="font-sans">
        <main className="min-h-screen flex items-center justify-center p-6">
          <div className="max-w-md">
            <h1 className="text-3xl font-bold">Application error</h1>
            <p className="mt-4 text-gray-700">
              Something went very wrong. Please try again, or contact support if the problem persists.
            </p>
            {error.digest && (
              <p className="mt-2 text-xs text-gray-500">Reference: {error.digest}</p>
            )}
            <button
              onClick={reset}
              className="mt-6 bg-blue-500 text-white px-4 py-2 rounded"
            >
              Try again
            </button>
          </div>
        </main>
      </body>
    </html>
  );
}

// ========== 5. Section-level error boundary ==========
// app/products/[id]/error.tsx
'use client';
import { useEffect } from 'react';

export default function ProductError({ error, reset }: { error: Error; reset: () => void }) {
  useEffect(() => {
    console.error('Product page error:', error);
  }, [error]);

  const isNetworkError = error.message.includes('fetch');

  return (
    <main className="p-6">
      <h2>Couldn't load this product</h2>
      {isNetworkError ? (
        <p>Network issue. Please check your connection.</p>
      ) : (
        <p>An unexpected error occurred: {error.message}</p>
      )}
      <button onClick={reset}>Try again</button>
      <Link href="/products">Back to products</Link>
    </main>
  );
}

// ========== 6. Using notFound() in Server Actions ==========
'use server';
import { notFound } from 'next/navigation';
import { prisma } from '@/lib/db';

export async function getPost(id: string) {
  const post = await prisma.post.findUnique({ where: { id } });
  if (!post) notFound();   // triggers nearest not-found.tsx
  return post;
}

// ========== 7. loading.tsx pairs with error.tsx ==========
// app/dashboard/loading.tsx
export default function Loading() {
  return (
    <div role="status" aria-live="polite" className="p-6">
      <span className="sr-only">Loading...</span>
      <div className="animate-pulse space-y-4">
        <div className="h-8 bg-gray-200 rounded" />
        <div className="h-32 bg-gray-200 rounded" />
      </div>
    </div>
  );
}

// ========== 8. Hierarchy demo ==========
// app/
//   layout.tsx              ← root layout
//   error.tsx               ← catches errors in app/page.tsx AND nested
//   global-error.tsx        ← catches errors in app/layout.tsx itself
//   not-found.tsx           ← global 404
//   loading.tsx             ← global pending UI
//
//   dashboard/
//     layout.tsx            ← dashboard chrome
//     page.tsx              ← /dashboard
//     error.tsx             ← catches errors in dashboard/page + nested (NOT in dashboard/layout)
//     loading.tsx           ← specific to dashboard transitions
//
//     settings/
//       page.tsx            ← /dashboard/settings
//       error.tsx           ← catches errors here specifically
//
//   blog/
//     [slug]/
//       page.tsx            ← /blog/:slug
//       not-found.tsx       ← scoped 404 for blog posts
//       error.tsx           ← catches runtime errors
`,
  },
  {
    question: "How would you handle API versioning in a Next.js application?",
    difficulty: 'Medium',
    answer: `When your API is consumed by clients you don't control (mobile apps, external integrations), you can't make breaking changes freely. **Versioning** gives you a path to evolve without breaking old clients.

**Strategy 1 — URL path versioning** (most common, most explicit):
\`\`\`
app/
  api/
    v1/
      users/route.ts       → /api/v1/users
      posts/route.ts
    v2/
      users/route.ts       → /api/v2/users  (new shape)
      posts/route.ts
\`\`\`

Share logic, change the response shape:
\`\`\`ts
// app/api/v2/users/route.ts
import { getUsers } from '@/lib/users';

export async function GET() {
  const users = await getUsers();
  return Response.json({
    data: users.map(u => ({
      id: u.id,
      name: u.name,
      // v2 adds metadata
      profile: { bio: u.bio, avatar: u.avatarUrl },
    })),
    meta: { version: 'v2' },
  });
}
\`\`\`

**Strategy 2 — Header versioning** (\`Accept\` or custom):
\`\`\`ts
// app/api/users/route.ts
export async function GET(req: Request) {
  const version = req.headers.get('x-api-version') ?? 'v1';
  const users = await getUsers();

  if (version === 'v2') {
    return Response.json({ data: users.map(toV2) });
  }
  return Response.json(users.map(toV1));  // default v1
}
\`\`\`

**Strategy 3 — Query param** (\`?v=2\`):
\`\`\`ts
export async function GET(req: Request) {
  const v = new URL(req.url).searchParams.get('v') ?? '1';
  // branch by version
}
\`\`\`

**Shared logic pattern**:
\`\`\`
app/
  api/
    _lib/               ← underscore prefix → not a route
      user-service.ts
      transformers/
        user-v1.ts
        user-v2.ts
    v1/users/route.ts   → import { toV1 } from '../_lib/transformers/user-v1'
    v2/users/route.ts
\`\`\`

**Deprecation workflow**:
1. Introduce v2 alongside v1.
2. Document both; mark v1 as "deprecated".
3. Add \`Deprecation: true\` and \`Sunset: <date>\` response headers on v1.
4. Monitor v1 usage.
5. Announce sunset date (6-12 months ahead).
6. Remove v1 after grace period.

**Server Actions** don't need external versioning — they're internal to your app. If you need to change a Server Action's signature, update caller code at the same time.

**Best practices**:
- Choose one versioning strategy, stick with it.
- Only version when breaking change needed — additive changes (new optional field) don't need a new version.
- Keep a **changelog** of API changes.
- Version public APIs; internal/private endpoints can change freely.
- Use **OpenAPI/Swagger** to document each version.
- Test both versions in CI.

**Pitfalls**:
- Starting without versioning → forced breaking change later.
- Too many versions → maintenance nightmare.
- "Just add a new field" → eventually painful; group breaking changes into a new version.
- Not sunsetting old versions → forever maintenance.`,
    hinglish: `### Kyun chahiye?

Mobile apps, external integrations tumhari API consume karte hain — tum breaking change nahi kar sakte freely. Versioning se **naya version add karte ho purana maintain**, phased migration karte ho.

### Strategy 1 — URL path (sabse common)

\\\`\\\`\\\`
app/
  api/
    v1/
      users/route.ts       → /api/v1/users
      posts/route.ts
    v2/
      users/route.ts       → /api/v2/users (naya shape)
      posts/route.ts
\\\`\\\`\\\`

**Pros**: explicit, easy to document, cache-friendly
**Cons**: URL changes, client ko update karna padta

**Shared logic**:
\\\`\\\`\\\`ts
// lib/user-service.ts — version-agnostic
export async function getUsers() {
  return prisma.user.findMany();
}

// app/api/v1/users/route.ts
import { getUsers } from '@/lib/user-service';
import { toV1 } from '@/lib/transformers/user-v1';

export async function GET() {
  const users = await getUsers();
  return Response.json(users.map(toV1));
}

// app/api/v2/users/route.ts
import { getUsers } from '@/lib/user-service';
import { toV2 } from '@/lib/transformers/user-v2';

export async function GET() {
  const users = await getUsers();
  return Response.json({
    data: users.map(toV2),
    meta: { version: 'v2', count: users.length },
  });
}
\\\`\\\`\\\`

### Strategy 2 — Header versioning

\\\`\\\`\\\`ts
export async function GET(req: Request) {
  const version = req.headers.get('x-api-version') ?? 'v1';
  const users = await getUsers();

  switch (version) {
    case 'v2':
      return Response.json({ data: users.map(toV2) });
    case 'v1':
    default:
      return Response.json(users.map(toV1));
  }
}
\\\`\\\`\\\`

**Pros**: same URL, cleaner for SDK
**Cons**: harder to cache (same URL → different response), harder to test in browser

### Strategy 3 — Query param

\\\`\\\`\\\`ts
export async function GET(req: Request) {
  const v = new URL(req.url).searchParams.get('v') ?? '1';
  // branch
}
\\\`\\\`\\\`

**Pros**: easy to test
**Cons**: looks "hacky"

### Deprecation workflow

1. **Introduce v2** alongside v1
2. **Document both**, mark v1 as "deprecated"
3. **Add headers** on v1:
\\\`\\\`\\\`
Deprecation: true
Sunset: Sat, 31 Dec 2026 23:59:59 GMT
Link: </api/v2/users>; rel="successor-version"
\\\`\\\`\\\`
4. **Monitor** v1 usage
5. **Announce** sunset date (6-12 months pehle)
6. **Remove** v1 after grace period

### Private APIs (Server Actions)

Server Actions tumhare apne frontend se use hoti — version karne ki zaroorat nahi. Signature change karo + callers update karo same commit me.

### Best practices

- **Ek strategy pick karo**, consistent raho
- **Versioning sirf breaking change pe** — additive (new optional field) same version me OK
- **Changelog maintain karo**
- **Public APIs version karo**, private freely change
- **OpenAPI/Swagger** se document each version
- **Both versions CI me test karo**

### Mistakes

- ❌ Versioning late start — forced breaking change
- ❌ 5+ versions parallel — maintenance hell
- ❌ "Field add karo, chalega" — eventually breaking
- ❌ Old versions sunset nahi — forever maintain
- ❌ Documentation out of sync — clients confused`,
    example: `// ========== 1. Directory structure ==========
// app/api/
//   _lib/                        ← underscore = not a route
//     user-service.ts            ← shared logic
//     transformers/
//       user-v1.ts
//       user-v2.ts
//   v1/
//     users/route.ts             → /api/v1/users
//     users/[id]/route.ts        → /api/v1/users/:id
//     posts/route.ts
//   v2/
//     users/route.ts             → /api/v2/users (new shape)
//     users/[id]/route.ts
//     posts/route.ts

// ========== 2. Shared service (version-agnostic) ==========
// app/api/_lib/user-service.ts
import { prisma } from '@/lib/db';

export async function getUsers() {
  return prisma.user.findMany({
    include: { profile: true },
  });
}

export async function getUser(id: string) {
  return prisma.user.findUnique({
    where: { id },
    include: { profile: true, posts: true },
  });
}

// ========== 3. Transformers ==========
// app/api/_lib/transformers/user-v1.ts
export function toV1(user: any) {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    avatar: user.profile?.avatarUrl ?? null,   // flat
  };
}

// app/api/_lib/transformers/user-v2.ts
export function toV2(user: any) {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    // v2 — structured profile object
    profile: {
      avatar: user.profile?.avatarUrl ?? null,
      bio: user.profile?.bio ?? null,
      location: user.profile?.location ?? null,
    },
    createdAt: user.createdAt.toISOString(),
    links: {   // HATEOAS
      self: \`/api/v2/users/\${user.id}\`,
      posts: \`/api/v2/users/\${user.id}/posts\`,
    },
  };
}

// ========== 4. v1 route handlers ==========
// app/api/v1/users/route.ts
import { NextResponse } from 'next/server';
import { getUsers } from '../../_lib/user-service';
import { toV1 } from '../../_lib/transformers/user-v1';

export async function GET() {
  const users = await getUsers();

  return NextResponse.json(users.map(toV1), {
    headers: {
      // Deprecation headers (IETF draft standard)
      'Deprecation': 'true',
      'Sunset': 'Sat, 31 Dec 2026 23:59:59 GMT',
      'Link': '</api/v2/users>; rel="successor-version"',
    },
  });
}

// app/api/v1/users/[id]/route.ts
import { getUser } from '../../../_lib/user-service';
import { toV1 } from '../../../_lib/transformers/user-v1';

export async function GET(_req: Request, { params }: { params: { id: string } }) {
  const user = await getUser(params.id);
  if (!user) return NextResponse.json({ error: 'Not found' }, { status: 404 });

  return NextResponse.json(toV1(user), {
    headers: {
      'Deprecation': 'true',
      'Sunset': 'Sat, 31 Dec 2026 23:59:59 GMT',
    },
  });
}

// ========== 5. v2 route handlers ==========
// app/api/v2/users/route.ts
import { NextResponse } from 'next/server';
import { getUsers } from '../../_lib/user-service';
import { toV2 } from '../../_lib/transformers/user-v2';

export async function GET(req: Request) {
  const sp = new URL(req.url).searchParams;
  const page = Number(sp.get('page') ?? '1');
  const limit = Math.min(100, Number(sp.get('limit') ?? '20'));

  const users = await getUsers();

  return NextResponse.json({
    data: users.map(toV2),
    meta: {
      version: 'v2',
      page,
      limit,
      total: users.length,
    },
    links: {
      self: \`/api/v2/users?page=\${page}\`,
      next: \`/api/v2/users?page=\${page + 1}\`,
    },
  });
}

// ========== 6. Header-based versioning (alternative) ==========
// app/api/users/route.ts
import { NextResponse } from 'next/server';
import { getUsers } from '../_lib/user-service';
import { toV1 } from '../_lib/transformers/user-v1';
import { toV2 } from '../_lib/transformers/user-v2';

export async function GET(req: Request) {
  const version = req.headers.get('x-api-version') ?? 'v1';
  const users = await getUsers();

  const headers: HeadersInit = { 'X-API-Version': version };

  switch (version) {
    case 'v2':
      return NextResponse.json({ data: users.map(toV2) }, { headers });
    case 'v1':
      return NextResponse.json(users.map(toV1), {
        headers: { ...headers, 'Deprecation': 'true', 'Sunset': 'Sat, 31 Dec 2026 23:59:59 GMT' },
      });
    default:
      return NextResponse.json({ error: 'Unsupported API version' }, {
        status: 400,
        headers: { 'X-Supported-Versions': 'v1, v2' },
      });
  }
}

// ========== 7. Version metadata endpoint ==========
// app/api/versions/route.ts
export async function GET() {
  return Response.json({
    current: 'v2',
    supported: ['v1', 'v2'],
    deprecated: [
      {
        version: 'v1',
        deprecatedAt: '2026-06-01',
        sunsetAt: '2026-12-31',
        migrationGuide: 'https://docs.example.com/migration/v1-v2',
      },
    ],
  });
}

// ========== 8. Monitoring v1 usage ==========
// middleware.ts
import { NextRequest, NextResponse } from 'next/server';

export function middleware(req: NextRequest) {
  const path = req.nextUrl.pathname;
  if (path.startsWith('/api/v1/')) {
    // Log deprecated version usage
    console.warn('[Deprecated v1]', {
      path,
      userAgent: req.headers.get('user-agent'),
      origin: req.headers.get('origin'),
      ts: Date.now(),
    });
    // Could also send to analytics
  }
  return NextResponse.next();
}

export const config = { matcher: '/api/v1/:path*' };

// ========== 9. Client switching (SDK pattern) ==========
// lib/api-client.ts
export class ApiClient {
  constructor(private baseURL: string, private version: 'v1' | 'v2' = 'v2') {}

  async getUsers() {
    const res = await fetch(\`\${this.baseURL}/api/\${this.version}/users\`);
    return res.json();
  }
}

// Switch versions by changing one line:
// const api = new ApiClient('https://example.com', 'v2');

// ========== 10. OpenAPI documentation ==========
// docs/openapi-v1.yaml
// openapi: 3.0.0
// info:
//   title: My API
//   version: 1.0.0
//   deprecated: true
// paths:
//   /api/v1/users:
//     get:
//       deprecated: true
//       summary: Get all users (DEPRECATED)
//       responses:
//         200:
//           description: List of users (flat structure)
//
// docs/openapi-v2.yaml
// openapi: 3.0.0
// info:
//   title: My API
//   version: 2.0.0
// paths:
//   /api/v2/users:
//     get:
//       summary: Get all users
//       responses:
//         200:
//           description: Paginated list with structured profile

// ========== Common mistakes ==========

// ❌ Mixing strategies (URL + header)
// /api/v1/users with x-api-version: v2 → ambiguous

// ❌ Breaking changes on non-versioned endpoints
// /api/users shape changes — all clients break

// ❌ "Beta" endpoints never promoted
// /api/beta/foo → confusing and forgotten

// ❌ Versioning after the fact
// Start with /api/users; then /api/v2/users — now /api/users is ambiguous
`,
  },
  {
    question: "What are common Next.js performance pitfalls that silently slow apps down?",
    difficulty: 'Hard',
    answer: `Many performance problems don't throw errors — the app "works" but ships more JS, re-renders more, and feels slower. Here are the frequent silent killers.

**1. \`'use client'\` at the wrong level**
A single \`'use client'\` on a layout or wrapper turns the whole subtree into client code. Keep it at the leaf — the actual interactive component.

\`\`\`tsx
// ❌ Whole layout becomes client
// app/layout.tsx
'use client';
export default function Layout({ children }) {
  return <div><Nav /><ThemeToggle />{children}</div>;
}

// ✓ Only ThemeToggle is client
// app/layout.tsx (server)
import { ThemeToggle } from './ThemeToggle';
export default function Layout({ children }) {
  return <div><Nav /><ThemeToggle />{children}</div>;
}
// ThemeToggle.tsx
'use client';
\`\`\`

**2. Barrel imports pulling in whole libraries**
\`import { Button } from '@/components'\` where \`components/index.ts\` re-exports 50 things → bundler can't tree-shake effectively. Import directly: \`import { Button } from '@/components/Button'\`.

**3. Large client libraries that have server equivalents**
Date math? Use \`date-fns\` individual functions or move to the server. Markdown parsing? Do it server-side. Charting on a static dashboard? SSR the chart to SVG.

**4. Overusing Context providers**
Context re-renders every consumer on any change. Split contexts by concern; use state libraries (Zustand, Jotai) for frequently-changing state; use \`React.memo\` or selectors.

**5. Fetching in parallel chains**
\`\`\`tsx
// ❌ Sequential — waits for each
const user = await getUser();
const posts = await getPosts(user.id);
const tags = await getTags(user.id);

// ✓ Parallel
const [user, posts, tags] = await Promise.all([
  getUser(),
  getPosts(userId),
  getTags(userId),
]);
\`\`\`

**6. No Suspense boundaries**
Without \`<Suspense>\`, the slowest fetch blocks everything. Wrap slow parts, stream.

**7. \`fetch\` with wrong caching**
- Static data cached per-request without \`force-cache\` → wasted re-fetch.
- Dynamic data with \`force-cache\` → stale.
- Public API with user-specific data cached → data leak.

**8. Not using \`next/image\` or missing \`priority\`/\`sizes\`**
See earlier — hero without \`priority\` tanks LCP.

**9. Large \`middleware.ts\`**
Middleware runs on every matched request. Keep it small; don't import big libs.

**10. Hydration mismatches**
\`new Date()\`, \`Math.random()\`, locale-based formatting in both server and client → mismatch → React re-renders everything.

**11. Imports with side effects**
\`import 'some-polyfill'\` or a module that calls \`window.X\` at top level breaks SSR or ships unneeded code.

**12. Dev-only performance "fine"**
Dev mode is slow and includes extra code. Always profile in \`npm run build && npm run start\`.

**13. Unnecessary \`'use server'\` wrapping for data reads**
Server Actions are POSTs with CSRF protection; data fetches in Server Components are cheaper. Use Actions for mutations.

**14. \`revalidatePath('/')\` or \`revalidatePath('/', 'layout')\` liberally**
Nukes the whole cache. Use tags for granular invalidation.

**15. Missing \`output: 'standalone'\` in Docker**
Deploys a 1GB image instead of 200MB. Covered earlier.

**How to find them**:
- Bundle analyzer (\`ANALYZE=true npm run build\`).
- Lighthouse CI.
- Chrome Performance tab.
- React DevTools Profiler.
- Network tab: cache headers, fetch count.
- Vercel Speed Insights / RUM.`,
    hinglish: `### Silent killers — error nahi, lekin slow

**1. \`'use client'\` galat level pe**

Layout pe \`'use client'\` → **pura tree client ban jata**. Sirf interactive leaf me daalo.

\\\`\\\`\\\`jsx
// ❌ Galat
// app/layout.tsx
'use client';
export default function Layout({ children }) {
  return <div><Nav /><ThemeToggle />{children}</div>;
}

// ✓ Sahi
// app/layout.tsx (server component)
import { ThemeToggle } from './ThemeToggle';
export default function Layout({ children }) {
  return <div><Nav /><ThemeToggle />{children}</div>;
}

// ThemeToggle.tsx — client only here
'use client';
export function ThemeToggle() { /* ... */ }
\\\`\\\`\\\`

**2. Barrel imports — poor tree-shake**

\\\`\\\`\\\`ts
// ❌ components/index.ts me 50 exports — bundler full lib pull
import { Button } from '@/components';

// ✓ Direct
import { Button } from '@/components/Button';
\\\`\\\`\\\`

**3. Client pe heavy libs jo server me ho sakti**

- Date math → \`date-fns\` individual OR server
- Markdown parse → server
- Static chart → SSR to SVG

**4. Context provider overuse**

Context me koi bhi change → every consumer re-render. Split by concern, Zustand/Jotai for frequent updates.

**5. Sequential fetching chain**

\\\`\\\`\\\`ts
// ❌ Each awaits previous
const user = await getUser();
const posts = await getPosts(user.id);
const tags = await getTags(user.id);

// ✓ Parallel
const [user, posts, tags] = await Promise.all([
  getUser(),
  getPosts(userId),
  getTags(userId),
]);
\\\`\\\`\\\`

**6. No Suspense — slowest blocks all**

\\\`\\\`\\\`jsx
// ❌ Whole page wait for slow API
<SlowThing />
<FastThing />

// ✓ Stream
<Suspense fallback={<Skeleton />}>
  <SlowThing />
</Suspense>
<FastThing />
\\\`\\\`\\\`

**7. \`fetch\` cache galat**

\\\`\\\`\\\`ts
// Static data — force cache
fetch(url, { cache: 'force-cache' });

// User-specific — no cache
fetch(url, { cache: 'no-store' });

// Time-based — ISR
fetch(url, { next: { revalidate: 60 } });
\\\`\\\`\\\`

**8. \`next/image\` without \`priority\` / \`sizes\`** → LCP degraded

**9. Middleware too big**

Har matched request pe run — minimal rakho. \`jose\` jaisi heavy libs avoid.

**10. Hydration mismatch**

\\\`\\\`\\\`jsx
// ❌ Server one time, client another
<p>{new Date().toLocaleString()}</p>

// ✓ Set after mount
const [now, setNow] = useState<string>('');
useEffect(() => setNow(new Date().toLocaleString()), []);
\\\`\\\`\\\`

**11. Import side effects**

\`import 'some-polyfill'\` ya top-level \`window.X\` → SSR break, extra ship.

**12. Dev me perf check**

Dev mode slow aur extra code includes. **Always test \`npm run build && npm run start\`**.

**13. \`'use server'\` reads me**

Server Actions = POST + CSRF. Reads ke liye Server Components + \`fetch\` tezz.

**14. \`revalidatePath('/')\` liberally**

**Nuke** everything. Tags use karo granular ke liye.

**15. Docker me \`output: 'standalone'\` miss**

1GB vs 200MB image.

### Tools

- **Bundle analyzer** — \`ANALYZE=true npm run build\`
- **Lighthouse CI**
- **Chrome Performance tab**
- **React DevTools Profiler**
- **Network tab** — cache headers, fetch count
- **Vercel Speed Insights** — RUM

### Mistakes

- ❌ Dev me "fast lagta" — prod mode me test karo
- ❌ Icon lib me \`import * as\` — pura ship
- ❌ Large JSON data client me — stream or paginate
- ❌ Google Fonts without \`next/font\` — CLS + extra requests
- ❌ \`useEffect\` har navigation pe heavy work — RSC me move karo`,
    example: `// ========== 1. Boundary hygiene — 'use client' only at leaf ==========
// ❌ WRONG — whole subtree becomes client
// app/dashboard/layout.tsx
'use client';
import { useState } from 'react';
import { Sidebar } from './Sidebar';
import { Header } from './Header';

export default function Layout({ children }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Header onMenu={() => setOpen(!open)} />
      <Sidebar open={open} />
      {children}
    </>
  );
}

// ✓ RIGHT — layout is server; only menu control is client
// app/dashboard/layout.tsx (server)
import { Header } from './Header';
import { Sidebar } from './Sidebar';
import { MobileMenuProvider } from './MobileMenuProvider';

export default function Layout({ children }) {
  return (
    <MobileMenuProvider>
      <Header />
      <Sidebar />
      {children}
    </MobileMenuProvider>
  );
}

// MobileMenuProvider.tsx
'use client';
import { createContext, useContext, useState } from 'react';
// ... (small client wrapper)

// ========== 2. Avoid barrel imports ==========
// ❌ WRONG
// components/index.ts
export * from './Button';
export * from './Modal';
export * from './Table';
export * from './Charts';   // heavy!

// Usage
import { Button } from '@/components';   // pulls EVERYTHING

// ✓ RIGHT — tree-shake friendly
import { Button } from '@/components/Button';
import { Modal } from '@/components/Modal';

// Or configure next.config.js
module.exports = {
  experimental: {
    optimizePackageImports: [
      '@/components',
      'lucide-react',
      'date-fns',
      '@headlessui/react',
    ],
  },
};

// ========== 3. Parallel data fetching ==========
// ❌ Sequential — total time = sum of individual times
export default async function Page() {
  const user = await getUser();
  const posts = await getPosts(user.id);
  const comments = await getComments(user.id);
  const notifications = await getNotifications(user.id);
  // → 4 round trips, serial
}

// ✓ Parallel — total time = slowest one
export default async function Page() {
  const user = await getUser();
  const [posts, comments, notifications] = await Promise.all([
    getPosts(user.id),
    getComments(user.id),
    getNotifications(user.id),
  ]);
}

// Or stream each independently with Suspense
export default function Page() {
  return (
    <>
      <Suspense fallback={<Skeleton />}><Posts /></Suspense>
      <Suspense fallback={<Skeleton />}><Comments /></Suspense>
      <Suspense fallback={<Skeleton />}><Notifications /></Suspense>
    </>
  );
}

// ========== 4. Streaming with Suspense ==========
import { Suspense } from 'react';

export default function Dashboard() {
  return (
    <>
      {/* Fast — renders immediately */}
      <QuickStats />

      {/* Slow — streams later, doesn't block */}
      <Suspense fallback={<ChartSkeleton />}>
        <SlowAnalyticsChart />
      </Suspense>

      <Suspense fallback={<FeedSkeleton />}>
        <ActivityFeed />
      </Suspense>
    </>
  );
}

// ========== 5. Dynamic imports for heavy libs ==========
import dynamic from 'next/dynamic';

// Heavy charting lib — load only when needed
const Chart = dynamic(() => import('@/components/Chart'), {
  loading: () => <div className="h-96 skeleton" />,
  ssr: false,
});

// Code editor — not needed on first paint
const Editor = dynamic(() => import('@monaco-editor/react'), {
  ssr: false,
});

// PDF viewer — only when user clicks "View PDF"
const [showPdf, setShowPdf] = useState(false);
const PdfViewer = dynamic(() => import('@/components/PdfViewer'));

// ========== 6. Avoid hydration mismatches ==========
// ❌ Different output server vs client
'use client';
export function Clock() {
  return <p>{new Date().toLocaleString()}</p>;  // locale/timezone can differ
}

// ✓ Set after mount
'use client';
import { useEffect, useState } from 'react';

export function Clock() {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const update = () => setTime(new Date().toLocaleString());
    update();
    const t = setInterval(update, 1000);
    return () => clearInterval(t);
  }, []);

  return <p suppressHydrationWarning>{time ?? '--:--'}</p>;
}

// ========== 7. Cache policy — explicit ==========
// Static — forever (ISR with long revalidate)
const config = await fetch('https://api/config', {
  next: { revalidate: 3600 },   // 1 hour
});

// User-specific — never cache
const session = await fetch('https://api/me', {
  cache: 'no-store',
  headers: { cookie: cookies().toString() },
});

// Tagged — invalidated by webhook
const posts = await fetch('https://cms/posts', {
  next: { tags: ['post'], revalidate: 300 },
});

// ========== 8. Minimal middleware ==========
// ❌ Heavy middleware
import { verifyJWT } from 'some-heavy-jwt-lib';   // 100 KB
import { pino } from 'pino';
import { Prisma } from '@prisma/client';           // can't run in edge

// ✓ Minimal
import { NextResponse, type NextRequest } from 'next/server';

export function middleware(req: NextRequest) {
  const token = req.cookies.get('session')?.value;
  // Simple presence check only — full verification deeper in stack
  if (!token && req.nextUrl.pathname.startsWith('/dashboard')) {
    return NextResponse.redirect(new URL('/login', req.url));
  }
  return NextResponse.next();
}

// ========== 9. Profile in production mode ==========
// Dev mode is SLOW and misleading
// $ npm run dev        ← 10x slower, extra checks
// $ npm run build && npm run start   ← real perf
//
// Also:
// $ ANALYZE=true npm run build         ← bundle size
// $ lighthouse http://localhost:3000   ← Core Web Vitals

// ========== 10. Measure with Vercel Speed Insights ==========
// See earlier CWV example
// Real-user metrics vs synthetic tests

// ========== Audit checklist ==========
// Run before shipping:
// 1. npm run build (fails? fix TS/lint errors)
// 2. ANALYZE=true npm run build — check bundle sizes per route
//    Rule: pages under 200 KB first-load JS
// 3. lighthouse — scores > 90 on all axes
// 4. Open DevTools Network → clear cache → reload
//    - How many requests?
//    - Any unnecessary 3rd-party scripts?
//    - Images optimized (WebP/AVIF)?
// 5. React DevTools Profiler
//    - Which components re-render unnecessarily?
// 6. Cmd/Ctrl+Shift+P → "Disable JavaScript" → reload
//    - Does the page still work?
//    - Is any content missing?
// 7. Throttle to Slow 4G → reload
//    - How bad is it?

// ========== Common fixes ==========
// - Move heavy work to server: data, markdown, charts, dates
// - Dynamic import rarely-used client code
// - Add Suspense around slow fetches
// - Fix 'use client' leakage
// - Replace heavy libs (moment → date-fns or Intl)
// - Use next/image, next/font, next/script
// - Cache aggressively; tag; invalidate narrowly
`,
  },
{
    question: "How do you design a Next.js app for multi-tenancy (one codebase, many customers)?",
    difficulty: 'Hard',
    answer: `Multi-tenancy = one application instance serves multiple customers (tenants), with data isolation. Common patterns:

**Subdomain-based** (most common for SaaS): \`acme.myapp.com\`, \`globex.myapp.com\`.

**Path-based**: \`myapp.com/acme\`, \`myapp.com/globex\`.

**Custom domain** (whitelabel): \`acme.com\`, \`store.globex.com\`.

**Identify the tenant** in middleware:
\`\`\`ts
// middleware.ts
import { NextRequest, NextResponse } from 'next/server';

export function middleware(req: NextRequest) {
  const host = req.headers.get('host') ?? '';
  let tenantSlug: string | null = null;

  if (host.endsWith('.myapp.com')) {
    tenantSlug = host.replace('.myapp.com', '');
  } else {
    // Custom domain — lookup
    tenantSlug = await lookupCustomDomain(host);
  }

  const res = NextResponse.next();
  if (tenantSlug) res.headers.set('x-tenant-slug', tenantSlug);
  return res;
}
\`\`\`

**Read tenant in Server Components**:
\`\`\`ts
// lib/tenant.ts
import 'server-only';
import { headers } from 'next/headers';
import { prisma } from '@/lib/db';
import { cache } from 'react';

export const getCurrentTenant = cache(async () => {
  const slug = headers().get('x-tenant-slug');
  if (!slug) return null;

  return prisma.tenant.findUnique({
    where: { slug },
    select: { id: true, slug: true, name: true, settings: true, plan: true },
  });
});
\`\`\`

**Use it everywhere**:
\`\`\`tsx
// app/dashboard/page.tsx
import { getCurrentTenant } from '@/lib/tenant';
import { notFound } from 'next/navigation';

export default async function Dashboard() {
  const tenant = await getCurrentTenant();
  if (!tenant) notFound();

  const posts = await prisma.post.findMany({
    where: { tenantId: tenant.id },   // ALWAYS scope
  });

  return <main style={{ ['--accent' as any]: tenant.settings.accentColor }}>
    <h1>{tenant.name}</h1>
    {/* ... */}
  </main>;
}
\`\`\`

**Data isolation strategies**:
1. **Shared DB with \`tenantId\` column** — scope every query. Simplest, most common.
2. **Schema-per-tenant** (Postgres) — stronger isolation, harder ops.
3. **Database-per-tenant** — strongest, expensive.

Row-level: ALL queries scoped. Use helper that enforces:
\`\`\`ts
// lib/tenant-db.ts
export async function getTenantPosts(tenantId: string) {
  return prisma.post.findMany({ where: { tenantId } });
}
\`\`\`
Never expose a raw \`prisma.post.findMany({})\`.

**Custom domains** — map in DB:
\`\`\`sql
CREATE TABLE tenants (
  id UUID PRIMARY KEY,
  slug TEXT UNIQUE,
  custom_domain TEXT UNIQUE,   -- store.acme.com
  ...
);
\`\`\`

**On Vercel**:
- Add the apex and wildcard subdomain (\`myapp.com\`, \`*.myapp.com\`).
- For custom domains, use Vercel's domains API to add them programmatically when a tenant adds their domain.
- Issue SSL certs via Vercel automatically.

**DNS**: tenant sets \`CNAME\` to \`cname.vercel-dns.com\` or an A record.

**Theming**: tenant customization via CSS variables, logo, colors stored in DB.

**Rate limiting per tenant**: \`identifier = tenant.id + user.id\`.

**Routing** (path-based):
\`\`\`
app/
  [tenant]/
    layout.tsx       ← reads params.tenant
    dashboard/
      page.tsx
\`\`\`

**Pitfalls**:
- Forgetting \`tenantId\` scope in ONE query → data leak.
- Caching tenant-specific data globally → wrong tenant's data.
- Middleware fetching DB → slow; cache lookups.
- Custom domain SSL provisioning takes time (~1 min).`,
    hinglish: `### Multi-tenancy — 3 patterns

| Pattern | URL | Example |
|---|---|---|
| **Subdomain** | \`{tenant}.app.com\` | \`acme.myapp.com\` |
| **Path** | \`app.com/{tenant}\` | \`myapp.com/acme\` |
| **Custom domain** | \`tenant-owned-domain.com\` | \`acme.com\`, \`shop.acme.com\` |

Subdomain sabse common SaaS pattern.

### Tenant identify — middleware

\\\`\\\`\\\`ts
// middleware.ts
import { NextRequest, NextResponse } from 'next/server';

export async function middleware(req: NextRequest) {
  const host = req.headers.get('host') ?? '';
  let tenantSlug: string | null = null;

  if (host.endsWith('.myapp.com')) {
    tenantSlug = host.replace('.myapp.com', '');
  } else if (host !== 'myapp.com') {
    // Custom domain — DB lookup
    tenantSlug = await lookupCustomDomain(host);
  }

  if (!tenantSlug && req.nextUrl.pathname !== '/') {
    return NextResponse.redirect(new URL('/', req.url));
  }

  const res = NextResponse.next();
  if (tenantSlug) res.headers.set('x-tenant-slug', tenantSlug);
  return res;
}
\\\`\\\`\\\`

### Tenant access in Server Components

\\\`\\\`\\\`ts
// lib/tenant.ts
import 'server-only';
import { headers } from 'next/headers';
import { cache } from 'react';
import { prisma } from '@/lib/db';

export const getCurrentTenant = cache(async () => {
  const slug = headers().get('x-tenant-slug');
  if (!slug) return null;

  return prisma.tenant.findUnique({
    where: { slug },
    select: {
      id: true,
      slug: true,
      name: true,
      settings: true,
      plan: true,
    },
  });
});
\\\`\\\`\\\`

\`cache()\` dedupes per request — same tenant fetch 10 times = 1 DB query.

### Scoped queries — EVERYWHERE

\\\`\\\`\\\`ts
// ❌ WRONG — no scope
const posts = await prisma.post.findMany();

// ✓ Always scope
const tenant = await getCurrentTenant();
const posts = await prisma.post.findMany({
  where: { tenantId: tenant.id },
});
\\\`\\\`\\\`

**Helper pattern**:
\\\`\\\`\\\`ts
// lib/tenant-db.ts
export async function tenantPosts() {
  const tenant = await getCurrentTenant();
  if (!tenant) throw new Error('No tenant');
  return prisma.post.findMany({ where: { tenantId: tenant.id } });
}
\\\`\\\`\\\`

Never expose raw \`prisma.post.findMany({})\` outside helpers.

### Data isolation levels

| Level | Isolation | Cost | Ops |
|---|---|---|---|
| **Row (\`tenantId\` col)** | Weak-Medium | Low | Easy |
| **Schema-per-tenant (Postgres)** | Strong | Medium | Hard |
| **DB-per-tenant** | Strongest | High | Hardest |

Default: row-level + strict scoping + tests.

### Theming per tenant

\\\`\\\`\\\`jsx
// app/layout.tsx
import { getCurrentTenant } from '@/lib/tenant';

export default async function Layout({ children }) {
  const tenant = await getCurrentTenant();
  const brand = tenant?.settings ?? { accentColor: '#3b82f6', logo: '/logo.svg' };

  return (
    <html style={{ ['--brand-accent' as any]: brand.accentColor }}>
      <body>
        <header>
          <img src={brand.logo} alt={tenant?.name ?? 'App'} />
        </header>
        {children}
      </body>
    </html>
  );
}
\\\`\\\`\\\`

### Custom domains

\\\`\\\`\\\`sql
CREATE TABLE tenants (
  id UUID PRIMARY KEY,
  slug TEXT UNIQUE NOT NULL,
  custom_domain TEXT UNIQUE,
  ...
);
\\\`\\\`\\\`

**Flow**:
1. Customer adds \`shop.acme.com\` in settings
2. Backend calls Vercel API → \`vercel.domains.addDomain('shop.acme.com', { projectId })\`
3. Vercel instructions customer → DNS: \`CNAME shop → cname.vercel-dns.com\`
4. Verified: SSL auto-provisioned

**Middleware lookup** cache karo (Redis) — har request DB mehenga.

### Path-based variant

\\\`\\\`\\\`
app/
  [tenant]/
    layout.tsx
    dashboard/
      page.tsx
\\\`\\\`\\\`

\\\`\\\`\\\`jsx
// app/[tenant]/layout.tsx
export default async function TenantLayout({ params, children }) {
  const tenant = await prisma.tenant.findUnique({ where: { slug: params.tenant } });
  if (!tenant) notFound();
  return <>{children}</>;
}
\\\`\\\`\\\`

### Rate limiting per tenant

\\\`\\\`\\\`ts
import { Ratelimit } from '@upstash/ratelimit';

const limit = new Ratelimit({
  redis,
  limiter: Ratelimit.slidingWindow(100, '1 m'),
});

const tenant = await getCurrentTenant();
const { success } = await limit.limit(\`\${tenant.id}:\${userId}\`);
\\\`\\\`\\\`

### Mistakes

- ❌ **Ek bhi query tenantId miss** — data leak, serious
- ❌ Caching global without tenant key — cross-tenant wrong data
- ❌ Middleware me DB call without cache — slow
- ❌ Custom domain SSL provision time underestimate (~1 min)
- ❌ Tenant admin ko own tenantId manipulate karne dena — row-level bypass`,
    example: `// ========== 1. Schema ==========
// prisma/schema.prisma
// model Tenant {
//   id            String   @id @default(cuid())
//   slug          String   @unique
//   customDomain  String?  @unique
//   name          String
//   settings      Json
//   plan          String   @default("free")
//   createdAt     DateTime @default(now())
//
//   users         User[]
//   posts         Post[]
//   products      Product[]
// }
//
// model User {
//   id        String  @id @default(cuid())
//   email     String
//   name      String
//   tenantId  String
//   tenant    Tenant  @relation(fields: [tenantId], references: [id])
//
//   @@unique([email, tenantId])   // same email different tenants OK
// }
//
// model Post {
//   id        String  @id @default(cuid())
//   title     String
//   content   String
//   tenantId  String
//   tenant    Tenant  @relation(fields: [tenantId], references: [id])
//
//   @@index([tenantId])
// }

// ========== 2. Middleware — tenant from subdomain/custom domain ==========
// middleware.ts
import { NextRequest, NextResponse } from 'next/server';

const ROOT_DOMAIN = 'myapp.com';

export async function middleware(req: NextRequest) {
  const host = req.headers.get('host') ?? '';
  const path = req.nextUrl.pathname;

  let tenantSlug: string | null = null;
  let isCustomDomain = false;

  // Case 1: subdomain
  if (host.endsWith(\`.\${ROOT_DOMAIN}\`)) {
    const sub = host.replace(\`.\${ROOT_DOMAIN}\`, '');
    if (sub !== 'www') tenantSlug = sub;
  }
  // Case 2: custom domain
  else if (host !== ROOT_DOMAIN && host !== \`www.\${ROOT_DOMAIN}\`) {
    isCustomDomain = true;
    // Look up via KV / Redis — avoid DB in edge middleware
    const cached = await lookupDomainCache(host);
    tenantSlug = cached;
  }

  // Marketing site routes (apex domain)
  if (!tenantSlug && !isCustomDomain) {
    return NextResponse.next();   // public marketing site
  }

  // Protected tenant area but no tenant found
  if (!tenantSlug && isCustomDomain) {
    return NextResponse.rewrite(new URL('/invalid-domain', req.url));
  }

  // Pass tenant to downstream
  const res = NextResponse.next();
  res.headers.set('x-tenant-slug', tenantSlug!);
  return res;
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|public).*)'],
};

async function lookupDomainCache(host: string): Promise<string | null> {
  // Edge-compatible — use Upstash Redis or Vercel KV
  // Cached for 5 min
  return null;   // stub
}

// ========== 3. Tenant helper (in Server Components) ==========
// lib/tenant.ts
import 'server-only';
import { headers } from 'next/headers';
import { cache } from 'react';
import { prisma } from '@/lib/db';

export const getCurrentTenant = cache(async () => {
  const slug = headers().get('x-tenant-slug');
  if (!slug) return null;

  return prisma.tenant.findUnique({
    where: { slug },
    select: {
      id: true,
      slug: true,
      name: true,
      customDomain: true,
      settings: true,
      plan: true,
    },
  });
});

export async function requireTenant() {
  const tenant = await getCurrentTenant();
  if (!tenant) throw new Error('No tenant in request');
  return tenant;
}

// ========== 4. Scoped query helpers ==========
// lib/tenant-db.ts
import 'server-only';
import { prisma } from '@/lib/db';
import { requireTenant } from './tenant';

export async function tenantPosts() {
  const tenant = await requireTenant();
  return prisma.post.findMany({
    where: { tenantId: tenant.id },
    orderBy: { createdAt: 'desc' },
  });
}

export async function tenantPost(id: string) {
  const tenant = await requireTenant();
  return prisma.post.findFirst({
    where: { id, tenantId: tenant.id },
  });
}

export async function tenantUsers() {
  const tenant = await requireTenant();
  return prisma.user.findMany({ where: { tenantId: tenant.id } });
}

// ========== 5. Layout — apply tenant theming ==========
// app/layout.tsx
import { getCurrentTenant } from '@/lib/tenant';
import { notFound } from 'next/navigation';

export default async function RootLayout({ children }) {
  const tenant = await getCurrentTenant();

  const brand = tenant?.settings as any ?? {
    accent: '#3b82f6',
    logo: '/default-logo.svg',
    font: 'Inter',
  };

  return (
    <html lang="en" style={{
      ['--brand-accent' as any]: brand.accent,
      ['--brand-font' as any]: brand.font,
    }}>
      <body style={{ fontFamily: 'var(--brand-font)' }}>
        <header>
          <img src={brand.logo} alt={tenant?.name ?? 'App'} width={120} height={40} />
        </header>
        {children}
      </body>
    </html>
  );
}

// ========== 6. Dashboard page — scoped data ==========
// app/dashboard/page.tsx
import { requireTenant } from '@/lib/tenant';
import { tenantPosts, tenantUsers } from '@/lib/tenant-db';

export default async function Dashboard() {
  const tenant = await requireTenant();
  const [posts, users] = await Promise.all([
    tenantPosts(),
    tenantUsers(),
  ]);

  return (
    <main>
      <h1>{tenant.name} Dashboard</h1>
      <p>{posts.length} posts, {users.length} users</p>
    </main>
  );
}

// ========== 7. Server Actions — scope every mutation ==========
'use server';
import { requireTenant } from '@/lib/tenant';
import { requireUser } from '@/lib/auth-guards';
import { prisma } from '@/lib/db';

export async function createPost(formData: FormData) {
  const tenant = await requireTenant();
  const user = await requireUser();

  // Verify user belongs to this tenant
  if (user.tenantId !== tenant.id) throw new Error('Forbidden');

  return prisma.post.create({
    data: {
      title: String(formData.get('title')),
      content: String(formData.get('content')),
      tenantId: tenant.id,     // ALWAYS set
      authorId: user.id,
    },
  });
}

// ========== 8. Custom domain registration ==========
// app/settings/domain/actions.ts
'use server';
import { requireTenant } from '@/lib/tenant';
import { prisma } from '@/lib/db';

export async function addCustomDomain(domain: string) {
  const tenant = await requireTenant();

  // Add to Vercel
  const res = await fetch(\`https://api.vercel.com/v10/projects/\${process.env.VERCEL_PROJECT_ID}/domains\`, {
    method: 'POST',
    headers: {
      Authorization: \`Bearer \${process.env.VERCEL_TOKEN}\`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ name: domain }),
  });

  if (!res.ok) throw new Error('Vercel domain add failed');

  await prisma.tenant.update({
    where: { id: tenant.id },
    data: { customDomain: domain },
  });

  // Also cache in Redis
  await redis.set(\`domain:\${domain}\`, tenant.slug, { ex: 86400 });

  // Return DNS instructions
  return {
    instructions: \`Point your DNS CNAME record for \${domain} to cname.vercel-dns.com\`,
  };
}

// ========== 9. Per-tenant rate limiting ==========
import { Ratelimit } from '@upstash/ratelimit';
import { Redis } from '@upstash/redis';

const redis = Redis.fromEnv();
const limit = new Ratelimit({
  redis,
  limiter: Ratelimit.slidingWindow(100, '1 m'),
  prefix: 'rl:tenant',
});

export async function rateLimited(userId: string) {
  const tenant = await requireTenant();
  const { success, limit: max, remaining } = await limit.limit(\`\${tenant.id}:\${userId}\`);
  return { success, max, remaining };
}

// ========== 10. Testing tenant isolation ==========
// __tests__/tenant-isolation.test.ts
test('tenant A cannot read tenant B data', async () => {
  const tenantA = await prisma.tenant.create({ data: { slug: 'a', name: 'A', settings: {} } });
  const tenantB = await prisma.tenant.create({ data: { slug: 'b', name: 'B', settings: {} } });

  await prisma.post.create({ data: { title: 'Secret A', content: '', tenantId: tenantA.id } });
  await prisma.post.create({ data: { title: 'Secret B', content: '', tenantId: tenantB.id } });

  // Simulate tenant A request
  mockHeaders({ 'x-tenant-slug': 'a' });

  const posts = await tenantPosts();
  expect(posts.every(p => p.tenantId === tenantA.id)).toBe(true);
  expect(posts.some(p => p.title === 'Secret B')).toBe(false);
});
`,
  },
{
    question: "How do you scale a Next.js app for high traffic (DB pool, caching, CDN, read replicas)?",
    difficulty: 'Hard',
    answer: `Scaling has layers — attack each:

**1. CDN caching** (free throughput)
- Static assets automatically on CDN via Next.js/Vercel.
- ISR pages cached at CDN → millions of requests served without hitting your server.
- Set \`Cache-Control: s-maxage=60, stale-while-revalidate=86400\` on Route Handlers that serve public data.

**2. Database connection pooling**
Serverless/edge → many short-lived functions → each creates a DB connection → pool exhaustion.

**Fix** — use a pooler:
- **PgBouncer** (Postgres) in transaction mode.
- **Supabase/Neon/PlanetScale** have built-in connection pooling via HTTPS.
- **Prisma Accelerate** — managed pooling + edge-cached queries.
- Set \`?connection_limit=5\` per instance when behind a pooler.

**3. Read replicas** — scale reads horizontally
\`\`\`ts
// Primary for writes, replica for reads
const dbRead = new PrismaClient({ datasources: { db: { url: process.env.DATABASE_READ_URL }}});
const dbWrite = new PrismaClient({ datasources: { db: { url: process.env.DATABASE_WRITE_URL }}});

// In Server Components (reads)
const posts = await dbRead.post.findMany();

// In Server Actions (writes)
await dbWrite.post.create({ data });
\`\`\`
Beware **replication lag** — right after writing, read might return old data. Read own writes from primary.

**4. Caching layer** — Redis for hot data
\`\`\`ts
const cached = await redis.get(\`user:\${id}\`);
if (cached) return JSON.parse(cached);

const user = await prisma.user.findUnique({ where: { id }});
await redis.set(\`user:\${id}\`, JSON.stringify(user), { ex: 300 });
return user;
\`\`\`

Use \`unstable_cache\` with tags for query caching instead of manual Redis for simple cases.

**5. Rate limiting + abuse protection**
- Per IP + per user + per API key limits.
- Cloudflare / Vercel Edge Config / Upstash.
- Return 429 with \`Retry-After\`.

**6. Background jobs**
Don't send email in the request path. Push to queue (BullMQ, SQS, Trigger.dev, Inngest), worker processes.

**7. Static what you can**
Marketing pages, blog, docs → \`export const dynamic = 'force-static'\` or ISR. Only make pages dynamic if they must be.

**8. Streaming + Suspense**
Don't wait for the slowest query. Stream. See earlier.

**9. Edge runtime for lightweight routes**
Middleware, geo-based routing, feature flags → edge runtime gets you global low-latency.

**10. Horizontal scaling**
- Vercel: auto-scales.
- Self-hosted: Node processes behind nginx with \`cluster\` or multiple containers.

**11. Database indexing**
Not a Next.js thing, but #1 slowdown reason. Index foreign keys, columns in WHERE/ORDER BY.

**12. Monitoring**
Measure before optimizing. P95 latency per route, error rate, DB query times. See earlier observability.

**Scaling checklist in order**:
1. Static generation / ISR for public pages.
2. CDN caching of API responses where applicable.
3. DB indexes on hot queries.
4. Connection pooling.
5. Redis for cross-request caching.
6. Read replicas.
7. Queue for background work.
8. Multiple instances / auto-scale.
9. Database sharding (last resort).

**Pitfalls**:
- Caching user-specific data globally → data leaks.
- Not setting \`Cache-Control\` on public API → every request hits server.
- Pool size too high for serverless → exhausted DB.
- Long-running Server Actions → function timeout.`,
    hinglish: `### Layers — har ek pe attack

### 1. CDN caching (free throughput)

- Static assets automatically CDN pe
- ISR pages CDN cached → millions of req served without touching server
- Public API responses:
\\\`\\\`\\\`ts
return new Response(json, {
  headers: {
    'Cache-Control': 's-maxage=60, stale-while-revalidate=86400',
  },
});
\\\`\\\`\\\`

### 2. DB connection pooling

**Problem**: serverless me har function instance apna DB connection kholta → pool exhaust.

**Solution**:
- **PgBouncer** transaction mode (Postgres)
- **Supabase/Neon/PlanetScale** built-in HTTPS pool
- **Prisma Accelerate** — managed pool + edge cache

\\\`\\\`\\\`env
DATABASE_URL="postgres://user:pass@pooler.supabase.com:6543/db?pgbouncer=true&connection_limit=5"
\\\`\\\`\\\`

### 3. Read replicas — reads scale

\\\`\\\`\\\`ts
// lib/db.ts
import { PrismaClient } from '@prisma/client';

export const dbRead = new PrismaClient({
  datasources: { db: { url: process.env.DATABASE_READ_URL } },
});

export const dbWrite = new PrismaClient({
  datasources: { db: { url: process.env.DATABASE_URL } },
});

// Reads
const posts = await dbRead.post.findMany();

// Writes
await dbWrite.post.create({ data });
\\\`\\\`\\\`

**Watch**: replication lag — write ke turant baad read primary se karo.

### 4. Redis caching layer

\\\`\\\`\\\`ts
import { redis } from '@/lib/redis';

export async function getUser(id: string) {
  const cached = await redis.get(\`user:\${id}\`);
  if (cached) return JSON.parse(cached);

  const user = await prisma.user.findUnique({ where: { id } });
  await redis.set(\`user:\${id}\`, JSON.stringify(user), { ex: 300 });
  return user;
}
\\\`\\\`\\\`

Simpler alternative: \`unstable_cache\` with tags.

### 5. Rate limiting

Per IP + per user:
\\\`\\\`\\\`ts
import { Ratelimit } from '@upstash/ratelimit';

const ipLimit = new Ratelimit({
  redis,
  limiter: Ratelimit.slidingWindow(100, '1 m'),
});

const { success } = await ipLimit.limit(ip);
if (!success) return new Response('Too Many Requests', { status: 429 });
\\\`\\\`\\\`

### 6. Background jobs

**Request path me email bhejna, image process karna NAHI.** Queue me push, worker process kare.

\\\`\\\`\\\`ts
// Request handler — fast response
await queue.add('send-welcome-email', { userId: user.id });
return redirect('/welcome');

// Worker (separate process)
queue.process('send-welcome-email', async (job) => {
  await sendEmail(job.data.userId);
});
\\\`\\\`\\\`

Tools: **BullMQ**, **Inngest**, **Trigger.dev**, **SQS**.

### 7. Static what you can

Marketing, blog, docs → \`force-static\` or ISR. Dynamic sirf jab zaroori ho.

### 8. Streaming + Suspense

Slowest query pura page block na kare. Pehle discuss kiya.

### 9. Edge runtime — global low-latency

Middleware, feature flags, geo routing:
\\\`\\\`\\\`ts
export const runtime = 'edge';
\\\`\\\`\\\`

### 10. Horizontal scale

- Vercel: auto-scales
- Self: nginx + multiple Node containers / \`cluster\` module

### 11. DB indexing — #1 slowdown reason

\\\`\\\`\\\`sql
CREATE INDEX idx_posts_tenant_created ON posts(tenant_id, created_at DESC);
CREATE INDEX idx_posts_slug ON posts(slug);
CREATE INDEX idx_users_email ON users(email);
\\\`\\\`\\\`

Slow query log check karte raho.

### 12. Monitoring — measure first

P95 latency per route, error rate, DB query time. Pehle discuss kiya (observability).

### Scaling order — ye priority

1. **Static/ISR** public pages
2. **CDN cache** on public APIs
3. **DB indexes**
4. **Connection pooling**
5. **Redis** for hot data
6. **Read replicas**
7. **Queue** for bg work
8. **Horizontal scale**
9. **DB sharding** (last resort)

### Mistakes

- ❌ User-specific data globally cache — data leak
- ❌ Public API cache header miss — every req server pe
- ❌ Serverless me pool size huge — DB exhaust
- ❌ Background work request path me — timeouts, slow
- ❌ Scale karne se pehle profile nahi — wrong bottleneck fix
- ❌ Replica se read immediately after write — stale data`,
    example: `// ========== 1. Connection pooling setup ==========
// For Supabase/Neon with PgBouncer
// .env
// DATABASE_URL="postgres://user:pass@pooler.supabase.com:6543/db?pgbouncer=true&connection_limit=5"
// DIRECT_URL="postgres://user:pass@db.supabase.com:5432/db"   # for migrations

// prisma/schema.prisma
// datasource db {
//   provider  = "postgresql"
//   url       = env("DATABASE_URL")       // pooled
//   directUrl = env("DIRECT_URL")          // for migrations/introspection
// }

// lib/db.ts
import { PrismaClient } from '@prisma/client';

const globalForPrisma = globalThis as unknown as { prisma: PrismaClient };

export const prisma = globalForPrisma.prisma ?? new PrismaClient({
  log: process.env.NODE_ENV === 'development' ? ['query', 'error'] : ['error'],
});

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma;

// ========== 2. Read replicas ==========
// lib/db-replica.ts
import { PrismaClient } from '@prisma/client';

const globalForDb = globalThis as unknown as {
  dbRead?: PrismaClient;
  dbWrite?: PrismaClient;
};

export const dbRead = globalForDb.dbRead ?? new PrismaClient({
  datasources: {
    db: { url: process.env.DATABASE_READ_URL ?? process.env.DATABASE_URL },
  },
});

export const dbWrite = globalForDb.dbWrite ?? new PrismaClient({
  datasources: {
    db: { url: process.env.DATABASE_URL },
  },
});

if (process.env.NODE_ENV !== 'production') {
  globalForDb.dbRead = dbRead;
  globalForDb.dbWrite = dbWrite;
}

// Usage
// Reads
export async function getPosts() {
  return dbRead.post.findMany({ take: 20 });
}

// Writes — and immediate re-reads
export async function createPostAndReturn(data: any) {
  const post = await dbWrite.post.create({ data });
  // Read from WRITE for own-write consistency
  return dbWrite.post.findUnique({ where: { id: post.id }, include: { author: true } });
}

// ========== 3. Redis caching layer ==========
// lib/redis.ts
import { Redis } from '@upstash/redis';
export const redis = Redis.fromEnv();

// lib/user-cache.ts
export async function getCachedUser(id: string) {
  const key = \`user:\${id}\`;
  const cached = await redis.get<string>(key);
  if (cached) return JSON.parse(cached);

  const user = await prisma.user.findUnique({
    where: { id },
    select: { id: true, name: true, avatar: true },
  });

  if (user) {
    await redis.set(key, JSON.stringify(user), { ex: 300 });
  }
  return user;
}

export async function invalidateUser(id: string) {
  await redis.del(\`user:\${id}\`);
}

// ========== 4. Public API with CDN caching ==========
// app/api/products/route.ts
import { NextResponse } from 'next/server';

export const revalidate = 60;   // ISR

export async function GET() {
  const products = await prisma.product.findMany({
    where: { active: true },
    select: { id: true, name: true, price: true },
  });

  return NextResponse.json(products, {
    headers: {
      'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=86400',
    },
  });
}
// Vercel CDN serves this to millions of requests without hitting your server
// Rebuilds in background every 60 seconds

// ========== 5. Rate limiting ==========
// lib/rate-limit.ts
import { Ratelimit } from '@upstash/ratelimit';
import { Redis } from '@upstash/redis';

const redis = Redis.fromEnv();

export const rateLimitIp = new Ratelimit({
  redis,
  limiter: Ratelimit.slidingWindow(100, '1 m'),
  prefix: 'rl:ip',
});

export const rateLimitUser = new Ratelimit({
  redis,
  limiter: Ratelimit.slidingWindow(1000, '1 m'),
  prefix: 'rl:user',
});

export const rateLimitApi = new Ratelimit({
  redis,
  limiter: Ratelimit.fixedWindow(10, '1 s'),
  prefix: 'rl:api',
});

// middleware.ts
import { NextRequest, NextResponse } from 'next/server';
import { rateLimitIp } from '@/lib/rate-limit';

export async function middleware(req: NextRequest) {
  const ip = req.headers.get('x-forwarded-for') ?? req.ip ?? '127.0.0.1';

  if (req.nextUrl.pathname.startsWith('/api/')) {
    const { success, remaining, limit, reset } = await rateLimitIp.limit(ip);
    if (!success) {
      return new NextResponse('Too Many Requests', {
        status: 429,
        headers: {
          'X-RateLimit-Limit': String(limit),
          'X-RateLimit-Remaining': String(remaining),
          'X-RateLimit-Reset': String(reset),
          'Retry-After': String(Math.ceil((reset - Date.now()) / 1000)),
        },
      });
    }
  }

  return NextResponse.next();
}

// ========== 6. Background jobs with BullMQ ==========
// lib/queue.ts
import { Queue } from 'bullmq';
import { redis } from '@/lib/redis';

export const emailQueue = new Queue('emails', { connection: redis });
export const imageProcessingQueue = new Queue('images', { connection: redis });

// Request handler — fast
// app/signup/actions.ts
'use server';
import { emailQueue } from '@/lib/queue';

export async function signup(formData: FormData) {
  const user = await createUser(formData);

  // Push to queue instead of sending in request
  await emailQueue.add('welcome', { userId: user.id });
  await emailQueue.add('weekly-digest', { userId: user.id }, { delay: 7 * 24 * 60 * 60 * 1000 });

  redirect('/dashboard');
}

// worker.ts (separate process — not in Next.js)
import { Worker } from 'bullmq';
import { redis } from './lib/redis';

new Worker('emails', async (job) => {
  if (job.name === 'welcome') {
    await sendWelcomeEmail(job.data.userId);
  }
  if (job.name === 'weekly-digest') {
    await sendWeeklyDigest(job.data.userId);
  }
}, { connection: redis, concurrency: 10 });

// Or use managed queues
// - Inngest (https://inngest.com)
// - Trigger.dev (https://trigger.dev)
// - AWS SQS + Lambda workers

// ========== 7. Static vs dynamic — be deliberate ==========
// Static blog post — rebuilds on webhook
// app/blog/[slug]/page.tsx
export const dynamicParams = true;
export const revalidate = false;   // only rebuild on webhook

export async function generateStaticParams() {
  const slugs = await prisma.post.findMany({ select: { slug: true } });
  return slugs.map(s => ({ slug: s.slug }));
}

// Dashboard — no caching
// app/dashboard/page.tsx
export const dynamic = 'force-dynamic';

// ========== 8. Horizontal scaling (self-hosted) ==========
// Dockerfile (standalone output)
// EXPOSE 3000
// CMD ["node", "server.js"]
//
// docker-compose.yml — scale horizontally
// version: '3.8'
// services:
//   web:
//     image: myapp
//     deploy:
//       replicas: 4
//     environment:
//       - DATABASE_URL=\${DATABASE_URL}
//       - REDIS_URL=\${REDIS_URL}
//
// Or Kubernetes:
// spec:
//   replicas: 10
//   strategy:
//     rollingUpdate:
//       maxSurge: 1
//       maxUnavailable: 0

// ========== 9. DB indexes (migrate on day 1) ==========
// prisma/schema.prisma
// model Post {
//   id         String   @id @default(cuid())
//   slug       String   @unique
//   tenantId   String
//   authorId   String
//   published  Boolean  @default(false)
//   createdAt  DateTime @default(now())
//
//   @@index([tenantId, published, createdAt(sort: Desc)])
//   @@index([authorId])
// }

// ========== 10. Monitoring queries ==========
// prisma log slow queries
const prisma = new PrismaClient({
  log: [
    { emit: 'event', level: 'query' },
    { emit: 'stdout', level: 'error' },
  ],
});

prisma.$on('query', (e) => {
  if (e.duration > 100) {   // > 100ms
    console.warn('[slow query]', {
      query: e.query.slice(0, 200),
      duration: e.duration,
      params: e.params,
    });
  }
});

// Or send to monitoring (Datadog, Grafana)
`,
  },
  {
    question: "What are some advanced testing patterns for a Next.js app (unit, integration, E2E)?",
    difficulty: 'Hard',
    answer: `A solid test pyramid:
- **Unit** — pure functions, utilities, individual components.
- **Integration** — Server Components, Server Actions, API routes against a real DB.
- **E2E** — browser-driving tests of critical flows (signup, checkout).

**Stack recommendation**:
- **Vitest** for unit + integration (faster + Vite-native).
- **React Testing Library** for component tests.
- **Playwright** for E2E.

**Setup**:
\`\`\`bash
npm install -D vitest @testing-library/react @testing-library/jest-dom jsdom
npm install -D @playwright/test
npx playwright install
\`\`\`

**vitest.config.ts**:
\`\`\`ts
import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    setupFiles: ['./tests/setup.ts'],
    globals: true,
  },
  resolve: { alias: { '@': new URL('./', import.meta.url).pathname } },
});
\`\`\`

**Unit — pure functions**:
\`\`\`ts
// lib/format.test.ts
import { formatCurrency } from './format';
test('formats INR', () => {
  expect(formatCurrency(1234.5, 'INR')).toBe('₹1,234.50');
});
\`\`\`

**Component**:
\`\`\`tsx
// Button.test.tsx
import { render, screen, fireEvent } from '@testing-library/react';
import { Button } from './Button';

test('calls onClick', () => {
  const fn = vi.fn();
  render(<Button onClick={fn}>Click</Button>);
  fireEvent.click(screen.getByRole('button'));
  expect(fn).toHaveBeenCalled();
});
\`\`\`

**Integration — Server Action against real DB** (use Docker Postgres):
\`\`\`ts
// actions.test.ts
import { createPost } from './actions';
import { prisma } from '@/lib/db';

beforeEach(async () => {
  await prisma.post.deleteMany();
});

test('creates post', async () => {
  const fd = new FormData();
  fd.append('title', 'Hello');
  fd.append('content', 'World');
  await createPost(fd);

  const posts = await prisma.post.findMany();
  expect(posts).toHaveLength(1);
  expect(posts[0].title).toBe('Hello');
});
\`\`\`

**Mocking** - mock \`next/navigation\`, auth, etc., in setup.ts:
\`\`\`ts
// tests/setup.ts
vi.mock('next/navigation', () => ({
  useRouter: () => ({ push: vi.fn() }),
  useSearchParams: () => new URLSearchParams(),
  redirect: vi.fn(),
}));

vi.mock('next/headers', () => ({
  cookies: () => ({ get: () => ({ value: 'mock-session' }) }),
  headers: () => new Headers(),
}));
\`\`\`

**E2E — Playwright**:
\`\`\`ts
// e2e/signup.spec.ts
import { test, expect } from '@playwright/test';

test('user can sign up', async ({ page }) => {
  await page.goto('/signup');
  await page.fill('input[name=email]', \`test-\${Date.now()}@example.com\`);
  await page.fill('input[name=password]', 'secret123!');
  await page.click('button[type=submit]');
  await expect(page).toHaveURL('/welcome');
  await expect(page.getByText('Welcome')).toBeVisible();
});
\`\`\`

**playwright.config.ts**:
\`\`\`ts
import { defineConfig } from '@playwright/test';

export default defineConfig({
  webServer: {
    command: 'npm run start',
    url: 'http://localhost:3000',
    reuseExistingServer: !process.env.CI,
  },
  use: {
    baseURL: 'http://localhost:3000',
    trace: 'on-first-retry',
  },
});
\`\`\`

**Visual regression** with Playwright:
\`\`\`ts
await expect(page).toHaveScreenshot('home.png');
\`\`\`

**API routes**:
\`\`\`ts
import { GET } from '@/app/api/users/route';

test('returns users', async () => {
  const res = await GET(new Request('http://localhost/api/users'));
  const data = await res.json();
  expect(Array.isArray(data)).toBe(true);
});
\`\`\`

**CI pipeline**:
\`\`\`yaml
- run: npm test               # unit + integration
- run: npx playwright test    # E2E
- uses: actions/upload-artifact  # test traces/videos on failure
\`\`\`

**Tips**:
- Use test database (not production); reset between tests.
- Seed data with factories (Prisma + \`@faker-js/faker\`).
- Keep E2E suite small; cover critical paths.
- Snapshot carefully; they rot.`,
    hinglish: `### Test pyramid

- **Unit** — pure fn, utils, components (lots)
- **Integration** — Server Components, Server Actions, API routes with real DB (some)
- **E2E** — critical browser flows: signup, checkout, login (few)

### Stack

| Purpose | Tool |
|---|---|
| Unit + integration | **Vitest** (faster, Vite-native) |
| Component | **React Testing Library** |
| E2E | **Playwright** |

### Setup

\\\`\\\`\\\`bash
npm install -D vitest @testing-library/react @testing-library/jest-dom jsdom
npm install -D @playwright/test
npx playwright install
\\\`\\\`\\\`

\\\`\\\`\\\`ts
// vitest.config.ts
import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    setupFiles: ['./tests/setup.ts'],
    globals: true,
  },
});
\\\`\\\`\\\`

### Unit test

\\\`\\\`\\\`ts
// lib/format.test.ts
import { formatCurrency } from './format';
test('formats INR', () => {
  expect(formatCurrency(1234.5, 'INR')).toBe('₹1,234.50');
});
\\\`\\\`\\\`

### Component test

\\\`\\\`\\\`jsx
// Button.test.tsx
import { render, screen, fireEvent } from '@testing-library/react';
import { Button } from './Button';

test('calls onClick', () => {
  const fn = vi.fn();
  render(<Button onClick={fn}>Click</Button>);
  fireEvent.click(screen.getByRole('button'));
  expect(fn).toHaveBeenCalled();
});
\\\`\\\`\\\`

### Integration — Server Action + real DB

Docker Postgres use karo testing ke liye.

\\\`\\\`\\\`ts
// actions.test.ts
import { createPost } from './actions';
import { prisma } from '@/lib/db';

beforeEach(async () => {
  await prisma.post.deleteMany();
  await prisma.user.deleteMany();
});

test('creates post', async () => {
  await prisma.user.create({ data: { id: 'u1', email: 'test@example.com' } });

  const fd = new FormData();
  fd.append('title', 'Hello');
  fd.append('content', 'World');
  await createPost(fd);

  const posts = await prisma.post.findMany();
  expect(posts).toHaveLength(1);
  expect(posts[0].title).toBe('Hello');
});
\\\`\\\`\\\`

### Mocks

\\\`\\\`\\\`ts
// tests/setup.ts
import '@testing-library/jest-dom';
import { vi } from 'vitest';

vi.mock('next/navigation', () => ({
  useRouter: () => ({ push: vi.fn(), replace: vi.fn(), back: vi.fn() }),
  useSearchParams: () => new URLSearchParams(),
  usePathname: () => '/',
  redirect: vi.fn(),
  notFound: vi.fn(),
}));

vi.mock('next/headers', () => ({
  cookies: () => ({
    get: (k: string) => k === 'session' ? { value: 'mock-token' } : undefined,
    set: vi.fn(),
  }),
  headers: () => new Headers(),
}));
\\\`\\\`\\\`

### E2E — Playwright

\\\`\\\`\\\`ts
// e2e/signup.spec.ts
import { test, expect } from '@playwright/test';

test('user signup', async ({ page }) => {
  const email = \`test-\${Date.now()}@example.com\`;

  await page.goto('/signup');
  await page.fill('input[name=email]', email);
  await page.fill('input[name=password]', 'Secret123!');
  await page.fill('input[name=confirmPassword]', 'Secret123!');
  await page.check('input[name=terms]');
  await page.click('button[type=submit]');

  await expect(page).toHaveURL('/welcome');
  await expect(page.getByRole('heading', { name: /welcome/i })).toBeVisible();
});

test('invalid password shows error', async ({ page }) => {
  await page.goto('/signup');
  await page.fill('input[name=email]', 'test@example.com');
  await page.fill('input[name=password]', 'short');
  await page.click('button[type=submit]');
  await expect(page.getByText(/at least 8/i)).toBeVisible();
});
\\\`\\\`\\\`

### playwright.config.ts

\\\`\\\`\\\`ts
import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './e2e',
  timeout: 30_000,
  fullyParallel: true,
  retries: process.env.CI ? 2 : 0,
  reporter: [['html'], ['github']],
  use: {
    baseURL: process.env.BASE_URL ?? 'http://localhost:3000',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
    { name: 'mobile', use: { ...devices['iPhone 13'] } },
  ],
  webServer: {
    command: 'npm run start',
    url: 'http://localhost:3000',
    reuseExistingServer: !process.env.CI,
  },
});
\\\`\\\`\\\`

### Visual regression

\\\`\\\`\\\`ts
await expect(page).toHaveScreenshot('home.png', {
  maxDiffPixels: 100,
});
\\\`\\\`\\\`

### API route test

\\\`\\\`\\\`ts
import { GET } from '@/app/api/users/route';

test('returns users', async () => {
  const req = new Request('http://localhost:3000/api/users');
  const res = await GET(req);
  expect(res.status).toBe(200);
  const json = await res.json();
  expect(Array.isArray(json)).toBe(true);
});
\\\`\\\`\\\`

### CI pipeline

\\\`\\\`\\\`yaml
# .github/workflows/test.yml
- run: npm ci
- run: npm run lint
- run: npm run test:unit        # Vitest
- run: npm run build
- run: npx playwright test      # E2E
- uses: actions/upload-artifact@v4
  if: failure()
  with:
    name: playwright-report
    path: playwright-report/
\\\`\\\`\\\`

### Pro tips

- **Test DB** use karo, prod not. Docker ya SQLite in-memory.
- **Factories** data create ke liye — Prisma + @faker-js/faker
- **E2E minimal** — critical paths only (signup, checkout, key flows)
- **Snapshot carefully** — rot ho jati jaldi
- **Avoid implementation details** — behavior test karo, internals not

### Mistakes

- ❌ E2E for everything — slow, flaky
- ❌ Shared test DB state — flaky
- ❌ Hard-code wait times instead of waitFor
- ❌ Snapshot test for dynamic content — timestamps, random IDs
- ❌ Test implementation details — refactor = test break`,
    example: `// ========== 1. vitest.config.ts ==========
import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import { resolve } from 'path';

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    setupFiles: ['./tests/setup.ts'],
    globals: true,
    coverage: {
      provider: 'v8',
      reporter: ['text', 'html', 'lcov'],
      exclude: [
        'node_modules/',
        '.next/',
        'e2e/',
        '**/*.config.*',
        '**/*.test.*',
      ],
    },
  },
  resolve: {
    alias: {
      '@': resolve(__dirname, './'),
    },
  },
});

// ========== 2. tests/setup.ts ==========
import '@testing-library/jest-dom/vitest';
import { vi, beforeEach } from 'vitest';
import { cleanup } from '@testing-library/react';

beforeEach(() => cleanup());

// Mock Next.js router
vi.mock('next/navigation', () => ({
  useRouter: () => ({
    push: vi.fn(),
    replace: vi.fn(),
    refresh: vi.fn(),
    back: vi.fn(),
    forward: vi.fn(),
    prefetch: vi.fn(),
  }),
  useSearchParams: () => ({
    get: vi.fn(),
    toString: () => '',
  }),
  usePathname: () => '/',
  redirect: vi.fn(),
  notFound: vi.fn(),
  permanentRedirect: vi.fn(),
}));

vi.mock('next/headers', () => ({
  cookies: () => ({
    get: vi.fn((k) => (k === 'session' ? { value: 'mock-session-token' } : undefined)),
    set: vi.fn(),
    delete: vi.fn(),
  }),
  headers: () => new Headers(),
  draftMode: () => ({ isEnabled: false, enable: vi.fn(), disable: vi.fn() }),
}));

// Mock image
vi.mock('next/image', () => ({
  default: (props: any) => <img {...props} />,
}));

// ========== 3. Factories (Prisma + Faker) ==========
// tests/factories.ts
import { faker } from '@faker-js/faker';
import { prisma } from '@/lib/db';

export async function makeUser(overrides: Partial<any> = {}) {
  return prisma.user.create({
    data: {
      email: faker.internet.email(),
      name: faker.person.fullName(),
      passwordHash: '$2a$10$fake',
      role: 'user',
      ...overrides,
    },
  });
}

export async function makePost(authorId: string, overrides: Partial<any> = {}) {
  return prisma.post.create({
    data: {
      title: faker.lorem.sentence(),
      content: faker.lorem.paragraphs(3),
      slug: faker.helpers.slugify(faker.lorem.words(3)),
      published: true,
      authorId,
      ...overrides,
    },
  });
}

// ========== 4. Unit test — utility ==========
// lib/format.test.ts
import { describe, test, expect } from 'vitest';
import { formatCurrency, truncate, slugify } from './format';

describe('formatCurrency', () => {
  test('formats INR correctly', () => {
    expect(formatCurrency(1234.5, 'INR')).toBe('₹1,234.50');
    expect(formatCurrency(0, 'INR')).toBe('₹0.00');
    expect(formatCurrency(1000000, 'INR')).toBe('₹10,00,000.00');
  });

  test('formats USD correctly', () => {
    expect(formatCurrency(1234.5, 'USD')).toBe('$1,234.50');
  });
});

// ========== 5. Component test ==========
// app/components/ProductCard.test.tsx
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, test, expect, vi } from 'vitest';
import { ProductCard } from './ProductCard';

const product = {
  id: 'p1',
  name: 'Test Product',
  price: 999,
  image: '/test.jpg',
  inStock: true,
};

describe('ProductCard', () => {
  test('renders product info', () => {
    render(<ProductCard product={product} />);
    expect(screen.getByRole('heading', { name: 'Test Product' })).toBeInTheDocument();
    expect(screen.getByText('₹999')).toBeInTheDocument();
  });

  test('shows out of stock when applicable', () => {
    render(<ProductCard product={{ ...product, inStock: false }} />);
    expect(screen.getByText(/out of stock/i)).toBeInTheDocument();
  });

  test('calls onAddToCart', () => {
    const onAdd = vi.fn();
    render(<ProductCard product={product} onAddToCart={onAdd} />);
    fireEvent.click(screen.getByRole('button', { name: /add to cart/i }));
    expect(onAdd).toHaveBeenCalledWith('p1');
  });
});

// ========== 6. Server Action integration test ==========
// app/posts/actions.test.ts
import { describe, test, expect, beforeEach, afterAll } from 'vitest';
import { createPost, editPost, deletePost } from './actions';
import { prisma } from '@/lib/db';
import { makeUser, makePost } from '@/tests/factories';

describe('Post actions', () => {
  beforeEach(async () => {
    await prisma.post.deleteMany();
    await prisma.user.deleteMany();
  });

  afterAll(async () => {
    await prisma.$disconnect();
  });

  test('creates a post', async () => {
    const user = await makeUser();
    // Mock the auth helper to return this user
    // (depends on your auth setup)

    const fd = new FormData();
    fd.append('title', 'My Post');
    fd.append('content', 'Hello World');

    await createPost(fd);

    const posts = await prisma.post.findMany();
    expect(posts).toHaveLength(1);
    expect(posts[0].title).toBe('My Post');
  });

  test('prevents editing other user posts', async () => {
    const [userA, userB] = await Promise.all([makeUser(), makeUser()]);
    const postA = await makePost(userA.id);

    // Try to edit as userB
    // ... assert throws 'Forbidden'
  });
});

// ========== 7. Route Handler test ==========
// app/api/users/route.test.ts
import { GET, POST } from './route';
import { describe, test, expect, beforeEach } from 'vitest';
import { prisma } from '@/lib/db';

describe('/api/users', () => {
  beforeEach(async () => {
    await prisma.user.deleteMany();
  });

  test('GET returns users list', async () => {
    await prisma.user.createMany({
      data: [
        { email: 'a@test.com', name: 'A' },
        { email: 'b@test.com', name: 'B' },
      ],
    });

    const res = await GET();
    expect(res.status).toBe(200);
    const json = await res.json();
    expect(json).toHaveLength(2);
  });

  test('POST creates user', async () => {
    const req = new Request('http://localhost/api/users', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'new@test.com', name: 'New' }),
    });

    const res = await POST(req);
    expect(res.status).toBe(201);

    const count = await prisma.user.count();
    expect(count).toBe(1);
  });
});

// ========== 8. Playwright E2E ==========
// e2e/checkout.spec.ts
import { test, expect } from '@playwright/test';

test.describe('Checkout flow', () => {
  test('user can complete checkout', async ({ page }) => {
    // Login
    await page.goto('/login');
    await page.fill('[name=email]', 'test@example.com');
    await page.fill('[name=password]', 'Password123!');
    await page.click('button[type=submit]');
    await expect(page).toHaveURL('/dashboard');

    // Browse to product
    await page.goto('/products/test-product');
    await page.click('button:has-text("Add to cart")');

    // Open cart
    await page.click('a[href="/cart"]');
    await expect(page.getByText('Test Product')).toBeVisible();

    // Checkout
    await page.click('button:has-text("Checkout")');
    await page.fill('[name=address]', '123 Test St');
    await page.fill('[name=city]', 'Mumbai');
    await page.fill('[name=zip]', '400001');

    // Mock payment
    await page.click('button:has-text("Pay")');
    await expect(page).toHaveURL(/\\/order\\/\\w+/);
    await expect(page.getByText(/thank you/i)).toBeVisible();
  });

  test('empty cart shows message', async ({ page }) => {
    await page.goto('/cart');
    await expect(page.getByText(/empty/i)).toBeVisible();
  });
});

// ========== 9. Mobile responsive test ==========
import { test, expect, devices } from '@playwright/test';

test.use({ ...devices['iPhone 13'] });

test('mobile navigation works', async ({ page }) => {
  await page.goto('/');
  await page.click('button[aria-label="Open menu"]');
  await expect(page.getByRole('navigation')).toBeVisible();
});

// ========== 10. Visual regression ==========
test('home page visual', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveScreenshot('home.png', {
    maxDiffPixelRatio: 0.01,
    fullPage: true,
  });
});

// ========== 11. Package.json scripts ==========
// {
//   "scripts": {
//     "test": "vitest",
//     "test:ui": "vitest --ui",
//     "test:coverage": "vitest --coverage",
//     "test:e2e": "playwright test",
//     "test:e2e:ui": "playwright test --ui"
//   }
// }

// ========== 12. GitHub Actions ==========
// .github/workflows/test.yml
// name: Test
// on: [pull_request]
// jobs:
//   test:
//     runs-on: ubuntu-latest
//     services:
//       postgres:
//         image: postgres:16
//         env:
//           POSTGRES_PASSWORD: postgres
//         options: >-
//           --health-cmd pg_isready
//           --health-interval 10s
//     steps:
//       - uses: actions/checkout@v4
//       - uses: actions/setup-node@v4
//         with: { node-version: 20 }
//       - run: npm ci
//       - run: npx prisma migrate deploy
//         env:
//           DATABASE_URL: postgresql://postgres:postgres@localhost:5432/test
//       - run: npm run lint
//       - run: npm run test:coverage
//       - run: npm run build
//       - run: npx playwright install --with-deps
//       - run: npm run test:e2e
//       - uses: actions/upload-artifact@v4
//         if: always()
//         with:
//           name: playwright-report
//           path: playwright-report/
`,
  },
];
