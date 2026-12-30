export const zustand = [
  {
    question: "What is Zustand",
    difficulty: 'Easy',
    answer: `Zustand is a small, unopinionated state management library for React — "bear-y simple state", created by the poimandres team. It is around 1 KB minzipped.

Key ideas:
Create a store outside React with the create function. The store holds state and actions in one object.
Read state with a hook returned from create, selecting only the slice a component needs.
Updating state is as simple as calling set() inside an action.

Why people like it:
Minimal boilerplate — no actions, no reducers, no providers.
Selective subscriptions — components re-render only when the slice they selected changes.
Works outside React too — you can read/update the store from any module.
Easy to use middleware for persistence, immer-style mutations, redux-devtools and more.

In short, it feels like useState-with-superpowers for app-wide state.`,
    hinglish: `Zustand modern React state management library hai jo Redux ki alternative ban rahi hai popularity me. Interview me specifically "Redux ke bajaye Zustand kyun" puchte hain.

**Zustand kya hai:**

German word "Zustand" = "state". Library created by Daishi Kato aur poimandres team (jotai, valtio bhi).

Tagline: "Bear-y simple state" — jo ek chhoti, minimalist state library.

**Numbers that matter:**
- Bundle size: ~1KB minzipped.
- No dependencies (except react).
- Performance: near-native.

**Core philosophy:**

- Minimal API — bas 3-4 methods.
- No boilerplate — no actions, reducers, dispatchers.
- Store OUTSIDE React — access from anywhere.
- Opt-in features via middleware.

**Comparison with Redux boilerplate:**

Redux (even RTK):
- Slice (~15 lines).
- Store config.
- Provider wrapper.
- Hooks with selectors.
- Dispatch pattern.

Zustand:
- Store (5 lines).
- Use anywhere.
- No Provider.

**Basic store creation:**

import { create } from 'zustand';

const useStore = create((set) => ({
  bears: 0,
  increasePopulation: () => set((state) => ({ bears: state.bears + 1 })),
  removeAllBears: () => set({ bears: 0 }),
}));

**Usage in component:**

function BearCounter() {
  const bears = useStore((state) => state.bears);
  return <h1>{bears} around here...</h1>;
}

function Controls() {
  const increase = useStore((state) => state.increasePopulation);
  return <button onClick={increase}>one up</button>;
}

That's it! No provider, no actions, no dispatch.

**Why developers love Zustand:**

**1. Minimal boilerplate:**
- No actions.
- No reducers.
- No action creators.
- No dispatch.
- No Provider.

**2. Selective subscriptions:**
Component sirf selected slice change pe re-render — Redux-like but automatic.

const bears = useStore((state) => state.bears);
// Only re-renders when bears changes
// NOT when other state changes

**3. Store outside React:**
Access from anywhere:
const state = useStore.getState();
useStore.setState({ bears: 10 });

Analytics, API calls, non-React modules — use kar sakte ho.

**4. TypeScript friendly:**
Inference automatic, generics clean:
interface State {
  bears: number;
  increase: () => void;
}

const useStore = create<State>((set) => ({
  bears: 0,
  increase: () => set((state) => ({ bears: state.bears + 1 })),
}));

**5. Middleware ecosystem:**
- persist — localStorage, AsyncStorage persistence.
- devtools — Redux DevTools integration.
- immer — mutation-style updates.
- subscribeWithSelector — fine-grained subscriptions.
- combine — merge state objects.

**6. React Native compatible:**
Same API, works perfectly.

**7. No Provider wrapping:**
Classes ki tarah import karo aur use — no context setup.

**When Zustand shines:**

**1. Replacing Context + useState patterns:**
Context re-render issues avoid.

**2. Medium apps:**
Too much for useState alone, Redux overkill.

**3. Feature-level stores:**
Instead of one giant store, multiple small stores per feature.

**4. Fast prototyping:**
Quick setup, change later if needed.

**5. Shared state between distant components:**
No prop drilling, no Provider complexity.

**When NOT Zustand:**

**1. Very small apps:**
useState in component sufficient.

**2. Very large apps with strict patterns:**
Redux conventions easier to enforce in teams.

**3. Need powerful devtools:**
Redux DevTools native better than Zustand's integration.

**4. Server state heavy:**
TanStack Query / RTK Query better than Zustand's basic approach.

**Comparison with alternatives:**

| Feature | useState | Context | Zustand | Redux RTK |
|---------|----------|---------|---------|-----------|
| Bundle | 0 | 0 | ~1KB | ~20KB |
| Boilerplate | None | Low | Minimal | Medium |
| Provider needed | No | Yes | No | Yes |
| Selective re-render | - | No | Yes | Yes |
| DevTools | No | No | Yes (RT) | Yes (native) |
| Middleware | No | No | Yes | Yes |
| Outside React | No | No | Yes | Yes |

**Modern state management stack (2024-2025):**

- **Server state**: TanStack Query or RTK Query.
- **Client global state**: Zustand (medium) or Redux (large).
- **Form state**: react-hook-form.
- **URL state**: React Router useSearchParams.
- **Local state**: useState.

Zustand sits in client global state — often replacing Redux for many apps.

**Example real-world store:**

**Cart store:**
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const useCart = create(
  persist(
    (set, get) => ({
      items: [],

      addItem: (product) => set((state) => {
        const existing = state.items.find(i => i.id === product.id);
        if (existing) {
          return {
            items: state.items.map(i =>
              i.id === product.id
                ? { ...i, qty: i.qty + 1 }
                : i
            )
          };
        }
        return { items: [...state.items, { ...product, qty: 1 }] };
      }),

      removeItem: (productId) => set((state) => ({
        items: state.items.filter(i => i.id !== productId)
      })),

      clearCart: () => set({ items: [] }),

      // Computed
      get total() {
        return get().items.reduce((sum, item) => sum + item.price * item.qty, 0);
      }
    }),
    { name: 'cart-storage' }
  )
);

// Usage anywhere
const items = useCart((s) => s.items);
const addItem = useCart((s) => s.addItem);

**Authentication store:**
const useAuth = create((set) => ({
  user: null,
  isAuthenticated: false,

  login: async (credentials) => {
    const response = await fetch('/api/login', {
      method: 'POST',
      body: JSON.stringify(credentials)
    });
    const user = await response.json();
    set({ user, isAuthenticated: true });
  },

  logout: () => set({ user: null, isAuthenticated: false }),
}));

**UI store:**
const useUI = create((set) => ({
  theme: 'light',
  sidebarOpen: true,
  modalContent: null,

  toggleTheme: () => set((state) => ({
    theme: state.theme === 'light' ? 'dark' : 'light'
  })),

  toggleSidebar: () => set((state) => ({
    sidebarOpen: !state.sidebarOpen
  })),

  openModal: (content) => set({ modalContent: content }),
  closeModal: () => set({ modalContent: null }),
}));

**Multiple stores vs one:**

Zustand encourages multiple small stores per domain:
useAuth, useCart, useUI, useProducts...

Redux usually single store with slices.

Both valid — Zustand multiple stores easier to reason about and test.

**Middleware chaining:**

import { persist, devtools } from 'zustand/middleware';
import { immer } from 'zustand/middleware/immer';

const useStore = create(
  persist(
    devtools(
      immer((set) => ({
        // state + actions
      })),
      { name: 'my-store' }
    ),
    { name: 'persist-key' }
  )
);

Order: persist(devtools(immer(storeCreator)))

Each layer wraps the next.

**Browser compatibility:**

Modern browsers — ES6+. Via Babel compatible with older.

React 16.8+ (hooks era).

**React Native:**

Same API — just uses React's regular hooks internally.

**Testing:**

No Provider setup — simpler tests:
import { renderHook, act } from '@testing-library/react';
import useStore from './store';

test('increment works', () => {
  const { result } = renderHook(() => useStore());

  act(() => {
    result.current.increase();
  });

  expect(result.current.bears).toBe(1);
});

**Common patterns:**

**1. Async actions:**
const useStore = create((set) => ({
  users: [],
  loading: false,
  fetchUsers: async () => {
    set({ loading: true });
    const data = await fetch('/api/users').then(r => r.json());
    set({ users: data, loading: false });
  }
}));

**2. Computed values:**
const useStore = create((set, get) => ({
  items: [],
  getTotal: () => get().items.reduce((sum, i) => sum + i.price, 0),
  getCount: () => get().items.length,
}));

**3. Reset:**
const initialState = { count: 0, user: null };
const useStore = create((set) => ({
  ...initialState,
  reset: () => set(initialState),
}));

**Downsides honesto:**

- Less enforced structure — teams can write messy code.
- Smaller community than Redux.
- Less common in large enterprise.
- Not as rich devtools.

**Interview answer:**
"Zustand chhoti (~1KB), minimalist state management library hai React ke liye — 'bear-y simple state' tagline wali, poimandres team ne banayi hai. Key ideas: create() function se ek store banao jisme state + actions ek object me, component me hook ki tarah use karo apna slice select karke, set() se update karo. Fayde: No Provider wrapping needed (store React ke bahar), no actions/reducers/action creators (minimal boilerplate), selective subscriptions — component sirf selected slice change pe re-render (Redux jaisa but automatic), React ke bahar bhi usable (getState/setState/subscribe anywhere), TypeScript friendly, middleware ecosystem (persist for storage, devtools for Redux DevTools, immer for mutation-style, subscribeWithSelector fine-grained subscriptions). Modern state management stack 2024-2025 me Zustand client global state me sit karta hai — small/medium apps me Redux ka replacement. Multiple small stores encourage karta hai per domain (useAuth, useCart, useUI) vs Redux ka single store with slices. React Native compatible, testing simpler (no Provider), fast prototyping ke liye excellent. Trade-off: less enforced structure (teams messy code likh sakti hain), smaller community than Redux, large enterprise me Redux more common."`,
  },

  {
    question: "Basic store, selectors and actions",
    difficulty: 'Medium',
    answer: `A Zustand store is created with create((set, get) => ({ ...state, ...actions })). You return an object containing both state and action functions. Actions use set() to update state and get() to read it.

In components, you read state with the hook returned by create. Pass a selector to subscribe only to the piece you need — this is the key to avoiding unnecessary re-renders. If you don't pass a selector, you subscribe to the whole store and re-render on any change.

For derived data, compute it inside the selector or build a tiny helper. For complex derivations, you can combine selectors with useShallow (from zustand/react/shallow) to compare by shallow equality.`,
    hinglish: `Zustand ka core API bahut simple hai — basically 3 cheezein: create, set, get. Interview me specifically "Zustand store kaise structure karte ho" aata hai.

**Creating a store:**

import { create } from 'zustand';

const useStore = create((set, get) => ({
  // State
  count: 0,
  user: null,
  items: [],

  // Actions
  increment: () => set((state) => ({ count: state.count + 1 })),
  setUser: (user) => set({ user }),
  addItem: (item) => set((state) => ({
    items: [...state.items, item]
  })),
}));

**Breakdown:**

**create():**
Store creation function. Takes a function that returns the state object.

**set:**
Function to update state. Two variants:
- Pass object: set({ count: 10 }) — merged into state.
- Pass function: set((state) => ({ count: state.count + 1 })) — computed from previous.

**get:**
Function to read current state. Useful in actions:
const useStore = create((set, get) => ({
  count: 0,
  double: () => set({ count: get().count * 2 }),
}));

**useStore returns a hook:**
Call it in components to subscribe.

**set — all behaviors:**

**1. Object merge (shallow):**
set({ a: 1 });
// Merges { a: 1 } with existing state, other fields unchanged

**2. Function based on previous:**
set((state) => ({ a: state.a + 1 }));

**3. Replace entire state:**
set({ a: 1 }, true); // true = replace, not merge

Default merge — add \`true\` for replace.

**4. Multiple updates:**
set({ a: 1, b: 2, c: 3 });

**5. Nested updates (without Immer):**
set((state) => ({
  user: { ...state.user, name: 'New' }
}));

Spread needed for nested — see Immer middleware for cleaner syntax.

**Reading state — selectors:**

**1. Select specific slice:**
const count = useStore((state) => state.count);

Component re-renders only when count changes (reference equality).

**2. Select action:**
const increment = useStore((state) => state.increment);

Actions stable — same reference across renders (if set up right).

**3. Multiple fields:**

Approach 1 — multiple hook calls (preferred):
const count = useStore((state) => state.count);
const user = useStore((state) => state.user);

Approach 2 — object selector (problem):
const { count, user } = useStore((state) => ({
  count: state.count,
  user: state.user
}));
// New object each call — re-render every update!

Fix with useShallow:
import { useShallow } from 'zustand/react/shallow';

const { count, user } = useStore(useShallow((state) => ({
  count: state.count,
  user: state.user
})));

shallowEqual check — only re-render if values changed.

**4. No selector — subscribes to entire store (avoid):**

const everything = useStore();
// Re-renders on ANY store change

OK for small stores, risky for larger.

**Actions patterns:**

**1. Simple setter:**
const useStore = create((set) => ({
  value: 0,
  setValue: (newValue) => set({ value: newValue }),
}));

**2. Computed update:**
increment: () => set((state) => ({ count: state.count + 1 })),

**3. With parameters:**
addItem: (item) => set((state) => ({
  items: [...state.items, item]
})),

**4. Access other state:**
updateUserCart: () => {
  const { user, cart } = get();
  if (!user) return;
  // ...
},

**5. Async actions:**
fetchUsers: async () => {
  set({ loading: true });
  try {
    const response = await fetch('/api/users');
    const data = await response.json();
    set({ users: data, loading: false });
  } catch (error) {
    set({ error: error.message, loading: false });
  }
},

**6. Reset:**
const initialState = { count: 0, user: null, items: [] };

const useStore = create((set) => ({
  ...initialState,
  reset: () => set(initialState),
}));

**7. Toggle:**
toggleTheme: () => set((state) => ({
  theme: state.theme === 'light' ? 'dark' : 'light'
})),

**Complete example — todo app:**

interface Todo {
  id: number;
  text: string;
  done: boolean;
}

interface TodoStore {
  todos: Todo[];
  filter: 'all' | 'active' | 'done';

  addTodo: (text: string) => void;
  toggleTodo: (id: number) => void;
  removeTodo: (id: number) => void;
  setFilter: (filter: 'all' | 'active' | 'done') => void;
  clearDone: () => void;

  getFilteredTodos: () => Todo[];
}

const useTodoStore = create<TodoStore>((set, get) => ({
  todos: [],
  filter: 'all',

  addTodo: (text) => set((state) => ({
    todos: [...state.todos, {
      id: Date.now(),
      text,
      done: false
    }]
  })),

  toggleTodo: (id) => set((state) => ({
    todos: state.todos.map(t =>
      t.id === id ? { ...t, done: !t.done } : t
    )
  })),

  removeTodo: (id) => set((state) => ({
    todos: state.todos.filter(t => t.id !== id)
  })),

  setFilter: (filter) => set({ filter }),

  clearDone: () => set((state) => ({
    todos: state.todos.filter(t => !t.done)
  })),

  getFilteredTodos: () => {
    const { todos, filter } = get();
    switch (filter) {
      case 'active': return todos.filter(t => !t.done);
      case 'done': return todos.filter(t => t.done);
      default: return todos;
    }
  }
}));

Usage:
function TodoList() {
  const todos = useTodoStore((s) => s.todos);
  const filter = useTodoStore((s) => s.filter);
  const { toggleTodo, removeTodo } = useTodoStore(
    useShallow((s) => ({
      toggleTodo: s.toggleTodo,
      removeTodo: s.removeTodo
    }))
  );

  const filtered = filter === 'all'
    ? todos
    : todos.filter(t => filter === 'done' ? t.done : !t.done);

  return (
    <ul>
      {filtered.map(todo => (
        <li key={todo.id}>
          <input
            type="checkbox"
            checked={todo.done}
            onChange={() => toggleTodo(todo.id)}
          />
          {todo.text}
          <button onClick={() => removeTodo(todo.id)}>×</button>
        </li>
      ))}
    </ul>
  );
}

**Derived data patterns:**

**1. Inline computation:**
const total = useStore((state) => state.items.reduce((sum, i) => sum + i.price, 0));

OK for cheap operations.

**2. useMemo:**
const items = useStore((s) => s.items);
const total = useMemo(
  () => items.reduce((sum, i) => sum + i.price, 0),
  [items]
);

Better for expensive computations.

**3. Computed in store:**
const useStore = create((set, get) => ({
  items: [],
  getTotal: () => get().items.reduce((sum, i) => sum + i.price, 0),
}));

// Usage
const total = useStore((s) => s.getTotal());
// But — called on each render, not memoized

**4. subscribeWithSelector + separate observable:**
For truly expensive derived data with caching.

**Accessing other actions:**

const useStore = create((set, get) => ({
  user: null,
  cart: [],

  login: async (credentials) => {
    const user = await auth.login(credentials);
    set({ user });
    get().loadCart();  // Call another action
  },

  loadCart: async () => {
    const { user } = get();
    if (!user) return;
    const cart = await fetch(\`/api/cart/\${user.id}\`);
    set({ cart });
  }
}));

**Slicing stores (advanced):**

Break large store into composable slices:

const createAuthSlice = (set, get) => ({
  user: null,
  login: async (credentials) => {
    const user = await loginApi(credentials);
    set({ user });
  },
  logout: () => set({ user: null }),
});

const createCartSlice = (set, get) => ({
  items: [],
  addItem: (item) => set((state) => ({
    items: [...state.items, item]
  })),
});

const useStore = create((...a) => ({
  ...createAuthSlice(...a),
  ...createCartSlice(...a),
}));

Modular, testable.

**Common mistakes:**

**1. New object in selector:**
useStore((s) => ({ a: s.a, b: s.b }))
// Re-renders always

Fix: useShallow or multiple selectors.

**2. Modifying state outside set():**
const state = useStore.getState();
state.count = 10; // mutation!

Fix: use set() or setState().

**3. Actions as inline functions:**
onClick={() => useStore.getState().increment()}
// fine actually

Better — select action:
const increment = useStore((s) => s.increment);
onClick={increment}

Stable reference.

**4. Not using set() correctly:**
set(state.count + 1); // not an object — ignored

Fix: set({ count: state.count + 1 })

**5. Overusing single store:**
Everything in one store = re-renders issue + testing hard.

Split by domain.

**Interview answer:**
"Zustand store create() function se bante hain — callback jo (set, get) accept kare aur state + actions wala object return kare. set() se state update — do variants: set({ count: 10 }) object merge karta hai existing state me (shallow), set((state) => ({ count: state.count + 1 })) function form previous state access deti hai. get() current state read karta hai actions ke andar. Component me useStore hook ko selector ke saath call karte hain — const count = useStore(state => state.count), component sirf is slice ke reference change pe re-render hoga. Multiple fields ke liye: either separate hook calls (preferred) ya object selector ke saath useShallow wrap (zustand/react/shallow) — bina shallow compare ke new object every call = re-render always. Actions: async bhi ho sakti hain — set({ loading: true }) → await fetch → set({ data, loading: false }). Advanced patterns: slicing — large store ko composable slices me break karo (createAuthSlice, createCartSlice merge karo), derived data inline cheap operations ke liye ya useMemo expensive ke liye. Common gotchas: new object in selector, state mutation outside set(), set() ko non-object pass karna, overusing single store (split by domain better)."`,
    example: `import { create } from 'zustand';

const useCounter = create((set) => ({
  value: 0,
  increment: () => set((s) => ({ value: s.value + 1 })),
  addBy: (n) => set((s) => ({ value: s.value + n })),
  reset: () => set({ value: 0 }),
}));

function Counter() {
  const value = useCounter((s) => s.value);                 // selected slice
  const { increment, reset } = useCounter();                // subscribes to all — avoid
  return (
    <>
      <button onClick={increment}>{value}</button>
      <button onClick={reset}>Reset</button>
    </>
  );
}`,
  },

  {
    question: "Selective subscriptions and performance",
    difficulty: 'Hard',
    answer: `Zustand's secret sauce is that components opt in to the minimum state they need. If a component selects (s) => s.count, it re-renders only when count changes by reference.

Pitfall: returning a new object from your selector re-renders on every store update because the reference is new. Use useShallow (or a custom equality check) to compare values instead of references.

Another pitfall: calling the hook without a selector subscribes to the entire store. For small stores this is fine; for larger ones it causes extra re-renders.

For heavy derived data, compute inside the selector (cheap) or use a memoized selector via useMemo with its dependencies — it mirrors reselect usage.`,
    hinglish: `Zustand ki key performance feature selective subscription hai — Redux-style but automatic. Interview me specifically "unnecessary re-renders kaise avoid karte ho" aata hai.

**Default behavior — selector-based subscription:**

const count = useStore((state) => state.count);

Zustand internally:
1. Component subscribes to store.
2. On any state change, selector runs.
3. Returned value compared with previous (===).
4. Equal → no re-render.
5. Not equal → component re-renders.

Result: component sirf tab re-render hota hai jab actually selected slice change karta hai.

**Comparison with Context:**

Context:
<MyContext.Provider value={{ count, user }}>

Any value change → ALL consumers re-render, even if only using count.

Zustand:
const count = useStore(s => s.count);
const user = useStore(s => s.user);

count change → only count users re-render.
user change → only user users re-render.
Granular!

**The new-object pitfall:**

**Common bug:**
const { count, user } = useStore((s) => ({
  count: s.count,
  user: s.user
}));

What happens:
1. Component mounts, selector runs, returns NEW object { count, user }.
2. Any store change — even unrelated — selector runs again.
3. Returns ANOTHER new object { count, user } (fresh reference).
4. Reference not equal (===) to previous.
5. Component re-renders.

Every store update = re-render. Defeats purpose.

**Fix 1 — Multiple selectors:**

const count = useStore((s) => s.count);
const user = useStore((s) => s.user);

Each returns primitive/stable reference.
Independent subscriptions.

**Fix 2 — useShallow:**

import { useShallow } from 'zustand/react/shallow';

const { count, user } = useStore(useShallow((s) => ({
  count: s.count,
  user: s.user
})));

useShallow wraps selector:
- Runs selector.
- Returns value.
- Compares with previous using shallow equality.
- Same keys + values = same reference (cached).
- Component only re-renders when any field changes.

**Fix 3 — Custom equalityFn (legacy):**

const { count, user } = useStore(
  (s) => ({ count: s.count, user: s.user }),
  shallow  // from 'zustand/shallow'
);

Older API — same purpose.

**No-selector pitfall:**

const everything = useStore();

Subscribes to entire store. Any change = re-render.

OK for very small stores. Risky for larger.

**Equality comparisons — details:**

Default: Object.is (same as ===, except NaN === NaN true, +0 !== -0).

Primitives — cheap, correct.
Objects/arrays — reference based (not deep).

**useShallow:**
Checks keys count same AND each value equal (Object.is per field).

{ a: 1, b: 2 } shallow equal { a: 1, b: 2 } — true (same keys, same values).
{ a: 1, b: 2 } shallow equal { a: 1, b: 3 } — false (b different).
{ nested: { x: 1 } } shallow equal { nested: { x: 1 } } — false (nested object different reference).

For deep structures — need custom:

const deepEqualFn = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const value = useStore(selector, deepEqualFn);

Expensive — use sparingly.

**Advanced patterns:**

**1. Memoized selectors:**

Selectors that filter/sort/transform:

const activeUsers = useStore((state) =>
  state.users.filter(u => u.active)
);

Problem: Every selector call creates new array. Returns new reference. Re-render always.

Fix with useShallow if single level:

const activeUsers = useStore(useShallow(
  (state) => state.users.filter(u => u.active)
));

Shallow checks items reference — if users array same reference, filter produces functionally equal arrays.

Hmm wait — useShallow compares top level. Arrays compared element-wise for shallow.

Let's be specific:

const activeUsers = useStore((state) =>
  state.users.filter(u => u.active)
);

If state.users unchanged (reference same):
- filter creates new array but with same elements.
- Default Object.is compares arrays — different references → re-render.
- useShallow compares arrays element by element — same elements → equal → no re-render.

useShallow works here because arrays have same elements.

**2. Computed in store:**

Keep derived data in store:

const useStore = create((set) => ({
  items: [],
  activeItems: [], // derived

  addItem: (item) => set((state) => ({
    items: [...state.items, item],
    activeItems: [...state.items, item].filter(i => i.active)
  }))
}));

Trade-off: updates everywhere derived data needs. Verbose.

**3. useMemo on selector output:**

const items = useStore((s) => s.items);
const activeItems = useMemo(
  () => items.filter(i => i.active),
  [items]
);

Component-level memo. Simple.

**4. Custom selector with equality:**

import { shallow } from 'zustand/shallow';

const slice = useStore(
  (s) => ({ a: s.a, b: s.b, c: s.c }),
  shallow
);

**Performance profiling:**

React DevTools:
1. Profile component renders.
2. See "Why did this render?" reason.
3. Props/state unchanged but re-render = selector issue.
4. Fix with proper selector.

**Common patterns:**

**1. Reading action — stable reference:**

Actions in Zustand are functions defined once, so references stable:

const addItem = useStore((s) => s.addItem);
// Same reference every render — safe in deps

Component re-render? Only if selector returns different ref. Since addItem reference stable, no re-render.

**2. Reading state + action together:**

const { count, increment } = useStore(
  useShallow((s) => ({ count: s.count, increment: s.increment }))
);

Shallow check — re-render only on count change (increment stable).

**3. Multiple components, same slice:**

Multiple components calling useStore((s) => s.count) — all subscribe to same slice. Store notifies only subscribed components on change.

**Advanced — subscribeWithSelector middleware:**

Fine-grained subscriptions outside React:

import { subscribeWithSelector } from 'zustand/middleware';

const useStore = create(
  subscribeWithSelector((set) => ({
    count: 0,
    user: null,
  }))
);

// Outside React
const unsub = useStore.subscribe(
  (state) => state.count,     // selector
  (count, prevCount) => {      // listener
    console.log('Count changed:', prevCount, '→', count);
  }
);

unsub(); // cleanup

**equalityFn in subscribe:**

useStore.subscribe(
  (state) => state.user,
  (user) => {},
  { equalityFn: (a, b) => a?.id === b?.id }
);

Only trigger when user id changes.

**Best practices summary:**

**1. Prefer multiple small selectors:**
Each returning primitive or stable reference.

**2. Use useShallow for object/array selections:**
When multiple fields needed.

**3. Compute derived outside selector (useMemo):**
For expensive operations.

**4. Keep selectors pure:**
No side effects, no API calls.

**5. Stable selector reference:**
Define selectors outside component or useCallback:

const selectCount = (state) => state.count;

function Component() {
  const count = useStore(selectCount); // stable
}

Otherwise selector recreated each render — stale closure concerns minimal.

**6. Split stores by domain:**
Smaller stores = fewer subscriptions = less overhead.

**Common anti-patterns:**

**1. Returning whole store:**
const state = useStore();

**2. Selecting multiple without shallow:**
const { a, b } = useStore(s => ({ a: s.a, b: s.b }));

**3. Expensive computation in selector:**
const result = useStore(s => heavyCalculation(s.data));
// Runs on every store change

**4. Mutating state outside set():**
const state = useStore.getState();
state.count++; // Zustand doesn't detect

**5. Not using useShallow for filter/map:**
Re-renders even when functionally equal.

**Performance comparison — Context vs Zustand:**

1000 components subscribed:
- Context: all re-render on any value change.
- Zustand with proper selectors: only affected components re-render.

Benchmarks show Zustand 10-100x better for frequently-updating state.

**Interview answer:**
"Zustand ka asli power selective subscription hai — component useStore(s => s.count) kare to sirf count ke reference change pe re-render hoga, other state changes affect nahi karti. Yeh Context se kaafi better hai jaha any value change pe sare consumers re-render hote hain. Common bug: selector me naya object return karne pe (useStore(s => ({ count: s.count, user: s.user }))) har update pe fresh reference milega — re-render hoga every update, defeating purpose. Teen fixes: (1) multiple separate hook calls (preferred — const count = useStore(s => s.count), const user = useStore(s => s.user)), (2) useShallow from zustand/react/shallow import karo aur selector wrap karo — shallow equality se cache hota hai, ya (3) legacy custom equalityFn pass karo (shallow from zustand/shallow). Bina selector ke useStore() call karna pure store subscribe karta hai — chhota store ok, bada store me unnecessary re-renders. Heavy derived values ke liye component me useMemo use karo ya selector ke andar cheap compute. Filter/map/sort me useShallow jaruri — arrays functionally equal ho sakti hain but new reference hoga. Advanced: subscribeWithSelector middleware se React ke bahar bhi precise selector + equalityFn pass kar sakte ho. Best practices: multiple small selectors, useShallow objects ke liye, computed in useMemo expensive ke liye, actions stable reference rakhte hain (one-time defined), selectors pure rakho (no side effects)."`,
    example: `import { useShallow } from 'zustand/react/shallow';

const useStore = create(() => ({ user: { name: 'A' }, theme: 'dark' }));

// multiple fields, shallow compare
const { user, theme } = useStore(useShallow((s) => ({ user: s.user, theme: s.theme })));`,
  },

  {
    question: "Persist middleware",
    difficulty: 'Medium',
    answer: `Zustand ships a persist middleware that saves your store to localStorage, AsyncStorage, SecureStorage or any custom storage. It restores state on app load (rehydration) and can version & migrate state across releases.

Options worth knowing:
name — the storage key.
storage — pick the backend (createJSONStorage(() => AsyncStorage)).
partialize — choose which parts of state to persist (never persist tokens or UI-only state).
version + migrate — upgrade persisted shape without breaking existing users.
onRehydrateStorage — hook into pre/post rehydration events.

The developer experience is similar to redux-persist, but with much less setup.`,
    hinglish: `Zustand ka persist middleware built-in state persistence deta hai — redux-persist jaisa but zero setup overhead. Interview me specifically "Zustand me state persist kaise karte ho" aata hai.

**Why persist?**

Default Zustand state memory me rehta hai:
- Page refresh — state gone.
- App close — state gone.
- Tab close — state gone.

Use cases:
- Shopping cart items.
- User authentication.
- Theme preferences.
- Language selection.
- Form draft data.
- Reading progress.

**Setup basics:**

import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

const useStore = create(
  persist(
    (set) => ({
      count: 0,
      increment: () => set((state) => ({ count: state.count + 1 })),
    }),
    {
      name: 'counter-storage',
      storage: createJSONStorage(() => localStorage),
    }
  )
);

That's it! State persisted automatically.

**How it works:**

1. App starts, store created.
2. Persist middleware reads storage (localStorage.getItem('counter-storage')).
3. If found, parses JSON and merges into state.
4. Every set() triggers save back to storage.
5. App resumes with previous state.

**Configuration options — complete:**

persist(stateCreator, {
  // Required
  name: 'my-store',                        // Storage key

  // Optional
  storage: createJSONStorage(() => localStorage),
  partialize: (state) => ({ user: state.user }),
  version: 1,
  migrate: (persistedState, version) => persistedState,
  onRehydrateStorage: (state) => (state, error) => {},
  skipHydration: false,
  merge: (persistedState, currentState) => merged,
})

**Storage backends:**

**1. Web — localStorage (default):**
import { createJSONStorage } from 'zustand/middleware';
storage: createJSONStorage(() => localStorage)

**2. Web — sessionStorage:**
storage: createJSONStorage(() => sessionStorage)
// Cleared on tab close

**3. React Native — AsyncStorage:**
import AsyncStorage from '@react-native-async-storage/async-storage';

storage: createJSONStorage(() => AsyncStorage)

**4. React Native — MMKV (faster):**
import { MMKV } from 'react-native-mmkv';

const mmkv = new MMKV();

const mmkvStorage = {
  getItem: (name) => mmkv.getString(name) ?? null,
  setItem: (name, value) => mmkv.set(name, value),
  removeItem: (name) => mmkv.delete(name),
};

storage: createJSONStorage(() => mmkvStorage)

~30x faster than AsyncStorage.

**5. Secure storage:**
Expo SecureStore adapter:

import * as SecureStore from 'expo-secure-store';

const secureStorage = {
  getItem: async (key) => await SecureStore.getItemAsync(key),
  setItem: async (key, value) => await SecureStore.setItemAsync(key, value),
  removeItem: async (key) => await SecureStore.deleteItemAsync(key),
};

storage: createJSONStorage(() => secureStorage)

For sensitive data (tokens, keys).

**6. IndexedDB:**
Custom adapter for larger storage:

// Using idb-keyval
import { get, set, del } from 'idb-keyval';

const idbStorage = {
  getItem: async (name) => {
    const value = await get(name);
    return value ?? null;
  },
  setItem: async (name, value) => {
    await set(name, value);
  },
  removeItem: async (name) => {
    await del(name);
  },
};

storage: createJSONStorage(() => idbStorage)

**7. Custom storage:**

storage: createJSONStorage(() => ({
  getItem: async (key) => { /* ... */ },
  setItem: async (key, value) => { /* ... */ },
  removeItem: async (key) => { /* ... */ },
}))

**partialize — which fields to persist:**

Only persist specific fields:

persist(
  (set) => ({
    user: null,
    token: null,
    uiTheme: 'light',
    tempFormData: {},
  }),
  {
    name: 'app-storage',
    partialize: (state) => ({
      user: state.user,
      uiTheme: state.uiTheme,
      // token NOT persisted (security)
      // tempFormData NOT persisted (transient)
    }),
  }
)

**What NOT to persist:**

**1. Sensitive data:**
- Passwords.
- API tokens.
- Credit card info.

localStorage accessible to XSS. Use SecureStore for tokens.

**2. UI transient state:**
- Modal open/closed.
- Current tab.
- Loading flags.

Transient state restoring looks weird (refresh → modal reopens).

**3. Server data:**
Refetch on load — stale data bad UX.

**4. Large data:**
LocalStorage limit ~5-10MB.

**Versioning + migrations:**

Critical for production:

persist(
  (set) => ({
    user: { name: '', email: '' }
  }),
  {
    name: 'user-store',
    version: 2,
    migrate: (persistedState, version) => {
      if (version === 0) {
        // v0 → v1: add email
        persistedState.user.email = '';
      }
      if (version === 1) {
        // v1 → v2: add phone
        persistedState.user.phone = '';
      }
      return persistedState;
    },
  }
)

Flow:
1. User has v0 state in storage.
2. App updated to v2.
3. Persist detects version 0 vs config version 2.
4. Runs migrate with persistedState + oldVersion.
5. New state matches v2 schema.

**Without versioning — potential crash:**

Component expects user.email → persisted v0 has no email → undefined.email crashes in template.

**onRehydrateStorage — lifecycle hook:**

persist(stateCreator, {
  name: 'app',
  onRehydrateStorage: (state) => {
    console.log('Rehydration starts');
    return (state, error) => {
      if (error) {
        console.error('Rehydration failed:', error);
      } else {
        console.log('Rehydration complete:', state);
      }
    };
  }
})

Useful for:
- Analytics (user session restored).
- Side effects after hydration.
- Error handling.

**skipHydration — manual control:**

persist(stateCreator, {
  name: 'app',
  skipHydration: true, // don't auto-hydrate
})

// Later, manually:
useStore.persist.rehydrate();

Use case: SSR — hydrate after mount.

**SSR considerations:**

localStorage not available in SSR. Pattern:

const useStore = create(
  persist(
    (set) => ({ count: 0 }),
    {
      name: 'counter',
      storage: createJSONStorage(() =>
        typeof window !== 'undefined' ? localStorage : null
      ),
      skipHydration: true,
    }
  )
);

// In component
useEffect(() => {
  useStore.persist.rehydrate();
}, []);

**merge — custom merge strategy:**

Default: persistedState overrides initial state.

Custom merge:
persist(stateCreator, {
  name: 'app',
  merge: (persistedState, currentState) => ({
    ...currentState,
    ...persistedState,
    // Custom logic
  }),
})

Deep merge, selective merge, etc.

**Clearing storage:**

**1. Programmatically:**
useStore.persist.clearStorage();

**2. Rehydrate from fresh:**
useStore.persist.rehydrate();

**3. localStorage directly:**
localStorage.removeItem('my-store');

**4. All storage:**
localStorage.clear();

**Checking hydration status:**

const hasHydrated = useStore.persist.hasHydrated();

Useful for loading UI:

function App() {
  const hasHydrated = useStore((s) => s._hasHydrated);

  if (!hasHydrated) return <Spinner />;
  return <Content />;
}

Set during onRehydrateStorage:
onRehydrateStorage: () => (state) => {
  state?.setHasHydrated(true);
}

**Comparison with redux-persist:**

| Feature | Zustand persist | redux-persist |
|---------|-----------------|---------------|
| Setup | ~5 lines | ~20 lines |
| Provider | No | Yes (PersistGate) |
| Versioning | Built-in | Built-in |
| Selective fields | partialize | whitelist/blacklist |
| Transforms | partialize + merge | transforms |
| Loading state | hasHydrated hook | PersistGate |
| Multiple stores | Natural (per-store) | Nested configs |

Zustand way simpler for most cases.

**Storage adapter examples:**

**Custom encrypted:**
import CryptoJS from 'crypto-js';

const encryptedStorage = {
  getItem: (key) => {
    const encrypted = localStorage.getItem(key);
    if (!encrypted) return null;
    const bytes = CryptoJS.AES.decrypt(encrypted, 'secret-key');
    return bytes.toString(CryptoJS.enc.Utf8);
  },
  setItem: (key, value) => {
    const encrypted = CryptoJS.AES.encrypt(value, 'secret-key').toString();
    localStorage.setItem(key, encrypted);
  },
  removeItem: (key) => localStorage.removeItem(key),
};

storage: createJSONStorage(() => encryptedStorage)

**With expiration:**
const expiringStorage = {
  getItem: (key) => {
    const data = localStorage.getItem(key);
    if (!data) return null;
    const parsed = JSON.parse(data);
    if (Date.now() > parsed.expires) {
      localStorage.removeItem(key);
      return null;
    }
    return JSON.stringify(parsed.value);
  },
  setItem: (key, value) => {
    const data = {
      value: JSON.parse(value),
      expires: Date.now() + 24 * 60 * 60 * 1000 // 24h
    };
    localStorage.setItem(key, JSON.stringify(data));
  },
  removeItem: (key) => localStorage.removeItem(key),
};

**Real-world store with persistence:**

interface UserStore {
  user: User | null;
  theme: 'light' | 'dark';
  language: string;
  preferences: Record<string, any>;

  setUser: (user: User | null) => void;
  setTheme: (theme: 'light' | 'dark') => void;
  logout: () => void;
}

const useUserStore = create<UserStore>()(
  persist(
    (set) => ({
      user: null,
      theme: 'light',
      language: 'en',
      preferences: {},

      setUser: (user) => set({ user }),
      setTheme: (theme) => set({ theme }),
      setLanguage: (language) => set({ language }),
      logout: () => set({ user: null, preferences: {} }),
    }),
    {
      name: 'user-storage',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        theme: state.theme,
        language: state.language,
        // user and preferences also persisted but could be excluded
      }),
      version: 1,
      migrate: (persistedState, version) => persistedState,
    }
  )
);

**Common gotchas:**

**1. Non-serializable values:**
Dates, Maps, Sets don't JSON serialize.

Fix: Transform in partialize or custom reviver.

**2. Mutations outside set():**
Persist only triggers on set().

Fix: Always use set().

**3. SSR errors:**
localStorage undefined in SSR.

Fix: Check window, skipHydration.

**4. Storage quota:**
LocalStorage 5-10MB limit.

Fix: IndexedDB for large data.

**5. Race conditions:**
Multiple tabs writing simultaneously.

Fix: Cross-tab sync via BroadcastChannel.

**Interview answer:**
"Zustand ka persist middleware state ko storage me save karta hai aur reload pe rehydrate automatically — redux-persist jaise lekin setup ~5 lines me ho jata hai. Setup: persist(stateCreator, config) se wrap karo. Config options: name (storage key), storage (createJSONStorage wrapper se — localStorage web me default, AsyncStorage React Native me, MMKV faster alternative, Expo SecureStore sensitive data ke liye, IndexedDB large data ke liye), partialize (kaunsi fields persist karni — security se tokens/credit cards exclude, UI transient state exclude), version + migrate (shape change ke liye critical production me — bina versioning old users ka app crash hoga), onRehydrateStorage (pre/post rehydration hook for analytics/side effects), skipHydration (SSR me manual control), merge (custom merge strategy). SSR considerations: typeof window check storage me, skipHydration + useEffect me manual rehydrate. Comparison redux-persist se: no Provider wrapping (PersistGate nahi chahiye), per-store natural (multiple stores — each own config), hasHydrated hook loading state ke liye. What NOT to persist: sensitive data (XSS risk in localStorage — SecureStore use), UI transient state (modals/tabs — refresh pe reopen weird), server data (refetch on load), large data (quota limit). Common gotchas: non-serializable values (Dates/Maps/Sets — custom reviver), SSR localStorage undefined (window check), storage quota (IndexedDB alternative), cross-tab races (BroadcastChannel sync)."`,
    example: `import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

const useAuth = create(
  persist(
    (set) => ({
      user: null,
      setUser: (u) => set({ user: u }),
      logout: () => set({ user: null }),
    }),
    {
      name: 'auth',
      storage: createJSONStorage(() => localStorage),
      partialize: (s) => ({ user: s.user }),        // don't persist tokens
      version: 1,
    }
  )
);`,
  },

  {
    question: "Middleware: immer, devtools, subscribeWithSelector",
    difficulty: 'Hard',
    answer: `Zustand's "middleware" are functions that wrap the store creator to add behaviour.

immer — write mutative-looking updates inside set((state) => { state.x = y }) and get safely immutable state. Great for deeply nested updates.

devtools — integrates with Redux DevTools. Each action name shows up in the panel, you can time-travel, and see state diffs.

subscribeWithSelector — adds a .subscribe method on the store that accepts a selector + equality function, so you can subscribe outside React to a specific slice with precise change detection.

combine — merges multiple objects into one store for a cleaner setup.

persist — covered separately for storage.

Compose middleware by nesting — persist(devtools(immer(storeCreator))).`,
    hinglish: `Zustand ka middleware system extensibility deta hai — specific features opt-in. Interview me specifically "Zustand ke middleware kya hain" aata hai advanced questions me.

**Middleware concept:**

Middleware = function jo store creator ko wrap karti hai aur extra features add karti hai.

Pattern:
const useStore = create(
  middlewareA(
    middlewareB(
      middlewareC(
        (set, get) => ({ ... state + actions ... })
      )
    )
  )
);

Each middleware wraps the next — outer runs first.

**Available middleware:**

1. **persist** — Storage persistence (covered separately).
2. **devtools** — Redux DevTools integration.
3. **immer** — Mutation-style updates.
4. **subscribeWithSelector** — Fine-grained outside-React subscriptions.
5. **combine** — Merge state objects cleanly.
6. **redux** — Redux-like dispatch style (less common).

**immer middleware:**

**Problem:**

Nested state updates painful without Immer:

const useStore = create((set) => ({
  user: {
    profile: {
      address: {
        city: 'Mumbai',
        pincode: '400001'
      }
    }
  },
  updateCity: (newCity) => set((state) => ({
    user: {
      ...state.user,
      profile: {
        ...state.user.profile,
        address: {
          ...state.user.profile.address,
          city: newCity
        }
      }
    }
  }))
}));

Verbose, error-prone.

**Solution — immer:**

import { immer } from 'zustand/middleware/immer';

const useStore = create(immer((set) => ({
  user: {
    profile: {
      address: {
        city: 'Mumbai',
        pincode: '400001'
      }
    }
  },
  updateCity: (newCity) => set((state) => {
    state.user.profile.address.city = newCity; // mutation-style!
  })
})));

**How immer works:**

1. State passed as draft (Proxy-wrapped).
2. Mutations tracked via proxy.
3. Immer produces new immutable state with changes.
4. Original state untouched.

Benefits:
- Readable nested updates.
- Natural array operations (push, splice, sort).
- Still produces immutable state.

**Array operations with immer:**

Without immer:
addItem: (item) => set((state) => ({
  items: [...state.items, item]
})),
removeItem: (id) => set((state) => ({
  items: state.items.filter(i => i.id !== id)
})),
reorderItems: (startIndex, endIndex) => set((state) => {
  const result = [...state.items];
  const [removed] = result.splice(startIndex, 1);
  result.splice(endIndex, 0, removed);
  return { items: result };
})

With immer:
addItem: (item) => set((state) => {
  state.items.push(item);
}),
removeItem: (id) => set((state) => {
  const index = state.items.findIndex(i => i.id === id);
  if (index > -1) state.items.splice(index, 1);
}),
reorderItems: (startIndex, endIndex) => set((state) => {
  const [removed] = state.items.splice(startIndex, 1);
  state.items.splice(endIndex, 0, removed);
})

**When to use immer:**

Yes:
- Deeply nested state.
- Complex array operations.
- Team prefers mutation syntax.

No:
- Flat state structure.
- Simple updates.
- Bundle size critical (~5KB).
- Need maximum performance.

**devtools middleware:**

Redux DevTools browser extension integration:

import { devtools } from 'zustand/middleware';

const useStore = create(
  devtools(
    (set) => ({
      count: 0,
      increment: () => set((state) => ({ count: state.count + 1 })),
    }),
    { name: 'CounterStore' }
  )
);

In browser:
1. Install Redux DevTools extension.
2. Open browser devtools.
3. "Redux" tab.
4. See actions, state diffs, time travel.

**Action names:**

Default action name: "anonymous".

Named actions:
increment: () => set(
  (state) => ({ count: state.count + 1 }),
  false,       // Replace flag (false = merge)
  'increment'  // Action name
),

Better DevTools visibility.

**With Immer:**
increment: () => set(
  (state) => { state.count += 1 },
  false,
  'increment'
),

**Dev-only:**

const useStore = create(
  devtools(
    stateCreator,
    {
      name: 'MyStore',
      enabled: process.env.NODE_ENV === 'development'
    }
  )
);

Production — devtools disabled.

**Features:**
- Action log.
- State diff.
- Time-travel (replay actions).
- Export/import state.
- Multiple stores (different names).

**subscribeWithSelector middleware:**

**Default subscribe:**

useStore.subscribe((state) => {
  console.log('State changed:', state);
});

Called on EVERY store change. Any slice.

**With subscribeWithSelector:**

import { subscribeWithSelector } from 'zustand/middleware';

const useStore = create(
  subscribeWithSelector((set) => ({
    user: null,
    theme: 'light',
    setUser: (user) => set({ user }),
  }))
);

// Enhanced subscribe
const unsub = useStore.subscribe(
  (state) => state.user,              // Selector
  (user, prevUser) => {                 // Listener
    console.log('User changed:', prevUser, '→', user);
    analytics.identify(user?.id);
  },
  {
    equalityFn: (a, b) => a?.id === b?.id, // Custom equality
    fireImmediately: false,              // Call listener on subscribe
  }
);

unsub(); // cleanup

**Use cases:**
- Analytics (user changes).
- WebSocket connections (connect/disconnect based on state).
- Side effects (notification on specific state change).
- Integration with non-React code.

**combine middleware:**

Merges multiple objects into one store:

import { combine } from 'zustand/middleware';

const useStore = create(
  combine(
    // Initial state
    { count: 0, user: null },
    // Actions (receives set, get)
    (set, get) => ({
      increment: () => set((state) => ({ count: state.count + 1 })),
      setUser: (user) => set({ user }),
    })
  )
);

Benefits:
- TypeScript inference cleaner.
- Separates state from actions.
- Less repetitive.

**Multi-middleware composition:**

Multiple middleware wrapping:

const useStore = create(
  persist(
    devtools(
      immer(
        (set, get) => ({
          user: { name: '', address: {} },
          setUser: (user) => set((state) => {
            state.user = user;
          }),
        })
      ),
      { name: 'UserStore' }
    ),
    {
      name: 'user-storage',
      storage: createJSONStorage(() => localStorage),
    }
  )
);

Order matters:
- persist outermost (observes all changes).
- devtools in middle (logs action names).
- immer innermost (operates on raw set).

**TypeScript with middleware:**

interface State {
  user: User | null;
  setUser: (user: User | null) => void;
}

const useStore = create<State>()(
  persist(
    devtools(
      immer((set) => ({
        user: null,
        setUser: (user) => set((state) => {
          state.user = user;
        }),
      })),
      { name: 'UserStore' }
    ),
    {
      name: 'user-storage',
    }
  )
);

Note: create<State>() — currying for TS.

**Custom middleware:**

Write your own:

const loggerMiddleware = (config) => (set, get, api) =>
  config(
    (args) => {
      console.log('State before:', get());
      set(args);
      console.log('State after:', get());
    },
    get,
    api
  );

const useStore = create(
  loggerMiddleware((set) => ({
    count: 0,
    increment: () => set((state) => ({ count: state.count + 1 })),
  }))
);

Intercept every set() call.

**Real-world examples:**

**1. Auth store with all middleware:**

const useAuth = create()(
  devtools(
    persist(
      immer((set, get) => ({
        user: null,
        token: null,

        login: async (credentials) => {
          const { user, token } = await api.login(credentials);
          set((state) => {
            state.user = user;
            state.token = token;
          }, false, 'login');
        },

        logout: () => set((state) => {
          state.user = null;
          state.token = null;
        }, false, 'logout'),
      })),
      {
        name: 'auth-storage',
        partialize: (state) => ({ user: state.user }), // don't persist token
      }
    ),
    { name: 'AuthStore' }
  )
);

**2. Todo store with all middleware:**

const useTodos = create()(
  devtools(
    persist(
      immer((set) => ({
        todos: [],

        addTodo: (text) => set((state) => {
          state.todos.push({
            id: Date.now(),
            text,
            done: false,
            createdAt: new Date().toISOString()
          });
        }, false, 'addTodo'),

        toggleTodo: (id) => set((state) => {
          const todo = state.todos.find(t => t.id === id);
          if (todo) todo.done = !todo.done;
        }, false, 'toggleTodo'),

        removeTodo: (id) => set((state) => {
          state.todos = state.todos.filter(t => t.id !== id);
        }, false, 'removeTodo'),
      })),
      {
        name: 'todos-storage',
        version: 1,
      }
    ),
    { name: 'TodosStore' }
  )
);

**3. WebSocket with subscribeWithSelector:**

const useStore = create(
  subscribeWithSelector((set) => ({
    userId: null,
    messages: [],
    addMessage: (msg) => set((state) => ({
      messages: [...state.messages, msg]
    })),
  }))
);

// WebSocket management outside React
let ws = null;

useStore.subscribe(
  (state) => state.userId,
  (userId) => {
    if (ws) {
      ws.close();
      ws = null;
    }
    if (userId) {
      ws = new WebSocket(\`wss://chat.example.com?user=\${userId}\`);
      ws.onmessage = (event) => {
        useStore.getState().addMessage(JSON.parse(event.data));
      };
    }
  }
);

**Common mistakes:**

**1. Wrong middleware order:**
persist before devtools — devtools miss persist actions.

Rule: persist outermost usually.

**2. Immer mutations outside set:**
const state = useStore.getState();
state.user.name = 'X'; // Not tracked!

Fix: use set((state) => { state.user.name = 'X' })

**3. Not naming actions in devtools:**
All show as "anonymous".

Fix: Third arg to set().

**4. Enabling devtools in production:**
Performance overhead.

Fix: enabled flag.

**5. Over-using immer:**
Simple flat state doesn't need it. Just use spread.

**Interview answer:**
"Zustand middleware functions store creator ko wrap karti hain extra features add karne ke liye. Main middleware: (1) immer — write mutative-looking updates inside set((state) => { state.x = y }) — safely immutable state produce karta hai, deeply nested updates aur array operations (push, splice) ke liye great; (2) devtools — Redux DevTools extension me integrate karta hai, actions me named labels (third arg to set()), state diffs, time travel, export/import state; (3) subscribeWithSelector — store.subscribe me selector + equalityFn + options (fireImmediately) pass karne ki ability deta hai React ke bahar precise listening ke liye — analytics, WebSocket connections, side effects; (4) combine — separate initial state aur actions objects clean TypeScript inference ke liye; (5) persist — storage persistence (separately covered). Compose via nested wrapping: order matters — persist outermost (observe all), devtools middle (log actions), immer innermost (raw set). TypeScript: create<State>() currying. Custom middleware bhi write kar sakte ho — config => (set, get, api) => config(wrappedSet, get, api) pattern — intercept set() calls for logging, validation, analytics. Dev-only enabling: process.env.NODE_ENV === 'development' check devtools me."`,
    example: `import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';
import { devtools } from 'zustand/middleware';

const useTodos = create(
  devtools(
    immer((set) => ({
      list: [],
      add: (t) => set((s) => { s.list.push(t); }),
      toggle: (id) => set((s) => {
        const t = s.list.find(x => x.id === id);
        if (t) t.done = !t.done;
      }),
    })),
    { name: 'todos' }
  )
);`,
  },

  {
    question: "Zustand vs Redux vs Context",
    difficulty: 'Medium',
    answer: `Decision guide based on real project trade-offs:

Context — great when you need to pass a few values deep down. Cheap to start, but re-renders every consumer on any value change, so it struggles for frequently updating state.

Zustand — small, no provider, slice-based subscriptions. Perfect for medium-size apps and feature-level stores. Fast to set up and low on ceremony. Supports middleware for persist, devtools, immer.

Redux Toolkit — opinionated, excellent devtools, strong patterns at scale, RTK Query for API data. Heavier setup, more boilerplate even with RTK. Best when teams are large, state is complex, or you need consistent architecture.

My rule of thumb:
- 1-3 global values → Context.
- Feature-level or app-wide state, medium complexity → Zustand.
- Large app with many developers, complex async, API caching → Redux Toolkit + RTK Query.`,
    hinglish: `State management tool choice interview me kaafi common question hai. Teen popular options ka detailed comparison important hai — Context API, Zustand, Redux Toolkit.

**Context API — React built-in:**

**Overview:**
React ka built-in solution. Component tree me data pass karne ke liye without prop drilling.

**Setup:**
import { createContext, useContext, useState } from 'react';

const ThemeContext = createContext();

function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('light');
  const [user, setUser] = useState(null);

  return (
    <ThemeContext.Provider value={{ theme, setTheme, user, setUser }}>
      {children}
    </ThemeContext.Provider>
  );
}

**Usage:**
function MyComponent() {
  const { theme } = useContext(ThemeContext);
  return <div className={theme}>...</div>;
}

**Pros:**
- Zero dependencies — React built-in.
- Simple mental model.
- No learning curve.
- Multiple contexts easy.
- SSR friendly.

**Cons:**
- **Every consumer re-renders on any value change.**
- No fine-grained subscriptions.
- No devtools.
- Verbose boilerplate at scale.
- No middleware.

**Best for:**
- 1-3 global values (theme, locale, auth).
- Low-frequency updates.
- Small to medium apps.

**Pitfall — frequent updates:**

<ThemeContext.Provider value={{ theme, user, cart, notifications }}>

Theme changes → consumers using cart re-render too. Waste!

Fix — split contexts:
<ThemeContext.Provider value={theme}>
<UserContext.Provider value={user}>
<CartContext.Provider value={cart}>

But still: any value change in a context = all its consumers re-render.

**Zustand — minimalist external store:**

**Overview:**
~1KB library. Store outside React tree.

**Setup:**
import { create } from 'zustand';

const useStore = create((set) => ({
  theme: 'light',
  user: null,
  cart: [],

  setTheme: (theme) => set({ theme }),
  setUser: (user) => set({ user }),
  addToCart: (item) => set((state) => ({
    cart: [...state.cart, item]
  })),
}));

**Usage:**
function MyComponent() {
  const theme = useStore((state) => state.theme);
  return <div className={theme}>...</div>;
}

**Pros:**
- Tiny bundle (~1KB).
- Minimal boilerplate.
- Selective subscriptions (automatic performance).
- No Provider wrapping.
- Store outside React — accessible anywhere.
- TypeScript friendly.
- Middleware: persist, devtools, immer.
- Multiple stores per domain.

**Cons:**
- Less enforced structure.
- Smaller ecosystem than Redux.
- Less common in enterprise.

**Best for:**
- Medium apps.
- Feature-level stores.
- Fast prototyping.
- Teams finding Redux too ceremonial.

**Redux Toolkit (RTK) — structured powerhouse:**

**Overview:**
Industry standard with strong patterns and ecosystem.

**Setup:**
// store.js
import { configureStore } from '@reduxjs/toolkit';
import themeReducer from './themeSlice';
import userReducer from './userSlice';
import cartReducer from './cartSlice';

export const store = configureStore({
  reducer: {
    theme: themeReducer,
    user: userReducer,
    cart: cartReducer,
  },
});

// themeSlice.js
import { createSlice } from '@reduxjs/toolkit';

export const themeSlice = createSlice({
  name: 'theme',
  initialState: { value: 'light' },
  reducers: {
    setTheme: (state, action) => {
      state.value = action.payload;
    },
  },
});

export const { setTheme } = themeSlice.actions;
export default themeSlice.reducer;

// App.jsx
import { Provider } from 'react-redux';
<Provider store={store}>
  <App />
</Provider>

**Usage:**
function MyComponent() {
  const theme = useSelector((state) => state.theme.value);
  const dispatch = useDispatch();

  return <div className={theme}>
    <button onClick={() => dispatch(setTheme('dark'))}>...</button>
  </div>;
}

**Pros:**
- Strong patterns + conventions.
- Powerful Redux DevTools (time-travel).
- Mature ecosystem (persist, saga, RTK Query).
- Framework-agnostic.
- Strong TypeScript integration.
- RTK Query for API data.
- Scales to large apps.

**Cons:**
- More boilerplate (even RTK).
- Steeper learning curve.
- Can feel ceremonial.
- Bundle size (~20KB + react-redux).

**Best for:**
- Large enterprise apps.
- Complex state interactions.
- Teams wanting structure.
- Server state via RTK Query.
- Many developers.

**Detailed comparison table:**

| Feature | Context | Zustand | Redux RTK |
|---------|---------|---------|-----------|
| Bundle size | 0 | ~1KB | ~20KB |
| Provider needed | Yes | No | Yes |
| Boilerplate | Low-Medium | Minimal | Medium |
| Selective re-render | No | Yes | Yes |
| DevTools | None | Yes (RT) | Yes (native) |
| Time travel | No | Via middleware | Yes |
| Middleware | No | Yes | Yes |
| Server state | Manual | Manual | RTK Query |
| Async actions | Manual | Natural | createAsyncThunk |
| Learning curve | Low | Low | Medium-High |
| TypeScript | OK | Great | Great |
| Normalization | Manual | Manual | createEntityAdapter |
| Persistence | Manual | Built-in | redux-persist |
| Community | Huge | Growing | Huge |
| Enterprise | Low | Medium | High |
| Best for | Theme/auth | Medium apps | Large apps |

**Decision framework:**

**Context fits:**
- 1-3 global values that rarely change.
- Theme / locale / auth user.
- Feature flags.
- Small app.

**Zustand fits:**
- Need slice subscriptions.
- Medium app growing.
- Want minimal boilerplate.
- Feature-level or domain stores.
- Fast iteration.
- Don't need enterprise features.

**Redux RTK fits:**
- Large app.
- Many developers.
- Need strong conventions.
- Powerful devtools critical.
- Server state via RTK Query.
- Time-travel debugging.
- Complex state interactions.

**Example scenarios:**

**1. Blog site:**
- Theme → Context.
- Blog posts → React Query / RTK Query.
- Author profile → Context.

Overkill: Redux.

**2. E-commerce:**
- Products → RTK Query (server data).
- Cart → Zustand (client state).
- User → Zustand or Context.
- Order history → RTK Query.

Redux okay if large team.

**3. Dashboard with real-time analytics:**
- Live data → RTK Query with websockets.
- Filters → Redux slice.
- User preferences → Redux Persist.
- UI state → local useState.

Redux RTK fits.

**4. Social media app:**
- Feed → RTK Query (infinite scroll).
- User → Redux slice.
- Notifications → Redux slice.
- Current post composer → useState.
- Theme → Context.

Redux fits — complex.

**5. Todo app (prototype):**
- Todos → Zustand.
- Theme → useState in root.

Overkill: Redux.

**6. Admin panel:**
- Entity CRUD → RTK Query (heavy caching).
- Form state → react-hook-form.
- UI state → Zustand or Redux.

Redux RTK Query shines.

**Hybrid approaches — common:**

Most real apps use multiple:

1. **useState** — Local component state.
2. **Context** — Theme, auth user (slow-changing).
3. **Zustand/Redux** — Complex shared state.
4. **TanStack Query / RTK Query** — Server state.
5. **URL state** — Filters, pagination.
6. **react-hook-form** — Forms.

**Modern stack 2024-2025:**

**Small apps:**
- useState + Context + TanStack Query.

**Medium apps:**
- Zustand (client) + TanStack Query (server) + Context (theme/auth).

**Large apps:**
- Redux RTK + RTK Query + Context (theme).

**Server-first apps (Remix, Next.js App Router):**
- Server components + minimal client state.
- Server state fetched in server components.
- Client state Zustand or Redux.

**Migration paths:**

**Context → Zustand:**
Easy — swap useContext for useStore.

**Zustand → Redux:**
More work — convert state/actions to slices.

**Redux → Zustand:**
Simplification — collapse slices into stores.

**Common mistakes:**

**1. Over-engineering:**
Simple counter with Redux = overkill.

Start with useState, grow.

**2. Under-engineering:**
50 contexts across huge app = tangled.

Switch to Zustand/Redux.

**3. Mixing patterns awkwardly:**
Same data in Context AND Redux = sync hell.

Pick one per domain.

**4. Server state in Redux slices:**
Modern apps: RTK Query / React Query.

Don't write thunks for simple CRUD.

**5. Choosing based on hype:**
"Zustand is cool, let's use it" but team knows Redux.

Pick for team + app context.

**Team considerations:**

**Small team / solo dev:**
Zustand — fast, less ceremony.

**Large team / multiple seniority:**
Redux — conventions prevent chaos.

**Mixed React Native + Web:**
Both Zustand + Redux work for both.

**Interview answer:**
"Decision guide teen options ke beech: Context API (0 bundle, React built-in) — 1-3 global values rarely-changing ke liye perfect (theme, locale, auth user); caveat yeh hai ki har value change pe saare consumers re-render — frequently updating state ke liye nahi. Zustand (~1KB) — minimalist, no Provider, slice-based subscriptions automatic (component sirf selected slice change pe re-render — Context se behtar), middleware ecosystem (persist, devtools, immer). Medium apps ka sweet spot — jaha useState small pad raha hai aur Redux heavy lag raha hai; feature-level domain stores encourage karta hai. Redux Toolkit (~20KB) — strong patterns + conventions, powerful native DevTools (time-travel debugging), mature ecosystem (persist, saga, RTK Query), framework-agnostic, large teams me conventions enforce karta hai, RTK Query server state ke liye excellent. Decision rule: 1-3 values (theme, auth) → Context; medium app/feature-level → Zustand; bada app/complex async/multiple devs → Redux RTK + RTK Query. Hybrid common: most real apps multiple use karte hain — useState local, Context slow-changing globals, Zustand/Redux complex shared, TanStack Query/RTK Query server state, react-hook-form forms, URL state filters. Scaling path: useState + Context se start, grow pe Zustand add, scale pe Redux. Team considerations: solo/small team → Zustand (less ceremony), large team → Redux (prevents chaos via conventions)."`,
  },

  {
    question: "Using Zustand outside React",
    difficulty: 'Medium',
    answer: `Because the Zustand store lives outside React, you can read and update it from anywhere — effectively a shared observable.

Use getState() to read, setState() to update, and subscribe() to react to changes.

This is handy for integrations that are not components — analytics, socket handlers, navigation side effects, utility modules that trigger global state.

With subscribeWithSelector middleware, subscribe can accept a selector and equality function so you only react to the slice you care about.`,
    hinglish: `Zustand ki unique feature — store React ke bahar bhi full-fledged use ho sakta hai. Redux me bhi possible but Zustand me more natural. Interview me specifically "Zustand ka external access advantage kya hai" aata hai.

**Store = React-independent observable:**

Zustand store React tree ke bahar live karta hai:
- No Provider wrapping.
- Just an object with methods.
- Importable in any module.

const useStore = create((set) => ({ ... }));
// useStore is both:
// 1. React hook
// 2. Object with methods

**Methods available:**

**1. getState() — read current state:**

const currentState = useStore.getState();
console.log(currentState.user); // read

**2. setState() — update state:**

// Object merge
useStore.setState({ user: { id: 1 } });

// Function form
useStore.setState((state) => ({
  count: state.count + 1
}));

// Replace (not merge)
useStore.setState({ user: null, count: 0 }, true);

**3. subscribe() — listen to changes:**

const unsub = useStore.subscribe((state, prevState) => {
  console.log('State changed');
});

// Later cleanup
unsub();

**4. destroy() — cleanup (manual):**

useStore.destroy();

Rarely needed.

**Use cases — outside React:**

**1. Analytics integration:**

// analytics.js
import { useStore } from './store';

export function trackPageView(url) {
  const user = useStore.getState().user;
  analytics.track('page_view', {
    url,
    userId: user?.id,
  });
}

Access store from utility module. No component needed.

**2. API client:**

// api.js
import { useStore } from './store';

export const apiClient = axios.create({
  baseURL: '/api',
});

apiClient.interceptors.request.use((config) => {
  const token = useStore.getState().token;
  if (token) {
    config.headers.Authorization = \`Bearer \${token}\`;
  }
  return config;
});

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      useStore.getState().logout();
    }
    return Promise.reject(error);
  }
);

Auth logic in API layer without React.

**3. WebSocket handler:**

// websocket.js
import { useStore } from './store';

let ws = null;

export function connectWebSocket() {
  const user = useStore.getState().user;
  if (!user) return;

  ws = new WebSocket(\`wss://chat.example.com?user=\${user.id}\`);

  ws.onmessage = (event) => {
    const msg = JSON.parse(event.data);
    useStore.getState().addMessage(msg);
  };

  ws.onclose = () => {
    useStore.setState({ connected: false });
  };
}

export function disconnectWebSocket() {
  ws?.close();
  ws = null;
}

React-free WebSocket management.

**4. Navigation side effects:**

// navigation.js
import { useStore } from './store';

export function navigate(to) {
  // Reset some state on navigation
  useStore.setState({
    tempFormData: {},
    activeModal: null,
  });

  history.push(to);
}

Side effects coupled with navigation.

**5. Service worker / Web worker:**

Workers me React nahi — but store accessible agar main thread se postMessage via sync kiya.

**6. Testing utilities:**

// test-utils.js
import { useStore } from './store';

export function resetStore() {
  useStore.setState(initialState, true); // replace entirely
}

export function setupUser(user) {
  useStore.setState({ user, token: 'test-token' });
}

Test setup/teardown.

**7. Reactivity to external events:**

Subscribe to external events, update store:

// online-status.js
import { useStore } from './store';

window.addEventListener('online', () => {
  useStore.setState({ online: true });
});

window.addEventListener('offline', () => {
  useStore.setState({ online: false });
});

**subscribe() variants:**

**Basic subscribe — all changes:**

const unsub = useStore.subscribe(
  (state, prevState) => {
    console.log('Changed');
  }
);

Called on every store update.

**subscribeWithSelector — fine-grained:**

import { subscribeWithSelector } from 'zustand/middleware';

const useStore = create(
  subscribeWithSelector((set) => ({
    user: null,
    theme: 'light',
  }))
);

// Only fires when user changes
const unsub = useStore.subscribe(
  (state) => state.user,       // selector
  (user, prevUser) => {          // listener
    console.log('User changed');
  }
);

**With options:**

useStore.subscribe(
  (state) => state.count,
  (count, prevCount) => {
    console.log('Count:', prevCount, '→', count);
  },
  {
    equalityFn: Object.is,    // default
    fireImmediately: true,     // call once on subscribe
  }
);

**fireImmediately:**
useful for initial setup:

useStore.subscribe(
  (state) => state.user,
  (user) => {
    if (user) initializeAnalytics(user);
  },
  { fireImmediately: true } // run with current user on subscribe
);

**Custom equality — skip equal values:**

useStore.subscribe(
  (state) => state.user,
  (user) => {},
  {
    equalityFn: (a, b) => a?.id === b?.id // only id matters
  }
);

User object updated but same id → no fire.

**Real-world example — complete integration:**

// store.js
import { create } from 'zustand';
import { persist, subscribeWithSelector } from 'zustand/middleware';

export const useStore = create(
  subscribeWithSelector(
    persist(
      (set) => ({
        user: null,
        token: null,
        theme: 'light',

        login: async (credentials) => {
          const { user, token } = await api.login(credentials);
          set({ user, token });
        },

        logout: () => set({ user: null, token: null }),
      }),
      { name: 'app-storage' }
    )
  )
);

// api.js
import axios from 'axios';
import { useStore } from './store';

export const api = axios.create();

api.interceptors.request.use((config) => {
  const { token } = useStore.getState();
  if (token) {
    config.headers.Authorization = \`Bearer \${token}\`;
  }
  return config;
});

// Token refresh logic
useStore.subscribe(
  (state) => state.user,
  (user) => {
    if (user) {
      // Start refresh timer
      refreshTimer = setInterval(() => {
        refreshToken();
      }, 15 * 60 * 1000);
    } else {
      // Clear timer
      clearInterval(refreshTimer);
    }
  }
);

// analytics.js
import { useStore } from './store';

useStore.subscribe(
  (state) => state.user,
  (user, prevUser) => {
    if (!prevUser && user) {
      analytics.identify(user.id, {
        email: user.email,
        name: user.name
      });
      analytics.track('user_login');
    }
    if (prevUser && !user) {
      analytics.track('user_logout');
      analytics.reset();
    }
  }
);

// theme-system.js
import { useStore } from './store';

useStore.subscribe(
  (state) => state.theme,
  (theme) => {
    document.documentElement.setAttribute('data-theme', theme);
    document.documentElement.classList.toggle('dark', theme === 'dark');
  },
  { fireImmediately: true }
);

All React-free integrations.

**Comparison with Redux:**

Redux also supports external access:

store.getState(); // same
store.dispatch({ type: 'ACTION' }); // dispatch
store.subscribe(() => {}); // subscribe

But:
- Zustand: store.setState() directly.
- Redux: Must dispatch actions through reducers.

Zustand simpler for external code.

**Performance considerations:**

**1. Avoid getState in render:**

// BAD
function Component() {
  const user = useStore.getState().user; // doesn't subscribe!
  return <div>{user.name}</div>;
}

Fix:
function Component() {
  const user = useStore((s) => s.user); // subscribes
  return <div>{user.name}</div>;
}

getState for non-render contexts only.

**2. Subscribe sparingly:**

Too many subscriptions = overhead.

Prefer React's useEffect for in-component subscriptions.

**3. Cleanup subscriptions:**

Always return unsub from listeners:

useEffect(() => {
  const unsub = useStore.subscribe(/* ... */);
  return unsub;
}, []);

Memory leak otherwise.

**Factory pattern — testable stores:**

For better testing/SSR:

// store.js
import { create } from 'zustand';

export const createCounterStore = (initialState = { count: 0 }) =>
  create((set) => ({
    ...initialState,
    increment: () => set((state) => ({ count: state.count + 1 })),
  }));

// production
export const counterStore = createCounterStore();

// tests
describe('counter', () => {
  it('increments', () => {
    const store = createCounterStore();
    store.getState().increment();
    expect(store.getState().count).toBe(1);
  });
});

Each test fresh store, no contamination.

**React Context + Zustand factory:**

// counter-context.jsx
import { createContext, useContext, useRef } from 'react';
import { createCounterStore } from './counter-store';

const CounterContext = createContext();

export function CounterProvider({ children }) {
  const storeRef = useRef();
  if (!storeRef.current) {
    storeRef.current = createCounterStore();
  }

  return (
    <CounterContext.Provider value={storeRef.current}>
      {children}
    </CounterContext.Provider>
  );
}

export function useCounter(selector) {
  const store = useContext(CounterContext);
  return useStore(store, selector);
}

Multiple instances possible.

**Common mistakes:**

**1. Not unsubscribing:**
Memory leak.

Fix: Always cleanup.

**2. getState in render:**
Doesn't subscribe to updates.

Fix: useStore(selector).

**3. Mutating state:**
useStore.getState().user.name = 'X';

Doesn't trigger subscribers.

Fix: useStore.setState({ user: { ...currentUser, name: 'X' } }).

**4. Side effects in reducers:**
setState shouldn't call APIs directly.

Fix: Define as action method using set().

**5. Over-using external access:**
Component-specific state me external access overkill.

Keep React-side when possible.

**Interview answer:**
"Zustand store React ke bahar bhi usable hai — ye library ki unique feature hai. Methods: useStore.getState() current state read karta hai, useStore.setState({...}) ya setState(fn) state update karta hai (merge by default, second arg true se replace), useStore.subscribe(listener) store changes pe listen karta hai aur unsub function return karta hai. subscribeWithSelector middleware se subscribe me selector + listener + options (equalityFn, fireImmediately) pass kar sakte ho — React ke bahar fine-grained reactivity. Real-world use cases: analytics (user changes pe track calls), API client (axios interceptors me token attach, 401 pe logout), WebSocket handlers (user state change pe connect/disconnect), navigation side effects (route change pe state reset), service workers (background sync), testing utilities (resetStore, setupUser), external event reactivity (online/offline listeners → store update). Factory pattern recommended for testing and SSR — createStore() function export karo instead of singleton, root me instantiate, tests me fresh store har bar. Comparison Redux se: Redux bhi external access support karta hai (store.getState/dispatch/subscribe) but Zustand me setState direct hai — no dispatch through reducers — simpler for external code. Common gotchas: getState() component render me mat use karo (subscribe nahi karta — useStore(selector) use karo), always unsubscribe (memory leak), state mutation outside set() subscribers nahi trigger karta."`,
    example: `// outside React
const state = useAuth.getState();
useAuth.setState({ user: { id: 1 } });

const unsub = useAuth.subscribe(
  (s) => s.user,                                   // selector
  (user) => analytics.identify(user?.id),         // listener
  { equalityFn: Object.is }
);
// later
unsub();`,
  },

  {
    question: "Testing Zustand stores",
    difficulty: 'Medium',
    answer: `Because Zustand stores are plain objects/functions, testing is straightforward.

For actions, call them via setState or the exposed action and assert on getState(). You can also reset the store between tests by setting initial state again or by exporting a factory function so each test gets a fresh store.

For components, since hooks just call useStore(selector), standard React Testing Library works. You can swap in a test store if you use the factory pattern.

Tip: instead of exporting a singleton store, export a createStore() factory and build the store in your app root. This makes testing and SSR cleaner.`,
    hinglish: `Zustand ki testability simple hai — no Provider setup, plain functions, direct access. Interview me specifically "Zustand stores kaise test karte ho" aata hai.

**Why Zustand is easy to test:**

- No Provider wrapper needed.
- Store is just an object with methods.
- Hooks are predictable.
- Direct state manipulation via setState.

**Basic store testing:**

// counterStore.js
import { create } from 'zustand';

export const useCounter = create((set) => ({
  value: 0,
  increment: () => set((state) => ({ value: state.value + 1 })),
  decrement: () => set((state) => ({ value: state.value - 1 })),
  reset: () => set({ value: 0 }),
}));

**Test file:**
// counterStore.test.js
import { useCounter } from './counterStore';

describe('Counter store', () => {
  beforeEach(() => {
    // Reset state between tests
    useCounter.setState({ value: 0 });
  });

  test('initial value is 0', () => {
    expect(useCounter.getState().value).toBe(0);
  });

  test('increment adds 1', () => {
    useCounter.getState().increment();
    expect(useCounter.getState().value).toBe(1);
  });

  test('multiple increments accumulate', () => {
    useCounter.getState().increment();
    useCounter.getState().increment();
    useCounter.getState().increment();
    expect(useCounter.getState().value).toBe(3);
  });

  test('decrement subtracts 1', () => {
    useCounter.setState({ value: 5 });
    useCounter.getState().decrement();
    expect(useCounter.getState().value).toBe(4);
  });

  test('reset returns to 0', () => {
    useCounter.setState({ value: 100 });
    useCounter.getState().reset();
    expect(useCounter.getState().value).toBe(0);
  });
});

**Pattern — initial state reset:**

Singleton stores need reset between tests:

// Define initialState outside create
const initialState = { value: 0, loading: false };

export const useStore = create((set) => ({
  ...initialState,
  // actions
}));

// In tests
beforeEach(() => {
  useStore.setState(initialState);
});

**Better — factory pattern:**

Each test gets fresh store:

// counterStore.js
import { create } from 'zustand';

export const createCounterStore = (initialValue = 0) =>
  create((set) => ({
    value: initialValue,
    increment: () => set((state) => ({ value: state.value + 1 })),
  }));

// Production
export const useCounter = createCounterStore();

// Tests
describe('counter', () => {
  test('increment', () => {
    const store = createCounterStore();
    store.getState().increment();
    expect(store.getState().value).toBe(1);
  });

  test('increment with initial value', () => {
    const store = createCounterStore(10);
    store.getState().increment();
    expect(store.getState().value).toBe(11);
  });
});

No shared state pollution.

**Async action testing:**

// userStore.js
export const useUsers = create((set) => ({
  users: [],
  loading: false,
  error: null,

  fetchUsers: async () => {
    set({ loading: true, error: null });
    try {
      const response = await fetch('/api/users');
      const users = await response.json();
      set({ users, loading: false });
    } catch (error) {
      set({ error: error.message, loading: false });
    }
  },
}));

**Test with mocked fetch:**

describe('Users store', () => {
  beforeEach(() => {
    useUsers.setState({ users: [], loading: false, error: null });
  });

  test('fetchUsers loads data', async () => {
    const mockUsers = [{ id: 1, name: 'A' }];

    global.fetch = jest.fn().mockResolvedValueOnce({
      json: async () => mockUsers,
    });

    await useUsers.getState().fetchUsers();

    const state = useUsers.getState();
    expect(state.loading).toBe(false);
    expect(state.users).toEqual(mockUsers);
    expect(state.error).toBeNull();
  });

  test('fetchUsers handles errors', async () => {
    global.fetch = jest.fn().mockRejectedValueOnce(
      new Error('Network error')
    );

    await useUsers.getState().fetchUsers();

    const state = useUsers.getState();
    expect(state.loading).toBe(false);
    expect(state.error).toBe('Network error');
    expect(state.users).toEqual([]);
  });

  test('fetchUsers sets loading state', async () => {
    let resolveFetch;
    global.fetch = jest.fn().mockReturnValueOnce(
      new Promise(resolve => { resolveFetch = resolve; })
    );

    const promise = useUsers.getState().fetchUsers();

    expect(useUsers.getState().loading).toBe(true);

    resolveFetch({ json: async () => [] });
    await promise;

    expect(useUsers.getState().loading).toBe(false);
  });
});

**Component testing with Zustand:**

// Counter.jsx
import { useCounter } from './counterStore';

export function Counter() {
  const { value, increment, decrement } = useCounter();

  return (
    <div>
      <span data-testid="value">{value}</span>
      <button onClick={increment}>+</button>
      <button onClick={decrement}>-</button>
    </div>
  );
}

**Test — standard RTL:**

import { render, screen, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Counter } from './Counter';
import { useCounter } from './counterStore';

describe('Counter component', () => {
  beforeEach(() => {
    useCounter.setState({ value: 0 });
  });

  test('shows initial value', () => {
    render(<Counter />);
    expect(screen.getByTestId('value')).toHaveTextContent('0');
  });

  test('increment button increases value', async () => {
    const user = userEvent.setup();
    render(<Counter />);

    await user.click(screen.getByRole('button', { name: '+' }));

    expect(screen.getByTestId('value')).toHaveTextContent('1');
  });

  test('decrement button decreases value', async () => {
    const user = userEvent.setup();
    useCounter.setState({ value: 5 });

    render(<Counter />);

    await user.click(screen.getByRole('button', { name: '-' }));

    expect(screen.getByTestId('value')).toHaveTextContent('4');
  });
});

No Provider needed. Clean.

**Testing hooks — renderHook:**

import { renderHook, act } from '@testing-library/react';
import { useCounter } from './counterStore';

test('renderHook with Zustand', () => {
  const { result } = renderHook(() => useCounter());

  expect(result.current.value).toBe(0);

  act(() => {
    result.current.increment();
  });

  expect(result.current.value).toBe(1);
});

**Testing selectors:**

export const selectActiveUsers = (state) =>
  state.users.filter(u => u.active);

test('selectActiveUsers filters', () => {
  const state = {
    users: [
      { id: 1, active: true },
      { id: 2, active: false },
      { id: 3, active: true },
    ]
  };

  expect(selectActiveUsers(state)).toHaveLength(2);
});

**Testing subscriptions:**

test('subscription fires on change', () => {
  const listener = jest.fn();
  const unsub = useCounter.subscribe(listener);

  useCounter.getState().increment();

  expect(listener).toHaveBeenCalledWith(
    { value: 1, increment: expect.any(Function), /*...*/ },
    { value: 0, increment: expect.any(Function), /*...*/ }
  );

  unsub();
});

**Testing persisted stores:**

Problem: localStorage pollution.

Solution 1 — Mock localStorage:

const localStorageMock = {
  store: {},
  getItem: jest.fn((key) => localStorageMock.store[key] || null),
  setItem: jest.fn((key, value) => { localStorageMock.store[key] = value; }),
  removeItem: jest.fn((key) => { delete localStorageMock.store[key]; }),
  clear: jest.fn(() => { localStorageMock.store = {}; }),
};

Object.defineProperty(window, 'localStorage', {
  value: localStorageMock,
});

beforeEach(() => {
  localStorageMock.clear();
});

Solution 2 — Mock storage in persist config:

In test setup:
jest.mock('./store', () => ({
  // return non-persisting version
}));

Solution 3 — Use factory + custom storage:

export const createStoreWithStorage = (storage) =>
  create(
    persist(
      (set) => ({ /* ... */ }),
      {
        name: 'store',
        storage: createJSONStorage(() => storage)
      }
    )
  );

// Test
const memStorage = {
  data: new Map(),
  getItem: (k) => memStorage.data.get(k),
  setItem: (k, v) => memStorage.data.set(k, v),
  removeItem: (k) => memStorage.data.delete(k),
};

const store = createStoreWithStorage(memStorage);

**Testing middleware integration:**

For persist + immer + devtools:

const createTestStore = () => create()(
  immer((set) => ({
    user: null,
    setUser: (user) => set((state) => {
      state.user = user;
    }),
  }))
);

test('immer mutations work', () => {
  const store = createTestStore();
  store.getState().setUser({ name: 'A' });
  expect(store.getState().user.name).toBe('A');
});

**Testing async with waitFor:**

test('loading state transitions', async () => {
  global.fetch = jest.fn().mockResolvedValueOnce({
    json: async () => [{ id: 1 }],
  });

  render(<UserList />);

  expect(screen.getByText(/loading/i)).toBeInTheDocument();

  await waitFor(() => {
    expect(screen.queryByText(/loading/i)).not.toBeInTheDocument();
  });

  expect(screen.getByText('User 1')).toBeInTheDocument();
});

**MSW for API mocking:**

import { rest } from 'msw';
import { setupServer } from 'msw/node';

const server = setupServer(
  rest.get('/api/users', (req, res, ctx) => {
    return res(ctx.json([{ id: 1, name: 'A' }]));
  })
);

beforeAll(() => server.listen());
afterEach(() => server.resetHandlers());
afterAll(() => server.close());

test('fetches and displays users', async () => {
  render(<UserList />);

  const user = await screen.findByText('A');
  expect(user).toBeInTheDocument();
});

More realistic than mocking fetch.

**Best practices:**

**1. Reset state between tests:**
Use beforeEach or factory.

**2. Mock HTTP calls:**
MSW preferred.

**3. Test behavior not implementation:**
"shows count 5" not "state.value is 5".

**4. Isolate tests:**
No test depends on another.

**5. Factory for tests:**
createStore() pattern, not singleton.

**6. Integration over unit when possible:**
Component + store together more realistic.

**7. Cleanup subscriptions:**
Prevent memory leaks in tests.

**8. Snapshot testing OK for small state:**
expect(useStore.getState()).toMatchSnapshot();

**Testing devtools-wrapped stores:**

Devtools dev-only but shouldn't break tests:

const useStore = create(
  devtools(
    stateCreator,
    { enabled: process.env.NODE_ENV === 'development' }
  )
);

In tests NODE_ENV is 'test' — devtools skipped, works normally.

**Common mistakes:**

**1. Not resetting state:**
Tests affect each other.

Fix: beforeEach reset.

**2. Testing implementation details:**
state.list[0] brittle.

Fix: Test behavior.

**3. Real HTTP calls in tests:**
Slow, flaky.

Fix: Mock or MSW.

**4. Not awaiting async:**
test('async', () => {
  useStore.getState().fetch(); // no await!
  expect(state.loaded).toBe(true); // fails
});

Fix: await, async test.

**5. Shared singleton + parallel tests:**
Race conditions in Jest parallel mode.

Fix: Factory pattern or jest.mock reset.

**Interview answer:**
"Zustand ki testability simple hai — No Provider setup chahiye, plain functions pe based, direct access. Store testing: useStore.getState() se current state assert karo, useStore.getState().action() ya useStore.setState() se trigger karo, beforeEach me useStore.setState(initialState) ya replace flag true pass karke reset karo tests ke beech contamination avoid. Better pattern: factory — export createCounterStore() function (not singleton), production me export const useCounter = createCounterStore(), tests me har test me fresh store — no state pollution. Async actions: fetch mock karo (jest.fn().mockResolvedValueOnce), action call karo, await karo, state assert karo (loading false, data set, error null). Component testing: standard React Testing Library kaam karti hai no Provider needed, useCounter directly component me use hoti hai, render karo, fireEvent/userEvent, assert. Testing persisted stores: localStorage mock karo (Object.defineProperty window.localStorage), ya custom in-memory storage pass karo persist config me (factory pattern se easy), ya jest.mock('./store'). Testing subscriptions: useStore.subscribe(listener) pass karo, action trigger karo, listener.toHaveBeenCalledWith(newState, prevState) assert. SSR aur testing ke liye factory pattern strongly recommended — createStore() export karo. Best practices: reset state between tests (beforeEach ya factory), mock HTTP calls (MSW preferred over jest.mock), test behavior not implementation, async tests await/async, integration over unit when possible, cleanup subscriptions prevent leaks."`,
    example: `// Factory pattern
export const createCounterStore = () => create((set) => ({
  value: 0,
  inc: () => set((s) => ({ value: s.value + 1 })),
}));

// Test
test('inc works', () => {
  const useStore = createCounterStore();
  useStore.getState().inc();
  expect(useStore.getState().value).toBe(1);
});`,
  },
];
