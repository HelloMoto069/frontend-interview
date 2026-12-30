export const practical = [
  {
    question: "How would you build a To-Do app in React? (design, components, state)",
    difficulty: 'Medium',
    answer: `I would start by listing what the app actually does, then work backward to the component and state design.

Requirements: add a todo, mark done, edit title, delete, filter (All / Active / Done), persist across reloads.

Component breakdown:
- App — owns global state (list, filter) and composes children.
- TodoInput — a controlled input and an Add button; calls back when submitted.
- TodoFilters — three buttons for All / Active / Done.
- TodoList — renders the filtered list.
- TodoItem — one row, with checkbox, title, edit and delete.

State shape:
A single array of todos, each with id, title, done. A separate filter string. Keep state in App and pass down.

Interactions:
Add → append a new todo with a unique id (uuid or crypto.randomUUID).
Toggle → map to flip done on the matching id.
Edit → inline input on double-click, save on blur or Enter, cancel on Escape.
Delete → filter out by id.
Persist → read from localStorage on first render, write on changes via useEffect.

Performance notes:
Use stable keys (todo.id), memoise TodoItem with React.memo so unaffected rows don't re-render.
For 10k+ items, switch to virtualisation (react-window).

Accessibility:
Use real form submit to add, label every input, keyboard navigation on the list, aria-pressed on the filter buttons.`,
    hinglish: `To-Do app React interview me classic practical question hai. Simple dikhti hai, lekin depth me jaake architecture, performance, aur accessibility bhi check hoti hai. Interview me specifically "React me To-Do app kaise banaoge" aata hai.

**Interviewer kya check kar raha hai:**

1. **Requirements analysis** — product thinking?
2. **Component design** — breakdown skill?
3. **State management** — hooks knowledge?
4. **Performance** — optimization awareness?
5. **Accessibility** — real-world quality?

**Step 1 — Requirements (always start here):**

"Pehle requirement list karo" — shows product thinking.

Core features:
- **Add** a todo.
- **Mark done** (toggle checkbox).
- **Edit** title (inline).
- **Delete** a todo.
- **Filter** — All / Active / Done.
- **Persist** across reloads (localStorage).

Nice-to-haves (clarify with interviewer):
- Due dates.
- Priorities.
- Categories.
- Sync across devices.
- Keyboard shortcuts.

**Step 2 — Component breakdown:**

**Component tree:**

\`\`\`
App (owns state)
├── TodoInput (add new)
├── TodoFilters (All / Active / Done)
└── TodoList
    └── TodoItem (each row)
\`\`\`

**Why this breakdown:**

**App component:**
- Owns global state (list, filter).
- Composes children.
- Passes data down, callbacks up (unidirectional flow).

**TodoInput:**
- Controlled input + Add button.
- Local state for input text.
- Calls onAdd when submitted.

**TodoFilters:**
- Three buttons: All, Active, Done.
- Receives current filter + onChange.

**TodoList:**
- Renders filtered list.
- Maps todos to TodoItem.

**TodoItem:**
- One row (checkbox + title + edit + delete).
- Memoized for performance.
- Receives todo + callbacks.

**Why small components:**
- Readable.
- Testable individually.
- Reusable (TodoItem could reuse in other lists).
- React optimizes unchanged subtrees.

**Step 3 — State shape design:**

**Todos:**
\`\`\`js
[
  { id: 'abc123', title: 'Buy groceries', done: false },
  { id: 'xyz456', title: 'Call dentist', done: true },
]
\`\`\`

**Key points:**
- Array of objects.
- Each has unique \`id\` (uuid or crypto.randomUUID).
- \`title\` for display.
- \`done\` boolean.

**Filter:**
\`\`\`js
'all' | 'active' | 'done'
\`\`\`
String literal type.

**Why stable id:**
- React uses as key for list rendering.
- Stable id = optimized reconciliation.
- Index as key = bugs when list reorders.

**Step 4 — Interactions (handlers):**

**Add:**
\`\`\`js
const addTodo = (title) => {
  setTodos(prev => [...prev, {
    id: crypto.randomUUID(),
    title,
    done: false
  }]);
};
\`\`\`

- Immutable update (new array).
- Unique id.
- Default done: false.

**Toggle:**
\`\`\`js
const toggle = (id) => {
  setTodos(prev =>
    prev.map(t => t.id === id ? { ...t, done: !t.done } : t)
  );
};
\`\`\`

- Map over array.
- Replace matching item with updated copy.
- Immutable.

**Edit:**
\`\`\`js
const edit = (id, newTitle) => {
  setTodos(prev =>
    prev.map(t => t.id === id ? { ...t, title: newTitle } : t)
  );
};
\`\`\`

**Delete:**
\`\`\`js
const remove = (id) => {
  setTodos(prev => prev.filter(t => t.id !== id));
};
\`\`\`

- Filter out by id.
- Return new array without deleted item.

**Filter (visible list):**
\`\`\`js
const visible = todos.filter(t => {
  if (filter === 'all') return true;
  if (filter === 'active') return !t.done;
  return t.done;
});
\`\`\`

- Derived state, not stored separately.
- Computed on every render.

**Step 5 — Persistence (localStorage):**

**Read on first render (lazy init):**
\`\`\`js
const [todos, setTodos] = useState(() => {
  try {
    const saved = localStorage.getItem('todos');
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
});
\`\`\`

Key points:
- Lazy init (function in useState).
- try/catch for malformed JSON.
- Fallback to empty array.

**Write on change (useEffect):**
\`\`\`js
useEffect(() => {
  localStorage.setItem('todos', JSON.stringify(todos));
}, [todos]);
\`\`\`

- Writes whenever todos changes.
- JSON.stringify for storage.

**Step 6 — Edit UX (inline editing):**

Design:
- Double-click todo title → becomes input.
- Save on Enter or blur.
- Cancel on Escape.

Implementation:
\`\`\`jsx
const [editingId, setEditingId] = useState(null);
const [editText, setEditText] = useState('');

const startEdit = (todo) => {
  setEditingId(todo.id);
  setEditText(todo.title);
};

const saveEdit = () => {
  edit(editingId, editText);
  setEditingId(null);
};

const cancelEdit = () => {
  setEditingId(null);
};
\`\`\`

**Step 7 — Performance:**

**React.memo for TodoItem:**
\`\`\`jsx
const TodoItem = React.memo(function TodoItem({ todo, onToggle, onDelete }) {
  // Only re-renders if props change
  return (...);
});
\`\`\`

**Why:**
- Toggle one todo → only that TodoItem re-renders.
- Other TodoItems with unchanged props skip render.

**Stable callback references:**
Use useCallback for callbacks passed to memoized children:

\`\`\`js
const toggle = useCallback((id) => {
  setTodos(prev => prev.map(t => t.id === id ? {...t, done: !t.done} : t));
}, []);
\`\`\`

Without useCallback, callback recreated every render → breaks memo.

**For 10,000+ items — virtualization:**

react-window renders only visible items:
\`\`\`jsx
import { FixedSizeList } from 'react-window';

<FixedSizeList
  height={400}
  itemCount={todos.length}
  itemSize={50}
>
  {({ index, style }) => <TodoItem todo={todos[index]} style={style} />}
</FixedSizeList>
\`\`\`

**Step 8 — Accessibility:**

**1. Real form submit:**
\`\`\`jsx
<form onSubmit={handleAdd}>
  <input placeholder="New todo" />
  <button>Add</button>
</form>
\`\`\`

- Enter key submits.
- Button type="submit" works.

**2. Labels on inputs:**
\`\`\`jsx
<label>
  <input type="checkbox" checked={todo.done} onChange={...} />
  <span>{todo.title}</span>
</label>
\`\`\`

- Checkbox + label clickable.
- Screen readers announce.

**3. Keyboard navigation:**
- Tab through items.
- Enter to toggle.
- Delete key to remove.

**4. ARIA attributes:**
\`\`\`jsx
<button
  aria-pressed={filter === 'active'}
  onClick={() => setFilter('active')}
>
  Active
</button>
\`\`\`

Shows pressed state to screen readers.

**5. Announcements:**
- Live region for status updates.
- "3 todos remaining" announced.

**Deeper considerations:**

**Optimistic updates:**
If backend-connected, update UI immediately, sync in background.

**Undo:**
"You deleted X. Undo?" — stores last state.

**Drag to reorder:**
react-dnd or @dnd-kit.

**Bulk actions:**
- Clear completed.
- Toggle all.

**Dark mode:**
Theme context + useLocalStorage for preference.

**Common follow-up questions:**

**"Why id over index?"**

"If I add item at top, all indices shift. React thinks every item changed → re-renders all. Stable id = correct reconciliation."

**"How would you scale to 10k items?"**

"Virtualize with react-window — render only visible items. Also, batch state updates if many changes."

**"How to add backend?"**

"API endpoints for CRUD. React Query for cache. Optimistic updates for UX."

**"Server sync?"**

"WebSockets for real-time, or periodic refetch. Conflict resolution strategy needed."

**"Testing approach?"**

"Unit tests for pure functions (filter, add, toggle). Component tests for UI behavior. E2E for full flow."

**"Error handling?"**

"Try/catch around localStorage (quota exceeded). Error boundaries for render errors. User-friendly messages."

**Hindi/Hinglish sample:**

"To-Do app React me structured approach se banaoonga:

Pehle requirements list karo: add, mark done, edit, delete, filter (All/Active/Done), persist across reloads.

Components:
- App → state own karti hai (list, filter), children compose karti hai.
- TodoInput → controlled input + Add button.
- TodoFilters → 3 buttons for All/Active/Done.
- TodoList → filtered list render.
- TodoItem → ek row (checkbox, title, edit, delete).

State shape: todos = [{id, title, done}], filter = 'all'|'active'|'done'.

Interactions:
- Add → unique id (crypto.randomUUID) ke saath append.
- Toggle → map + flip done on matching id.
- Edit → inline input on double-click, Enter save, Escape cancel.
- Delete → filter out by id.

Persistence:
- Lazy init se localStorage read first render pe.
- useEffect me write on todos change.
- try/catch for malformed JSON.

Performance:
- Stable ids keys ke liye (index nahi).
- React.memo TodoItem → unaffected rows skip re-render.
- useCallback for stable callback references.
- 10k+ items ke liye react-window virtualization.

Accessibility:
- Real form submit (Enter works).
- Labels on inputs + checkboxes.
- aria-pressed on filter buttons.
- Keyboard navigation."

**Interview tip summary:**
To-Do app React me build karne ka structured approach: (1) Pehle requirements list karo (add, toggle, edit, delete, filter All/Active/Done, persist) — product thinking; (2) Component breakdown — App (state owner), TodoInput (controlled + Add), TodoFilters (3 buttons), TodoList (filtered), TodoItem (row with checkbox/title/edit/delete) — small focused components > one monolith; (3) State shape — todos array of {id, title, done} + filter string 'all'|'active'|'done', derived visible list computed from both; (4) Interactions — Add (crypto.randomUUID + immutable append), Toggle (map + flip), Edit (inline input + Enter/Escape), Delete (filter by id) — all immutable updates; (5) Persistence — lazy init from localStorage first render + useEffect write on changes + try/catch for malformed JSON; (6) Performance — stable id keys (not index — index breaks on reorder), React.memo TodoItem (unaffected rows skip), useCallback for stable references, 10k+ virtualization with react-window; (7) Accessibility — real form submit (Enter works), labels on inputs, aria-pressed on filter buttons, keyboard navigation. Nice-to-haves to mention (clarify with interviewer): due dates, priorities, categories, sync across devices, drag-to-reorder (react-dnd/@dnd-kit), undo delete, bulk actions, dark mode. Follow-ups ready: id vs index (reordering breaks index), scale (virtualize), backend (API + React Query + optimistic), real-time sync (WebSockets), testing (unit for pure functions + component tests + E2E), error handling (localStorage quota + error boundaries + user messages). Deep points: optimistic updates for backend-connected version, derived state (visible list computed not stored), unidirectional data flow (data down, callbacks up).`,
    example: `function App() {
  const [todos, setTodos] = React.useState(() => {
    try { return JSON.parse(localStorage.getItem('todos')) || []; } catch { return []; }
  });
  const [filter, setFilter] = React.useState('all');

  React.useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  const addTodo = (title) =>
    setTodos((t) => [...t, { id: crypto.randomUUID(), title, done: false }]);
  const toggle = (id) =>
    setTodos((t) => t.map((x) => x.id === id ? { ...x, done: !x.done } : x));
  const remove = (id) => setTodos((t) => t.filter((x) => x.id !== id));
  const edit = (id, title) =>
    setTodos((t) => t.map((x) => x.id === id ? { ...x, title } : x));

  const visible = todos.filter((x) =>
    filter === 'all' ? true : filter === 'active' ? !x.done : x.done
  );

  return (
    <>
      <TodoInput onAdd={addTodo} />
      <TodoFilters value={filter} onChange={setFilter} />
      <ul>
        {visible.map((t) => (
          <TodoItem key={t.id} todo={t} onToggle={toggle} onDelete={remove} onEdit={edit} />
        ))}
      </ul>
    </>
  );
}

function TodoInput({ onAdd }) {
  const [text, setText] = React.useState('');
  const submit = (e) => {
    e.preventDefault();
    const v = text.trim();
    if (!v) return;
    onAdd(v);
    setText('');
  };
  return (
    <form onSubmit={submit}>
      <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Add todo" />
      <button>Add</button>
    </form>
  );
}

const TodoItem = React.memo(function TodoItem({ todo, onToggle, onDelete }) {
  return (
    <li>
      <label>
        <input type="checkbox" checked={todo.done} onChange={() => onToggle(todo.id)} />
        <span style={{ textDecoration: todo.done ? 'line-through' : 'none' }}>{todo.title}</span>
      </label>
      <button onClick={() => onDelete(todo.id)}>Delete</button>
    </li>
  );
});`,
  },

  {
    question: "How would you build a Weather app in React? (API, loading, errors, caching)",
    difficulty: 'Medium',
    answer: `A real weather app has four interesting parts beyond just rendering the data: searching for a city, calling a weather API, handling loading/error states, and caching.

Design:

Step 1 — a search input that updates a query state. Debounce input by 400 ms so we don't call the API on every keystroke.

Step 2 — a useEffect (or a custom useFetch hook) that runs when debounced query changes, calls the weather API (OpenWeatherMap / Open-Meteo), and stores { status: 'loading' | 'success' | 'error', data, error } in state. Model the state as a discriminated union — it eliminates "showing stale data with a spinner" bugs.

Step 3 — AbortController to cancel the previous request when a new one fires, preventing stale data.

Step 4 — render loading / error / success UI with clear boundaries.

Step 5 — add basic caching: either react-query for proper caching + revalidation, or a simple in-memory Map keyed by city name with a TTL.

Nice-to-haves: unit toggle (C/F), recent searches in localStorage, geolocation to show "my location" on first load, images or icons based on condition code.

For production I would use React Query because it handles caching, retries, background refetch and dedup without any extra code.`,
    hinglish: `Weather app React interview me popular practical question hai. API integration, async handling, caching — multiple real-world concepts touch karta hai. Interview me specifically "Weather app kaise banaoge" aata hai.

**Interviewer kya check kar raha hai:**

1. **API integration** — fetch, async/await samajhte ho?
2. **UX awareness** — loading, error, empty states?
3. **Performance** — debouncing, AbortController?
4. **Production thinking** — caching, retry logic?
5. **State management** — complex async state?

**4 interesting parts beyond rendering data:**

**Part 1 — Search input with debouncing:**

**Problem without debouncing:**

User types "Delhi":
- 'D' → API call.
- 'De' → API call.
- 'Del' → API call.
- 'Delh' → API call.
- 'Delhi' → API call.

5 API calls for one city. Wasteful.

**Solution — Debouncing:**

Wait 400ms after user stops typing. If they type again within 400ms, reset timer.

**Custom hook:**
\`\`\`js
function useDebounce(value, ms) {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), ms);
    return () => clearTimeout(timer);
  }, [value, ms]);

  return debounced;
}

const city = 'Delhi';
const debouncedCity = useDebounce(city, 400);
// debouncedCity updates 400ms after city stops changing
\`\`\`

**Why 400ms:**
- Too short (100ms) — still too many calls.
- Too long (1000ms) — feels slow.
- 300-500ms sweet spot for typing.

**Part 2 — API call with useEffect or custom useFetch:**

**APIs to consider:**

**OpenWeatherMap:**
- Free tier: 1000 calls/day.
- API key required.
- Comprehensive data.

**Open-Meteo:**
- Free, no key.
- Good for projects.
- Less data.

**AccuWeather:**
- Paid.
- Most accurate.

**weatherapi.com:**
- Free tier available.
- Modern API.

**Basic useEffect approach:**
\`\`\`js
useEffect(() => {
  if (!debouncedCity) return;

  fetch(\`https://api.open-meteo.com/v1/forecast?city=\${debouncedCity}\`)
    .then(r => r.json())
    .then(data => setData(data))
    .catch(err => setError(err));
}, [debouncedCity]);
\`\`\`

Issues:
- No loading state.
- No cleanup.
- Stale response race condition.

**Part 3 — AbortController for cancellation:**

**Problem — race conditions:**

User types "Delhi" → debounced → API call starts (slow 2s).
User changes to "Mumbai" → debounced → new API call starts (fast 500ms).
Fast "Mumbai" response arrives first → UI shows Mumbai.
Slow "Delhi" response arrives → UI overwrites to Delhi.

User sees wrong city!

**Solution — AbortController:**

\`\`\`js
useEffect(() => {
  if (!debouncedCity) return;

  const controller = new AbortController();

  fetch(url, { signal: controller.signal })
    .then(r => r.json())
    .then(data => setData(data))
    .catch(err => {
      if (err.name === 'AbortError') return; // Expected
      setError(err);
    });

  // Cleanup: abort on next effect or unmount
  return () => controller.abort();
}, [debouncedCity]);
\`\`\`

Now when city changes, previous fetch aborts. No race.

**Part 4 — Loading / Error / Success UI (discriminated state):**

**Problem — messy state:**

Common beginner approach:
\`\`\`js
const [data, setData] = useState(null);
const [loading, setLoading] = useState(false);
const [error, setError] = useState(null);
\`\`\`

Issues:
- Can be simultaneously loading + success (showing stale + spinner).
- Can be error + success (both shown).
- Complex conditional rendering.

**Better — Discriminated Union:**

\`\`\`js
type State =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'success'; data: Weather }
  | { status: 'error'; error: string };

const [state, setState] = useState({ status: 'idle' });
\`\`\`

Now:
\`\`\`jsx
{state.status === 'loading' && <Spinner />}
{state.status === 'error' && <ErrorMessage msg={state.error} />}
{state.status === 'success' && <WeatherDisplay data={state.data} />}
\`\`\`

Only one branch can be true at a time. No contradictions.

**Full implementation:**

\`\`\`js
function Weather() {
  const [city, setCity] = useState('Delhi');
  const dCity = useDebounce(city, 400);
  const [state, setState] = useState({ status: 'idle' });

  useEffect(() => {
    if (!dCity) return;
    const ctrl = new AbortController();
    setState({ status: 'loading' });

    fetch(\`/api/weather?city=\${dCity}\`, { signal: ctrl.signal })
      .then(r => {
        if (!r.ok) throw new Error('HTTP ' + r.status);
        return r.json();
      })
      .then(data => setState({ status: 'success', data }))
      .catch(err => {
        if (err.name === 'AbortError') return;
        setState({ status: 'error', error: err.message });
      });

    return () => ctrl.abort();
  }, [dCity]);

  return (
    <>
      <input value={city} onChange={e => setCity(e.target.value)} />
      {state.status === 'loading' && <p>Loading...</p>}
      {state.status === 'error' && <p>Error: {state.error}</p>}
      {state.status === 'success' && <pre>{JSON.stringify(state.data, null, 2)}</pre>}
    </>
  );
}
\`\`\`

**Part 5 — Caching for production:**

**Problem — repeated fetches:**

User searches "Delhi" → fetch.
Searches "Mumbai" → fetch.
Searches "Delhi" again → fetch again (already have data!).

Wastes API quota + user's data.

**Simple in-memory cache:**
\`\`\`js
const cache = new Map();
const TTL = 5 * 60 * 1000; // 5 minutes

async function cachedFetch(city) {
  const cached = cache.get(city);
  if (cached && Date.now() - cached.time < TTL) {
    return cached.data;
  }

  const data = await fetch(url).then(r => r.json());
  cache.set(city, { data, time: Date.now() });
  return data;
}
\`\`\`

**Production — React Query:**

\`\`\`jsx
import { useQuery } from '@tanstack/react-query';

function Weather() {
  const [city, setCity] = useState('Delhi');
  const dCity = useDebounce(city, 400);

  const { data, isLoading, error } = useQuery({
    queryKey: ['weather', dCity],
    queryFn: () => fetch(\`/api/weather?city=\${dCity}\`).then(r => r.json()),
    staleTime: 5 * 60 * 1000, // 5 min cache
    enabled: !!dCity,
  });

  return (
    <>
      <input value={city} onChange={e => setCity(e.target.value)} />
      {isLoading && <Spinner />}
      {error && <ErrorMessage />}
      {data && <WeatherDisplay data={data} />}
    </>
  );
}
\`\`\`

React Query handles:
- Caching automatically.
- Deduplication (same query, one fetch).
- Background refetch on focus.
- Retry on failure.
- Loading/error states.

**Nice-to-haves:**

**1. Unit toggle (C/F):**
\`\`\`jsx
const [unit, setUnit] = useState('C');
const temp = unit === 'C' ? data.temp_c : data.temp_f;
<button onClick={() => setUnit(unit === 'C' ? 'F' : 'C')}>°{unit}</button>
\`\`\`

**2. Recent searches (localStorage):**
\`\`\`js
const [recent, setRecent] = useLocalStorage('recent-searches', []);

const search = (city) => {
  setCity(city);
  setRecent(prev => [city, ...prev.filter(c => c !== city)].slice(0, 5));
};
\`\`\`

**3. Geolocation on first load:**
\`\`\`js
useEffect(() => {
  navigator.geolocation.getCurrentPosition(
    (pos) => fetchByCoords(pos.coords.latitude, pos.coords.longitude),
    (err) => console.log('Geolocation denied')
  );
}, []);
\`\`\`

**4. Weather icons:**
\`\`\`jsx
const iconMap = {
  'clear': '☀️',
  'cloudy': '☁️',
  'rain': '🌧️',
  'snow': '❄️',
};
<span>{iconMap[data.condition] || '🌍'}</span>
\`\`\`

**5. Hourly forecast chart:**
Chart.js or Recharts for visual forecast.

**6. 7-day forecast:**
Separate section showing week.

**7. Offline support:**
Service worker caches last successful response.

**Common follow-up questions:**

**"Why debounce instead of throttle?"**

"Debounce: wait for pause. Better for search (don't care about intermediate values).

Throttle: fire at interval. Better for scroll/resize (want smooth response).

Search → debounce. Window resize → throttle."

**"How to handle API errors?"**

"Different error types:
- Network error: 'Check your connection'.
- 404: 'City not found'.
- 429: 'Too many requests, wait a moment'.
- 500: 'Server error, try again'.

User-friendly messages per case."

**"API key security?"**

"Never expose API key in frontend. Use:
- Environment variables.
- Backend proxy (safer).
- Server-side API calls where possible.

Frontend keys get scraped quickly."

**"Testing this component?"**

"Mock fetch with MSW (Mock Service Worker). Test:
- Loading state shows.
- Success renders data.
- Error renders message.
- Debounce delays fetch.
- AbortController cancels on unmount."

**"Performance for many users?"**

"Backend caching per city (Redis). Reduces API costs. CDN for static assets."

**Hindi/Hinglish sample:**

"Real weather app me 4 interesting parts hain beyond rendering data:

Part 1 — Search input with debouncing. User type karta hai 'Delhi' - 'D', 'De', 'Del'... har letter pe API call wasteful hoga. Debounce 400ms se wait karta hoon user stops typing ke baad.

Part 2 — API call via useEffect ya custom useFetch hook. OpenWeatherMap ya Open-Meteo use karta hoon. Loading/success/error state capture.

Part 3 — AbortController race conditions avoid karne ke liye. Previous request cancel ho jaata hai jab new query aaye. 'Mumbai' response fast aaya aur 'Delhi' response slow aaya to Delhi overwrite nahi karega Mumbai ko.

Part 4 — Discriminated state model: { status: 'idle' | 'loading' | 'success' | 'error', data?, error? }. Impossible states eliminate — simultaneously loading + success nahi ho sakta.

Caching ke liye production me React Query use karta hoon — automatic caching, deduplication, background refetch, retry on failure — sab free.

Extras: Celsius/Fahrenheit toggle, recent searches localStorage me, geolocation on first load, weather icons based on condition, 7-day forecast chart."

**Interview tip summary:**
Weather app React me 4 interesting parts beyond rendering data: (1) Search input with debouncing 400ms — har keystroke pe API call wasteful ("Delhi" typing = 5 unnecessary calls), useDebounce custom hook (useState + useEffect + setTimeout + cleanup clearTimeout), 400ms sweet spot (100ms too many, 1000ms too slow); (2) API call via useEffect ya custom useFetch — OpenWeatherMap/Open-Meteo/weatherapi.com options, basic approach has no loading state + no cleanup + race condition issues; (3) AbortController for cancellation — race condition problem ("Mumbai" fast + "Delhi" slow = wrong city shown), controller.abort() in cleanup prevents stale responses ("if err.name === 'AbortError' return" to ignore expected aborts); (4) Loading/error/success UI with discriminated state — not separate loading/data/error booleans (can show stale + spinner contradictions), single state { status: 'idle' | 'loading' | 'success' | 'error', data?, error? } eliminates impossible states. Caching options: simple in-memory Map + TTL 5min, production use React Query (automatic caching + deduplication + background refetch on focus + retry on failure + loading/error states) with staleTime. Nice-to-haves: unit toggle C/F, recent searches localStorage (last 5), geolocation on first load (navigator.geolocation.getCurrentPosition), weather icons based on condition code, hourly forecast chart (Recharts), 7-day forecast, offline support service worker. Follow-ups ready: debounce vs throttle (search = debounce wait for pause, scroll = throttle at interval), API errors (network/404/429/500 different user messages), API key security (never expose frontend — env vars + backend proxy), testing (MSW mock + test loading/success/error/debounce/abort), performance for many users (backend Redis cache per city reduces API costs). Discriminated union concept transferable to any async state scenario — eliminates contradictions.`,
    example: `function useDebounce(value, ms) {
  const [v, setV] = React.useState(value);
  React.useEffect(() => {
    const t = setTimeout(() => setV(value), ms);
    return () => clearTimeout(t);
  }, [value, ms]);
  return v;
}

function Weather() {
  const [city, setCity] = React.useState('Delhi');
  const dCity = useDebounce(city, 400);
  const [state, setState] = React.useState({ status: 'idle' });

  React.useEffect(() => {
    if (!dCity) return;
    const ctrl = new AbortController();
    setState({ status: 'loading' });
    fetch(\`https://api.open-meteo.com/v1/forecast?city=\${encodeURIComponent(dCity)}\`, { signal: ctrl.signal })
      .then((r) => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
      .then((data) => setState({ status: 'success', data }))
      .catch((err) => {
        if (err.name === 'AbortError') return;
        setState({ status: 'error', error: err.message });
      });
    return () => ctrl.abort();
  }, [dCity]);

  return (
    <>
      <input value={city} onChange={(e) => setCity(e.target.value)} placeholder="City" />
      {state.status === 'loading' && <p>Loading…</p>}
      {state.status === 'error'   && <p>Error: {state.error}</p>}
      {state.status === 'success' && <pre>{JSON.stringify(state.data, null, 2)}</pre>}
    </>
  );
}`,
  },

  {
    question: "How would you build a Date & Time clock / timer in React? (intervals, cleanup, precision)",
    difficulty: 'Medium',
    answer: `I'd split this into two features because they have different needs — a live clock showing the current time, and a countdown or stopwatch timer.

Live clock:
- useState to hold the current Date.
- useEffect sets up a setInterval that calls setState every 1000 ms. Clean up with clearInterval in the effect's return.
- Format with Intl.DateTimeFormat for locale-aware display.
- Pause when the tab is hidden with document.visibilitychange — reduces unnecessary renders, not strictly required.

Countdown / stopwatch:
- setInterval drifts over time because it isn't precise. Better: store the target timestamp, and on each tick compute the difference from Date.now(). This self-corrects.
- For a stopwatch, store startedAt and the paused offset; while running, remaining = Date.now() - startedAt + offset.
- Use requestAnimationFrame for sub-second UI updates (progress bars, animations), setInterval for whole-second counts.
- Clean up interval and animation frames on unmount.

Edge cases:
Time zones — rely on the user's locale via toLocaleTimeString and Intl.DateTimeFormat with options.
Long-running timers — Date.now() is monotonic enough for UI; for truly precise timing use performance.now() (not affected by system clock changes).
Background throttling — browser throttles timers in background tabs; recompute from Date.now() on visibility change.`,
    hinglish: `Date & Time clock/timer React me subtle complexity rakhta hai. setInterval ke saath cleanup, drift, precision — ye sab real-world considerations hain. Interview me specifically "React me live clock ya timer kaise banaoge" aata hai.

**Interviewer kya check kar raha hai:**

1. **useEffect cleanup** — memory leaks avoid karte ho?
2. **Precision awareness** — setInterval drift samajhte ho?
3. **Edge cases** — timezones, tab hidden, system clock changes?
4. **Animation knowledge** — requestAnimationFrame vs setInterval?
5. **Browser APIs** — Intl, visibilitychange, performance.now()?

**2 features — different designs:**

**Feature 1 — Live Clock (current time display):**

**Simple implementation:**

\`\`\`jsx
function Clock() {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  return <h2>{now.toLocaleTimeString()}</h2>;
}
\`\`\`

Breakdown:
- **useState** holds current Date.
- **useEffect** sets up setInterval on mount.
- **Cleanup** clears interval on unmount (CRITICAL).
- **Format** with toLocaleTimeString for user's locale.

**Why cleanup matters:**

Without cleanup:
- Component unmounts.
- setInterval still fires.
- Tries to setState on unmounted component.
- Warning in console.
- Memory leak.

**Better formatting — Intl.DateTimeFormat:**

\`\`\`jsx
const fmt = new Intl.DateTimeFormat(undefined, {
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
  hour12: true,
});

return <h2>{fmt.format(now)}</h2>;
\`\`\`

Why Intl:
- Locale-aware.
- Options for format.
- Better than manual string manipulation.

**Pause when tab hidden (optional optimization):**

\`\`\`jsx
useEffect(() => {
  let id;

  const start = () => {
    id = setInterval(() => setNow(new Date()), 1000);
  };

  const stop = () => clearInterval(id);

  const onVisibility = () => {
    if (document.hidden) {
      stop();
    } else {
      setNow(new Date()); // Catch up
      start();
    }
  };

  if (!document.hidden) start();
  document.addEventListener('visibilitychange', onVisibility);

  return () => {
    stop();
    document.removeEventListener('visibilitychange', onVisibility);
  };
}, []);
\`\`\`

Benefits:
- Saves CPU/battery when tab not visible.
- Updates immediately when tab becomes visible.

**Feature 2 — Countdown / Stopwatch (precision matters):**

**Naive implementation — WRONG:**

\`\`\`jsx
const [seconds, setSeconds] = useState(60);

useEffect(() => {
  const id = setInterval(() => {
    setSeconds(s => s - 1);
  }, 1000);
  return () => clearInterval(id);
}, []);
\`\`\`

**Why this is wrong:**

**setInterval drift:**
- setInterval callback not exactly at 1000ms.
- Browser schedules when free.
- Each tick adds small delay.
- Over 60 seconds: drift of 2-5 seconds possible.
- Background tab: throttled to minimum 1000ms (desktop) or more (mobile).

User sees countdown: 60, 59, 58... takes 65 seconds for 60 count. Bad!

**Correct approach — target timestamp:**

\`\`\`jsx
function Countdown({ seconds }) {
  const targetRef = useRef(Date.now() + seconds * 1000);
  const [remaining, setRemaining] = useState(seconds);

  useEffect(() => {
    const id = setInterval(() => {
      const left = Math.max(0, Math.round((targetRef.current - Date.now()) / 1000));
      setRemaining(left);
      if (left === 0) clearInterval(id);
    }, 250); // Slight oversample for accuracy

    return () => clearInterval(id);
  }, []);

  const mins = Math.floor(remaining / 60);
  const secs = remaining % 60;
  return <div>{mins}:{String(secs).padStart(2, '0')}</div>;
}
\`\`\`

Why this works:
- Target time stored at start.
- Every tick computes diff from Date.now().
- Self-corrects for drift.
- Oversampling (250ms) for smooth UI updates.
- Rounding prevents display jitter.

**Stopwatch implementation:**

\`\`\`jsx
function Stopwatch() {
  const [elapsed, setElapsed] = useState(0);
  const [running, setRunning] = useState(false);
  const startedAtRef = useRef(0);
  const offsetRef = useRef(0);

  useEffect(() => {
    if (!running) return;

    startedAtRef.current = Date.now();

    const id = setInterval(() => {
      const now = Date.now();
      setElapsed(offsetRef.current + (now - startedAtRef.current));
    }, 100);

    return () => {
      clearInterval(id);
      offsetRef.current = elapsed; // Save progress
    };
  }, [running]);

  const start = () => setRunning(true);
  const pause = () => setRunning(false);
  const reset = () => {
    setRunning(false);
    setElapsed(0);
    offsetRef.current = 0;
  };

  return (
    <div>
      <p>{formatTime(elapsed)}</p>
      {!running ? <button onClick={start}>Start</button> : <button onClick={pause}>Pause</button>}
      <button onClick={reset}>Reset</button>
    </div>
  );
}
\`\`\`

Logic:
- startedAt: when timer started current session.
- offset: previous accumulated time (before pause).
- elapsed = offset + (now - startedAt).

**Sub-second UI — requestAnimationFrame:**

For progress bars, animations:

\`\`\`jsx
function AnimatedProgress({ duration }) {
  const [progress, setProgress] = useState(0);
  const startRef = useRef(Date.now());

  useEffect(() => {
    let rafId;

    const tick = () => {
      const elapsed = Date.now() - startRef.current;
      const pct = Math.min(100, (elapsed / duration) * 100);
      setProgress(pct);

      if (pct < 100) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [duration]);

  return <progress value={progress} max={100} />;
}
\`\`\`

requestAnimationFrame benefits:
- Syncs with display refresh (60fps or 120fps).
- Pauses automatically when tab hidden.
- Smoother than setInterval for animations.

**Edge cases:**

**1. Timezones:**

Users in different timezones see different times:

\`\`\`jsx
const fmt = new Intl.DateTimeFormat(undefined, {
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
  timeZone: 'America/New_York', // Or user's locale
});
\`\`\`

For universal time:
\`\`\`jsx
return <>{now.toISOString()}</>;
\`\`\`

**2. Long-running timers:**

Date.now() can be affected by:
- User changing system clock.
- NTP sync corrections.

For truly precise timing, use performance.now():
\`\`\`js
const start = performance.now();
// ... later
const elapsed = performance.now() - start;
\`\`\`

performance.now():
- Monotonic (never goes backwards).
- Microsecond precision.
- Not affected by clock changes.

**3. Background tab throttling:**

Browsers throttle timers in background tabs:
- Chrome: minimum 1000ms in background.
- Mobile: even more aggressive.

Solution — recompute on visibility change:

\`\`\`jsx
useEffect(() => {
  const onVisibility = () => {
    if (!document.hidden) {
      // Recompute based on actual elapsed time
      const actualElapsed = Date.now() - startTimeRef.current;
      setElapsed(actualElapsed);
    }
  };

  document.addEventListener('visibilitychange', onVisibility);
  return () => document.removeEventListener('visibilitychange', onVisibility);
}, []);
\`\`\`

**4. Date arithmetic gotchas:**

Months 0-indexed:
\`\`\`js
new Date(2024, 0, 1) // January 1, 2024 (month = 0 = January)
\`\`\`

Use date-fns or dayjs for complex date math:
\`\`\`js
import { addDays, differenceInHours } from 'date-fns';
\`\`\`

**5. Daylight saving time:**

Date operations across DST transitions can fail.

Example:
\`\`\`js
new Date(2024, 2, 10, 2, 30) // DST start, 2:30 AM doesn't exist
\`\`\`

Use libraries aware of DST.

**Common follow-up questions:**

**"Why cleanup?"**

"setInterval keeps running after unmount. Tries to update unmounted component = warning + leak. Clean up in return function."

**"What if useEffect runs twice (StrictMode)?"**

"Development only. Cleanup ensures correctness. Two intervals set, two cleaned up."

**"How to display 12-hour vs 24-hour?"**

"Intl.DateTimeFormat with hour12 option. User preference stored in localStorage."

**"How to handle very long timers (hours)?"**

"Avoid accumulating with setInterval. Store target timestamp, compute diff. Don't trust ticks for accuracy over long periods."

**"For animations?"**

"requestAnimationFrame. Browser-optimized, syncs with display, auto-pauses on hidden tab."

**"Timezone conversion?"**

"Intl.DateTimeFormat with timeZone option. For storage, always use ISO 8601 UTC."

**"Date libraries?"**

"date-fns (functional, tree-shakeable), dayjs (lightweight alternative to moment), luxon (immutable)."

**Hindi/Hinglish sample:**

"Clock/timer ke liye main 2 features alag design karoonga because different needs:

Live Clock (current time):
- useState me current Date hold karo.
- useEffect me setInterval(() => setNow(new Date()), 1000).
- Cleanup me clearInterval — critical, nahi to memory leak + warnings.
- Intl.DateTimeFormat use karo locale-aware formatting ke liye.
- Optional: tab hidden hone pe pause karo document.visibilitychange se.

Countdown/Stopwatch (precision matters):
- setInterval drift karta hai — browser schedules when free, background tabs throttle.
- Correct approach: target timestamp store karo, har tick pe Date.now() se diff calculate karo (self-correcting).
- Stopwatch: startedAt + pausedOffset track karo.
- Sub-second UI updates (progress bars) ke liye requestAnimationFrame use karo — display refresh ke saath sync, tab hidden pe auto-pause.

Edge cases:
- Timezones: Intl.DateTimeFormat with timeZone option, storage me ISO 8601 UTC.
- Precise timing: performance.now() use karo — monotonic, clock changes se affected nahi, microsecond precision.
- Background tab throttling: visibility change pe Date.now() se recompute kar lo.
- Date arithmetic complex ho to date-fns ya dayjs use karo."

**Interview tip summary:**
Date/Time clock/timer React me 2 features alag design karo different needs ke saath: (1) Live Clock (current time display) — useState me Date, setInterval(1000ms) se update, CRITICAL cleanup clearInterval nahi to memory leak + warnings, Intl.DateTimeFormat locale-aware formatting, optional pause on hidden tab (document.visibilitychange — saves CPU/battery, catches up on visible); (2) Countdown/Stopwatch (precision matters) — setInterval drift karta hai (browser scheduling + background throttling cause timer to lag over time), correct approach target timestamp store karo + har tick pe Date.now() se diff calculate karo (self-correcting, use 250ms oversample for smooth UI), stopwatch logic startedAt + pausedOffset tracking. Sub-second UI (progress bars, animations) ke liye requestAnimationFrame — browser-optimized, syncs with display refresh (60fps/120fps), pauses automatically on hidden tab, smoother than setInterval. Edge cases: (a) Timezones — Intl.DateTimeFormat with timeZone option, storage me ISO 8601 UTC; (b) Long-running timers — Date.now() can be affected by system clock changes, use performance.now() (monotonic, microsecond precision, not affected by clock changes); (c) Background tab throttling — Chrome minimum 1000ms background (mobile more aggressive), recompute from Date.now() on visibilitychange; (d) Date arithmetic — months 0-indexed gotcha, DST transitions fail, use date-fns/dayjs/luxon for complex date math. Follow-ups ready: why cleanup (memory leak + warnings on unmounted setState), StrictMode double-run (cleanup ensures correctness), 12/24 hour (Intl hour12 option), long timers (store target compute diff, don't trust ticks), animations (requestAnimationFrame), timezone conversion (Intl + ISO storage), date libraries comparison. Transferable principle: setInterval drift problem applies to any time-sensitive UI — "store target timestamp, compute diff from Date.now()" pattern self-corrects.`,
    example: `function Clock() {
  const [now, setNow] = React.useState(() => new Date());
  React.useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);
  const fmt = new Intl.DateTimeFormat(undefined, { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  return <h2>{fmt.format(now)}</h2>;
}

function Countdown({ seconds }) {
  const targetRef = React.useRef(Date.now() + seconds * 1000);
  const [remaining, setRemaining] = React.useState(seconds);

  React.useEffect(() => {
    const id = setInterval(() => {
      const left = Math.max(0, Math.round((targetRef.current - Date.now()) / 1000));
      setRemaining(left);
      if (left === 0) clearInterval(id);
    }, 250);                                // slight oversample so UI stays accurate
    return () => clearInterval(id);
  }, []);

  return <div>{Math.floor(remaining / 60)}:{String(remaining % 60).padStart(2, '0')}</div>;
}`,
  },

  {
    question: "Custom hook: useFetch (loading / error / abort)",
    difficulty: 'Medium',
    answer: `A good useFetch hook captures a pattern that appears everywhere: start a request, track its lifecycle, cancel the previous one, and expose typed state.

Design:
- Signature: useFetch(url, options) returns { data, error, loading, refetch }.
- Keep state as a discriminated union so components can't render "loading while showing stale success".
- Use AbortController to cancel in-flight requests when deps change or when the component unmounts — prevents stale data and setState-on-unmounted warnings.
- Expose a refetch function that re-runs the effect without changing deps.
- Keep the hook minimal; for production use React Query or SWR — they add caching, retries and dedup for free.

This is the kind of helper you ship in a utilities file and use everywhere in a small app.`,
    hinglish: `Custom hook useFetch React me extensively used pattern hai. Interview me specifically "Custom hook kaise likhoge" ya "Reusable fetch logic" aata hai.

**Interviewer kya check kar raha hai:**

1. **Custom hooks** — kaise likhte ho?
2. **Clean API** — developer-friendly design?
3. **Edge cases** — cancellation, cleanup, race conditions?
4. **State modeling** — discriminated unions?
5. **Production awareness** — when to NOT use custom?

**Background — why custom hooks:**

**Problem without custom hook:**

Multiple components need:
- Loading state.
- Error handling.
- Data fetching.
- Cancellation.

Repetitive code everywhere.

**Solution — Custom hook:**

Extract reusable logic into useFetch. Components just use it.

**Design — useFetch signature:**

\`\`\`js
const { data, error, loading, refetch } = useFetch(url, options);
\`\`\`

Return shape:
- **data**: Response data or null.
- **error**: Error message or null.
- **loading**: Boolean indicating fetch in progress.
- **refetch**: Function to manually trigger refetch.

Clean API, intuitive.

**Core principles:**

**Principle 1 — Discriminated union state:**

Instead of three separate booleans:

\`\`\`js
// Bad — allows impossible states
const [data, setData] = useState(null);
const [loading, setLoading] = useState(false);
const [error, setError] = useState(null);

// Can be: data + loading (stale data + spinner)
// Can be: error + data (both shown)
\`\`\`

Discriminated union:
\`\`\`js
const [state, setState] = useState({
  status: 'idle', // 'idle' | 'loading' | 'success' | 'error'
  data: null,
  error: null,
});
\`\`\`

One state object, one truth.

**Principle 2 — AbortController for cancellation:**

**Problem — stale data race:**

Component mounts → fetch starts.
URL changes → new fetch starts.
Old fetch completes late → setState with OLD data.
Result: Wrong data shown.

**Solution:**

\`\`\`js
useEffect(() => {
  const controller = new AbortController();

  fetch(url, { signal: controller.signal })
    .then(/* ... */)
    .catch(err => {
      if (err.name === 'AbortError') return; // Expected
      // Handle real errors
    });

  return () => controller.abort(); // Cleanup
}, [url]);
\`\`\`

- Previous fetch aborted on URL change.
- Prevents setState on unmounted.
- Prevents race conditions.

**Principle 3 — Refetch exposure:**

Sometimes need to manually trigger fetch:
- After mutation (updated data).
- User clicks "Refresh".
- Network recovers.

\`\`\`js
const refetch = () => run();
return { ...state, refetch };
\`\`\`

**Full implementation:**

\`\`\`js
function useFetch(url, options) {
  const [state, setState] = useState({
    status: 'idle',
    data: null,
    error: null,
  });

  const run = useCallback(async (signal) => {
    setState({ status: 'loading', data: null, error: null });

    try {
      const r = await fetch(url, { ...options, signal });

      if (!r.ok) {
        throw new Error(\`HTTP \${r.status}\`);
      }

      const data = await r.json();
      setState({ status: 'success', data, error: null });
    } catch (err) {
      if (err.name === 'AbortError') return;
      setState({ status: 'error', data: null, error: err.message });
    }
  }, [url]);

  useEffect(() => {
    const ctrl = new AbortController();
    run(ctrl.signal);
    return () => ctrl.abort();
  }, [run]);

  return {
    ...state,
    loading: state.status === 'loading',
    refetch: () => run(),
  };
}
\`\`\`

**Usage:**

\`\`\`jsx
function UserList() {
  const { data, loading, error, refetch } = useFetch('/api/users');

  if (loading) return <Spinner />;
  if (error) return <ErrorMessage msg={error} />;

  return (
    <>
      <button onClick={refetch}>Refresh</button>
      <ul>
        {data.map(user => <li key={user.id}>{user.name}</li>)}
      </ul>
    </>
  );
}
\`\`\`

Reusable across components!

**Deeper considerations:**

**1. Deps handling:**

Current code: options not in deps.
Problem: Options object recreated every render → infinite loop if in deps.

\`\`\`js
// BAD — infinite loop
useEffect(() => {
  fetch(url, options);
}, [url, options]); // options new object every render
\`\`\`

Solutions:
- Stable options via useMemo.
- JSON.stringify for deep compare.
- Omit options from deps (current approach, works for most).

**2. Error retry:**

Add simple retry:

\`\`\`js
function useFetch(url, options, retries = 3) {
  // ... with retry logic
  if (attempt < retries) {
    await sleep(1000 * attempt); // Exponential backoff
    return run(signal, attempt + 1);
  }
}
\`\`\`

**3. Loading states:**

Beyond binary loading/not-loading:

\`\`\`js
status: 'idle' | 'loading' | 'success' | 'error' | 'refreshing'
\`\`\`

'refreshing' shows data + loading indicator together.

**4. Mutation support:**

Separate hook for mutations:

\`\`\`js
function useMutation() {
  const [state, setState] = useState({ status: 'idle' });

  const mutate = async (payload) => {
    setState({ status: 'loading' });
    try {
      const r = await fetch(url, {
        method: 'POST',
        body: JSON.stringify(payload),
      });
      setState({ status: 'success', data: await r.json() });
    } catch (err) {
      setState({ status: 'error', error: err.message });
    }
  };

  return { ...state, mutate };
}
\`\`\`

**5. TypeScript support:**

\`\`\`ts
function useFetch<T>(url: string): {
  data: T | null;
  loading: boolean;
  error: string | null;
  refetch: () => void;
} {
  // ...
}

// Usage with type:
const { data } = useFetch<User[]>('/api/users');
// data inferred as User[] | null
\`\`\`

**When NOT to use custom useFetch:**

**Production apps — use React Query or SWR:**

\`\`\`jsx
import { useQuery } from '@tanstack/react-query';

function UserList() {
  const { data, isLoading, error } = useQuery({
    queryKey: ['users'],
    queryFn: () => fetch('/api/users').then(r => r.json()),
  });
  // Same clean API, way more features
}
\`\`\`

React Query provides:
- Automatic caching.
- Deduplication.
- Background refetch.
- Retry logic.
- Optimistic updates.
- Infinite queries.
- Pagination.
- DevTools.

Custom useFetch is good for:
- Learning exercise.
- Very small apps.
- Simple cases.

**Testing custom hook:**

React Testing Library:

\`\`\`js
import { renderHook, waitFor } from '@testing-library/react';
import { rest } from 'msw';
import { setupServer } from 'msw/node';

const server = setupServer(
  rest.get('/api/users', (req, res, ctx) => {
    return res(ctx.json([{ id: 1, name: 'Alice' }]));
  })
);

beforeAll(() => server.listen());
afterAll(() => server.close());

test('useFetch loads data', async () => {
  const { result } = renderHook(() => useFetch('/api/users'));

  expect(result.current.loading).toBe(true);

  await waitFor(() => expect(result.current.loading).toBe(false));

  expect(result.current.data).toEqual([{ id: 1, name: 'Alice' }]);
});
\`\`\`

**Common follow-up questions:**

**"Why not useQuery / React Query directly?"**

"Fair question. For production — yes, use React Query. useFetch is:
- Good learning exercise.
- Fine for tiny apps.
- Base pattern for understanding hooks.

Real projects → React Query / SWR."

**"How to handle headers / body?"**

"options param passed through:
\`\`\`js
useFetch('/api', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(data),
});
\`\`\`"

**"What about deduplication?"**

"Not handled in simple version. Two components with same URL = two requests. React Query handles this automatically."

**"Caching?"**

"Not in simple version. Add via React Query or implement cache Map."

**"Why useCallback for run?"**

"Stable reference for useEffect dependency. Prevents infinite re-runs."

**Hindi/Hinglish sample:**

"useFetch reusable hook jo URL leta hai, loading/error/data state manage karta hai, aur refetch function expose karta hai.

Signature: \`const { data, error, loading, refetch } = useFetch(url, options)\`

Core design principles:

Pehla, discriminated state — idle/loading/success/error ek object me, taki impossible combinations (loading + data simultaneously) na ho.

Dusra, AbortController se cancellation — pehle request cancel ho jab URL change ho, prevents race conditions aur stale data issues.

Tisra, refetch function expose karo — manually trigger ke liye, especially after mutations.

Chautha, cleanup return function me AbortController abort — essential for correctness.

Production me lekin React Query ya SWR use karta hoon — caching, deduplication, background refetch, retry, optimistic updates — sab free. useFetch learning exercise + tiny apps ke liye, real projects me battle-tested libraries."

**Interview tip summary:**
Custom useFetch hook design: signature \`const { data, error, loading, refetch } = useFetch(url, options)\`. Core ideas: (1) Discriminated state (idle/loading/success/error) ek object me — three separate booleans se impossible states (loading + data stale confusion); (2) AbortController se purana request cancel on URL change ya unmount — prevents race conditions (new URL, old response arrives late = wrong data), prevents setState on unmounted warning; (3) refetch function expose karo — manually trigger post-mutation ya user action pe; (4) useCallback for run function — stable reference for useEffect deps. Deeper considerations: deps handling (options not in deps, use useMemo for stable or omit), error retry (exponential backoff, 3 attempts max), loading sub-states ('refreshing' for data + loading indicator together), mutation hook separate (useMutation for POST/PUT/DELETE), TypeScript generics (useFetch<User[]> typed data). Testing with React Testing Library's renderHook + MSW for API mocks. Production me use React Query / SWR — caching, deduplication, background refetch, retry logic, optimistic updates, infinite queries, pagination, DevTools — all free. Custom useFetch good for learning + tiny apps + understanding hooks fundamentals. Follow-ups ready: why not React Query (production yes, this is learning/tiny), headers/body (passed via options), deduplication (not handled in simple version), caching (React Query or implement Map), useCallback reasoning (stable ref for deps). Transferable pattern: discriminated union state applies to any async scenario — eliminates impossible states at type level.`,
    example: `function useFetch(url, options) {
  const [state, setState] = React.useState({ status: 'idle', data: null, error: null });

  const run = React.useCallback(async (signal) => {
    setState({ status: 'loading', data: null, error: null });
    try {
      const r = await fetch(url, { ...options, signal });
      if (!r.ok) throw new Error('HTTP ' + r.status);
      const data = await r.json();
      setState({ status: 'success', data, error: null });
    } catch (err) {
      if (err.name === 'AbortError') return;
      setState({ status: 'error', data: null, error: err.message });
    }
  }, [url]);                             // note: not deep-equal options; good enough for most

  React.useEffect(() => {
    const ctrl = new AbortController();
    run(ctrl.signal);
    return () => ctrl.abort();
  }, [run]);

  return { ...state, loading: state.status === 'loading', refetch: () => run() };
}

// Usage
const { data, loading, error, refetch } = useFetch('/api/users');`,
  },

  {
    question: "Custom hook: useLocalStorage (synced state across tabs)",
    difficulty: 'Medium',
    answer: `useLocalStorage pairs a piece of React state with a localStorage key so it survives reloads and (bonus) can sync across browser tabs via the storage event.

Design:
- Signature: useLocalStorage(key, initialValue) returns [value, setValue], just like useState.
- Lazy init from localStorage on first render.
- Write to localStorage whenever value changes in a useEffect.
- Listen for the storage event and update state when the same key changes in another tab.

Watch for:
- JSON parsing errors if someone wrote garbage to localStorage — wrap parse in try/catch.
- Serialising functions or dates — fail cleanly or use a safer serialiser.
- SSR / SSG — localStorage doesn't exist on server. Guard with typeof window checks.`,
    hinglish: `useLocalStorage custom hook popular interview question hai — useState with persistence. Simple dikhti hai, lekin edge cases + cross-tab sync depth laata hai. Interview me specifically "localStorage me state kaise persist karoge" aata hai.

**Interviewer kya check kar raha hai:**

1. **useState API familiarity** — mimic kar sakte ho?
2. **useEffect usage** — side effects right way?
3. **Edge cases** — JSON parse errors, SSR, cross-tab?
4. **Browser APIs** — storage event?
5. **TypeScript** — generics for type safety?

**Background — why custom hook:**

**Without hook:**
\`\`\`jsx
function App() {
  const [theme, setTheme] = useState('light');

  useEffect(() => {
    const saved = localStorage.getItem('theme');
    if (saved) setTheme(saved);
  }, []);

  useEffect(() => {
    localStorage.setItem('theme', theme);
  }, [theme]);

  // Same logic repeated for every persistent state
}
\`\`\`

Repetitive.

**With hook:**
\`\`\`jsx
function App() {
  const [theme, setTheme] = useLocalStorage('theme', 'light');
  // That's it!
}
\`\`\`

Clean, reusable.

**Signature — useLocalStorage(key, initialValue):**

Mimics useState:
\`\`\`js
const [value, setValue] = useLocalStorage('key', 'default');
\`\`\`

Same API. Easy mental model.

**Core features:**

**Feature 1 — Lazy init from localStorage:**

\`\`\`js
const [value, setValue] = useState(() => {
  try {
    const raw = localStorage.getItem(key);
    return raw !== null ? JSON.parse(raw) : initialValue;
  } catch {
    return initialValue;
  }
});
\`\`\`

Key points:
- **Lazy init** (function in useState) — runs only once on first render.
- **try/catch** for malformed JSON.
- **Null check** — localStorage.getItem returns null if key doesn't exist.
- **Fallback** to initialValue.

**Why lazy init:**
Without lazy init, localStorage read on every render (wasteful).

**Feature 2 — Write on change (useEffect):**

\`\`\`js
useEffect(() => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Quota exceeded, write failed
  }
}, [key, value]);
\`\`\`

Writes whenever value or key changes.

**Why try/catch here:**
- localStorage can hit quota limits.
- Silent failure better than crash.

**Feature 3 — Cross-tab sync (storage event):**

**Problem — multiple tabs open:**

Tab 1: User changes theme to 'dark'.
Tab 2: Still shows 'light'.

Not synced.

**Solution — storage event:**

Browser fires 'storage' event when localStorage changes in OTHER tabs (not same tab).

\`\`\`js
useEffect(() => {
  const onStorage = (e) => {
    if (e.key !== key) return;
    try {
      setValue(e.newValue !== null ? JSON.parse(e.newValue) : initialValue);
    } catch {
      // Ignore malformed
    }
  };

  window.addEventListener('storage', onStorage);
  return () => window.removeEventListener('storage', onStorage);
}, [key]);
\`\`\`

Now:
Tab 1: Theme changes to 'dark'.
Browser: Fires 'storage' event in Tab 2.
Tab 2: Updates state to 'dark'.

Synced!

**Full implementation:**

\`\`\`js
function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const raw = localStorage.getItem(key);
      return raw !== null ? JSON.parse(raw) : initialValue;
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {}
  }, [key, value]);

  useEffect(() => {
    const onStorage = (e) => {
      if (e.key !== key) return;
      try {
        setValue(e.newValue !== null ? JSON.parse(e.newValue) : initialValue);
      } catch {}
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, [key, initialValue]);

  return [value, setValue];
}
\`\`\`

**Usage:**

\`\`\`jsx
function App() {
  const [theme, setTheme] = useLocalStorage('theme', 'light');
  const [count, setCount] = useLocalStorage('count', 0);
  const [user, setUser] = useLocalStorage('user', null);

  return (
    <div className={theme}>
      <button onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>
        Toggle Theme
      </button>
    </div>
  );
}
\`\`\`

**Edge cases + caveats:**

**Caveat 1 — JSON parse errors:**

Someone writes garbage to localStorage:
\`\`\`js
localStorage.setItem('theme', '{invalid-json}');
\`\`\`

Without try/catch → JSON.parse throws → component crashes.

Solution: try/catch (already in code).

**Caveat 2 — Non-JSON values:**

**Functions:**
\`\`\`js
setValue(() => console.log('hello'));
// JSON.stringify returns undefined → stored as "undefined"
\`\`\`

**Dates:**
\`\`\`js
setValue(new Date());
// JSON.stringify → ISO string
// JSON.parse → regular string (not Date)
\`\`\`

**undefined:**
\`\`\`js
JSON.stringify(undefined); // undefined (not valid JSON)
\`\`\`

**Circular references:**
\`\`\`js
const obj = {};
obj.self = obj;
JSON.stringify(obj); // TypeError
\`\`\`

For complex values:
- Use custom serializer.
- Libraries like superjson for dates, etc.

**Caveat 3 — SSR / SSG:**

Server doesn't have localStorage. Window is undefined.

Without guard:
\`\`\`js
localStorage.getItem('key'); // ReferenceError on server
\`\`\`

Guard:
\`\`\`js
const [value, setValue] = useState(() => {
  if (typeof window === 'undefined') return initialValue;
  // ... localStorage logic
});
\`\`\`

**Caveat 4 — Storage quota:**

~5-10 MB limit per origin. Hitting limit → QuotaExceededError.

Handle gracefully:
\`\`\`js
try {
  localStorage.setItem(key, JSON.stringify(value));
} catch (e) {
  if (e.name === 'QuotaExceededError') {
    // Show warning, suggest cleanup
  }
}
\`\`\`

**Caveat 5 — Private mode:**

Some browsers (Safari private) throw on localStorage.setItem.

Same try/catch handles.

**Caveat 6 — Same tab doesn't fire storage event:**

Storage event only fires in OTHER tabs.

If you want same-tab sync (multiple hook usages for same key):

\`\`\`js
// Approach: custom event or shared state atom
window.dispatchEvent(new CustomEvent('local-storage', { detail: { key, value } }));
\`\`\`

**TypeScript generics:**

\`\`\`ts
function useLocalStorage<T>(
  key: string,
  initialValue: T
): [T, React.Dispatch<React.SetStateAction<T>>] {
  // ...
}

// Usage:
const [theme, setTheme] = useLocalStorage<'light' | 'dark'>('theme', 'light');
// setTheme typed to accept only 'light' | 'dark'
\`\`\`

**Advanced — serializer option:**

\`\`\`ts
function useLocalStorage<T>(
  key: string,
  initialValue: T,
  serializer: {
    stringify: (v: T) => string;
    parse: (s: string) => T;
  } = JSON
): [T, Setter<T>] {
  // Use serializer.stringify / serializer.parse
}

// With dates:
const dateSerializer = {
  stringify: (d: Date) => d.toISOString(),
  parse: (s: string) => new Date(s),
};

const [lastVisit, setLastVisit] = useLocalStorage('lastVisit', new Date(), dateSerializer);
\`\`\`

**Advanced — functional updates:**

Like useState, support function:

\`\`\`js
const setCount = (newValue) => {
  setValue((prev) => {
    const next = typeof newValue === 'function' ? newValue(prev) : newValue;
    return next;
  });
};
\`\`\`

Usage:
\`\`\`js
setCount(prev => prev + 1); // Functional update
\`\`\`

**Common follow-up questions:**

**"How to handle multiple hook usages for same key?"**

"Two approaches:
1. Custom event dispatch for same-tab sync.
2. Shared state via context or atom library.

Best: single source of truth."

**"Encryption for sensitive data?"**

"Yes, wrap serializer. Use SubtleCrypto API. But better: don't store sensitive data in localStorage (XSS risk)."

**"localStorage vs sessionStorage?"**

"localStorage: persists across sessions.
sessionStorage: cleared on tab close.
Same API, different lifetime."

**"IndexedDB for larger data?"**

"Yes. localStorage limited to ~5MB. For larger structured data, use IndexedDB with libraries like idb-keyval."

**"Performance for frequent writes?"**

"Debounce writes:
\`\`\`js
const debouncedValue = useDebounce(value, 300);
useEffect(() => localStorage.setItem(key, JSON.stringify(debouncedValue)), [debouncedValue]);
\`\`\`"

**"How to clear value?"**

"setValue(initialValue) or add clear function:
\`\`\`js
const clear = () => {
  localStorage.removeItem(key);
  setValue(initialValue);
};
return [value, setValue, clear];
\`\`\`"

**Hindi/Hinglish sample:**

"useLocalStorage custom hook jo useState jaisa API deta hai lekin localStorage se persist karta hai.

Signature: \`const [value, setValue] = useLocalStorage('key', initialValue)\`

Features:

Pehla, lazy init — first render pe localStorage se read, JSON.parse me try/catch. Function form of useState use karo so sirf once chale.

Dusra, write on change — useEffect me localStorage.setItem whenever value changes. try/catch for quota limits.

Tisra, cross-tab sync — storage event listener window pe. Jab doosre tab me same key change ho, humara state update ho jaata hai.

Caveats:
- JSON.parse ke around try/catch jaroori — malformed data crash na kare.
- Functions, Dates, undefined, circular refs safely serialize nahi hote — custom serializer ya superjson library use karo.
- SSR me window undefined — typeof window check karo.
- Storage quota ~5-10MB limit — graceful handling.
- Private mode browsers throw kar sakte hain — try/catch handles.
- Same-tab storage event fire nahi hota — custom event ya shared state for multi-instance sync.

TypeScript me generics se type safety:
\`const [theme, setTheme] = useLocalStorage<'light'|'dark'>('theme', 'light');\`"

**Interview tip summary:**
useLocalStorage custom hook — useState jaisa API with persistence. Signature \`useLocalStorage(key, initial) → [value, setValue]\`. Core features: (1) Lazy init from localStorage first render pe (function form of useState), JSON.parse around try/catch for malformed data, null check (getItem returns null if missing), fallback to initialValue; (2) Write on change via useEffect — localStorage.setItem whenever value changes, try/catch for quota limits; (3) Cross-tab sync via storage event listener on window — fires in OTHER tabs when same origin localStorage changes, parse e.newValue and update state (Tab 1 changes theme, Tab 2 auto-updates). Caveats important to mention: JSON.parse errors (always try/catch around parse), non-JSON values (functions serialize to undefined, Dates stringify to ISO but don't parse back as Date, circular refs TypeError — use custom serializer or superjson), SSR/SSG (typeof window check — server has no localStorage), storage quota (~5-10MB limit per origin, QuotaExceededError), private mode browsers can throw (try/catch handles), same-tab doesn't fire storage event (custom event or shared state for multi-instance sync within tab). TypeScript generics for type safety \`useLocalStorage<'light'|'dark'>\`. Advanced: serializer option for complex values (dates, Maps), functional updates support (setValue(prev => prev + 1)), clear function to reset to initial. Follow-ups: multiple hook usages same key (custom event dispatch for same-tab sync or shared state), encryption for sensitive data (SubtleCrypto API but better don't store sensitive — XSS risk), localStorage vs sessionStorage (persists vs tab-close cleared, same API), IndexedDB for larger data (idb-keyval library), performance for frequent writes (debounce via useDebounce + 300ms), clear value (removeItem + reset to initial).`,
    example: `function useLocalStorage(key, initial) {
  const [value, setValue] = React.useState(() => {
    try {
      const raw = localStorage.getItem(key);
      return raw !== null ? JSON.parse(raw) : initial;
    } catch { return initial; }
  });

  React.useEffect(() => {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch {}
  }, [key, value]);

  React.useEffect(() => {
    const onStorage = (e) => {
      if (e.key !== key) return;
      try { setValue(e.newValue !== null ? JSON.parse(e.newValue) : initial); } catch {}
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, [key]);

  return [value, setValue];
}

const [theme, setTheme] = useLocalStorage('theme', 'light');`,
  },

  {
    question: "Infinite scroll with IntersectionObserver",
    difficulty: 'Medium',
    answer: `Infinite scroll loads more content as the user approaches the bottom of a list. The clean way to implement it is with IntersectionObserver and a sentinel element.

Design:
- Render your list, then render a sentinel <div ref={sentinelRef} /> below it.
- In an effect, create an IntersectionObserver that watches the sentinel. When it intersects the viewport, call the fetch-next-page function.
- Keep track of page number and whether there's more data. Stop observing when done.
- Clean up the observer on unmount.

Alternatives: window scroll listener (works but fires too often; throttle it) or a library like react-infinite-scroll-component.

Performance tips:
Virtualise with react-window if items are heavy — infinite scroll + virtualisation is the standard combo.
Preserve scroll position across remounts (e.g., navigation back) by caching the list in state.`,
    hinglish: `Infinite scroll modern apps me common pattern hai — Instagram, Twitter, Google Images. React me implement karna interview me asked hota hai. Interview me specifically "Infinite scroll kaise banaoge" aata hai.

**Interviewer kya check kar raha hai:**

1. **Browser APIs** — IntersectionObserver samajhte ho?
2. **Performance** — throttling, cleanup?
3. **Pagination** — page state management?
4. **Edge cases** — hasMore, errors, dedup?
5. **Modern patterns** — hook-based approach?

**Why infinite scroll:**

**Problem with pagination:**
- User clicks "Next".
- Interrupted flow.
- Discoverability issue.

**Problem with "Load all":**
- Thousands of items.
- Slow initial load.
- Memory issues.

**Infinite scroll:**
- Seamless experience.
- Load on demand.
- Good for content-heavy apps.

**Approach 1 — IntersectionObserver (modern, clean):**

**How IntersectionObserver works:**

Browser API that notifies you when element enters/leaves viewport.

\`\`\`js
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      // Element is visible
    }
  });
});

observer.observe(element);
\`\`\`

**Sentinel pattern:**

Place invisible element at end of list. Observer watches sentinel. When sentinel becomes visible → user scrolled to bottom → load more.

**Implementation:**

\`\`\`jsx
function useInfiniteList(fetchPage) {
  const [items, setItems] = useState([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(false);
  const sentinelRef = useRef(null);

  // Effect 1: Fetch when page changes
  useEffect(() => {
    let active = true;

    (async () => {
      setLoading(true);
      const chunk = await fetchPage(page);

      if (!active) return;

      setItems(prev => [...prev, ...chunk]);
      setHasMore(chunk.length > 0); // No more if empty response
      setLoading(false);
    })();

    return () => { active = false; };
  }, [page, fetchPage]);

  // Effect 2: Observe sentinel
  useEffect(() => {
    if (!hasMore || loading) return;

    const el = sentinelRef.current;
    if (!el) return;

    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        setPage(p => p + 1);
      }
    });

    observer.observe(el);
    return () => observer.disconnect();
  }, [hasMore, loading]);

  return { items, sentinelRef, hasMore, loading };
}
\`\`\`

**Usage:**

\`\`\`jsx
function PostList() {
  const fetchPage = useCallback(async (page) => {
    const r = await fetch(\`/api/posts?page=\${page}\`);
    return r.json();
  }, []);

  const { items, sentinelRef, hasMore, loading } = useInfiniteList(fetchPage);

  return (
    <>
      <ul>
        {items.map(post => (
          <li key={post.id}>
            <h3>{post.title}</h3>
            <p>{post.body}</p>
          </li>
        ))}
      </ul>
      <div ref={sentinelRef} />
      {loading && <Spinner />}
      {!hasMore && <p>No more posts</p>}
    </>
  );
}
\`\`\`

**Why this works:**

- Sentinel at bottom of list.
- Scrolling moves sentinel into viewport.
- Observer fires → next page loaded.
- Sentinel now below new items (re-observed).
- Repeat until hasMore = false.

**Benefits over scroll listener:**

**Scroll listener approach:**
\`\`\`js
window.addEventListener('scroll', () => {
  if (window.scrollY + window.innerHeight >= document.body.scrollHeight) {
    loadMore();
  }
});
\`\`\`

Problems:
- Fires continuously during scroll (perf hit).
- Needs throttle.
- Complex calculations.
- Doesn't work in iframes easily.

**IntersectionObserver:**
- Async, non-blocking.
- Browser-optimized.
- Simple API.
- Works with any layout.

**Approach 2 — Scroll listener (older, more compatible):**

\`\`\`jsx
useEffect(() => {
  const handleScroll = throttle(() => {
    const scrolled = window.scrollY + window.innerHeight;
    const total = document.body.offsetHeight;

    if (scrolled >= total - 200) { // 200px threshold
      loadMore();
    }
  }, 200);

  window.addEventListener('scroll', handleScroll);
  return () => window.removeEventListener('scroll', handleScroll);
}, []);
\`\`\`

throttle = lodash or custom:
\`\`\`js
function throttle(fn, ms) {
  let last = 0;
  return (...args) => {
    const now = Date.now();
    if (now - last >= ms) {
      last = now;
      fn(...args);
    }
  };
}
\`\`\`

**Approach 3 — Library:**

\`\`\`jsx
import InfiniteScroll from 'react-infinite-scroll-component';

<InfiniteScroll
  dataLength={items.length}
  next={fetchMore}
  hasMore={hasMore}
  loader={<Spinner />}
>
  {items.map(item => <Item key={item.id} data={item} />)}
</InfiniteScroll>
\`\`\`

Pros:
- Battle-tested.
- Handles edge cases.
- Consistent behavior.

Cons:
- External dependency.
- Less control.

**Approach 4 — React Query's useInfiniteQuery (best for production):**

\`\`\`jsx
import { useInfiniteQuery } from '@tanstack/react-query';

function Posts() {
  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useInfiniteQuery({
    queryKey: ['posts'],
    queryFn: ({ pageParam = 1 }) =>
      fetch(\`/api/posts?page=\${pageParam}\`).then(r => r.json()),
    getNextPageParam: (lastPage, pages) =>
      lastPage.hasMore ? pages.length + 1 : undefined,
  });

  const items = data?.pages.flatMap(p => p.items) ?? [];

  return (
    <>
      <ul>
        {items.map(post => <li key={post.id}>{post.title}</li>)}
      </ul>
      <button
        onClick={() => fetchNextPage()}
        disabled={!hasNextPage || isFetchingNextPage}
      >
        {isFetchingNextPage ? 'Loading...' : 'Load More'}
      </button>
    </>
  );
}
\`\`\`

Benefits:
- Caching.
- Deduplication.
- Retry logic.
- Background refetch.
- Just works.

**Combining with virtualization:**

For 10,000+ items, infinite scroll + virtualization:

\`\`\`jsx
import { FixedSizeList } from 'react-window';

<FixedSizeList
  height={600}
  itemCount={items.length + (hasMore ? 1 : 0)} // +1 for sentinel
  itemSize={50}
>
  {({ index, style }) => {
    if (index === items.length) {
      return <div style={style} ref={sentinelRef}>Loading...</div>;
    }
    return <Item key={items[index].id} data={items[index]} style={style} />;
  }}
</FixedSizeList>
\`\`\`

Rendering only visible items + loading more on scroll.

**Edge cases:**

**1. Prevent duplicate requests:**

\`\`\`jsx
const [loading, setLoading] = useState(false);

const loadMore = async () => {
  if (loading || !hasMore) return;
  setLoading(true);
  const data = await fetchNext();
  setLoading(false);
};
\`\`\`

**2. Preserve scroll position on back navigation:**

\`\`\`jsx
// Cache items in state/context/sessionStorage
useEffect(() => {
  sessionStorage.setItem('posts-cache', JSON.stringify({ items, page }));
}, [items, page]);

// Restore on mount
useEffect(() => {
  const cached = sessionStorage.getItem('posts-cache');
  if (cached) {
    const { items, page } = JSON.parse(cached);
    setItems(items);
    setPage(page);
  }
}, []);
\`\`\`

**3. Error handling:**

\`\`\`jsx
const [error, setError] = useState(null);

try {
  const data = await fetchPage(page);
  setItems(prev => [...prev, ...data]);
} catch (err) {
  setError(err.message);
}
\`\`\`

Show error + retry button.

**4. Duplicate items:**

Server sometimes returns duplicates:

\`\`\`jsx
setItems(prev => {
  const ids = new Set(prev.map(x => x.id));
  const unique = chunk.filter(x => !ids.has(x.id));
  return [...prev, ...unique];
});
\`\`\`

**5. Page size tuning:**

- Too small (5 items): Many requests, choppy UX.
- Too large (100 items): Slow initial load.
- Sweet spot: 20-30 items.

**6. Pre-fetch threshold:**

Load before user reaches bottom:

\`\`\`jsx
// rootMargin: '200px' triggers 200px before viewport
new IntersectionObserver(callback, { rootMargin: '200px' });
\`\`\`

**Accessibility:**

Screen readers struggle with infinite scroll:

- "Load more" button alternative.
- Announcements when new items load.
- Focus management.

\`\`\`jsx
<div aria-live="polite" aria-atomic="true">
  Loaded {items.length} items
</div>
\`\`\`

**Common follow-up questions:**

**"Scroll vs IntersectionObserver performance?"**

"Scroll listener fires 60+ times/sec. Even throttled, calculations heavy. IntersectionObserver fires only when state changes. Browser-optimized. Clear winner."

**"How to handle SEO?"**

"Infinite scroll hurts SEO. Alternatives:
- Load-more button.
- Hybrid with pagination URLs.
- Server-side rendered first page."

**"Back button behavior?"**

"Preserve state in sessionStorage or React Query cache. Restore items + scroll position on mount."

**"Memory for large lists?"**

"Virtualize. react-window renders only visible items. Combined with infinite scroll = infinite without memory issues."

**"Testing?"**

"Mock IntersectionObserver in Jest:
\`\`\`js
global.IntersectionObserver = class {
  observe = jest.fn();
  disconnect = jest.fn();
};
\`\`\`
Then trigger observation manually."

**"When NOT to use infinite scroll?"**

"Content needing deep linking (search results), SEO-critical pages, complex comparison/filtering flows, footer navigation (unreachable with infinite)."

**Hindi/Hinglish sample:**

"Infinite scroll ke liye modern approach — IntersectionObserver + sentinel element.

Design:
- List ke neeche ek invisible \`<div ref={sentinelRef} />\` rakho.
- IntersectionObserver banao jo sentinel ko watch kare.
- Jab sentinel viewport me intersect kare, fetch-next-page function call.
- Page number + hasMore state track karo.
- hasMore false hone pe observer disconnect kar lo.
- Cleanup pe observer disconnect.

Why IntersectionObserver > scroll listener:
- Async, non-blocking.
- Browser-optimized.
- No throttling needed.
- Simple API.

Alternatives:
- Scroll listener with throttle (older browsers).
- react-infinite-scroll-component library.
- React Query useInfiniteQuery (production best — caching, dedup, retry).

Performance tips:
- Virtualize with react-window for 10k+ items (infinite scroll + virtualization standard combo).
- Preserve scroll position across navigation (sessionStorage/cache).
- Pre-fetch threshold (rootMargin 200px) — load before user hits bottom.

Edge cases:
- Prevent duplicate requests (loading state check).
- Handle errors with retry button.
- Deduplicate server responses (Set of ids).
- Page size 20-30 items sweet spot."

**Interview tip summary:**
Infinite scroll IntersectionObserver + sentinel element se clean implement: (1) List ke neeche invisible \`<div ref={sentinelRef} />\` rakho; (2) IntersectionObserver banao that watches sentinel; (3) Sentinel viewport intersect kare → fetch-next-page function call → page + 1; (4) hasMore false hone pe observer disconnect + cleanup unmount pe. Benefits over scroll listener: async non-blocking, browser-optimized, no throttle needed, simple API (scroll fires 60+/sec even throttled). Alternatives: scroll listener with throttle (older browsers compatible but perf hit), react-infinite-scroll-component library (battle-tested but dependency), React Query useInfiniteQuery (production best — caching + dedup + retry + background refetch). Combination with virtualization: react-window + infinite scroll for 10k+ items standard combo (renders only visible items, loads more on scroll). Edge cases handle karo: prevent duplicate requests (loading state check), preserve scroll position on back nav (sessionStorage/cache items + page), error handling with retry button, deduplicate server responses (Set of ids), page size sweet spot 20-30, pre-fetch threshold (rootMargin: '200px' triggers 200px before viewport). Accessibility: aria-live announcements for new items loaded, "Load more" button alternative for screen readers, focus management. Follow-ups ready: SEO (infinite scroll hurts — alternatives Load-more button, hybrid with pagination URLs, SSR first page), back button (preserve state sessionStorage/React Query cache), memory (virtualize), testing (mock IntersectionObserver in Jest), when NOT (deep linking needed, SEO-critical, complex filtering, footer unreachable).`,
    example: `function useInfiniteList(fetchPage) {
  const [items, setItems] = React.useState([]);
  const [page, setPage] = React.useState(1);
  const [hasMore, setHasMore] = React.useState(true);
  const sentinelRef = React.useRef(null);

  React.useEffect(() => {
    let active = true;
    (async () => {
      const chunk = await fetchPage(page);
      if (!active) return;
      setItems((p) => [...p, ...chunk]);
      if (chunk.length === 0) setHasMore(false);
    })();
    return () => { active = false; };
  }, [page, fetchPage]);

  React.useEffect(() => {
    if (!hasMore) return;
    const el = sentinelRef.current;
    if (!el) return;
    const io = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) setPage((p) => p + 1);
    });
    io.observe(el);
    return () => io.disconnect();
  }, [hasMore]);

  return { items, sentinelRef, hasMore };
}`,
  },

  {
    question: "Form validation: controlled inputs vs react-hook-form",
    difficulty: 'Medium',
    answer: `A plain controlled-input approach is fine for small forms. For anything larger — multi-step, many fields, async validation — a dedicated library saves a lot of code.

Controlled-input approach:
- useState per field.
- Validate on submit; keep an errors object; disable submit while invalid or submitting.
- Fine for 3–5 fields.

react-hook-form approach:
- Uncontrolled inputs under the hood (via ref) → fewer re-renders, big win on large forms.
- Validation via resolver with zod / yup schema — single source of truth, perfect pair with TypeScript.
- Supports field arrays, async validation, cross-field rules, isDirty / isSubmitting flags.
- Easy to compose with design-system components.

In my current project I use react-hook-form + zod for booking forms — traveller details, dates, payment info — because each step has 5–10 fields and the UX requires precise validation.`,
    hinglish: `Forms React apps me ubiquitous hain. Interview me specifically "Forms kaise handle karte ho" ya "React Hook Form kyun use karoge" aata hai.

**Interviewer kya check kar raha hai:**

1. **Fundamentals** — controlled vs uncontrolled samajhte ho?
2. **Validation** — client + server strategies?
3. **Performance** — re-render optimization?
4. **Trade-offs** — when to use library vs vanilla?
5. **Schema validation** — Zod/Yup knowledge?

**Background — form approaches:**

**Approach 1 — Controlled inputs (vanilla React):**

React state controls input value:

\`\`\`jsx
function Form() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log({ email, password });
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <input
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <button>Submit</button>
    </form>
  );
}
\`\`\`

**How it works:**
- React state is source of truth.
- Every keystroke → setState → re-render.
- value and onChange keep input in sync.

**Pros:**
- Simple mental model.
- Immediate access to values.
- Easy conditional validation.

**Cons:**
- Every keystroke re-renders entire form.
- Boilerplate scales with fields.

**When to use:**
- 3-5 fields.
- Simple validation.
- Learning / practice.

**Approach 2 — Uncontrolled inputs (DOM-based):**

Input manages own state. React reads via ref:

\`\`\`jsx
function Form() {
  const emailRef = useRef();
  const passwordRef = useRef();

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log({
      email: emailRef.current.value,
      password: passwordRef.current.value,
    });
  };

  return (
    <form onSubmit={handleSubmit}>
      <input ref={emailRef} />
      <input ref={passwordRef} />
      <button>Submit</button>
    </form>
  );
}
\`\`\`

**Pros:**
- No re-render on keystroke.
- Closer to native HTML.
- Less code.

**Cons:**
- Hard to do real-time validation.
- Hard to transform values.
- Imperative (less React-y).

**Approach 3 — React Hook Form (hybrid, modern):**

Best of both worlds:

\`\`\`jsx
import { useForm } from 'react-hook-form';

function Form() {
  const { register, handleSubmit, formState: { errors } } = useForm();

  const onSubmit = (data) => console.log(data);

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <input {...register('email', { required: true, pattern: /^\S+@\S+$/i })} />
      {errors.email && <span>Email invalid</span>}

      <input {...register('password', { minLength: 8 })} />
      {errors.password && <span>Password too short</span>}

      <button>Submit</button>
    </form>
  );
}
\`\`\`

**Why React Hook Form (RHF):**

**Benefit 1 — Performance:**

Uncontrolled under the hood (ref-based):
- No re-render on keystroke.
- Form stays performant even with 50+ fields.

**Benefit 2 — Minimal code:**

Register a field: \`{...register('name')}\`.
Validation inline or via schema.

**Benefit 3 — Schema validation:**

With Zod:

\`\`\`jsx
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

const schema = z.object({
  email: z.string().email('Invalid email'),
  age: z.coerce.number().min(18, 'Must be 18+'),
  password: z.string().min(8, 'Min 8 chars'),
});

type FormData = z.infer<typeof schema>;

function Signup() {
  const { register, handleSubmit, formState: { errors, isSubmitting } } =
    useForm<FormData>({ resolver: zodResolver(schema) });

  const onSubmit = async (data) => {
    await fetch('/signup', { method: 'POST', body: JSON.stringify(data) });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <input {...register('email')} placeholder="Email" />
      {errors.email && <p>{errors.email.message}</p>}

      <input {...register('age')} placeholder="Age" />
      {errors.age && <p>{errors.age.message}</p>}

      <input {...register('password')} placeholder="Password" />
      {errors.password && <p>{errors.password.message}</p>}

      <button disabled={isSubmitting}>Sign up</button>
    </form>
  );
}
\`\`\`

**Benefit 4 — Advanced features:**

**Field arrays:**
\`\`\`jsx
const { fields, append, remove } = useFieldArray({ control, name: 'items' });

{fields.map((field, index) => (
  <div key={field.id}>
    <input {...register(\`items.\${index}.name\`)} />
    <button onClick={() => remove(index)}>Remove</button>
  </div>
))}
<button onClick={() => append({ name: '' })}>Add</button>
\`\`\`

**Async validation:**
\`\`\`jsx
register('username', {
  validate: async (value) => {
    const r = await fetch(\`/check-username?v=\${value}\`);
    const { available } = await r.json();
    return available || 'Username taken';
  }
});
\`\`\`

**Cross-field validation:**
\`\`\`jsx
const schema = z.object({
  password: z.string().min(8),
  confirmPassword: z.string(),
}).refine(data => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ['confirmPassword'],
});
\`\`\`

**Benefit 5 — formState flags:**

- **isDirty**: User modified form.
- **isSubmitting**: Submit in progress.
- **isValid**: All validations pass.
- **errors**: Validation errors object.
- **touchedFields**: Which fields user interacted with.
- **dirtyFields**: Which fields were modified.

**Benefit 6 — Composable with design systems:**

Wrap your design system components:

\`\`\`jsx
import { Controller } from 'react-hook-form';

<Controller
  name="country"
  control={control}
  render={({ field }) => <CountrySelect {...field} />}
/>
\`\`\`

Works with Material UI, Ant Design, Radix, your own components.

**Comparison — vanilla vs RHF:**

**Vanilla useState:**

\`\`\`jsx
const [email, setEmail] = useState('');
const [password, setPassword] = useState('');
const [confirmPassword, setConfirmPassword] = useState('');
const [errors, setErrors] = useState({});

const validate = () => {
  const errs = {};
  if (!/^\S+@\S+$/.test(email)) errs.email = 'Invalid email';
  if (password.length < 8) errs.password = 'Password too short';
  if (password !== confirmPassword) errs.confirmPassword = 'Mismatch';
  return errs;
};

const handleSubmit = (e) => {
  e.preventDefault();
  const errs = validate();
  if (Object.keys(errs).length) {
    setErrors(errs);
    return;
  }
  // ... submit
};
\`\`\`

**RHF equivalent:**

\`\`\`jsx
const schema = z.object({
  email: z.string().email('Invalid email'),
  password: z.string().min(8, 'Too short'),
  confirmPassword: z.string(),
}).refine(d => d.password === d.confirmPassword, {
  message: 'Mismatch',
  path: ['confirmPassword'],
});

const { register, handleSubmit, formState: { errors } } =
  useForm({ resolver: zodResolver(schema) });
\`\`\`

Less code, type-safe, cleaner.

**Real project example:**

"In my current project at Ganit Softech, I use react-hook-form + zod for booking forms:
- Traveller details (5 fields per traveller).
- Payment info (card, expiry, CVV).
- Dates (start, end, validation).

Each step has 5-10 fields. UX requires precise validation. RHF + zod is perfect combo — type-safe, performant, minimal boilerplate."

**When to use what:**

**Vanilla controlled:**
- < 5 fields.
- Simple validation.
- Quick prototypes.
- Learning exercises.

**React Hook Form:**
- 5+ fields.
- Complex validation.
- Multi-step forms.
- Field arrays.
- Async validation.
- Production forms.

**Formik:**
- Similar to RHF but older.
- Controlled by default (slower).
- Less popular now.

**Final-form:**
- Mature, performant.
- Smaller community.

**Testing forms:**

React Testing Library:

\`\`\`jsx
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

test('submits valid form', async () => {
  const onSubmit = jest.fn();
  render(<Form onSubmit={onSubmit} />);

  await userEvent.type(screen.getByLabelText('Email'), 'test@example.com');
  await userEvent.type(screen.getByLabelText('Password'), 'password123');
  await userEvent.click(screen.getByRole('button', { name: /submit/i }));

  await waitFor(() => expect(onSubmit).toHaveBeenCalledWith({
    email: 'test@example.com',
    password: 'password123',
  }));
});

test('shows error on invalid email', async () => {
  render(<Form />);
  await userEvent.type(screen.getByLabelText('Email'), 'not-email');
  await userEvent.click(screen.getByRole('button', { name: /submit/i }));
  expect(await screen.findByText('Invalid email')).toBeInTheDocument();
});
\`\`\`

**Common follow-up questions:**

**"Server-side validation too?"**

"Always. Client validation = UX. Server validation = security. Never trust client. Repeat validation server-side."

**"How to handle API errors in form?"**

"setError from RHF for field-specific errors:
\`\`\`jsx
if (err.response.status === 409) {
  setError('email', { message: 'Email already registered' });
}
\`\`\`"

**"Submit button disabled state?"**

"Usually disabled when isSubmitting. Optionally when !isValid, but can be unfriendly UX. Better: let user submit + show errors."

**"Form reset after submit?"**

"reset() from RHF. Preserves defaultValues or accepts new ones."

**"Handle file uploads?"**

"\`<input type='file' {...register('photo')} />\` works. File object in form data. Validate size/type with Zod or custom."

**"Multi-step forms?"**

"Keep form state in parent, pass step component. Validate step before proceeding. Final submit sends all data."

**Hindi/Hinglish sample:**

"Form validation ke liye 2 approaches:

Chhota form (3-5 fields) ke liye useState + manual validation kaafi hai. Boilerplate acceptable hoti hai is scale pe.

Bada ya multi-step form ke liye react-hook-form:
- Uncontrolled (ref based) under the hood — performance much better, 50+ fields pe bhi smooth.
- zod ya yup resolver schema validation ke liye — single source of truth, TypeScript integration excellent.
- Advanced features: field arrays (dynamic lists), async validation (username check), cross-field rules (confirm password match), formState flags (isDirty, isSubmitting, isValid).
- Design system components ke saath Controller via easily compose.

Real project me: mere current project Ganit Softech me booking forms — traveller details, dates, payment info — har step pe 5-10 fields hain aur UX precise validation requires. RHF + zod combo use karta hoon:
- Type-safe (TypeScript generics).
- Performant (no re-renders on keystroke).
- Minimal boilerplate.
- Schema as single source of truth.

Server-side validation bhi hamesha karo — client validation UX ke liye, server validation security ke liye."

**Interview tip summary:**
Form validation me 2 approaches: Chhota form (3-5 fields) → useState + manual validation kaafi (boilerplate acceptable is scale pe). Bada ya multi-step form → react-hook-form ke advantages: (1) Uncontrolled (ref based) under the hood → performance better (no re-render on keystroke, 50+ fields smooth); (2) zod/yup resolver se schema validation (single source of truth, TypeScript integration excellent, type-safe form data via z.infer); (3) Field arrays dynamic lists (useFieldArray hook), async validation (username availability check from server), cross-field rules (confirm password match via .refine), formState flags easy (isDirty, isSubmitting, isValid, errors, touchedFields, dirtyFields); (4) TS ke saath strong integration (schema → types auto-inferred). Real project tip: booking/payment forms me RHF + zod combo use karta hoon (my Ganit Softech example — traveller details + dates + payment info, each step 5-10 fields, precise validation needed). Approach comparison ready: controlled useState (simple mental model, immediate access, scales badly), uncontrolled refs (no re-render but imperative, hard real-time validation), RHF (hybrid best of both, uncontrolled perf + React patterns). Server-side validation ALWAYS also — client validation = UX, server = security, never trust client. Alternatives: Formik (older, controlled default, slower), final-form (mature but smaller community). Follow-ups ready: server-side validation (always client + server both), API errors in form (setError from RHF for field-specific), submit disabled state (isSubmitting yes, !isValid can be unfriendly UX), form reset (reset() preserves defaults or accepts new), file uploads (input type file + register, validate with Zod), multi-step forms (state in parent, validate step before proceed, final submit sends all). Testing with userEvent (type, click) + waitFor for async form behavior.`,
    example: `// react-hook-form + zod
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

const schema = z.object({
  email: z.string().email(),
  age: z.coerce.number().min(18),
});

function Signup() {
  const { register, handleSubmit, formState: { errors, isSubmitting } } =
    useForm({ resolver: zodResolver(schema) });

  const submit = async (values) => { await fetch('/signup', { method: 'POST', body: JSON.stringify(values) }); };

  return (
    <form onSubmit={handleSubmit(submit)}>
      <input {...register('email')} placeholder="Email" />
      {errors.email && <p>{errors.email.message}</p>}
      <input {...register('age')} placeholder="Age" />
      {errors.age && <p>{errors.age.message}</p>}
      <button disabled={isSubmitting}>Sign up</button>
    </form>
  );
}`,
  },

  {
    question: "Modal / Dialog: Portal, focus trap, ESC to close",
    difficulty: 'Medium',
    answer: `A good modal has four responsibilities: render above the normal tree, trap focus inside, restore focus to the trigger on close, and close on ESC + overlay click.

Design:
- Use createPortal to render into a dedicated DOM node (e.g. <div id="portal" />) so it isn't trapped inside overflow:hidden or z-index contexts.
- When the modal mounts, remember the previously focused element. On close, focus it back.
- Trap tab focus within the dialog — intercept Tab/Shift+Tab to cycle only through focusable children.
- role="dialog" + aria-modal="true" + aria-labelledby pointing to the title id.
- Close on Escape key, overlay click, and the explicit close button.
- Lock body scroll while open (toggle overflow:hidden on html).

Libraries:
If you care about a11y correctness, use Radix UI, Headless UI, or react-aria. They handle all of this correctly, including edge cases on mobile.`,
    hinglish: `Modal/Dialog interview me popular question hai because accessibility aur browser APIs ka good test hai. Simple dikhti hai, deep complexity hoti hai. Interview me specifically "Modal kaise banaoge" aata hai.

**Interviewer kya check kar raha hai:**

1. **React Portal** — kyun aur kab use?
2. **Accessibility** — a11y mindset?
3. **Focus management** — keyboard users?
4. **Browser APIs** — createPortal, focus, events?
5. **Edge cases** — mobile, screen readers?

**4 responsibilities of good modal:**

1. **Render above normal tree** → Portal.
2. **Trap focus inside** → focus loop.
3. **Restore focus on close** → previous focus.
4. **Close on ESC + overlay click + close button** → multiple close methods.

**Responsibility 1 — Render above normal tree (Portal):**

**Problem without Portal:**

Modal renders as child of component:

\`\`\`jsx
<div className="card" style={{ overflow: 'hidden' }}>
  <h3>Card content</h3>
  <Modal>Hi from modal</Modal>  {/* Clipped by card's overflow! */}
</div>
\`\`\`

Issues:
- \`overflow: hidden\` clips modal.
- z-index stacking contexts limit modal.
- CSS from parents affects modal.

**Solution — React Portal:**

Render anywhere in DOM, keep React tree logical:

\`\`\`jsx
import { createPortal } from 'react-dom';

function Modal({ children }) {
  return createPortal(
    children,
    document.getElementById('portal') // Dedicated DOM node
  );
}
\`\`\`

HTML needs:
\`\`\`html
<body>
  <div id="root"></div>
  <div id="portal"></div>  <!-- Modals render here -->
</body>
\`\`\`

Now modal:
- Above everything.
- Not affected by parent CSS.
- Still receives React context (!).

**Responsibility 2 — Trap focus inside:**

**Problem without focus trap:**

User opens modal. Presses Tab. Focus moves to background content (not visible).

Confusing for keyboard users.

**Solution — Focus trap:**

Intercept Tab/Shift+Tab, cycle focus only within modal:

\`\`\`jsx
useEffect(() => {
  if (!open) return;

  const handleTab = (e) => {
    if (e.key !== 'Tab') return;

    const focusables = dialogRef.current.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    const first = focusables[0];
    const last = focusables[focusables.length - 1];

    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  };

  document.addEventListener('keydown', handleTab);
  return () => document.removeEventListener('keydown', handleTab);
}, [open]);
\`\`\`

Logic:
- Find all focusable elements in modal.
- Tab on last → move to first.
- Shift+Tab on first → move to last.
- Focus never leaves modal.

**Responsibility 3 — Restore focus on close:**

**Problem without restoration:**

User clicks "Open modal" button.
Opens modal, closes it.
Focus goes to body (nowhere specific).

User has to Tab again to find position.

**Solution — Save + restore:**

\`\`\`jsx
const lastFocusedRef = useRef(null);

useEffect(() => {
  if (open) {
    lastFocusedRef.current = document.activeElement;
    dialogRef.current?.focus();
  } else {
    lastFocusedRef.current?.focus();
  }
}, [open]);
\`\`\`

Logic:
- Save element that had focus before opening.
- Focus the modal when it opens.
- On close, restore focus to saved element.

**Responsibility 4 — Close methods:**

**ESC key:**
\`\`\`jsx
useEffect(() => {
  if (!open) return;
  const onKey = (e) => {
    if (e.key === 'Escape') onClose();
  };
  window.addEventListener('keydown', onKey);
  return () => window.removeEventListener('keydown', onKey);
}, [open, onClose]);
\`\`\`

**Overlay click:**
\`\`\`jsx
<div className="overlay" onClick={onClose}>
  <div
    className="dialog"
    onClick={(e) => e.stopPropagation()} // Prevent close on dialog click
  >
    {children}
  </div>
</div>
\`\`\`

**Explicit close button:**
\`\`\`jsx
<button onClick={onClose} aria-label="Close dialog">✕</button>
\`\`\`

**Accessibility (ARIA):**

\`\`\`jsx
<div
  role="dialog"
  aria-modal="true"
  aria-labelledby="dialog-title"
  aria-describedby="dialog-description"
>
  <h2 id="dialog-title">Confirm action</h2>
  <p id="dialog-description">Are you sure you want to delete?</p>
  <button>Cancel</button>
  <button>Delete</button>
</div>
\`\`\`

ARIA attributes:
- **role="dialog"**: Tells screen reader "this is a dialog".
- **aria-modal="true"**: Blocks screen reader from reading content behind modal.
- **aria-labelledby**: Points to title id.
- **aria-describedby**: Points to description.

**Body scroll lock:**

When modal open, prevent background scroll:

\`\`\`jsx
useEffect(() => {
  if (open) {
    document.documentElement.style.overflow = 'hidden';
    return () => {
      document.documentElement.style.overflow = '';
    };
  }
}, [open]);
\`\`\`

Mobile users don't accidentally scroll background.

**Full implementation:**

\`\`\`jsx
function Modal({ open, onClose, title, children }) {
  const lastFocused = useRef(null);
  const dialogRef = useRef(null);

  // Focus management + scroll lock
  useEffect(() => {
    if (!open) return;

    lastFocused.current = document.activeElement;
    dialogRef.current?.focus();
    document.documentElement.style.overflow = 'hidden';

    return () => {
      document.documentElement.style.overflow = '';
      lastFocused.current?.focus?.();
    };
  }, [open]);

  // ESC to close
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return createPortal(
    <div className="overlay" onClick={onClose}>
      <div
        className="dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="dlg-title"
        tabIndex={-1}
        ref={dialogRef}
        onClick={(e) => e.stopPropagation()}
      >
        <h2 id="dlg-title">{title}</h2>
        {children}
        <button onClick={onClose} aria-label="Close dialog">✕</button>
      </div>
    </div>,
    document.getElementById('portal')
  );
}
\`\`\`

**Usage:**

\`\`\`jsx
function App() {
  const [showModal, setShowModal] = useState(false);

  return (
    <>
      <button onClick={() => setShowModal(true)}>Open Modal</button>

      <Modal
        open={showModal}
        onClose={() => setShowModal(false)}
        title="Confirm"
      >
        <p>Are you sure?</p>
        <button onClick={() => setShowModal(false)}>Cancel</button>
        <button>Confirm</button>
      </Modal>
    </>
  );
}
\`\`\`

**Edge cases:**

**1. Nested modals:**

Confirm dialog inside modal:
- Latest modal gets focus.
- Previous modal still open.
- Focus trap applies to top.

**2. Scrollable content:**

If modal content long:
- Modal itself scrolls.
- Background stays locked.

\`\`\`css
.dialog {
  max-height: 90vh;
  overflow-y: auto;
}
\`\`\`

**3. Mobile considerations:**

- Larger tap targets for close.
- Prevent zoom with viewport meta.
- Handle virtual keyboard.

**4. Animations:**

Enter/exit animations:
\`\`\`jsx
import { AnimatePresence, motion } from 'framer-motion';

<AnimatePresence>
  {open && (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      {/* Modal content */}
    </motion.div>
  )}
</AnimatePresence>
\`\`\`

**5. iframe content focus:**

Focus trap can't handle iframes without additional work.

**6. Screen reader announcements:**

aria-modal supported in most screen readers. Some older ones need aria-hidden on background:

\`\`\`jsx
useEffect(() => {
  const root = document.getElementById('root');
  if (open) {
    root.setAttribute('aria-hidden', 'true');
  } else {
    root.removeAttribute('aria-hidden');
  }
}, [open]);
\`\`\`

**Production — use libraries:**

Writing accessible modal is hard. Use:

**Radix UI:**
\`\`\`jsx
import * as Dialog from '@radix-ui/react-dialog';

<Dialog.Root>
  <Dialog.Trigger>Open</Dialog.Trigger>
  <Dialog.Portal>
    <Dialog.Overlay />
    <Dialog.Content>
      <Dialog.Title>Title</Dialog.Title>
      <Dialog.Description>Description</Dialog.Description>
      <Dialog.Close>Close</Dialog.Close>
    </Dialog.Content>
  </Dialog.Portal>
</Dialog.Root>
\`\`\`

**Headless UI:**
Similar unstyled accessible components.

**react-aria:**
Adobe's accessibility-first primitives.

**Benefits of libraries:**
- Battle-tested accessibility.
- Keyboard interactions comprehensive.
- Screen reader tested.
- Edge cases (iframes, multiple modals).
- Browser bug workarounds.

**Common follow-up questions:**

**"Why Portal and not just absolute positioning?"**

"Portal escapes:
- Parent overflow: hidden.
- z-index stacking contexts.
- CSS inheritance from unrelated parents.

Absolute positioning still subject to these."

**"Keyboard shortcuts?"**

"ESC to close (standard). Enter on primary button. Could add custom shortcuts via useHotkeys."

**"Screen reader testing?"**

"Test with:
- NVDA (Windows).
- VoiceOver (Mac).
- JAWS (Windows).
- TalkBack (Android).

Each has quirks."

**"Animations with portal?"**

"Framer Motion AnimatePresence works great. Keep enter/exit animations simple (opacity + slight scale)."

**"How to test?"**

"RTL + userEvent:
\`\`\`jsx
test('closes on ESC', async () => {
  const onClose = jest.fn();
  render(<Modal open onClose={onClose}>Content</Modal>);
  await userEvent.keyboard('{Escape}');
  expect(onClose).toHaveBeenCalled();
});
\`\`\`"

**"Why not just use native dialog?"**

"<dialog> element exists but:
- Browser support still inconsistent.
- Limited styling.
- Not all a11y features reliable.

For now, custom + Radix/Headless UI better."

**Hindi/Hinglish sample:**

"Good modal ki 4 responsibilities hain:

Pehla, render above normal tree — React Portal se dedicated DOM node me render. Escape karta hai parent ki overflow:hidden aur z-index stacking contexts.

Dusra, focus trap — Tab/Shift+Tab intercept karke focus sirf dialog ke andar cycle karo. Keyboard users ko confuse nahi karna chahiye.

Tisra, restore focus on close — modal open hote hi document.activeElement save karo, close pe wapas focus kar do. Trigger button pe focus return hona chahiye.

Chautha, multiple close methods — ESC key, overlay click, explicit close button sab work karne chahiye.

Accessibility must-haves:
- role='dialog'
- aria-modal='true' (background se screen reader rok leta hai)
- aria-labelledby pointing to title id
- aria-describedby for description

Plus body scroll lock jab modal open ho (html.overflow = hidden).

Production me manually likhne ki jagah Radix UI, Headless UI, ya react-aria use karo — a11y edge cases (nested modals, screen readers, keyboard interactions) they handle correctly including mobile. Writing accessible modal is actually hard."

**Interview tip summary:**
Modal checklist 4 responsibilities + accessibility: (1) Portal se rendering — createPortal to dedicated DOM node (<div id='portal'/>), escapes parent overflow:hidden + z-index contexts + CSS inheritance; (2) Focus trap — Tab/Shift+Tab intercept, cycle focus sirf dialog ke andar, keyboard users don't lose context (find all focusables, first/last check, preventDefault + focus boundary); (3) Previous focus save karo modal open pe document.activeElement, close pe wapas set — trigger button pe focus return; (4) Multiple close methods — ESC key listener, overlay click (dialog click stopPropagation to not close), explicit close button with aria-label. Accessibility ARIA attributes essential: role="dialog" + aria-modal="true" (blocks screen reader from background) + aria-labelledby pointing to title id + aria-describedby to description. Body scroll lock when open (html.overflow = hidden) prevents mobile accidental scroll. Edge cases: nested modals (top gets focus), scrollable content (max-height 90vh + overflow-y auto), mobile (larger tap targets + viewport meta + virtual keyboard), animations (Framer Motion AnimatePresence with simple opacity + scale), screen reader announcements (aria-hidden on background root for older readers). Production me manually likhne ki jagah Radix UI / Headless UI / react-aria best — a11y edge cases they handle (nested modals, iframes, screen readers, keyboard interactions, browser quirks). Follow-ups ready: why Portal vs absolute (escapes overflow + stacking + CSS inheritance), keyboard shortcuts (ESC standard + Enter primary button), screen reader testing (NVDA/VoiceOver/JAWS/TalkBack each have quirks), animations with portal (AnimatePresence works), testing (RTL + userEvent.keyboard '{Escape}'), native <dialog> element (exists but browser support inconsistent + limited styling + a11y features unreliable — custom + Radix better for now).`,
    example: `function Modal({ open, onClose, title, children }) {
  const lastFocused = React.useRef(null);
  const dialogRef = React.useRef(null);

  React.useEffect(() => {
    if (!open) return;
    lastFocused.current = document.activeElement;
    dialogRef.current?.focus();
    document.documentElement.style.overflow = 'hidden';
    return () => {
      document.documentElement.style.overflow = '';
      lastFocused.current?.focus?.();
    };
  }, [open]);

  React.useEffect(() => {
    if (!open) return;
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;
  return ReactDOM.createPortal(
    <div className="overlay" onClick={onClose}>
      <div
        className="dialog"
        role="dialog" aria-modal="true" aria-labelledby="dlg-title"
        tabIndex={-1} ref={dialogRef}
        onClick={(e) => e.stopPropagation()}
      >
        <h2 id="dlg-title">{title}</h2>
        {children}
      </div>
    </div>,
    document.getElementById('portal')
  );
}`,
  },
];
