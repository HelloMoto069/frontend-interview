export const reduxQA = [
  {
    question: "What is Redux and why use it",
    difficulty: 'Easy',
    answer: `Redux is a predictable state container for JavaScript applications. It centralises your state into a single store and enforces a one-way data flow for updates — components dispatch actions, reducers compute the next state, the store notifies subscribed components.

The three core ideas:

A single source of truth — the whole app state lives in one store.
State is read-only — the only way to change it is by dispatching actions that describe what happened.
Changes are made by pure functions — reducers take (state, action) and return a new state.

Benefits: predictable updates, time-travel debugging with Redux DevTools, easy testability of reducers, and a strong pattern that scales across teams.

In modern React apps, Redux Toolkit (RTK) is the official, batteries-included way to use Redux. It removes most of the old boilerplate — createSlice, configureStore, createAsyncThunk, RTK Query.

That said, for small apps, built-in React tools (useState + Context) or lighter libraries like Zustand are often enough — pick Redux when state is complex, shared widely, or benefits from devtools and middleware.`,
    hinglish: `Redux state management ka popular library hai — 2015 me Dan Abramov ne banaya tha React Europe conference me. React apps me global state manage karne ka standard. Interview me "Redux kyun use karte ho" fundamental question hai.

**Pehle problem samjho — state management kyun zaroori:**

React me components me state useState se banate hain. Problem tab aati hai jab:

**1. Multiple components same state share karte hain:**
Example: Login user info Header, Sidebar, Profile, Settings — sab me chahiye.

**2. Deep prop drilling:**
<App>
  <Layout user={user}>
    <Sidebar user={user}>
      <Menu user={user}>
        <MenuItem user={user} />

user prop 4 levels deep pass hua — intermediate components ko bhi involve karna pada.

**3. State updates distant components:**
Cart me item add → Header me count update, Sidebar me total update, Checkout button enable.

**4. Complex state interactions:**
Multiple actions ek saath multiple parts update karti hain.

**Solutions comparison:**
- Props: Simple, but deep drilling painful.
- Context API: Better for cross-cutting, but re-render issues.
- Lifting state up: Works, but too much state at top.
- **Redux**: Centralized predictable store.
- Zustand / Jotai: Modern alternatives.

**Redux kya hai:**

"Predictable state container for JavaScript applications"

Key characteristics:
- **JavaScript library** — not React-specific (works with React, Angular, Vue).
- **Centralized store** — single source of truth.
- **Immutable state** — read-only, new state create karte ho.
- **Pure function updates** — reducers.
- **Unidirectional data flow** — predictable.

**Redux ke 3 fundamental principles:**

**1. Single source of truth:**

Entire app ki state ek store object me:

const store = {
  user: { name: 'A', email: 'a@x.com' },
  cart: { items: [], total: 0 },
  ui: { theme: 'light', modalOpen: false },
  posts: { list: [], loading: false }
};

**2. State is read-only:**

Direct mutation PROHIBITED:
// WRONG
store.user.name = 'B';

Change karne ka ek hi tarika — "action" dispatch:
dispatch({ type: 'user/nameUpdated', payload: 'B' });

**3. Pure function updates (reducers):**

Reducer = (state, action) => newState

function userReducer(state, action) {
  switch (action.type) {
    case 'user/nameUpdated':
      return { ...state, name: action.payload };
    default:
      return state;
  }
}

Pure function characteristics:
- Same input → same output.
- No side effects.
- Returns new object (immutability).

**Unidirectional data flow:**

UI → dispatch(action) → reducer → new state → UI updates

Loop single direction:
1. User interaction (button click).
2. Component dispatches action.
3. Action reaches reducer.
4. Reducer calculates new state.
5. Store notifies subscribers.
6. Components re-render with new state.

Predictable — track karna easy.

**Redux Toolkit (RTK) — modern recommended:**

Pehle Redux me boilerplate bahut tha:
- Action types strings.
- Action creator functions.
- Reducer switch statements.
- Separate files for actions and reducers.
- Thunks for async.

RTK sabko solve karta hai:

import { createSlice, configureStore } from '@reduxjs/toolkit';

const counter = createSlice({
  name: 'counter',
  initialState: { value: 0 },
  reducers: {
    increment(state) {
      state.value += 1; // Immer makes this immutable
    },
    decrement(state) {
      state.value -= 1;
    },
  },
});

export const { increment, decrement } = counter.actions;
export const store = configureStore({
  reducer: { counter: counter.reducer }
});

createSlice auto-generates:
- Action types ('counter/increment').
- Action creators (increment()).
- Reducer function.
- Immer wrapping (mutation-safe).

**Core concepts quick overview:**

**Store:**
Holds state, provides methods.

**Action:**
Plain object describing event:
{ type: 'cart/itemAdded', payload: { id: 1 } }

**Reducer:**
Pure function for state updates.

**Dispatch:**
Send action to store.

**Selector:**
Read state slice.

**Benefits of Redux:**

**1. Predictability:**
State changes traceable — "ye state kaise aayi" clear.

**2. DevTools:**
Redux DevTools browser extension:
- Time travel debugging.
- State history.
- Action log.
- State diff view.
- Export/import state.

**3. Testability:**
Reducers pure functions — easy unit test.
Actions plain objects — easy to construct.

**4. Middleware ecosystem:**
- Logging.
- Analytics.
- Async flow (Thunk, Saga).
- Persistence.

**5. Scalability:**
Large teams, large codebase me structure provide karti hai.

**6. Server state management:**
RTK Query — API data fetching, caching, invalidation.

**7. Framework-agnostic:**
React, Angular, Vue — sab me kaam karta hai.

**Downsides:**

**1. Boilerplate (old Redux):**
Lots of files for simple features. RTK solves most.

**2. Learning curve:**
Concepts (reducers, actions, dispatch) new for beginners.

**3. Overkill for small apps:**
Theme toggle ke liye Redux overkill.

**4. Not just React:**
React-specific solutions (Context, Zustand) often simpler.

**When to use Redux:**

**Good fit:**
- Large applications.
- Complex state shared across many components.
- State needs time-travel debugging.
- Multiple middleware integrations.
- Team values structure and conventions.
- Server state management (RTK Query).

**Overkill:**
- Simple todo apps.
- State local to a few components.
- Small widgets or landing pages.
- Prototype/MVP stage.

**Alternatives for small/medium:**

- **useState** — local component state.
- **Context API** — global simple values (theme, auth).
- **Zustand** — small library (~1KB), similar to Redux but less boilerplate.
- **Jotai** — atomic state.
- **Valtio** — proxy-based.
- **TanStack Query** — server state (replaces much of Redux).

**Modern approach — hybrid:**

Many apps today use:
- useState — local UI state.
- Context — simple global values.
- TanStack Query / RTK Query — server state.
- Zustand / Redux — complex client state (if needed).

**Setting up Redux in React:**

1. Install:
npm install @reduxjs/toolkit react-redux

2. Create store:
import { configureStore } from '@reduxjs/toolkit';
export const store = configureStore({ reducer: {...} });

3. Wrap app:
import { Provider } from 'react-redux';
<Provider store={store}>
  <App />
</Provider>

4. Use in components:
import { useSelector, useDispatch } from 'react-redux';
const value = useSelector(state => state.counter.value);
const dispatch = useDispatch();

**Interview answer:**
"Redux predictable state container hai JavaScript applications ke liye — pura app state ek centralized store me rakhta hai aur one-way data flow enforce karta hai: components actions dispatch karte hain, reducers pure functions next state calculate karte hain, store subscribed components ko notify karta hai. 3 core principles: (1) Single source of truth — poori app state ek store me, (2) State read-only — change sirf action dispatch karke, (3) Pure function reducers — (state, action) → new state, immutable. Benefits: predictable updates, time-travel debugging Redux DevTools se, easy reducer testability, strong patterns teams me consistency. Modern Redux Toolkit (RTK) official recommended hai — createSlice action types/creators/reducers auto-generate karta hai, Immer se mutation-looking code safe banata hai, createAsyncThunk async flow handle karta hai, RTK Query server state (caching, invalidation, polling). Legacy createStore/combineReducers ab recommend nahi. Small apps me useState + Context ya Zustand kaafi hota hai; Redux ki real value tab nikalti hai jab state complex hai, widely shared hai, ya middleware/devtools benefits chahiye."`,
  },

  {
    question: "Core concepts: Store, Actions, Reducers, Dispatch, Selectors",
    difficulty: 'Medium',
    answer: `Store — a single JavaScript object holding the whole app state tree. Created with configureStore (or the legacy createStore).

Action — a plain object describing what happened: { type: 'cart/itemAdded', payload: { id } }. Think of it as an event.

Reducer — a pure function that takes the current state and an action, and returns the next state. It should never mutate the state directly (RTK uses Immer internally so you can write mutative-looking code while actually producing immutable state).

Dispatch — the method you call to send an action into the store. store.dispatch(action) or the useDispatch hook in React.

Selector — a function that reads a slice of state. Used with useSelector. Co-locate selectors near reducers and memoize them with reselect for expensive derivations.

Middleware — extends dispatch — logging, async flow with Thunk/Saga, API with RTK Query.`,
    hinglish: `Redux ke 5 core building blocks hain. Interview me specifically har concept ka role puchte hain. Let's unpack each.

**1. Store — the single source of truth:**

Store ek JavaScript object hai jo poora application state hold karta hai.

**Creating store:**
import { configureStore } from '@reduxjs/toolkit';

const store = configureStore({
  reducer: {
    user: userReducer,
    cart: cartReducer,
    posts: postsReducer,
  },
});

**Store methods:**
- getState() — current state read karo.
- dispatch(action) — action send karo.
- subscribe(listener) — changes listen karo.

**State shape:**
store.getState();
// {
//   user: { name: 'A', email: 'a@x.com' },
//   cart: { items: [], total: 0 },
//   posts: { list: [], loading: false }
// }

**Multiple reducers combine:**
RTK ke configureStore me reducer object pass karte hain — top-level keys state me slices banati hain.

**Legacy — combineReducers:**
import { combineReducers } from 'redux';
const rootReducer = combineReducers({
  user: userReducer,
  cart: cartReducer,
});
const store = createStore(rootReducer);

RTK me configureStore internally yeh kar deta hai.

**2. Action — events describing what happened:**

Plain JavaScript object with required 'type' field aur optional 'payload':

{ type: 'cart/itemAdded', payload: { id: 42, qty: 1 } }

**Type conventions:**
Domain/event format:
- 'user/nameUpdated'
- 'cart/itemAdded'
- 'cart/itemRemoved'
- 'posts/fetchStarted'
- 'posts/fetchSucceeded'
- 'posts/fetchFailed'

**Action creators — functions that return actions:**

Old style:
function addItem(id, qty) {
  return {
    type: 'cart/itemAdded',
    payload: { id, qty }
  };
}

RTK auto-generates with createSlice — no manual action creators needed.

**Action payload:**
Payload can be any serializable value:
- Primitive: string, number, boolean.
- Object with data.
- Array.

Non-serializable (functions, Promises, Dates) usually avoid — breaks DevTools time-travel.

**Error actions convention:**
{ type: 'posts/fetchFailed', error: true, payload: Error }

**3. Reducer — pure function state updates:**

Reducer = (state, action) => newState

**Rules:**
1. **Pure function** — same input → same output.
2. **No mutation** — return new object (unless using Immer).
3. **No side effects** — no fetch, no random, no Date.now().
4. **Default state** — return current state for unknown actions.

**Traditional pattern:**
function userReducer(state = { name: '', email: '' }, action) {
  switch (action.type) {
    case 'user/nameUpdated':
      return { ...state, name: action.payload };
    case 'user/emailUpdated':
      return { ...state, email: action.payload };
    default:
      return state;
  }
}

**RTK with Immer — mutation-safe:**
import { createSlice } from '@reduxjs/toolkit';

const userSlice = createSlice({
  name: 'user',
  initialState: { name: '', email: '' },
  reducers: {
    nameUpdated(state, action) {
      state.name = action.payload; // looks like mutation
    },
    emailUpdated(state, action) {
      state.email = action.payload;
    },
  },
});

Immer internally immutable update create karta hai — looks like mutation but actually new state.

**Immer benefits:**
- Readable code.
- Nested updates easy.
- No ...spread hell.

Nested without Immer:
return {
  ...state,
  user: {
    ...state.user,
    address: {
      ...state.user.address,
      city: action.payload
    }
  }
};

With Immer:
state.user.address.city = action.payload;

**4. Dispatch — sending actions to store:**

**Vanilla:**
store.dispatch({ type: 'user/nameUpdated', payload: 'John' });

**React — useDispatch hook:**
import { useDispatch } from 'react-redux';

function Component() {
  const dispatch = useDispatch();

  const handleClick = () => {
    dispatch({ type: 'user/nameUpdated', payload: 'John' });
    // or with action creator
    dispatch(nameUpdated('John'));
  };
}

**Dispatch flow:**
1. Component calls dispatch(action).
2. Action goes through middleware chain.
3. Reaches reducers.
4. Reducers calculate new state.
5. Store updates.
6. Subscribers (components) re-render if their slice changed.

**Async dispatch — needs middleware:**
Default Redux only supports plain action objects. For async, Thunk middleware allows functions:

dispatch(async (dispatch, getState) => {
  const data = await fetch(...);
  dispatch({ type: 'data/loaded', payload: data });
});

RTK includes Thunk by default.

**5. Selector — reading state:**

Function that takes state and returns some piece.

**Simple selector:**
const selectUser = (state) => state.user;
const selectUserName = (state) => state.user.name;

**React — useSelector hook:**
import { useSelector } from 'react-redux';

function Component() {
  const name = useSelector(state => state.user.name);
  return <div>{name}</div>;
}

**useSelector characteristics:**
- Subscribes component to store.
- Re-renders when returned value changes (===).
- Runs on every store update.

**Co-locate selectors with reducers:**

// userSlice.js
const userSlice = createSlice({ ... });

// Selectors exported from slice file
export const selectUserName = (state) => state.user.name;
export const selectUserEmail = (state) => state.user.email;

// In component
import { selectUserName } from './userSlice';
const name = useSelector(selectUserName);

**Memoized selectors — reselect:**
Expensive derivations ke liye:

import { createSelector } from '@reduxjs/toolkit';

const selectCartItems = state => state.cart.items;
const selectCartTotal = createSelector(
  [selectCartItems],
  items => items.reduce((sum, item) => sum + item.price * item.qty, 0)
);

Recomputes only when input selector returns new reference.

**6. Middleware (bonus) — extensibility:**

Middleware signature:
store => next => action => { ... }

Middleware runs between dispatch aur reducer. Can:
- Log actions.
- Transform actions.
- Make async calls.
- Cancel actions.
- Dispatch new actions.

**Common middleware:**

**Thunk — included in RTK:**
Enable function dispatch:
dispatch((dispatch, getState) => {
  const data = state.something;
  dispatch({ type: '...' });
});

**Logger — development:**
import logger from 'redux-logger';

configureStore({
  reducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(logger)
});

**Saga — complex async:**
import createSagaMiddleware from 'redux-saga';
const sagaMiddleware = createSagaMiddleware();

**Custom middleware example — analytics:**
const analyticsMiddleware = (store) => (next) => (action) => {
  if (action.type.startsWith('user/')) {
    analytics.track(action.type, action.payload);
  }
  return next(action);
};

**Complete slice example — bringing it together:**

import { createSlice, configureStore } from '@reduxjs/toolkit';
import { useSelector, useDispatch, Provider } from 'react-redux';

// 1. SLICE
const cartSlice = createSlice({
  name: 'cart',
  initialState: {
    items: [],
    status: 'idle',
  },
  reducers: {
    itemAdded(state, action) {
      const existing = state.items.find(i => i.id === action.payload.id);
      if (existing) {
        existing.qty += 1;
      } else {
        state.items.push({ ...action.payload, qty: 1 });
      }
    },
    itemRemoved(state, action) {
      state.items = state.items.filter(i => i.id !== action.payload);
    },
    cleared(state) {
      state.items = [];
    },
  },
});

// 2. ACTIONS (auto-generated)
export const { itemAdded, itemRemoved, cleared } = cartSlice.actions;

// 3. SELECTORS
export const selectCartItems = (state) => state.cart.items;
export const selectCartCount = (state) => state.cart.items.reduce((sum, i) => sum + i.qty, 0);

// 4. STORE
export const store = configureStore({
  reducer: {
    cart: cartSlice.reducer,
  },
});

// 5. COMPONENT USAGE
function Cart() {
  const items = useSelector(selectCartItems);
  const count = useSelector(selectCartCount);
  const dispatch = useDispatch();

  return (
    <div>
      <h2>Cart ({count})</h2>
      {items.map(item => (
        <div key={item.id}>
          {item.name} x{item.qty}
          <button onClick={() => dispatch(itemRemoved(item.id))}>
            Remove
          </button>
        </div>
      ))}
      <button onClick={() => dispatch(cleared())}>Clear</button>
    </div>
  );
}

// 6. APP SETUP
function App() {
  return (
    <Provider store={store}>
      <Cart />
    </Provider>
  );
}

**Common patterns:**

**1. Normalized state:**
state.posts: { byId: {1: {...}, 2: {...}}, allIds: [1, 2] }

RTK ka createEntityAdapter provides this.

**2. Loading states:**
status: 'idle' | 'loading' | 'succeeded' | 'failed'

**3. Error handling:**
state.error: null | string

**4. Pagination:**
state.page, state.hasMore, state.pageSize

**Interview answer:**
"Redux ke 5 core concepts hain. Store — ek JavaScript object jo poora app state tree hold karta hai, configureStore(RTK) se create karte hain. Action — plain object jo 'kya hua' describe karta hai: { type: 'cart/itemAdded', payload: { id } } — event like. Reducer — pure function jo (state, action) le aur next state return kare; traditional spread syntax me new object create karte hain, RTK Immer use karta hai so mutation-looking code safely immutable state produce karta hai. Dispatch — action ko store me send karne ka method: store.dispatch(action) ya React me useDispatch hook. Selector — state se specific piece read karne ka function, useSelector hook component ko subscribe karta hai aur returned value change hone pe (===) re-render karta hai; expensive derivations ke liye createSelector se memoize karo. Middleware — dispatch aur reducer ke beech extensibility layer — logging, async flow (Thunk, Saga), analytics, RTK Query API integration. RTK sab boilerplate reduce karta hai — createSlice se actions aur reducers ek saath, auto-generated action creators."`,
    example: `// Slice with Redux Toolkit
import { createSlice, configureStore } from '@reduxjs/toolkit';

const counter = createSlice({
  name: 'counter',
  initialState: { value: 0 },
  reducers: {
    increment(state) { state.value += 1; },        // Immer makes mutation safe
    addBy(state, action) { state.value += action.payload; },
  },
});

export const { increment, addBy } = counter.actions;
export const store = configureStore({ reducer: { counter: counter.reducer } });

// Component
function Counter() {
  const value = useSelector((s) => s.counter.value);
  const dispatch = useDispatch();
  return <button onClick={() => dispatch(increment())}>{value}</button>;
}`,
  },

  {
    question: "Redux Toolkit (RTK) and createSlice",
    difficulty: 'Medium',
    answer: `Redux Toolkit is the official, modern way to write Redux. It solves the boilerplate complaint by combining action types, action creators and reducers into slices.

Key pieces:

configureStore — one function to set up the store with sensible defaults (DevTools enabled in dev, redux-thunk included).

createSlice — define initial state, reducers and auto-generate action creators and action types.

createAsyncThunk — write async thunks that automatically dispatch pending/fulfilled/rejected actions.

RTK Query — server-state library built on RTK that handles caching, invalidation and polling with hooks.

Internally, RTK uses Immer so inside a reducer you can write mutative-looking code safely — Immer generates the immutable next state behind the scenes.

Rule of thumb: start new Redux code with RTK; the legacy createStore / combineReducers style is no longer recommended.`,
    hinglish: `Redux Toolkit (RTK) official modern Redux hai — 2019 me Redux team ne banaya. Pehle "writing Redux is too much work" complaint solve karta hai. Interview me specifically "legacy Redux vs RTK" puchte hain.

**Problem — old Redux boilerplate:**

Simple counter feature banane ke liye pehle:

**1. Action types file (types.js):**
export const INCREMENT = 'counter/INCREMENT';
export const DECREMENT = 'counter/DECREMENT';
export const ADD_BY = 'counter/ADD_BY';

**2. Action creators file (actions.js):**
import { INCREMENT, DECREMENT, ADD_BY } from './types';

export const increment = () => ({ type: INCREMENT });
export const decrement = () => ({ type: DECREMENT });
export const addBy = (amount) => ({ type: ADD_BY, payload: amount });

**3. Reducer file (reducer.js):**
import { INCREMENT, DECREMENT, ADD_BY } from './types';

const initialState = { value: 0 };

export default function counterReducer(state = initialState, action) {
  switch (action.type) {
    case INCREMENT:
      return { ...state, value: state.value + 1 };
    case DECREMENT:
      return { ...state, value: state.value - 1 };
    case ADD_BY:
      return { ...state, value: state.value + action.payload };
    default:
      return state;
  }
}

**4. Store setup (store.js):**
import { createStore, combineReducers, applyMiddleware, compose } from 'redux';
import thunk from 'redux-thunk';
import counterReducer from './reducer';

const rootReducer = combineReducers({ counter: counterReducer });
const composeEnhancers = window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ || compose;
const store = createStore(rootReducer, composeEnhancers(applyMiddleware(thunk)));

~60 lines just for counter. Multiple files, lots of repetition.

**RTK solution — same thing in ~20 lines:**

**Single slice file (counterSlice.js):**
import { createSlice, configureStore } from '@reduxjs/toolkit';

const counterSlice = createSlice({
  name: 'counter',
  initialState: { value: 0 },
  reducers: {
    increment(state) { state.value += 1; },
    decrement(state) { state.value -= 1; },
    addBy(state, action) { state.value += action.payload; },
  },
});

export const { increment, decrement, addBy } = counterSlice.actions;

export const store = configureStore({
  reducer: { counter: counterSlice.reducer },
});

**What RTK gave us:**
- Auto-generated action types ('counter/increment').
- Auto-generated action creators.
- Immer-based mutable-looking code (safely immutable).
- Redux DevTools auto-enabled.
- Thunk middleware auto-included.
- Development checks (immutable, serializable).

**Core RTK APIs — all you need:**

**1. configureStore — one-stop store setup:**

import { configureStore } from '@reduxjs/toolkit';

export const store = configureStore({
  reducer: {
    counter: counterSlice.reducer,
    user: userSlice.reducer,
    cart: cartSlice.reducer,
  },
  // Optional
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(logger),
  devTools: process.env.NODE_ENV !== 'production',
  preloadedState: loadFromLocalStorage(),
});

Defaults:
- Redux DevTools (dev only).
- redux-thunk middleware.
- immutableCheck (mutation detection in dev).
- serializableCheck (non-serializable values detection).

**2. createSlice — THE hero:**

Combine action types + creators + reducer:

const slice = createSlice({
  name: 'todos',              // Prefix for action types
  initialState: [],
  reducers: {
    added(state, action) {
      state.push(action.payload);
    },
    removed(state, action) {
      return state.filter(todo => todo.id !== action.payload);
    },
    toggled(state, action) {
      const todo = state.find(t => t.id === action.payload);
      if (todo) todo.done = !todo.done;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(someAction, (state) => { ... });
  },
});

Exports:
- slice.reducer — for configureStore.
- slice.actions — action creators object.
- slice.actions.added — specific creator.

**3. createAsyncThunk — async workflow:**

Promise-based async actions:

import { createAsyncThunk } from '@reduxjs/toolkit';

export const fetchUser = createAsyncThunk(
  'users/fetchUser',
  async (userId, thunkAPI) => {
    const response = await fetch(\`/api/users/\${userId}\`);
    if (!response.ok) {
      return thunkAPI.rejectWithValue(await response.text());
    }
    return response.json();
  }
);

Auto-generates 3 action types:
- users/fetchUser/pending
- users/fetchUser/fulfilled
- users/fetchUser/rejected

Handle in extraReducers:
const userSlice = createSlice({
  name: 'users',
  initialState: { data: null, status: 'idle', error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchUser.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchUser.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.data = action.payload;
      })
      .addCase(fetchUser.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      });
  },
});

Dispatch:
const result = await dispatch(fetchUser(42));
if (fetchUser.fulfilled.match(result)) {
  console.log('Got user:', result.payload);
}

**4. createEntityAdapter — normalized collections:**

For lists of entities with id:

import { createEntityAdapter } from '@reduxjs/toolkit';

const usersAdapter = createEntityAdapter({
  // Optional: sort by name
  sortComparer: (a, b) => a.name.localeCompare(b.name),
});

const usersSlice = createSlice({
  name: 'users',
  initialState: usersAdapter.getInitialState({
    status: 'idle',
  }),
  reducers: {
    userAdded: usersAdapter.addOne,
    usersLoaded: usersAdapter.setAll,
    userUpdated: usersAdapter.updateOne,
    userRemoved: usersAdapter.removeOne,
  },
});

Pre-built selectors:
const selectors = usersAdapter.getSelectors((state) => state.users);
selectors.selectAll(state);
selectors.selectById(state, 42);
selectors.selectIds(state);

Benefits:
- O(1) lookup.
- Efficient updates.
- Standardized API.

**5. RTK Query — server state:**

API caching + fetching library:

import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const api = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({ baseUrl: '/api' }),
  tagTypes: ['User', 'Post'],
  endpoints: (builder) => ({
    getUsers: builder.query({
      query: () => 'users',
      providesTags: ['User'],
    }),
    getUser: builder.query({
      query: (id) => \`users/\${id}\`,
      providesTags: (result, error, id) => [{ type: 'User', id }],
    }),
    addUser: builder.mutation({
      query: (body) => ({
        url: 'users',
        method: 'POST',
        body,
      }),
      invalidatesTags: ['User'],
    }),
    updateUser: builder.mutation({
      query: ({ id, ...body }) => ({
        url: \`users/\${id}\`,
        method: 'PATCH',
        body,
      }),
      invalidatesTags: (result, error, { id }) => [{ type: 'User', id }],
    }),
  }),
});

Auto-generated hooks:
export const {
  useGetUsersQuery,
  useGetUserQuery,
  useAddUserMutation,
  useUpdateUserMutation,
} = api;

In component:
function UserList() {
  const { data, isLoading, error } = useGetUsersQuery();
  const [addUser, { isLoading: isAdding }] = useAddUserMutation();

  if (isLoading) return <Spinner />;
  if (error) return <Error />;

  return (
    <div>
      {data.map(user => <User key={user.id} {...user} />)}
      <button onClick={() => addUser({ name: 'New' })}>Add</button>
    </div>
  );
}

Features:
- Auto-caching.
- Deduplication (same request = one fetch).
- Polling (pollingInterval).
- Refetch on focus/reconnect.
- Tag-based invalidation.
- Lazy queries.
- Infinite scroll.
- Optimistic updates.

**6. Immer integration — mutation-safe:**

Inside createSlice reducers:

// Looks like mutation
state.value += 1;
state.items.push(newItem);
state.user.name = 'New Name';

// But actually immutable — Immer wraps with Proxy
// Creates new state immutably behind the scenes

Without Immer:
return {
  ...state,
  user: {
    ...state.user,
    name: 'New Name'
  }
};

Nested objects me Immer saver.

**Important Immer rules:**
1. Mutate OR return new state — NEVER both.
2. Don't return mutated state (Immer confused).
3. undefined return is treated as "no change".

**Full example — complete slice:**

import { createSlice, createAsyncThunk, createEntityAdapter } from '@reduxjs/toolkit';

// Entity adapter
const postsAdapter = createEntityAdapter();

// Async thunk
export const fetchPosts = createAsyncThunk('posts/fetchAll', async () => {
  const response = await fetch('/api/posts');
  return response.json();
});

export const addPost = createAsyncThunk('posts/add', async (post) => {
  const response = await fetch('/api/posts', {
    method: 'POST',
    body: JSON.stringify(post),
  });
  return response.json();
});

// Slice
const postsSlice = createSlice({
  name: 'posts',
  initialState: postsAdapter.getInitialState({
    status: 'idle',
    error: null,
  }),
  reducers: {
    postLiked(state, action) {
      const post = state.entities[action.payload];
      if (post) post.likes += 1;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchPosts.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchPosts.fulfilled, (state, action) => {
        state.status = 'succeeded';
        postsAdapter.setAll(state, action.payload);
      })
      .addCase(fetchPosts.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      })
      .addCase(addPost.fulfilled, postsAdapter.addOne);
  },
});

export const { postLiked } = postsSlice.actions;

export const {
  selectAll: selectAllPosts,
  selectById: selectPostById
} = postsAdapter.getSelectors((state) => state.posts);

export default postsSlice.reducer;

**Migration from legacy to RTK:**

Phase 1: install @reduxjs/toolkit.
Phase 2: Replace createStore with configureStore (easy, one line).
Phase 3: Gradually migrate reducers to createSlice.
Phase 4: Replace thunks with createAsyncThunk.
Phase 5: Server state → RTK Query.

Legacy code compatible — RTK se incrementally migrate.

**TypeScript with RTK:**

Excellent TypeScript support:

type RootState = ReturnType<typeof store.getState>;
type AppDispatch = typeof store.dispatch;

// Typed hooks
const useAppDispatch = () => useDispatch<AppDispatch>();
const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;

createSlice infers types from initialState and action payloads.

**Common RTK patterns:**

**1. Normalized state with adapter:**
Already covered.

**2. Loading states:**
status: 'idle' | 'loading' | 'succeeded' | 'failed'

**3. Pagination:**
state.page, state.hasMore, with separate thunks for load more.

**4. Optimistic updates:**
Before API call, update state optimistically. Rollback on error.

**Interview answer:**
"Redux Toolkit (RTK) official modern Redux hai — 'writing Redux is too much work' complaint solve karta hai, boilerplate ~70% reduce hota hai. Core APIs: configureStore (DevTools + thunk by default + safety checks like immutableCheck, serializableCheck), createSlice (action types + creators + reducers ek saath auto-generate), createAsyncThunk (promise-based async with auto-generated pending/fulfilled/rejected action types), createEntityAdapter (normalized collections with built-in CRUD reducers and selectors), RTK Query (server state — endpoints define, auto-generated hooks like useGetUsersQuery, useAddUserMutation; caching, tag-based invalidation, polling, dedup). Immer internal use karta hai — reducers me mutation-looking code safe hai, Immer Proxy wrap karke actually immutable state generate karta hai. New Redux projects me RTK se hi start karo; legacy createStore/combineReducers/applyMiddleware ab recommend nahi — Redux documentation itself RTK recommend karta hai. TypeScript support excellent — createSlice initial state aur action payloads se types infer karta hai."`,
  },

  {
    question: "Thunk middleware and async flow",
    difficulty: 'Medium',
    answer: `Redux by default only handles synchronous actions. Thunk is a middleware that lets action creators return a function instead of an action object. That function receives dispatch and getState and can run async logic — fetch data, read state, dispatch multiple actions.

Typical pattern: dispatch "pending", fetch data, dispatch "fulfilled" or "rejected" based on outcome.

Redux Toolkit's createAsyncThunk builds on this pattern — it takes a name and an async function, and returns a thunk + three action types (pending, fulfilled, rejected) automatically. You then handle those action types in extraReducers.

When to pick Thunk vs Saga vs RTK Query:
Thunk — simple side effects, 90% of apps.
Saga — complex async flows with cancellation, sequencing, watchers — generator functions.
RTK Query — if your async work is fetching + caching API data, use RTK Query (it eliminates the thunk + slice boilerplate entirely).`,
    hinglish: `Redux default me sirf synchronous actions handle karta hai. Real apps me API calls, timers, async operations zaroori hain. Yeh Thunk middleware solve karta hai. Interview me "Redux me async kaise karte ho" common question.

**Problem — Redux sync only:**

Default Redux:
dispatch({ type: 'users/fetch' });
// Immediately reaches reducer
// But data fetch async hai — reducer ke paas data nahi

How to fetch data, wait, then dispatch?

**Solution — Thunk middleware:**

Thunk ka naam Haskell/CS terminology se — "a function wrapping an expression that delays evaluation".

Redux me: Action creator function return karta hai (object nahi).

**Without Thunk:**
Only objects can be dispatched:
dispatch({ type: 'users/fetched', payload: users });

**With Thunk:**
Function bhi dispatch kar sakte hain:
dispatch((dispatch, getState) => {
  // async code
  fetch('/api/users')
    .then(r => r.json())
    .then(users => dispatch({ type: 'users/fetched', payload: users }));
});

Thunk middleware function ko detect karta hai aur execute karta hai.

**Thunk middleware simple implementation:**

const thunk = ({ dispatch, getState }) => (next) => (action) => {
  if (typeof action === 'function') {
    return action(dispatch, getState);
  }
  return next(action);
};

Function hai to execute with dispatch + getState.
Otherwise normal action, pass to next middleware.

**Setup:**

**Old Redux:**
import { applyMiddleware, createStore } from 'redux';
import thunk from 'redux-thunk';

const store = createStore(rootReducer, applyMiddleware(thunk));

**RTK — automatically included:**
import { configureStore } from '@reduxjs/toolkit';
const store = configureStore({ reducer });
// Thunk already included

**Classic thunk pattern:**

const loadUsers = () => async (dispatch, getState) => {
  // Access current state if needed
  const { users } = getState();
  if (users.loading) return; // already loading

  dispatch({ type: 'users/loadStarted' });

  try {
    const response = await fetch('/api/users');
    const data = await response.json();
    dispatch({ type: 'users/loadSucceeded', payload: data });
  } catch (error) {
    dispatch({ type: 'users/loadFailed', error: error.message });
  }
};

// Usage
dispatch(loadUsers());

**Three dispatches pattern — "pending/fulfilled/rejected":**

1. Start — dispatch loading state.
2. Success — dispatch data.
3. Error — dispatch error.

This is EXACTLY what createAsyncThunk automates.

**createAsyncThunk — RTK way:**

import { createAsyncThunk } from '@reduxjs/toolkit';

export const fetchUsers = createAsyncThunk(
  'users/fetchUsers',           // Action type prefix
  async (arg, thunkAPI) => {
    const response = await fetch('/api/users');
    if (!response.ok) throw new Error('Failed');
    return response.json();      // Becomes fulfilled payload
  }
);

Auto-generates 3 action types:
- 'users/fetchUsers/pending'
- 'users/fetchUsers/fulfilled'
- 'users/fetchUsers/rejected'

Dispatch:
dispatch(fetchUsers());

Three actions automatically dispatched based on promise state.

**Handling in slice — extraReducers:**

const usersSlice = createSlice({
  name: 'users',
  initialState: {
    list: [],
    status: 'idle',
    error: null
  },
  reducers: {
    // Normal sync reducers
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.list = action.payload;
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      });
  },
});

**createAsyncThunk with arguments:**

export const fetchUserById = createAsyncThunk(
  'users/fetchById',
  async (userId) => {
    const response = await fetch(\`/api/users/\${userId}\`);
    return response.json();
  }
);

// Dispatch with argument
dispatch(fetchUserById(42));

Argument available as first parameter of async function.

**thunkAPI — the second parameter:**

async (arg, thunkAPI) => {
  const state = thunkAPI.getState();
  const dispatch = thunkAPI.dispatch;
  const signal = thunkAPI.signal;  // AbortSignal

  // Reject with custom value
  if (!state.user.token) {
    return thunkAPI.rejectWithValue('Not authenticated');
  }

  // ...
}

thunkAPI properties:
- dispatch
- getState
- signal (AbortSignal for cancellation)
- rejectWithValue (custom rejection)
- fulfillWithValue (custom fulfillment)
- extra (if configured in store)

**Error handling patterns:**

**Default error — throw:**
async () => {
  const r = await fetch(...);
  if (!r.ok) throw new Error(r.statusText);
  return r.json();
}

Access in rejected case:
action.error.message

**Custom rejection — rejectWithValue:**
async (arg, { rejectWithValue }) => {
  try {
    // ...
  } catch (err) {
    return rejectWithValue({ status: 500, message: err.message });
  }
}

Access:
action.payload (not action.error — different!)

builder.addCase(fetchUsers.rejected, (state, action) => {
  if (action.payload) {
    // From rejectWithValue
    state.error = action.payload;
  } else {
    state.error = action.error.message;
  }
});

**Awaiting thunk result in component:**

const dispatch = useDispatch();

async function handleSubmit() {
  try {
    const result = await dispatch(createUser(formData)).unwrap();
    // unwrap() throws if rejected, returns payload if fulfilled
    console.log('Created:', result);
    navigate('/success');
  } catch (err) {
    console.error('Failed:', err);
  }
}

**Thunk use cases:**

**1. API fetches:**
createAsyncThunk — standard pattern.

**2. Chained actions:**
const checkoutCart = () => async (dispatch, getState) => {
  await dispatch(validateCart());
  await dispatch(processPayment());
  await dispatch(clearCart());
};

**3. Conditional dispatch:**
const loadIfNeeded = () => (dispatch, getState) => {
  const { users } = getState();
  if (users.status === 'idle') {
    dispatch(fetchUsers());
  }
};

**4. Reading state in action:**
const updateUserProfile = (changes) => (dispatch, getState) => {
  const { user } = getState();
  dispatch(updateUser({ id: user.id, ...changes }));
};

**5. Analytics:**
const trackedPurchase = (item) => (dispatch, getState) => {
  dispatch(addToCart(item));
  analytics.track('cart_add', { item, state: getState() });
};

**Alternatives — when thunk not enough:**

**Redux Saga — generator-based:**

Complex async flows: cancellation, polling, debouncing, multiple events:

function* watchUsers() {
  yield takeLatest('USERS_FETCH_REQUEST', fetchUsersSaga);
}

function* fetchUsersSaga(action) {
  try {
    const data = yield call(api.fetchUsers);
    yield put({ type: 'USERS_FETCH_SUCCESS', payload: data });
  } catch (err) {
    yield put({ type: 'USERS_FETCH_FAILURE', error: err });
  }
}

**When Saga wins:**
- Complex async orchestration.
- Need cancellation (takeLatest).
- Debouncing / throttling actions.
- WebSocket management.
- Game-like state machines.

**Downsides:**
- Generator functions learning curve.
- More boilerplate.
- Separate library.

**Redux Observable — RxJS-based:**

Reactive streams of actions:

const fetchUsersEpic = action$ => action$.pipe(
  ofType('USERS_FETCH_REQUEST'),
  mergeMap(() =>
    from(api.fetchUsers()).pipe(
      map(data => ({ type: 'USERS_FETCH_SUCCESS', payload: data })),
      catchError(err => of({ type: 'USERS_FETCH_FAILURE', error: err }))
    )
  )
);

**When Observable wins:**
- Reactive streams natural fit.
- RxJS familiarity.
- Complex event combinations.

**RTK Query — server state:**

For pure API caching, RTK Query eliminates most thunks:

// Instead of:
const fetchUsers = createAsyncThunk(...)
const usersSlice = createSlice({ extraReducers: ... })

// Just:
const api = createApi({
  endpoints: (builder) => ({
    getUsers: builder.query({ query: () => 'users' })
  })
});

// Component:
const { data, isLoading } = api.useGetUsersQuery();

Caching, dedup, invalidation all automatic.

**Choosing between — decision tree:**

- API data fetch + cache → **RTK Query** (most apps).
- Simple async side effects → **Thunk** (createAsyncThunk).
- Complex flows + cancellation → **Saga**.
- RxJS enthusiast + complex streams → **Observable**.
- Non-API side effects (analytics, websockets) → **custom middleware** or thunks.

**Modern recommendation for most apps:**
- 80% async work → RTK Query.
- 15% → createAsyncThunk for one-off.
- 5% → custom middleware for special cases.

**Common mistakes:**

**1. Trying to dispatch sync action for async:**
dispatch({ type: 'users/fetch' }); // reducer can't fetch

Fix: thunk middleware, dispatch function.

**2. Not handling rejected state:**
Only pending/fulfilled in extraReducers — user never sees errors.

**3. Mutating in thunk:**
Thunks dispatch actions, don't mutate state directly. Only reducers.

**4. Nested thunks without unwrap:**
await dispatch(fetchX());
console.log(result); // undefined — action result, not payload

Fix: .unwrap() returns payload (or throws on reject).

**5. Memory leak — no cancel:**
Component unmount mid-fetch.

Fix: Use signal from thunkAPI:
async (arg, { signal }) => {
  const r = await fetch(url, { signal });
  return r.json();
}

**Interview answer:**
"Redux default me sirf sync actions handle karta hai. Thunk middleware function dispatch allow karta hai (action object ke bajaye) — us function ko dispatch aur getState mil jaate hain, async logic easy ho jati hai. Classic pattern: dispatch pending → fetch data → dispatch fulfilled ya rejected. Redux Toolkit ka createAsyncThunk is pattern ko automate karta hai — naam + async function do, 3 action types auto-generate hote hain (pending/fulfilled/rejected), extraReducers me handle karo. thunkAPI se dispatch, getState, signal (cancellation ke liye AbortSignal), rejectWithValue (custom error payload) milte hain. Component me dispatch(thunk()).unwrap() se payload directly access ya reject pe throw. When to pick what: Simple side effects → Thunk (90% cases, createAsyncThunk standard). Complex async flows with cancellation, debouncing, polling → Saga (generator functions, more power, more boilerplate) ya Redux Observable (RxJS). Pure API caching + fetch + revalidate → RTK Query (sabse clean, eliminates most thunks + slices entirely, auto-generated hooks). Non-API side effects (analytics, websockets) → custom middleware ya thunks. Modern recommendation: RTK Query for API data (80%), createAsyncThunk for one-off async (15%), custom middleware special cases (5%)."`,
    example: `import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

export const fetchUsers = createAsyncThunk('users/fetch', async () => {
  const r = await fetch('/api/users');
  if (!r.ok) throw new Error(r.statusText);
  return r.json();
});

const slice = createSlice({
  name: 'users',
  initialState: { list: [], status: 'idle', error: null },
  reducers: {},
  extraReducers: (b) => {
    b.addCase(fetchUsers.pending,   (s) => { s.status = 'loading'; });
    b.addCase(fetchUsers.fulfilled, (s, a) => { s.status = 'succeeded'; s.list = a.payload; });
    b.addCase(fetchUsers.rejected,  (s, a) => { s.status = 'failed'; s.error = a.error.message; });
  },
});`,
  },

  {
    question: "Redux middleware (how it works)",
    difficulty: 'Hard',
    answer: `Middleware sits between dispatching an action and the moment that action reaches the reducer. It's a function with the signature store => next => action => ... that you can use to log, transform, pause, or spawn new actions.

Middleware runs in the order you register them. configureStore adds sensible defaults (redux-thunk, serializableCheck, immutableCheck) but you can extend them via getDefaultMiddleware().concat(mw).

Common uses:
- Logging actions and resulting state.
- Async flow (thunk, saga, RTK Query lifecycle).
- Analytics — dispatch certain action types to an analytics SDK.
- Localisation of errors / crash reporters.

Middleware is the extensibility seam of Redux and is what makes it flexible enough for huge apps.`,
    hinglish: `Middleware Redux ka extensibility mechanism hai. Dispatch aur reducer ke beech sit karta hai, actions ko intercept kar sakta hai. Interview me specifically "middleware ka use kya hai" aur "custom middleware kaise likhte ho" puchte hain.

**Middleware kya hai:**

Function jo dispatched action ko reducer tak pahuchne se pehle access deta hai.

**Signature:**
const middleware = store => next => action => {
  // Logic here
  return next(action);
};

**Breakdown:**
- store — { dispatch, getState }.
- next — next middleware in chain (ya reducer if last).
- action — the action being dispatched.

Curry function — 3 nested functions.

**Simple logger middleware example:**

const logger = (store) => (next) => (action) => {
  console.group(action.type);
  console.log('Previous State:', store.getState());
  console.log('Action:', action);
  const result = next(action);
  console.log('New State:', store.getState());
  console.groupEnd();
  return result;
};

**Middleware chain:**

Multiple middleware register karne pe chain banta hai:

dispatch(action) → middleware1 → middleware2 → middleware3 → reducer

Har middleware decide karta hai:
- Pass action to next (next(action)).
- Modify action before passing.
- Not pass (effectively cancel).
- Dispatch new action.
- Async wait before passing.

**Setup — with RTK:**

import { configureStore } from '@reduxjs/toolkit';
import logger from 'redux-logger';

const store = configureStore({
  reducer: {...},
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(logger, customMiddleware)
});

getDefaultMiddleware() returns:
- redux-thunk.
- immutableCheck (dev only).
- serializableCheck (dev only).
- actionCreatorCheck (dev only).

Concat your middleware at the end.

**Legacy — applyMiddleware:**

import { createStore, applyMiddleware, compose } from 'redux';
import thunk from 'redux-thunk';

const middlewares = [thunk, logger];
const store = createStore(
  rootReducer,
  compose(applyMiddleware(...middlewares))
);

**Common middleware uses:**

**1. Logging:**

redux-logger:
import logger from 'redux-logger';

middleware: (gdm) => gdm().concat(logger)

Logs:
- Action type.
- Payload.
- Previous state.
- Next state.

Development only — remove in production.

**2. Async flow — Thunk:**

Already covered — dispatch functions instead of objects.

**3. Analytics:**

Track specific actions:

const analyticsMiddleware = (store) => (next) => (action) => {
  const result = next(action);

  if (action.type === 'cart/itemAdded') {
    analytics.track('Product Added', {
      productId: action.payload.id,
      userId: store.getState().user.id
    });
  }

  if (action.type === 'checkout/completed') {
    analytics.track('Purchase', {
      total: action.payload.total,
      items: action.payload.items
    });
  }

  return result;
};

**4. Error reporting:**

const crashReporter = (store) => (next) => (action) => {
  try {
    return next(action);
  } catch (err) {
    console.error('Caught an exception!', err);
    Sentry.captureException(err, {
      extra: {
        action,
        state: store.getState()
      }
    });
    throw err;
  }
};

Errors with context captured in Sentry.

**5. Middleware for optimistic updates:**

const optimisticMiddleware = (store) => (next) => (action) => {
  if (action.meta?.optimistic) {
    // Apply optimistically first
    const result = next(action);

    // Try API
    fetch(action.meta.optimistic.endpoint, {
      method: 'POST',
      body: JSON.stringify(action.payload)
    }).catch(() => {
      // Rollback on failure
      store.dispatch({
        type: action.meta.optimistic.rollback,
        payload: action.payload
      });
    });

    return result;
  }
  return next(action);
};

**6. Debouncing:**

const debounceMiddleware = (store) => (next) => {
  const timers = {};

  return (action) => {
    if (action.meta?.debounce) {
      clearTimeout(timers[action.type]);
      timers[action.type] = setTimeout(() => {
        next(action);
      }, action.meta.debounce);
      return;
    }
    return next(action);
  };
};

Usage:
dispatch({
  type: 'SEARCH',
  payload: query,
  meta: { debounce: 300 }
});

**7. Authentication:**

const authMiddleware = (store) => (next) => (action) => {
  // Attach auth token to API-related actions
  if (action.meta?.requiresAuth) {
    const token = store.getState().auth.token;
    if (!token) {
      store.dispatch({ type: 'auth/redirect' });
      return;
    }
  }
  return next(action);
};

**8. Persistence:**

redux-persist internally middleware use karti hai storage save/load ke liye.

**9. Development helpers:**

**immutableCheck:**
Detects state mutations in dev.

**serializableCheck:**
Warns on non-serializable values (functions, Promises, Dates).

**actionCreatorCheck:**
Detects dispatched functions (should be actions).

Dev only — RTK adds these to configureStore defaults.

**10. RTK Query middleware:**

RTK Query uses middleware internally:
- Cache management.
- Request lifecycle.
- Automatic refetching.

Setup:
middleware: (gdm) => gdm().concat(api.middleware)

**Custom middleware — detailed example:**

Let's build a middleware that:
- Logs cart-related actions.
- Tracks analytics on specific actions.
- Attaches timestamps.

const customMiddleware = (store) => (next) => (action) => {
  // Add timestamp
  const timedAction = {
    ...action,
    meta: {
      ...action.meta,
      timestamp: Date.now()
    }
  };

  // Log cart actions
  if (action.type.startsWith('cart/')) {
    console.log('[Cart]', action.type, action.payload);
  }

  // Track analytics
  const trackedActions = ['user/loggedIn', 'checkout/completed', 'signup/completed'];
  if (trackedActions.includes(action.type)) {
    analytics.track(action.type, action.payload);
  }

  // Pass to next
  return next(timedAction);
};

**Middleware order matters:**

getDefaultMiddleware().concat(
  logger,      // Logs raw action
  analytics,   // Tracks before processing
  thunk,       // Default — handles functions
  api.middleware  // RTK Query
)

Actions flow through in registered order.

**When middleware DOESN'T call next:**

const blockerMiddleware = (store) => (next) => (action) => {
  if (action.type === 'DANGEROUS_ACTION') {
    console.warn('Blocked:', action);
    return; // doesn't call next
  }
  return next(action);
};

Action ko reducer tak nahi pahunchne diya.

**Async middleware:**

Middleware async bhi ho sakta hai:

const asyncMiddleware = (store) => (next) => async (action) => {
  if (action.meta?.wait) {
    await new Promise(r => setTimeout(r, action.meta.wait));
  }
  return next(action);
};

**Dispatching from middleware:**

const chainedMiddleware = (store) => (next) => (action) => {
  const result = next(action);

  // Chain another action
  if (action.type === 'order/placed') {
    store.dispatch({ type: 'cart/cleared' });
    store.dispatch({ type: 'ui/showNotification', payload: 'Order placed!' });
  }

  return result;
};

**Common patterns:**

**1. Side effects segregation:**
Middleware me side effects (API, analytics, storage) — reducers pure rakhte hain.

**2. Cross-cutting concerns:**
Logging, error reporting, authentication — repeat nahi karna harekh me.

**3. Conditional dispatch:**
State-dependent dispatching.

**4. Request/response handling:**
Normalizing responses before reducer.

**Testing middleware:**

const next = jest.fn();
const store = {
  getState: jest.fn(() => ({})),
  dispatch: jest.fn()
};
const action = { type: 'TEST' };

logger(store)(next)(action);

expect(next).toHaveBeenCalledWith(action);

**Types with TypeScript:**

import { Middleware } from '@reduxjs/toolkit';

const myMiddleware: Middleware<{}, RootState> =
  (storeAPI) => (next) => (action) => {
    // ...
    return next(action);
  };

**Interview answer:**
"Middleware Redux ka extensibility seam hai — dispatch aur reducer ke beech sit karta hai. Signature store => next => action => {} — curry function. Purpose: logging actions aur state diffs (redux-logger), async flow (thunk function dispatch, saga generators, observable RxJS streams), analytics (specific action types pe events fire karo — 'cart/itemAdded', 'checkout/completed'), crash reporting (Sentry me errors + state context send karo), authentication (tokens attach), debouncing (meta.debounce property pe setTimeout wrap), optimistic updates with rollback, aur RTK Query uses middleware internally cache management ke liye. configureStore (RTK) by default: thunk, immutableCheck, serializableCheck, actionCreatorCheck (dev only). Extend via getDefaultMiddleware().concat(logger, api.middleware, customMw). Middleware order matters — actions flow through registered order me. Each middleware can: pass action (next(action)), modify action, not pass (block), dispatch new action, or async wait. Clean separation: side effects (API, analytics, storage) middleware me, reducers pure rakho. Signature TypeScript typed via @reduxjs/toolkit's Middleware<{}, RootState>."`,
    example: `// Logger middleware
const logger = (store) => (next) => (action) => {
  console.group(action.type);
  console.log('prev', store.getState());
  const result = next(action);
  console.log('next', store.getState());
  console.groupEnd();
  return result;
};

configureStore({
  reducer,
  middleware: (get) => get().concat(logger),
});`,
  },

  {
    question: "Redux Persist and rehydration",
    difficulty: 'Hard',
    answer: `Redux Persist saves your Redux state to storage (localStorage on web, AsyncStorage on React Native, MMKV via adapters) and reloads it on app start — this is called rehydration.

Setup: wrap your root reducer with persistReducer, pass the persisted reducer to configureStore, and wrap your app in <PersistGate> which delays rendering until state has been rehydrated.

You control what gets persisted with whitelist/blacklist on the reducer level or with transforms for fine-grained control. Avoid persisting UI-only state and tokens (tokens should be in secure storage).

Versioning: provide a version and migrate function to handle shape changes across releases, otherwise old users will load incompatible state.`,
    hinglish: `Redux Persist popular library hai jo Redux state ko persistent storage me save karti hai aur app reload pe restore karti hai. User experience critical hai — reload pe cart empty na ho, login maintain rahe. Interview me specifically "state persistence kaise karte ho" aata hai.

**Problem jo solve karti hai:**

Default Redux state memory-only hai:
- Page refresh — state gone.
- App close/reopen — state gone.
- Tab close — state gone.

Problems:
- User logged in tha, refresh pe logout.
- Shopping cart items lost.
- User preferences (theme, language) lost.
- Forms in progress lost.

**Redux Persist solution:**

State ko external storage me save karo:
- Web: localStorage, sessionStorage, IndexedDB.
- React Native: AsyncStorage, MMKV, Expo SecureStore.

App load pe automatically restore.

**Installation:**

npm install redux-persist

**Basic setup:**

**1. Create persist config:**
import storage from 'redux-persist/lib/storage'; // localStorage web, AsyncStorage RN
import { persistReducer, persistStore } from 'redux-persist';

const persistConfig = {
  key: 'root',           // storage key
  version: 1,
  storage,               // storage engine
  whitelist: ['user', 'cart'], // only persist these
  // blacklist: ['ui'],   // alternative — don't persist these
};

**2. Wrap root reducer:**
import { combineReducers } from '@reduxjs/toolkit';

const rootReducer = combineReducers({
  user: userSlice.reducer,
  cart: cartSlice.reducer,
  ui: uiSlice.reducer,
});

const persistedReducer = persistReducer(persistConfig, rootReducer);

**3. Configure store with persisted reducer:**
import { configureStore } from '@reduxjs/toolkit';

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        // Ignore redux-persist action types
        ignoredActions: ['persist/PERSIST', 'persist/REHYDRATE'],
      },
    }),
});

export const persistor = persistStore(store);

**4. Wrap app with PersistGate:**
import { PersistGate } from 'redux-persist/integration/react';

function App() {
  return (
    <Provider store={store}>
      <PersistGate loading={<Spinner />} persistor={persistor}>
        <AppContent />
      </PersistGate>
    </Provider>
  );
}

PersistGate waits for rehydration before rendering children — ensures state is ready.

**Rehydration lifecycle:**

1. App starts.
2. Store created (initial state).
3. Redux Persist reads storage.
4. Dispatches REHYDRATE action with saved state.
5. Reducer merges saved state with current.
6. PersistGate releases app rendering.

**Storage engines:**

**Web:**
- redux-persist/lib/storage — localStorage (default).
- redux-persist/lib/storage/session — sessionStorage.
- redux-persist/lib/storage/engines — IndexedDB (via localForage).

**React Native:**
- @react-native-async-storage/async-storage — standard.
- react-native-mmkv — faster alternative.
- expo-secure-store — encrypted (via custom adapter).

**Custom storage:**

const customStorage = {
  setItem: async (key, value) => { ... },
  getItem: async (key) => { ... },
  removeItem: async (key) => { ... },
};

const persistConfig = {
  key: 'root',
  storage: customStorage,
};

**Whitelist vs Blacklist:**

**whitelist — opt-in:**
whitelist: ['user', 'cart', 'preferences']
// Only these slices persisted

**blacklist — opt-out:**
blacklist: ['ui', 'form']
// Everything except these

**What NOT to persist:**

**1. UI-only state:**
- Modal open/closed.
- Current tab.
- Animation state.
- Dropdown open.

Transient — no value persisting.

**2. Sensitive data:**
- Passwords.
- API tokens (use secure storage).
- Credit card numbers.
- Social security numbers.

LocalStorage accessible to XSS attacks.

**3. Large data:**
LocalStorage limit ~5-10MB.

**4. Server state:**
API data should be refetched on load, not persisted. RTK Query handles this.

**5. User preferences — usually OK:**
Theme, language, layout preferences.

**Nested persist config:**

Different slices, different options:

const rootPersistConfig = {
  key: 'root',
  storage,
  blacklist: ['user'] // don't persist here
};

const userPersistConfig = {
  key: 'user',
  storage,
  whitelist: ['profile'] // only persist profile within user
};

const rootReducer = combineReducers({
  user: persistReducer(userPersistConfig, userReducer),
  cart: cartReducer,
});

const persistedRootReducer = persistReducer(rootPersistConfig, rootReducer);

**Transforms — custom serialization:**

For complex data (dates, Maps, Sets):

import { createTransform } from 'redux-persist';

const dateTransform = createTransform(
  // Outbound (state → storage)
  (inboundState, key) => {
    return {
      ...inboundState,
      date: inboundState.date.toISOString()
    };
  },
  // Inbound (storage → state)
  (outboundState, key) => {
    return {
      ...outboundState,
      date: new Date(outboundState.date)
    };
  },
  { whitelist: ['user'] } // apply to specific slices
);

const persistConfig = {
  key: 'root',
  storage,
  transforms: [dateTransform],
};

**Versioning + Migrations:**

Critical for production apps:

const migrations = {
  // v0 → v1: add new field
  1: (state) => ({
    ...state,
    user: {
      ...state.user,
      preferences: { theme: 'light' }
    }
  }),
  // v1 → v2: rename field
  2: (state) => ({
    ...state,
    user: {
      ...state.user,
      displayName: state.user.name
    }
  })
};

import { createMigrate } from 'redux-persist';

const persistConfig = {
  key: 'root',
  storage,
  version: 2,
  migrate: createMigrate(migrations, { debug: false }),
};

Flow:
1. User updates app from v1 to v2.
2. Saved state has version 1.
3. Redux Persist detects version mismatch.
4. Runs migration from 1 → 2.
5. New state matches current schema.

Without versioning:
- v2 expects new field.
- Old state doesn't have it.
- undefined field crashes.

**Debugging:**

Clear persist:
import { purge } from 'redux-persist';
persistor.purge(); // clear storage

Pause persist:
persistor.pause();
persistor.persist();

Manual flush:
persistor.flush(); // save immediately

**Testing persisted state:**

Beforeeach:
beforeEach(() => {
  localStorage.clear();
});

Create fresh store for tests.

**React Native specific:**

AsyncStorage async nature:

import AsyncStorage from '@react-native-async-storage/async-storage';

const persistConfig = {
  key: 'root',
  storage: AsyncStorage,
};

Everything else same.

**MMKV — faster alternative:**

import { MMKV } from 'react-native-mmkv';

const storage = new MMKV();

const mmkvStorage = {
  setItem: (key, value) => {
    storage.set(key, value);
    return Promise.resolve(true);
  },
  getItem: (key) => {
    const value = storage.getString(key);
    return Promise.resolve(value);
  },
  removeItem: (key) => {
    storage.delete(key);
    return Promise.resolve();
  },
};

const persistConfig = {
  key: 'root',
  storage: mmkvStorage,
};

~30x faster than AsyncStorage.

**Alternative approaches:**

**1. Manual persistence:**

store.subscribe(() => {
  const state = store.getState();
  localStorage.setItem('redux-state', JSON.stringify({
    user: state.user,
    cart: state.cart,
  }));
});

const preloadedState = JSON.parse(localStorage.getItem('redux-state') || '{}');

const store = configureStore({
  reducer: rootReducer,
  preloadedState,
});

Simple, but no versioning, debouncing, async storage issues.

**2. Zustand persist middleware:**

Zustand ka built-in:
import { persist } from 'zustand/middleware';

const useStore = create(persist(
  (set) => ({ ... }),
  { name: 'storage-key' }
));

Simpler API if using Zustand.

**3. Browser APIs directly:**

localStorage:
localStorage.setItem('key', JSON.stringify(data));
JSON.parse(localStorage.getItem('key'));

Sync, simple, 5-10MB limit.

**Common gotchas:**

**1. Non-serializable values:**
Dates, Maps, Sets, functions don't serialize to JSON.

Fix: Transforms.

**2. Memory leak:**
PersistGate loading spinner me component stuck agar persistor never ready.

Fix: Check persistor.purge() on errors.

**3. Serializable check warnings:**
RTK warnings about persist action types.

Fix: Ignore in middleware config (shown above).

**4. Storage quota exceeded:**
LocalStorage limit hit.

Fix: Use IndexedDB or MMKV, reduce persisted state.

**5. State shape changes without migration:**
App crashes for existing users.

Fix: Always version + migrate.

**6. Persisting too much:**
UI state me modal toggle persist ho gaya — UX weird.

Fix: Whitelist specific slices.

**Interview answer:**
"Redux Persist library Redux state ko persistent storage (web me localStorage, React Native me AsyncStorage/MMKV) me save karti hai aur app launch pe rehydrate karti hai — user experience ke liye critical (login maintain, cart items preserved). Setup: persistConfig (key, storage, whitelist/blacklist, version) banao, persistReducer se root reducer wrap karo, configureStore me persistedReducer pass karo, app me <PersistGate persistor={persistor}> wrap karo jo rehydration complete hone tak children render nahi karta. Persist: user state, cart, preferences. NOT persist: UI transient state (modals, animation), tokens (secure storage me — localStorage XSS vulnerable), server state (refetch better — RTK Query handle karta hai), large data (5-10MB limit). Critical: versioning + migrate function — state shape change pe production users ka state break hone se bachta hai; createMigrate(migrations, options) se versions handle karo. Transforms custom serialization ke liye (Dates, Maps, Sets JSON me nahi serialize). React Native me AsyncStorage default but MMKV ~30x faster. Common gotchas: non-serializable values warnings (Dates ke liye transforms), serializable check RTK warnings (ignoredActions config), storage quota exceeded (IndexedDB alternative)."`,
    example: `import storage from 'redux-persist/lib/storage';
import { persistReducer, persistStore } from 'redux-persist';

const persistConfig = { key: 'root', version: 1, storage, whitelist: ['user', 'cart'] };
const persisted = persistReducer(persistConfig, rootReducer);
const store = configureStore({ reducer: persisted });
const persistor = persistStore(store);

<Provider store={store}><PersistGate persistor={persistor}>{app}</PersistGate></Provider>`,
  },

  {
    question: "Normalizing state and entity adapter",
    difficulty: 'Medium',
    answer: `When your state contains lists of entities (users, posts, orders), storing them as arrays becomes messy — lookups are O(n), updates require array scans, and nested data duplicates values.

The fix is normalization: store entities in a dictionary keyed by id, with an array of ids for order. For example, state.users looks like { byId: { 1: {...}, 2: {...} }, allIds: [1, 2] }.

Redux Toolkit's createEntityAdapter does this for you. It provides pre-built reducers (addOne, upsertMany, removeById, updateOne) and selectors (selectById, selectAll, selectIds) so you don't rewrite the plumbing.

Normalization shines when the same entity appears in many places, when you edit items often, and when data comes from an API that references entities by id.`,
    hinglish: `Jab Redux state me entities (users, posts, orders, products) ki lists hoti hain, raw arrays me store karna problematic ho jata hai scale pe. Normalization industry standard pattern hai. Interview me specifically "state kaise structure karte ho lists ke liye" aata hai.

**Problem — nested arrays:**

const state = {
  posts: [
    { id: 1, title: 'Post 1', author: { id: 1, name: 'A' }, comments: [...] },
    { id: 2, title: 'Post 2', author: { id: 1, name: 'A' }, comments: [...] },
  ],
  users: [
    { id: 1, name: 'A' },
    { id: 2, name: 'B' }
  ]
};

Issues:
1. **Lookups O(n):**
posts.find(p => p.id === 42) — iterate through all.

2. **Updates require array scan:**
posts.map(p => p.id === 42 ? { ...p, title: 'New' } : p)

3. **Duplication:**
Author data duplicated in each post.

4. **Sync issues:**
Update user name — must find and update in all posts.

5. **Memory usage:**
Multiple copies of same data.

**Normalization — the fix:**

Entities ko dictionaries me by ID store karo, order ke liye separate array:

const state = {
  posts: {
    byId: {
      1: { id: 1, title: 'Post 1', authorId: 1, commentIds: [1, 2] },
      2: { id: 2, title: 'Post 2', authorId: 1, commentIds: [3] },
    },
    allIds: [1, 2]
  },
  users: {
    byId: {
      1: { id: 1, name: 'A' },
      2: { id: 2, name: 'B' }
    },
    allIds: [1, 2]
  },
  comments: {
    byId: {
      1: { id: 1, text: 'Comment 1' },
      2: { id: 2, text: 'Comment 2' },
      3: { id: 3, text: 'Comment 3' }
    },
    allIds: [1, 2, 3]
  }
};

**Benefits:**

**1. O(1) lookup:**
state.posts.byId[42];

**2. Efficient updates:**
state.posts.byId[42] = { ...state.posts.byId[42], title: 'New' };

**3. No duplication:**
Author ka data users.byId[1] me — posts me sirf authorId reference.

**4. Easier sync:**
User name update karo users.byId[1] me — saari posts automatically "updated" (via lookup).

**5. Faster React:**
Smaller slices me change — fewer re-renders.

**Database-style:**

Yeh database normalization ki tarah hai:
- Primary tables (users, posts).
- Foreign keys (authorId, postId).
- Many-to-many relations via join tables.

**Standard shape:**

{
  byId: { [id]: entity },
  allIds: [id1, id2, id3],
  // Optional
  ids: [], // alternative to allIds
  entities: {}, // alternative to byId
}

**Problem — manual normalization:**

Manual se painful:

function postsReducer(state, action) {
  switch (action.type) {
    case 'posts/added':
      return {
        byId: { ...state.byId, [action.payload.id]: action.payload },
        allIds: [...state.allIds, action.payload.id]
      };
    case 'posts/updated':
      return {
        ...state,
        byId: {
          ...state.byId,
          [action.payload.id]: {
            ...state.byId[action.payload.id],
            ...action.payload.changes
          }
        }
      };
    case 'posts/removed':
      const { [action.payload]: _, ...rest } = state.byId;
      return {
        byId: rest,
        allIds: state.allIds.filter(id => id !== action.payload)
      };
  }
}

Repeat for every entity type.

**Solution — createEntityAdapter (RTK):**

import { createEntityAdapter, createSlice } from '@reduxjs/toolkit';

const usersAdapter = createEntityAdapter({
  // Optional: identify ID field (default 'id')
  selectId: (user) => user.userId,

  // Optional: sort function
  sortComparer: (a, b) => a.name.localeCompare(b.name),
});

const usersSlice = createSlice({
  name: 'users',
  initialState: usersAdapter.getInitialState({
    // Additional state
    status: 'idle',
    error: null,
  }),
  reducers: {
    // Use adapter's built-in reducers
    userAdded: usersAdapter.addOne,
    userUpdated: usersAdapter.updateOne,
    userRemoved: usersAdapter.removeOne,
    usersLoaded: usersAdapter.setAll,

    // Custom reducers
    customAction(state, action) {
      // state.entities is the byId
      // state.ids is allIds
    }
  },
});

**Initial state shape from getInitialState:**

usersAdapter.getInitialState({ status: 'idle' })
// Returns:
// {
//   ids: [],
//   entities: {},
//   status: 'idle'
// }

**Built-in reducers:**

**Add:**
- addOne(state, user) — add single entity.
- addMany(state, users) — add multiple.

**Set:**
- setOne(state, user) — add or replace single.
- setMany(state, users) — add or replace multiple.
- setAll(state, users) — replace entire collection.

**Update:**
- updateOne(state, { id, changes }) — partial update.
- updateMany(state, updates) — multiple partial updates.

**Upsert:**
- upsertOne(state, user) — add or merge update.
- upsertMany(state, users) — add or merge multiple.

**Remove:**
- removeOne(state, id) — remove by id.
- removeMany(state, ids) — remove multiple.
- removeAll(state) — remove all.

**Selectors — getSelectors:**

const selectors = usersAdapter.getSelectors((state) => state.users);

selectors.selectAll(state);     // array of entities
selectors.selectById(state, 42); // entity by id
selectors.selectIds(state);     // array of ids
selectors.selectEntities(state); // byId object
selectors.selectTotal(state);   // count

Named exports for clarity:
export const {
  selectAll: selectAllUsers,
  selectById: selectUserById,
  selectIds: selectUserIds,
  selectTotal: selectTotalUsers,
} = usersAdapter.getSelectors((state) => state.users);

Component usage:
const users = useSelector(selectAllUsers);
const user = useSelector(state => selectUserById(state, userId));

**Combining with async thunk:**

const fetchUsers = createAsyncThunk('users/fetch', async () => {
  const response = await fetch('/api/users');
  return response.json();
});

const usersSlice = createSlice({
  name: 'users',
  initialState: usersAdapter.getInitialState({ status: 'idle' }),
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.status = 'succeeded';
        usersAdapter.setAll(state, action.payload);
      });
  },
});

**Nested entity relations:**

Posts have comments:

Normalized:
{
  posts: {
    entities: {
      1: { id: 1, title: 'Post 1', commentIds: [1, 2] }
    },
    ids: [1]
  },
  comments: {
    entities: {
      1: { id: 1, text: 'Great post!', postId: 1 },
      2: { id: 2, text: 'Thanks!', postId: 1 }
    },
    ids: [1, 2]
  }
}

Access comments of post:
const post = selectPostById(state, 1);
const comments = post.commentIds.map(id => selectCommentById(state, id));

**normalizr library — denormalization:**

API se normalized response:

import { normalize, schema } from 'normalizr';

const user = new schema.Entity('users');
const comment = new schema.Entity('comments', { commenter: user });
const post = new schema.Entity('posts', {
  author: user,
  comments: [comment]
});

const normalizedData = normalize(apiResponse, post);
// {
//   result: 1,
//   entities: {
//     users: { 1: {...} },
//     comments: { 1: {...} },
//     posts: { 1: {...} }
//   }
// }

useful for complex nested API responses.

**When to normalize:**

**Always normalize when:**
- Same entity appears in multiple places.
- Entities are updated independently.
- Large lists (100+ items).
- Entities referenced across slices.

**Skip normalization for:**
- Small lists (10-20 items).
- One-time data.
- Entirely view-model specific data.
- Prototype/MVP stage.

**RTK Query auto-normalizes:**

RTK Query internally stores data by cache key. Not full normalization but handles common cases.

For complex normalization, use createEntityAdapter.

**Advanced patterns:**

**1. Pagination:**

state.posts = {
  ids: [1, 2, 3, ...],  // current page
  entities: { ... },
  totalCount: 100,
  currentPage: 1,
  pageSize: 10,
}

**2. Multiple sort orders:**

state.posts = {
  entities: { ... },
  idsByDate: [...],
  idsByPopularity: [...],
  idsByAuthor: {
    userId1: [...],
    userId2: [...]
  }
}

**3. Filtered views:**

const selectActiveUsers = createSelector(
  selectAllUsers,
  (users) => users.filter(u => u.active)
);

**Performance comparison:**

Normalized:
- Lookup: O(1) — direct hash access.
- Update: O(1) — direct access + spread.
- Add: O(1) — append to ids array.
- Delete: O(n) — filter ids (small).

Array:
- Lookup: O(n) — find.
- Update: O(n) — map.
- Add: O(1) — push.
- Delete: O(n) — filter.

Scale 1000 items — normalized 1000x faster for lookups/updates.

**Common gotchas:**

**1. Forgetting to update allIds:**
Adding to byId but not ids = entity "exists" but not iterable.

Fix: Use adapter methods.

**2. Sort order maintenance:**
Manual normalization me sort explicitly handle karo.

Adapter: sortComparer option.

**3. Circular references:**
Post references commentIds, comments reference postId. Infinite loop in denormalization.

Fix: Design relationships carefully.

**4. Memory for deeply normalized data:**
Over-normalization me simple reads expensive.

Fix: Balance normalization — not every nested object needs own slice.

**Interview answer:**
"Normalization lists ko database-style me store karna hai — entities dictionary by ID me, aur separate array for order: { byId: { 1: {...}, 2: {...} }, allIds: [1, 2] } ya RTK ka { entities: { 1: {...} }, ids: [1] }. Benefits: O(1) lookup (array.find O(n)), O(1) updates, no duplication (author id reference, actual data users slice me), easier sync (user name update → saari jagah consistent via lookup), fewer React re-renders (smaller change slices). Redux Toolkit ka createEntityAdapter yeh sab built-in deta hai: pre-built reducers (addOne, addMany, upsertOne, upsertMany, setOne, setAll, updateOne, removeOne, removeMany, removeAll) aur pre-built selectors (selectById, selectAll, selectIds, selectTotal) via getSelectors(state => state.users). Configuration: selectId optional (default 'id' field), sortComparer optional sort maintain karne ke liye. Combine with extraReducers in createAsyncThunk — on fulfilled, adapter.setAll(state, action.payload). Nested relations: post.commentIds array of comment IDs, comment entities separate slice me. normalizr library se nested API responses normalize kar sakte hain — schema.Entity se relationships define. Normalize when entity in multiple places, independent updates, 100+ items, cross-slice references."`,
    example: `import { createEntityAdapter, createSlice } from '@reduxjs/toolkit';

const usersAdapter = createEntityAdapter();
const slice = createSlice({
  name: 'users',
  initialState: usersAdapter.getInitialState({ status: 'idle' }),
  reducers: {
    userAdded: usersAdapter.addOne,
    usersLoaded: usersAdapter.setAll,
  },
});
const sel = usersAdapter.getSelectors((s) => s.users);
// sel.selectById(state, id), sel.selectAll(state)`,
  },

  {
    question: "Memoized selectors with reselect",
    difficulty: 'Hard',
    answer: `Reselect is a library for creating memoized selectors — they recompute only when their inputs change.

A selector built with createSelector takes an array of input selectors and a result function. The result function runs only when at least one input selector returns a new value (by reference).

This matters because useSelector re-renders a component if the selector's return reference changes. If you do expensive filtering/sorting inline, every unrelated state change can cause the component to re-render.

Rule of thumb: for direct reads (state.user.name), inline selectors are fine. For derived data (filtered lists, sorted arrays, summed totals), use createSelector so the derivation runs once and the returned reference is stable.`,
    hinglish: `Reselect library memoized selectors banane ke liye. Derived data (filtered lists, computed totals) ke liye performance critical hai. Interview me specifically "unnecessary re-renders kaise prevent karte ho" me yeh aata hai.

**Problem — derived data me performance:**

Shopping cart me total calculate karna:

function Cart() {
  const total = useSelector(state =>
    state.cart.items.reduce((sum, item) => sum + item.price * item.qty, 0)
  );
  return <div>Total: {total}</div>;
}

Problem 1 — Runs on every store change:
Any state change me useSelector selector run hota hai. Even if cart.items didn't change, selector runs.

Problem 2 — Reference inequality trigger re-render:
Agar selector object/array return karta hai, every call new reference = re-render always.

Example:
useSelector(state => ({
  items: state.cart.items,
  total: state.cart.items.reduce(...)
}));
// Every call new object → re-render always

**Solution — Reselect (createSelector):**

Memoized selectors — same inputs = same outputs (cached):

import { createSelector } from '@reduxjs/toolkit';
// Or: import { createSelector } from 'reselect';

const selectItems = (state) => state.cart.items;

const selectCartTotal = createSelector(
  [selectItems],              // Input selectors
  (items) => items.reduce(    // Result function
    (sum, item) => sum + item.price * item.qty,
    0
  )
);

// Usage
const total = useSelector(selectCartTotal);

**How it works:**

1. First call: selectItems runs, gets items. Result function runs with items. Cache [items → total].

2. Next call: selectItems runs again. If returned items === previous items (same reference), return cached total. Result function NOT called.

3. If items reference changed (state.cart.items got new reference): run result function, cache new.

**Reference equality (===) is key:**

Redux reducers return new state on changes but preserve unchanged slices:

cart.items new array only if items modified.
Other state changes don't create new items array → === check pass → cached result.

**Multiple input selectors:**

const selectItems = (state) => state.cart.items;
const selectCurrency = (state) => state.cart.currency;
const selectTaxRate = (state) => state.user.location.taxRate;

const selectCartSummary = createSelector(
  [selectItems, selectCurrency, selectTaxRate],
  (items, currency, taxRate) => {
    const subtotal = items.reduce((s, i) => s + i.price * i.qty, 0);
    const tax = subtotal * taxRate;
    return {
      subtotal,
      tax,
      total: subtotal + tax,
      currency
    };
  }
);

Result recomputes only when any input selector returns new reference.

**Rule of thumb:**

**Inline selector OK:**
- Direct primitive reads: state.user.name.
- Simple nested: state.posts.byId[id].
- Already-stored arrays: state.cart.items (returning existing array reference).

**createSelector needed:**
- Filtering: items.filter(...).
- Sorting: items.sort(...).
- Mapping: items.map(...).
- Aggregation: items.reduce(...).
- Combining multiple slices.
- Returning objects/arrays computed on fly.

**Examples — when to memoize:**

**1. Filtered list:**

const selectActiveUsers = createSelector(
  (state) => state.users.list,
  (users) => users.filter(u => u.active)
);

Without memo: every call creates new filtered array → re-render.

**2. Sorted list:**

const selectSortedPosts = createSelector(
  [(state) => state.posts.list, (state) => state.sort.field],
  (posts, sortField) => [...posts].sort((a, b) => a[sortField].localeCompare(b[sortField]))
);

**3. Aggregation:**

const selectUserStats = createSelector(
  (state) => state.users.list,
  (users) => ({
    total: users.length,
    active: users.filter(u => u.active).length,
    admin: users.filter(u => u.role === 'admin').length,
  })
);

**4. Joining normalized data:**

const selectPostsWithAuthors = createSelector(
  [(state) => state.posts.entities, (state) => state.users.entities, (state) => state.posts.ids],
  (postsById, usersById, postIds) =>
    postIds.map(id => ({
      ...postsById[id],
      author: usersById[postsById[id].authorId]
    }))
);

**With parameters — pure selector factory:**

createSelector me direct parameters nahi — pattern different:

**Method 1 — props as input selector:**

const selectPostById = createSelector(
  [
    (state) => state.posts.entities,
    (state, postId) => postId  // props as second arg
  ],
  (postsById, postId) => postsById[postId]
);

// Usage
const post = useSelector(state => selectPostById(state, 42));

Problem: shared cache across different ids = constant recompute.

**Method 2 — createSelector factory:**

const makeSelectPostById = () => createSelector(
  [
    (state) => state.posts.entities,
    (state, postId) => postId
  ],
  (postsById, postId) => postsById[postId]
);

// Each component instance gets own selector
function PostCard({ postId }) {
  const selectPost = useMemo(makeSelectPostById, []);
  const post = useSelector(state => selectPost(state, postId));
  return <div>{post.title}</div>;
}

Per-component cache — no thrashing.

**Reselect's createSelector vs RTK version:**

@reduxjs/toolkit re-exports createSelector:
import { createSelector } from '@reduxjs/toolkit';
// Same as reselect

In RTK 2.0+, enhanced:
import { createSelector } from '@reduxjs/toolkit';

With default options optimized for RTK patterns.

**Alternative — createDraftSafeSelector:**

For selectors that might be called during reducers:

import { createDraftSafeSelector } from '@reduxjs/toolkit';

const selector = createDraftSafeSelector(
  [input1, input2],
  (a, b) => a + b
);

Safe to call in Immer drafts (reducers).

**Advanced — custom memoization:**

For custom equality (deep equal):

import { createSelectorCreator, defaultMemoize } from 'reselect';
import isEqual from 'lodash/isEqual';

const createDeepEqualSelector = createSelectorCreator(
  defaultMemoize,
  isEqual  // custom equality
);

const selectExpensive = createDeepEqualSelector(
  [(state) => state.data],
  (data) => processData(data)
);

Useful when input is deep-equal but reference-unequal.

**useSelector with shallowEqual:**

import { useSelector, shallowEqual } from 'react-redux';

const user = useSelector(
  (state) => ({ name: state.user.name, email: state.user.email }),
  shallowEqual // custom equality
);

Fresh object each call, but shallow equality prevents re-render if values same.

Alternative to createSelector for component-local use.

**Debugging selectors:**

Reselect provides recompute tracking:

selectCartTotal.recomputations(); // how many times result function ran
selectCartTotal.resetRecomputations();

Log to monitor:
console.log('Recomputed:', selectCartTotal.recomputations());

Should stay low — spikes indicate re-selector issue.

**Common mistakes:**

**1. Returning new object inline:**

// BAD
useSelector(state => ({ a: state.a, b: state.b }));
// New object every call → re-render always

**Fix:**
useSelector(state => state.a); // separate selections
useSelector(state => state.b);

Or:
const selectAB = createSelector(...);
useSelector(selectAB);

Or:
useSelector(..., shallowEqual);

**2. Spreading in selector:**

// BAD
const selectFirstTwo = createSelector(
  selectItems,
  (items) => [...items].slice(0, 2)
);
// New array even if items same — but Reselect's === check catches if items same

Actually OK — cached after first.

Problem is mutation:
// WORSE
const selectSorted = createSelector(
  selectItems,
  (items) => items.sort() // mutates input!
);

Fix: [...items].sort()

**3. Multiple inline selectors doing same work:**

useSelector(state => state.cart.items.filter(i => i.active));
useSelector(state => state.cart.items.filter(i => i.active).length);

Both compute filter each time. Combine into one createSelector.

**4. Passing primitives through input selectors:**

const selectUserById = createSelector(
  [state => state.users, (_, userId) => userId],
  (users, userId) => users[userId]
);

userId primitive — === check fine. Different ids = different cache. Use factory for multiple ids per component.

**5. Over-memoization:**

Simple state.user.name — just inline, memoization overhead not worth it.

**Performance impact — real example:**

Dashboard with many widgets:
- Without memo: scroll triggers 100 widgets re-render → lag.
- With memo: only changed slices trigger affected widgets → smooth.

**React Compiler (experimental):**

React Compiler auto-memoizes useSelector returns. May reduce createSelector need in future.

For now, createSelector industry standard.

**Interview answer:**
"Reselect library memoized selectors banane ke liye — createSelector input selectors ka array leta hai aur result function. Result function sirf tab run hoti hai jab koi input selector naya reference return kare (=== check). Yeh matter karta hai kyunki useSelector reference inequality pe component re-render karti hai — expensive filtering/sorting/aggregation inline karne pe every unrelated state change pe component re-render hoga. Rule of thumb: direct primitive reads (state.user.name) inline fine; derived data (filtered lists, sorted arrays, summed totals, mapped transformations, combined slices) ke liye createSelector jaroor. Advanced patterns: input selector as second arg for parameters (state, props), but shared cache issue — fix with factory pattern (makeSelectById per component via useMemo). RTK re-exports createSelector, createDraftSafeSelector reducer-safe variant deti hai. Custom equality via createSelectorCreator + lodash isEqual deep equality ke liye. Debugging: selector.recomputations() se cache hits/misses track. Common mistakes: returning new object inline (new reference every call → re-render), spreading inside selector mutating input (items.sort() mutates — use [...items].sort()), over-memoization simple reads me (overhead > benefit). Alternative: useSelector with shallowEqual from react-redux for object/array selections — fresh object but shallow equality prevents re-render."`,
    example: `import { createSelector } from '@reduxjs/toolkit';

const selectItems = (s) => s.cart.items;
const selectCurrency = (s) => s.cart.currency;

export const selectCartTotal = createSelector(
  [selectItems, selectCurrency],
  (items, currency) => ({
    total: items.reduce((s, i) => s + i.price * i.qty, 0),
    currency,
  })
);`,
  },

  {
    question: "React-Redux: useSelector and useDispatch",
    difficulty: 'Medium',
    answer: `In React, you connect components to Redux with two hooks.

useSelector takes a selector function and returns the selected piece of state. The component re-renders when the selector's return value changes by reference comparison (strict ===).

useDispatch returns the store's dispatch function so you can send actions.

Important rules:
Return the smallest slice of state the component needs — selecting the whole state causes re-renders on any change.
Avoid returning a new object/array from useSelector on every call unless you memoize — otherwise reference changes trigger re-renders.
For derived data, build selectors with createSelector.

For class components or where you prefer, connect(mapState, mapDispatch) is still available but hooks are the default.`,
    hinglish: `react-redux library React aur Redux ko connect karti hai. Modern approach hooks-based hai (2019+) — pehle class components ke liye connect() HOC use hoti thi. Interview me specifically "React components Redux store se kaise connect karte ho" aata hai.

**Setup — Provider:**

Store ko React tree me inject karte hain:

import { Provider } from 'react-redux';
import { store } from './store';

function App() {
  return (
    <Provider store={store}>
      <AppContent />
    </Provider>
  );
}

Context API internally use — descendants ko store milta hai.

**useSelector — read state:**

Hook jo state se specific piece read kare:

import { useSelector } from 'react-redux';

function UserProfile() {
  const name = useSelector(state => state.user.name);
  const email = useSelector(state => state.user.email);

  return (
    <div>
      <h2>{name}</h2>
      <p>{email}</p>
    </div>
  );
}

**useSelector behavior:**

1. Component mount pe selector run hota hai.
2. Component store ko subscribe karta hai.
3. Any store update pe selector re-run hota hai.
4. Agar new return value !== old (reference inequality) — component re-render.
5. Component unmount pe unsubscribe.

**Reference equality (===) critical:**

const user = useSelector(state => state.user); // Entire user object

Re-renders on ANY user slice change (name, email, etc.).

Better — select specific:
const name = useSelector(state => state.user.name); // only re-render on name change

**Multiple selections:**

Separate calls preferred:
const name = useSelector(state => state.user.name);
const email = useSelector(state => state.user.email);
const theme = useSelector(state => state.ui.theme);

Vs single combined:
const { name, email, theme } = useSelector(state => ({
  name: state.user.name,
  email: state.user.email,
  theme: state.ui.theme
}));
// Object new every call → re-render always

Fix for combined:
import { shallowEqual } from 'react-redux';

const { name, email, theme } = useSelector(
  state => ({...}),
  shallowEqual // shallow comparison
);

**Common patterns:**

**1. Direct primitive reads:**
const userName = useSelector(state => state.user.name);

**2. Entity by ID:**
const user = useSelector(state => state.users.entities[userId]);

**3. Derived data — memoize:**
const activeUsers = useSelector(selectActiveUsers); // createSelector

**4. With local state transformation:**
const items = useSelector(state => state.cart.items);
const sortedItems = useMemo(
  () => [...items].sort((a, b) => a.name.localeCompare(b.name)),
  [items]
);

Note: useMemo not useSelector — transformation on client.

**useDispatch — send actions:**

Hook returning dispatch function:

import { useDispatch } from 'react-redux';
import { increment, addItem } from './slice';

function Counter() {
  const dispatch = useDispatch();

  return (
    <button onClick={() => dispatch(increment())}>
      Increment
    </button>
  );
}

**useDispatch patterns:**

**1. Simple dispatch:**
dispatch({ type: 'cart/itemAdded', payload: item });
dispatch(itemAdded(item)); // action creator

**2. Multiple dispatches:**
function handleCheckout() {
  dispatch(validateCart());
  dispatch(processPayment());
  dispatch(clearCart());
}

**3. Async dispatch (thunk):**
async function handleLoad() {
  try {
    await dispatch(fetchUsers()).unwrap();
    console.log('Done');
  } catch (err) {
    console.error(err);
  }
}

**4. Conditional dispatch:**
function handleClick() {
  if (user.loggedIn) {
    dispatch(logout());
  } else {
    dispatch(showLoginModal());
  }
}

**useStore — access store directly (rare):**

import { useStore } from 'react-redux';

function Component() {
  const store = useStore();
  const currentState = store.getState();
  // Direct access — use sparingly
}

Most cases useSelector/useDispatch sufficient.

**Memoizing dispatched callbacks:**

const dispatch = useDispatch();

// Fresh function each render
const handleClick = () => dispatch(action);

// Memoized
const handleClick = useCallback(() => {
  dispatch(action);
}, [dispatch]);

dispatch is stable (same reference across renders) so [dispatch] dependency fine.

Useful when passing to memoized children:
<MemoizedChild onClick={handleClick} />

**Typed hooks with TypeScript:**

import { TypedUseSelectorHook, useDispatch, useSelector } from 'react-redux';

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export const useAppDispatch: () => AppDispatch = useDispatch;
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;

// Then use:
const name = useAppSelector(state => state.user.name); // typed state
const dispatch = useAppDispatch(); // typed dispatch (knows about thunks)

**Legacy — connect() HOC:**

Pre-hooks pattern — class components aur backwards compat:

import { connect } from 'react-redux';

class Counter extends React.Component {
  render() {
    return (
      <button onClick={this.props.increment}>
        {this.props.value}
      </button>
    );
  }
}

const mapStateToProps = (state) => ({
  value: state.counter.value
});

const mapDispatchToProps = (dispatch) => ({
  increment: () => dispatch(increment()),
  addBy: (amount) => dispatch(addBy(amount))
});

export default connect(mapStateToProps, mapDispatchToProps)(Counter);

**Or object shorthand:**
const mapDispatchToProps = { increment, addBy };
// Auto-wrapped in dispatch

**mergeProps (rare):**
connect(mapState, mapDispatch, mergeProps)(Component)

mergeProps me stateProps + dispatchProps + ownProps combine.

**connect vs hooks:**

| Feature | connect | Hooks |
|---------|---------|-------|
| Class components | Yes | No (hooks are functional only) |
| Functional components | Yes | Yes |
| TypeScript inference | Harder | Easier |
| Readability | Verbose | Concise |
| Reusability | HOC pattern | Direct |
| Modern | Legacy | Current |

**Rules:**

**1. Smallest slice selection:**
useSelector(state => state.user.name); // specific
Not:
useSelector(state => state); // full state — re-render always

**2. Memoize complex selections:**
const items = useSelector(selectCartItems); // createSelector

**3. Don't create new refs in selectors:**
// BAD
useSelector(state => state.cart.items.map(i => i.name));
// Fresh array each call

// Fix 1 — createSelector
useSelector(selectItemNames);

// Fix 2 — shallowEqual
useSelector(state => state.cart.items.map(i => i.name), shallowEqual);

// Fix 3 — Store the derived data
// (compute in selector or useMemo)

**4. Stable dispatch:**
dispatch reference stable — safe in deps.

**5. Avoid useSelector in loops:**
users.map(id =>
  useSelector(state => state.users.entities[id]) // Rules of Hooks violation!
)

Fix: single selector, or children component with own useSelector.

**Testing:**

Mock store:
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import { render } from '@testing-library/react';

function renderWithStore(ui, { initialState } = {}) {
  const store = configureStore({
    reducer: rootReducer,
    preloadedState: initialState,
  });

  return render(
    <Provider store={store}>
      {ui}
    </Provider>
  );
}

test('shows user name', () => {
  renderWithStore(<UserProfile />, {
    initialState: { user: { name: 'Anuruddh' } }
  });

  expect(screen.getByText('Anuruddh')).toBeInTheDocument();
});

**Redux + React best practices:**

**1. Store creation separate:**
// store.js
export const store = configureStore(...)

// index.js
<Provider store={store}>

**2. Slice files co-located:**
features/
  counter/
    counterSlice.js
    Counter.jsx

**3. Selectors with slices:**
// counterSlice.js
export const selectCount = (state) => state.counter.value;
export const selectDouble = createSelector(
  selectCount,
  count => count * 2
);

**4. Avoid passing dispatch through props:**
Just call useDispatch in child component.

**5. Normalize for lists:**
createEntityAdapter.

**6. Prefer RTK Query for API data:**
Less boilerplate than custom thunks.

**7. TypeScript typed hooks:**
useAppSelector, useAppDispatch.

**Common mistakes:**

**1. Not wrapping with Provider:**
Error: "could not find react-redux context value"

Fix: <Provider store={store}>

**2. Mutating state in component:**
const user = useSelector(state => state.user);
user.name = 'new'; // mutates store state!

Fix: Dispatch action to update.

**3. Re-renders from selector reference changes:**
useSelector(state => state.list.filter(...))

Fix: createSelector.

**4. useDispatch in deps:**
useEffect(() => {
  dispatch(action());
}, [dispatch]); // safe — dispatch stable

Doesn't cause issues, just explicit.

**5. Reading store in render causing stale data:**
const store = useStore();
const value = store.getState().counter; // doesn't subscribe to updates

Fix: Use useSelector.

**Interview answer:**
"React me Redux connect karne ke liye react-redux library use karte hain. Provider se store inject karte hain root pe (<Provider store={store}>). Modern approach 2 hooks hain. useSelector(state => state.user.name) specific piece read karta hai aur component ko subscribe karta hai — store update pe selector run hota hai, returned value change (===) pe component re-render. Rules: smallest slice select karo (poora state nahi), fresh objects/arrays inline mat banao bina memoize kiye (new reference every call = re-render always — fix: createSelector ya useSelector me shallowEqual pass karo), derived data ke liye reselect/createSelector. useDispatch() return dispatch function — dispatch(actionCreator()) ya dispatch({type, payload}). Dispatch reference stable hai — useCallback deps me safe. TypeScript patterns: typed hooks banao (useAppSelector: TypedUseSelectorHook<RootState>, useAppDispatch: () => AppDispatch). Legacy connect(mapStateToProps, mapDispatchToProps)(Component) class components me abhi bhi use hoti hai — HOC pattern — but hooks standard hain modern code me. Common pitfalls: provider missing (error: no context), fresh object/array in selector (re-render always), useSelector loops me (Rules of Hooks violation — single selector ya split components), state mutation component me (store state mutate mat karo — action dispatch karo)."`,
    example: `const name = useSelector(s => s.user.name);
const dispatch = useDispatch();

// Bad — fresh object each call → re-render on any state change
// const vm = useSelector(s => ({ name: s.user.name, age: s.user.age }));

// Good — memoized selector
const vm = useSelector(selectUserVM);`,
  },

  {
    question: "RTK Query vs Thunk for server state",
    difficulty: 'Medium',
    answer: `For most apps, the big async workload is "fetch this API, cache it, re-fetch on focus, show loading/error". You can do this with thunks and slices, but you'll write the same boilerplate everywhere.

RTK Query is a server-state layer that sits on top of Redux and solves this with hooks. You define endpoints, it auto-generates hooks like useGetUsersQuery and useUpdateUserMutation, manages caching by key, deduplicates in-flight requests, and supports polling, lazy queries, infinite scrolling and tag-based invalidation.

Compared to thunks:
Less code — endpoints replace thunk + slice + extraReducers + loading flags.
Auto cache — same query key shares data across components.
Tag-based invalidation — mutating one resource invalidates the related queries.

For non-API side effects (analytics, websocket management) thunks or custom middleware remain the right tool. For API data, RTK Query is the modern default.`,
    hinglish: `Modern apps me most "state" actually server state hai — API se data fetch, cache, invalidate. Traditional Redux approach (thunk + slice + extraReducers + loading flags) ke liye boilerplate bahut hota hai. RTK Query specifically yeh solve karta hai. Interview me specifically "API data management kaise karte ho" aata hai.

**Problem — server state complexity:**

Simple user fetch feature ke liye traditional Redux me:

**1. Thunk for fetch:**
export const fetchUsers = createAsyncThunk('users/fetch', async () => {
  const response = await fetch('/api/users');
  return response.json();
});

**2. Slice with loading states:**
const usersSlice = createSlice({
  name: 'users',
  initialState: { data: [], status: 'idle', error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (state) => { state.status = 'loading'; })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.data = action.payload;
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      });
  },
});

**3. Component:**
function UserList() {
  const dispatch = useDispatch();
  const { data, status, error } = useSelector(state => state.users);

  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchUsers());
    }
  }, [status, dispatch]);

  if (status === 'loading') return <Spinner />;
  if (status === 'failed') return <Error message={error} />;

  return <ul>{data.map(...)}</ul>;
}

**Missing features:**
- Cache — 2 components fetch same data twice.
- Dedup — same request fires multiple times.
- Revalidation — data gets stale.
- Pagination — manual implementation.
- Optimistic updates — complex.
- Error retries — manual.

**Same per every endpoint!** For 20 endpoints = tons of duplicate code.

**RTK Query — server state done right:**

Yeh TanStack Query (React Query) + Apollo Client inspiration me bani — declarative, auto-cached, zero-config.

**Setup:**

1. Install (included in @reduxjs/toolkit).
2. Create API slice.
3. Add to store.
4. Use hooks in components.

**Create API slice:**

import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const api = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({
    baseUrl: '/api',
    prepareHeaders: (headers, { getState }) => {
      const token = getState().auth.token;
      if (token) headers.set('authorization', \`Bearer \${token}\`);
      return headers;
    }
  }),
  tagTypes: ['User', 'Post', 'Comment'],
  endpoints: (builder) => ({
    getUsers: builder.query({
      query: () => 'users',
      providesTags: ['User'],
    }),
    getUserById: builder.query({
      query: (id) => \`users/\${id}\`,
      providesTags: (result, error, id) => [{ type: 'User', id }],
    }),
    addUser: builder.mutation({
      query: (user) => ({
        url: 'users',
        method: 'POST',
        body: user,
      }),
      invalidatesTags: ['User'],
    }),
    updateUser: builder.mutation({
      query: ({ id, ...patch }) => ({
        url: \`users/\${id}\`,
        method: 'PATCH',
        body: patch,
      }),
      invalidatesTags: (result, error, { id }) => [{ type: 'User', id }],
    }),
    deleteUser: builder.mutation({
      query: (id) => ({
        url: \`users/\${id}\`,
        method: 'DELETE',
      }),
      invalidatesTags: ['User'],
    }),
  }),
});

export const {
  useGetUsersQuery,
  useGetUserByIdQuery,
  useAddUserMutation,
  useUpdateUserMutation,
  useDeleteUserMutation,
} = api;

**Add to store:**

import { configureStore } from '@reduxjs/toolkit';
import { api } from './api';

export const store = configureStore({
  reducer: {
    [api.reducerPath]: api.reducer,
    // Other slices
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(api.middleware),
});

**Component usage:**

**Query hook:**
function UserList() {
  const { data, isLoading, error, refetch } = useGetUsersQuery();

  if (isLoading) return <Spinner />;
  if (error) return <Error message={error} onRetry={refetch} />;

  return (
    <ul>
      {data.map(user => <li key={user.id}>{user.name}</li>)}
    </ul>
  );
}

**Query hook returns:**
- data — the response data.
- error — error object.
- isLoading — initial load.
- isFetching — any fetch (including background).
- isSuccess — fetched successfully.
- isError — error occurred.
- refetch — manual refetch.

**With arguments:**
function UserProfile({ userId }) {
  const { data: user, isLoading } = useGetUserByIdQuery(userId);

  if (isLoading) return <Spinner />;
  return <div>{user.name}</div>;
}

**Mutation hook:**
function AddUserForm() {
  const [addUser, { isLoading, isSuccess, error }] = useAddUserMutation();

  const handleSubmit = async (formData) => {
    try {
      const result = await addUser(formData).unwrap();
      console.log('Created:', result);
    } catch (err) {
      console.error('Failed:', err);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      {/* fields */}
      <button disabled={isLoading}>Add User</button>
      {isSuccess && <p>User added!</p>}
      {error && <p>{error.data?.message}</p>}
    </form>
  );
}

**Key features — automatic:**

**1. Caching by query key:**

Same query key = shared cache.

Multiple components use useGetUsersQuery() — one fetch, shared data.

User1.jsx: useGetUserByIdQuery(1); // fetches
User1Clone.jsx: useGetUserByIdQuery(1); // uses cache, no fetch

**2. Deduplication:**

Multiple components mount simultaneously using same query — single in-flight request.

**3. Refetching:**

- On mount (if cache stale).
- On window focus (optional).
- On network reconnect (optional).
- On manual refetch().
- On pollingInterval.

Configurable:
useGetUsersQuery(undefined, {
  pollingInterval: 30000,          // every 30s
  refetchOnFocus: true,
  refetchOnReconnect: true,
  refetchOnMountOrArgChange: 30,   // seconds stale
});

**4. Tag-based invalidation:**

Mutation me invalidatesTags → queries with matching providesTags refetch.

Example — addUser invalidates ['User'] → getUsers refetches automatically.

Tag types can include IDs:
providesTags: (result) => [
  ...result.map(user => ({ type: 'User', id: user.id })),
  { type: 'User', id: 'LIST' }
]

Granular invalidation.

**5. Optimistic updates:**

const updateUser = useUpdateUserMutation()[0];

const handleUpdate = async (id, changes) => {
  const patchResult = dispatch(
    api.util.updateQueryData('getUserById', id, (draft) => {
      Object.assign(draft, changes);
    })
  );

  try {
    await updateUser({ id, ...changes }).unwrap();
  } catch {
    patchResult.undo(); // rollback on failure
  }
};

**6. Lazy queries:**

const [trigger, { data }] = useLazyGetUserByIdQuery();

// Later
trigger(42);

Only fetch when triggered.

**7. Transformation:**

getUsers: builder.query({
  query: () => 'users',
  transformResponse: (response) => response.data.users,
})

Or structure:
transformResponse: (response) => {
  const normalized = response.data.map(u => ({ ...u, fullName: \`\${u.first} \${u.last}\` }));
  return normalized;
}

**8. Pagination:**

getPosts: builder.query({
  query: ({ page, limit }) => \`posts?page=\${page}&limit=\${limit}\`,
})

// Component
const { data } = useGetPostsQuery({ page: 1, limit: 10 });

**Infinite scroll with serializeQueryArgs + merge:**

getPosts: builder.query({
  query: ({ page }) => \`posts?page=\${page}\`,
  serializeQueryArgs: ({ endpointName }) => endpointName,
  merge: (currentCache, newItems) => {
    currentCache.push(...newItems);
  },
  forceRefetch: ({ currentArg, previousArg }) => currentArg !== previousArg,
})

All pages accumulate in one cache.

**9. Websocket support:**

Via onCacheEntryAdded:

getUsers: builder.query({
  query: () => 'users',
  async onCacheEntryAdded(arg, { updateCachedData, cacheDataLoaded, cacheEntryRemoved }) {
    const ws = new WebSocket('wss://...');

    try {
      await cacheDataLoaded;
      ws.addEventListener('message', (event) => {
        const data = JSON.parse(event.data);
        updateCachedData((draft) => {
          draft.push(data);
        });
      });
    } catch {}

    await cacheEntryRemoved;
    ws.close();
  }
})

Real-time data integration.

**10. Prefetching:**

const prefetchUser = api.usePrefetch('getUserById');

// On hover
<Link onMouseEnter={() => prefetchUser(userId)}>User Profile</Link>

**RTK Query vs TanStack Query (React Query):**

| Feature | RTK Query | React Query |
|---------|-----------|-------------|
| Integration | Redux DevTools | Own DevTools |
| Redux ecosystem | Full | None |
| Bundle size | ~20KB | ~13KB |
| Non-Redux apps | Overkill | Fit |
| Config | More | Less |
| Caching | Tag-based | Query key based |

Both excellent — choose based on ecosystem.

**When to use RTK Query:**

**Yes:**
- Already using Redux.
- API data fetching heavy.
- Need caching, deduplication, revalidation.
- Multiple components use same data.
- Want devtools integration.

**No:**
- Pure non-Redux app — use React Query.
- Only few API calls — maybe overkill.
- WebSocket-heavy app — specialized tools.

**Common mistakes:**

**1. Invalidation too broad:**
invalidatesTags: ['User'] // invalidates ALL user queries

Better:
invalidatesTags: (r, e, arg) => [{ type: 'User', id: arg.id }]

Granular.

**2. Not using transformResponse:**
Component me transform duplicated.

Fix: transformResponse in endpoint.

**3. Setting all queries polling:**
pollingInterval: 1000 everywhere = server hammered.

Fix: Only poll data that needs live updates.

**4. Not handling loading/error:**
Just useGetUsersQuery().data — undefined initially, crash.

Always handle isLoading, error.

**5. Wrong serializeQueryArgs for pagination:**
Default per-arg cache. Infinite scroll needs single cache.

Fix: serializeQueryArgs: ({ endpointName }) => endpointName.

**Interview answer:**
"RTK Query Redux Toolkit ka server state management solution hai — React Query/Apollo-style declarative API fetching. Problem solve karta hai: traditional Redux me API endpoint ke liye thunk + slice + extraReducers + loading flags boilerplate har jagah dohrata hai; RTK Query ek jagah endpoints define karte hain aur auto-generated hooks (useGetUsersQuery, useAddUserMutation) use karte hain. Setup: createApi me reducerPath, baseQuery (fetchBaseQuery with baseUrl + headers), tagTypes, aur endpoints define — builder.query (GET) ya builder.mutation (POST/PATCH/DELETE). Store me api.reducer aur api.middleware add karo. Features automatic: query key se caching (multiple components same data share karte hain, single fetch), deduplication (parallel requests collapsed to one), tag-based invalidation (mutation me invalidatesTags → matching providesTags wali queries refetch), refetch on focus/reconnect/interval, optimistic updates (api.util.updateQueryData se cache instantly modify, failure pe undo), lazy queries, pagination (page args), infinite scroll (serializeQueryArgs + merge), websocket integration (onCacheEntryAdded with WebSocket), prefetching (usePrefetch hover pe). Rule: API/server state → RTK Query default; non-API side effects (analytics, local state, websockets outside cache) → Thunk/custom middleware. Benefits over thunk+slice: ~70% less code, better caching, built-in dedup, tag invalidation vs manual."`,
    example: `import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const api = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({ baseUrl: '/api' }),
  tagTypes: ['User'],
  endpoints: (b) => ({
    getUsers: b.query({ query: () => 'users', providesTags: ['User'] }),
    addUser:  b.mutation({ query: (body) => ({ url: 'users', method: 'POST', body }), invalidatesTags: ['User'] }),
  }),
});

// In a component
const { data, isLoading } = api.useGetUsersQuery();`,
  },

  {
    question: "Redux vs Context API vs Zustand",
    difficulty: 'Medium',
    answer: `All three can share state across components but shine in different places.

Context API is built into React. It is great for low-frequency, truly global values — theme, locale, auth user. Any value change re-renders every consumer, so it is not ideal for frequently changing state.

Zustand is a tiny library (~1 KB) that creates stores outside React. It uses selective subscription — a component only re-renders when the slice it reads changes. Minimal boilerplate, easy to pick up.

Redux (with RTK) is the heaviest but most structured option. Benefits: predictable patterns, powerful devtools, time-travel debugging, ecosystem (persist, logger, saga, RTK Query). Overhead only pays off when state is complex or shared widely.

Pick by scale: Context for a few global values; Zustand for medium-sized apps and features; Redux/RTK for large apps where structure and devtools are worth the ceremony.`,
    hinglish: `State management tool choice interview me kaafi common question hai. "Kab Context, kab Zustand, kab Redux" — teen popular options ka tradeoff samajhna important hai.

**Context API — React built-in:**

**Kya hai:**
React ka built-in solution — components ke beech data pass karne ke liye without prop drilling.

Setup:
import { createContext, useContext, useState } from 'react';

const ThemeContext = createContext();

function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('light');

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}

Usage:
function Button() {
  const { theme, setTheme } = useContext(ThemeContext);
  return <button onClick={() => setTheme('dark')}>Theme: {theme}</button>;
}

**Pros:**
- Zero dependencies — React built-in.
- Simple API.
- No learning curve beyond React.
- Perfect for low-frequency updates.
- Multiple contexts for different concerns.

**Cons:**
- **Every consumer re-renders on any value change.**
- No fine-grained subscriptions.
- No devtools.
- Can become tangled with many contexts.
- Verbose boilerplate at scale.

**Best for:**
- Theme (light/dark).
- Current user / auth.
- Language / locale.
- Feature flags.
- Low-frequency global values.

**Not for:**
- Form state (constant updates).
- Real-time data.
- Large state trees.
- Performance-critical lists.

**The re-render problem:**

Context value change → EVERY consumer re-renders, even if they only use a sub-value.

<ThemeContext.Provider value={{ theme, user, cart }}>

theme change → consumers using theme re-render — expected.
theme change → consumers using cart re-render — WASTE.

**Split contexts fix:**
<ThemeContext.Provider value={theme}>
<UserContext.Provider value={user}>
<CartContext.Provider value={cart}>

Each separate — only relevant re-renders.

Still cart UPDATE → all cart consumers re-render. No slicing.

**Zustand — lightweight state manager:**

**Kya hai:**
~1KB library created by Poimandres (jotai, valtio creators).

React-friendly, minimal boilerplate.

**Setup:**
import { create } from 'zustand';

const useStore = create((set) => ({
  count: 0,
  increment: () => set(state => ({ count: state.count + 1 })),
  reset: () => set({ count: 0 }),
}));

Usage:
function Counter() {
  const count = useStore(state => state.count);
  const increment = useStore(state => state.increment);

  return <button onClick={increment}>{count}</button>;
}

**Pros:**
- Minimal boilerplate — no reducers, actions, dispatch.
- Slice-based subscriptions (component re-render only when selected slice changes).
- No Provider needed — store outside React tree.
- TypeScript friendly.
- Small bundle (~1KB).
- Devtools support (Redux DevTools compatible).
- Middleware (persist, immer, devtools).
- Multiple stores allowed.

**Cons:**
- Smaller ecosystem than Redux.
- Less enforced structure (can be messy at scale).
- Less common at enterprise scale.

**Best for:**
- Small to medium apps.
- Teams that find Redux overkill.
- Fast prototyping.
- Replacing Context + useState.
- When you want to avoid boilerplate.

**Zustand examples:**

**With async:**
const useStore = create((set, get) => ({
  users: [],
  loading: false,
  fetchUsers: async () => {
    set({ loading: true });
    const response = await fetch('/api/users');
    const users = await response.json();
    set({ users, loading: false });
  }
}));

**With persist middleware:**
import { persist } from 'zustand/middleware';

const useStore = create(persist(
  (set) => ({
    count: 0,
    increment: () => set(state => ({ count: state.count + 1 })),
  }),
  { name: 'counter-storage' }
));

**With Immer:**
import { immer } from 'zustand/middleware/immer';

const useStore = create(immer((set) => ({
  users: [],
  addUser: (user) => set(state => {
    state.users.push(user); // mutation-style
  })
})));

**Slicing — advanced:**

const useStore = create((set) => ({
  // User slice
  user: null,
  setUser: (user) => set({ user }),

  // Cart slice
  cart: [],
  addToCart: (item) => set(state => ({
    cart: [...state.cart, item]
  })),

  // UI slice
  theme: 'light',
  toggleTheme: () => set(state => ({
    theme: state.theme === 'light' ? 'dark' : 'light'
  })),
}));

Compose slices:
const createUserSlice = (set) => ({ ... });
const createCartSlice = (set) => ({ ... });

const useStore = create((...a) => ({
  ...createUserSlice(...a),
  ...createCartSlice(...a),
}));

**Redux (RTK) — enterprise structured:**

**Kya hai:**
Industry standard predictable state container with strong patterns.

**Setup — covered in detail elsewhere.**

**Pros:**
- Strong patterns + conventions.
- Powerful Redux DevTools (time-travel debugging).
- Mature ecosystem (persist, saga, observable, RTK Query).
- Framework-agnostic.
- Strong TypeScript integration.
- Large community + resources.
- Scales to very large apps.

**Cons:**
- More boilerplate than Zustand (even with RTK).
- Steeper learning curve.
- Can feel ceremonial for small features.
- Bundle size (~20KB RTK + react-redux).
- "Why am I doing this?" for simple cases.

**Best for:**
- Large enterprise applications.
- Complex state interactions.
- Teams with Redux expertise.
- When devtools + time travel valuable.
- Server state via RTK Query.
- Need for structure across large teams.

**Comparison table:**

| Feature | Context | Zustand | Redux (RTK) |
|---------|---------|---------|-------------|
| Bundle size | 0 (built-in) | ~1KB | ~20KB |
| Boilerplate | Low | Minimal | Medium (RTK) |
| Re-renders | All consumers | Slice-based | Slice-based |
| DevTools | None | Yes (Redux DT) | Yes (native) |
| Time travel | No | Via middleware | Yes |
| Server state | No | No | RTK Query |
| Middleware | No | Yes | Yes |
| Persist | Manual | Built-in middleware | redux-persist |
| Learning curve | Low | Low | Medium |
| Scale | Small | Medium | Large |

**Decision matrix:**

**Context fits when:**
- Values change infrequently (theme, locale, auth status).
- Small/medium app.
- Few global states.
- Want React-only.

**Zustand fits when:**
- Need slice subscriptions (performance).
- Small-medium app with growing state.
- Want minimal boilerplate.
- Don't need enterprise features.
- Prefer flexibility over structure.

**Redux (RTK) fits when:**
- Large application with complex state.
- Team values conventions and structure.
- Need powerful devtools.
- Want time-travel debugging.
- Server state via RTK Query.
- Multiple middleware integrations.

**Example scenarios:**

**1. Blog site with theme + user auth:**
Context for theme, user. Simple.

**2. E-commerce with cart + user + products:**
- Static products — React Query / RTK Query.
- Cart — Zustand or Redux.
- User — Context or Zustand.

**3. Dashboard with real-time data + complex filters:**
- Real-time data — RTK Query with websockets.
- UI filters — Redux slice.
- User preferences — Redux Persist.

**4. Small todo app:**
- useState in component.
- Pass to children as props.

**5. Form-heavy app:**
- react-hook-form for forms.
- Minimal global state.

**Mixing approaches — common:**

Many apps use multiple:
- useState — local component state.
- Context — theme, auth (slow-changing globals).
- Zustand / Redux — complex shared state.
- TanStack Query / RTK Query — server state.
- URL state (query params) — filters, pagination.

**Modern alternatives:**

**Jotai — atomic state:**
import { atom, useAtom } from 'jotai';

const countAtom = atom(0);

function Counter() {
  const [count, setCount] = useAtom(countAtom);
  return <button onClick={() => setCount(c => c + 1)}>{count}</button>;
}

Bottom-up — atoms combine.

**Valtio — proxy-based:**
import { proxy, useSnapshot } from 'valtio';

const state = proxy({ count: 0 });

function Counter() {
  const snap = useSnapshot(state);
  return <button onClick={() => state.count++}>{snap.count}</button>;
}

Mutate directly, Valtio tracks changes.

**Recoil (Meta) — atoms + selectors:**

Similar to Jotai but by Meta. Now unmaintained.

**Pick by context:**

**Modern recommended stack (2024-2025):**
- Server state → **TanStack Query** or RTK Query.
- Client global state → **Zustand** (medium apps) or **Redux** (large apps).
- Low-frequency globals → **Context**.
- Form state → **react-hook-form**.
- URL state → **React Router useSearchParams**.

**Scaling path:**

Start: useState + Context.
Grow: Add Zustand for shared state.
Scale: Add Redux with RTK Query.

Don't start with Redux — add when needed.

**Common mistakes:**

**1. Over-engineering:**
Simple counter with Redux — overkill.

**2. Under-engineering:**
Complex app with 50 contexts — impossible to maintain.

**3. Mixing patterns awkwardly:**
Same data in Context AND Redux — sync hell.

**4. Server state in Redux slices:**
Modern apps me RTK Query / React Query better.

**5. useState in deeply nested trees:**
Prop drilling pain. Lift to Context or state manager.

**Interview answer:**
"Teen main options hain React state management ke liye. Context API React built-in hai — chhoti global values ke liye great (theme, locale, auth user), low-frequency changes. Caveat: har value change pe saare consumers re-render — frequently changing state ke liye nahi. Zustand ~1KB library hai — minimal boilerplate, store outside React (no Provider), slice-based subscriptions (component sirf selected slice change pe re-render — Context se behtar), built-in middleware (persist, immer, devtools Redux DT compatible). Medium apps ke liye sweet spot. Redux (RTK) sabse structured hai — ~20KB, strong patterns, powerful devtools (time-travel debugging), mature ecosystem (persist, saga, RTK Query), framework-agnostic, large teams me conventions enforce karta hai. Decision rule: 'Jitna chahiye utna hi tool' — simple app me Context sufficient, medium me Zustand (less ceremony), large enterprise me RTK (structure + devtools + ecosystem). Modern recommended stack 2024-2025: server state → RTK Query ya TanStack Query (dono excellent — data fetching + caching dedicated), client global state → Zustand ya Redux, low-frequency globals → Context, forms → react-hook-form, URL state → React Router useSearchParams. Scaling path: useState + Context se start, Zustand add shared state ke liye, Redux scale pe. Mixing fine hai — most apps multiple use karte hain."`,
  },

  {
    question: "Testing reducers and selectors",
    difficulty: 'Medium',
    answer: `Reducers and selectors are pure functions, so they are among the easiest things to unit test.

For reducers, call the reducer with a starting state and an action, and assert on the returned state. Immer-backed RTK reducers behave identically to normal pure reducers for testing purposes.

For selectors, build a sample state and check the selector returns the expected slice or derived value.

For thunks (especially with createAsyncThunk), either test them with a real mock store (redux-mock-store or configureStore with real reducer) and mocked fetch, or extract the pure logic into a helper and test that separately. RTK Query has first-class testing guidance in its docs.

End-to-end: set up a test store with your real reducers, dispatch actions, and verify the UI via React Testing Library.`,
    hinglish: `Redux ki beauty testability me hai — reducers aur selectors pure functions hain, easiest test possible. Interview me specifically "Redux code kaise test karte ho" aata hai.

**Why Redux is testable:**

Pure functions:
- Same input → same output.
- No side effects.
- No external dependencies.

Perfect for unit tests — just call function, check return.

**Testing reducers:**

Reducer = (state, action) => newState

Classic test pattern:

import { counterReducer, increment, decrement } from './counterSlice';

describe('counterReducer', () => {
  test('handles increment', () => {
    const initialState = { value: 0 };
    const nextState = counterReducer(initialState, increment());
    expect(nextState).toEqual({ value: 1 });
  });

  test('handles decrement', () => {
    const initialState = { value: 5 };
    const nextState = counterReducer(initialState, decrement());
    expect(nextState).toEqual({ value: 4 });
  });

  test('returns state for unknown action', () => {
    const state = { value: 10 };
    const nextState = counterReducer(state, { type: 'unknown' });
    expect(nextState).toBe(state); // same reference
  });

  test('provides default state', () => {
    const nextState = counterReducer(undefined, { type: '@@INIT' });
    expect(nextState).toEqual({ value: 0 });
  });
});

**RTK Immer-based reducers — same tests:**

Immer mutation-style code still produces immutable state. Tests identical:

test('item added', () => {
  const state = { items: [] };
  const action = itemAdded({ id: 1, name: 'A' });
  const nextState = cartReducer(state, action);

  expect(nextState.items).toHaveLength(1);
  expect(nextState.items[0]).toEqual({ id: 1, name: 'A' });

  // Original state unchanged (immutability check)
  expect(state.items).toHaveLength(0);
});

**Testing createAsyncThunk reducers:**

extraReducers test with proper action types:

test('fetchUsers.pending sets loading', () => {
  const state = { data: [], status: 'idle', error: null };
  const action = { type: fetchUsers.pending.type };
  const nextState = usersReducer(state, action);

  expect(nextState.status).toBe('loading');
});

test('fetchUsers.fulfilled sets data', () => {
  const state = { data: [], status: 'loading', error: null };
  const action = {
    type: fetchUsers.fulfilled.type,
    payload: [{ id: 1, name: 'A' }]
  };
  const nextState = usersReducer(state, action);

  expect(nextState.status).toBe('succeeded');
  expect(nextState.data).toHaveLength(1);
});

test('fetchUsers.rejected sets error', () => {
  const state = { data: [], status: 'loading', error: null };
  const action = {
    type: fetchUsers.rejected.type,
    error: { message: 'Failed' }
  };
  const nextState = usersReducer(state, action);

  expect(nextState.status).toBe('failed');
  expect(nextState.error).toBe('Failed');
});

**Testing selectors:**

Selectors are pure functions — give state, expect output:

test('selectCartTotal calculates correctly', () => {
  const state = {
    cart: {
      items: [
        { id: 1, price: 10, qty: 2 },
        { id: 2, price: 20, qty: 1 },
      ],
      currency: 'INR'
    }
  };

  const result = selectCartTotal(state);
  expect(result.total).toBe(40);
  expect(result.currency).toBe('INR');
});

test('selectActiveUsers filters correctly', () => {
  const state = {
    users: {
      list: [
        { id: 1, name: 'A', active: true },
        { id: 2, name: 'B', active: false },
        { id: 3, name: 'C', active: true },
      ]
    }
  };

  const active = selectActiveUsers(state);
  expect(active).toHaveLength(2);
  expect(active.map(u => u.name)).toEqual(['A', 'C']);
});

**Testing memoization (createSelector):**

test('selector memoizes', () => {
  const state = { cart: { items: [...], currency: 'INR' }, user: {...} };

  const result1 = selectCartTotal(state);
  const result2 = selectCartTotal(state);

  // Reference equality (cached)
  expect(result1).toBe(result2);

  // Change unrelated state
  const newState = { ...state, user: {...state.user, name: 'X'} };
  const result3 = selectCartTotal(newState);

  // Cart items same reference — cached result
  expect(result3).toBe(result1);
});

**Testing async thunks:**

Multiple approaches:

**Approach 1 — Mock store (redux-mock-store):**

Legacy library:
import configureMockStore from 'redux-mock-store';
import thunk from 'redux-thunk';

const mockStore = configureMockStore([thunk]);

test('fetchUsers dispatches correct actions', async () => {
  const store = mockStore({ users: { data: [], status: 'idle' } });

  fetchMock.mockResponseOnce(JSON.stringify([{ id: 1, name: 'A' }]));

  await store.dispatch(fetchUsers());

  const actions = store.getActions();
  expect(actions[0].type).toBe('users/fetchUsers/pending');
  expect(actions[1].type).toBe('users/fetchUsers/fulfilled');
  expect(actions[1].payload).toEqual([{ id: 1, name: 'A' }]);
});

**Approach 2 — Real store with real reducer:**

Recommended by Redux team:

import { configureStore } from '@reduxjs/toolkit';
import { usersSlice, fetchUsers } from './usersSlice';

test('fetchUsers integrates correctly', async () => {
  const store = configureStore({
    reducer: { users: usersSlice.reducer }
  });

  // Mock fetch
  global.fetch = jest.fn().mockResolvedValueOnce({
    ok: true,
    json: async () => [{ id: 1, name: 'A' }]
  });

  await store.dispatch(fetchUsers());

  const state = store.getState();
  expect(state.users.status).toBe('succeeded');
  expect(state.users.data).toHaveLength(1);
});

More realistic, tests actual integration.

**Approach 3 — Extract logic:**

Pure logic separate from thunk:
export async function fetchUsersApi() {
  const response = await fetch('/api/users');
  return response.json();
}

export const fetchUsers = createAsyncThunk('users/fetch', fetchUsersApi);

Test fetchUsersApi directly (no Redux involved).

**Testing components with Redux:**

Setup render helper:

import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import { render } from '@testing-library/react';
import rootReducer from './rootReducer';

export function renderWithRedux(ui, { initialState, ...options } = {}) {
  const store = configureStore({
    reducer: rootReducer,
    preloadedState: initialState,
  });

  function Wrapper({ children }) {
    return <Provider store={store}>{children}</Provider>;
  }

  return {
    ...render(ui, { wrapper: Wrapper, ...options }),
    store,
  };
}

Usage:
import { renderWithRedux } from '../test-utils';
import UserList from './UserList';

test('shows users from store', () => {
  const { getByText } = renderWithRedux(<UserList />, {
    initialState: {
      users: {
        data: [{ id: 1, name: 'Anuruddh' }],
        status: 'succeeded'
      }
    }
  });

  expect(getByText('Anuruddh')).toBeInTheDocument();
});

test('shows loading state', () => {
  const { getByText } = renderWithRedux(<UserList />, {
    initialState: {
      users: { data: [], status: 'loading' }
    }
  });

  expect(getByText(/loading/i)).toBeInTheDocument();
});

**Testing user interactions dispatch:**

test('increment button dispatches action', async () => {
  const { getByText, store } = renderWithRedux(<Counter />);

  const initialValue = store.getState().counter.value;

  await userEvent.click(getByText('+'));

  expect(store.getState().counter.value).toBe(initialValue + 1);
});

Or check UI change:
await userEvent.click(getByText('+'));
expect(getByText('Count: 1')).toBeInTheDocument();

**Testing RTK Query:**

Mock fetch calls aur test API slice:

import { setupApiStore } from './test-utils';
import { api } from './api';

test('getUsers fetches and caches', async () => {
  global.fetch = jest.fn().mockResolvedValueOnce({
    ok: true,
    json: async () => [{ id: 1, name: 'A' }]
  });

  const storeRef = setupApiStore(api);

  const result = await storeRef.store.dispatch(
    api.endpoints.getUsers.initiate()
  );

  expect(result.data).toHaveLength(1);
});

MSW (Mock Service Worker) for realistic HTTP mocking:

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

**Integration tests:**

End-to-end component + Redux integration:

test('user can add item to cart', async () => {
  const { getByRole, getByText } = renderWithRedux(<ProductPage product={product} />);

  await userEvent.click(getByRole('button', { name: /add to cart/i }));

  expect(getByText(/added to cart/i)).toBeInTheDocument();
  expect(getByText('Cart (1)')).toBeInTheDocument();
});

**Testing middleware:**

Logger example:

test('logger logs action', () => {
  const consoleSpy = jest.spyOn(console, 'log').mockImplementation();
  const next = jest.fn();
  const store = { getState: () => ({}), dispatch: jest.fn() };
  const action = { type: 'TEST' };

  logger(store)(next)(action);

  expect(next).toHaveBeenCalledWith(action);
  expect(consoleSpy).toHaveBeenCalled();

  consoleSpy.mockRestore();
});

**Best practices:**

**1. Reducers first:**
Test reducers extensively — they're the source of truth.

**2. Selectors second:**
Especially memoized ones with complex logic.

**3. Thunks via real store:**
Mock HTTP, let reducers run. Realistic integration.

**4. Component + Redux integration tests:**
Preload state, interact, assert.

**5. Avoid testing implementation:**
Test behavior, not internal state names.

**6. Co-locate tests:**
counterSlice.js + counterSlice.test.js in same folder.

**7. Realistic data fixtures:**
Reusable mock data across tests.

**8. Reset mocks:**
beforeEach(() => { jest.clearAllMocks(); });

**9. Test error cases:**
Not just happy paths — rejected thunks, edge cases.

**10. CI integration:**
Automated test runs on PRs.

**Common mistakes:**

**1. Over-mocking:**
Mock everything → tests pass but code broken. Minimize mocks.

**2. Testing implementation:**
"state has 'items' array" — brittle to refactors.

Better: "cart shows 2 items".

**3. Not testing async:**
Only sync paths — real app async-heavy.

**4. Mocking RTK Query incorrectly:**
MSW better than manual mocks for RTK Query tests.

**5. Flaky tests from timing:**
Use proper async utilities (findBy, waitFor), not setTimeout.

**Interview answer:**
"Redux ki major advantage testability hai — reducers aur selectors pure functions hain, isolation me test karna easiest. Reducer tests: starting state + action pass karo, next state assert karo (initial, known action, unknown action, default state). RTK Immer mutation-style reducers same tests — produce same immutable output. createAsyncThunk ke action types se extraReducers test karte hain (pending/fulfilled/rejected). Selectors: sample state construct, expected output assert. Memoized selectors (createSelector) ke reference equality bhi test kar sakte hain. Async thunks 2 approaches: redux-mock-store se dispatched actions sequence check (legacy), ya real store with mocked fetch (recommended by Redux team — actual integration test). Pure logic extract karke separately bhi test kar sakte ho. Components with Redux: render helper banao jo Provider + configureStore + preloadedState setup kare; user interactions + store state assertions. RTK Query ke liye MSW (Mock Service Worker) best — realistic HTTP mocking. End-to-end integration tests component + Redux with userEvent se verify karo. Best practices: reducers first (source of truth), selectors with complex logic, thunks via real store (realistic), test behavior not implementation (brittle naming avoid), co-locate tests, MSW for API mocks, both happy and error paths test karo."`,
    example: `// reducer test
test('increments', () => {
  const next = counterReducer({ value: 0 }, increment());
  expect(next.value).toBe(1);
});

// selector test
test('cart total', () => {
  const state = { cart: { items: [{ price: 10, qty: 2 }], currency: 'INR' } };
  expect(selectCartTotal(state).total).toBe(20);
});`,
  },
];
