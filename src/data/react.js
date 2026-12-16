export const reactQA = [
  {
    question: "What is React",
    answer: `React is a free, open-source JavaScript library created by Meta for building user interfaces, primarily for single-page applications. It isn't a full framework — it is specifically focused on the view layer, which means you combine React with your own choices for routing, state management, forms and so on.

The three core ideas that make React powerful are:

A component-based model, where UI is broken into small, reusable, self-contained pieces.

JSX, a syntax that lets you write HTML-like structures inside JavaScript, making UI and logic co-located.

A declarative model with a Virtual DOM — you describe what the UI should look like at any given state, and React figures out the minimum set of DOM operations needed.

React also runs beyond the web — React Native for mobile and other renderers like Ink for CLIs — so the mental model transfers across platforms.`,
    hinglish: `React ko samajhne ke liye pehle context chahiye. 2013 me jab React aaya, web apps complex ho rahe the. Facebook ke pass millions users the aur UI bugs ka pahaad. Unhone socha — "UI ko chhote predictable pieces me todte hain, state badalne par automatically update ho jaye."

**React kya hai actually:**
React ek JavaScript LIBRARY hai, framework nahi. Difference important hai:
- Framework (jaise Angular) aapko pura setup deta hai — routing, HTTP, forms, sab inbuilt.
- Library (React) sirf ek specific kaam karti hai — UI render karna. Baaki cheezein aap apni marzi se choose karo — React Router (routing), Axios/Fetch (HTTP), react-hook-form (forms), Redux/Zustand (state).

**3 core ideas jo React ko special banati hain:**

1. **Component-based architecture:**
UI ko chhote reusable pieces me todte hain. Button, Card, Header — har ek apna component. Har component ka apna HTML, apna CSS (ya styled), apna JavaScript — sab ek jagah. Ismein big advantage: reuse, isolation, testing.

2. **JSX syntax:**
Normally JavaScript me HTML likhna nightmare hota hai (string templates, document.createElement). JSX allows aapko HTML-jaisa code JavaScript ke andar likhne ki — behind the scenes yeh JavaScript function calls me compile hota hai. Markup aur logic ek file me — "co-location".

3. **Declarative + Virtual DOM:**
Imperative (jQuery): "Pehle ye element pakdo, uski text badlo, uska color red karo." — step by step DOM manipulation.
Declarative (React): "State ke hisaab se UI aisa dikhega." — aap bas describe karte ho, React figure out karta hai kaise update kare.

Virtual DOM = ek JavaScript object jo actual DOM ka mirror hai. State change hone par React naya Virtual DOM banata hai, purane se compare karta hai, aur sirf jo change hua woh real DOM me apply karta hai. Fast + efficient.

**React kahan use hota hai:**
- Web apps (default use case).
- React Native — same concepts se mobile apps (iOS/Android).
- Next.js — server-side rendering + routing.
- Gatsby — static sites.
- React 3 Fiber — 3D graphics.
- Ink — CLI tools me UI.

Mental model same rehta hai — components, props, state, hooks — platform badal jaata hai.

**Interview me kyun pucha jata hai:**
Candidate ka basic React understanding check karna. "Framework vs library" samjhte ho? Virtual DOM ka concept clear hai? Component thinking me transition hua hai jQuery/vanilla JS se?

**Interview answer:**
"React ek JavaScript library hai jo Meta ne banayi hai — specifically UI layer ke liye. Framework nahi hai — routing, forms, state management jaise decisions aapke haathon me. 3 core ideas: component-based (reusable pieces me UI todna), JSX (HTML-jaisa syntax JavaScript me), aur declarative Virtual DOM (aap describe karte ho ki UI kaisa dikhega, React figure out karta hai kaise update kare). Same mental model React Native, Next.js, aur bahut saari libraries me transfer hota hai."`,
  },

  {
    question: "Virtual DOM and reconciliation",
    answer: `React maintains an in-memory tree called the Virtual DOM — a lightweight JavaScript representation of the actual browser DOM.

When state or props change, React re-renders a new Virtual DOM tree for the affected components. It then diffs the new tree against the previous one and calculates the minimum set of changes. Finally, it applies those changes to the real DOM. This process is called reconciliation.

Two reasons this is faster than touching the DOM directly:

Real DOM operations are expensive (layout, paint, style recalculation). Batching changes and applying them together is cheaper.

The diffing algorithm uses heuristics — same type → recursive diff, different type → replace, and keys to match children in lists. This makes it near O(n) instead of O(n^3) for a general tree diff.

Understanding this helps explain why keys matter in lists, why pure reads from state are important, and why mutating state in place breaks React.`,
    hinglish: `Virtual DOM React ki sabse famous innovation hai. Isse samjhe bina React fully samjh me nahi aata.

**Problem pehle samjho:**
Browser ka Real DOM (Document Object Model) HTML page ka tree hai. JavaScript se DOM manipulate karna slow hai kyunki:
- Har change pe browser layout recalculate karta hai (kahan kahan positions badle).
- Phir paint karta hai (pixels redraw).
- Har operation CPU-intensive.

jQuery wale era me developers manually DOM touch karte the. 1000 items update karne the? Loop me 1000 operations — ultra slow.

**React ka solution — Virtual DOM:**
React apne pass ek JavaScript object rakhta hai jo actual DOM ka mirror hai. Yeh "Virtual DOM" (VDOM) hai — ek plain object tree, memory me halka.

Jab state ya props change hoti hain:
1. React naya Virtual DOM banata hai (Component ka naya render).
2. Purane VDOM se compare karta hai — "diffing" process.
3. Minimum changes calculate karta hai.
4. Phir ek hi baar me real DOM me apply karta hai (batched updates).

Yeh pura process "Reconciliation" kehlata hai.

**Diffing algorithm — React ka smart move:**
General tree diff problem O(n^3) hai — bahut slow. React ne 2 heuristics use kiye to O(n) banane ke liye:

1. **Element type comparison:**
Agar 2 elements different types ke hain (div vs span), React pura subtree destroy karta hai, naya banata hai. Recursive diff nahi karta.

2. **Keys for lists:**
List children me each item ko unique "key" chahiye. Keys se React match karta hai kaunsa item kaunse position pe hai — chahe reorder ho jaaye. Index-based matching ka fallback tab aata hai jab key nahi di jaati, lekin usse reorder me state galat jati hai (classic bug).

3. **Same type → attributes diff:**
Agar types same hain (div vs div), React DOM node reuse karta hai aur sirf attributes update karta hai jo badle hain.

**React 16 me Fiber architecture:**
Originally reconciliation synchronous tha — pura tree ek shot me process hota tha. Fiber ne isse interruptible banaya — React ab complex renders ko multiple frames me split kar sakta hai, user input ko priority de sakta hai. Yeh concurrent rendering ka foundation hai.

**Practical implications:**
Yeh samjhne se aap better code likhoge:
- **Keys zaroori hain:** Bina keys ke reorder bugs aate hain.
- **Element type mat flip karo:** <div> ko <span> me switch karne se saara child state lose hoga.
- **State mutate mat karo:** React references se change detect karta hai; mutation se "same object" lagta hai aur re-render skip ho sakta hai.
- **Component tree depth sensible rakho:** Bahut nested tree slow diffing dega.

**Myths — Virtual DOM "hamesha fast" hai?**
Nahi. VDOM operations bhi free nahi — object create + diff compute dono CPU use karte hain. Agar aapka component bahut simple hai aur aap optimal vanilla JS likh sakte ho, direct DOM manipulation faster ho sakta hai. VDOM ka fayda hai consistency aur developer experience, pure speed nahi.

Modern alternatives: Svelte compile time pe VDOM eliminate karta hai — direct DOM updates generate karta hai. SolidJS fine-grained reactivity use karta hai bina VDOM ke.

**Interview answer:**
"React ek in-memory Virtual DOM maintain karta hai — JavaScript ka halka object tree jo real DOM ko mirror karta hai. State change pe React naya VDOM banata hai, purane se diff karta hai (reconciliation), aur minimum changes real DOM pe apply karta hai. Diffing O(n) hai 2 heuristics ki wajah se — alag types par subtree replace, aur children me keys se matching. Isi wajah se lists me stable keys zaroori hain aur state ko immutable rakhna hota hai, warna change detection fail ho jati hai."`,
    example: `// React replaces only the number node, not the whole <div>
function Counter() {
  const [n, setN] = useState(0);
  return (
    <div>
      <button onClick={() => setN(n + 1)}>+</button>
      <span>{n}</span>
    </div>
  );
}`,
  },

  {
    question: "JSX",
    answer: `JSX is a syntax extension to JavaScript that lets you write HTML-like markup inside JS. It is not understood by browsers directly — Babel (or SWC in modern tooling) compiles each JSX tag to a React.createElement call, which returns a plain JavaScript object describing the UI.

A few rules:
- A component must return a single parent element (or a Fragment).
- Attributes use camelCase — className instead of class, htmlFor instead of for.
- Dynamic values are wrapped in curly braces { expression }.
- Component names start with a capital letter; lowercase names are treated as native elements.

Since JSX is just JavaScript, you can conditionally render with ternaries or &&, loop with .map(), compose variables, and all the normal JS rules apply.`,
    hinglish: `JSX React ki signature feature hai. Pehle dekhne me weird lagta hai — "HTML JavaScript me?!" — lekin ek baar use karoge, bina JSX ke code likhna mushkil lagega.

**JSX kya hai:**
JSX = JavaScript XML. Yeh JavaScript ka syntax extension hai jo HTML-jaisa markup directly JavaScript me likhne deta hai. Browser isse directly samajh nahi sakta — pehle Babel ya SWC isko plain JavaScript function calls me compile karte hain.

**Example conversion:**
Aap likhte ho:
const el = <h1 className="title">Hello, {name}</h1>;

Compile hone ke baad ban jata hai:
const el = React.createElement('h1', { className: 'title' }, 'Hello, ', name);

Dono same hain — JSX sirf clean syntax hai. Final output ek plain JavaScript object jisme element ka type, props, children hote hain.

**JSX ke basic rules:**

1. **Single parent element:**
Ek component ko ek hi root element return karna hota hai. Multiple adjacent elements? Fragment use karo:
return (<><h1>A</h1><p>B</p></>);
Fragment React.Fragment ka short syntax hai.

2. **camelCase attributes:**
HTML me "class" — JSX me "className" (class JavaScript reserved word hai).
HTML me "for" (label ke liye) — JSX me "htmlFor".
Event handlers: onclick → onClick, onchange → onChange.

3. **Expressions curly braces me:**
Dynamic values ke liye { ... }:
<h1>{user.name}</h1>
<p>Total: {count * price}</p>
<img src={profile.avatar} />
{isLoggedIn ? <Dashboard /> : <Login />}

4. **Component naming:**
Capital letter se start = custom component.
Small letter = native HTML tag.
<Header /> → component "Header".
<header /> → HTML <header> tag.

**Conditional rendering:**
JSX me if/else statement directly nahi likh sakte expressions ki jagah. Teen common tareeke:

a) Ternary (both sides needed):
{loading ? <Spinner /> : <Content />}

b) && (sirf true case):
{error && <ErrorMessage />}

c) Variable store karke:
let content;
if (loading) content = <Spinner />;
else content = <Content />;
return <div>{content}</div>;

**List rendering:**
Arrays me map use karo, har child pe unique key do:
{items.map(it => <ItemCard key={it.id} item={it} />)}

**JSX ke advantages:**
- **Co-location:** UI aur logic ek jagah — padhna, samajhna aasan.
- **Full JavaScript power:** map, filter, ternary, variables — sab same file me use kar sakte ho.
- **Type safety:** TypeScript JSX ke saath components ke props type-check kar sakta hai.
- **IDE support:** autocomplete, syntax highlighting, error checking.

**Common beginner mistakes:**
1. return me parentheses bhoolna — new line pe return value chahiye.
2. style string nahi, object: style={{ color: 'red' }} (double braces — outer JSX, inner object).
3. undefined/null render karna — false show nahi hota, but 0 show hota hai.
   Trap: {items.length && <List />} — agar length 0, to 0 render ho jaata hai!
   Fix: {items.length > 0 && <List />}.
4. Keys me index use karna reordering lists me — state bugs.

**JSX vs template languages (Vue, Angular):**
Vue/Angular templates HTML-focused hain — special directives (v-if, *ngFor) use karte hain. JSX JavaScript-focused hai — regular JS control flow (if, map, &&) chalti hai. React team believes "JavaScript hi template language hoga". Dono approaches valid hain.

**Interview answer:**
"JSX ek syntax extension hai JavaScript ka — HTML-jaisa markup directly JS me likhne deta hai, aur compile time pe Babel/SWC ise React.createElement calls me convert karta hai. Rules: single root element (ya Fragment), camelCase attributes jaise className aur onClick, expressions curly braces me, aur capital letter se custom components. JSX pure JavaScript hai — map, conditional rendering, ternary sab chalegi. Template language use karne ki jagah React ne JS ko hi powerful rakha hai."`,
    example: `function Greeting({ name, items }) {
  return (
    <>
      <h1>Hello {name}</h1>
      <ul>
        {items.map((it) => <li key={it.id}>{it.text}</li>)}
      </ul>
    </>
  );
}`,
  },

  {
    question: "Components (functional vs class)",
    answer: `A React component is a reusable piece of UI. React supports two syntactic styles.

Functional components are plain JavaScript functions that receive props as an argument and return JSX. Since React 16.8, they can hold state, perform side effects and use context via Hooks. This is the default style today — cleaner, less verbose, better TypeScript inference, and easier to reason about.

Class components extend React.Component and define state in constructor and lifecycle via methods like componentDidMount, componentDidUpdate and componentWillUnmount. They are still fully supported for legacy codebases.

For any new project, use functional components. Hooks replace lifecycle methods and let you share logic between components (via custom hooks) without higher-order components or render props.`,
    hinglish: `React me components banane ke 2 tareeke hain — functional aur class. 2019 (Hooks aane) ke baad functional default ban gaye hain, lekin interview me dono ka knowledge expected hai.

**Functional Components — modern default:**
Simple JavaScript function jo props leti hai aur JSX return karti hai.

function Hello({ name }) {
  return <h1>Hi, {name}</h1>;
}

Pehle (React 16.8 se pehle) functional components sirf "dumb/presentational" components ban sakte the — state nahi hoti thi. Phir Hooks aaye — ab functional components me bhi state, lifecycle, context, sab kuch milta hai.

**Functional + Hooks ke fayde:**
1. **Less boilerplate:** this.state nahi, constructor nahi, bind nahi. Clean code.
2. **Easier testing:** pure functions testing simple hai.
3. **Better TypeScript:** inference automatic hai.
4. **Logic reuse via custom hooks:** HOC aur render props ke bina.
5. **Smaller bundle:** classes prototype chain overhead.
6. **No 'this' confusion:** wo JavaScript trap hi khatam.
7. **Better performance in future:** React team optimizations functional pe focus kar rahi hai.

**Class Components — legacy support:**
ES6 class syntax, React.Component extend.

class Hello extends React.Component {
  constructor(props) {
    super(props);
    this.state = { count: 0 };
  }
  increment = () => this.setState({ count: this.state.count + 1 });
  componentDidMount() { /* side effect */ }
  componentWillUnmount() { /* cleanup */ }
  render() {
    return <button onClick={this.increment}>{this.state.count}</button>;
  }
}

**Class components me pain points:**
1. **'this' bind karna padta hai** method ke liye. Isliye arrow functions as class properties use karte the.
2. **Lifecycle methods bikhre hue** — componentDidMount, componentDidUpdate, componentWillUnmount — related logic alag jagah.
3. **Logic reuse mushkil** — HOC ya render props patterns.
4. **Code lamba** — same functionality double.

**Lifecycle mapping (class → hooks):**
componentDidMount → useEffect(fn, [])
componentDidUpdate → useEffect(fn, [deps])
componentWillUnmount → useEffect ka return cleanup
shouldComponentUpdate → React.memo ya custom comparison
getDerivedStateFromProps → direct state derive during render

**Kab class use karne padte hain:**
1. **Error Boundaries** — aaj tak sirf class components me possible (React team hooks version pe kaam kar rahi hai but still not out).
2. **Legacy codebases** — purane code maintain karne me.
3. **Specific third-party libraries** jo class expect karti hain.

Baaki sab functional + hooks.

**Migration tip:**
Purane class components ko hooks me convert karne me ghabrao mat. Common pattern:
- state → useState
- componentDidMount → useEffect(fn, [])
- method → regular function inside component
- lifecycle code → appropriate hook

**Interview answer:**
"Functional components modern default hain — plain function jo props leti hai aur JSX return karti hai. React 16.8 me Hooks aane ke baad functional components bhi state, lifecycle, context — sab handle kar sakte hain. Class components React.Component extend karte hain, lifecycle methods (componentDidMount etc.) define karte hain. Functional me 'this' ka pain nahi, custom hooks se logic reuse easy hai, aur code shorter rehta hai. Naye code me functional + hooks hi preference hai. Class components legacy aur Error Boundaries ke liye abhi bhi zaroori hain."`,
    example: `// Functional
function Counter() {
  const [n, setN] = React.useState(0);
  return <button onClick={() => setN(n + 1)}>{n}</button>;
}

// Class (legacy)
class CounterCls extends React.Component {
  state = { n: 0 };
  render() { return <button onClick={() => this.setState({ n: this.state.n + 1 })}>{this.state.n}</button>; }
}`,
  },

  {
    question: "Props vs State",
    answer: `Props and state are both plain JavaScript objects that hold data driving the UI, but they differ in ownership and mutability.

Props are passed from a parent to a child. They are read-only inside the child — a child should never mutate its own props. Think of them as function arguments.

State is owned by the component itself. It is mutable through the setter function (useState in functional components). When state changes, React schedules a re-render of that component.

Design rule: if a value is derived or configurable from above, it is a prop. If it is private, interactive data that changes over time (input values, open/closed, loading), it is state. If two sibling components need to share state, lift it up to their nearest common parent.`,
    hinglish: `Props aur State React ke data flow ke 2 pillars hain. Confusion yeh hai dono "data hold karte hain" — difference ownership aur mutability ka hai.

**Props — parent se child ko diye jaane wale arguments:**
Props "properties" ka short form hai. Yeh component ke input hain — parent component child ko data pass karta hai.

function Welcome(props) {
  return <h1>Hello, {props.name}</h1>;
}
<Welcome name="Anuruddh" />

Props me kuch bhi pass kar sakte ho:
- Primitives: strings, numbers, booleans.
- Objects, arrays.
- Functions (callbacks).
- Other components (as children).
- Even other JSX.

**Props ke rules:**
1. **Read-only:** Child props ko mutate nahi kar sakta. Think of it as function arguments — aap argument modify nahi karte.
2. **Parent-controlled:** Props value parent decide karta hai. Child update karna chahe to parent se callback mangna padta hai.
3. **Shallow pass:** Reference type hone par (object, array), child ke paas same reference aata hai parent ka.

**One-way data flow:**
React me data hamesha parent se child ki taraf flow karta hai — "unidirectional data flow". Yeh deliberately design kiya gaya hai — predictability ke liye. Child agar parent ka data badalna chahta hai, to parent me ek callback function hona chahiye jo child call kare.

**State — component ka apna private data:**
State component ke andar ki memory hai. Yeh component ke khud ke saath manage hoti hai, baahar koi touch nahi kar sakta.

function Counter() {
  const [count, setCount] = useState(0);
  return <button onClick={() => setCount(count + 1)}>{count}</button>;
}

**State ke properties:**
1. **Component-owned:** State uska khud ka hai.
2. **Mutable via setter:** setCount se update, direct assignment nahi.
3. **Triggers re-render:** Jab state change hoti hai, React automatically component re-render karta hai.
4. **Persistent across renders:** Agle render me state apni value yaad rakhegi.
5. **Private:** Doosre components direct access nahi kar sakte.

**Props vs State — key differences:**

| Aspect | Props | State |
|--------|-------|-------|
| Owner | Parent | Component itself |
| Mutable? | No (read-only) | Yes (via setter) |
| Changes trigger re-render? | Yes (when parent sends new) | Yes (when setter called) |
| Pass to children? | Yes | No (unless passed as prop) |
| Purpose | Configuration | Interactive, time-varying data |

**Decide karne ka framework:**
Kisi value ke liye poocho:
1. "Kya yeh parent se aa rahi hai?" → Prop.
2. "Kya yeh time ke saath badalti hai?" → If no, prop. If yes, continue.
3. "Kya yeh user interaction se change hoti hai?" → Likely state.
4. "Kya yeh calculate ki ja sakti hai props/state se?" → Derived value, state me mat rakho.
5. "Kya 2 components ko same value chahiye?" → Parent me lift karo.

**Lifting state up — classic pattern:**
2 sibling components ko shared state chahiye?
Problem: Siblings direct communicate nahi kar sakte.
Solution: Common parent me state rakho, dono ko props ke roop me pass karo. Agar child update karna chahe, parent ka callback call kare.

function Parent() {
  const [query, setQuery] = useState('');
  return (
    <>
      <SearchBox value={query} onChange={setQuery} />
      <Results query={query} />
    </>
  );
}

**Common mistakes:**
1. **State me derived values rakhna:**
Galat: const [fullName, setFullName] = useState(firstName + ' ' + lastName);
Sahi: const fullName = firstName + ' ' + lastName;

2. **Props mutate karna:**
Galat: props.user.name = 'New'; // never
Sahi: parent ko callback do, parent state update kare.

3. **State update ke turant baad usse read karna:**
const [n, setN] = useState(0);
setN(5);
console.log(n); // 0, not 5!
Because setState async feel hota hai — updated value agle render me milegi.

**Interview answer:**
"Props parent se child ko diye jaane wale arguments hain — read-only, immutable in child. State component ka apna private data hai — mutable via setter (useState me), aur change hone par component re-render ho jata hai. Rule: agar value parent se aa rahi hai to prop, agar component ke andar user interactions se badlti hai to state. Agar 2 siblings ko same data chahiye, parent me lift karo — ek source of truth. Agar value props/state se calculate ki ja sakti hai, state me mat rakho — derive karo."`,
    example: `function App() {
  const [query, setQuery] = React.useState('');   // state owned here
  return <Search value={query} onChange={setQuery} />;
}

function Search({ value, onChange }) {
  return <input value={value} onChange={(e) => onChange(e.target.value)} />;
}`,
  },

  {
    question: "useState",
    answer: `useState lets a functional component hold local state across renders. You call it with an initial value and it returns a pair: the current state and a setter.

Calling the setter schedules a re-render with the new value. React batches multiple setter calls inside the same event handler into one render for performance, so updates look synchronous to the user but are asynchronous to your code.

When the new state depends on the previous state, pass a function to the setter — setN(prev => prev + 1). This avoids stale closure bugs where multiple updates in a row see the same old state.

For expensive initial values, pass a function so React only computes it once — useState(() => expensiveInit()).`,
    hinglish: `useState React ka sabse pehla aur sabse important hook hai. Functional component me "memory" dene ka kaam yahi karta hai.

**Problem jo solve karta hai:**
Functional components plain functions hain. Function ek baar chalti hai, khatam — koi memory nahi. Lekin UI components ko state yaad rakhni padti hai — counter ki value, form input, modal open hai ya nahi. Pehle class components me this.state tha, functional me yeh possible nahi tha. 2019 me Hooks aaye, useState usme sabse pehla hook tha.

**useState ka syntax:**
const [state, setState] = useState(initialValue);

Yeh array destructuring hai — useState hamesha ek array return karta hai 2 items ke saath:
1. Current state value.
2. Setter function to update state.

Example:
const [count, setCount] = useState(0);
Yahan count initially 0 hai, setCount function use karke update karte hain.

**useState kaise kaam karta hai internally:**
React internally ek list rakhti hai har component ke hooks ki. useState pehli baar call hone par initial value store hoti hai. Agle renders me same slot se value aati hai. Isliye hooks hamesha SAME ORDER me call hone chahiye — React hook order se slots match karti hai.

**State update karne ke 2 tareeke:**

**1. Direct value:**
setCount(5); // count ko 5 bana do
setCount(count + 1); // current + 1

**2. Functional updater (prev → new):**
setCount(prev => prev + 1); // function receives latest state

**Difference zaroori hai — stale state trap:**
function handleClick() {
  setCount(count + 1); // count = 0, so sets to 1
  setCount(count + 1); // count still 0 (closure), sets to 1 again
  setCount(count + 1); // same, sets to 1
}
// Final count: 1, not 3!

Kyun? count ki value render ke time jo thi, wahi closure me capture ho gayi. Three setCount calls ne same value use kiya.

Fix with functional updater:
function handleClick() {
  setCount(prev => prev + 1); // 0 → 1
  setCount(prev => prev + 1); // 1 → 2
  setCount(prev => prev + 1); // 2 → 3
}
// Final count: 3

Rule: Agar naya state previous state pe depend karta hai, hamesha functional updater use karo.

**State update is asynchronous feel:**
const [n, setN] = useState(0);
setN(5);
console.log(n); // 0, NOT 5!

Reason: setN schedule karta hai update, immediately apply nahi karta. React batching karta hai — same event ke multiple setStates merge karke ek re-render me kar deta hai performance ke liye.
Agle render me n = 5 milega.

**Lazy initialization — performance tip:**
Agar initial value expensive computation chahiye:

// Bad — har render pe compute karega (ignore hoga, but still wasteful)
const [data] = useState(expensiveComputation());

// Good — lazy init, sirf pehli baar run
const [data] = useState(() => expensiveComputation());

Function form React ko bolta hai "yeh function initial time hi call karna".

**Object/array state updates:**
Immutable updates zaroori hain:

Array me item add:
setItems([...items, newItem]);
// NOT: items.push(newItem); setItems(items);

Array me item update:
setItems(items.map(it => it.id === id ? {...it, done: true} : it));

Array me item remove:
setItems(items.filter(it => it.id !== id));

Object update:
setUser({ ...user, age: 26 });

Yeh zaroori hai kyunki React shallow comparison karta hai — mutation = same reference = no re-render.

**Multiple state variables vs one object:**
Related state ek useState me rakho, unrelated alag:

// Separate — unrelated
const [name, setName] = useState('');
const [age, setAge] = useState(0);

// Together — related (form fields)
const [form, setForm] = useState({ name: '', email: '', age: 0 });
const updateField = (field, value) => setForm(p => ({ ...p, [field]: value }));

**Interview answer:**
"useState functional component ko state dene wala hook hai. Call karne pe current value aur setter return karta hai array me. Important rules: (1) state updates asynchronous feel hote hain — same event ke setStates batch hote hain ek re-render me. (2) Jab new state previous pe depend karta hai, functional updater use karo — setN(prev => prev + 1) — warna stale closure bug aa jata hai. (3) Expensive initial value ke liye lazy init — useState(() => compute()). Objects/arrays ko hamesha immutable update karo spread se, warna shallow comparison se change detect nahi hota."`,
    example: `function Counter() {
  const [n, setN] = React.useState(0);
  const [heavy] = React.useState(() => computeOnce());  // lazy init

  // Batched into one re-render
  const addTwo = () => {
    setN((p) => p + 1);
    setN((p) => p + 1);
  };
  return <button onClick={addTwo}>{n}</button>;
}`,
  },

  {
    question: "useEffect",
    answer: `useEffect lets you run side effects — data fetching, subscriptions, DOM updates, timers — after React renders.

The signature is useEffect(callback, deps). It runs after every render where any dependency changed. Common patterns:

- No dependency array → runs after every render. Rare and usually a mistake.
- Empty array [] → runs once after the first render (mount), like componentDidMount.
- With deps [a, b] → runs on mount and whenever a or b changes.
- Return a cleanup function → runs before the next effect and on unmount, like componentWillUnmount.

Three important pitfalls:
Stale closures — the effect captures variables from the render it ran in; forgetting them in deps leads to bugs.
Infinite loops — setting state inside an effect without correct deps causes re-renders → effect reruns → state changes → loop.
Missing cleanup — subscriptions and timers must be cleaned up to prevent memory leaks.`,
    hinglish: `useEffect hook functional components me side effects handle karne ke liye hai — fetch, subscription, timer, DOM manipulation. Class components me yeh kaam componentDidMount, componentDidUpdate, componentWillUnmount — alag alag methods karte the. Hooks ne saari ko ek hi API me daal diya.

**"Side effect" matlab kya:**
Component ki "pure job" hai — props/state se JSX return karna. Jo kaam is pure job se bahar hai, woh "side effect" hai:
- API call karna (fetch).
- Timer set karna.
- Event listener attach karna (window.addEventListener).
- DOM directly manipulate karna (document.title set karna).
- Subscription (WebSocket, event emitter).
- LocalStorage read/write.

Yeh kaam render ke DOORAN NAHI karne chahiye (unpredictable behavior). React render phase ko pure rakhna chahta hai. Side effects useEffect me daalte hain — jo React commit (DOM update) ke BAAD chalta hai.

**useEffect ka syntax:**
useEffect(() => {
  // side effect code
  return () => {
    // cleanup code (optional)
  };
}, [dependencies]);

3 cheezein:
1. **Callback function:** jo code chalana hai.
2. **Return function:** cleanup — effect re-run se pehle ya unmount pe chalega.
3. **Dependency array:** kab chalaye decide karta hai.

**4 common patterns:**

**1. Har render ke baad — deps omit karo:**
useEffect(() => { console.log('rendered'); });
Har re-render pe chalegi. Rare use case. Usually mistake hoti hai.

**2. Sirf mount pe (ek baar) — empty array:**
useEffect(() => { console.log('mounted'); }, []);
Component mount hone pe sirf ek baar. Analytics, initial data fetch, setup code.

**3. Specific deps par — array me values:**
useEffect(() => { fetchUser(id); }, [id]);
id change hone pe chalega. Mount pe bhi.

**4. Cleanup wala — return function:**
useEffect(() => {
  const timer = setInterval(tick, 1000);
  return () => clearInterval(timer); // cleanup
}, []);

Cleanup kab chalta hai?
- Next effect run hone se pehle (agar deps change hue).
- Component unmount hone pe.

**Example — complete fetch pattern:**
useEffect(() => {
  const controller = new AbortController();
  async function load() {
    try {
      const res = await fetch('/api/data', { signal: controller.signal });
      setData(await res.json());
    } catch (err) {
      if (err.name !== 'AbortError') setError(err);
    }
  }
  load();
  return () => controller.abort(); // cleanup: cancel in-flight request
}, [url]);

**3 Common bugs:**

**1. Stale closure:**
useEffect(() => {
  setInterval(() => console.log(count), 1000); // always logs initial count
}, []);

count effect me capture ho gaya pehle render ke time ka. Baad me count badla, par interval abhi bhi purana use karega.
Fix: deps me count add karo — useEffect(..., [count]) — ya functional setState use karo.

**2. Infinite loop:**
useEffect(() => {
  setCount(count + 1);
}); // deps nahi di, har render pe chalega, setCount → re-render → effect → loop

Fix: deps array sahi do.

**3. Missing cleanup:**
useEffect(() => {
  window.addEventListener('resize', handler);
  // forgot cleanup — memory leak!
}, []);

Fix: return () => window.removeEventListener('resize', handler);

**React 18 — Strict Mode dev me effects double-run karta hai:**
Development mode me (Strict Mode on with), useEffect intentionally 2 baar chalta hai mount pe. Yeh bug nahi — React test karta hai ki aapka effect safely re-run ho sake. Agar cleanup proper hai, double run bhi theek hai. Production me ek hi baar chalega.

**useEffect vs useLayoutEffect:**
useEffect — render ke baad, browser paint ke baad async chalta hai. Default use karo.
useLayoutEffect — render ke baad, paint se pehle sync chalta hai. Layout measurements ke liye (getBoundingClientRect) warna flicker ho sakta hai. Rarely needed.

**Dependency array ke tips:**
1. **Exhaustive deps:** har variable jo effect me use hota hai, deps me hona chahiye. ESLint rule react-hooks/exhaustive-deps enforce karta hai.
2. **Objects/functions as deps:** har render pe naya reference hota hai — infinite loop trigger ho sakta hai. useMemo/useCallback se stable karo.
3. **Deps ko bypass mat karo:** "// eslint-disable" comment lagana usually wrong hai — refactor karo instead.

**Interview answer:**
"useEffect side effects (API calls, subscriptions, timers, DOM) handle karta hai — React render + commit ke baad chalta hai. Signature: callback, optional cleanup return, aur dependency array. Patterns: empty deps = mount only (componentDidMount), deps = jab change ho (componentDidUpdate), cleanup return = unmount ya pre-next-run cleanup. Common bugs: stale closures (deps bhoolna), infinite loops (state set karna without proper deps), aur cleanup bhoolna (memory leaks). React 18 Strict Mode dev me effects double-run karta hai — cleanup correctness test karne ke liye."`,
    example: `function Users() {
  const [data, setData] = React.useState(null);
  React.useEffect(() => {
    const ctrl = new AbortController();
    fetch('/api/users', { signal: ctrl.signal })
      .then(r => r.json()).then(setData)
      .catch(() => {});
    return () => ctrl.abort();                 // cleanup on unmount / dep change
  }, []);
  return data ? <List items={data} /> : 'Loading';
}`,
  },

  {
    question: "useMemo, useCallback, React.memo",
    answer: `These three tools exist to avoid unnecessary work during renders.

useMemo caches a computed value between renders as long as its dependencies haven't changed. Use it for expensive computations — filtering a 10k-item list, building a derived map. Don't use it for every value; the bookkeeping itself has a cost.

useCallback caches a function reference between renders as long as its dependencies haven't changed. Its main purpose is to pass stable function props to memoized children so they don't re-render.

React.memo is a higher-order component that memoizes a component — it skips re-render if its props haven't changed by shallow comparison. Pair it with useMemo/useCallback when you have an expensive child that often receives the same data.

Rule of thumb: don't memoize preemptively. Profile first; apply where it actually saves meaningful work.`,
    hinglish: `Yeh 3 memoization tools React me performance optimize karne ke liye hain. Interview me frequently puche jate hain — khaas kar "difference" aur "kab kya use karein".

**Problem — unnecessary work during renders:**
Jab component re-render hota hai:
1. Function body phir se chalti hai.
2. Saare calculations phir hote hain.
3. Saare nested JSX re-create hote hain.
4. Child components bhi re-render hote hain (by default).

Chota component me yeh sab fast hai. Lekin heavy work hai to perf issue — slow UI, dropped frames.

**1. useMemo — value memoize karo:**
Expensive computation ka result cache. Dependencies same hain to cached value return.

const sortedList = useMemo(() => {
  return bigList.slice().sort((a, b) => a.name.localeCompare(b.name));
}, [bigList]);

Agar bigList same hai (reference se), sortedList compute nahi hoga — cached return.

**Kab use karo:**
- Heavy calculations (filter 10k items, sort, transform).
- Derived complex objects jo baad me dependencies me jate hain.
- React.memo-wrapped components ko stable object pass karne ke liye.

**Kab NOT use karo:**
- Simple primitive calculations (useMemo ka overhead bada hoga).
- Jo values har render pe change hoti hi hain.

**2. useCallback — function reference stable rakho:**
Functions har render pe naye reference ke saath create hoti hain. Child component ko prop me function pass kiya? Har render pe child ko "new prop" dikhega, React.memo wrapped child bhi re-render ho jayegi.

useCallback dependencies same hain to same function reference return karta hai:

const handleClick = useCallback(() => {
  doSomething(id);
}, [id]);

Yeh useMemo(() => fn, deps) ka shortcut hai.

**Kab use karo:**
- Function React.memo-wrapped child ko props me jaata hai.
- Function useEffect ka dependency hai.
- Custom hook se function return kar rahe ho.

**Kab NOT use karo:**
- Function sirf is component me use ho raha hai (child pass nahi).
- Function same-same hi recreate hoti hai cheap computation ke saath.

**3. React.memo — component memoize:**
Component ko wrap karo — props shallow equal hain to re-render skip.

const MemoChild = React.memo(Child);

Props shallow comparison hoti hai:
- Primitives (string, number, bool) — value compare.
- Objects/functions — reference compare.

Isliye parent ko stable references pass karne hote hain — isliye useMemo + useCallback important hain React.memo ke saath.

**Custom comparison function:**
React.memo(Component, (prevProps, nextProps) => {
  // return true if equal (skip re-render)
  return prevProps.id === nextProps.id;
});

**Combo use case:**
function Parent({ users }) {
  const sorted = useMemo(() => users.sort(...), [users]);
  const handleSelect = useCallback((id) => doSth(id), []);
  return sorted.map(u =>
    <MemoRow key={u.id} user={u} onSelect={handleSelect} />
  );
}

Yahan:
- sorted useMemo se stable.
- handleSelect useCallback se stable.
- MemoRow React.memo wrapped — stable props se re-render skip.

**Common misconceptions:**

1. **"Memoize karo hamesha":**
Memoization free nahi hai. Har render pe deps compare, previous value store — memory + CPU overhead. Simple cases me plain code faster hoga.

2. **"useCallback function execute nahi karta":**
useCallback function define time pe cache karta hai — call aap khud hi karte ho. useMemo value cache karta hai — function run karke.

3. **"Deep comparison hoti hai":**
NAHI. Shallow hi. Nested objects inside props — unki change detect nahi hogi bina custom comparison ke.

**Rule of thumb — pragmatic approach:**
1. **Measure first** — React DevTools Profiler se dekho actual bottleneck kahan hai.
2. **Expensive computations** — useMemo.
3. **Functions as props to memoized children** — useCallback.
4. **Frequently re-rendering components receiving same props** — React.memo.
5. **Rest** — plain code likho. Premature optimization kuch bhi fix nahi karti, bas code complicated karti hai.

**Dan Abramov ka advice:**
"You don't need to memoize everything. Most apps work fine without it. Reach for memoization when you have an actual performance problem, not preemptively."

**Interview answer:**
"Yeh teenon memoization tools unnecessary work avoid karne ke liye hain. useMemo value cache karta hai — expensive computations ke liye. useCallback function reference stable rakhta hai — memoized children ko pass karne ke liye. React.memo component ko wrap karta hai — props shallow equal hain to re-render skip. Teenon ka combination tab asli fayda deta hai jab dekh ke apply ho. Main rule: pehle React DevTools Profiler se measure karo, phir memoize karo — hi bookkeeping cost actual benefit se zyada ho sakti hai."`,
    example: `const Row = React.memo(function Row({ item, onPick }) {
  return <button onClick={() => onPick(item.id)}>{item.name}</button>;
});

function List({ items, onPick }) {
  const sorted = React.useMemo(
    () => items.slice().sort((a, b) => a.name.localeCompare(b.name)),
    [items]
  );
  const handlePick = React.useCallback((id) => onPick(id), [onPick]);
  return sorted.map(it => <Row key={it.id} item={it} onPick={handlePick} />);
}`,
  },

  {
    question: "useRef",
    answer: `useRef returns a mutable ref object whose .current property persists across renders without causing re-renders when it changes.

Two main uses:

First, accessing a DOM node — pass the ref to the ref attribute of a JSX element, and React stores the actual DOM node in ref.current. This is how you focus an input, measure an element or integrate with a non-React library.

Second, keeping a value that should survive renders but isn't UI data — timer ids, previous values, instance variables. Since changing .current does not re-render, refs are perfect for "backchannel" state.

Important: don't read or write ref.current during render (except for lazy init); do it in effects or event handlers.`,
    hinglish: `useRef ek interesting hook hai. Lagta hai useState jaisa hai but behavior bilkul alag. Interview me confusion hoti hai iska use case samajhne me.

**useRef kya return karta hai:**
const ref = useRef(initialValue);

Yeh ek object return karta hai jiska structure:
{ current: initialValue }

Bas. Ek simple object with .current property.

**Zaroori difference — useRef vs useState:**

| Aspect | useState | useRef |
|--------|----------|--------|
| Change triggers re-render? | Yes | No |
| Value sync update? | No (next render me dikhta hai) | Yes (immediately) |
| Returns | [value, setter] | { current: value } |
| Component ke liye | UI data | "backchannel" data |

**useRef ke 2 main use cases:**

**1. DOM access:**
Component me kisi DOM element ka reference chahiye? useRef + ref attribute.

function AutoFocusInput() {
  const inputRef = useRef(null);

  useEffect(() => {
    inputRef.current.focus(); // DOM method call
  }, []);

  return <input ref={inputRef} />;
}

Jab React is input ko mount karta hai, inputRef.current me actual DOM node assign kar deta hai. Phir aap uspe DOM methods call kar sakte ho — focus(), scrollIntoView(), getBoundingClientRect().

Real use cases:
- Input auto-focus on mount.
- Scroll element into view.
- Measure element dimensions.
- Integrate with vanilla JS libraries (D3, Chart.js, Google Maps).
- Trigger file input click programmatically.
- Play/pause video/audio element.

**2. Non-rendering data (instance variables):**
Aapko data yaad rakhna hai renders ke beech, lekin uske change pe re-render NAHI chahiye.

Examples:
- Timer IDs (interval, timeout).
- Previous values comparison ke liye.
- Websocket instance.
- Flag: "is component mounted?".
- Debounce timer.

function Timer() {
  const [count, setCount] = useState(0);
  const intervalRef = useRef(null);

  useEffect(() => {
    intervalRef.current = setInterval(() => setCount(c => c+1), 1000);
    return () => clearInterval(intervalRef.current);
  }, []);
  // intervalRef.current change hone pe re-render nahi hoga
}

Alternative to useState — "instance variable" pattern class components ki tarah.

**Previous value pattern:**
function PrevValue({ value }) {
  const prev = useRef();
  useEffect(() => { prev.current = value; }); // hamesha update
  return <div>Was: {prev.current}, Now: {value}</div>;
}

prev.current me previous render ki value milti hai — current render ne already compare kar li.

**Common beginner mistakes:**

**1. State ki jagah useRef use karna UI me:**
const nameRef = useRef('');
return <div>{nameRef.current}</div>;
Jab nameRef.current update ho, re-render nahi hoga — UI purani value show karega. useState chahiye.

**2. Render ke dauran ref read/write karna:**
function Buggy() {
  const ref = useRef(0);
  ref.current++; // DON'T — render body me side effect
  return <div>{ref.current}</div>;
}

Render pure hona chahiye. Ref updates effects me ya event handlers me karo.

**3. DOM ref access mount se pehle:**
function Early() {
  const ref = useRef();
  console.log(ref.current); // null — DOM abhi attached nahi
  return <div ref={ref}>...</div>;
}
Mount ke baad useEffect me access karo.

**forwardRef — ref ko child component ke andar DOM tak pass karna:**
Normal props me ref special hai — directly pass nahi hota. Custom component ko ref dena ho to:

const MyInput = React.forwardRef((props, ref) => (
  <input ref={ref} {...props} />
));

const ref = useRef();
<MyInput ref={ref} />

**useImperativeHandle — parent ko custom handle dena:**
Agar aap chahte ho parent component sirf specific methods access kare child ki:

const MyInput = React.forwardRef((props, ref) => {
  const innerRef = useRef();
  useImperativeHandle(ref, () => ({
    focus: () => innerRef.current.focus(),
    clear: () => innerRef.current.value = ''
  }));
  return <input ref={innerRef} />;
});

Rare use case — mostly React patterns ko break karta hai, careful use karo.

**Interview answer:**
"useRef ek mutable container return karta hai jiska .current property renders ke beech persist karta hai aur change hone par re-render NAHI triggers karta. 2 main uses: (1) DOM access — ref attribute me pass karo, mount ke baad ref.current me actual DOM node milega, uspe focus/scroll/measure jaise operations. (2) Non-rendering data — timer IDs, previous values, flags — state ki tarah per bina re-render trigger kiye. Render ke dauran ref access mat karo — effects ya event handlers me karo. forwardRef se custom components ko ref forward kar sakte ho."`,
    example: `function AutoFocus() {
  const inputRef = React.useRef(null);
  React.useEffect(() => { inputRef.current?.focus(); }, []);
  return <input ref={inputRef} />;
}

function Prev({ value }) {
  const prev = React.useRef();
  React.useEffect(() => { prev.current = value; }, [value]);
  return <div>Prev: {prev.current} | Now: {value}</div>;
}`,
  },

  {
    question: "Lifecycle in functional components",
    answer: `Functional components express lifecycle through useEffect and related hooks.

The three key phases are:

Mount — the first render. Equivalent to componentDidMount. Use useEffect(fn, []) — runs once after the first commit.

Update — any re-render. Equivalent to componentDidUpdate. Use useEffect(fn, [deps]) — runs when deps change.

Unmount — the component is removed from the tree. Equivalent to componentWillUnmount. Return a cleanup function from useEffect.

For effects that must run synchronously after DOM mutations but before the browser paints — like measuring layout — use useLayoutEffect. For normal cases, useEffect is correct.

React also provides useInsertionEffect for CSS-in-JS libraries, but you'll rarely use it directly.`,
    hinglish: `Pehle class components me lifecycle methods the — componentDidMount, componentDidUpdate, componentWillUnmount, componentWillReceiveProps etc. Hooks aane ke baad yeh sab useEffect ke patterns me simplify ho gaye.

**Component lifecycle ke 3 phases:**

**1. Mount (component tree me add hua):**
Component pehli baar render ho raha hai. Initial data load, subscriptions setup, DOM manipulation jo sirf ek baar chahiye.

Class: componentDidMount()
Hook: useEffect(fn, []) — empty deps array

function Chat() {
  useEffect(() => {
    socket.connect();
    console.log('mounted');
  }, []); // sirf mount pe chalega
}

**2. Update (state/props change hone pe re-render):**
Components re-render hote hain. Agar aapko specific prop/state change pe kuch karna hai (jaise naya data fetch), update phase me handle karo.

Class: componentDidUpdate(prevProps, prevState)
Hook: useEffect(fn, [deps])

function UserProfile({ userId }) {
  useEffect(() => {
    fetchUser(userId);
  }, [userId]); // userId change ho to chalega
}

**3. Unmount (component tree se remove hua):**
Component jaa raha hai. Cleanup — subscriptions cancel, timers clear, event listeners remove.

Class: componentWillUnmount()
Hook: useEffect ke return me cleanup function

useEffect(() => {
  const timer = setInterval(tick, 1000);
  return () => clearInterval(timer); // unmount pe chalega
}, []);

**Complete pattern — teenon ek useEffect me:**
useEffect(() => {
  // Mount / Update code here
  const timer = setInterval(tick, 1000);
  console.log('effect ran');

  return () => {
    // Unmount / pre-next-run cleanup
    clearInterval(timer);
    console.log('cleanup');
  };
}, [dependency]);

Interesting pattern:
- Pehli render: effect chalegi, cleanup nahi.
- Agli renders with dep change: pehle cleanup, phir effect.
- Unmount: cleanup chalegi.

**Class → Hook mapping table:**

constructor → useState/useRef initialization
componentDidMount → useEffect(fn, [])
componentDidUpdate → useEffect(fn, [deps])
componentWillUnmount → useEffect cleanup return
shouldComponentUpdate → React.memo (component wrap karo)
getDerivedStateFromProps → directly derive during render
componentDidCatch → still class-only (Error Boundary)

**useLayoutEffect — when needed:**
useEffect browser paint ke BAAD chalta hai (async).
useLayoutEffect browser paint ke PEHLE chalta hai (sync after DOM mutations).

Kab useLayoutEffect:
- DOM measurements (getBoundingClientRect) jisse state set kar rahe ho — warna flicker.
- Tooltips/popovers positioning.
- Scroll restoration.

Normal cases me useEffect hi correct hai — performance better.

**useInsertionEffect — mostly for libraries:**
CSS-in-JS libraries ke liye hai (styled-components, emotion). Styles inject karna hota hai DOM mutations se pehle. Normal apps me rarely use karte hain.

**Multiple effects — recommended pattern:**
Class me saari lifecycle logic ek jagah thi (componentDidMount me 5 alag cheezein). Hooks me har logical concern ka alag useEffect:

function Component({ userId }) {
  // Analytics
  useEffect(() => { track('mount'); }, []);

  // Data fetch
  useEffect(() => { fetchUser(userId); }, [userId]);

  // Websocket
  useEffect(() => {
    const ws = new WebSocket(url);
    return () => ws.close();
  }, [url]);

  // Title update
  useEffect(() => { document.title = user?.name; }, [user]);
}

Isse code zyada readable + maintainable hai — ek concern, ek effect.

**Real-world example — fetch + cleanup:**
function Users({ id }) {
  const [data, setData] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      try {
        const res = await fetch('/api/user/' + id, { signal: controller.signal });
        if (!res.ok) throw new Error('fail');
        setData(await res.json());
      } catch (err) {
        if (err.name !== 'AbortError') console.error(err);
      }
    }
    load();

    return () => controller.abort(); // pehle fetch cancel if id change
  }, [id]);

  return data ? <Display data={data} /> : <Spinner />;
}

**Interview answer:**
"Functional components me lifecycle ko useEffect aur related hooks handle karte hain. Mount phase — useEffect with empty deps array (componentDidMount equivalent). Update phase — useEffect with specific deps. Unmount phase — useEffect ke return me cleanup function. Advantage: class me saari lifecycle logic alag methods me bikhri thi, hooks me har logical concern ka alag useEffect — concerns ek jagah grouped. Layout measurements (jisse state set karna ho) ke liye useLayoutEffect — paint se pehle sync chalta hai, warna flicker. Baaki cases me useEffect prefer karta hu — browser paint ko block nahi karta."`,
    example: `function Timer() {
  React.useEffect(() => {
    const id = setInterval(() => console.log('tick'), 1000);
    return () => clearInterval(id);        // unmount cleanup
  }, []);

  React.useLayoutEffect(() => {
    // read layout synchronously before paint
  });
  return null;
}`,
  },

  {
    question: "Controlled vs uncontrolled components",
    answer: `Controlled components store the form value in React state and update it via onChange. The DOM is just a reflection of state — "React is the source of truth". This gives you full control for validation, formatting (like phone number masks), conditional UI and testability.

Uncontrolled components let the DOM own the value. You read it when needed via a ref (ref.current.value). Simpler for very large forms with little interactivity, or when integrating with non-React form libraries.

For most apps I default to controlled components. For big forms, I reach for react-hook-form, which combines the ergonomics of uncontrolled inputs with the control of a React-managed form.`,
    hinglish: `Form inputs React me 2 tarah se handle hote hain. Interview me specifically yeh "controlled vs uncontrolled" pucha jata hai.

**Context — input ki value kaun manage karta hai:**
HTML form elements (input, textarea, select) naturally apna state hold karte hain — user type karta hai, DOM apne aap value update karta hai.
React me aap decide karte ho — React manage kare (controlled) ya DOM (uncontrolled).

**Controlled Components — React is source of truth:**
Value React state me rakho, onChange me update karo.

function Controlled() {
  const [name, setName] = useState('');

  return (
    <input
      value={name}
      onChange={(e) => setName(e.target.value)}
    />
  );
}

Flow:
1. User type karta hai.
2. onChange fire — e.target.value aata hai.
3. setName se state update.
4. Component re-render — new state → new value → input updated.

React state hamesha DOM ke saath sync rehti hai. React "source of truth" hai.

**Controlled ke fayde:**
1. **Validation easy:**
if (email.length < 5) show error;

2. **Format/mask apply kar sakte ho:**
setPhone(formatPhone(e.target.value));
Users type "9876543210", display ban jata hai "(987) 654-3210".

3. **Conditional UI:**
Button disabled jab form invalid ho — state se derive karo.

4. **Dependent fields:**
Country change → state badla → cities update.

5. **Submit se pehle values React me already available:**
Direct send to API.

6. **Testing easier:**
State change karo, assertions karo — DOM touch nahi karna.

**Uncontrolled Components — DOM manages value:**
Value DOM me rehti hai. Ref se read karte ho jab zarurat ho.

function Uncontrolled() {
  const inputRef = useRef();

  const handleSubmit = () => {
    console.log(inputRef.current.value); // read on demand
  };

  return (
    <>
      <input ref={inputRef} defaultValue="initial" />
      <button onClick={handleSubmit}>Submit</button>
    </>
  );
}

Flow:
1. User type karta hai.
2. DOM apne aap value update.
3. React ko pata nahi.
4. Submit par ref.current.value se padh lo.

**Uncontrolled ke fayde:**
1. **Simple code** — no state, no onChange.
2. **Performance** — har keystroke pe re-render nahi.
3. **Bade forms me fast** — 100 fields with controlled would re-render frequently.
4. **File inputs** — <input type="file" /> hamesha uncontrolled (React can't set file value).
5. **Integration with non-React libraries** jo DOM pe directly kaam karti hain.

**Uncontrolled ke dard:**
1. Validation har keystroke pe nahi, submit pe.
2. Format/mask apply karna complex.
3. Dependent fields reactive nahi.

**defaultValue vs value:**
Controlled: value prop use karo.
Uncontrolled: defaultValue prop — sirf initial value set karta hai, baad me ignore.

Agar value prop do without onChange, React warning degi — "read-only input". Default value chahiye to defaultValue use karo.

**Sweet spot — react-hook-form:**
Modern bade forms me react-hook-form popular hai. Yeh basically uncontrolled approach use karta hai (performance ke liye), lekin React API provide karta hai (validation, errors, submit handling).

const { register, handleSubmit, formState: { errors } } = useForm();
<input {...register('email', { required: true })} />

Yeh internally refs use karta hai — minimal re-renders. Bade forms (10+ fields) me perceptibly fast.

**Formik — controlled alternative:**
Formik controlled approach pe based hai. Choti/medium forms me theek, bade forms me slow.

**Checkbox / Radio / Select controlled:**
Checkbox:
<input type="checkbox" checked={checked} onChange={e => setChecked(e.target.checked)} />

Select:
<select value={selected} onChange={e => setSelected(e.target.value)}>
  <option value="a">A</option>
</select>

Multi-select:
<select multiple value={selected} onChange={handle} />

**Common bugs:**

1. **value={undefined}:**
React controlled → uncontrolled warning deta hai. Default string me: value={name || ''}.

2. **Mutating objects in state:**
form.name = 'A'; setForm(form); // same reference — no re-render
Fix: setForm({...form, name: 'A'});

3. **Nested keys without spread:**
setForm({...form, address: {...form.address, city: 'X'}});

**When to use what:**
- Choti form (1-5 fields), validation chahiye → Controlled.
- Form ko externally control karna hai (reset, set from URL) → Controlled.
- File inputs → Uncontrolled.
- Bada form (10+ fields), performance critical → react-hook-form (uncontrolled internally).
- Simple "submit and forget" → Uncontrolled.

**Interview answer:**
"Controlled components me input ki value React state me hoti hai aur onChange se update hoti hai — React source of truth hai. Fayde: validation, formatting, conditional UI, dependent fields sab easy. Uncontrolled me DOM apne aap value hold karta hai, ref se read karte ho jab chahiye — simple code, re-renders kam, bade forms me faster. Default main controlled prefer karta hu kyunki validation/formatting jyada powerful hoti hai. Bade complex forms ke liye react-hook-form use karta hu — woh internally uncontrolled hai performance ke liye, lekin React-friendly API deta hai register aur validation ke saath."`,
    example: `// Controlled
function Controlled() {
  const [v, setV] = React.useState('');
  return <input value={v} onChange={e => setV(e.target.value)} />;
}

// Uncontrolled
function Uncontrolled() {
  const ref = React.useRef();
  const submit = () => console.log(ref.current.value);
  return <><input ref={ref} /><button onClick={submit}>Send</button></>;
}`,
  },

  {
    question: "Lifting state up",
    answer: `Lifting state up is the pattern where two or more sibling components need to share state, so you move that state up to their nearest common parent and pass it down as props, plus setter callbacks for the children to update it.

This keeps the data in one place — a single source of truth — and avoids duplicate, out-of-sync state across the tree.

If state needs to be shared across far-apart branches of the tree, lifting it to a common ancestor can cause prop drilling. In that case, Context API or a state library (Zustand, Redux) is the next step.`,
    hinglish: `"Lifting state up" React ka ek fundamental pattern hai. Jaise aap React sikhte ho, yeh problem aati hi hai — "mera 2 components ko same data chahiye, kya karoon?"

**Problem scenario:**
Imagine ek form hai jisme:
- SearchBox component — user type karta hai search query.
- ResultsList component — query ke basis pe filter karke items dikhata hai.

Dono siblings hain. SearchBox ki state me query hai. ResultsList ko query chahiye. Direct bhejne ka tareeka nahi — siblings communicate nahi kar sakte.

**React ka data flow rule:**
React me data hamesha parent → child jata hai (unidirectional). Sibling → sibling ya child → parent direct nahi.

**Solution — Lifting state up:**
State ko common parent me "lift" karo. Dono siblings ko props se pass karo. Agar koi sibling update karna chahe, parent se callback mango.

function Parent() {
  const [query, setQuery] = useState('');
  return (
    <>
      <SearchBox value={query} onChange={setQuery} />
      <ResultsList query={query} />
    </>
  );
}

function SearchBox({ value, onChange }) {
  return <input value={value} onChange={e => onChange(e.target.value)} />;
}

function ResultsList({ query }) {
  const filtered = items.filter(it => it.includes(query));
  return filtered.map(it => <div>{it}</div>);
}

Ab:
- Parent query state owner hai.
- SearchBox read-write access via value + onChange.
- ResultsList read-only access.
- Ek source of truth, dono components sync.

**Kab lift karte hain:**
1. 2+ components ko same data chahiye.
2. Ek component dusre ko update karna chahta hai.
3. Data ka single source of truth banana hai.

**Lift karne ka process:**
1. State currently kaunse component me hai dekho.
2. Un components ka common parent find karo.
3. State ko parent me move karo.
4. Original owner ko props se value do + change karne ke liye callback.
5. Dusre components ko props se value do.

**Example — temperature converter (classic):**
Celsius input aur Fahrenheit input, dono sync me:

function Converter() {
  const [temp, setTemp] = useState({ value: '', scale: 'c' });

  const celsius = temp.scale === 'c' ? temp.value : toCelsius(temp.value);
  const fahrenheit = temp.scale === 'f' ? temp.value : toFahrenheit(temp.value);

  return (
    <>
      <Input scale="C" value={celsius} onChange={(v) => setTemp({ value: v, scale: 'c' })} />
      <Input scale="F" value={fahrenheit} onChange={(v) => setTemp({ value: v, scale: 'f' })} />
    </>
  );
}

Dono inputs sync rehte hain kyunki parent single source of truth hai.

**Prop drilling — jab lifting se dard hota hai:**
Agar component tree deep hai, aap state ko bahut upar le gaye, phir neeche tak props travel karte hain:

Parent (state here)
  ├─ Intermediate1 (passes props through)
  │   ├─ Intermediate2 (passes through)
  │   │   └─ Child (actually uses it)
  └─ Intermediate3 (passes through, doesn't use)

Intermediate components ko woh props use nahi karne hain, bas pass karna hai. Code me noise hai. Isko "prop drilling" kehte hain.

**Prop drilling ke solutions:**

1. **Component composition:**
Children ke taur pe components pass karo — less drilling.

function Layout({ children }) {
  return <div className="layout">{children}</div>;
}
<Layout><HomePage /></Layout>

HomePage directly lega jo chahiye, Layout ko pata bhi nahi.

2. **Context API:**
Global values (theme, auth user) ke liye perfect. Prop drilling eliminate.

3. **State management library:**
Bada state ya frequently changing ho — Zustand, Redux Toolkit, Jotai.

4. **Server state library:**
Data server se aata hai? React Query / RTK Query — components direct hooks se read karte hain, no drilling.

**Trade-offs:**
Lifting state up fast aur simple hai 2-3 levels tak. Deep tree me context/state library better scale karti hai.

**Advanced — context composition:**
Context + reducer pattern for feature-local state:

const FormContext = createContext();
const [form, dispatch] = useReducer(reducer, initial);
<FormContext.Provider value={{ form, dispatch }}>
  <ComplexForm />
</FormContext.Provider>

Yeh medium-scale state manage karta hai bina external library ke.

**When NOT to lift:**
Agar ek hi component me data use ho raha hai, lift mat karo — unnecessary complexity. Local state (useState) perfect hai.

**Interview answer:**
"Lifting state up ek pattern hai jisme shared state ko un components ke nearest common parent me rakhte hain, phir props aur callbacks se share karte hain. Yeh single source of truth maintain karta hai aur siblings ke beech communication enable karta hai. Jab tree deep hoti hai aur prop drilling ka pain hota hai, Context API ya Zustand/Redux ka option lete hain. Composition patterns bhi drilling kam karte hain — components ko children ke taur pe pass karke jo direct consume karte hain. Ek source of truth React ka core principle hai — duplicated state bugs lata hai."`,
    example: `function Parent() {
  const [query, setQuery] = React.useState('');
  return (
    <>
      <SearchBox value={query} onChange={setQuery} />
      <Results query={query} />
    </>
  );
}`,
  },

  {
    question: "Keys in lists and why they matter",
    answer: `When you render a list with .map(), React needs a stable, unique identifier per item to track which item is which between renders. That identifier is the key prop.

With correct keys, when the list reorders, React knows items were moved and reuses their DOM; when an item is added or removed, React knows which single row to insert or delete.

Using the array index as a key often "works" but breaks when the list reorders, items are inserted in the middle, or filters remove items — React matches by position, so component state (like a focused input in a row) ends up on the wrong row.

Best practice: use a stable business id (user.id, item.uuid). Index as key is acceptable only for truly static, non-reordering lists.`,
    hinglish: `Keys list rendering ka subtle but critical concept hain. Beginners "warning silence" karne ke liye key dete hain — advanced developers samjhte hain kyun zaroori hai.

**Context — list rendering:**
Jab aap array ko .map() karke multiple elements render karte ho:
{users.map(u => <UserCard user={u} />)}

React console me warning dega: "Each child in a list should have a unique 'key' prop."

Fix: {users.map(u => <UserCard key={u.id} user={u} />)}

Lekin kyun?

**Reconciliation me keys ka role:**
Jab list re-render hoti hai (user added, removed, reordered), React ko decide karna hai:
- Konsi items naye hain?
- Konsi hataye gaye hain?
- Konsi position badli hain?

Bina keys ke React sirf position se match karta hai:
- Pehla new item pehle old se compare.
- Doosra new item doosre old se compare.
- Etc.

Keys ke saath React identity se match karta hai:
- key="user-1" wala item new list me kahan hai? Move/update kar do.
- Ek item disappeared? Unmount karo.
- Naya key? Mount karo.

**Example — index vs id key difference:**

Scenario: users = [{id: 1, name: 'A'}, {id: 2, name: 'B'}, {id: 3, name: 'C'}]

Har user ke paas ek checkbox hai (component state).

User checkbox 'B' pe click karta hai — checked. Ab 'A' ko remove karte hain.

New users = [{id: 2, name: 'B'}, {id: 3, name: 'C'}]

**With index as key:**
Old: [key=0: A], [key=1: B(checked)], [key=2: C]
New: [key=0: B], [key=1: C]

React dekhta hai:
- key=0 same hai — reuse. But content badla "A" to "B". Update label. CHECKBOX STATE STAYS (because same key).
- key=1 same — reuse. Label "B" to "C". Checkbox state wrong row pe!
- key=2 removed.

Result: B ka checked state ab A ki position pe reuse ho gaya, aur ab "B" label pe seemingly unchecked, but C ki position pe confused state.

**With id as key:**
Old: [key=1: A], [key=2: B(checked)], [key=3: C]
New: [key=2: B(checked)], [key=3: C]

React:
- key=1 missing — unmount A completely.
- key=2 still exists — reuse, state preserved. Checkbox still checked.
- key=3 still exists — reuse, state preserved.

Result: B's checked state travels correctly.

**Rules for good keys:**
1. **Unique within siblings** — same key 2 items ke beech nahi.
2. **Stable** — har render pe same item ko same key.
3. **Related to item identity** — business ID (user.id, item.uuid).
4. **Not random** — Math.random() galat, har render naya hoga.

**Index as key — kab theek hai:**
Sirf tab jab:
- List kabhi reorder nahi hogi.
- List me insertion/deletion nahi hogi (except end pe).
- Items me stateful children nahi hain.

Static display lists me theek, par agar form/state involved hai, index risky hai.

**Common key mistakes:**

1. **Math.random() as key:**
{items.map(it => <Item key={Math.random()} />)}
Har render pe naya key → React saari items ko unmount + remount kar deta hai. Terrible performance aur state loss.

2. **Array index when order can change:**
{items.map((it, i) => <Item key={i} data={it} />)}
Reorder/filter ke saath bugs.

3. **Nested components me key missing:**
Sirf top-level mapped element pe hona chahiye, not inside.

4. **Key as prop access:**
function Item({ key, data }) { ... }
key prop React internal hai — child component ko pass nahi hoti. Alag prop se pass karo.

**Key fundamentals interview test:**
Interviewer common question: "Yeh code me bug kya hai?"
{todos.map((t, i) => <TodoItem key={i} todo={t} onDelete={...} />)}

Answer: "Index as key — todo delete karne pe baaki ke indexes shift ho jaayenge, React galat items ko reuse karega, internal state (like 'editing' flag) galat row pe aa sakti hai. Fix: todo ka unique ID use karo as key."

**Fragments with keys:**
Agar aapko list me multiple elements per item render karne hain:

{items.map(it => (
  <React.Fragment key={it.id}>
    <dt>{it.term}</dt>
    <dd>{it.description}</dd>
  </React.Fragment>
))}

Short syntax <> </> key support nahi karti — full Fragment use karo.

**Interview answer:**
"Keys React ko list items identify karne me madad karte hain reconciliation ke dauran — kaunsi item move hui, kaunsi new, kaunsi remove. Sahi keys ke saath insertion middle me O(1) hota hai; galat keys (jaise index) ke saath components reorder ke time state/DOM galat position pe reuse ho jata hai — classic bug where a checkbox state jumps to wrong row. Rule: business ka stable ID use karo (user.id, uuid). Index as key sirf truly static non-reordering lists me acceptable hai. Math.random() never — har render naya hoga aur saara state lose hoga."`,
    example: `// Good
{users.map((u) => <UserRow key={u.id} user={u} />)}

// Avoid when list can change
{users.map((u, i) => <UserRow key={i} user={u} />)}`,
  },

  {
    question: "Error boundaries",
    answer: `An Error Boundary is a React component that catches JavaScript errors anywhere in its child tree, logs them, and displays a fallback UI instead of crashing the whole app.

Only class components can act as error boundaries — they implement static getDerivedStateFromError (to update state when an error happens) and componentDidCatch (to log details). Hooks don't yet have a native equivalent, so most apps use a small ErrorBoundary class or a library like react-error-boundary.

Error boundaries catch rendering errors, lifecycle errors and constructor errors in their descendants. They do NOT catch errors in event handlers, async code, SSR, or in the error boundary itself.

Pair boundaries with centralized logging (Sentry) so you see what actually failed in production.`,
    hinglish: `Error Boundaries production apps me essential hain. Bina inke ek chota sa bug pure app ko crash kar deta hai — white screen of death.

**Problem:**
React me agar koi component render ke dauran error throw karta hai (jaise user.name.toUpperCase() but user null hai), to pura component tree crash hota hai. User ko blank screen dikhta hai, error message bhi nahi.

**Solution — Error Boundary:**
Ek special component jo apne children me errors catch karta hai aur fallback UI dikhata hai — crash nahi hone deta.

**React try/catch kyun nahi?**
try/catch imperative code me kaam karti hai — synchronous flow. React render declarative hai — components JSX return karte hain, aap individual components ke render ko try/catch me wrap nahi kar sakte. Isliye React ne alag mechanism provide kiya.

**Error Boundary banane ke rules:**
Aaj bhi Error Boundary SIRF class component bana sakta hai (functional hooks version abhi Production-ready nahi). 2 specific methods implement karne hote hain:

**1. static getDerivedStateFromError(error):**
Jab child me error ho, yeh method chalta hai. Return karta hai naya state — usually { hasError: true }. Yeh state based rendering me fallback UI dikhane me use hota hai.

**2. componentDidCatch(error, errorInfo):**
Yeh method bhi error pe chalta hai — side effects ke liye (logging to Sentry, analytics).

**Complete implementation:**
class ErrorBoundary extends React.Component {
  state = { hasError: false, error: null };

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    // Log to Sentry/Bugsnag
    console.error('Caught:', error, errorInfo);
    if (window.Sentry) Sentry.captureException(error, { extra: errorInfo });
  }

  reset = () => this.setState({ hasError: false, error: null });

  render() {
    if (this.state.hasError) {
      return (
        <div>
          <h2>Something went wrong</h2>
          <button onClick={this.reset}>Try again</button>
        </div>
      );
    }
    return this.props.children;
  }
}

**Usage:**
<ErrorBoundary>
  <RiskyComponent />
</ErrorBoundary>

**Error Boundaries NAHI catch karti:**
Yeh important hai — interview me poocha jata hai:

1. **Event handlers me errors:**
onClick={() => { throw new Error() }} — error boundary nahi pakdegi.
Fix: Normal try/catch handler me.

2. **Async code (fetch, setTimeout):**
useEffect(() => { fetch('/bad'); }, []) — reject hua to boundary catch nahi karti.
Fix: try/catch in async function + state me error rakho + manually throw during render if needed.

3. **Server-side rendering (SSR):**
Server pe alag error handling.

4. **Errors inside error boundary itself:**
Agar fallback UI me bhi error — parent boundary chalegi (ya crash).

**Granular error boundaries:**
Pura app ek boundary me wrap karne ki jagah, specific sections me wrap karo — error ek section me ho to baaki app kaam karta rahe.

<ErrorBoundary fallback={<div>Nav crashed</div>}>
  <Navigation />
</ErrorBoundary>
<ErrorBoundary fallback={<div>Content failed</div>}>
  <MainContent />
</ErrorBoundary>
<ErrorBoundary fallback={<div>Sidebar failed</div>}>
  <Sidebar />
</ErrorBoundary>

Agar Nav crash hota hai, bas Nav fail dikhega — Content aur Sidebar kaam karte rahenge.

**react-error-boundary library:**
Hook-friendly API, popular library:

import { ErrorBoundary } from 'react-error-boundary';

function Fallback({ error, resetErrorBoundary }) {
  return <>
    <p>{error.message}</p>
    <button onClick={resetErrorBoundary}>Retry</button>
  </>;
}

<ErrorBoundary FallbackComponent={Fallback} onReset={() => refetch()}>
  <Page />
</ErrorBoundary>

Also provides useErrorHandler() hook — async errors ko manually boundary me throw kar sakte ho.

**Error Boundary + Suspense pair:**
Async failures handle:
<ErrorBoundary FallbackComponent={Error}>
  <Suspense fallback={<Spinner />}>
    <LazyPage />
  </Suspense>
</ErrorBoundary>

Suspense loading dikhayega, agar actually fail hua to ErrorBoundary.

**Best practices:**

1. **App level + feature level boundaries:**
Top level catch-all, feature level granular.

2. **Meaningful fallback UI:**
"Something went wrong" sufficient hai beginner me. Production me: retry button, "report issue" link, graceful messaging.

3. **Log everything:**
componentDidCatch me Sentry/Bugsnag + user context + error info.

4. **Reset mechanism:**
Error ke baad user retry kar sake — state reset + re-mount.

5. **Development vs production:**
Dev me full stack trace dikhayega React overlay. Production me boundary ke fallback silently handle karegi.

**Interview answer:**
"Error Boundary ek special React class component hai jo apne child tree me rendering/lifecycle/constructor errors catch karta hai aur fallback UI dikhata hai — crash prevent karta hai. Implement karne ke liye getDerivedStateFromError (state update) aur componentDidCatch (logging) methods chahiye. Important: event handler errors, async code, SSR, aur boundary ke andar errors yeh catch NAHI karti — un ke liye try/catch ya global handlers use karne padte hain. Production me granular boundaries (feature-level) + Sentry logging + retry mechanism combine karta hu. Hooks version abhi React team ne nahi diya — react-error-boundary library tab tak clean API provide karti hai."`,
    example: `class ErrorBoundary extends React.Component {
  state = { hasError: false };
  static getDerivedStateFromError() { return { hasError: true }; }
  componentDidCatch(err, info) { Sentry?.captureException(err); }
  render() { return this.state.hasError ? <h2>Something went wrong.</h2> : this.props.children; }
}

<ErrorBoundary><Page /></ErrorBoundary>`,
  },

  {
    question: "Context API",
    answer: `The Context API lets you pass values down the component tree without threading them through props at every level. You create a context with createContext, wrap your tree in Context.Provider with a value, and any descendant can read it with useContext.

Context is great for truly global-ish things — current theme, authenticated user, i18n locale.

Watch out: when a Context Provider's value changes, every consumer re-renders. If the value is a fresh object or function on each render, all consumers re-render on every parent render. Fix by memoizing the value with useMemo.

For large or frequently changing state, Context alone is not ideal — Zustand, Redux Toolkit or Jotai scale better because they slice subscriptions.`,
    hinglish: `Context API React ka built-in solution hai prop drilling ka. Interview me "when to use Context vs Redux" ka question bahut poocha jata hai.

**Problem jo solve karta hai:**
Imagine theme (dark/light) ko aapko pure app me chahiye:

Parent (theme state)
  ├── Header (theme use karta hai)
  ├── MainContent (pass through)
  │   ├── Sidebar (pass through)
  │   │   └── NestedButton (theme use karta hai)

Props se theme pass karoge to intermediate components ko pass-through karna padega — prop drilling. Hundreds of components me yeh tedious + error-prone.

**Context API ka solution:**
Context ek "wireless broadcast" hai — Provider value broadcast karta hai, koi bhi descendant useContext se receive karta hai. Beech wale components ko pata bhi nahi chalta.

**3 steps:**

1. **Context create karo:**
const ThemeContext = React.createContext('light'); // default value

2. **Provider se tree wrap karo:**
<ThemeContext.Provider value={theme}>
  <App />
</ThemeContext.Provider>

3. **Child me useContext se read karo:**
function Button() {
  const theme = useContext(ThemeContext);
  return <button className={theme}>...</button>;
}

Done — koi props drilling nahi, direct access.

**Complete example:**
const ThemeContext = React.createContext();

function App() {
  const [theme, setTheme] = useState('light');
  const value = { theme, setTheme };

  return (
    <ThemeContext.Provider value={value}>
      <Page />
    </ThemeContext.Provider>
  );
}

function Toggle() {
  const { theme, setTheme } = useContext(ThemeContext);
  return (
    <button onClick={() => setTheme(t => t === 'light' ? 'dark' : 'light')}>
      Current: {theme}
    </button>
  );
}

**Common use cases:**
1. **Theme** — dark/light mode across app.
2. **Authentication** — current user object.
3. **Localization/i18n** — selected language.
4. **App-wide config** — API endpoints, feature flags.
5. **Routing** — react-router internally uses context.

**Performance catch — har value change pe sab consumers re-render:**
Context ka ek BIG trap hai. Jab aap Provider ki value change karte ho, SAARE consumers re-render ho jate hain — chahe unhe us specific piece ki zaroorat ho ya nahi.

Example problem:
<ThemeContext.Provider value={{ theme, setTheme }}>
  {/* every render recreates the object {} */}
</ThemeContext.Provider>

Yahan {} har render me naya object hai. Even if theme same hai, consumers ko lagega "value changed" — sab re-render.

Fix 1 — useMemo:
const value = useMemo(() => ({ theme, setTheme }), [theme]);

Ab sirf theme change hone pe hi value change.

Fix 2 — alag Contexts:
Agar app me 10 alag concerns hain, ek giant context na banao. Alag contexts banao — ThemeContext, AuthContext, LocaleContext.

**Context composition:**
Multiple providers ko nest karo:
<AuthProvider>
  <ThemeProvider>
    <RouterProvider>
      <App />
    </RouterProvider>
  </ThemeProvider>
</AuthProvider>

Alternatively, ek compose helper banao readable rakhne ke liye.

**Context + useReducer — mini Redux:**
Complex state ke liye reducer pair karo:

const StateContext = createContext();

function Provider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);
  const value = useMemo(() => ({ state, dispatch }), [state]);
  return <StateContext.Provider value={value}>{children}</StateContext.Provider>;
}

Yeh medium-sized apps ke liye redux alternative ho sakta hai bina external library ke.

**Context vs Redux vs Zustand:**

**Context API:**
- Pros: Built-in, no library, simple.
- Cons: Value change = sab consumers re-render. Slice subscription nahi. Devtools nahi (dedicated).
- Best for: Low-frequency updates (theme, auth user, locale).

**Zustand:**
- Pros: Light (~1KB), slice subscriptions, no provider boilerplate.
- Cons: Smaller ecosystem than Redux.
- Best for: Medium apps, feature state.

**Redux Toolkit:**
- Pros: Structured, DevTools (time travel), middleware, large ecosystem.
- Cons: More boilerplate, learning curve.
- Best for: Large apps, complex state, async flows.

**Common beginner mistakes:**

1. **Fresh object/array as value har render:**
value={{...}} without useMemo → unnecessary re-renders.

2. **Context me frequently changing state:**
Mouse position, scroll position — every pixel movement re-render saari app. Use state library with selectors instead.

3. **One giant context:**
Saari global state ek context me — ek change se saari consumers affected.

4. **Default value galat:**
createContext(null) + bina Provider ke consume — undefined error.
Better: default value sensible do ya custom hook me safety check.

**Pattern — custom hook wrapper:**
function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) throw new Error('useTheme must be used within ThemeProvider');
  return context;
}

Component me: const { theme, setTheme } = useTheme();
Clean API + runtime safety.

**Server components me Context:**
RSC (React Server Components) me context Provider "use client" ke andar wrap karna padta hai. Server components context directly use nahi kar sakte.

**Interview answer:**
"Context API React ka built-in prop drilling solution hai — ek Provider value broadcast karta hai aur koi bhi descendant useContext se seedha read kar sakta hai. Yeh low-frequency global values (theme, auth user, locale) ke liye perfect hai. Catch: Provider ki value change hone pe SAARE consumers re-render hote hain — slice subscription nahi hoti. Isliye value object ko useMemo se stable karna aur alag concerns ke liye alag contexts banana zaroori hai. Bade ya frequently changing state ke liye Zustand (lightweight) ya Redux Toolkit (structured + devtools) better scale karte hain. useReducer + Context se hum Redux ka mini version bhi bana sakte hain external library ke bina."`,
    example: `const ThemeCtx = React.createContext('light');
function App() {
  const [theme, setTheme] = React.useState('light');
  const value = React.useMemo(() => ({ theme, setTheme }), [theme]);
  return <ThemeCtx.Provider value={value}><Page /></ThemeCtx.Provider>;
}
function Page() {
  const { theme, setTheme } = React.useContext(ThemeCtx);
  return <button onClick={() => setTheme(t => t === 'light' ? 'dark' : 'light')}>{theme}</button>;
}`,
  },

  {
    question: "Prop drilling and solutions",
    answer: `Prop drilling is when you pass a prop through several intermediate components that don't actually use it, just to get it to a deep child. It isn't automatically bad, but at scale it makes refactoring painful.

Fixes, in rough order of weight:

Component composition — pass children or render props so fewer things need drilling.

Context API — for a handful of truly global values (theme, auth user).

State libraries — Zustand for lightweight global state, Redux Toolkit for structured, debuggable state with devtools and time-travel.

Server state — if the drilled data comes from an API, React Query/TanStack Query or RTK Query owns it; components read it directly via hooks.`,
    hinglish: `Prop drilling React apps me common problem hai jaise codebase grow karti hai. Yeh samajhna zaroori hai — kaise detect karein, kaise fix karein.

**Prop drilling kya hai:**
Prop drilling tab hoti hai jab aap koi prop deep nested component tak pahunchana chahte ho, aur beech ke saare intermediate components ko woh prop pass karna padta hai — chahe woh use na karein.

Example:
function App() {
  const [user, setUser] = useState({ name: 'A' });
  return <Layout user={user} />;
}

function Layout({ user }) {
  return <Header user={user} />;
}

function Header({ user }) {
  return <Nav user={user} />;
}

function Nav({ user }) {
  return <Profile user={user} />;
}

function Profile({ user }) {
  return <h1>Hello, {user.name}</h1>; // finally used!
}

Layout, Header, Nav — in teenon ko user prop drill karna padta hai, use nahi karte. Problems:
1. Boilerplate bahut hai.
2. Intermediate component ka API bloated.
3. Refactoring painful — ek prop add karna hai to 5 jagah change.
4. Types/documentation me noise.

**Prop drilling automatically bad nahi hai:**
2-3 levels ki drilling tolerable hai, especially agar relationship clear hai. Trouble tab hoti hai jab 4-5+ levels ya multiple props pass through hote hain.

**Solutions, badhte complexity ke order me:**

**1. Component Composition — simplest fix:**
Beech ke components ko children ya render props pass karo. Jo use karne wale hain, sidha unhe render karo.

Before (drilling):
function Page({ user }) {
  return <Layout user={user} />;
}

After (composition):
function Page({ user }) {
  return (
    <Layout>
      <Profile user={user} />
    </Layout>
  );
}

function Layout({ children }) {
  return <div className="layout">{children}</div>;
}

Layout ko user ka pata nahi — bas children render karta hai. User prop seedha Profile tak pahunchi.

Yeh pattern power hai. Bahut log underuse karte hain.

**2. Context API — few global values ke liye:**
Theme, auth user, locale — jo app me globally chahiye.

const UserContext = createContext();

<UserContext.Provider value={user}>
  <Layout />
</UserContext.Provider>

function Profile() {
  const user = useContext(UserContext);
  return <h1>Hello, {user.name}</h1>;
}

Middle components me koi changes nahi.

**3. State Management Libraries — medium/large state:**

**Zustand (lightweight ~1KB):**
import { create } from 'zustand';

const useAuthStore = create(set => ({
  user: null,
  login: (user) => set({ user }),
}));

function Profile() {
  const user = useAuthStore(state => state.user);
  return <h1>Hello, {user.name}</h1>;
}

No Provider needed. Selective subscriptions — component sirf us slice ke liye re-render hoga.

**Redux Toolkit — bade apps me:**
const userSlice = createSlice({
  name: 'user',
  initialState: null,
  reducers: { setUser: (_, action) => action.payload },
});

function Profile() {
  const user = useSelector(state => state.user);
  return <h1>Hello, {user.name}</h1>;
}

Boilerplate zyada but DevTools, time-travel debugging, middleware ecosystem.

**4. Server State Libraries — API data ke liye:**
Agar prop drilled data API se aa raha hai, usse state management library me rakhne ki need nahi. Server state libraries (React Query, RTK Query, SWR) components me directly hooks se read karne dete hain — cache karte hain, dedup karte hain.

Before:
function App() {
  const [users, setUsers] = useState([]);
  useEffect(() => { fetch('/api/users').then(r => r.json()).then(setUsers); }, []);
  return <UserList users={users} />;
}

After with React Query:
function UserList() {
  const { data: users = [] } = useQuery(['users'], fetchUsers);
  return users.map(u => <UserRow key={u.id} user={u} />);
}

No prop drilling, data wherever needed, with caching.

**Decision framework — kaunsa use karein:**

| Scenario | Solution |
|----------|----------|
| 2-3 levels deep, one prop | Live with drilling |
| Related components, UI composition | Composition with children |
| Global theme/auth/locale, low change | Context API |
| Medium app, feature state | Zustand |
| Large app, complex state, async | Redux Toolkit |
| Server/API data | React Query / RTK Query |
| Mix of above | Combine (Context + Zustand + React Query common) |

**Over-engineering trap:**
Jaldi Redux mat uthao chhote app ke liye. "You might not need Redux" — Dan Abramov ka article famous hai. Simple drilling + composition ke saath shuru karo, grow hone pe libraries add karo.

**Common code smell indicators:**
- Component me 6+ props jo use nahi hote.
- "Why do I need to change 5 files for one prop?"
- Intermediate component types becoming massive.
- Adding new prop drilling 4+ levels.

**Interview answer:**
"Prop drilling tab hoti hai jab prop ko kai levels through pass karna padta hai jab intermediate components usse use nahi karte. Agar 2-3 levels hain, usually acceptable hai. Zyada gehrai me solutions: pehle component composition — children pass karo warna consumer directly render karo. Phir Context API few global values ke liye (theme, auth). Medium state ke liye Zustand, bade apps me Redux Toolkit. Server/API data ke liye React Query ya RTK Query — components directly hooks se read karte hain bina drilling ke. Real apps me aksar yeh sab combine hote hain — Context for theme, Zustand for feature state, React Query for server state."`,
  },

  {
    question: "Custom hooks",
    answer: `Custom hooks are a way to extract and reuse stateful logic between components. They are plain functions whose name starts with "use" and which may call other hooks internally.

Examples: useDebounce for debounced values, useFetch for data loading, useOnClickOutside, useLocalStorage, useForm.

Rules of hooks apply — call them at the top level of a function component or another hook, never inside loops or conditions.

A custom hook returns anything — a value, an object, a tuple. The caller controls naming in its destructure.

Custom hooks replaced many higher-order component and render prop patterns from the pre-hooks era.`,
    hinglish: `Custom hooks React ki ek powerful feature hain — logic reuse karne ka clean tareeka. Pehle HOCs aur render props use karte the, hooks ne woh sab simple kar diya.

**Custom hook kya hai:**
Simple definition — ek JavaScript function jo:
1. Naam "use" se start hoti hai (naming convention hai, not syntax).
2. Andar built-in hooks call kar sakta hai (useState, useEffect etc.).
3. Kuch bhi return kar sakta hai — value, object, array.

Technically yeh regular function hai — React ki kuch special syntax nahi. Bas naming convention aur hooks ke rules follow karte hain.

**Example — useDebounce:**
Debounce logic ko reuse karne ke liye:

function useDebounce(value, delay) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debouncedValue;
}

Usage:
function Search() {
  const [query, setQuery] = useState('');
  const debouncedQuery = useDebounce(query, 300);

  useEffect(() => {
    if (debouncedQuery) fetch('/search?q=' + debouncedQuery);
  }, [debouncedQuery]);

  return <input value={query} onChange={e => setQuery(e.target.value)} />;
}

Debounce logic ab kisi bhi component me ek line me — useDebounce(value, delay).

**Common useful custom hooks:**

**1. useLocalStorage:**
function useLocalStorage(key, initial) {
  const [value, setValue] = useState(() => {
    try {
      const stored = localStorage.getItem(key);
      return stored ? JSON.parse(stored) : initial;
    } catch { return initial; }
  });

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);

  return [value, setValue];
}

const [theme, setTheme] = useLocalStorage('theme', 'light');

**2. useFetch:**
function useFetch(url) {
  const [state, setState] = useState({ data: null, loading: true, error: null });

  useEffect(() => {
    const controller = new AbortController();
    setState({ data: null, loading: true, error: null });

    fetch(url, { signal: controller.signal })
      .then(r => r.json())
      .then(data => setState({ data, loading: false, error: null }))
      .catch(error => {
        if (error.name !== 'AbortError') setState({ data: null, loading: false, error });
      });

    return () => controller.abort();
  }, [url]);

  return state;
}

Usage: const { data, loading, error } = useFetch('/api/users');

**3. useOnClickOutside:**
function useOnClickOutside(ref, handler) {
  useEffect(() => {
    function listener(e) {
      if (!ref.current || ref.current.contains(e.target)) return;
      handler(e);
    }
    document.addEventListener('mousedown', listener);
    return () => document.removeEventListener('mousedown', listener);
  }, [ref, handler]);
}

Use case: dropdowns, modals jo outside click pe close ho.

**4. usePrevious:**
function usePrevious(value) {
  const ref = useRef();
  useEffect(() => { ref.current = value; });
  return ref.current;
}

Previous render ka value milta hai.

**5. useMediaQuery:**
function useMediaQuery(query) {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia(query);
    setMatches(mq.matches);
    const handler = () => setMatches(mq.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, [query]);

  return matches;
}

const isMobile = useMediaQuery('(max-width: 768px)');

**Rules of Hooks — custom hooks pe bhi lagti hain:**
1. Top-level only — loop, condition, nested function me nahi.
2. Sirf React components ya custom hooks me use.

**Hook composition:**
Custom hooks aapas me use kar sakte hain:

function useUserWithPosts(userId) {
  const user = useFetch('/users/' + userId);
  const posts = useFetch('/users/' + userId + '/posts');
  return { user, posts };
}

**Custom hook vs utility function — kab kya:**
- Utility function: koi hooks use nahi karte, just logic. Pure JS.
- Custom hook: internal state/effects hain — React features use karte hain.

Agar aapke function me useState, useEffect, useRef, useContext ya koi aur hook hai → custom hook.
Agar bas data transformation hai → regular function.

**Custom hook ne kya replace kiya:**

**Pre-hooks era — HOCs:**
function withUser(Component) {
  return function(props) {
    const [user, setUser] = useState(null);
    // fetch user logic
    return <Component {...props} user={user} />;
  };
}

**Hooks era:**
function useUser() {
  const [user, setUser] = useState(null);
  // fetch user logic
  return user;
}

HOC ke drawbacks the — wrapper hell, props name collisions, types complex. Custom hook saaf, direct, typed well.

**Render props bhi similar:**
Pehle:
<FetchUser>
  {({ user }) => <Profile user={user} />}
</FetchUser>

Ab:
function Profile() {
  const user = useUser();
  return ...;
}

**Benefits:**
1. **Logic reuse across components** — same hook multiple components me.
2. **Separation of concerns** — logic alag, UI alag.
3. **Testability** — hook ko alag se test kar sakte ho (renderHook from testing-library).
4. **Readability** — Component code smaller, logic descriptive hook names se clear.

**Naming:**
Hamesha "use" prefix mandatory hai — React ESLint rule rely karta hai isi pe. useX, useY. Non-use naming se ESLint confused ho jayegi, hooks rules check nahi karegi.

**Common libraries ne jo hooks diye hain:**
- react-use — 100+ pre-built hooks.
- usehooks-ts — TypeScript-first.
- @mantine/hooks — comprehensive collection.
- @uidotdev/usehooks — Josh Comeau se.

**Interview answer:**
"Custom hooks JavaScript functions hain jo 'use' prefix se start hote hain aur andar React hooks call kar sakte hain — stateful logic reuse karne ka clean tareeka. Jaise useDebounce, useFetch, useLocalStorage, useOnClickOutside — common patterns ko ek jagah encapsulate karte hain. Rules of hooks custom hooks pe bhi lagti hain — top-level call, components/hooks se hi. Hooks aane ke baad HOC aur render-prop patterns ki zaroorat kam ho gayi — custom hooks shorter, type-safe, wrapper hell nahi. Project me common pattern repeat ho raha ho (debounce, localStorage, outside click), usse custom hook bana lo — code DRY aur self-documenting ho jata hai."`,
    example: `function useDebounce(value, ms) {
  const [v, setV] = React.useState(value);
  React.useEffect(() => {
    const t = setTimeout(() => setV(value), ms);
    return () => clearTimeout(t);
  }, [value, ms]);
  return v;
}

function Search() {
  const [q, setQ] = React.useState('');
  const dq = useDebounce(q, 300);
  React.useEffect(() => { /* hit API with dq */ }, [dq]);
  return <input value={q} onChange={e => setQ(e.target.value)} />;
}`,
  },

  {
    question: "React.lazy, Suspense and code splitting",
    answer: `Code splitting breaks your bundle into smaller chunks that load on demand. React.lazy makes it trivial for route-level and modal-level splits.

React.lazy takes a function returning a dynamic import and returns a component that resolves lazily. You must render it inside a Suspense boundary which provides a fallback UI while the chunk loads.

Combined with route-based splitting, this dramatically reduces initial JS size — the user only downloads code for the page they visit first, and subsequent routes stream in on navigation.

For data fetching, React 18's Suspense also supports data-fetching integrations (React Query, Relay) with a fallback until data is ready.`,
    hinglish: `Modern web apps me bundle size growing problem hai. Agar aapka pura app ek huge JS file me hai, initial load slow hoga. Code splitting isi ka solution hai.

**Problem — large initial bundle:**
Imagine aapka React app 3 MB JS bundle hai. User home page kholta hai — jo ki bas 20% code use karti hai — par browser pura 3 MB download karta hai. Baaki 2.4 MB abhi ke liye useless, lekin download aur parse hone me time lagta hai.

Sabse bura on mobile 3G — initial load me 10-15 seconds. User leave kar deta hai.

**Code splitting ka concept:**
Bundle ko chhote "chunks" me divide karo. Zaroorat ke time pe load karo.
Jaise:
- Initial: sirf home page ka code (200 KB).
- User admin page pe gaya → admin chunk load (500 KB).
- User reports dekhne gaya → reports chunk load (300 KB).

Total downloaded code same ho sakta hai, lekin spread over time + only what's needed.

**Dynamic import — JavaScript ka foundation:**
ES2020 me import() function aaya — Promise return karta hai jo module resolve hone pe fulfill hoti hai.

// Static import — bundle me included hamesha
import { heavy } from './heavy.js';

// Dynamic import — on demand, separate chunk
const module = await import('./heavy.js');

Bundlers (Webpack, Vite) dynamic import ko dekh ke automatically chunk banate hain.

**React.lazy — components ke liye:**
React.lazy function dynamic import ko React component me wrap karta hai:

const HeavyPage = React.lazy(() => import('./HeavyPage'));

Ab HeavyPage ek lazy component hai. Render hone ke time pe chunk download hoga.

**Suspense boundary — loading state handle karta hai:**
Lazy component ko Suspense me wrap karna mandatory hai — kyunki component ka code abhi load ho raha hai, meanwhile kuch dikhana hai.

<Suspense fallback={<Spinner />}>
  <HeavyPage />
</Suspense>

fallback — jab tak component load nahi hota, yeh render hota hai (usually spinner, skeleton).

**Route-based splitting — most common pattern:**
Routes split karna sabse high impact hai — user ek time me ek page pe hota hai.

const Home = React.lazy(() => import('./pages/Home'));
const Dashboard = React.lazy(() => import('./pages/Dashboard'));
const Settings = React.lazy(() => import('./pages/Settings'));
const Reports = React.lazy(() => import('./pages/Reports'));

function App() {
  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/reports" element={<Reports />} />
      </Routes>
    </Suspense>
  );
}

Ab initial bundle me sirf Home ka code. User Reports navigate karega to Reports chunk download hoga — baaki routes bhi on-demand.

**Component-level splitting:**
Bade modals, charts, complex forms jo rarely open hote hain:

const AdvancedChart = React.lazy(() => import('./AdvancedChart'));

function Dashboard() {
  const [showChart, setShowChart] = useState(false);

  return (
    <>
      <button onClick={() => setShowChart(true)}>Show Chart</button>
      {showChart && (
        <Suspense fallback={<div>Loading chart...</div>}>
          <AdvancedChart />
        </Suspense>
      )}
    </>
  );
}

**Error handling with lazy loading:**
Chunk load fail ho sakta hai (network issue). Error Boundary se handle karo:

<ErrorBoundary fallback={<div>Failed to load. Retry.</div>}>
  <Suspense fallback={<Spinner />}>
    <LazyComponent />
  </Suspense>
</ErrorBoundary>

**Named exports — thoda extra work:**
React.lazy default exports hi expect karti hai. Named export ko wrap karna padta hai:

const SomeComponent = React.lazy(() =>
  import('./module').then(mod => ({ default: mod.SomeComponent }))
);

**Prefetching — before user needs it:**
User button hover kiya — load chunk abhi, click se pehle:

const handleHover = () => import('./NextPage');
<Link onMouseEnter={handleHover} to="/next">Next</Link>

Perceived performance improvement significant.

**React 18 me data fetching with Suspense:**
React 18+ me Suspense sirf lazy components nahi, data fetching bhi handle karta hai (with compatible libraries):

// With React Query / SWR / Relay
function UserProfile({ id }) {
  const user = useSuspenseQuery(['user', id], fetchUser);
  return <h1>{user.name}</h1>;
}

<Suspense fallback={<Skeleton />}>
  <UserProfile id="123" />
</Suspense>

Data ready na ho to Suspense fallback show karta hai — no manual loading state handling.

**Nested Suspense boundaries:**
Granular loading UI ke liye:

<Suspense fallback={<FullPageSpinner />}>
  <Header />
  <Suspense fallback={<MainSkeleton />}>
    <MainContent />
  </Suspense>
  <Suspense fallback={<SidebarSkeleton />}>
    <Sidebar />
  </Suspense>
</Suspense>

Header load hote hi dikhega, MainContent apna skeleton, Sidebar apna. Progressive rendering.

**Bundle analysis tools:**
Dekho kya actually bundle me hai:
- webpack-bundle-analyzer
- rollup-plugin-visualizer (Vite)
- source-map-explorer

Yeh dikhate hain kaun sa library kitna space le raha hai — removal ya split karne ke decisions.

**Performance tips:**
1. **Don't over-split:** Har chhoti thing split karne se overhead. Logical boundaries pick karo.
2. **Preload critical routes:** Home → Dashboard common path. Dashboard chunk preload karo while user is on Home.
3. **Vendor splitting:** Third-party libraries ko alag chunks me rakho — long-term caching benefit.
4. **Compression:** gzip/brotli har chunk pe — significant size reduction.

**Interview answer:**
"Code splitting large bundle ko smaller chunks me divide karne ki technique hai — zaroorat ke time load. React.lazy function dynamic import() ko React component me wrap karta hai, aur Suspense boundary fallback UI deti hai jab tak chunk load ho raha hai. Sabse high-impact route-level splitting hai — initial bundle chhota, navigation pe chunks stream. Bade modals, charts jo rarely open hote hain unhe bhi split karte hain. React 18 me Suspense data fetching bhi support karta hai React Query jaisi libraries ke saath — manual loading state handling kam ho jati hai. Nested Suspense boundaries se progressive rendering kar sakte hain jahan har section apna skeleton dikhata hai alag se load hote hue."`,
    example: `const Reports = React.lazy(() => import('./Reports'));

function App() {
  return (
    <React.Suspense fallback={<p>Loading…</p>}>
      <Reports />
    </React.Suspense>
  );
}`,
  },

  {
    question: "Higher-Order Components (HOC)",
    answer: `A Higher-Order Component is a function that takes a component and returns a new component with additional behaviour. Before hooks, it was the main way to share logic — withAuth, withTheme, withRouter.

Benefits: composable, cross-cutting concerns in one place.

Pitfalls: wrapper hell (many layers in devtools), prop name collisions, confusing types with TypeScript.

Today, custom hooks handle most of what HOCs used to do with less boilerplate. HOCs still show up in libraries (connect from react-redux, with-translation).`,
    hinglish: `HOC — Higher-Order Component — pre-hooks era ka main reuse pattern tha. Aaj kal kam dikhta hai but legacy codebases aur library APIs me abhi bhi relevant hai. Interview me samajhna zaroori hai.

**HOC kya hai:**
HOC ek function hai jo ek component accept karta hai aur ek naya enhanced component return karta hai with additional functionality.

Simple formula:
const EnhancedComponent = higherOrderComponent(WrappedComponent);

Yeh "Higher-Order Function" ka React version hai — JavaScript me functions jo functions ko argument lete ya return karte hain. Component basically function hai React me, so "higher-order component" similar concept.

**Basic HOC structure:**
function withAuth(WrappedComponent) {
  return function EnhancedComponent(props) {
    const user = useAuth();
    if (!user) return <Redirect to="/login" />;
    return <WrappedComponent {...props} user={user} />;
  };
}

Usage:
const ProtectedDashboard = withAuth(Dashboard);
// Dashboard sirf authenticated users ko dikhega.

**Classic HOCs — pre-hooks era:**

1. **withAuth** — authentication check wrap karta tha.
2. **withTheme** — theme context inject karta tha.
3. **withRouter** — react-router v5 me route props inject.
4. **connect** (react-redux) — Redux state ko props me inject.

**connect example (react-redux classic):**
function mapStateToProps(state) {
  return { count: state.counter };
}
function mapDispatchToProps(dispatch) {
  return { increment: () => dispatch({ type: 'INC' }) };
}
export default connect(mapStateToProps, mapDispatchToProps)(Counter);

Counter ko count + increment props mil jaate hain.

**HOC ke fayde:**
1. **Logic reuse** — same logic kai components me without duplication.
2. **Cross-cutting concerns** — auth, logging, analytics ko components se decouple.
3. **Composition** — multiple HOCs chain kar sakte ho: withAuth(withTheme(withLog(Dashboard))).

**HOC ke problems:**

**1. Wrapper Hell:**
DevTools me component tree deeply nested dikhti hai:
<withAuth(withTheme(withLog(withAnalytics(Dashboard))))>
Debugging nightmare.

**2. Props Collision:**
Agar 2 HOCs same prop name inject karte hain, collision hoti hai — second wins, first lost.

**3. Static methods lost:**
WrappedComponent ke static methods HOC return me lose ho jaate hain.
Fix: hoist-non-react-statics library.

**4. Ref forwarding issues:**
Default HOC ref ko forward nahi karta.
Fix: React.forwardRef inside HOC.

**5. TypeScript typing complex:**
Generic HOC types likhne me struggle.

**6. Implicit props:**
Child ko kahan se props mile confusing — HOC se? Parent se? Hard to trace.

**Hooks ne kyun replace kiya:**
Hooks aane ke baad most HOC use cases custom hooks se cover ho gaye — cleaner, flatter, type-safer.

Before (HOC):
const withUser = (Component) => (props) => {
  const [user, setUser] = useState(null);
  useEffect(() => { fetchUser().then(setUser); }, []);
  return <Component {...props} user={user} />;
};
const UserProfile = withUser(Profile);

After (hook):
function Profile() {
  const user = useUser();
  return ...;
}

Flatter, explicit, type-friendly.

**HOCs still useful kahan:**

1. **Framework APIs that expect HOCs:**
react-redux ka connect (abhi bhi functional but hook alternative hai: useSelector/useDispatch).

2. **Library integration patterns:**
Jaise withErrorBoundary wrapping, withPageAnalytics tracking.

3. **Cross-cutting concerns jo render ke level pe karni hain:**
Redirect, portal wrapping — hook se achieve karna tricky.

4. **Legacy class component codebases:**
Jab hooks introduce nahi kar sakte.

**Modern alternative patterns:**

**1. Custom hooks (preferred):**
As discussed — same logic, cleaner API.

**2. Render props:**
<DataProvider>
  {({ data, loading }) => (loading ? <Spinner /> : <View data={data} />)}
</DataProvider>

**3. Component composition:**
Wrap at usage site instead of HOC:
<ProtectedRoute>
  <Dashboard />
</ProtectedRoute>

**4. React.memo as a form of HOC:**
Actually React.memo is a HOC — ek component le, memoized version de.

**Writing a proper HOC — checklist:**
1. Component naming — WrappedComponent ka name preserve for DevTools:
WrapperComponent.displayName = \`withAuth(\${WrappedComponent.displayName || WrappedComponent.name})\`;

2. Props passthrough — original props forward karo spread se.

3. Static methods — hoist-non-react-statics use karo.

4. Refs — React.forwardRef se handle karo.

5. TypeScript — generics for input/output types.

**Example — well-written HOC:**
import hoistNonReactStatics from 'hoist-non-react-statics';

function withTheme(Component) {
  const EnhancedComponent = React.forwardRef((props, ref) => {
    const theme = useTheme();
    return <Component {...props} theme={theme} ref={ref} />;
  });

  EnhancedComponent.displayName = \`withTheme(\${Component.displayName || Component.name})\`;

  hoistNonReactStatics(EnhancedComponent, Component);
  return EnhancedComponent;
}

**When to still use HOC:**
Honestly aaj naya code likhne me rarely. Custom hooks + composition preferred. HOC ab mostly:
- Library interoperability.
- Legacy patterns upgrade me.
- Specific whole-component wrapping scenarios (lazy, memo).

**Interview answer:**
"HOC ek function hai jo component accept karta hai aur enhanced version return karta hai — pre-hooks era me logic reuse ka main pattern tha, jaise withAuth, withTheme, connect. Fayde: cross-cutting concerns decouple. Dard: devtools me wrapper hell, props name collision, static methods lose, ref forwarding karna padta hai, TypeScript typing complex. Hooks ne most HOC use cases replace kar diye — custom hooks flatter, type-safer, explicit. Modern code me HOC rarely likhta hu — custom hooks + composition prefer karta hu. But connect, withRouter jaise library APIs me HOC pattern abhi bhi dikhta hai aur maintenance ke liye samajhna zaroori hai."`,
    example: `function withAuth(Component) {
  return function Wrapped(props) {
    const user = useAuth();
    if (!user) return <Redirect to="/login" />;
    return <Component {...props} user={user} />;
  };
}

const ProtectedPage = withAuth(Page);`,
  },

  {
    question: "Reconciliation and keys deeper",
    answer: `React's reconciliation algorithm decides how to update the DOM based on two trees (previous and next virtual DOM).

Rules:
If two elements have different types, React destroys the old subtree and builds a new one. This is why swapping <div> for <span> throws away all descendant state.

If types match, React reuses the DOM node and only updates attributes. Children are reconciled recursively.

For children lists, React matches by key. With stable keys, insertion in the middle is O(1); without keys, React falls back to index matching, which causes unnecessary unmount/remount of components when items shift.

Understanding this unlocks performance thinking — avoid changing element types around state-heavy children, give stable keys, and keep component tree depth sensible.`,
    hinglish: `Reconciliation React ka asal engine hai — Virtual DOM diffing ka algorithm. Deep samajhna optional hai but interview me senior roles me puch leta hai. Yeh samjhne se aap better performance decisions le sakte ho.

**Context recap:**
Jab state ya props change hoti hain, React component ko re-render karta hai. Yeh naya Virtual DOM produce karta hai. Phir purane VDOM se compare karke actual DOM pe minimal changes apply karta hai. Yeh compare + apply ka process "reconciliation" hai.

**General tree diffing problem:**
Computer science me ek general algorithm hai tree edit distance — O(n^3) complexity hai (n = number of nodes). Bada tree hone pe practically impossible.

React ne 2 realistic assumptions banayi based on how UIs typically change, aur complexity O(n) tak le aayi — significantly fast.

**Assumption 1: Different types = different trees:**
Agar parent node 2 render ke beech different type ka hai (<div> vs <span>), React ne decide kiya ki subtree completely replace kar denge — recursive diff nahi.

Why: UI me yeh assumption usually hoti hai. Agar aapne <div> ko <span> me badla, probably aap intentionally pura layout badalna chahte ho. Children ka old-to-new mapping unpredictable hoga.

Impact: Agar aap frequently element types swap karte ho state-heavy children ke paas, uski saari state (and uske children) destroy ho jati hai har swap pe.

Example problem:
function BadToggle({ show }) {
  return show ? <div><Input /></div> : <span><Input /></span>;
}

Yahan Input ke andar type karne wala user, toggle pe saari text lose kar dega — kyunki <div> vs <span> ne full subtree rebuild karai.

Fix: Same type use karo, styling differently karo.
return <div className={show ? 'block' : 'inline'}><Input /></div>;

**Assumption 2: Same type = reuse, diff attributes:**
Agar parent ka type same hai, React DOM node reuse karta hai aur sirf attributes update karta hai jo badli hain. Children ko recursively diff karta hai.

Example:
Before: <div className="old" title="A"><p>Hi</p></div>
After:  <div className="new" title="A"><p>Hello</p></div>

React:
- div reuse kare, className "old" → "new" update kare.
- title same hai, skip.
- p reuse kare, text "Hi" → "Hello" update kare.

**Children list reconciliation — keys ki asli story:**
Lists me sabse tricky case. React ko decide karna hai:
- Konsa element naya hai?
- Konsa remove hua?
- Konsa move hua?

**Without keys — React ne index use karta hai:**
Before: [A, B, C]
After: [A, B, C, D]

React matches by index:
- index 0: A → A (same)
- index 1: B → B (same)
- index 2: C → C (same)
- index 3: nothing → D (new, mount)

Theek kaam karta hai add at end me. Problem tab aati hai jab reorder/insert in middle:

Before: [A, B, C]
After: [D, A, B, C]

React matches by index:
- index 0: A → D (replace)
- index 1: B → A (replace)
- index 2: C → B (replace)
- index 3: nothing → C (new)

Har position pe replace — bahut extra work! Aur agar components me state hai, state jumbled ho jaati hai.

**With proper keys:**
Before: [A(key=1), B(key=2), C(key=3)]
After: [D(key=4), A(key=1), B(key=2), C(key=3)]

React matches by key:
- key=1 still exists — reuse A.
- key=2 still exists — reuse B.
- key=3 still exists — reuse C.
- key=4 new — mount D.

Just one mount — efficient + state preserved.

**Fiber architecture (React 16+):**
Original reconciliation synchronous tha — bada tree ho to UI lag hoti thi.
Fiber ne reconciliation ko interruptible banaya:
- Work ko chhote "fibers" me split karo.
- Priority-based scheduling — high priority (user input) interrupt kar sakti hai low priority (heavy render).
- Multiple frames me spread.
- Concurrent rendering ka foundation.

React 18 ke useTransition, useDeferredValue — Fiber ki power expose karte hain developers ke liye.

**Performance implications — practical takeaways:**

**1. Element types mat flip karo state-heavy children ke paas:**
Agar conditional render karna hai, type same rakho, styling se differentiate karo.

**2. Stable keys zaroori hain lists me:**
Insert/reorder bugs aur unnecessary unmount prevent karne ke liye.

**3. Component tree depth sensible rakho:**
Bahut deep nesting slow reconciliation. Flatter components prefer karo jab possible.

**4. Memoize heavy subtrees:**
React.memo, useMemo se bade static subtrees ka reconciliation skip karo.

**5. Keys me unique IDs use karo:**
Index key fine hai static lists me, business IDs preferred dynamic lists me.

**6. Avoid inline object/function literals passed to memoized children:**
Har render naya reference → props change detect → re-render. useMemo/useCallback use karo.

**Interview answer:**
"Reconciliation React ka algorithm hai jo naye aur purane Virtual DOM trees compare karke decide karta hai konse DOM operations karne hain. General tree diff O(n^3) hota hai, lekin React 2 heuristics use karke O(n) achieve karta hai: (1) Agar element types different hain, pura subtree destroy karke rebuild — isliye same state-heavy children ke paas element types flip karna avoid karo, warna state lose hoti hai. (2) Same type = DOM node reuse, attributes update, children recursive. Lists me key prop se items identify hote hain — stable keys ke saath insert/move O(1), index fallback me reorder pe state galat position pe jump karti hai. React 16 me Fiber architecture reconciliation ko interruptible banaya — concurrent rendering, priority-based scheduling possible hui — React 18 ka useTransition isi ko expose karta hai."`,
  },

  {
    question: "Strict Mode in React",
    answer: `React.StrictMode is a development-only wrapper that enables extra checks and warnings for its descendants. It does not render anything visible and has no effect in production builds.

Behaviours in Strict Mode:
Warns about unsafe lifecycle methods and legacy string refs.
Detects accidental side effects by double-invoking functions like constructors, state initialisers and effects in development.
Helps you surface bugs related to missing cleanup or unexpected re-renders.

The double-invocation in dev is surprising the first time — you see console logs twice. That's intentional, so you write effects that are safe to run twice.`,
    hinglish: `StrictMode React ka dev-time helper hai — bugs catch karne ke liye. Initially confusing lagta hai ("mera code 2 baar kyun chal raha hai?!") but samajh me aane ke baad bahut useful tool hai.

**StrictMode kya hai:**
<React.StrictMode> ek special component hai jo apne descendants ko extra checks aur warnings ke saath run karta hai. Production build me yeh component kuch nahi karta — kewal development me active hota hai.

**Setup:**
Common pattern — pure app ko wrap karte hain:
import React from 'react';
import ReactDOM from 'react-dom/client';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

Ya specific section me:
<App>
  <Header />
  <StrictMode>
    <NewFeature />
  </StrictMode>
  <Footer />
</App>

**StrictMode kya kya karta hai:**

**1. Unsafe lifecycle warnings:**
Legacy methods (componentWillMount, componentWillReceiveProps, componentWillUpdate) ko deprecated mark karta hai. Yeh methods React 18+ me removed hone wale hain. Console me warnings.

**2. Legacy string refs ki warnings:**
<div ref="myRef" /> — old pattern. useRef ya callback refs use karo.

**3. Warnings about deprecated APIs:**
findDOMNode etc.

**4. Double-invocation of certain functions in development:**
Yeh sabse important hai aur sabse zyada confuse karta hai.

StrictMode dev me yeh functions 2 baar chalata hai:
- Component function body (render).
- useState initial value functions.
- useReducer reducers.
- Function components ke constructors.

AUR React 18 me:
- useEffect, useLayoutEffect effects aur unko cleanup ko bhi 2 baar chalata hai mount pe.

**"2 baar kyun?":**
Simulate karta hai agar component unmount + remount ho, aapka code safely handle kare ya nahi. Future React features (concurrent rendering, offscreen components) me components mount/unmount optimize karne ke liye. StrictMode aapko aaj se hi ensure karta hai ki aapka code safe hai.

**Impact on console.logs:**
Agar useEffect(() => console.log('mount'), []) hai, dev me aapko "mount" DO BAAR dikhega. Yeh ghabrane ki baat nahi — production me ek hi baar chalega.

**Common surprises:**

**1. API duplicate calls in dev:**
useEffect(() => fetch('/api'), []) — dev me 2 fetches! Production me 1.
Fix with cleanup:
useEffect(() => {
  const controller = new AbortController();
  fetch('/api', { signal: controller.signal });
  return () => controller.abort();
}, []);

**2. Subscriptions duplicated:**
WebSocket connect + disconnect + connect dekhega dev me. Cleanup proper se handle.

**3. State changes doubled:**
Agar initial state me function pass kiya jo heavy compute karti hai, yeh 2 baar chalegi dev me. Theek hai — useState result cached, bas confuse na ho.

**4. Setters called inside render:**
Render me state update karne pe infinite loop — StrictMode dev me yeh jaldi pakad leta hai.

**Why "2 times" is good:**
Imagine aapne useEffect likha jo subscription create karta hai but cleanup bhool gaye:
useEffect(() => { ws.connect(); }, []);

Production me ek baar connect hoga, user navigate karega dusre page pe, phir wapas aayega — abhi bhi purani connection dangling hai + nayi bhi. Memory leak.

StrictMode dev me yeh double-run karke highlight kar deta hai — aapko 2 connections dikhenge, aap pakad loge aur cleanup likhoge.

**Agar mera code 2 baar chalne me break hota hai?**
Toh code buggy hai. Fix karo:
- Side effects me cleanup return karo.
- Idempotent operations likho.
- State me initial computation functions pass karo (lazy init).

**Critical gotcha — non-pure render:**
StrictMode dev me component function 2 baar chalata hai to test karne ke liye ki render pure hai. Agar render me side effects hain (counter.current++ ya external array push), bugs double-visible honge.

Example of bad code:
function Counter() {
  const idRef = useRef(0);
  idRef.current++; // SIDE EFFECT IN RENDER!
  return <div>{idRef.current}</div>;
}

Dev me counter 1 pe start karne ki jagah 2 pe hoga — StrictMode pakad lega yeh render impure hai.

Fix: effects me karo:
useEffect(() => { idRef.current++; }, [whatever]);

**Granular StrictMode:**
Pure app ko wrap karna zaroori nahi — specific sections pe bhi lagao agar aap testing kar rahe ho nayi feature:
<StrictMode>
  <ExperimentalFeature />
</StrictMode>

**Next.js aur frameworks me:**
Next.js app directory default me StrictMode enabled rakhta hai. Pages Router me config se. CRA bhi by default enable karta hai (next template me).

**Production me koi asar nahi:**
Build me StrictMode no-op hoti hai. Isliye isse enable rakhne me loss nahi.

**Interview answer:**
"React.StrictMode ek development-only wrapper hai jo descendants me extra checks run karta hai aur accidental bugs catch karta hai — production me koi effect nahi. Kya karta hai: unsafe lifecycle methods ki warnings, deprecated APIs ki warnings, aur sabse important — development me render functions, state initializers, aur React 18 me effects + cleanup ko 2 baar invoke karta hai intentionally. Yeh future concurrent features ke liye tayyari hai aur present bugs expose karta hai — jaise missing useEffect cleanup, impure render functions, ya side effects in render body. Dev me console logs double dikhne par ghabrao mat — yeh behavior hai, aur agar aapka code 2 baar safely nahi chal sakta to usmein bug hai jo fix karna chahiye."`,
    example: `<React.StrictMode>
  <App />
</React.StrictMode>`,
  },

  {
    question: "React performance optimization",
    answer: `A pragmatic optimization checklist:

Measure first — React DevTools Profiler shows which components re-render and how long they take. Chrome Performance tab gives frame-level details.

Reduce re-renders — stable keys, memoize heavy children with React.memo, memoize function props with useCallback, memoize derived data with useMemo. Lift state as low as possible so only affected branches re-render.

Reduce bundle size — code-split routes and modals with React.lazy, replace heavy libs, analyze with webpack-bundle-analyzer/vite-plugin-visualizer.

Virtualize long lists — react-window / react-virtualized render only visible rows.

Server state — use React Query or RTK Query to avoid overfetching and to cache.

Avoid large synchronous computations in render — move them into a web worker or useMemo once.

Use useTransition / useDeferredValue in React 18 to mark non-urgent updates and keep the UI responsive.`,
    hinglish: `React performance optimization ek badi topic hai. Interview me frequently puchte hain aur real projects me bhi critical skill hai. Yeh pragmatic checklist hai jo aapko slow React app ko fast karne me madad karega.

**Golden rule — measure before optimizing:**
"Premature optimization is the root of all evil." Pehle actual bottleneck identify karo, phir fix karo. Guess work se code complex ho jata hai bina benefit ke.

**Step 1: Profile karo:**

**React DevTools Profiler:**
Browser extension install karo, Profiler tab me record karo, interaction perform karo, stop karo. Dikhayega:
- Kaun components re-render hue.
- Har ek ka time (render duration).
- Kyun re-render hua (props/state change).
- Flame graph se dekho longest renders.

**Chrome Performance tab:**
Frame-level detail chahiye to yahan record karo. Long tasks (>50ms) jo main thread block karte hain yahan dikhte hain.

**Lighthouse:**
Automated audit — initial load, bundle size, Core Web Vitals.

**Step 2: Re-renders kam karo:**

**Common causes of unnecessary re-renders:**
- Parent re-renders → sab children re-render (default).
- Context value change → sab consumers re-render.
- State change — even if visible UI same.

**Fixes:**

1. **Stable keys in lists** (covered earlier).

2. **React.memo for pure components:**
Component props shallow equal hain to skip re-render.
const Row = React.memo(RowComponent);

3. **useCallback for function props:**
Stable function references jo memoized children ko pass hote hain.
const handleClick = useCallback(() => doX(id), [id]);

4. **useMemo for expensive calculations:**
Derived data cache karo.
const sorted = useMemo(() => bigList.sort(), [bigList]);

5. **Lift state as low as possible:**
State jitna upar hoga, utne components re-render honge. Component jahan actually use ho rahi hai, wahin rakho.

6. **Split large components:**
Smaller components → smaller re-render scope.

7. **Avoid inline objects/arrays in JSX:**
<Child data={{ id: 1 }} /> — har render me naya object.
Fix: Memoize ya constant extract.

**Step 3: Bundle size optimize karo:**

**Code splitting:**
React.lazy + Suspense. Routes aur bade modals split.

**Analyze bundle:**
webpack-bundle-analyzer / vite-plugin-visualizer — kya actually bundle me hai.

**Replace heavy libraries:**
moment.js (300KB) → date-fns (modular) ya dayjs (2KB).
lodash full → lodash/function or individual imports.

**Tree-shaking friendly imports:**
// Bad
import _ from 'lodash';
// Good
import { debounce } from 'lodash';
// Even better
import debounce from 'lodash/debounce';

**Remove unused CSS:**
PurgeCSS, Tailwind JIT compiler.

**Compression:**
Server pe gzip/brotli — significant size reduction.

**Step 4: Long lists virtualize karo:**

Agar 1000+ items render kar rahe ho, DOM me 1000+ nodes slow hai.

react-window / react-virtualized / @tanstack/react-virtual — sirf visible items render karte hain + buffer.

import { FixedSizeList } from 'react-window';

<FixedSizeList height={500} itemCount={items.length} itemSize={50} width="100%">
  {({ index, style }) => <div style={style}>{items[index].name}</div>}
</FixedSizeList>

1000 items hone pe bhi DOM me ~15 nodes.

**Step 5: Server state manage karo properly:**

React Query / TanStack Query / SWR / RTK Query:
- Automatic caching — same URL cache hit.
- Request deduplication — same time 2 components same data mango to ek request.
- Background refetching, polling, optimistic updates.
- No manual loading/error state management.

Side effect: unnecessary useEffect + useState ka boilerplate chala jata hai.

**Step 6: Heavy computation offload:**

**Web Workers:**
Main thread se heavy JS alag thread me chalao.
const worker = new Worker('/worker.js');
worker.postMessage(bigData);
worker.onmessage = (e) => setResult(e.data);

Use for: data processing, image manipulation, cryptography, parsing.

**Precompute:**
Build time pe calculate karo if possible. getStaticProps in Next.js.

**useMemo for one-time compute:**
Dependencies rarely change wali derived data.

**Step 7: React 18 concurrent features:**

**useTransition:**
Non-urgent state updates mark karo — React unhe interrupt kar sakti hai urgent updates ke liye.

const [isPending, startTransition] = useTransition();

function handleSearch(query) {
  setQuery(query); // urgent — input responsive
  startTransition(() => {
    setFilteredList(filterHeavy(query)); // non-urgent — can be deferred
  });
}

**useDeferredValue:**
Similar concept, value-based:
const deferredQuery = useDeferredValue(query);
// deferredQuery slow follower hai query ka — render me usse use karo

Dono user input responsive rakhte hain while heavy work background me.

**Step 8: Image aur assets:**

- Lazy load images (loading="lazy").
- Modern formats (WebP, AVIF).
- Responsive images (srcset).
- Next/Image component in Next.js — automatic optimization.
- SVG icons instead of icon fonts.

**Step 9: Network:**

- HTTP/2 or HTTP/3.
- CDN for static assets.
- Preload critical resources.
- Prefetch likely next-page resources.
- Service workers for offline/caching.

**Step 10: Rendering strategies:**

**CSR (Client-Side Rendering):**
Pure React app — slow first paint, fast navigation. Good for authenticated apps.

**SSR (Server-Side Rendering):**
Next.js, Remix — fast first paint, SEO-friendly. Good for content sites.

**SSG (Static Site Generation):**
Build time pe HTML — fastest. Good for docs, blogs.

**ISR (Incremental Static Regeneration):**
SSG + revalidation — Next.js.

**Common anti-patterns to avoid:**

1. **Memoizing everything:**
React.memo + useMemo + useCallback har jagah — unnecessary overhead.

2. **Using Context for frequently changing state:**
Mouse position, scroll position in Context → saari app re-renders. Use state library with selectors.

3. **Rendering too much upfront:**
Hidden tabs ka content bhi mount hai — lazy load.

4. **Fetching inefficiently:**
N+1 queries, over-fetching, waterfalls — batch queries, parallel load.

5. **Giant single components:**
Hard to optimize, big re-render scope.

**Interview answer:**
"Performance optimization ka order: pehle React DevTools Profiler se measure karo, bottleneck identify karo, phir targeted fixes apply karo. Common areas: (1) Reduce re-renders — stable keys, React.memo for pure components, useCallback for function props, useMemo for expensive derived data, state ko jitna neeche possible rakho. (2) Bundle size — code splitting with React.lazy, replace heavy libs (moment → dayjs), tree-shaking imports, compression. (3) Long lists — virtualize with react-window. (4) Server state — React Query/RTK Query cache aur dedupe karte hain. (5) Heavy compute — Web Workers ya precompute. (6) React 18 concurrent features — useTransition aur useDeferredValue non-urgent updates ko low priority dete hain, UI responsive rehta hai. Rule: measure first, optimize second — premature optimization code complicated banata hai bina real benefit ke."`,
  },

  {
    question: "Rules of Hooks",
    answer: `Hooks must be called in a consistent order on every render so React can associate each call with the right state slot. Two simple rules enforce this:

Only call hooks at the top level — not inside loops, conditions, or nested functions. Calling them conditionally would break the order and break state.

Only call hooks from React function components or from custom hooks. Regular JavaScript functions should not use hooks.

ESLint's react-hooks/rules-of-hooks and react-hooks/exhaustive-deps catch most mistakes automatically. If you ever "need" to break a rule, the real fix is to restructure — often by moving the condition inside the hook body, or by writing a custom hook.`,
    hinglish: `Rules of Hooks 2 simple rules hain lekin interview me frequently puche jate hain — kyunki behind-the-scenes mechanism explain karna aata hai aur bugs avoid karne me help karte hain.

**Pehle context — hooks kaise kaam karte hain internally:**
React component ke har render pe, hooks ko ek specific order me call karta hai. React internally ek list rakhti hai har component ke hooks ki — first useState, second useEffect, third useRef etc. Yeh "hook order" state slots ko identify karta hai.

Agar aap conditionally hooks call karoge, order change ho jaega, aur React galat slots pe values map kar dega — silent bugs.

**Rule 1: Only call hooks at the top level:**

Hooks call karo:
- Function component ke top level pe.
- Custom hook ke top level pe.

Hooks mat call karo:
- if statements ke andar.
- for/while loops me.
- Callbacks (map, filter, forEach) me.
- try/catch ke andar.
- Nested functions me.

**Example of violation:**
function Bad({ enabled }) {
  if (enabled) {
    const [value, setValue] = useState(0); // VIOLATION!
    // ...
  }
}

Problem: Jab enabled true hai, useState call hoti hai. Jab false, skip. Render order inconsistent. React slots confuse ho jate hain.

**Correct way:**
function Good({ enabled }) {
  const [value, setValue] = useState(0); // always called
  if (!enabled) return null;
  // ...
}

Ya condition hook ke andar move karo:
function GoodAlt({ enabled }) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (enabled) {
      // do something
    }
  }, [enabled]);
}

**Rule 2: Only call hooks from React functions:**

Call karo:
- Function components me.
- Custom hooks me (naam "use" se start).

Mat call karo:
- Regular JavaScript functions me (non-component, non-hook).
- Class components me.
- Event handlers directly me (handler ke andar hook).

**Example of violation:**
function helper() {
  const [x, setX] = useState(0); // VIOLATION! helper not a hook/component
}

function Component() {
  helper(); // calling helper during render
  return null;
}

Fix: helper ko hook banao (naam "use" se start karo):
function useHelper() {
  const [x, setX] = useState(0);
  return [x, setX];
}

function Component() {
  const [x, setX] = useHelper(); // now it's a hook
  return null;
}

**ESLint plugin catches these:**
Install karo:
npm install eslint-plugin-react-hooks

Rules enable karo:
- react-hooks/rules-of-hooks — violations detect karti hai.
- react-hooks/exhaustive-deps — useEffect/useCallback/useMemo me missing deps detect karti hai.

90% hook mistakes automatically catch ho jaati hain.

**Why these rules exist — internals:**

React internal implementation (simplified):
let hooks = [];
let currentHook = 0;

function useState(initial) {
  const slot = currentHook;
  if (hooks[slot] === undefined) hooks[slot] = initial;
  const setState = (newValue) => { hooks[slot] = newValue; rerender(); };
  currentHook++;
  return [hooks[slot], setState];
}

Jab aap useState 2 baar call karte ho:
- First call: slot 0, state1.
- Second call: slot 1, state2.

Agar 2nd call conditional hai:
- Render 1 (condition true): slots 0, 1 populated.
- Render 2 (condition false): sirf slot 0. Lekin state2 ka value abhi slot 1 me chhupa hai.
- Render 3 (condition true): slot 1 return karega purani state2 value ya kuch galat.

Isi liye hooks ka call order har render me SAME hona chahiye.

**Common violations in real code:**

**1. Early return before hooks:**
function Bad({ user }) {
  if (!user) return null; // early return
  const [name, setName] = useState(''); // hook after return!
  return <div>{name}</div>;
}

React 18 me saari hooks call hoti hain, phir return ka decision. Agar user ek render me null hai, next me present — hook order fail.

Fix: hooks pehle, condition baad me:
function Good({ user }) {
  const [name, setName] = useState('');
  if (!user) return null;
  return <div>{name}</div>;
}

**2. Hook inside map:**
items.map(item => {
  const [active, setActive] = useState(false); // VIOLATION!
  return <Item active={active} />;
});

Fix: Component banao items ke liye:
function Item({ data }) {
  const [active, setActive] = useState(false);
  return <div>{data}</div>;
}

items.map(item => <Item key={item.id} data={item} />);

**3. Hook inside custom non-use function:**
function useFlag() {
  const [flag, setFlag] = useState(false);
  return [flag, setFlag];
}

function toggleFlag() { // naming violation
  return useFlag(); // actually works runtime but ESLint complains
}

Fix: Rename to useToggleFlag ya calling site se directly use.

**4. Hook in event handler:**
function Component() {
  const handleClick = () => {
    const [x] = useState(0); // VIOLATION!
  };
}

Fix: hook top-level me, value event handler me use:
function Component() {
  const [x, setX] = useState(0);
  const handleClick = () => { console.log(x); };
}

**"I really need conditional hook" — refactor patterns:**

Pattern 1: Sub-component conditionally render:
function Parent({ enabled }) {
  if (!enabled) return null;
  return <Child />; // Child uses hooks freely
}

Pattern 2: Condition inside hook:
useEffect(() => {
  if (!condition) return;
  // ...
}, [condition]);

Pattern 3: Always-run hook with conditional logic:
const [data, setData] = useState(null);
// Always have the state, just use it conditionally

**useState init function — sahi tareeka to conditional compute:**
Jab initial value conditional/expensive hai:

// Bad — compute hamesha
const [state] = useState(expensiveCompute());

// Good — lazy init, sirf pehli render me
const [state] = useState(() => expensiveCompute());

Function hooks ke rules follow karti hai — top-level call, but function body conditional ho sakti hai.

**Interview answer:**
"2 simple rules: (1) Hooks hamesha top-level pe call karo — loops, conditions, nested functions me nahi. React hook order se internal state slots ko match karta hai — order change hone pe slots confuse ho jate hain aur silent bugs aate hain. (2) Hooks sirf React function components ya custom hooks me call karo — regular JavaScript functions me nahi. ESLint plugin eslint-plugin-react-hooks ke saath rules-of-hooks aur exhaustive-deps rules 90% mistakes catch kar leti hain. Agar conditional hook ki zaroorat lage, usually code restructure karne ka signal hai — condition ko hook ke andar move karo, ya ek sub-component banao jo conditionally render ho, ya useState me lazy init function use karo expensive initial values ke liye."`,
  },

  {
    question: "React Portals",
    answer: `A portal lets you render a child into a DOM node outside the parent component's DOM hierarchy. Visually it is somewhere else — maybe a dedicated <div id="portal-root"> next to the body — but in React terms it is still a child of its parent component.

This matters for modals, tooltips, toasts and dropdowns: you want them to escape a parent's overflow:hidden or z-index stacking context, while still receiving props, context and event bubbling as if they were inside.

Event bubbling in React follows the React tree, not the DOM, so a click inside a portal still bubbles to the parent component's onClick.`,
    hinglish: `React Portal ek elegant feature hai — components ko React tree me ek jagah rakhte ho, lekin DOM me kisi aur jagah render karte ho. Modals, tooltips, toasts, dropdowns — in sabke liye essential.

**Problem jo solve karti hai:**

Imagine aapke paas ek Card component hai:
<div className="card" style={{ overflow: 'hidden' }}>
  <h1>Title</h1>
  <button onClick={() => setShowModal(true)}>Open Modal</button>
  {showModal && <Modal>Hello</Modal>}
</div>

Modal "card" ke andar render ho raha hai. Problem:
1. **overflow:hidden parent** — Modal ka content clip ho jata hai card ke boundaries pe.
2. **z-index stacking context** — Card ki stacking context ne modal ko naturally upar lane se roka.
3. **Positioning** — Modal screen center pe chahiye, lekin card ke relative position me hai.

Normal CSS tricks se solve karna mushkil hai.

**Solution — Portal:**
Portal kehta hai: "Modal JSX me yahin, lekin actual DOM me body ke neeche render kar do."

import ReactDOM from 'react-dom';

function Modal({ children }) {
  return ReactDOM.createPortal(
    <div className="modal">{children}</div>,
    document.getElementById('modal-root')
  );
}

Ab Modal visually body ke neeche hai (ya jahan bhi modal-root hai), par React tree me Card ka child hi hai.

**Setup — index.html me:**
<body>
  <div id="root"></div>
  <div id="modal-root"></div> <!-- portal target -->
  <div id="tooltip-root"></div>
</body>

**Full example:**
function App() {
  const [showModal, setShowModal] = useState(false);

  return (
    <div className="app" style={{ overflow: 'hidden' }}>
      <button onClick={() => setShowModal(true)}>Open</button>
      {showModal && (
        <Modal onClose={() => setShowModal(false)}>
          <h2>Modal Content</h2>
        </Modal>
      )}
    </div>
  );
}

function Modal({ children, onClose }) {
  return ReactDOM.createPortal(
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        {children}
      </div>
    </div>,
    document.getElementById('modal-root')
  );
}

**Interesting behavior — event bubbling:**
Yeh portal ka most subtle feature hai. DOM me modal body ke neeche hai, lekin EVENTS React tree ke according bubble karte hain, DOM tree ke nahi.

function Parent() {
  return (
    <div onClick={() => console.log('parent clicked')}>
      <ModalPortal>
        <button>Click me</button>
      </ModalPortal>
    </div>
  );
}

Button click karne pe — "parent clicked" log hoga! Kyun?
- DOM me button body ke neeche hai (modal-root me).
- But React tree me Parent ka descendant hai.
- React synthetic events React tree follow karti hain.

Yeh BAHUT useful hai — modal events jo logically child hain, parent me handle kar sakte ho.

**Common portal use cases:**

**1. Modals/Dialogs:**
- Full screen overlay.
- Escape parent styles.
- Backdrop + content.

**2. Tooltips:**
- Positioned relative to a target element.
- Can go beyond its parent's boundaries.

**3. Toasts/Notifications:**
- Appear at viewport corners.
- Independent of page scrolling/layout.

**4. Dropdowns/Select menus:**
- Show above/below trigger.
- Don't get clipped by scrollable containers.

**5. Popovers, Context menus:**
- Floating UI elements.

**Libraries that use portals:**
- @radix-ui — primitives like Dialog, DropdownMenu, Tooltip use portals internally.
- Material-UI (MUI) — Modal, Dialog use Portal.
- Headless UI — Transition, Dialog.
- react-hot-toast — toasts rendered via portal.

**Writing a portal hook — clean pattern:**
function usePortal(id) {
  const [el] = useState(() => {
    let element = document.getElementById(id);
    if (!element) {
      element = document.createElement('div');
      element.id = id;
      document.body.appendChild(element);
    }
    return element;
  });

  useEffect(() => {
    return () => {
      if (el.childNodes.length === 0) el.remove();
    };
  }, [el]);

  return el;
}

function Modal({ children }) {
  const target = usePortal('modal-root');
  return ReactDOM.createPortal(children, target);
}

**Common gotchas:**

**1. Portal target exist nahi karta:**
Agar getElementById null return kare, createPortal error dega.
Fix: Ensure target exists in HTML or dynamically create (as in hook above).

**2. SSR considerations:**
Server pe document available nahi. Next.js jaise frameworks me check karo:
if (typeof window === 'undefined') return null;

Ya useEffect me render karo client-side.

**3. CSS leaking from portal parent:**
Yahan dependencies need style theme — modal me theme chahiye? Usually ThemeProvider upper level pe hota hai, portal ka React tree context inherit karta hai.

**4. Accessibility:**
Modals ke saath:
- Focus trap (keyboard navigation modal ke andar rahe).
- ESC key se close.
- Aria attributes (role="dialog", aria-modal="true").
- Return focus to trigger on close.

Libraries jaise @radix-ui yeh sab handle karti hain.

**5. Z-index:**
Even with portals, z-index abhi bhi matter karta hai. Portal root ko high z-index do CSS me.

**Portal without library — minimal setup:**
Portal use karna library ke bina bilkul possible hai. Lekin modal UX ke liye focus trap, animation, accessibility complex hai — real projects me library prefer karte hain (Radix, Headless UI).

**React 18 me portal changes:**
Suspense ke saath portal integration improved. Nested portals me events predictable. API same hai.

**Interview answer:**
"React Portal ek feature hai jo children ko kisi aur DOM node me render karne deta hai, lekin React tree me original parent ka descendant rakhta hai. ReactDOM.createPortal(child, container) syntax hai. Use cases: modals, tooltips, toasts, dropdowns — jahan content ko parent ke overflow:hidden ya z-index stacking context se escape karna hota hai. Interesting behavior: events React tree ke according bubble karti hain, DOM tree ke nahi — so modal button click parent ke onClick me catch ho jata hai, chahe DOM me modal body ke neeche hai. Real projects me Radix UI, Headless UI, MUI jaise libraries portals internally use karti hain accessibility aur focus management ke saath."`,
    example: `function Modal({ children }) {
  return ReactDOM.createPortal(
    <div className="modal">{children}</div>,
    document.getElementById('portal-root')
  );
}`,
  },

  {
    question: "Server Components and the future of React",
    answer: `React Server Components (RSC) run on the server, render to a serialised format and ship as part of the page. They have no client JS footprint themselves, and they can directly read from databases or file systems without an API layer.

Benefits: zero bundle size for server-only components, direct data access (no over-fetching), and smaller client JS.

Limitations: they can't use state or effects (no useState/useEffect) — those are for Client Components, which you opt into with 'use client' in frameworks like Next.js App Router.

Server Actions let you call server functions from client code without writing a full REST/GraphQL endpoint.

In 2025, this is mostly adopted via Next.js, Remix and Waku. If your project uses Next.js 13+ App Router, you are already using RSCs.`,
    hinglish: `React Server Components (RSC) React ki sabse badi architectural change hai 2020 ke baad. Abhi mostly Next.js 13+ App Router me popular hai. Interview me upcoming technology ke taur pe asked jata hai.

**Problem jo solve karti hai:**

Traditional React apps pure client-side rendering (CSR) karte hain:
- Pura JS bundle download hota hai.
- Browser me React mount hota hai.
- useEffect me API calls — further network trips.

Issues:
1. **Large bundle** — har component, har library ka JS browser me.
2. **Network waterfalls** — component mount → fetch → render → sub-component mount → fetch → ...
3. **Direct DB access nahi** — har data API layer ke through.
4. **SEO tricky** — initial HTML empty hota hai.

SSR (Server-Side Rendering) partial solution hai — HTML server pe generate hota hai, JS phir hydrate karta hai. But abhi bhi saara JS client pe bheja jata hai (hydration ke liye).

**RSC ka solution — components jo server pe hi render hoti hain:**
Server Components render SIRF server pe hoti hain. Unka JS client ko bheja hi nahi jata. Client ko aata hai pre-rendered output (special serialization format).

**2 types of components in RSC architecture:**

**1. Server Components (default):**
- Server pe render.
- Direct DB/FS access.
- Async await directly use kar sakte ho.
- Client ko JS nahi bheja jata.
- Props client components ko pass kar sakte hain.

**2. Client Components ('use client' directive):**
- Pehle ki tarah client pe render.
- useState, useEffect, event handlers use kar sakte ho.
- Interactive UI yahan hota hai.

**Example:**
// ServerComponent.jsx (server by default)
async function Dashboard() {
  const user = await db.users.findById(getCurrentUserId()); // direct DB!
  const stats = await db.stats.get(user.id);

  return (
    <div>
      <h1>Welcome, {user.name}</h1>
      <StatsDisplay stats={stats} />
      <InteractiveChart data={stats.chartData} /> {/* client component */}
    </div>
  );
}

// InteractiveChart.jsx — must be client component (uses hooks)
'use client';
function InteractiveChart({ data }) {
  const [filter, setFilter] = useState('all');
  return <Chart data={filteredData(data, filter)} />;
}

**Key constraints:**

Server Components can't:
- Use useState, useReducer.
- Use useEffect, useLayoutEffect.
- Access browser-only APIs (window, document, localStorage).
- Add event listeners.
- Use refs (DOM refs don't exist on server).

Client Components can't:
- Be async functions.
- Directly import server-only code (DB, fs).

Client Components can import Server Components as children (via props).

**Benefits:**

1. **Zero bundle size for data-heavy components:**
Big charts, markdown parsers, heavy library usage — client bundle nahi.

2. **Direct backend access:**
No REST/GraphQL layer for simple reads. Component sidha database se data le sakta hai.

3. **Reduced network waterfalls:**
Server pe parallel fetches, client ek shot me rendered UI.

4. **Smaller client bundle:**
Only interactive components ship to client.

5. **Automatic code splitting:**
Framework handles it — Server Components alag, Client Components lazy loaded.

**Server Actions — form handling etc.:**

Server Actions client components se directly server functions call karne dete hain. No API endpoint banane ki zaroorat:

// app/actions.js
'use server';
export async function updateUser(formData) {
  const name = formData.get('name');
  await db.users.update({ name });
}

// Client component
'use client';
import { updateUser } from './actions';

function EditForm() {
  return (
    <form action={updateUser}>
      <input name="name" />
      <button type="submit">Save</button>
    </form>
  );
}

Behind the scenes: framework creates an API endpoint, client posts to it. But code me sidha function call lagta hai. Progressive enhancement bhi mil jata hai — JS disabled hai to form normal HTML submit se chalega.

**Streaming + Suspense:**
RSC Suspense ke saath streaming support karta hai:

<Suspense fallback={<Loading />}>
  <SlowDataComponent /> {/* streams in when ready */}
</Suspense>

User ko pehle initial HTML dikhta hai, slow parts jaise ready hote hain, inject ho jate hain. No waiting for everything to load.

**Mental model shift:**
- Pehle: "Jo UI client me hai, usi ke liye code client me."
- Ab: "Static/data-fetch work server pe, interactive work client pe."

Yeh almost PHP/JSP jaisa feel hai — server rendering + client sprinkles for interactivity. Modern twist with better DX.

**Real-world adoption:**
- **Next.js 13+ App Router:** Flagship implementation. Default server components.
- **Remix:** Different approach (loaders), but similar philosophy.
- **Waku:** Minimalist RSC-first framework.
- **Pure React:** Experimental support. Real projects almost always via framework.

**Limitations/trade-offs:**

1. **Learning curve:** Jab client/server karna hai, kab 'use client' — nayi mental model.
2. **Node runtime needed:** Server environment required.
3. **Not for pure SPAs:** Static hosting with no server — RSC less useful.
4. **Debugging complex:** Server + client code mixed.
5. **Ecosystem compatibility:** Many libraries abhi RSC-aware nahi.

**Common patterns:**

**Server Component wraps Client Component:**
// Server
async function Page() {
  const data = await db.get();
  return <ClientChart data={data} />;
}

**Client Component wraps Server Component (via children):**
'use client';
function Panel({ children }) {
  const [open, setOpen] = useState(false);
  return <div>{open && children}</div>;
}

// Usage
<Panel>
  <ServerMarkdownRenderer content={content} />
</Panel>

**Not everything should be RSC:**
Interactive apps (dashboards, SPAs with heavy client state) me RSC benefits kam. Content-heavy sites (blogs, e-commerce, docs) me zyada.

**Comparison with SSR:**
SSR: HTML server pe → hydration client pe → full JS load.
RSC: Rendered components server pe → client ko sirf interactive parts ka JS.

RSC is further optimization beyond SSR.

**Interview answer:**
"React Server Components (RSC) components hain jo sirf server pe render hote hain — unka JS client ko bheja nahi jata, aur woh directly DB/filesystem access kar sakte hain bina API layer ke. Woh async functions ho sakte hain aur await directly use kar sakte hain. Limitations: state, effects, event handlers, browser APIs nahi — yeh Client Components me rehti hain jo 'use client' directive se opt-in hoti hain. Server Actions client se directly server functions call karne dete hain — forms ke liye perfect. Benefits: zero client bundle for data-heavy work, direct backend access, reduced waterfalls, smaller bundles. Trade-off: nayi mental model, server environment required, learning curve. Production me mostly Next.js 13+ App Router me use hota hai — pure React me abhi experimental hai. Yeh React ka future direction hai — content-heavy sites me significant performance benefit."`,
  },
];
