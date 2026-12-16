export const practical = [
  {
    question: "How would you build a To-Do app in React? (design, components, state)",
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
    hinglish: `Pehle requirement list karo: add, toggle, edit, delete, filter (All/Active/Done), persist.

Components:
- App → state (list, filter), children compose kare.
- TodoInput → controlled input + Add.
- TodoFilters → 3 buttons.
- TodoList → filtered list.
- TodoItem → ek row (checkbox, title, edit, delete).

State shape: todos = [{id, title, done}], filter = 'all'|'active'|'done'.

Add → append, uuid id. Toggle → map + flip. Edit → inline input, Enter save, Esc cancel. Delete → filter.
Persistence → useEffect me localStorage read/write.

Performance: stable id keys, React.memo TodoItem. Bade list ke liye react-window.
Accessibility: form submit, labels, aria-pressed on filter.`,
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
    answer: `A real weather app has four interesting parts beyond just rendering the data: searching for a city, calling a weather API, handling loading/error states, and caching.

Design:

Step 1 — a search input that updates a query state. Debounce input by 400 ms so we don't call the API on every keystroke.

Step 2 — a useEffect (or a custom useFetch hook) that runs when debounced query changes, calls the weather API (OpenWeatherMap / Open-Meteo), and stores { status: 'loading' | 'success' | 'error', data, error } in state. Model the state as a discriminated union — it eliminates "showing stale data with a spinner" bugs.

Step 3 — AbortController to cancel the previous request when a new one fires, preventing stale data.

Step 4 — render loading / error / success UI with clear boundaries.

Step 5 — add basic caching: either react-query for proper caching + revalidation, or a simple in-memory Map keyed by city name with a TTL.

Nice-to-haves: unit toggle (C/F), recent searches in localStorage, geolocation to show "my location" on first load, images or icons based on condition code.

For production I would use React Query because it handles caching, retries, background refetch and dedup without any extra code.`,
    hinglish: `4 interesting parts:
1. Search input — debounce 400 ms so API har keystroke pe nahi call ho.
2. API call (OpenWeatherMap / Open-Meteo) via useEffect ya custom useFetch hook.
3. AbortController — purana request cancel karo jab naya query aaye.
4. Loading / error / success UI — discriminated state use karo ({ status, data, error }).

Caching: production me React Query — caching, dedup, retries free.

Extras: C/F toggle, recent searches (localStorage), geolocation on first load, weather icons based on code.`,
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
    hinglish: `2 features alag design:

Live clock:
- useState me current Date, setInterval(1000ms) se update, cleanup me clearInterval.
- Format Intl.DateTimeFormat se locale-aware.
- Tab hidden hone pe pause (optional, document.visibilitychange).

Countdown / stopwatch:
- setInterval drift karta hai → target timestamp store karo, har tick pe Date.now() se diff calculate karo.
- Stopwatch: startedAt + pausedOffset.
- Sub-second animation ke liye requestAnimationFrame.

Edge cases:
- Timezones → Intl API.
- Precise timing → performance.now().
- Background tab throttle → visibility change pe recompute.`,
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
    answer: `A good useFetch hook captures a pattern that appears everywhere: start a request, track its lifecycle, cancel the previous one, and expose typed state.

Design:
- Signature: useFetch(url, options) returns { data, error, loading, refetch }.
- Keep state as a discriminated union so components can't render "loading while showing stale success".
- Use AbortController to cancel in-flight requests when deps change or when the component unmounts — prevents stale data and setState-on-unmounted warnings.
- Expose a refetch function that re-runs the effect without changing deps.
- Keep the hook minimal; for production use React Query or SWR — they add caching, retries and dedup for free.

This is the kind of helper you ship in a utilities file and use everywhere in a small app.`,
    hinglish: `Reusable useFetch(url, options) → { data, error, loading, refetch }.

Core ideas:
- Discriminated state (idle / loading / success / error) so stale data ka confusion na ho.
- AbortController se purana request cancel.
- refetch function expose karo.
- Prod me React Query / SWR use karo — caching, retry, dedup free.`,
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
    hinglish: `useLocalStorage(key, initial) → [value, setValue], exactly useState jaise.

Features:
- Lazy init localStorage se.
- Value change pe useEffect me write.
- storage event listen → doosre tab me changes sync.

Caveats:
- JSON.parse ke around try/catch rakhna.
- Functions, Dates safely serialise nahi hoti — JSON ki limit.
- SSR me window check (guard).`,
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
    hinglish: `IntersectionObserver + sentinel element = clean infinite scroll.

Design:
- List ke neeche ek <div ref={sentinelRef} /> rakho.
- Observer sentinel ko watch kare; viewport intersect karte hi next page fetch call.
- hasMore false hone pe observer disconnect.

Alternatives: scroll listener throttle, ya react-infinite-scroll-component.

Performance: react-window se virtualise + infinite scroll combination standard hai.`,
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
    hinglish: `Chhota form (3-5 fields) → useState + manual validation kaafi.
Bada ya multi-step form → react-hook-form:
- Uncontrolled (ref based) under the hood → performance better.
- zod/yup resolver se schema validation.
- Field arrays, async validation, cross-field rules, isDirty / isSubmitting easy.
- TS ke saath strong integration.

Real project tip: booking / payment forms me RHF + zod combo use karta hoon.`,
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
    hinglish: `Modal checklist:
- Portal se rendering (overflow / z-index escape).
- Focus trap (Tab cycle sirf dialog ke andar).
- Previous focus save, close pe wapas set.
- role="dialog", aria-modal="true", aria-labelledby.
- ESC + overlay click + close button se close.
- Body scroll lock (html.overflow = hidden).

Prod me manually likhne ki jagah Radix UI / Headless UI / react-aria best — a11y edge cases they handle.`,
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
