export const reactQA = [
  {
    question: "What is React",
    difficulty: 'Easy',
    answer: `React is a free, open-source JavaScript library created by Meta for building user interfaces, primarily for single-page applications. It isn't a full framework â€” it is specifically focused on the view layer, which means you combine React with your own choices for routing, state management, forms and so on.

The three core ideas that make React powerful are:

A component-based model, where UI is broken into small, reusable, self-contained pieces.

JSX, a syntax that lets you write HTML-like structures inside JavaScript, making UI and logic co-located.

A declarative model with a Virtual DOM â€” you describe what the UI should look like at any given state, and React figures out the minimum set of DOM operations needed.

React also runs beyond the web â€” React Native for mobile and other renderers like Ink for CLIs â€” so the mental model transfers across platforms.`,
    hinglish: `React ko samajhne ke liye pehle context chahiye. 2013 me jab React aaya, web apps complex ho rahe the. Facebook ke pass millions users the aur UI bugs ka pahaad. Unhone socha â€” "UI ko chhote predictable pieces me todte hain, state badalne par automatically update ho jaye."

**React kya hai actually:**
React ek JavaScript LIBRARY hai, framework nahi. Difference important hai:
- Framework (jaise Angular) aapko pura setup deta hai â€” routing, HTTP, forms, sab inbuilt.
- Library (React) sirf ek specific kaam karti hai â€” UI render karna. Baaki cheezein aap apni marzi se choose karo â€” React Router (routing), Axios/Fetch (HTTP), react-hook-form (forms), Redux/Zustand (state).

**3 core ideas jo React ko special banati hain:**

1. **Component-based architecture:**
UI ko chhote reusable pieces me todte hain. Button, Card, Header â€” har ek apna component. Har component ka apna HTML, apna CSS (ya styled), apna JavaScript â€” sab ek jagah. Ismein big advantage: reuse, isolation, testing.

2. **JSX syntax:**
Normally JavaScript me HTML likhna nightmare hota hai (string templates, document.createElement). JSX allows aapko HTML-jaisa code JavaScript ke andar likhne ki â€” behind the scenes yeh JavaScript function calls me compile hota hai. Markup aur logic ek file me â€” "co-location".

3. **Declarative + Virtual DOM:**
Imperative (jQuery): "Pehle ye element pakdo, uski text badlo, uska color red karo." â€” step by step DOM manipulation.
Declarative (React): "State ke hisaab se UI aisa dikhega." â€” aap bas describe karte ho, React figure out karta hai kaise update kare.

Virtual DOM = ek JavaScript object jo actual DOM ka mirror hai. State change hone par React naya Virtual DOM banata hai, purane se compare karta hai, aur sirf jo change hua woh real DOM me apply karta hai. Fast + efficient.

**React kahan use hota hai:**
- Web apps (default use case).
- React Native â€” same concepts se mobile apps (iOS/Android).
- Next.js â€” server-side rendering + routing.
- Gatsby â€” static sites.
- React 3 Fiber â€” 3D graphics.
- Ink â€” CLI tools me UI.

Mental model same rehta hai â€” components, props, state, hooks â€” platform badal jaata hai.

**Interview me kyun pucha jata hai:**
Candidate ka basic React understanding check karna. "Framework vs library" samjhte ho? Virtual DOM ka concept clear hai? Component thinking me transition hua hai jQuery/vanilla JS se?

**Interview answer:**
"React ek JavaScript library hai jo Meta ne banayi hai â€” specifically UI layer ke liye. Framework nahi hai â€” routing, forms, state management jaise decisions aapke haathon me. 3 core ideas: component-based (reusable pieces me UI todna), JSX (HTML-jaisa syntax JavaScript me), aur declarative Virtual DOM (aap describe karte ho ki UI kaisa dikhega, React figure out karta hai kaise update kare). Same mental model React Native, Next.js, aur bahut saari libraries me transfer hota hai."`,
  },

  {
    question: "Virtual DOM and reconciliation",
    difficulty: 'Hard',
    answer: `React maintains an in-memory tree called the Virtual DOM â€” a lightweight JavaScript representation of the actual browser DOM.

When state or props change, React re-renders a new Virtual DOM tree for the affected components. It then diffs the new tree against the previous one and calculates the minimum set of changes. Finally, it applies those changes to the real DOM. This process is called reconciliation.

Two reasons this is faster than touching the DOM directly:

Real DOM operations are expensive (layout, paint, style recalculation). Batching changes and applying them together is cheaper.

The diffing algorithm uses heuristics â€” same type â†’ recursive diff, different type â†’ replace, and keys to match children in lists. This makes it near O(n) instead of O(n^3) for a general tree diff.

Understanding this helps explain why keys matter in lists, why pure reads from state are important, and why mutating state in place breaks React.`,
    hinglish: `Virtual DOM React ki sabse famous innovation hai. Isse samjhe bina React fully samjh me nahi aata.

**Problem pehle samjho:**
Browser ka Real DOM (Document Object Model) HTML page ka tree hai. JavaScript se DOM manipulate karna slow hai kyunki:
- Har change pe browser layout recalculate karta hai (kahan kahan positions badle).
- Phir paint karta hai (pixels redraw).
- Har operation CPU-intensive.

jQuery wale era me developers manually DOM touch karte the. 1000 items update karne the? Loop me 1000 operations â€” ultra slow.

**React ka solution â€” Virtual DOM:**
React apne pass ek JavaScript object rakhta hai jo actual DOM ka mirror hai. Yeh "Virtual DOM" (VDOM) hai â€” ek plain object tree, memory me halka.

Jab state ya props change hoti hain:
1. React naya Virtual DOM banata hai (Component ka naya render).
2. Purane VDOM se compare karta hai â€” "diffing" process.
3. Minimum changes calculate karta hai.
4. Phir ek hi baar me real DOM me apply karta hai (batched updates).

Yeh pura process "Reconciliation" kehlata hai.

**Diffing algorithm â€” React ka smart move:**
General tree diff problem O(n^3) hai â€” bahut slow. React ne 2 heuristics use kiye to O(n) banane ke liye:

1. **Element type comparison:**
Agar 2 elements different types ke hain (div vs span), React pura subtree destroy karta hai, naya banata hai. Recursive diff nahi karta.

2. **Keys for lists:**
List children me each item ko unique "key" chahiye. Keys se React match karta hai kaunsa item kaunse position pe hai â€” chahe reorder ho jaaye. Index-based matching ka fallback tab aata hai jab key nahi di jaati, lekin usse reorder me state galat jati hai (classic bug).

3. **Same type â†’ attributes diff:**
Agar types same hain (div vs div), React DOM node reuse karta hai aur sirf attributes update karta hai jo badle hain.

**React 16 me Fiber architecture:**
Originally reconciliation synchronous tha â€” pura tree ek shot me process hota tha. Fiber ne isse interruptible banaya â€” React ab complex renders ko multiple frames me split kar sakta hai, user input ko priority de sakta hai. Yeh concurrent rendering ka foundation hai.

**Practical implications:**
Yeh samjhne se aap better code likhoge:
- **Keys zaroori hain:** Bina keys ke reorder bugs aate hain.
- **Element type mat flip karo:** <div> ko <span> me switch karne se saara child state lose hoga.
- **State mutate mat karo:** React references se change detect karta hai; mutation se "same object" lagta hai aur re-render skip ho sakta hai.
- **Component tree depth sensible rakho:** Bahut nested tree slow diffing dega.

**Myths â€” Virtual DOM "hamesha fast" hai?**
Nahi. VDOM operations bhi free nahi â€” object create + diff compute dono CPU use karte hain. Agar aapka component bahut simple hai aur aap optimal vanilla JS likh sakte ho, direct DOM manipulation faster ho sakta hai. VDOM ka fayda hai consistency aur developer experience, pure speed nahi.

Modern alternatives: Svelte compile time pe VDOM eliminate karta hai â€” direct DOM updates generate karta hai. SolidJS fine-grained reactivity use karta hai bina VDOM ke.

**Interview answer:**
"React ek in-memory Virtual DOM maintain karta hai â€” JavaScript ka halka object tree jo real DOM ko mirror karta hai. State change pe React naya VDOM banata hai, purane se diff karta hai (reconciliation), aur minimum changes real DOM pe apply karta hai. Diffing O(n) hai 2 heuristics ki wajah se â€” alag types par subtree replace, aur children me keys se matching. Isi wajah se lists me stable keys zaroori hain aur state ko immutable rakhna hota hai, warna change detection fail ho jati hai."`,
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
    difficulty: 'Medium',
    answer: `JSX is a syntax extension to JavaScript that lets you write HTML-like markup inside JS. It is not understood by browsers directly â€” Babel (or SWC in modern tooling) compiles each JSX tag to a React.createElement call, which returns a plain JavaScript object describing the UI.

A few rules:
- A component must return a single parent element (or a Fragment).
- Attributes use camelCase â€” className instead of class, htmlFor instead of for.
- Dynamic values are wrapped in curly braces { expression }.
- Component names start with a capital letter; lowercase names are treated as native elements.

Since JSX is just JavaScript, you can conditionally render with ternaries or &&, loop with .map(), compose variables, and all the normal JS rules apply.`,
    hinglish: `JSX React ki signature feature hai. Pehle dekhne me weird lagta hai â€” "HTML JavaScript me?!" â€” lekin ek baar use karoge, bina JSX ke code likhna mushkil lagega.

**JSX kya hai:**
JSX = JavaScript XML. Yeh JavaScript ka syntax extension hai jo HTML-jaisa markup directly JavaScript me likhne deta hai. Browser isse directly samajh nahi sakta â€” pehle Babel ya SWC isko plain JavaScript function calls me compile karte hain.

**Example conversion:**
Aap likhte ho:
const el = <h1 className="title">Hello, {name}</h1>;

Compile hone ke baad ban jata hai:
const el = React.createElement('h1', { className: 'title' }, 'Hello, ', name);

Dono same hain â€” JSX sirf clean syntax hai. Final output ek plain JavaScript object jisme element ka type, props, children hote hain.

**JSX ke basic rules:**

1. **Single parent element:**
Ek component ko ek hi root element return karna hota hai. Multiple adjacent elements? Fragment use karo:
return (<><h1>A</h1><p>B</p></>);
Fragment React.Fragment ka short syntax hai.

2. **camelCase attributes:**
HTML me "class" â€” JSX me "className" (class JavaScript reserved word hai).
HTML me "for" (label ke liye) â€” JSX me "htmlFor".
Event handlers: onclick â†’ onClick, onchange â†’ onChange.

3. **Expressions curly braces me:**
Dynamic values ke liye { ... }:
<h1>{user.name}</h1>
<p>Total: {count * price}</p>
<img src={profile.avatar} />
{isLoggedIn ? <Dashboard /> : <Login />}

4. **Component naming:**
Capital letter se start = custom component.
Small letter = native HTML tag.
<Header /> â†’ component "Header".
<header /> â†’ HTML <header> tag.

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
- **Co-location:** UI aur logic ek jagah â€” padhna, samajhna aasan.
- **Full JavaScript power:** map, filter, ternary, variables â€” sab same file me use kar sakte ho.
- **Type safety:** TypeScript JSX ke saath components ke props type-check kar sakta hai.
- **IDE support:** autocomplete, syntax highlighting, error checking.

**Common beginner mistakes:**
1. return me parentheses bhoolna â€” new line pe return value chahiye.
2. style string nahi, object: style={{ color: 'red' }} (double braces â€” outer JSX, inner object).
3. undefined/null render karna â€” false show nahi hota, but 0 show hota hai.
   Trap: {items.length && <List />} â€” agar length 0, to 0 render ho jaata hai!
   Fix: {items.length > 0 && <List />}.
4. Keys me index use karna reordering lists me â€” state bugs.

**JSX vs template languages (Vue, Angular):**
Vue/Angular templates HTML-focused hain â€” special directives (v-if, *ngFor) use karte hain. JSX JavaScript-focused hai â€” regular JS control flow (if, map, &&) chalti hai. React team believes "JavaScript hi template language hoga". Dono approaches valid hain.

**Interview answer:**
"JSX ek syntax extension hai JavaScript ka â€” HTML-jaisa markup directly JS me likhne deta hai, aur compile time pe Babel/SWC ise React.createElement calls me convert karta hai. Rules: single root element (ya Fragment), camelCase attributes jaise className aur onClick, expressions curly braces me, aur capital letter se custom components. JSX pure JavaScript hai â€” map, conditional rendering, ternary sab chalegi. Template language use karne ki jagah React ne JS ko hi powerful rakha hai."`,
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
    difficulty: 'Medium',
    answer: `A React component is a reusable piece of UI. React supports two syntactic styles.

Functional components are plain JavaScript functions that receive props as an argument and return JSX. Since React 16.8, they can hold state, perform side effects and use context via Hooks. This is the default style today â€” cleaner, less verbose, better TypeScript inference, and easier to reason about.

Class components extend React.Component and define state in constructor and lifecycle via methods like componentDidMount, componentDidUpdate and componentWillUnmount. They are still fully supported for legacy codebases.

For any new project, use functional components. Hooks replace lifecycle methods and let you share logic between components (via custom hooks) without higher-order components or render props.`,
    hinglish: `React me components banane ke 2 tareeke hain â€” functional aur class. 2019 (Hooks aane) ke baad functional default ban gaye hain, lekin interview me dono ka knowledge expected hai.

**Functional Components â€” modern default:**
Simple JavaScript function jo props leti hai aur JSX return karti hai.

function Hello({ name }) {
  return <h1>Hi, {name}</h1>;
}

Pehle (React 16.8 se pehle) functional components sirf "dumb/presentational" components ban sakte the â€” state nahi hoti thi. Phir Hooks aaye â€” ab functional components me bhi state, lifecycle, context, sab kuch milta hai.

**Functional + Hooks ke fayde:**
1. **Less boilerplate:** this.state nahi, constructor nahi, bind nahi. Clean code.
2. **Easier testing:** pure functions testing simple hai.
3. **Better TypeScript:** inference automatic hai.
4. **Logic reuse via custom hooks:** HOC aur render props ke bina.
5. **Smaller bundle:** classes prototype chain overhead.
6. **No 'this' confusion:** wo JavaScript trap hi khatam.
7. **Better performance in future:** React team optimizations functional pe focus kar rahi hai.

**Class Components â€” legacy support:**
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
2. **Lifecycle methods bikhre hue** â€” componentDidMount, componentDidUpdate, componentWillUnmount â€” related logic alag jagah.
3. **Logic reuse mushkil** â€” HOC ya render props patterns.
4. **Code lamba** â€” same functionality double.

**Lifecycle mapping (class â†’ hooks):**
componentDidMount â†’ useEffect(fn, [])
componentDidUpdate â†’ useEffect(fn, [deps])
componentWillUnmount â†’ useEffect ka return cleanup
shouldComponentUpdate â†’ React.memo ya custom comparison
getDerivedStateFromProps â†’ direct state derive during render

**Kab class use karne padte hain:**
1. **Error Boundaries** â€” aaj tak sirf class components me possible (React team hooks version pe kaam kar rahi hai but still not out).
2. **Legacy codebases** â€” purane code maintain karne me.
3. **Specific third-party libraries** jo class expect karti hain.

Baaki sab functional + hooks.

**Migration tip:**
Purane class components ko hooks me convert karne me ghabrao mat. Common pattern:
- state â†’ useState
- componentDidMount â†’ useEffect(fn, [])
- method â†’ regular function inside component
- lifecycle code â†’ appropriate hook

**Interview answer:**
"Functional components modern default hain â€” plain function jo props leti hai aur JSX return karti hai. React 16.8 me Hooks aane ke baad functional components bhi state, lifecycle, context â€” sab handle kar sakte hain. Class components React.Component extend karte hain, lifecycle methods (componentDidMount etc.) define karte hain. Functional me 'this' ka pain nahi, custom hooks se logic reuse easy hai, aur code shorter rehta hai. Naye code me functional + hooks hi preference hai. Class components legacy aur Error Boundaries ke liye abhi bhi zaroori hain."`,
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
    difficulty: 'Medium',
    answer: `Props and state are both plain JavaScript objects that hold data driving the UI, but they differ in ownership and mutability.

Props are passed from a parent to a child. They are read-only inside the child â€” a child should never mutate its own props. Think of them as function arguments.

State is owned by the component itself. It is mutable through the setter function (useState in functional components). When state changes, React schedules a re-render of that component.

Design rule: if a value is derived or configurable from above, it is a prop. If it is private, interactive data that changes over time (input values, open/closed, loading), it is state. If two sibling components need to share state, lift it up to their nearest common parent.`,
    hinglish: `Props aur State React ke data flow ke 2 pillars hain. Confusion yeh hai dono "data hold karte hain" â€” difference ownership aur mutability ka hai.

**Props â€” parent se child ko diye jaane wale arguments:**
Props "properties" ka short form hai. Yeh component ke input hain â€” parent component child ko data pass karta hai.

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
1. **Read-only:** Child props ko mutate nahi kar sakta. Think of it as function arguments â€” aap argument modify nahi karte.
2. **Parent-controlled:** Props value parent decide karta hai. Child update karna chahe to parent se callback mangna padta hai.
3. **Shallow pass:** Reference type hone par (object, array), child ke paas same reference aata hai parent ka.

**One-way data flow:**
React me data hamesha parent se child ki taraf flow karta hai â€” "unidirectional data flow". Yeh deliberately design kiya gaya hai â€” predictability ke liye. Child agar parent ka data badalna chahta hai, to parent me ek callback function hona chahiye jo child call kare.

**State â€” component ka apna private data:**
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

**Props vs State â€” key differences:**

| Aspect | Props | State |
|--------|-------|-------|
| Owner | Parent | Component itself |
| Mutable? | No (read-only) | Yes (via setter) |
| Changes trigger re-render? | Yes (when parent sends new) | Yes (when setter called) |
| Pass to children? | Yes | No (unless passed as prop) |
| Purpose | Configuration | Interactive, time-varying data |

**Decide karne ka framework:**
Kisi value ke liye poocho:
1. "Kya yeh parent se aa rahi hai?" â†’ Prop.
2. "Kya yeh time ke saath badalti hai?" â†’ If no, prop. If yes, continue.
3. "Kya yeh user interaction se change hoti hai?" â†’ Likely state.
4. "Kya yeh calculate ki ja sakti hai props/state se?" â†’ Derived value, state me mat rakho.
5. "Kya 2 components ko same value chahiye?" â†’ Parent me lift karo.

**Lifting state up â€” classic pattern:**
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
Because setState async feel hota hai â€” updated value agle render me milegi.

**Interview answer:**
"Props parent se child ko diye jaane wale arguments hain â€” read-only, immutable in child. State component ka apna private data hai â€” mutable via setter (useState me), aur change hone par component re-render ho jata hai. Rule: agar value parent se aa rahi hai to prop, agar component ke andar user interactions se badlti hai to state. Agar 2 siblings ko same data chahiye, parent me lift karo â€” ek source of truth. Agar value props/state se calculate ki ja sakti hai, state me mat rakho â€” derive karo."`,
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
    difficulty: 'Medium',
    answer: `useState lets a functional component hold local state across renders. You call it with an initial value and it returns a pair: the current state and a setter.

Calling the setter schedules a re-render with the new value. React batches multiple setter calls inside the same event handler into one render for performance, so updates look synchronous to the user but are asynchronous to your code.

When the new state depends on the previous state, pass a function to the setter â€” setN(prev => prev + 1). This avoids stale closure bugs where multiple updates in a row see the same old state.

For expensive initial values, pass a function so React only computes it once â€” useState(() => expensiveInit()).`,
    hinglish: `useState React ka sabse pehla aur sabse important hook hai. Functional component me "memory" dene ka kaam yahi karta hai.

**Problem jo solve karta hai:**
Functional components plain functions hain. Function ek baar chalti hai, khatam â€” koi memory nahi. Lekin UI components ko state yaad rakhni padti hai â€” counter ki value, form input, modal open hai ya nahi. Pehle class components me this.state tha, functional me yeh possible nahi tha. 2019 me Hooks aaye, useState usme sabse pehla hook tha.

**useState ka syntax:**
const [state, setState] = useState(initialValue);

Yeh array destructuring hai â€” useState hamesha ek array return karta hai 2 items ke saath:
1. Current state value.
2. Setter function to update state.

Example:
const [count, setCount] = useState(0);
Yahan count initially 0 hai, setCount function use karke update karte hain.

**useState kaise kaam karta hai internally:**
React internally ek list rakhti hai har component ke hooks ki. useState pehli baar call hone par initial value store hoti hai. Agle renders me same slot se value aati hai. Isliye hooks hamesha SAME ORDER me call hone chahiye â€” React hook order se slots match karti hai.

**State update karne ke 2 tareeke:**

**1. Direct value:**
setCount(5); // count ko 5 bana do
setCount(count + 1); // current + 1

**2. Functional updater (prev â†’ new):**
setCount(prev => prev + 1); // function receives latest state

**Difference zaroori hai â€” stale state trap:**
function handleClick() {
  setCount(count + 1); // count = 0, so sets to 1
  setCount(count + 1); // count still 0 (closure), sets to 1 again
  setCount(count + 1); // same, sets to 1
}
// Final count: 1, not 3!

Kyun? count ki value render ke time jo thi, wahi closure me capture ho gayi. Three setCount calls ne same value use kiya.

Fix with functional updater:
function handleClick() {
  setCount(prev => prev + 1); // 0 â†’ 1
  setCount(prev => prev + 1); // 1 â†’ 2
  setCount(prev => prev + 1); // 2 â†’ 3
}
// Final count: 3

Rule: Agar naya state previous state pe depend karta hai, hamesha functional updater use karo.

**State update is asynchronous feel:**
const [n, setN] = useState(0);
setN(5);
console.log(n); // 0, NOT 5!

Reason: setN schedule karta hai update, immediately apply nahi karta. React batching karta hai â€” same event ke multiple setStates merge karke ek re-render me kar deta hai performance ke liye.
Agle render me n = 5 milega.

**Lazy initialization â€” performance tip:**
Agar initial value expensive computation chahiye:

// Bad â€” har render pe compute karega (ignore hoga, but still wasteful)
const [data] = useState(expensiveComputation());

// Good â€” lazy init, sirf pehli baar run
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

Yeh zaroori hai kyunki React shallow comparison karta hai â€” mutation = same reference = no re-render.

**Multiple state variables vs one object:**
Related state ek useState me rakho, unrelated alag:

// Separate â€” unrelated
const [name, setName] = useState('');
const [age, setAge] = useState(0);

// Together â€” related (form fields)
const [form, setForm] = useState({ name: '', email: '', age: 0 });
const updateField = (field, value) => setForm(p => ({ ...p, [field]: value }));

**Interview answer:**
"useState functional component ko state dene wala hook hai. Call karne pe current value aur setter return karta hai array me. Important rules: (1) state updates asynchronous feel hote hain â€” same event ke setStates batch hote hain ek re-render me. (2) Jab new state previous pe depend karta hai, functional updater use karo â€” setN(prev => prev + 1) â€” warna stale closure bug aa jata hai. (3) Expensive initial value ke liye lazy init â€” useState(() => compute()). Objects/arrays ko hamesha immutable update karo spread se, warna shallow comparison se change detect nahi hota."`,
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
    difficulty: 'Medium',
    answer: `useEffect lets you run side effects â€” data fetching, subscriptions, DOM updates, timers â€” after React renders.

The signature is useEffect(callback, deps). It runs after every render where any dependency changed. Common patterns:

- No dependency array â†’ runs after every render. Rare and usually a mistake.
- Empty array [] â†’ runs once after the first render (mount), like componentDidMount.
- With deps [a, b] â†’ runs on mount and whenever a or b changes.
- Return a cleanup function â†’ runs before the next effect and on unmount, like componentWillUnmount.

Three important pitfalls:
Stale closures â€” the effect captures variables from the render it ran in; forgetting them in deps leads to bugs.
Infinite loops â€” setting state inside an effect without correct deps causes re-renders â†’ effect reruns â†’ state changes â†’ loop.
Missing cleanup â€” subscriptions and timers must be cleaned up to prevent memory leaks.`,
    hinglish: `useEffect hook functional components me side effects handle karne ke liye hai â€” fetch, subscription, timer, DOM manipulation. Class components me yeh kaam componentDidMount, componentDidUpdate, componentWillUnmount â€” alag alag methods karte the. Hooks ne saari ko ek hi API me daal diya.

**"Side effect" matlab kya:**
Component ki "pure job" hai â€” props/state se JSX return karna. Jo kaam is pure job se bahar hai, woh "side effect" hai:
- API call karna (fetch).
- Timer set karna.
- Event listener attach karna (window.addEventListener).
- DOM directly manipulate karna (document.title set karna).
- Subscription (WebSocket, event emitter).
- LocalStorage read/write.

Yeh kaam render ke DOORAN NAHI karne chahiye (unpredictable behavior). React render phase ko pure rakhna chahta hai. Side effects useEffect me daalte hain â€” jo React commit (DOM update) ke BAAD chalta hai.

**useEffect ka syntax:**
useEffect(() => {
  // side effect code
  return () => {
    // cleanup code (optional)
  };
}, [dependencies]);

3 cheezein:
1. **Callback function:** jo code chalana hai.
2. **Return function:** cleanup â€” effect re-run se pehle ya unmount pe chalega.
3. **Dependency array:** kab chalaye decide karta hai.

**4 common patterns:**

**1. Har render ke baad â€” deps omit karo:**
useEffect(() => { console.log('rendered'); });
Har re-render pe chalegi. Rare use case. Usually mistake hoti hai.

**2. Sirf mount pe (ek baar) â€” empty array:**
useEffect(() => { console.log('mounted'); }, []);
Component mount hone pe sirf ek baar. Analytics, initial data fetch, setup code.

**3. Specific deps par â€” array me values:**
useEffect(() => { fetchUser(id); }, [id]);
id change hone pe chalega. Mount pe bhi.

**4. Cleanup wala â€” return function:**
useEffect(() => {
  const timer = setInterval(tick, 1000);
  return () => clearInterval(timer); // cleanup
}, []);

Cleanup kab chalta hai?
- Next effect run hone se pehle (agar deps change hue).
- Component unmount hone pe.

**Example â€” complete fetch pattern:**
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
Fix: deps me count add karo â€” useEffect(..., [count]) â€” ya functional setState use karo.

**2. Infinite loop:**
useEffect(() => {
  setCount(count + 1);
}); // deps nahi di, har render pe chalega, setCount â†’ re-render â†’ effect â†’ loop

Fix: deps array sahi do.

**3. Missing cleanup:**
useEffect(() => {
  window.addEventListener('resize', handler);
  // forgot cleanup â€” memory leak!
}, []);

Fix: return () => window.removeEventListener('resize', handler);

**React 18 â€” Strict Mode dev me effects double-run karta hai:**
Development mode me (Strict Mode on with), useEffect intentionally 2 baar chalta hai mount pe. Yeh bug nahi â€” React test karta hai ki aapka effect safely re-run ho sake. Agar cleanup proper hai, double run bhi theek hai. Production me ek hi baar chalega.

**useEffect vs useLayoutEffect:**
useEffect â€” render ke baad, browser paint ke baad async chalta hai. Default use karo.
useLayoutEffect â€” render ke baad, paint se pehle sync chalta hai. Layout measurements ke liye (getBoundingClientRect) warna flicker ho sakta hai. Rarely needed.

**Dependency array ke tips:**
1. **Exhaustive deps:** har variable jo effect me use hota hai, deps me hona chahiye. ESLint rule react-hooks/exhaustive-deps enforce karta hai.
2. **Objects/functions as deps:** har render pe naya reference hota hai â€” infinite loop trigger ho sakta hai. useMemo/useCallback se stable karo.
3. **Deps ko bypass mat karo:** "// eslint-disable" comment lagana usually wrong hai â€” refactor karo instead.

**Interview answer:**
"useEffect side effects (API calls, subscriptions, timers, DOM) handle karta hai â€” React render + commit ke baad chalta hai. Signature: callback, optional cleanup return, aur dependency array. Patterns: empty deps = mount only (componentDidMount), deps = jab change ho (componentDidUpdate), cleanup return = unmount ya pre-next-run cleanup. Common bugs: stale closures (deps bhoolna), infinite loops (state set karna without proper deps), aur cleanup bhoolna (memory leaks). React 18 Strict Mode dev me effects double-run karta hai â€” cleanup correctness test karne ke liye."`,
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
    difficulty: 'Hard',
    answer: `These three tools exist to avoid unnecessary work during renders.

useMemo caches a computed value between renders as long as its dependencies haven't changed. Use it for expensive computations â€” filtering a 10k-item list, building a derived map. Don't use it for every value; the bookkeeping itself has a cost.

useCallback caches a function reference between renders as long as its dependencies haven't changed. Its main purpose is to pass stable function props to memoized children so they don't re-render.

React.memo is a higher-order component that memoizes a component â€” it skips re-render if its props haven't changed by shallow comparison. Pair it with useMemo/useCallback when you have an expensive child that often receives the same data.

Rule of thumb: don't memoize preemptively. Profile first; apply where it actually saves meaningful work.`,
    hinglish: `Yeh 3 memoization tools React me performance optimize karne ke liye hain. Interview me frequently puche jate hain â€” khaas kar "difference" aur "kab kya use karein".

**Problem â€” unnecessary work during renders:**
Jab component re-render hota hai:
1. Function body phir se chalti hai.
2. Saare calculations phir hote hain.
3. Saare nested JSX re-create hote hain.
4. Child components bhi re-render hote hain (by default).

Chota component me yeh sab fast hai. Lekin heavy work hai to perf issue â€” slow UI, dropped frames.

**1. useMemo â€” value memoize karo:**
Expensive computation ka result cache. Dependencies same hain to cached value return.

const sortedList = useMemo(() => {
  return bigList.slice().sort((a, b) => a.name.localeCompare(b.name));
}, [bigList]);

Agar bigList same hai (reference se), sortedList compute nahi hoga â€” cached return.

**Kab use karo:**
- Heavy calculations (filter 10k items, sort, transform).
- Derived complex objects jo baad me dependencies me jate hain.
- React.memo-wrapped components ko stable object pass karne ke liye.

**Kab NOT use karo:**
- Simple primitive calculations (useMemo ka overhead bada hoga).
- Jo values har render pe change hoti hi hain.

**2. useCallback â€” function reference stable rakho:**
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

**3. React.memo â€” component memoize:**
Component ko wrap karo â€” props shallow equal hain to re-render skip.

const MemoChild = React.memo(Child);

Props shallow comparison hoti hai:
- Primitives (string, number, bool) â€” value compare.
- Objects/functions â€” reference compare.

Isliye parent ko stable references pass karne hote hain â€” isliye useMemo + useCallback important hain React.memo ke saath.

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
- MemoRow React.memo wrapped â€” stable props se re-render skip.

**Common misconceptions:**

1. **"Memoize karo hamesha":**
Memoization free nahi hai. Har render pe deps compare, previous value store â€” memory + CPU overhead. Simple cases me plain code faster hoga.

2. **"useCallback function execute nahi karta":**
useCallback function define time pe cache karta hai â€” call aap khud hi karte ho. useMemo value cache karta hai â€” function run karke.

3. **"Deep comparison hoti hai":**
NAHI. Shallow hi. Nested objects inside props â€” unki change detect nahi hogi bina custom comparison ke.

**Rule of thumb â€” pragmatic approach:**
1. **Measure first** â€” React DevTools Profiler se dekho actual bottleneck kahan hai.
2. **Expensive computations** â€” useMemo.
3. **Functions as props to memoized children** â€” useCallback.
4. **Frequently re-rendering components receiving same props** â€” React.memo.
5. **Rest** â€” plain code likho. Premature optimization kuch bhi fix nahi karti, bas code complicated karti hai.

**Dan Abramov ka advice:**
"You don't need to memoize everything. Most apps work fine without it. Reach for memoization when you have an actual performance problem, not preemptively."

**Interview answer:**
"Yeh teenon memoization tools unnecessary work avoid karne ke liye hain. useMemo value cache karta hai â€” expensive computations ke liye. useCallback function reference stable rakhta hai â€” memoized children ko pass karne ke liye. React.memo component ko wrap karta hai â€” props shallow equal hain to re-render skip. Teenon ka combination tab asli fayda deta hai jab dekh ke apply ho. Main rule: pehle React DevTools Profiler se measure karo, phir memoize karo â€” hi bookkeeping cost actual benefit se zyada ho sakti hai."`,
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
    difficulty: 'Medium',
    answer: `useRef returns a mutable ref object whose .current property persists across renders without causing re-renders when it changes.

Two main uses:

First, accessing a DOM node â€” pass the ref to the ref attribute of a JSX element, and React stores the actual DOM node in ref.current. This is how you focus an input, measure an element or integrate with a non-React library.

Second, keeping a value that should survive renders but isn't UI data â€” timer ids, previous values, instance variables. Since changing .current does not re-render, refs are perfect for "backchannel" state.

Important: don't read or write ref.current during render (except for lazy init); do it in effects or event handlers.`,
    hinglish: `useRef ek interesting hook hai. Lagta hai useState jaisa hai but behavior bilkul alag. Interview me confusion hoti hai iska use case samajhne me.

**useRef kya return karta hai:**
const ref = useRef(initialValue);

Yeh ek object return karta hai jiska structure:
{ current: initialValue }

Bas. Ek simple object with .current property.

**Zaroori difference â€” useRef vs useState:**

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

Jab React is input ko mount karta hai, inputRef.current me actual DOM node assign kar deta hai. Phir aap uspe DOM methods call kar sakte ho â€” focus(), scrollIntoView(), getBoundingClientRect().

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

Alternative to useState â€” "instance variable" pattern class components ki tarah.

**Previous value pattern:**
function PrevValue({ value }) {
  const prev = useRef();
  useEffect(() => { prev.current = value; }); // hamesha update
  return <div>Was: {prev.current}, Now: {value}</div>;
}

prev.current me previous render ki value milti hai â€” current render ne already compare kar li.

**Common beginner mistakes:**

**1. State ki jagah useRef use karna UI me:**
const nameRef = useRef('');
return <div>{nameRef.current}</div>;
Jab nameRef.current update ho, re-render nahi hoga â€” UI purani value show karega. useState chahiye.

**2. Render ke dauran ref read/write karna:**
function Buggy() {
  const ref = useRef(0);
  ref.current++; // DON'T â€” render body me side effect
  return <div>{ref.current}</div>;
}

Render pure hona chahiye. Ref updates effects me ya event handlers me karo.

**3. DOM ref access mount se pehle:**
function Early() {
  const ref = useRef();
  console.log(ref.current); // null â€” DOM abhi attached nahi
  return <div ref={ref}>...</div>;
}
Mount ke baad useEffect me access karo.

**forwardRef â€” ref ko child component ke andar DOM tak pass karna:**
Normal props me ref special hai â€” directly pass nahi hota. Custom component ko ref dena ho to:

const MyInput = React.forwardRef((props, ref) => (
  <input ref={ref} {...props} />
));

const ref = useRef();
<MyInput ref={ref} />

**useImperativeHandle â€” parent ko custom handle dena:**
Agar aap chahte ho parent component sirf specific methods access kare child ki:

const MyInput = React.forwardRef((props, ref) => {
  const innerRef = useRef();
  useImperativeHandle(ref, () => ({
    focus: () => innerRef.current.focus(),
    clear: () => innerRef.current.value = ''
  }));
  return <input ref={innerRef} />;
});

Rare use case â€” mostly React patterns ko break karta hai, careful use karo.

**Interview answer:**
"useRef ek mutable container return karta hai jiska .current property renders ke beech persist karta hai aur change hone par re-render NAHI triggers karta. 2 main uses: (1) DOM access â€” ref attribute me pass karo, mount ke baad ref.current me actual DOM node milega, uspe focus/scroll/measure jaise operations. (2) Non-rendering data â€” timer IDs, previous values, flags â€” state ki tarah per bina re-render trigger kiye. Render ke dauran ref access mat karo â€” effects ya event handlers me karo. forwardRef se custom components ko ref forward kar sakte ho."`,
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
    difficulty: 'Medium',
    answer: `Functional components express lifecycle through useEffect and related hooks.

The three key phases are:

Mount â€” the first render. Equivalent to componentDidMount. Use useEffect(fn, []) â€” runs once after the first commit.

Update â€” any re-render. Equivalent to componentDidUpdate. Use useEffect(fn, [deps]) â€” runs when deps change.

Unmount â€” the component is removed from the tree. Equivalent to componentWillUnmount. Return a cleanup function from useEffect.

For effects that must run synchronously after DOM mutations but before the browser paints â€” like measuring layout â€” use useLayoutEffect. For normal cases, useEffect is correct.

React also provides useInsertionEffect for CSS-in-JS libraries, but you'll rarely use it directly.`,
    hinglish: `Pehle class components me lifecycle methods the â€” componentDidMount, componentDidUpdate, componentWillUnmount, componentWillReceiveProps etc. Hooks aane ke baad yeh sab useEffect ke patterns me simplify ho gaye.

**Component lifecycle ke 3 phases:**

**1. Mount (component tree me add hua):**
Component pehli baar render ho raha hai. Initial data load, subscriptions setup, DOM manipulation jo sirf ek baar chahiye.

Class: componentDidMount()
Hook: useEffect(fn, []) â€” empty deps array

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
Component jaa raha hai. Cleanup â€” subscriptions cancel, timers clear, event listeners remove.

Class: componentWillUnmount()
Hook: useEffect ke return me cleanup function

useEffect(() => {
  const timer = setInterval(tick, 1000);
  return () => clearInterval(timer); // unmount pe chalega
}, []);

**Complete pattern â€” teenon ek useEffect me:**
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

**Class â†’ Hook mapping table:**

constructor â†’ useState/useRef initialization
componentDidMount â†’ useEffect(fn, [])
componentDidUpdate â†’ useEffect(fn, [deps])
componentWillUnmount â†’ useEffect cleanup return
shouldComponentUpdate â†’ React.memo (component wrap karo)
getDerivedStateFromProps â†’ directly derive during render
componentDidCatch â†’ still class-only (Error Boundary)

**useLayoutEffect â€” when needed:**
useEffect browser paint ke BAAD chalta hai (async).
useLayoutEffect browser paint ke PEHLE chalta hai (sync after DOM mutations).

Kab useLayoutEffect:
- DOM measurements (getBoundingClientRect) jisse state set kar rahe ho â€” warna flicker.
- Tooltips/popovers positioning.
- Scroll restoration.

Normal cases me useEffect hi correct hai â€” performance better.

**useInsertionEffect â€” mostly for libraries:**
CSS-in-JS libraries ke liye hai (styled-components, emotion). Styles inject karna hota hai DOM mutations se pehle. Normal apps me rarely use karte hain.

**Multiple effects â€” recommended pattern:**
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

Isse code zyada readable + maintainable hai â€” ek concern, ek effect.

**Real-world example â€” fetch + cleanup:**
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
"Functional components me lifecycle ko useEffect aur related hooks handle karte hain. Mount phase â€” useEffect with empty deps array (componentDidMount equivalent). Update phase â€” useEffect with specific deps. Unmount phase â€” useEffect ke return me cleanup function. Advantage: class me saari lifecycle logic alag methods me bikhri thi, hooks me har logical concern ka alag useEffect â€” concerns ek jagah grouped. Layout measurements (jisse state set karna ho) ke liye useLayoutEffect â€” paint se pehle sync chalta hai, warna flicker. Baaki cases me useEffect prefer karta hu â€” browser paint ko block nahi karta."`,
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
    difficulty: 'Medium',
    answer: `Controlled components store the form value in React state and update it via onChange. The DOM is just a reflection of state â€” "React is the source of truth". This gives you full control for validation, formatting (like phone number masks), conditional UI and testability.

Uncontrolled components let the DOM own the value. You read it when needed via a ref (ref.current.value). Simpler for very large forms with little interactivity, or when integrating with non-React form libraries.

For most apps I default to controlled components. For big forms, I reach for react-hook-form, which combines the ergonomics of uncontrolled inputs with the control of a React-managed form.`,
    hinglish: `Form inputs React me 2 tarah se handle hote hain. Interview me specifically yeh "controlled vs uncontrolled" pucha jata hai.

**Context â€” input ki value kaun manage karta hai:**
HTML form elements (input, textarea, select) naturally apna state hold karte hain â€” user type karta hai, DOM apne aap value update karta hai.
React me aap decide karte ho â€” React manage kare (controlled) ya DOM (uncontrolled).

**Controlled Components â€” React is source of truth:**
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
2. onChange fire â€” e.target.value aata hai.
3. setName se state update.
4. Component re-render â€” new state â†’ new value â†’ input updated.

React state hamesha DOM ke saath sync rehti hai. React "source of truth" hai.

**Controlled ke fayde:**
1. **Validation easy:**
if (email.length < 5) show error;

2. **Format/mask apply kar sakte ho:**
setPhone(formatPhone(e.target.value));
Users type "9876543210", display ban jata hai "(987) 654-3210".

3. **Conditional UI:**
Button disabled jab form invalid ho â€” state se derive karo.

4. **Dependent fields:**
Country change â†’ state badla â†’ cities update.

5. **Submit se pehle values React me already available:**
Direct send to API.

6. **Testing easier:**
State change karo, assertions karo â€” DOM touch nahi karna.

**Uncontrolled Components â€” DOM manages value:**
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
1. **Simple code** â€” no state, no onChange.
2. **Performance** â€” har keystroke pe re-render nahi.
3. **Bade forms me fast** â€” 100 fields with controlled would re-render frequently.
4. **File inputs** â€” <input type="file" /> hamesha uncontrolled (React can't set file value).
5. **Integration with non-React libraries** jo DOM pe directly kaam karti hain.

**Uncontrolled ke dard:**
1. Validation har keystroke pe nahi, submit pe.
2. Format/mask apply karna complex.
3. Dependent fields reactive nahi.

**defaultValue vs value:**
Controlled: value prop use karo.
Uncontrolled: defaultValue prop â€” sirf initial value set karta hai, baad me ignore.

Agar value prop do without onChange, React warning degi â€” "read-only input". Default value chahiye to defaultValue use karo.

**Sweet spot â€” react-hook-form:**
Modern bade forms me react-hook-form popular hai. Yeh basically uncontrolled approach use karta hai (performance ke liye), lekin React API provide karta hai (validation, errors, submit handling).

const { register, handleSubmit, formState: { errors } } = useForm();
<input {...register('email', { required: true })} />

Yeh internally refs use karta hai â€” minimal re-renders. Bade forms (10+ fields) me perceptibly fast.

**Formik â€” controlled alternative:**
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
React controlled â†’ uncontrolled warning deta hai. Default string me: value={name || ''}.

2. **Mutating objects in state:**
form.name = 'A'; setForm(form); // same reference â€” no re-render
Fix: setForm({...form, name: 'A'});

3. **Nested keys without spread:**
setForm({...form, address: {...form.address, city: 'X'}});

**When to use what:**
- Choti form (1-5 fields), validation chahiye â†’ Controlled.
- Form ko externally control karna hai (reset, set from URL) â†’ Controlled.
- File inputs â†’ Uncontrolled.
- Bada form (10+ fields), performance critical â†’ react-hook-form (uncontrolled internally).
- Simple "submit and forget" â†’ Uncontrolled.

**Interview answer:**
"Controlled components me input ki value React state me hoti hai aur onChange se update hoti hai â€” React source of truth hai. Fayde: validation, formatting, conditional UI, dependent fields sab easy. Uncontrolled me DOM apne aap value hold karta hai, ref se read karte ho jab chahiye â€” simple code, re-renders kam, bade forms me faster. Default main controlled prefer karta hu kyunki validation/formatting jyada powerful hoti hai. Bade complex forms ke liye react-hook-form use karta hu â€” woh internally uncontrolled hai performance ke liye, lekin React-friendly API deta hai register aur validation ke saath."`,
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
    difficulty: 'Medium',
    answer: `Lifting state up is the pattern where two or more sibling components need to share state, so you move that state up to their nearest common parent and pass it down as props, plus setter callbacks for the children to update it.

This keeps the data in one place â€” a single source of truth â€” and avoids duplicate, out-of-sync state across the tree.

If state needs to be shared across far-apart branches of the tree, lifting it to a common ancestor can cause prop drilling. In that case, Context API or a state library (Zustand, Redux) is the next step.`,
    hinglish: `"Lifting state up" React ka ek fundamental pattern hai. Jaise aap React sikhte ho, yeh problem aati hi hai â€” "mera 2 components ko same data chahiye, kya karoon?"

**Problem scenario:**
Imagine ek form hai jisme:
- SearchBox component â€” user type karta hai search query.
- ResultsList component â€” query ke basis pe filter karke items dikhata hai.

Dono siblings hain. SearchBox ki state me query hai. ResultsList ko query chahiye. Direct bhejne ka tareeka nahi â€” siblings communicate nahi kar sakte.

**React ka data flow rule:**
React me data hamesha parent â†’ child jata hai (unidirectional). Sibling â†’ sibling ya child â†’ parent direct nahi.

**Solution â€” Lifting state up:**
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

**Example â€” temperature converter (classic):**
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

**Prop drilling â€” jab lifting se dard hota hai:**
Agar component tree deep hai, aap state ko bahut upar le gaye, phir neeche tak props travel karte hain:

Parent (state here)
  â”œâ”€ Intermediate1 (passes props through)
  â”‚   â”œâ”€ Intermediate2 (passes through)
  â”‚   â”‚   â””â”€ Child (actually uses it)
  â””â”€ Intermediate3 (passes through, doesn't use)

Intermediate components ko woh props use nahi karne hain, bas pass karna hai. Code me noise hai. Isko "prop drilling" kehte hain.

**Prop drilling ke solutions:**

1. **Component composition:**
Children ke taur pe components pass karo â€” less drilling.

function Layout({ children }) {
  return <div className="layout">{children}</div>;
}
<Layout><HomePage /></Layout>

HomePage directly lega jo chahiye, Layout ko pata bhi nahi.

2. **Context API:**
Global values (theme, auth user) ke liye perfect. Prop drilling eliminate.

3. **State management library:**
Bada state ya frequently changing ho â€” Zustand, Redux Toolkit, Jotai.

4. **Server state library:**
Data server se aata hai? React Query / RTK Query â€” components direct hooks se read karte hain, no drilling.

**Trade-offs:**
Lifting state up fast aur simple hai 2-3 levels tak. Deep tree me context/state library better scale karti hai.

**Advanced â€” context composition:**
Context + reducer pattern for feature-local state:

const FormContext = createContext();
const [form, dispatch] = useReducer(reducer, initial);
<FormContext.Provider value={{ form, dispatch }}>
  <ComplexForm />
</FormContext.Provider>

Yeh medium-scale state manage karta hai bina external library ke.

**When NOT to lift:**
Agar ek hi component me data use ho raha hai, lift mat karo â€” unnecessary complexity. Local state (useState) perfect hai.

**Interview answer:**
"Lifting state up ek pattern hai jisme shared state ko un components ke nearest common parent me rakhte hain, phir props aur callbacks se share karte hain. Yeh single source of truth maintain karta hai aur siblings ke beech communication enable karta hai. Jab tree deep hoti hai aur prop drilling ka pain hota hai, Context API ya Zustand/Redux ka option lete hain. Composition patterns bhi drilling kam karte hain â€” components ko children ke taur pe pass karke jo direct consume karte hain. Ek source of truth React ka core principle hai â€” duplicated state bugs lata hai."`,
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
    difficulty: 'Medium',
    answer: `When you render a list with .map(), React needs a stable, unique identifier per item to track which item is which between renders. That identifier is the key prop.

With correct keys, when the list reorders, React knows items were moved and reuses their DOM; when an item is added or removed, React knows which single row to insert or delete.

Using the array index as a key often "works" but breaks when the list reorders, items are inserted in the middle, or filters remove items â€” React matches by position, so component state (like a focused input in a row) ends up on the wrong row.

Best practice: use a stable business id (user.id, item.uuid). Index as key is acceptable only for truly static, non-reordering lists.`,
    hinglish: `Keys list rendering ka subtle but critical concept hain. Beginners "warning silence" karne ke liye key dete hain â€” advanced developers samjhte hain kyun zaroori hai.

**Context â€” list rendering:**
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

**Example â€” index vs id key difference:**

Scenario: users = [{id: 1, name: 'A'}, {id: 2, name: 'B'}, {id: 3, name: 'C'}]

Har user ke paas ek checkbox hai (component state).

User checkbox 'B' pe click karta hai â€” checked. Ab 'A' ko remove karte hain.

New users = [{id: 2, name: 'B'}, {id: 3, name: 'C'}]

**With index as key:**
Old: [key=0: A], [key=1: B(checked)], [key=2: C]
New: [key=0: B], [key=1: C]

React dekhta hai:
- key=0 same hai â€” reuse. But content badla "A" to "B". Update label. CHECKBOX STATE STAYS (because same key).
- key=1 same â€” reuse. Label "B" to "C". Checkbox state wrong row pe!
- key=2 removed.

Result: B ka checked state ab A ki position pe reuse ho gaya, aur ab "B" label pe seemingly unchecked, but C ki position pe confused state.

**With id as key:**
Old: [key=1: A], [key=2: B(checked)], [key=3: C]
New: [key=2: B(checked)], [key=3: C]

React:
- key=1 missing â€” unmount A completely.
- key=2 still exists â€” reuse, state preserved. Checkbox still checked.
- key=3 still exists â€” reuse, state preserved.

Result: B's checked state travels correctly.

**Rules for good keys:**
1. **Unique within siblings** â€” same key 2 items ke beech nahi.
2. **Stable** â€” har render pe same item ko same key.
3. **Related to item identity** â€” business ID (user.id, item.uuid).
4. **Not random** â€” Math.random() galat, har render naya hoga.

**Index as key â€” kab theek hai:**
Sirf tab jab:
- List kabhi reorder nahi hogi.
- List me insertion/deletion nahi hogi (except end pe).
- Items me stateful children nahi hain.

Static display lists me theek, par agar form/state involved hai, index risky hai.

**Common key mistakes:**

1. **Math.random() as key:**
{items.map(it => <Item key={Math.random()} />)}
Har render pe naya key â†’ React saari items ko unmount + remount kar deta hai. Terrible performance aur state loss.

2. **Array index when order can change:**
{items.map((it, i) => <Item key={i} data={it} />)}
Reorder/filter ke saath bugs.

3. **Nested components me key missing:**
Sirf top-level mapped element pe hona chahiye, not inside.

4. **Key as prop access:**
function Item({ key, data }) { ... }
key prop React internal hai â€” child component ko pass nahi hoti. Alag prop se pass karo.

**Key fundamentals interview test:**
Interviewer common question: "Yeh code me bug kya hai?"
{todos.map((t, i) => <TodoItem key={i} todo={t} onDelete={...} />)}

Answer: "Index as key â€” todo delete karne pe baaki ke indexes shift ho jaayenge, React galat items ko reuse karega, internal state (like 'editing' flag) galat row pe aa sakti hai. Fix: todo ka unique ID use karo as key."

**Fragments with keys:**
Agar aapko list me multiple elements per item render karne hain:

{items.map(it => (
  <React.Fragment key={it.id}>
    <dt>{it.term}</dt>
    <dd>{it.description}</dd>
  </React.Fragment>
))}

Short syntax <> </> key support nahi karti â€” full Fragment use karo.

**Interview answer:**
"Keys React ko list items identify karne me madad karte hain reconciliation ke dauran â€” kaunsi item move hui, kaunsi new, kaunsi remove. Sahi keys ke saath insertion middle me O(1) hota hai; galat keys (jaise index) ke saath components reorder ke time state/DOM galat position pe reuse ho jata hai â€” classic bug where a checkbox state jumps to wrong row. Rule: business ka stable ID use karo (user.id, uuid). Index as key sirf truly static non-reordering lists me acceptable hai. Math.random() never â€” har render naya hoga aur saara state lose hoga."`,
    example: `// Good
{users.map((u) => <UserRow key={u.id} user={u} />)}

// Avoid when list can change
{users.map((u, i) => <UserRow key={i} user={u} />)}`,
  },

  {
    question: "Error boundaries",
    difficulty: 'Medium',
    answer: `An Error Boundary is a React component that catches JavaScript errors anywhere in its child tree, logs them, and displays a fallback UI instead of crashing the whole app.

Only class components can act as error boundaries â€” they implement static getDerivedStateFromError (to update state when an error happens) and componentDidCatch (to log details). Hooks don't yet have a native equivalent, so most apps use a small ErrorBoundary class or a library like react-error-boundary.

Error boundaries catch rendering errors, lifecycle errors and constructor errors in their descendants. They do NOT catch errors in event handlers, async code, SSR, or in the error boundary itself.

Pair boundaries with centralized logging (Sentry) so you see what actually failed in production.`,
    hinglish: `Error Boundaries production apps me essential hain. Bina inke ek chota sa bug pure app ko crash kar deta hai â€” white screen of death.

**Problem:**
React me agar koi component render ke dauran error throw karta hai (jaise user.name.toUpperCase() but user null hai), to pura component tree crash hota hai. User ko blank screen dikhta hai, error message bhi nahi.

**Solution â€” Error Boundary:**
Ek special component jo apne children me errors catch karta hai aur fallback UI dikhata hai â€” crash nahi hone deta.

**React try/catch kyun nahi?**
try/catch imperative code me kaam karti hai â€” synchronous flow. React render declarative hai â€” components JSX return karte hain, aap individual components ke render ko try/catch me wrap nahi kar sakte. Isliye React ne alag mechanism provide kiya.

**Error Boundary banane ke rules:**
Aaj bhi Error Boundary SIRF class component bana sakta hai (functional hooks version abhi Production-ready nahi). 2 specific methods implement karne hote hain:

**1. static getDerivedStateFromError(error):**
Jab child me error ho, yeh method chalta hai. Return karta hai naya state â€” usually { hasError: true }. Yeh state based rendering me fallback UI dikhane me use hota hai.

**2. componentDidCatch(error, errorInfo):**
Yeh method bhi error pe chalta hai â€” side effects ke liye (logging to Sentry, analytics).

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
Yeh important hai â€” interview me poocha jata hai:

1. **Event handlers me errors:**
onClick={() => { throw new Error() }} â€” error boundary nahi pakdegi.
Fix: Normal try/catch handler me.

2. **Async code (fetch, setTimeout):**
useEffect(() => { fetch('/bad'); }, []) â€” reject hua to boundary catch nahi karti.
Fix: try/catch in async function + state me error rakho + manually throw during render if needed.

3. **Server-side rendering (SSR):**
Server pe alag error handling.

4. **Errors inside error boundary itself:**
Agar fallback UI me bhi error â€” parent boundary chalegi (ya crash).

**Granular error boundaries:**
Pura app ek boundary me wrap karne ki jagah, specific sections me wrap karo â€” error ek section me ho to baaki app kaam karta rahe.

<ErrorBoundary fallback={<div>Nav crashed</div>}>
  <Navigation />
</ErrorBoundary>
<ErrorBoundary fallback={<div>Content failed</div>}>
  <MainContent />
</ErrorBoundary>
<ErrorBoundary fallback={<div>Sidebar failed</div>}>
  <Sidebar />
</ErrorBoundary>

Agar Nav crash hota hai, bas Nav fail dikhega â€” Content aur Sidebar kaam karte rahenge.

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

Also provides useErrorHandler() hook â€” async errors ko manually boundary me throw kar sakte ho.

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
Error ke baad user retry kar sake â€” state reset + re-mount.

5. **Development vs production:**
Dev me full stack trace dikhayega React overlay. Production me boundary ke fallback silently handle karegi.

**Interview answer:**
"Error Boundary ek special React class component hai jo apne child tree me rendering/lifecycle/constructor errors catch karta hai aur fallback UI dikhata hai â€” crash prevent karta hai. Implement karne ke liye getDerivedStateFromError (state update) aur componentDidCatch (logging) methods chahiye. Important: event handler errors, async code, SSR, aur boundary ke andar errors yeh catch NAHI karti â€” un ke liye try/catch ya global handlers use karne padte hain. Production me granular boundaries (feature-level) + Sentry logging + retry mechanism combine karta hu. Hooks version abhi React team ne nahi diya â€” react-error-boundary library tab tak clean API provide karti hai."`,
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
    difficulty: 'Medium',
    answer: `The Context API lets you pass values down the component tree without threading them through props at every level. You create a context with createContext, wrap your tree in Context.Provider with a value, and any descendant can read it with useContext.

Context is great for truly global-ish things â€” current theme, authenticated user, i18n locale.

Watch out: when a Context Provider's value changes, every consumer re-renders. If the value is a fresh object or function on each render, all consumers re-render on every parent render. Fix by memoizing the value with useMemo.

For large or frequently changing state, Context alone is not ideal â€” Zustand, Redux Toolkit or Jotai scale better because they slice subscriptions.`,
    hinglish: `Context API React ka built-in solution hai prop drilling ka. Interview me "when to use Context vs Redux" ka question bahut poocha jata hai.

**Problem jo solve karta hai:**
Imagine theme (dark/light) ko aapko pure app me chahiye:

Parent (theme state)
  â”œâ”€â”€ Header (theme use karta hai)
  â”œâ”€â”€ MainContent (pass through)
  â”‚   â”œâ”€â”€ Sidebar (pass through)
  â”‚   â”‚   â””â”€â”€ NestedButton (theme use karta hai)

Props se theme pass karoge to intermediate components ko pass-through karna padega â€” prop drilling. Hundreds of components me yeh tedious + error-prone.

**Context API ka solution:**
Context ek "wireless broadcast" hai â€” Provider value broadcast karta hai, koi bhi descendant useContext se receive karta hai. Beech wale components ko pata bhi nahi chalta.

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

Done â€” koi props drilling nahi, direct access.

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
1. **Theme** â€” dark/light mode across app.
2. **Authentication** â€” current user object.
3. **Localization/i18n** â€” selected language.
4. **App-wide config** â€” API endpoints, feature flags.
5. **Routing** â€” react-router internally uses context.

**Performance catch â€” har value change pe sab consumers re-render:**
Context ka ek BIG trap hai. Jab aap Provider ki value change karte ho, SAARE consumers re-render ho jate hain â€” chahe unhe us specific piece ki zaroorat ho ya nahi.

Example problem:
<ThemeContext.Provider value={{ theme, setTheme }}>
  {/* every render recreates the object {} */}
</ThemeContext.Provider>

Yahan {} har render me naya object hai. Even if theme same hai, consumers ko lagega "value changed" â€” sab re-render.

Fix 1 â€” useMemo:
const value = useMemo(() => ({ theme, setTheme }), [theme]);

Ab sirf theme change hone pe hi value change.

Fix 2 â€” alag Contexts:
Agar app me 10 alag concerns hain, ek giant context na banao. Alag contexts banao â€” ThemeContext, AuthContext, LocaleContext.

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

**Context + useReducer â€” mini Redux:**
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
value={{...}} without useMemo â†’ unnecessary re-renders.

2. **Context me frequently changing state:**
Mouse position, scroll position â€” every pixel movement re-render saari app. Use state library with selectors instead.

3. **One giant context:**
Saari global state ek context me â€” ek change se saari consumers affected.

4. **Default value galat:**
createContext(null) + bina Provider ke consume â€” undefined error.
Better: default value sensible do ya custom hook me safety check.

**Pattern â€” custom hook wrapper:**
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
"Context API React ka built-in prop drilling solution hai â€” ek Provider value broadcast karta hai aur koi bhi descendant useContext se seedha read kar sakta hai. Yeh low-frequency global values (theme, auth user, locale) ke liye perfect hai. Catch: Provider ki value change hone pe SAARE consumers re-render hote hain â€” slice subscription nahi hoti. Isliye value object ko useMemo se stable karna aur alag concerns ke liye alag contexts banana zaroori hai. Bade ya frequently changing state ke liye Zustand (lightweight) ya Redux Toolkit (structured + devtools) better scale karte hain. useReducer + Context se hum Redux ka mini version bhi bana sakte hain external library ke bina."`,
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
    difficulty: 'Medium',
    answer: `Prop drilling is when you pass a prop through several intermediate components that don't actually use it, just to get it to a deep child. It isn't automatically bad, but at scale it makes refactoring painful.

Fixes, in rough order of weight:

Component composition â€” pass children or render props so fewer things need drilling.

Context API â€” for a handful of truly global values (theme, auth user).

State libraries â€” Zustand for lightweight global state, Redux Toolkit for structured, debuggable state with devtools and time-travel.

Server state â€” if the drilled data comes from an API, React Query/TanStack Query or RTK Query owns it; components read it directly via hooks.`,
    hinglish: `Prop drilling React apps me common problem hai jaise codebase grow karti hai. Yeh samajhna zaroori hai â€” kaise detect karein, kaise fix karein.

**Prop drilling kya hai:**
Prop drilling tab hoti hai jab aap koi prop deep nested component tak pahunchana chahte ho, aur beech ke saare intermediate components ko woh prop pass karna padta hai â€” chahe woh use na karein.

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

Layout, Header, Nav â€” in teenon ko user prop drill karna padta hai, use nahi karte. Problems:
1. Boilerplate bahut hai.
2. Intermediate component ka API bloated.
3. Refactoring painful â€” ek prop add karna hai to 5 jagah change.
4. Types/documentation me noise.

**Prop drilling automatically bad nahi hai:**
2-3 levels ki drilling tolerable hai, especially agar relationship clear hai. Trouble tab hoti hai jab 4-5+ levels ya multiple props pass through hote hain.

**Solutions, badhte complexity ke order me:**

**1. Component Composition â€” simplest fix:**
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

Layout ko user ka pata nahi â€” bas children render karta hai. User prop seedha Profile tak pahunchi.

Yeh pattern power hai. Bahut log underuse karte hain.

**2. Context API â€” few global values ke liye:**
Theme, auth user, locale â€” jo app me globally chahiye.

const UserContext = createContext();

<UserContext.Provider value={user}>
  <Layout />
</UserContext.Provider>

function Profile() {
  const user = useContext(UserContext);
  return <h1>Hello, {user.name}</h1>;
}

Middle components me koi changes nahi.

**3. State Management Libraries â€” medium/large state:**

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

No Provider needed. Selective subscriptions â€” component sirf us slice ke liye re-render hoga.

**Redux Toolkit â€” bade apps me:**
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

**4. Server State Libraries â€” API data ke liye:**
Agar prop drilled data API se aa raha hai, usse state management library me rakhne ki need nahi. Server state libraries (React Query, RTK Query, SWR) components me directly hooks se read karne dete hain â€” cache karte hain, dedup karte hain.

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

**Decision framework â€” kaunsa use karein:**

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
Jaldi Redux mat uthao chhote app ke liye. "You might not need Redux" â€” Dan Abramov ka article famous hai. Simple drilling + composition ke saath shuru karo, grow hone pe libraries add karo.

**Common code smell indicators:**
- Component me 6+ props jo use nahi hote.
- "Why do I need to change 5 files for one prop?"
- Intermediate component types becoming massive.
- Adding new prop drilling 4+ levels.

**Interview answer:**
"Prop drilling tab hoti hai jab prop ko kai levels through pass karna padta hai jab intermediate components usse use nahi karte. Agar 2-3 levels hain, usually acceptable hai. Zyada gehrai me solutions: pehle component composition â€” children pass karo warna consumer directly render karo. Phir Context API few global values ke liye (theme, auth). Medium state ke liye Zustand, bade apps me Redux Toolkit. Server/API data ke liye React Query ya RTK Query â€” components directly hooks se read karte hain bina drilling ke. Real apps me aksar yeh sab combine hote hain â€” Context for theme, Zustand for feature state, React Query for server state."`,
  },

  {
    question: "Custom hooks",
    difficulty: 'Medium',
    answer: `Custom hooks are a way to extract and reuse stateful logic between components. They are plain functions whose name starts with "use" and which may call other hooks internally.

Examples: useDebounce for debounced values, useFetch for data loading, useOnClickOutside, useLocalStorage, useForm.

Rules of hooks apply â€” call them at the top level of a function component or another hook, never inside loops or conditions.

A custom hook returns anything â€” a value, an object, a tuple. The caller controls naming in its destructure.

Custom hooks replaced many higher-order component and render prop patterns from the pre-hooks era.`,
    hinglish: `Custom hooks React ki ek powerful feature hain â€” logic reuse karne ka clean tareeka. Pehle HOCs aur render props use karte the, hooks ne woh sab simple kar diya.

**Custom hook kya hai:**
Simple definition â€” ek JavaScript function jo:
1. Naam "use" se start hoti hai (naming convention hai, not syntax).
2. Andar built-in hooks call kar sakta hai (useState, useEffect etc.).
3. Kuch bhi return kar sakta hai â€” value, object, array.

Technically yeh regular function hai â€” React ki kuch special syntax nahi. Bas naming convention aur hooks ke rules follow karte hain.

**Example â€” useDebounce:**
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

Debounce logic ab kisi bhi component me ek line me â€” useDebounce(value, delay).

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

**Rules of Hooks â€” custom hooks pe bhi lagti hain:**
1. Top-level only â€” loop, condition, nested function me nahi.
2. Sirf React components ya custom hooks me use.

**Hook composition:**
Custom hooks aapas me use kar sakte hain:

function useUserWithPosts(userId) {
  const user = useFetch('/users/' + userId);
  const posts = useFetch('/users/' + userId + '/posts');
  return { user, posts };
}

**Custom hook vs utility function â€” kab kya:**
- Utility function: koi hooks use nahi karte, just logic. Pure JS.
- Custom hook: internal state/effects hain â€” React features use karte hain.

Agar aapke function me useState, useEffect, useRef, useContext ya koi aur hook hai â†’ custom hook.
Agar bas data transformation hai â†’ regular function.

**Custom hook ne kya replace kiya:**

**Pre-hooks era â€” HOCs:**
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

HOC ke drawbacks the â€” wrapper hell, props name collisions, types complex. Custom hook saaf, direct, typed well.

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
1. **Logic reuse across components** â€” same hook multiple components me.
2. **Separation of concerns** â€” logic alag, UI alag.
3. **Testability** â€” hook ko alag se test kar sakte ho (renderHook from testing-library).
4. **Readability** â€” Component code smaller, logic descriptive hook names se clear.

**Naming:**
Hamesha "use" prefix mandatory hai â€” React ESLint rule rely karta hai isi pe. useX, useY. Non-use naming se ESLint confused ho jayegi, hooks rules check nahi karegi.

**Common libraries ne jo hooks diye hain:**
- react-use â€” 100+ pre-built hooks.
- usehooks-ts â€” TypeScript-first.
- @mantine/hooks â€” comprehensive collection.
- @uidotdev/usehooks â€” Josh Comeau se.

**Interview answer:**
"Custom hooks JavaScript functions hain jo 'use' prefix se start hote hain aur andar React hooks call kar sakte hain â€” stateful logic reuse karne ka clean tareeka. Jaise useDebounce, useFetch, useLocalStorage, useOnClickOutside â€” common patterns ko ek jagah encapsulate karte hain. Rules of hooks custom hooks pe bhi lagti hain â€” top-level call, components/hooks se hi. Hooks aane ke baad HOC aur render-prop patterns ki zaroorat kam ho gayi â€” custom hooks shorter, type-safe, wrapper hell nahi. Project me common pattern repeat ho raha ho (debounce, localStorage, outside click), usse custom hook bana lo â€” code DRY aur self-documenting ho jata hai."`,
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
    difficulty: 'Hard',
    answer: `Code splitting breaks your bundle into smaller chunks that load on demand. React.lazy makes it trivial for route-level and modal-level splits.

React.lazy takes a function returning a dynamic import and returns a component that resolves lazily. You must render it inside a Suspense boundary which provides a fallback UI while the chunk loads.

Combined with route-based splitting, this dramatically reduces initial JS size â€” the user only downloads code for the page they visit first, and subsequent routes stream in on navigation.

For data fetching, React 18's Suspense also supports data-fetching integrations (React Query, Relay) with a fallback until data is ready.`,
    hinglish: `Modern web apps me bundle size growing problem hai. Agar aapka pura app ek huge JS file me hai, initial load slow hoga. Code splitting isi ka solution hai.

**Problem â€” large initial bundle:**
Imagine aapka React app 3 MB JS bundle hai. User home page kholta hai â€” jo ki bas 20% code use karti hai â€” par browser pura 3 MB download karta hai. Baaki 2.4 MB abhi ke liye useless, lekin download aur parse hone me time lagta hai.

Sabse bura on mobile 3G â€” initial load me 10-15 seconds. User leave kar deta hai.

**Code splitting ka concept:**
Bundle ko chhote "chunks" me divide karo. Zaroorat ke time pe load karo.
Jaise:
- Initial: sirf home page ka code (200 KB).
- User admin page pe gaya â†’ admin chunk load (500 KB).
- User reports dekhne gaya â†’ reports chunk load (300 KB).

Total downloaded code same ho sakta hai, lekin spread over time + only what's needed.

**Dynamic import â€” JavaScript ka foundation:**
ES2020 me import() function aaya â€” Promise return karta hai jo module resolve hone pe fulfill hoti hai.

// Static import â€” bundle me included hamesha
import { heavy } from './heavy.js';

// Dynamic import â€” on demand, separate chunk
const module = await import('./heavy.js');

Bundlers (Webpack, Vite) dynamic import ko dekh ke automatically chunk banate hain.

**React.lazy â€” components ke liye:**
React.lazy function dynamic import ko React component me wrap karta hai:

const HeavyPage = React.lazy(() => import('./HeavyPage'));

Ab HeavyPage ek lazy component hai. Render hone ke time pe chunk download hoga.

**Suspense boundary â€” loading state handle karta hai:**
Lazy component ko Suspense me wrap karna mandatory hai â€” kyunki component ka code abhi load ho raha hai, meanwhile kuch dikhana hai.

<Suspense fallback={<Spinner />}>
  <HeavyPage />
</Suspense>

fallback â€” jab tak component load nahi hota, yeh render hota hai (usually spinner, skeleton).

**Route-based splitting â€” most common pattern:**
Routes split karna sabse high impact hai â€” user ek time me ek page pe hota hai.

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

Ab initial bundle me sirf Home ka code. User Reports navigate karega to Reports chunk download hoga â€” baaki routes bhi on-demand.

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

**Named exports â€” thoda extra work:**
React.lazy default exports hi expect karti hai. Named export ko wrap karna padta hai:

const SomeComponent = React.lazy(() =>
  import('./module').then(mod => ({ default: mod.SomeComponent }))
);

**Prefetching â€” before user needs it:**
User button hover kiya â€” load chunk abhi, click se pehle:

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

Data ready na ho to Suspense fallback show karta hai â€” no manual loading state handling.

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

Yeh dikhate hain kaun sa library kitna space le raha hai â€” removal ya split karne ke decisions.

**Performance tips:**
1. **Don't over-split:** Har chhoti thing split karne se overhead. Logical boundaries pick karo.
2. **Preload critical routes:** Home â†’ Dashboard common path. Dashboard chunk preload karo while user is on Home.
3. **Vendor splitting:** Third-party libraries ko alag chunks me rakho â€” long-term caching benefit.
4. **Compression:** gzip/brotli har chunk pe â€” significant size reduction.

**Interview answer:**
"Code splitting large bundle ko smaller chunks me divide karne ki technique hai â€” zaroorat ke time load. React.lazy function dynamic import() ko React component me wrap karta hai, aur Suspense boundary fallback UI deti hai jab tak chunk load ho raha hai. Sabse high-impact route-level splitting hai â€” initial bundle chhota, navigation pe chunks stream. Bade modals, charts jo rarely open hote hain unhe bhi split karte hain. React 18 me Suspense data fetching bhi support karta hai React Query jaisi libraries ke saath â€” manual loading state handling kam ho jati hai. Nested Suspense boundaries se progressive rendering kar sakte hain jahan har section apna skeleton dikhata hai alag se load hote hue."`,
    example: `const Reports = React.lazy(() => import('./Reports'));

function App() {
  return (
    <React.Suspense fallback={<p>Loadingâ€¦</p>}>
      <Reports />
    </React.Suspense>
  );
}`,
  },

  {
    question: "Higher-Order Components (HOC)",
    difficulty: 'Hard',
    answer: `A Higher-Order Component is a function that takes a component and returns a new component with additional behaviour. Before hooks, it was the main way to share logic â€” withAuth, withTheme, withRouter.

Benefits: composable, cross-cutting concerns in one place.

Pitfalls: wrapper hell (many layers in devtools), prop name collisions, confusing types with TypeScript.

Today, custom hooks handle most of what HOCs used to do with less boilerplate. HOCs still show up in libraries (connect from react-redux, with-translation).`,
    hinglish: `HOC â€” Higher-Order Component â€” pre-hooks era ka main reuse pattern tha. Aaj kal kam dikhta hai but legacy codebases aur library APIs me abhi bhi relevant hai. Interview me samajhna zaroori hai.

**HOC kya hai:**
HOC ek function hai jo ek component accept karta hai aur ek naya enhanced component return karta hai with additional functionality.

Simple formula:
const EnhancedComponent = higherOrderComponent(WrappedComponent);

Yeh "Higher-Order Function" ka React version hai â€” JavaScript me functions jo functions ko argument lete ya return karte hain. Component basically function hai React me, so "higher-order component" similar concept.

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

**Classic HOCs â€” pre-hooks era:**

1. **withAuth** â€” authentication check wrap karta tha.
2. **withTheme** â€” theme context inject karta tha.
3. **withRouter** â€” react-router v5 me route props inject.
4. **connect** (react-redux) â€” Redux state ko props me inject.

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
1. **Logic reuse** â€” same logic kai components me without duplication.
2. **Cross-cutting concerns** â€” auth, logging, analytics ko components se decouple.
3. **Composition** â€” multiple HOCs chain kar sakte ho: withAuth(withTheme(withLog(Dashboard))).

**HOC ke problems:**

**1. Wrapper Hell:**
DevTools me component tree deeply nested dikhti hai:
<withAuth(withTheme(withLog(withAnalytics(Dashboard))))>
Debugging nightmare.

**2. Props Collision:**
Agar 2 HOCs same prop name inject karte hain, collision hoti hai â€” second wins, first lost.

**3. Static methods lost:**
WrappedComponent ke static methods HOC return me lose ho jaate hain.
Fix: hoist-non-react-statics library.

**4. Ref forwarding issues:**
Default HOC ref ko forward nahi karta.
Fix: React.forwardRef inside HOC.

**5. TypeScript typing complex:**
Generic HOC types likhne me struggle.

**6. Implicit props:**
Child ko kahan se props mile confusing â€” HOC se? Parent se? Hard to trace.

**Hooks ne kyun replace kiya:**
Hooks aane ke baad most HOC use cases custom hooks se cover ho gaye â€” cleaner, flatter, type-safer.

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
Redirect, portal wrapping â€” hook se achieve karna tricky.

4. **Legacy class component codebases:**
Jab hooks introduce nahi kar sakte.

**Modern alternative patterns:**

**1. Custom hooks (preferred):**
As discussed â€” same logic, cleaner API.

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
Actually React.memo is a HOC â€” ek component le, memoized version de.

**Writing a proper HOC â€” checklist:**
1. Component naming â€” WrappedComponent ka name preserve for DevTools:
WrapperComponent.displayName = \`withAuth(\${WrappedComponent.displayName || WrappedComponent.name})\`;

2. Props passthrough â€” original props forward karo spread se.

3. Static methods â€” hoist-non-react-statics use karo.

4. Refs â€” React.forwardRef se handle karo.

5. TypeScript â€” generics for input/output types.

**Example â€” well-written HOC:**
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
"HOC ek function hai jo component accept karta hai aur enhanced version return karta hai â€” pre-hooks era me logic reuse ka main pattern tha, jaise withAuth, withTheme, connect. Fayde: cross-cutting concerns decouple. Dard: devtools me wrapper hell, props name collision, static methods lose, ref forwarding karna padta hai, TypeScript typing complex. Hooks ne most HOC use cases replace kar diye â€” custom hooks flatter, type-safer, explicit. Modern code me HOC rarely likhta hu â€” custom hooks + composition prefer karta hu. But connect, withRouter jaise library APIs me HOC pattern abhi bhi dikhta hai aur maintenance ke liye samajhna zaroori hai."`,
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
    difficulty: 'Hard',
    answer: `React's reconciliation algorithm decides how to update the DOM based on two trees (previous and next virtual DOM).

Rules:
If two elements have different types, React destroys the old subtree and builds a new one. This is why swapping <div> for <span> throws away all descendant state.

If types match, React reuses the DOM node and only updates attributes. Children are reconciled recursively.

For children lists, React matches by key. With stable keys, insertion in the middle is O(1); without keys, React falls back to index matching, which causes unnecessary unmount/remount of components when items shift.

Understanding this unlocks performance thinking â€” avoid changing element types around state-heavy children, give stable keys, and keep component tree depth sensible.`,
    hinglish: `Reconciliation React ka asal engine hai â€” Virtual DOM diffing ka algorithm. Deep samajhna optional hai but interview me senior roles me puch leta hai. Yeh samjhne se aap better performance decisions le sakte ho.

**Context recap:**
Jab state ya props change hoti hain, React component ko re-render karta hai. Yeh naya Virtual DOM produce karta hai. Phir purane VDOM se compare karke actual DOM pe minimal changes apply karta hai. Yeh compare + apply ka process "reconciliation" hai.

**General tree diffing problem:**
Computer science me ek general algorithm hai tree edit distance â€” O(n^3) complexity hai (n = number of nodes). Bada tree hone pe practically impossible.

React ne 2 realistic assumptions banayi based on how UIs typically change, aur complexity O(n) tak le aayi â€” significantly fast.

**Assumption 1: Different types = different trees:**
Agar parent node 2 render ke beech different type ka hai (<div> vs <span>), React ne decide kiya ki subtree completely replace kar denge â€” recursive diff nahi.

Why: UI me yeh assumption usually hoti hai. Agar aapne <div> ko <span> me badla, probably aap intentionally pura layout badalna chahte ho. Children ka old-to-new mapping unpredictable hoga.

Impact: Agar aap frequently element types swap karte ho state-heavy children ke paas, uski saari state (and uske children) destroy ho jati hai har swap pe.

Example problem:
function BadToggle({ show }) {
  return show ? <div><Input /></div> : <span><Input /></span>;
}

Yahan Input ke andar type karne wala user, toggle pe saari text lose kar dega â€” kyunki <div> vs <span> ne full subtree rebuild karai.

Fix: Same type use karo, styling differently karo.
return <div className={show ? 'block' : 'inline'}><Input /></div>;

**Assumption 2: Same type = reuse, diff attributes:**
Agar parent ka type same hai, React DOM node reuse karta hai aur sirf attributes update karta hai jo badli hain. Children ko recursively diff karta hai.

Example:
Before: <div className="old" title="A"><p>Hi</p></div>
After:  <div className="new" title="A"><p>Hello</p></div>

React:
- div reuse kare, className "old" â†’ "new" update kare.
- title same hai, skip.
- p reuse kare, text "Hi" â†’ "Hello" update kare.

**Children list reconciliation â€” keys ki asli story:**
Lists me sabse tricky case. React ko decide karna hai:
- Konsa element naya hai?
- Konsa remove hua?
- Konsa move hua?

**Without keys â€” React ne index use karta hai:**
Before: [A, B, C]
After: [A, B, C, D]

React matches by index:
- index 0: A â†’ A (same)
- index 1: B â†’ B (same)
- index 2: C â†’ C (same)
- index 3: nothing â†’ D (new, mount)

Theek kaam karta hai add at end me. Problem tab aati hai jab reorder/insert in middle:

Before: [A, B, C]
After: [D, A, B, C]

React matches by index:
- index 0: A â†’ D (replace)
- index 1: B â†’ A (replace)
- index 2: C â†’ B (replace)
- index 3: nothing â†’ C (new)

Har position pe replace â€” bahut extra work! Aur agar components me state hai, state jumbled ho jaati hai.

**With proper keys:**
Before: [A(key=1), B(key=2), C(key=3)]
After: [D(key=4), A(key=1), B(key=2), C(key=3)]

React matches by key:
- key=1 still exists â€” reuse A.
- key=2 still exists â€” reuse B.
- key=3 still exists â€” reuse C.
- key=4 new â€” mount D.

Just one mount â€” efficient + state preserved.

**Fiber architecture (React 16+):**
Original reconciliation synchronous tha â€” bada tree ho to UI lag hoti thi.
Fiber ne reconciliation ko interruptible banaya:
- Work ko chhote "fibers" me split karo.
- Priority-based scheduling â€” high priority (user input) interrupt kar sakti hai low priority (heavy render).
- Multiple frames me spread.
- Concurrent rendering ka foundation.

React 18 ke useTransition, useDeferredValue â€” Fiber ki power expose karte hain developers ke liye.

**Performance implications â€” practical takeaways:**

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
Har render naya reference â†’ props change detect â†’ re-render. useMemo/useCallback use karo.

**Interview answer:**
"Reconciliation React ka algorithm hai jo naye aur purane Virtual DOM trees compare karke decide karta hai konse DOM operations karne hain. General tree diff O(n^3) hota hai, lekin React 2 heuristics use karke O(n) achieve karta hai: (1) Agar element types different hain, pura subtree destroy karke rebuild â€” isliye same state-heavy children ke paas element types flip karna avoid karo, warna state lose hoti hai. (2) Same type = DOM node reuse, attributes update, children recursive. Lists me key prop se items identify hote hain â€” stable keys ke saath insert/move O(1), index fallback me reorder pe state galat position pe jump karti hai. React 16 me Fiber architecture reconciliation ko interruptible banaya â€” concurrent rendering, priority-based scheduling possible hui â€” React 18 ka useTransition isi ko expose karta hai."`,
  },

  {
    question: "Strict Mode in React",
    difficulty: 'Medium',
    answer: `React.StrictMode is a development-only wrapper that enables extra checks and warnings for its descendants. It does not render anything visible and has no effect in production builds.

Behaviours in Strict Mode:
Warns about unsafe lifecycle methods and legacy string refs.
Detects accidental side effects by double-invoking functions like constructors, state initialisers and effects in development.
Helps you surface bugs related to missing cleanup or unexpected re-renders.

The double-invocation in dev is surprising the first time â€” you see console logs twice. That's intentional, so you write effects that are safe to run twice.`,
    hinglish: `StrictMode React ka dev-time helper hai â€” bugs catch karne ke liye. Initially confusing lagta hai ("mera code 2 baar kyun chal raha hai?!") but samajh me aane ke baad bahut useful tool hai.

**StrictMode kya hai:**
<React.StrictMode> ek special component hai jo apne descendants ko extra checks aur warnings ke saath run karta hai. Production build me yeh component kuch nahi karta â€” kewal development me active hota hai.

**Setup:**
Common pattern â€” pure app ko wrap karte hain:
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
<div ref="myRef" /> â€” old pattern. useRef ya callback refs use karo.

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
Agar useEffect(() => console.log('mount'), []) hai, dev me aapko "mount" DO BAAR dikhega. Yeh ghabrane ki baat nahi â€” production me ek hi baar chalega.

**Common surprises:**

**1. API duplicate calls in dev:**
useEffect(() => fetch('/api'), []) â€” dev me 2 fetches! Production me 1.
Fix with cleanup:
useEffect(() => {
  const controller = new AbortController();
  fetch('/api', { signal: controller.signal });
  return () => controller.abort();
}, []);

**2. Subscriptions duplicated:**
WebSocket connect + disconnect + connect dekhega dev me. Cleanup proper se handle.

**3. State changes doubled:**
Agar initial state me function pass kiya jo heavy compute karti hai, yeh 2 baar chalegi dev me. Theek hai â€” useState result cached, bas confuse na ho.

**4. Setters called inside render:**
Render me state update karne pe infinite loop â€” StrictMode dev me yeh jaldi pakad leta hai.

**Why "2 times" is good:**
Imagine aapne useEffect likha jo subscription create karta hai but cleanup bhool gaye:
useEffect(() => { ws.connect(); }, []);

Production me ek baar connect hoga, user navigate karega dusre page pe, phir wapas aayega â€” abhi bhi purani connection dangling hai + nayi bhi. Memory leak.

StrictMode dev me yeh double-run karke highlight kar deta hai â€” aapko 2 connections dikhenge, aap pakad loge aur cleanup likhoge.

**Agar mera code 2 baar chalne me break hota hai?**
Toh code buggy hai. Fix karo:
- Side effects me cleanup return karo.
- Idempotent operations likho.
- State me initial computation functions pass karo (lazy init).

**Critical gotcha â€” non-pure render:**
StrictMode dev me component function 2 baar chalata hai to test karne ke liye ki render pure hai. Agar render me side effects hain (counter.current++ ya external array push), bugs double-visible honge.

Example of bad code:
function Counter() {
  const idRef = useRef(0);
  idRef.current++; // SIDE EFFECT IN RENDER!
  return <div>{idRef.current}</div>;
}

Dev me counter 1 pe start karne ki jagah 2 pe hoga â€” StrictMode pakad lega yeh render impure hai.

Fix: effects me karo:
useEffect(() => { idRef.current++; }, [whatever]);

**Granular StrictMode:**
Pure app ko wrap karna zaroori nahi â€” specific sections pe bhi lagao agar aap testing kar rahe ho nayi feature:
<StrictMode>
  <ExperimentalFeature />
</StrictMode>

**Next.js aur frameworks me:**
Next.js app directory default me StrictMode enabled rakhta hai. Pages Router me config se. CRA bhi by default enable karta hai (next template me).

**Production me koi asar nahi:**
Build me StrictMode no-op hoti hai. Isliye isse enable rakhne me loss nahi.

**Interview answer:**
"React.StrictMode ek development-only wrapper hai jo descendants me extra checks run karta hai aur accidental bugs catch karta hai â€” production me koi effect nahi. Kya karta hai: unsafe lifecycle methods ki warnings, deprecated APIs ki warnings, aur sabse important â€” development me render functions, state initializers, aur React 18 me effects + cleanup ko 2 baar invoke karta hai intentionally. Yeh future concurrent features ke liye tayyari hai aur present bugs expose karta hai â€” jaise missing useEffect cleanup, impure render functions, ya side effects in render body. Dev me console logs double dikhne par ghabrao mat â€” yeh behavior hai, aur agar aapka code 2 baar safely nahi chal sakta to usmein bug hai jo fix karna chahiye."`,
    example: `<React.StrictMode>
  <App />
</React.StrictMode>`,
  },

  {
    question: "React performance optimization",
    difficulty: 'Hard',
    answer: `A pragmatic optimization checklist:

Measure first â€” React DevTools Profiler shows which components re-render and how long they take. Chrome Performance tab gives frame-level details.

Reduce re-renders â€” stable keys, memoize heavy children with React.memo, memoize function props with useCallback, memoize derived data with useMemo. Lift state as low as possible so only affected branches re-render.

Reduce bundle size â€” code-split routes and modals with React.lazy, replace heavy libs, analyze with webpack-bundle-analyzer/vite-plugin-visualizer.

Virtualize long lists â€” react-window / react-virtualized render only visible rows.

Server state â€” use React Query or RTK Query to avoid overfetching and to cache.

Avoid large synchronous computations in render â€” move them into a web worker or useMemo once.

Use useTransition / useDeferredValue in React 18 to mark non-urgent updates and keep the UI responsive.`,
    hinglish: `React performance optimization ek badi topic hai. Interview me frequently puchte hain aur real projects me bhi critical skill hai. Yeh pragmatic checklist hai jo aapko slow React app ko fast karne me madad karega.

**Golden rule â€” measure before optimizing:**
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
Automated audit â€” initial load, bundle size, Core Web Vitals.

**Step 2: Re-renders kam karo:**

**Common causes of unnecessary re-renders:**
- Parent re-renders â†’ sab children re-render (default).
- Context value change â†’ sab consumers re-render.
- State change â€” even if visible UI same.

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
Smaller components â†’ smaller re-render scope.

7. **Avoid inline objects/arrays in JSX:**
<Child data={{ id: 1 }} /> â€” har render me naya object.
Fix: Memoize ya constant extract.

**Step 3: Bundle size optimize karo:**

**Code splitting:**
React.lazy + Suspense. Routes aur bade modals split.

**Analyze bundle:**
webpack-bundle-analyzer / vite-plugin-visualizer â€” kya actually bundle me hai.

**Replace heavy libraries:**
moment.js (300KB) â†’ date-fns (modular) ya dayjs (2KB).
lodash full â†’ lodash/function or individual imports.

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
Server pe gzip/brotli â€” significant size reduction.

**Step 4: Long lists virtualize karo:**

Agar 1000+ items render kar rahe ho, DOM me 1000+ nodes slow hai.

react-window / react-virtualized / @tanstack/react-virtual â€” sirf visible items render karte hain + buffer.

import { FixedSizeList } from 'react-window';

<FixedSizeList height={500} itemCount={items.length} itemSize={50} width="100%">
  {({ index, style }) => <div style={style}>{items[index].name}</div>}
</FixedSizeList>

1000 items hone pe bhi DOM me ~15 nodes.

**Step 5: Server state manage karo properly:**

React Query / TanStack Query / SWR / RTK Query:
- Automatic caching â€” same URL cache hit.
- Request deduplication â€” same time 2 components same data mango to ek request.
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
Non-urgent state updates mark karo â€” React unhe interrupt kar sakti hai urgent updates ke liye.

const [isPending, startTransition] = useTransition();

function handleSearch(query) {
  setQuery(query); // urgent â€” input responsive
  startTransition(() => {
    setFilteredList(filterHeavy(query)); // non-urgent â€” can be deferred
  });
}

**useDeferredValue:**
Similar concept, value-based:
const deferredQuery = useDeferredValue(query);
// deferredQuery slow follower hai query ka â€” render me usse use karo

Dono user input responsive rakhte hain while heavy work background me.

**Step 8: Image aur assets:**

- Lazy load images (loading="lazy").
- Modern formats (WebP, AVIF).
- Responsive images (srcset).
- Next/Image component in Next.js â€” automatic optimization.
- SVG icons instead of icon fonts.

**Step 9: Network:**

- HTTP/2 or HTTP/3.
- CDN for static assets.
- Preload critical resources.
- Prefetch likely next-page resources.
- Service workers for offline/caching.

**Step 10: Rendering strategies:**

**CSR (Client-Side Rendering):**
Pure React app â€” slow first paint, fast navigation. Good for authenticated apps.

**SSR (Server-Side Rendering):**
Next.js, Remix â€” fast first paint, SEO-friendly. Good for content sites.

**SSG (Static Site Generation):**
Build time pe HTML â€” fastest. Good for docs, blogs.

**ISR (Incremental Static Regeneration):**
SSG + revalidation â€” Next.js.

**Common anti-patterns to avoid:**

1. **Memoizing everything:**
React.memo + useMemo + useCallback har jagah â€” unnecessary overhead.

2. **Using Context for frequently changing state:**
Mouse position, scroll position in Context â†’ saari app re-renders. Use state library with selectors.

3. **Rendering too much upfront:**
Hidden tabs ka content bhi mount hai â€” lazy load.

4. **Fetching inefficiently:**
N+1 queries, over-fetching, waterfalls â€” batch queries, parallel load.

5. **Giant single components:**
Hard to optimize, big re-render scope.

**Interview answer:**
"Performance optimization ka order: pehle React DevTools Profiler se measure karo, bottleneck identify karo, phir targeted fixes apply karo. Common areas: (1) Reduce re-renders â€” stable keys, React.memo for pure components, useCallback for function props, useMemo for expensive derived data, state ko jitna neeche possible rakho. (2) Bundle size â€” code splitting with React.lazy, replace heavy libs (moment â†’ dayjs), tree-shaking imports, compression. (3) Long lists â€” virtualize with react-window. (4) Server state â€” React Query/RTK Query cache aur dedupe karte hain. (5) Heavy compute â€” Web Workers ya precompute. (6) React 18 concurrent features â€” useTransition aur useDeferredValue non-urgent updates ko low priority dete hain, UI responsive rehta hai. Rule: measure first, optimize second â€” premature optimization code complicated banata hai bina real benefit ke."`,
  },

  {
    question: "Rules of Hooks",
    difficulty: 'Medium',
    answer: `Hooks must be called in a consistent order on every render so React can associate each call with the right state slot. Two simple rules enforce this:

Only call hooks at the top level â€” not inside loops, conditions, or nested functions. Calling them conditionally would break the order and break state.

Only call hooks from React function components or from custom hooks. Regular JavaScript functions should not use hooks.

ESLint's react-hooks/rules-of-hooks and react-hooks/exhaustive-deps catch most mistakes automatically. If you ever "need" to break a rule, the real fix is to restructure â€” often by moving the condition inside the hook body, or by writing a custom hook.`,
    hinglish: `Rules of Hooks 2 simple rules hain lekin interview me frequently puche jate hain â€” kyunki behind-the-scenes mechanism explain karna aata hai aur bugs avoid karne me help karte hain.

**Pehle context â€” hooks kaise kaam karte hain internally:**
React component ke har render pe, hooks ko ek specific order me call karta hai. React internally ek list rakhti hai har component ke hooks ki â€” first useState, second useEffect, third useRef etc. Yeh "hook order" state slots ko identify karta hai.

Agar aap conditionally hooks call karoge, order change ho jaega, aur React galat slots pe values map kar dega â€” silent bugs.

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
- react-hooks/rules-of-hooks â€” violations detect karti hai.
- react-hooks/exhaustive-deps â€” useEffect/useCallback/useMemo me missing deps detect karti hai.

90% hook mistakes automatically catch ho jaati hain.

**Why these rules exist â€” internals:**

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

React 18 me saari hooks call hoti hain, phir return ka decision. Agar user ek render me null hai, next me present â€” hook order fail.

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

**"I really need conditional hook" â€” refactor patterns:**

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

**useState init function â€” sahi tareeka to conditional compute:**
Jab initial value conditional/expensive hai:

// Bad â€” compute hamesha
const [state] = useState(expensiveCompute());

// Good â€” lazy init, sirf pehli render me
const [state] = useState(() => expensiveCompute());

Function hooks ke rules follow karti hai â€” top-level call, but function body conditional ho sakti hai.

**Interview answer:**
"2 simple rules: (1) Hooks hamesha top-level pe call karo â€” loops, conditions, nested functions me nahi. React hook order se internal state slots ko match karta hai â€” order change hone pe slots confuse ho jate hain aur silent bugs aate hain. (2) Hooks sirf React function components ya custom hooks me call karo â€” regular JavaScript functions me nahi. ESLint plugin eslint-plugin-react-hooks ke saath rules-of-hooks aur exhaustive-deps rules 90% mistakes catch kar leti hain. Agar conditional hook ki zaroorat lage, usually code restructure karne ka signal hai â€” condition ko hook ke andar move karo, ya ek sub-component banao jo conditionally render ho, ya useState me lazy init function use karo expensive initial values ke liye."`,
  },

  {
    question: "React Portals",
    difficulty: 'Hard',
    answer: `A portal lets you render a child into a DOM node outside the parent component's DOM hierarchy. Visually it is somewhere else â€” maybe a dedicated <div id="portal-root"> next to the body â€” but in React terms it is still a child of its parent component.

This matters for modals, tooltips, toasts and dropdowns: you want them to escape a parent's overflow:hidden or z-index stacking context, while still receiving props, context and event bubbling as if they were inside.

Event bubbling in React follows the React tree, not the DOM, so a click inside a portal still bubbles to the parent component's onClick.`,
    hinglish: `React Portal ek elegant feature hai â€” components ko React tree me ek jagah rakhte ho, lekin DOM me kisi aur jagah render karte ho. Modals, tooltips, toasts, dropdowns â€” in sabke liye essential.

**Problem jo solve karti hai:**

Imagine aapke paas ek Card component hai:
<div className="card" style={{ overflow: 'hidden' }}>
  <h1>Title</h1>
  <button onClick={() => setShowModal(true)}>Open Modal</button>
  {showModal && <Modal>Hello</Modal>}
</div>

Modal "card" ke andar render ho raha hai. Problem:
1. **overflow:hidden parent** â€” Modal ka content clip ho jata hai card ke boundaries pe.
2. **z-index stacking context** â€” Card ki stacking context ne modal ko naturally upar lane se roka.
3. **Positioning** â€” Modal screen center pe chahiye, lekin card ke relative position me hai.

Normal CSS tricks se solve karna mushkil hai.

**Solution â€” Portal:**
Portal kehta hai: "Modal JSX me yahin, lekin actual DOM me body ke neeche render kar do."

import ReactDOM from 'react-dom';

function Modal({ children }) {
  return ReactDOM.createPortal(
    <div className="modal">{children}</div>,
    document.getElementById('modal-root')
  );
}

Ab Modal visually body ke neeche hai (ya jahan bhi modal-root hai), par React tree me Card ka child hi hai.

**Setup â€” index.html me:**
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

**Interesting behavior â€” event bubbling:**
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

Button click karne pe â€” "parent clicked" log hoga! Kyun?
- DOM me button body ke neeche hai (modal-root me).
- But React tree me Parent ka descendant hai.
- React synthetic events React tree follow karti hain.

Yeh BAHUT useful hai â€” modal events jo logically child hain, parent me handle kar sakte ho.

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
- @radix-ui â€” primitives like Dialog, DropdownMenu, Tooltip use portals internally.
- Material-UI (MUI) â€” Modal, Dialog use Portal.
- Headless UI â€” Transition, Dialog.
- react-hot-toast â€” toasts rendered via portal.

**Writing a portal hook â€” clean pattern:**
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
Yahan dependencies need style theme â€” modal me theme chahiye? Usually ThemeProvider upper level pe hota hai, portal ka React tree context inherit karta hai.

**4. Accessibility:**
Modals ke saath:
- Focus trap (keyboard navigation modal ke andar rahe).
- ESC key se close.
- Aria attributes (role="dialog", aria-modal="true").
- Return focus to trigger on close.

Libraries jaise @radix-ui yeh sab handle karti hain.

**5. Z-index:**
Even with portals, z-index abhi bhi matter karta hai. Portal root ko high z-index do CSS me.

**Portal without library â€” minimal setup:**
Portal use karna library ke bina bilkul possible hai. Lekin modal UX ke liye focus trap, animation, accessibility complex hai â€” real projects me library prefer karte hain (Radix, Headless UI).

**React 18 me portal changes:**
Suspense ke saath portal integration improved. Nested portals me events predictable. API same hai.

**Interview answer:**
"React Portal ek feature hai jo children ko kisi aur DOM node me render karne deta hai, lekin React tree me original parent ka descendant rakhta hai. ReactDOM.createPortal(child, container) syntax hai. Use cases: modals, tooltips, toasts, dropdowns â€” jahan content ko parent ke overflow:hidden ya z-index stacking context se escape karna hota hai. Interesting behavior: events React tree ke according bubble karti hain, DOM tree ke nahi â€” so modal button click parent ke onClick me catch ho jata hai, chahe DOM me modal body ke neeche hai. Real projects me Radix UI, Headless UI, MUI jaise libraries portals internally use karti hain accessibility aur focus management ke saath."`,
    example: `function Modal({ children }) {
  return ReactDOM.createPortal(
    <div className="modal">{children}</div>,
    document.getElementById('portal-root')
  );
}`,
  },

  {
    question: "Server Components and the future of React",
    difficulty: 'Medium',
    answer: `React Server Components (RSC) run on the server, render to a serialised format and ship as part of the page. They have no client JS footprint themselves, and they can directly read from databases or file systems without an API layer.

Benefits: zero bundle size for server-only components, direct data access (no over-fetching), and smaller client JS.

Limitations: they can't use state or effects (no useState/useEffect) â€” those are for Client Components, which you opt into with 'use client' in frameworks like Next.js App Router.

Server Actions let you call server functions from client code without writing a full REST/GraphQL endpoint.

In 2025, this is mostly adopted via Next.js, Remix and Waku. If your project uses Next.js 13+ App Router, you are already using RSCs.`,
    hinglish: `React Server Components (RSC) React ki sabse badi architectural change hai 2020 ke baad. Abhi mostly Next.js 13+ App Router me popular hai. Interview me upcoming technology ke taur pe asked jata hai.

**Problem jo solve karti hai:**

Traditional React apps pure client-side rendering (CSR) karte hain:
- Pura JS bundle download hota hai.
- Browser me React mount hota hai.
- useEffect me API calls â€” further network trips.

Issues:
1. **Large bundle** â€” har component, har library ka JS browser me.
2. **Network waterfalls** â€” component mount â†’ fetch â†’ render â†’ sub-component mount â†’ fetch â†’ ...
3. **Direct DB access nahi** â€” har data API layer ke through.
4. **SEO tricky** â€” initial HTML empty hota hai.

SSR (Server-Side Rendering) partial solution hai â€” HTML server pe generate hota hai, JS phir hydrate karta hai. But abhi bhi saara JS client pe bheja jata hai (hydration ke liye).

**RSC ka solution â€” components jo server pe hi render hoti hain:**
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

// InteractiveChart.jsx â€” must be client component (uses hooks)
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
Big charts, markdown parsers, heavy library usage â€” client bundle nahi.

2. **Direct backend access:**
No REST/GraphQL layer for simple reads. Component sidha database se data le sakta hai.

3. **Reduced network waterfalls:**
Server pe parallel fetches, client ek shot me rendered UI.

4. **Smaller client bundle:**
Only interactive components ship to client.

5. **Automatic code splitting:**
Framework handles it â€” Server Components alag, Client Components lazy loaded.

**Server Actions â€” form handling etc.:**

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

Behind the scenes: framework creates an API endpoint, client posts to it. But code me sidha function call lagta hai. Progressive enhancement bhi mil jata hai â€” JS disabled hai to form normal HTML submit se chalega.

**Streaming + Suspense:**
RSC Suspense ke saath streaming support karta hai:

<Suspense fallback={<Loading />}>
  <SlowDataComponent /> {/* streams in when ready */}
</Suspense>

User ko pehle initial HTML dikhta hai, slow parts jaise ready hote hain, inject ho jate hain. No waiting for everything to load.

**Mental model shift:**
- Pehle: "Jo UI client me hai, usi ke liye code client me."
- Ab: "Static/data-fetch work server pe, interactive work client pe."

Yeh almost PHP/JSP jaisa feel hai â€” server rendering + client sprinkles for interactivity. Modern twist with better DX.

**Real-world adoption:**
- **Next.js 13+ App Router:** Flagship implementation. Default server components.
- **Remix:** Different approach (loaders), but similar philosophy.
- **Waku:** Minimalist RSC-first framework.
- **Pure React:** Experimental support. Real projects almost always via framework.

**Limitations/trade-offs:**

1. **Learning curve:** Jab client/server karna hai, kab 'use client' â€” nayi mental model.
2. **Node runtime needed:** Server environment required.
3. **Not for pure SPAs:** Static hosting with no server â€” RSC less useful.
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
SSR: HTML server pe â†’ hydration client pe â†’ full JS load.
RSC: Rendered components server pe â†’ client ko sirf interactive parts ka JS.

RSC is further optimization beyond SSR.

**Interview answer:**
"React Server Components (RSC) components hain jo sirf server pe render hote hain â€” unka JS client ko bheja nahi jata, aur woh directly DB/filesystem access kar sakte hain bina API layer ke. Woh async functions ho sakte hain aur await directly use kar sakte hain. Limitations: state, effects, event handlers, browser APIs nahi â€” yeh Client Components me rehti hain jo 'use client' directive se opt-in hoti hain. Server Actions client se directly server functions call karne dete hain â€” forms ke liye perfect. Benefits: zero client bundle for data-heavy work, direct backend access, reduced waterfalls, smaller bundles. Trade-off: nayi mental model, server environment required, learning curve. Production me mostly Next.js 13+ App Router me use hota hai â€” pure React me abhi experimental hai. Yeh React ka future direction hai â€” content-heavy sites me significant performance benefit."`,
  },
  {
    question: "React me component re-render kab aur kyun hota hai",
    difficulty: 'Medium',
    answer: `A React component re-renders in three situations: (1) its own state changes via a setState call; (2) its props change â€” but only reference-wise, so a new object/array/function identity from the parent triggers it even if contents are the same; (3) its parent re-renders, which by default re-renders all children unless they're wrapped in React.memo and receive stable props. Context value changes also force all consumers to re-render. State setters that write the same value React bails out of (Object.is check for primitives). A re-render doesn't automatically mean a DOM update â€” React diffs the virtual DOM and only touches changed nodes.`,
    hinglish: `Yeh fundamental question hai aur poori memoization / performance debate iski understanding par based hai.

**Three triggers:**

**1. Apni state change:**
\\\`\\\`\\\`jsx
function Counter() {
  const [count, setCount] = useState(0);
  return <button onClick={() => setCount(count + 1)}>{count}</button>;
}
\\\`\\\`\\\`
setCount call â†’ component re-render.

**2. Props change (reference-wise):**
\\\`\\\`\\\`jsx
function Parent() {
  const config = { theme: 'dark' }; // new object every render
  return <Child config={config} />;
}
\\\`\\\`\\\`
Parent render par Child bhi re-render hoga â€” config ka naya reference har baar.

**3. Parent re-render:**
Default me â€” Parent re-render â†’ saare children re-render, prop change ho ya nahi.
\\\`\\\`\\\`jsx
function App() {
  const [x, setX] = useState(0);
  return (
    <>
      <button onClick={() => setX(x + 1)}>X: {x}</button>
      <HeavyChild /> {/* x change hone pe bhi re-render â€” koi related prop nahi */}
    </>
  );
}
\\\`\\\`\\\`

**React.memo â€” parent re-render ko ignore karo agar props same:**
\\\`\\\`\\\`jsx
const HeavyChild = React.memo(function HeavyChild() { ... });
\\\`\\\`\\\`
Ab HeavyChild sirf apni props change par re-render.

**Shallow comparison ki wajah se naive memo tootta hai:**
\\\`\\\`\\\`jsx
<HeavyChild data={{ x: 1 }} /> // new object every render
<HeavyChild onClick={() => {}} /> // new function every render
\\\`\\\`\\\`
Memo ineffective ho jata hai. Fix â€” useMemo / useCallback:
\\\`\\\`\\\`jsx
const data = useMemo(() => ({ x: 1 }), []);
const onClick = useCallback(() => {}, []);
<HeavyChild data={data} onClick={onClick} />
\\\`\\\`\\\`

**Context change â€” all consumers re-render:**
\\\`\\\`\\\`jsx
<ThemeContext.Provider value={theme}>
  {/* tree */}
</ThemeContext.Provider>
\\\`\\\`\\\`
\\\`theme\\\` naya reference har parent render par? Saare consumers re-render â€” even unrelated subtrees.
Fix: provider value ko \\\`useMemo\\\` karo, ya split contexts.

**State setter bailout:**
\\\`\\\`\\\`jsx
const [val, setVal] = useState(5);
setVal(5); // React bailout â€” no re-render (Object.is check)
setVal({ n: 5 }); // new object â€” re-render even if "logically" same
\\\`\\\`\\\`

**Re-render â‰  DOM update:**
React re-render matlab component function fir se chali, aur virtual DOM naya ped bana. Phir React diff karta hai, aur **changed nodes hi** real DOM pe update karta hai.

So "re-render" expensive nahi hamesha â€” only "re-render that produces real DOM changes" expensive hai. Isi liye blindly har jagah React.memo lagana overkill.

**Keys bhi trigger karti hain unmount+mount:**
\\\`\\\`\\\`jsx
<Item key={id1} /> â†’ <Item key={id2} />
\\\`\\\`\\\`
Key change â†’ React old component unmount karta hai aur naya mount â€” state khatam.

**Force re-render (anti-pattern):**
\\\`\\\`\\\`jsx
const [, forceRender] = useReducer(x => x + 1, 0);
\\\`\\\`\\\`
Kabhi kabhi external ref change par force karna. Rare, usually state structure wrong hoti hai agar yeh chahiye.

**Check karne ka tareeka â€” React DevTools:**
- Profile recording se dekho konse components re-render ho rahe hain
- "Highlight updates" option enable karke live dekho
- "Why did this render?" (DevTools) se exact cause pata lagta hai

**Common re-render ke causes jo bugs lagte hain:**

**1. Inline object as prop:**
\\\`\\\`\\\`jsx
<Child style={{ color: 'red' }} />
\\\`\\\`\\\`
Har render naya object. Child agar memo'd hai to tootti hai.

**2. Inline array:**
\\\`\\\`\\\`jsx
<List items={data.filter(d => d.active)} />
\\\`\\\`\\\`
filter har render par naya array.

**3. Inline function (callback):**
\\\`\\\`\\\`jsx
<Button onClick={() => doThing()} />
\\\`\\\`\\\`
Every render naya function.

**4. Context without memoization:**
\\\`\\\`\\\`jsx
<Ctx.Provider value={{ user, settings }}>
\\\`\\\`\\\`
Naya object har App render.

**Interview answer:**
"React component teen case me re-render hota hai: apni state setter call hone par, props reference change hone par (shallow comparison), ya parent re-render hone par (default se children bhi re-render). Context value change hoti hai to saare consumers re-render honge. React.memo children ko parent re-render se isolate karta hai, but naya object/function prop har render par create karne se memo toot jati hai â€” isi liye useMemo/useCallback stabilize karne ke liye. Important baat â€” re-render automatically DOM update nahi hai; React virtual DOM diff karke sirf changed nodes real DOM me touch karta hai. React DevTools Profiler se exact re-render cause debug karta hu."`,
    example: `// Parent re-renders cascade to children
function App() {
  const [count, setCount] = useState(0);
  return (
    <>
      <button onClick={() => setCount(c => c + 1)}>+ {count}</button>
      <ExpensiveChild />  {/* re-renders on every count change */}
    </>
  );
}

// Fix with React.memo + stable refs
const ExpensiveChild = React.memo(function ExpensiveChild({ onDone }) {
  console.log('render ExpensiveChild');
  return <button onClick={onDone}>Done</button>;
});

function AppSafe() {
  const [count, setCount] = useState(0);
  const onDone = useCallback(() => console.log('done'), []);
  return (
    <>
      <button onClick={() => setCount(c => c + 1)}>+ {count}</button>
      <ExpensiveChild onDone={onDone} />
    </>
  );
}

// State setter bailout
const [x, setX] = useState(5);
setX(5);           // no re-render (same value)
setX({ val: 5 });  // re-render (new reference)`,
  },
  {
    question: "Conditional rendering in React â€” 4 common patterns",
    difficulty: 'Medium',
    answer: `React has four main conditional rendering patterns. (1) if/else before the return â€” cleanest for component-level branches. (2) ternary (condition ? A : B) â€” for inline either/or inside JSX. (3) logical AND (condition && A) â€” for show/hide one piece; beware of 0 as the left operand, which renders "0" instead of nothing. (4) return null to render nothing at all. For many branches use an object/map lookup or a switch in a helper, not nested ternaries. Pulling conditional logic into small named components keeps the JSX readable.`,
    hinglish: `JSX me conditions handle karne ke different tareeke hain â€” har ek ka apna use case hai.

**Pattern 1 â€” if/else before return (component-level):**
\\\`\\\`\\\`jsx
function Dashboard({ user, loading, error }) {
  if (loading) return <Spinner />;
  if (error) return <ErrorBox msg={error.message} />;
  if (!user) return <LoginPrompt />;
  return <WelcomeScreen user={user} />;
}
\\\`\\\`\\\`
Early returns readable, nested JSX avoid karti hain. Loading/error/empty states ke liye standard pattern.

**Pattern 2 â€” Ternary (inline either/or):**
\\\`\\\`\\\`jsx
<header>
  {user ? <UserMenu user={user} /> : <LoginButton />}
</header>
\\\`\\\`\\\`
A ya B dikhana ho to clean.

Short ternary with class:
\\\`\\\`\\\`jsx
<button className={active ? 'btn active' : 'btn'}>Click</button>
\\\`\\\`\\\`

**Pattern 3 â€” Logical && (show/hide):**
\\\`\\\`\\\`jsx
{error && <ErrorBanner message={error} />}
{notifications.length > 0 && <Badge count={notifications.length} />}
\\\`\\\`\\\`
Agar condition true hai to right side render, warna nothing.

**Gotcha â€” 0 as left operand:**
\\\`\\\`\\\`jsx
{items.length && <List items={items} />}
// items.length === 0 â†’ renders "0" in DOM!
\\\`\\\`\\\`
Fix:
\\\`\\\`\\\`jsx
{items.length > 0 && <List items={items} />}
// OR
{!!items.length && <List items={items} />}
\\\`\\\`\\\`
Reason: React numbers render karta hai (strings ki tarah), booleans render nahi. \\\`0 && X\\\` â†’ 0 (short-circuit) â†’ "0" DOM me.

**Pattern 4 â€” Return null (render nothing):**
\\\`\\\`\\\`jsx
function AdminPanel({ user }) {
  if (!user.isAdmin) return null;
  return <div>Admin stuff</div>;
}
\\\`\\\`\\\`
Component still mounts (state preserved) but renders nothing. Compare:
\\\`\\\`\\\`jsx
{user.isAdmin && <AdminPanel user={user} />}
\\\`\\\`\\\`
Yahan \\\`AdminPanel\\\` mount hi nahi hoga â€” unmount+mount cycle har toggle pe.

**Multiple branches â€” object lookup:**
Nested ternaries avoid karo:
\\\`\\\`\\\`jsx
// Bad â€” hard to read
{status === 'loading' ? <Spinner /> :
 status === 'error' ? <Error /> :
 status === 'empty' ? <Empty /> :
 <Data />}

// Better â€” map object
const views = {
  loading: <Spinner />,
  error: <Error />,
  empty: <Empty />,
  success: <Data />,
};
return views[status] ?? null;

// OR a switch in helper function
function renderByStatus(status) {
  switch (status) {
    case 'loading': return <Spinner />;
    case 'error':   return <Error />;
    case 'empty':   return <Empty />;
    default:        return <Data />;
  }
}
\\\`\\\`\\\`

**IIFE pattern (inline multi-statement):**
\\\`\\\`\\\`jsx
<div>
  {(() => {
    if (user.admin) return <AdminPanel />;
    if (user.guest) return <GuestPanel />;
    return <UserPanel />;
  })()}
</div>
\\\`\\\`\\\`
Rare, usually extract to a function instead.

**Hidden vs unmounted:**
\\\`\\\`\\\`jsx
<div style={{ display: show ? 'block' : 'none' }}>...</div>
{show && <div>...</div>}
\\\`\\\`\\\`
Display: none â€” component mounted, state preserved, DOM me exists but invisible.
\\\`show && ...\\\` â€” fully unmounted, state lost.

Choose based on cost of mount/unmount aur state preservation need.

**Lazy heavy component:**
\\\`\\\`\\\`jsx
const Heavy = React.lazy(() => import('./Heavy'));

{open && (
  <Suspense fallback={<Spinner />}>
    <Heavy />
  </Suspense>
)}
\\\`\\\`\\\`
Jab tak \\\`open\\\` true nahi hota, bundle download bhi nahi hota.

**Keys matter when conditionally swapping:**
\\\`\\\`\\\`jsx
{tab === 'a' ? <Panel key="a" /> : <Panel key="b" />}
\\\`\\\`\\\`
Keys alag hain so React unmount+mount cycle karega. Agar same component rakhna hai state preserve ke saath:
\\\`\\\`\\\`jsx
<Panel tab={tab} />  // component same, prop changed
\\\`\\\`\\\`

**Interview answer:**
"React me 4 main patterns use karta hun â€” if/else before return early-return style, loading/error/empty states ke liye. Inline either-or ke liye ternary, show/hide ke liye && operator. Render nothing chahiye to return null ya condition && JSX. && me 0 edge case se bachta hun â€” \\\`items.length && ...\\\` '0' DOM me render kar deta hai, isiliye \\\`items.length > 0 && ...\\\` likhta hu. Multiple branches ke liye object lookup ya switch helper function nested ternaries se cleaner. State preserve karna ho to display:none, state reset karna ho to conditional unmount."`,
    example: `function UserView({ user, loading, error }) {
  // Pattern 1: Early returns
  if (loading) return <Spinner />;
  if (error) return <Error msg={error.message} />;
  if (!user) return null;

  return (
    <div>
      <h1>{user.name}</h1>

      {/* Pattern 2: Ternary */}
      {user.premium ? <PremiumBadge /> : <UpgradeCTA />}

      {/* Pattern 3: && with safe check */}
      {user.unreadCount > 0 && <Badge count={user.unreadCount} />}

      {/* Pattern 4: Object lookup for multiple branches */}
      {{
        active: <StatusDot color="green" />,
        away: <StatusDot color="yellow" />,
        offline: <StatusDot color="gray" />,
      }[user.status] ?? <StatusDot color="gray" />}
    </div>
  );
}

// Gotcha
{items.length && <List />}       // renders "0" if empty
{items.length > 0 && <List />}   // safe`,
  },
  {
    question: "React event handling â€” onClick, passing arguments, SyntheticEvent",
    difficulty: 'Medium',
    answer: `React wraps native DOM events in a SyntheticEvent that normalizes behavior across browsers; you use camelCase handlers like onClick, onChange, onKeyDown. The handler receives the SyntheticEvent, which has the same API as native (target, preventDefault, stopPropagation) â€” in React 17+ it is no longer pooled, so you can keep the reference. To pass an argument, wrap in an inline arrow (onClick={() => handle(id)}) or bind. Inline arrows create a new function every render which can break memoized children â€” hoist handlers up or use useCallback when it matters. Event delegation is handled by React at the root level, so attaching thousands of handlers is cheap.`,
    hinglish: `React events native DOM events jaisi feel karti hain lekin ek wrapper ke saath. Interview me arguments pass karne, synthetic events ki nature, aur delegation ka question aata hai.

**Basic syntax:**
\\\`\\\`\\\`jsx
<button onClick={handleClick}>Click</button>
<input onChange={handleChange} />
<form onSubmit={handleSubmit}>
<div onMouseEnter={handleHover}>
\\\`\\\`\\\`

camelCase handler names (HTML lowercase ke against), aur value ek function reference hona chahiye â€” not a call.

**Common mistake â€” calling instead of passing:**
\\\`\\\`\\\`jsx
<button onClick={handleClick()}>  {/* âŒ calls immediately on render */}
<button onClick={handleClick}>    {/* âœ… passes reference */}
\\\`\\\`\\\`

**SyntheticEvent:**
Handler me \\\`event\\\` argument aata hai â€” SyntheticEvent instance hai, lekin native DOM event wali properties/methods jaise hain:
\\\`\\\`\\\`jsx
function handleClick(e) {
  e.target;              // clicked element
  e.currentTarget;       // element jahan listener attached
  e.preventDefault();    // default action rokna
  e.stopPropagation();   // bubbling rokna
  e.nativeEvent;         // original DOM event if needed
}
\\\`\\\`\\\`

React 17+ me event pooling remove ho gayi â€” pehle event object reuse hota tha performance ke liye, async access me \\\`e.persist()\\\` karna padta tha. Ab normal reference rakh sakte ho:
\\\`\\\`\\\`jsx
function handle(e) {
  setTimeout(() => console.log(e.target), 1000);
  // React 16: e nullified, React 17+: still works
}
\\\`\\\`\\\`

**Passing arguments â€” ways:**

**1. Inline arrow (most common):**
\\\`\\\`\\\`jsx
{items.map(item => (
  <button onClick={() => deleteItem(item.id)}>Delete</button>
))}
\\\`\\\`\\\`

**2. Function returning function (currying):**
\\\`\\\`\\\`jsx
const handleDelete = (id) => () => deleteItem(id);
// ...
<button onClick={handleDelete(item.id)}>Delete</button>
\\\`\\\`\\\`

**3. data-attribute + event.target:**
\\\`\\\`\\\`jsx
<button data-id={item.id} onClick={(e) => deleteItem(e.currentTarget.dataset.id)}>
  Delete
</button>
\\\`\\\`\\\`

**4. bind:**
\\\`\\\`\\\`jsx
<button onClick={deleteItem.bind(null, item.id)}>Delete</button>
\\\`\\\`\\\`
Readable nahi, rarely used.

**Performance â€” inline arrows and memo:**
\\\`\\\`\\\`jsx
<Child onClick={() => doThing(id)} />
\\\`\\\`\\\`
Har parent render par naya function â€” Child agar React.memo hai, re-render ho jayega even bina data change ke.

Fix â€” useCallback:
\\\`\\\`\\\`jsx
const handleClick = useCallback(() => doThing(id), [id]);
<Child onClick={handleClick} />
\\\`\\\`\\\`
Measure first â€” most apps me inline arrows bilkul fine hote hain. Over-memoization code messy banata hai.

**Event delegation â€” React handles at root:**
Internally React saari event listeners ek hi root pe attach karta hai (React 17+ me \\\`#root\\\` pe, earlier document pe). Isi liye 1000 buttons par 1000 onClick lagana sasta hai â€” React single delegator use karta hai.

Side effect: native DOM listeners jo aapke React root ke bahar hain, stopPropagation unhe nahi rokegi (because React handlers bubble react-internal path).

**Common events:**

| Event | Prop |
|-------|------|
| click | onClick |
| double click | onDoubleClick |
| keydown | onKeyDown |
| focus/blur | onFocus / onBlur |
| mouse enter/leave | onMouseEnter / onMouseLeave |
| change (inputs) | onChange |
| submit (forms) | onSubmit |
| touch | onTouchStart / onTouchEnd |

**Form onChange behavior:**
React me onChange native 'input' event ki tarah behave karta hai â€” har keystroke par fire, not blur:
\\\`\\\`\\\`jsx
<input onChange={e => setValue(e.target.value)} />
\\\`\\\`\\\`

Native HTML onChange field blur hone par fire hoti hai â€” React ne is behavior ko normalize kiya.

**Keyboard events â€” keys:**
\\\`\\\`\\\`jsx
<input onKeyDown={(e) => {
  if (e.key === 'Enter') submit();
  if (e.key === 'Escape') close();
  if (e.ctrlKey && e.key === 's') save();
}} />
\\\`\\\`\\\`
Modern: \\\`e.key\\\` ("Enter", "ArrowUp", "a"). Avoid deprecated \\\`e.keyCode\\\`.

**Event handler not working checklist:**
1. Spelling â€” \\\`onclick\\\` vs \\\`onClick\\\` (React camelCase).
2. Passing function, not calling â€” \\\`{handle}\\\` not \\\`{handle()}\\\`.
3. preventDefault for form submit / link click.
4. Parent se stopPropagation to block karna.

**Interview answer:**
"React events SyntheticEvent me wrap hoti hain jo cross-browser normalize karta hai â€” camelCase handlers, native API hi feel. React 17+ me pooling nahi hai so event reference async me bhi safe. Arguments pass karne ke liye inline arrow (\\\`onClick={() => fn(id)}\\\`) most common, ya currying \\\`onClick={handle(id)}\\\` pattern. Inline arrows memoized children ko re-render karti hain so performance-critical jagah useCallback use karta hu, but normal UI me inline bilkul fine â€” over-memoization pehle readability kharab karta hai. React internally event delegation root pe karti hai, so thousands of listeners bhi efficient."`,
    example: `function TodoList({ todos, onDelete, onToggle }) {
  return (
    <ul>
      {todos.map(t => (
        <li key={t.id}>
          <input
            type="checkbox"
            checked={t.done}
            onChange={() => onToggle(t.id)}
          />
          <span>{t.text}</span>
          <button onClick={() => onDelete(t.id)}>Delete</button>
        </li>
      ))}
    </ul>
  );
}

// Form submit â€” preventDefault
function LoginForm() {
  const [email, setEmail] = useState('');
  const handleSubmit = (e) => {
    e.preventDefault();
    fetch('/login', { method: 'POST', body: JSON.stringify({ email }) });
  };
  return (
    <form onSubmit={handleSubmit}>
      <input value={email} onChange={e => setEmail(e.target.value)} />
      <button type="submit">Login</button>
    </form>
  );
}

// Keyboard handling
<input onKeyDown={(e) => {
  if (e.key === 'Enter') submit();
  if (e.key === 'Escape') cancel();
}} />`,
  },
  {
    question: "useEffect infinite loop â€” kyun hota hai aur fix kaise karen",
    difficulty: 'Medium',
    answer: `useEffect runs after render; if the effect updates state, that triggers another render, which runs the effect again â€” infinite loop. The usual causes: no dependency array (effect runs after every render, including the one your setState caused), state-depending-on-itself in the dep array, or an unstable dependency like a new object/array/function created each render. Fixes: pass [] to run once on mount; list only the primitive deps that actually drive the effect; wrap object/function deps in useMemo/useCallback so references stay stable; or compute derived values during render instead of in an effect.`,
    hinglish: `Yeh beginner ke sabse frustrating bug me se hai â€” screen freeze, console me spam, aur devtools me "Maximum update depth exceeded" error.

**Cause 1 â€” No dependency array:**
\\\`\\\`\\\`jsx
function Counter() {
  const [count, setCount] = useState(0);
  useEffect(() => {
    setCount(count + 1);  // state update
  });                     // âŒ no deps â€” runs after every render
  return <div>{count}</div>;
}
\\\`\\\`\\\`
Flow: render â†’ effect â†’ setState â†’ re-render â†’ effect â†’ setState â†’ ... infinite.

Fix: pass deps.
\\\`\\\`\\\`jsx
useEffect(() => { setCount(count + 1); }, []); // runs once
\\\`\\\`\\\`
(Still probably wrong logic but no infinite loop.)

**Cause 2 â€” State in deps that effect updates:**
\\\`\\\`\\\`jsx
useEffect(() => {
  setCount(count + 1);
}, [count]); // âŒ count changes â†’ effect runs â†’ setCount â†’ count changes â†’ ...
\\\`\\\`\\\`
Why: dep change â†’ effect re-runs â†’ setCount changes count â†’ dep change â†’ repeat.

Fix: derive the value instead.
\\\`\\\`\\\`jsx
const doubled = count * 2;  // computed in render, no effect needed
\\\`\\\`\\\`
Ya functional update if actually needed:
\\\`\\\`\\\`jsx
useEffect(() => {
  // some one-time trigger
  setCount(c => c + 1);
}, []); // intended once
\\\`\\\`\\\`

**Cause 3 â€” Unstable dep reference:**
\\\`\\\`\\\`jsx
function Search({ query }) {
  const filters = { query };  // new object every render
  useEffect(() => {
    fetchData(filters).then(setData);
  }, [filters]); // âŒ filters new ref each render â†’ effect runs every time â†’ setState â†’ render â†’ repeat
}
\\\`\\\`\\\`

Fix 1: depend on primitives.
\\\`\\\`\\\`jsx
useEffect(() => {
  fetchData({ query }).then(setData);
}, [query]); // query is primitive, stable
\\\`\\\`\\\`

Fix 2: memoize the object.
\\\`\\\`\\\`jsx
const filters = useMemo(() => ({ query }), [query]);
useEffect(() => { ... }, [filters]);
\\\`\\\`\\\`

**Cause 4 â€” Function dependency:**
\\\`\\\`\\\`jsx
function Parent() {
  const fetchUser = () => fetch('/user').then(r => r.json());
  return <Child fetchUser={fetchUser} />;
}

function Child({ fetchUser }) {
  const [user, setUser] = useState();
  useEffect(() => {
    fetchUser().then(setUser); // triggers setUser â†’ re-render â†’ effect runs â†’ ...
  }, [fetchUser]); // âŒ fetchUser is new function each Parent render
}
\\\`\\\`\\\`
Fix: useCallback at parent.
\\\`\\\`\\\`jsx
const fetchUser = useCallback(() => fetch('/user').then(r => r.json()), []);
\\\`\\\`\\\`
Or move fetchUser inside Child effect.

**Cause 5 â€” setState inside render (not in effect but related):**
\\\`\\\`\\\`jsx
function Bad({ items }) {
  const [count, setCount] = useState(0);
  setCount(items.length); // âŒ direct setState during render â†’ infinite
  return ...;
}
\\\`\\\`\\\`
Fix: compute in render or use useEffect once.

**Detection â€” tools:**
1. **Console error:** "Maximum update depth exceeded" â€” classic sign.
2. **React DevTools Profiler:** render count huge in a short time.
3. **Chrome Performance:** JS main thread saturated.

**Lint rule â€” react-hooks/exhaustive-deps:**
ESLint plugin lint karta hai:
\\\`\\\`\\\`jsx
useEffect(() => {
  fetchData(id);
}, []); // Warning: missing dep 'id'
\\\`\\\`\\\`
Rule follow karo â€” yaa to dep add karo, ya intentional omission ko eslint-disable comment se document karo.

Suppressing bad â€” usually indicates deeper problem. Investigate.

**Infinite loop safe patterns:**

**1. Derived value â€” no effect:**
\\\`\\\`\\\`jsx
const fullName = \\\`\\\${first} \\\${last}\\\`; // just compute
\\\`\\\`\\\`

**2. Ref for mutable value without re-render:**
\\\`\\\`\\\`jsx
const prevValRef = useRef();
useEffect(() => { prevValRef.current = val; }, [val]);
\\\`\\\`\\\`
No state update, no loop.

**3. Functional update when new value depends on old:**
\\\`\\\`\\\`jsx
useEffect(() => {
  const id = setInterval(() => setCount(c => c + 1), 1000);
  return () => clearInterval(id);
}, []); // no 'count' in deps â€” functional update frees us
\\\`\\\`\\\`

**4. External sync â€” subscribe/unsubscribe pattern:**
\\\`\\\`\\\`jsx
useEffect(() => {
  const unsubscribe = store.subscribe(() => setState(store.getState()));
  return unsubscribe;
}, []); // once
\\\`\\\`\\\`

**React 18 StrictMode â€” mount effect twice in dev:**
Dev-only intentional double-invocation to catch bugs. Infinite loop nahi hai, 2 runs hote hain â€” if your code doesn't tolerate double, it's a bug waiting to happen in production.

**Interview answer:**
"Infinite loop tab aata hai jab useEffect state update karta hai aur phir woh state change effect ko dubara trigger kar deti hai. 4 common causes: no deps array (har render pe effect), state ko dep me daalna aur usi state ko update karna, unstable object/array/function deps (har render par naya reference), aur function props jo useCallback me stabilize nahi ki. Fix depends on cause â€” primitives ko dep banao, objects ko useMemo me wrap karo, callbacks ko useCallback me, aur jab setState previous value pe based ho tab functional update use karo taaki dep se bachen. Derived values ko effect me nahi, directly render me compute karo â€” effect ki zarurat hi nahi. react-hooks/exhaustive-deps lint rule warnings ko seriously lo."`,
    example: `// âŒ Infinite loop â€” no deps
useEffect(() => {
  setCount(count + 1);
});

// âŒ Infinite loop â€” self-updating dep
useEffect(() => {
  setCount(count + 1);
}, [count]);

// âŒ Infinite loop â€” new object dep
const filters = { active: true };
useEffect(() => {
  fetchData(filters).then(setData);
}, [filters]);

// âœ… Fixes
useEffect(() => {
  // one-time mount side effect
  setCount(c => c + 1);
}, []);

const filters = useMemo(() => ({ active: true }), []);
useEffect(() => {
  fetchData(filters).then(setData);
}, [filters]);

// âœ… Even better â€” depend on primitives
useEffect(() => {
  fetchData({ active: true }).then(setData);
}, []);

// âœ… Interval that needs latest state without being in deps
useEffect(() => {
  const id = setInterval(() => setCount(c => c + 1), 1000);
  return () => clearInterval(id);
}, []);`,
  },
  {
    question: "Stale closure problem in React hooks",
    difficulty: 'Medium',
    answer: `A stale closure is when a function captured in a render still sees that render's old state or props. It's common with setInterval, setTimeout, event listeners, and any callback stored in a ref â€” because the callback was defined when count was 0, it keeps using 0 even after count becomes 5. Three fixes: (1) add the needed value to the useEffect dependency array so the subscription re-binds; (2) use a functional state update (setCount(c => c + 1)) so you always read the latest; (3) use a ref that you update each render, and read ref.current inside the callback to always see the current value.`,
    hinglish: `Yeh hooks ki sabse subtle gotcha hai â€” code sahi dikhta hai, lekin counter 1 aur 2 oscillate karta hai ya kuch unexpected hota hai.

**Classic bug â€” setInterval se:**
\\\`\\\`\\\`jsx
function Counter() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      console.log(count);       // â† always prints 0
      setCount(count + 1);       // â† always sets to 0 + 1 = 1
    }, 1000);
    return () => clearInterval(id);
  }, []); // â† empty deps â€” effect runs once, captures count=0

  return <div>{count}</div>;
}
\\\`\\\`\\\`

Result: UI 0 â†’ 1 jump karta hai aur wahi atak jata hai. "Count kyun nahi badh raha?"

**Kya hua:**
Effect first render par chala jab \\\`count = 0\\\`. Setinterval callback ne closure capture ki jisme count = 0 hai forever. Baad ke renders me \\\`count\\\` badh gaya UI me, but interval callback abhi bhi purane 0 ko dekh raha hai.

**Fix 1 â€” Functional state update (best for this case):**
\\\`\\\`\\\`jsx
useEffect(() => {
  const id = setInterval(() => {
    setCount(c => c + 1);  // â† latest value as argument
  }, 1000);
  return () => clearInterval(id);
}, []);
\\\`\\\`\\\`
React setCount ko always latest state ke saath call karta hai. No dep needed.

**Fix 2 â€” Add count to deps (effect rebinds on each change):**
\\\`\\\`\\\`jsx
useEffect(() => {
  const id = setInterval(() => {
    setCount(count + 1);
  }, 1000);
  return () => clearInterval(id);
}, [count]); // â† every count change, old interval cleared, new one with fresh closure
\\\`\\\`\\\`
Works but inefficient â€” interval destroy + recreate every second.

**Fix 3 â€” useRef for latest value:**
\\\`\\\`\\\`jsx
function Counter() {
  const [count, setCount] = useState(0);
  const countRef = useRef(count);

  useEffect(() => { countRef.current = count; }, [count]);

  useEffect(() => {
    const id = setInterval(() => {
      console.log(countRef.current); // always latest
      setCount(countRef.current + 1);
    }, 1000);
    return () => clearInterval(id);
  }, []);
}
\\\`\\\`\\\`
Ref reference stable hai, lekin \\\`.current\\\` har render par update hoti hai. Callback me \\\`.current\\\` read karo to latest milti hai.

**Dan Abramov's useEffectEvent (upcoming):**
React team ke paas hook propose hai jo latest-reading callbacks ko clean banayega. Abhi ke liye ref pattern standard hai.

**Stale closure in event listeners:**
\\\`\\\`\\\`jsx
function Chat({ userId }) {
  const [message, setMessage] = useState('');

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Enter') sendMessage(userId, message);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []); // â† userId aur message stale
}
\\\`\\\`\\\`

Message type karo, Enter dabao â€” purana message bhejta hai!

Fix:
\\\`\\\`\\\`jsx
useEffect(() => {
  const handleKey = (e) => {
    if (e.key === 'Enter') sendMessage(userId, message);
  };
  window.addEventListener('keydown', handleKey);
  return () => window.removeEventListener('keydown', handleKey);
}, [userId, message]); // â† re-binds listener on changes
\\\`\\\`\\\`

Or ref pattern:
\\\`\\\`\\\`jsx
const latestRef = useRef({ userId, message });
useEffect(() => { latestRef.current = { userId, message }; });

useEffect(() => {
  const handleKey = (e) => {
    if (e.key === 'Enter') sendMessage(latestRef.current.userId, latestRef.current.message);
  };
  window.addEventListener('keydown', handleKey);
  return () => window.removeEventListener('keydown', handleKey);
}, []);
\\\`\\\`\\\`

**Stale closure in setTimeout (async work):**
\\\`\\\`\\\`jsx
function Form({ data }) {
  const [draft, setDraft] = useState(data);

  const autoSave = () => {
    setTimeout(() => {
      api.save(draft); // may be stale if user kept typing
    }, 3000);
  };
}
\\\`\\\`\\\`

Use ref ya move inside event-time call where draft is current.

**Stale closure in Promise chains:**
\\\`\\\`\\\`jsx
async function load() {
  await delay(1000);
  setData(/* ... */);
  console.log(count); // captured count â€” stale
}
\\\`\\\`\\\`

**How to detect:**
- Log value inside callback vs log in render â€” mismatch?
- setInterval counter jumping or sticking
- Event handler using old state
- React DevTools me state X, UI show kuch aur â€” inconsistency

**Deps lint rule catches many cases:**
react-hooks/exhaustive-deps warn karti hai jab tum kisi value ko use kar rahe ho inside effect lekin deps me nahi daala. Isliye rule kabhi disable mat karo bina soch samajh ke.

**Why does React work this way:**
React functional components me every render = new function call. State/props closure me capture hoti hain uss specific call ki. Isliye saari values immutable snapshot hain â€” stable aur predictable. Lekin long-lived callbacks (intervals, listeners) ko manually opt-in karna padta hai latest values dekhne ke liye.

**Interview answer:**
"Stale closure tab aati hai jab callback ne render ke time ki state/props capture ki hoti hai aur future updates me wahi purani values use karti hai â€” classic case setInterval jo \\\`setCount(count + 1)\\\` karta hai, count hamesha 0 rehta hai. Teen fixes depending on case: functional update (\\\`setCount(c => c + 1)\\\`) â€” simplest when new depends on old; dependency array me value daalna taaki effect re-bind ho; useRef me latest value mirror karna aur callback me ref.current read karna â€” stable callback chahiye but latest value bhi. react-hooks/exhaustive-deps lint rule ye bugs catch karti hai so warnings ignore nahi karta. React functional components ki immutable snapshot nature closures ko predictable banati hai â€” stale closure feature side-effect hai, not bug."`,
    example: `// âŒ Stale closure â€” counter sticks at 1
function BrokenCounter() {
  const [count, setCount] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setCount(count + 1), 1000);
    return () => clearInterval(id);
  }, []);
  return <div>{count}</div>;
}

// âœ… Fix with functional update
function GoodCounter() {
  const [count, setCount] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setCount(c => c + 1), 1000);
    return () => clearInterval(id);
  }, []);
  return <div>{count}</div>;
}

// âœ… Fix with ref for when functional update isn't enough
function Form() {
  const [data, setData] = useState({});
  const dataRef = useRef(data);
  useEffect(() => { dataRef.current = data; }, [data]);

  const onBeforeUnload = useCallback(() => {
    // always reads latest
    navigator.sendBeacon('/save', JSON.stringify(dataRef.current));
  }, []);

  useEffect(() => {
    window.addEventListener('beforeunload', onBeforeUnload);
    return () => window.removeEventListener('beforeunload', onBeforeUnload);
  }, [onBeforeUnload]);
}`,
  },
  {
    question: "Functional state update â€” setCount(c => c + 1) kab aur kyun",
    difficulty: 'Medium',
    answer: `A functional state update passes a function instead of a value to the setter: setCount(c => c + 1). React calls that function with the latest queued state and uses the return as the next state. Use it whenever the new state depends on the previous state â€” multiple setState calls in the same event handler, async callbacks that may run after re-renders, intervals/timeouts, and effects that shouldn't list the state as a dependency. With a value you risk using a stale snapshot from the render when the callback was created; with a function you always get the current value. React 18 batches more updates across async boundaries, making this pattern more important.`,
    hinglish: `Functional updates minor syntax difference lagti hai lekin huge correctness implications hain â€” especially React 18 ke batching ke saath.

**Problem â€” stale value with direct setter:**
\\\`\\\`\\\`jsx
function Counter() {
  const [count, setCount] = useState(0);

  const handleClick = () => {
    setCount(count + 1);
    setCount(count + 1);  // same 'count' as above!
    setCount(count + 1);
  };

  return <button onClick={handleClick}>{count}</button>;
}
\\\`\\\`\\\`

Expected: 0 â†’ 3 after one click. Actual: 0 â†’ 1. Teenon \\\`setCount\\\` calls same stale \\\`count = 0\\\` use karte hain. React last value apply karta hai: 0 + 1 = 1 (overwritten by same 1).

**Fix â€” functional updates:**
\\\`\\\`\\\`jsx
const handleClick = () => {
  setCount(c => c + 1);  // c = 0 â†’ 1
  setCount(c => c + 1);  // c = 1 â†’ 2
  setCount(c => c + 1);  // c = 2 â†’ 3
};
\\\`\\\`\\\`

Har callback ko latest queued state milti hai. Ab 0 â†’ 3.

**When value-form is fine:**
Jab setter sirf ek baar call hoti hai aur dependency on previous nahi hai:
\\\`\\\`\\\`jsx
setCount(10);           // fine
setUser(newUser);       // fine
setStatus('loading');   // fine
\\\`\\\`\\\`

**Jab functional form zaroori hai:**

**1. Multiple setState in same handler:**
\\\`\\\`\\\`jsx
setCount(c => c + 1);
setCount(c => c + 1);  // relies on latest
\\\`\\\`\\\`

**2. Async callbacks (setTimeout, Promise, fetch):**
\\\`\\\`\\\`jsx
setTimeout(() => {
  setCount(c => c + 1);  // avoids stale count from render time
}, 1000);
\\\`\\\`\\\`

**3. setInterval:**
\\\`\\\`\\\`jsx
useEffect(() => {
  const id = setInterval(() => setCount(c => c + 1), 1000);
  return () => clearInterval(id);
}, []); // functional update avoids needing count in deps
\\\`\\\`\\\`

**4. Event handlers with multiple state transitions:**
\\\`\\\`\\\`jsx
const onDrop = (e) => {
  setDragging(false);
  setFiles(prev => [...prev, ...e.dataTransfer.files]);
  setCount(c => c + e.dataTransfer.files.length);
};
\\\`\\\`\\\`

**5. Toggle patterns:**
\\\`\\\`\\\`jsx
setShow(s => !s); // safe without reading current show
\\\`\\\`\\\`

**React 18 batching â€” makes this more important:**
Pre-React 18: only React event handlers batched. Timer/Promise/async callbacks caused individual re-renders.
React 18: all updates batched automatically.

\\\`\\\`\\\`jsx
async function handleClick() {
  await fetchData();
  setCount(count + 1);      // pre-18: separate render
  setFlag(!flag);            // pre-18: separate render
  // React 18: batched into single render
}
\\\`\\\`\\\`

Multiple state updates ab same batch me process hoti hain â€” stale value ka risk zyada.

**useReducer â€” alternative with similar guarantees:**
\\\`\\\`\\\`jsx
const [state, dispatch] = useReducer(reducer, { count: 0 });
dispatch({ type: 'INC' });
dispatch({ type: 'INC' });
dispatch({ type: 'INC' });
// Reducer called 3 times with queued state
\\\`\\\`\\\`

**flushSync â€” opt out of batching:**
\\\`\\\`\\\`jsx
import { flushSync } from 'react-dom';
flushSync(() => setCount(c => c + 1));
// Forces synchronous update + render before next line
\\\`\\\`\\\`
Rare â€” usually for third-party integrations.

**Common mistake â€” mixing:**
\\\`\\\`\\\`jsx
const onClick = () => {
  if (count > 10) {       // reads stale snapshot
    setCount(c => c - 5);
  } else {
    setCount(c => c + 1);
  }
};
\\\`\\\`\\\`
Read condition correct â€” but inside setState use functional form. Decision based on stale \\\`count\\\` theek nahi, lekin usually it's close enough. Agar precision chahiye:
\\\`\\\`\\\`jsx
setCount(c => c > 10 ? c - 5 : c + 1);
\\\`\\\`\\\`

**Rule of thumb:**
- "New state depends on old?" â†’ functional update
- "Straight overwrite?" â†’ value is fine

**Interview answer:**
"Functional update \\\`setCount(c => c + 1)\\\` me React ko callback deta hai jisko latest queued state milti hai, direct value \\\`setCount(count + 1)\\\` closure wali snapshot use karti hai. Jab multiple setState ek handler me chalni hon ya async callback me chale (setTimeout, Promise, interval), direct value stale ho sakti hai aur sirf last wali counts â€” functional form har call pe latest se compute karta hai. React 18 ne batching extend ki async code me bhi, so ye pattern aur zaroori ho gaya. Toggle (\\\`s => !s\\\`), increment, concat, conditional accumulation â€” sab me functional form safer hai. Overwrite case me (setStatus('loading')) value fine hai."`,
    example: `function Counter() {
  const [count, setCount] = useState(0);

  // âŒ triple click doesn't add 3
  const buggyTriple = () => {
    setCount(count + 1);
    setCount(count + 1);
    setCount(count + 1);
  };

  // âœ… actually adds 3
  const goodTriple = () => {
    setCount(c => c + 1);
    setCount(c => c + 1);
    setCount(c => c + 1);
  };

  // âœ… async safe
  const delayed = () => {
    setTimeout(() => setCount(c => c + 1), 1000);
  };

  return (
    <div>
      <p>{count}</p>
      <button onClick={buggyTriple}>Buggy +3</button>
      <button onClick={goodTriple}>Good +3</button>
      <button onClick={delayed}>Delayed +1</button>
    </div>
  );
}

// Toggle without reading value
const [show, setShow] = useState(false);
const toggle = () => setShow(s => !s);`,
  },
  {
    question: "React 18 automatic batching â€” kya hai aur legacy se kya farak",
    difficulty: 'Hard',
    answer: `Batching means React groups multiple state updates into a single re-render. Before React 18 this only happened inside React event handlers; updates in setTimeout, Promises, fetch callbacks, or native event listeners caused one re-render per setState. React 18's automatic batching extends this to all async contexts, so three setStates after an await still produce one render. Benefits: fewer renders, fewer intermediate DOM states, less layout work. To opt out when you need an immediate flush (rare, usually third-party DOM integration), use flushSync. Functional updates matter more now because multiple queued updates run in one batch.`,
    hinglish: `React 18 ka one of the biggest internal changes â€” mostly automatic benefit, but functional updates aur flushSync ka importance badh gaya.

**Before React 18 (legacy mode):**
Batching sirf React synthetic event handlers me:
\\\`\\\`\\\`jsx
function Comp() {
  const [a, setA] = useState(0);
  const [b, setB] = useState(0);

  const onClick = () => {
    setA(1);  // batched
    setB(1);  // batched
    // Single re-render
  };

  // BUT â€” async context me batching nahi
  const onFetch = async () => {
    await fetch('/api');
    setA(1);  // triggers re-render 1
    setB(1);  // triggers re-render 2
    // Two separate re-renders â€” intermediate state visible briefly
  };
}
\\\`\\\`\\\`

Legacy mode me async flow me "flashing" effects hoti thi â€” jaise loading false ho gaya but data abhi set nahi hua.

**React 18 automatic batching:**
Sab async contexts bhi batch hote hain:
\\\`\\\`\\\`jsx
const onFetch = async () => {
  await fetch('/api');
  setA(1);
  setB(1);
  // Single re-render in React 18
};

setTimeout(() => {
  setA(1);
  setB(1);
  // Single re-render in React 18
}, 1000);

fetch('/api').then(() => {
  setA(1);
  setB(1);
  // Single re-render
});

window.addEventListener('click', () => {
  setA(1);
  setB(1);
  // Single re-render
});
\\\`\\\`\\\`

**Enabling React 18 mode:**
Just use \\\`createRoot\\\` instead of \\\`ReactDOM.render\\\`:
\\\`\\\`\\\`jsx
// index.jsx
import { createRoot } from 'react-dom/client';
createRoot(document.getElementById('root')).render(<App />);
\\\`\\\`\\\`

**Benefits:**
1. Fewer renders â†’ better performance
2. Consistent UI state (no intermediate states briefly visible)
3. Fewer effect runs
4. More predictable async flows

**Side effect â€” functional updates matter more:**
\\\`\\\`\\\`jsx
async function run() {
  setCount(count + 1);
  await fetchSomething();
  setCount(count + 1);  // original count â€” stale!
  setCount(count + 1);  // still original â€” final: count + 1
}
\\\`\\\`\\\`
Fix with functional:
\\\`\\\`\\\`jsx
setCount(c => c + 1);
await fetchSomething();
setCount(c => c + 1);
setCount(c => c + 1);
// Final: count + 3
\\\`\\\`\\\`

**Opt out â€” flushSync:**
Rare cases me aapko synchronous update chahiye (e.g., third-party library that reads DOM immediately):
\\\`\\\`\\\`jsx
import { flushSync } from 'react-dom';

function handle() {
  flushSync(() => setCount(c => c + 1));
  // DOM already updated to new count here
  thirdPartyLib.measure(document.getElementById('counter'));
}
\\\`\\\`\\\`

Flushes entire tree synchronously â€” expensive, use sparingly. Standard advice: measure after effect, don't flushSync.

**unstable_batchedUpdates (legacy, pre-18):**
Pehle manually batching chahiye to:
\\\`\\\`\\\`jsx
import { unstable_batchedUpdates } from 'react-dom';

setTimeout(() => {
  unstable_batchedUpdates(() => {
    setA(1);
    setB(1);  // batched
  });
}, 0);
\\\`\\\`\\\`
React 18+ me ye manual wrap ki zaroorat nahi â€” automatic.

**Testing batching:**
Count renders using useEffect:
\\\`\\\`\\\`jsx
useEffect(() => {
  console.log('rendered');
});

const onClick = () => {
  setA(1);
  setB(2);
};
// Legacy: logs twice. React 18: logs once.
\\\`\\\`\\\`

**React DevTools Profiler:**
Record kar ke dekho â€” kitni "commit" phases hain ek action me. Kam = batching working.

**Common issue â€” assumption-based bugs during 17 â†’ 18 migration:**
\\\`\\\`\\\`jsx
async function load() {
  setLoading(true);
  const data = await fetchData();
  setLoading(false);
  setData(data);
}
\\\`\\\`\\\`

Legacy: loading toggled twice (true, false separate renders). React 18: loading never actually seen as true if \\\`loading = false\\\` batched with same event. Rarely problem â€” if you want to show spinner mid-flight, start the load earlier or use useTransition.

**Interaction with useTransition:**
Transition updates (non-urgent) deprioritized:
\\\`\\\`\\\`jsx
const [isPending, startTransition] = useTransition();

startTransition(() => {
  setResults(heavyFilter(query));
});
\\\`\\\`\\\`
Urgent updates (typing) rendered first; expensive updates batched together later.

**Interview answer:**
"Batching matlab React multiple state updates ko ek re-render me group kar deta hai. Pre-React 18 me ye sirf React synthetic events me hoti thi â€” setTimeout, Promise.then, fetch callback, native event listeners me nahi, jisse async flows me multiple intermediate renders hote the aur flickering. React 18 me automatic batching sab async contexts tak extend ho gayi â€” createRoot use karne par on-by-default. Benefits: fewer renders, consistent UI, less effect re-running. Side-effect yeh ki functional state updates ab aur zaroori hain kyunki multiple batched updates stale snapshot se compute kar sakti hain. Rare cases me DOM read karna ho setState ke turant baad to flushSync se force kar sakte ho."`,
    example: `// React 17 behavior
async function legacy() {
  setLoading(true);     // render 1
  const d = await api();
  setData(d);           // render 2
  setLoading(false);    // render 3 â€” 3 total
}

// React 18 â€” same code
async function modern() {
  setLoading(true);     // render 1 (sync part)
  const d = await api();
  setData(d);
  setLoading(false);    // batched â€” 1 more render
                        // 2 total
}

// Bug â€” stale value with batching
async function buggy() {
  setCount(count + 1);
  await api();
  setCount(count + 1);  // stale 'count'
}

// Fix with functional
async function fixed() {
  setCount(c => c + 1);
  await api();
  setCount(c => c + 1);
}

// Opt out â€” flushSync
import { flushSync } from 'react-dom';
flushSync(() => setCount(c => c + 1));
// DOM is already updated here`,
  },

  {
    question: "useEffect vs useLayoutEffect â€” timing difference",
    difficulty: 'Medium',
    answer: `Both have the same API but different timing. useEffect runs asynchronously after the browser paints, so users see the previous render first; it's right for most side effects â€” data fetching, subscriptions, logging, timers â€” because it doesn't block the paint. useLayoutEffect runs synchronously after React commits DOM mutations but before the browser paints; use it for reading DOM measurements (offsetHeight, getBoundingClientRect) and immediately applying layout fixes, which prevents the user from seeing a flicker. The trade-off: useLayoutEffect blocks painting, so heavy work inside slows down time-to-pixel. On the server (SSR) useLayoutEffect produces a warning because there is no DOM â€” use useEffect unless you specifically need pre-paint measurement.`,
    hinglish: `99% cases me useEffect sahi hai. useLayoutEffect sirf specific "measure then fix layout" scenarios me chahiye.

**Timing â€” paint ke aas-paas:**

React ki commit pipeline:
1. Render phase â€” component functions chalti hain.
2. Commit phase â€” DOM mutations.
3. **useLayoutEffect** callbacks chalti hain (sync).
4. Browser **paint** karta hai.
5. **useEffect** callbacks chalti hain (async, usually within microtask).

useLayoutEffect paint se **pehle** chalti hai. useEffect paint ke **baad**.

**Flicker problem â€” useEffect wrong case:**
\\\`\\\`\\\`jsx
function Tooltip({ children }) {
  const ref = useRef();
  const [adjusted, setAdjusted] = useState(0);

  useEffect(() => {
    const rect = ref.current.getBoundingClientRect();
    if (rect.right > window.innerWidth) {
      setAdjusted(rect.right - window.innerWidth);
    }
  }, []);

  return <div ref={ref} style={{ right: adjusted }}>{children}</div>;
}
\\\`\\\`\\\`

Flow:
1. Render â†’ DOM commit â†’ paint tooltip at wrong position.
2. useEffect â†’ measure â†’ setState â†’ re-render â†’ paint at correct.

User ko flicker dikhta hai â€” tooltip pehle galat, phir correct.

**Fix with useLayoutEffect:**
\\\`\\\`\\\`jsx
useLayoutEffect(() => {
  const rect = ref.current.getBoundingClientRect();
  if (rect.right > window.innerWidth) {
    setAdjusted(rect.right - window.innerWidth);
  }
}, []);
\\\`\\\`\\\`

Flow:
1. Render â†’ DOM commit (invisible to user) â†’ useLayoutEffect measures â†’ setState â†’ re-render â†’ commit â†’ paint.
2. Browser paints only final state â€” no flicker.

Trade-off: paint delayed. If measure + setState chain heavy hai, user ko "white screen" lagega.

**Sahi use cases for useLayoutEffect:**

**1. Measure DOM â†’ adjust layout:**
Tooltip / popover positioning, auto-resize text to fit container, dynamic font sizing.

**2. Sync scroll position:**
\\\`\\\`\\\`jsx
useLayoutEffect(() => {
  ref.current.scrollTop = ref.current.scrollHeight; // chat scroll to bottom
}, [messages]);
\\\`\\\`\\\`
useEffect karoge to user pehle top dikhega, phir scroll jump â€” jarring.

**3. Trigger animation from measured value:**
\\\`\\\`\\\`jsx
useLayoutEffect(() => {
  const height = ref.current.offsetHeight;
  ref.current.style.setProperty('--h', height + 'px');
}, []);
\\\`\\\`\\\`

**4. Third-party library imperatively read DOM:**
\\\`\\\`\\\`jsx
useLayoutEffect(() => {
  chart.setDimensions(ref.current.getBoundingClientRect());
}, []);
\\\`\\\`\\\`

**Use useEffect for:**
- API calls / data fetching
- Subscriptions (WebSocket, event emitter)
- Timers (setInterval, setTimeout)
- Logging / analytics
- Non-visual DOM side effects
- Anything that doesn't affect current paint

**SSR gotcha:**
Server pe DOM nahi hai, so useLayoutEffect ki warning aati hai:
\\\`\\\`\\\`
Warning: useLayoutEffect does nothing on the server, because its effect
cannot be encoded into the server renderer's output format.
\\\`\\\`\\\`

Workaround â€” useIsomorphicLayoutEffect:
\\\`\\\`\\\`jsx
const useIsoEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;
\\\`\\\`\\\`
Libraries like usehooks-ts, radix-ui is use karti hain. Server pe effect skip ho jaata hai.

**Effect ordering â€” parent/child:**
Both effects fire **child first, parent second**. useLayoutEffect ki ordering same for both.

**React 18 concurrent mode behavior:**
Normal updates asynchronously commit ho sakti hain. useLayoutEffect ki guaranteed-sync nature abhi bhi hai â€” concurrent rendering useLayoutEffect ko sync chalati hai.

**Performance impact:**
useLayoutEffect blocks paint. Agar aap useLayoutEffect me 50ms worth of work karte ho, user ko 50ms late paint milta hai. Chrome Performance tab me yahi dikhta hai:
- useEffect â€” paint complete, then JS continues.
- useLayoutEffect â€” JS runs, then paint.

Heavy work ya network calls useLayoutEffect me daalna gunah hai.

**Debugging â€” is my effect blocking paint?**
\\\`\\\`\\\`jsx
useLayoutEffect(() => {
  console.time('block');
  heavyWork();
  console.timeEnd('block');
}, []);
\\\`\\\`\\\`
Time > 16ms = frame drop.

**Rule of thumb:**
- "Do I read DOM and immediately change it to prevent flicker?" â†’ useLayoutEffect
- "Does this run after paint matter?" â†’ useEffect
- Default to useEffect. Switch to useLayoutEffect only when you SEE flicker.

**Interview answer:**
"Both hooks ka same API hai but timing alag. useEffect browser paint ke baad async chalta hai, useLayoutEffect commit ke baad but paint se pehle sync. Default useEffect use karo â€” data fetching, subscriptions, timers, logging â€” kyunki ye paint block nahi karta. useLayoutEffect sirf tab chahiye jab DOM measure karke immediately layout fix karni ho (tooltip positioning, scroll-to-bottom, dynamic font sizing) jahan useEffect karoge to user ko flicker dikhega. Heavy work useLayoutEffect me daalne se paint delay hoti hai â€” isliye sparingly use karo. SSR me useLayoutEffect warning deta hai (DOM nahi hai server pe), isoLayoutEffect pattern use karte hain libraries me."`,
    example: `// âŒ Flicker â€” useEffect wrong case
function Popover() {
  const ref = useRef();
  const [offset, setOffset] = useState(0);
  useEffect(() => {
    const rect = ref.current.getBoundingClientRect();
    if (rect.right > window.innerWidth) setOffset(rect.right - window.innerWidth);
  }, []);
  // user sees wrong position, then correct â†’ flicker
  return <div ref={ref} style={{ marginRight: offset }}>...</div>;
}

// âœ… No flicker â€” useLayoutEffect
function PopoverGood() {
  const ref = useRef();
  const [offset, setOffset] = useState(0);
  useLayoutEffect(() => {
    const rect = ref.current.getBoundingClientRect();
    if (rect.right > window.innerWidth) setOffset(rect.right - window.innerWidth);
  }, []);
  return <div ref={ref} style={{ marginRight: offset }}>...</div>;
}

// âœ… Scroll to bottom
function Chat({ messages }) {
  const ref = useRef();
  useLayoutEffect(() => {
    ref.current.scrollTop = ref.current.scrollHeight;
  }, [messages]);
  return <div ref={ref}>{messages.map(m => <div key={m.id}>{m.text}</div>)}</div>;
}

// SSR-safe
const useIsoEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;`,
  },
  {
    question: "React Fragments â€” <>...</> vs <React.Fragment>",
    difficulty: 'Medium',
    answer: `A Fragment lets you return multiple elements from a component without adding an extra wrapper DOM node. Two syntaxes: the short <>...</> (most common) and the explicit <React.Fragment>...</React.Fragment>. The short form cannot accept a key prop; use the explicit form when rendering fragments in a list (map) and you need a key per fragment. Fragments are useful for table rows (<tr><td/></tr>) where a wrapper div would break HTML, for keeping the DOM clean, and for grouping siblings without unnecessary CSS implications. Internally they produce no DOM node â€” the children render as siblings of the parent.`,
    hinglish: `Fragments chota feature hai but React patterns me widely use hoti hain â€” specially when you don't want an extra <div>.

**Problem â€” React requires one root element:**
Pre-Fragment:
\\\`\\\`\\\`jsx
function UserInfo() {
  return (
    <>
      <h2>Rahul</h2>
      <p>Developer</p>
    </>
  );
}
// Without fragment â€” error: Adjacent JSX elements must be wrapped
\\\`\\\`\\\`

Pre-Fragment era me extra div lagana padta tha:
\\\`\\\`\\\`jsx
function UserInfo() {
  return (
    <div>
      <h2>Rahul</h2>
      <p>Developer</p>
    </div>
  );
}
\\\`\\\`\\\`
Div DOM me extra node banata hai â€” layout / CSS me unexpected.

**Fragment â€” no DOM node:**
\\\`\\\`\\\`jsx
function UserInfo() {
  return (
    <>
      <h2>Rahul</h2>
      <p>Developer</p>
    </>
  );
}
\\\`\\\`\\\`
DOM me:
\\\`\\\`\\\`html
<h2>Rahul</h2>
<p>Developer</p>
\\\`\\\`\\\`
Siblings of parent â€” koi wrapper nahi.

**Two syntaxes:**

**Short (most common):**
\\\`\\\`\\\`jsx
<>
  <A />
  <B />
</>
\\\`\\\`\\\`

**Explicit â€” key accept karne ke liye:**
\\\`\\\`\\\`jsx
<React.Fragment>
  <A />
  <B />
</React.Fragment>

<React.Fragment key="item">
  ...
</React.Fragment>
\\\`\\\`\\\`

Short form \\\`<>\\\` key accept nahi karta.

**Use case 1 â€” Table rows:**
\\\`\\\`\\\`jsx
function Row({ item }) {
  return (
    <>
      <td>{item.name}</td>
      <td>{item.age}</td>
      <td>{item.city}</td>
    </>
  );
}

<tbody>
  {items.map(item => (
    <tr key={item.id}>
      <Row item={item} />  {/* <tr> structure preserved */}
    </tr>
  ))}
</tbody>
\\\`\\\`\\\`
Div lagate to invalid HTML (<tr><div><td></td></div></tr> doesn't work).

**Use case 2 â€” Lists with grouped items:**
\\\`\\\`\\\`jsx
<dl>
  {items.map(item => (
    <React.Fragment key={item.id}>
      <dt>{item.term}</dt>
      <dd>{item.definition}</dd>
    </React.Fragment>
  ))}
</dl>
\\\`\\\`\\\`
Term/definition pair ko group karna but wrapper nahi.

**Use case 3 â€” Flex / Grid children:**
\\\`\\\`\\\`jsx
<div className="flex-row">
  {showAvatar && (
    <>
      <img src={user.avatar} />
      <span>{user.name}</span>
    </>
  )}
</div>
\\\`\\\`\\\`
Agar \\\`<div>\\\` wrap karte to flex child count badalta aur layout break hota.

**Use case 4 â€” Returning conditional with no wrapper:**
\\\`\\\`\\\`jsx
function Dropdown({ options, selected }) {
  return (
    <>
      <button>{selected}</button>
      {options.map(opt => <div key={opt}>{opt}</div>)}
    </>
  );
}
\\\`\\\`\\\`

**Internal structure â€” React.Fragment element type:**
Fragment React element hai type \\\`Symbol(react.fragment)\\\`:
\\\`\\\`\\\`jsx
const el = <>a</>;
// == React.createElement(React.Fragment, null, 'a')
\\\`\\\`\\\`

DOM level pe fragment matter nahi karta â€” React render me children ko inline kar deta hai.

**Common mistake â€” children prop confusion:**
\\\`\\\`\\\`jsx
function Wrapper({ children }) {
  return <>{children}</>;
}
\\\`\\\`\\\`
Yahan Wrapper DOM me kuch nahi add karta â€” sirf children render karta hai. Equivalent to just returning \\\`children\\\`.

**Fragment + array keys:**
Instead of fragment, kabhi kabhi array return kar sakte ho:
\\\`\\\`\\\`jsx
return [<h2 key="t">T</h2>, <p key="p">P</p>];
\\\`\\\`\\\`
But array me har child pe key chahiye warna warning. Fragment with key is cleaner.

**CSS gotcha â€” avoiding wrapper div:**
Legacy codebases me \\\`<div className="root">\\\` wrap karte the sirf styling ke liye â€” when styling actually belongs on outer element, fragment me remove kar sakte ho, child styling parent ke saath merge:

\\\`\\\`\\\`jsx
// Child had unnecessary div
function Icon() {
  return <div><svg>...</svg></div>;
}

// Better â€” let parent decide wrapping
function Icon() {
  return <svg>...</svg>;
}

// Or fragment when multiple
function Icon() {
  return <><svg /><span>label</span></>;
}
\\\`\\\`\\\`

**Interview answer:**
"Fragment \\\`<>...</>\\\` multiple elements return karne deta hai bina extra DOM wrapper node ke. Short syntax key prop accept nahi karta, so lists me \\\`<React.Fragment key={id}>\\\` explicit form use karte hain. Main use cases â€” table rows jahan \\\`<tr><div><td>\\\` invalid HTML hoti, dl me term+definition groups, flex/grid children count preserve karna, aur unnecessary wrapper divs se DOM clean rakhna. Internally Fragment ek special React element hai jiska DOM output zero hota â€” children directly parent ke siblings bante hain. Legacy wrapper divs jo sirf grouping ke liye the, inko Fragment me convert karne se CSS simpler ho jati hai aur DOM depth kam."`,
    example: `// Return multiple elements
function UserCard() {
  return (
    <>
      <h3>Rahul</h3>
      <p>Developer</p>
    </>
  );
}

// Table row as reusable component
function ItemRow({ item }) {
  return (
    <>
      <td>{item.name}</td>
      <td>{item.qty}</td>
      <td>{item.price}</td>
    </>
  );
}
<table>
  <tbody>
    {items.map(i => <tr key={i.id}><ItemRow item={i} /></tr>)}
  </tbody>
</table>

// Keyed fragment in a list
<dl>
  {glossary.map(entry => (
    <React.Fragment key={entry.term}>
      <dt>{entry.term}</dt>
      <dd>{entry.def}</dd>
    </React.Fragment>
  ))}
</dl>

// Conditional multiple elements
{showHeader && (
  <>
    <img src={logo} />
    <h1>Title</h1>
  </>
)}`,
  },
  {
    question: "useReducer vs useState â€” kab switch karen",
    difficulty: 'Medium',
    answer: `useReducer is useState's cousin for complex state. Prefer it when state has multiple fields that change together, when transitions are easier expressed as named actions (ADD, REMOVE, TOGGLE), when the next state depends on the previous in non-trivial ways, when child components need a stable dispatch to share a store, or when you want logic unit-testable (reducers are pure functions). Signature: const [state, dispatch] = useReducer(reducer, initialState). The reducer is (state, action) => newState â€” always return a new object, never mutate. dispatch's reference is stable across renders, so passing it deep via context avoids the useCallback dance.`,
    hinglish: `useState chota state chalane me ideal hai, useReducer bada structured state ya multiple actions ke liye.

**useState â€” simple flat state:**
\\\`\\\`\\\`jsx
const [count, setCount] = useState(0);
const [name, setName] = useState('');
const [open, setOpen] = useState(false);
\\\`\\\`\\\`
Each piece independent. Fine for small pieces.

**useState me complex state â€” pain points:**
\\\`\\\`\\\`jsx
function Form() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const submit = async () => {
    setSubmitting(true);
    setErrors({});
    try {
      await api.save({ name, email });
      setSuccess(true);
    } catch (e) {
      setErrors(e.fields);
    } finally {
      setSubmitting(false);
    }
  };
}
\\\`\\\`\\\`

5 setters, tightly related, aur multi-setState batching aur stale closures ke risks.

**useReducer â€” same thing structured:**
\\\`\\\`\\\`jsx
const initial = {
  name: '', email: '',
  errors: {}, submitting: false, success: false,
};

function reducer(state, action) {
  switch (action.type) {
    case 'SET_FIELD':
      return { ...state, [action.field]: action.value };
    case 'SUBMIT_START':
      return { ...state, submitting: true, errors: {} };
    case 'SUBMIT_SUCCESS':
      return { ...state, submitting: false, success: true };
    case 'SUBMIT_ERROR':
      return { ...state, submitting: false, errors: action.errors };
    default:
      return state;
  }
}

function Form() {
  const [state, dispatch] = useReducer(reducer, initial);

  const submit = async () => {
    dispatch({ type: 'SUBMIT_START' });
    try {
      await api.save(state);
      dispatch({ type: 'SUBMIT_SUCCESS' });
    } catch (e) {
      dispatch({ type: 'SUBMIT_ERROR', errors: e.fields });
    }
  };

  return (
    <input
      value={state.name}
      onChange={e => dispatch({ type: 'SET_FIELD', field: 'name', value: e.target.value })}
    />
  );
}
\\\`\\\`\\\`

Logic separate hai, test karna easy, actions named hain.

**Use useReducer when:**

1. **State has multiple interrelated fields** jo ek sath update hoti hain.
2. **Transitions named actions jaisi feel karen** â€” ADD_ITEM, REMOVE_ITEM, TOGGLE, SORT.
3. **Next state complex computation hai** â€” array filtering, nested object updates.
4. **Multiple components share same state via context** â€” reducer + context perfect combo.
5. **Testing logic independently** â€” reducer pure function hai, dispatch karo, state assert karo.
6. **Debug trace** chahiye â€” har action log kar do, time-travel debugging possible.

**Stable dispatch â€” important benefit:**
\\\`\\\`\\\`jsx
function Parent() {
  const [state, dispatch] = useReducer(reducer, initial);
  return <Child dispatch={dispatch} />;
}
\\\`\\\`\\\`
\\\`dispatch\\\` reference kabhi change nahi hoti â€” Child agar React.memo hai to re-render nahi hoga parent state change par.

Tulna with useState:
\\\`\\\`\\\`jsx
function Parent() {
  const [state, setState] = useState(initial);
  const updateField = useCallback(...);  // need useCallback or breaks memo
}
\\\`\\\`\\\`

**Lazy initialization:**
\\\`\\\`\\\`jsx
function init(initialArg) {
  return { count: initialArg };  // expensive computation here
}

const [state, dispatch] = useReducer(reducer, 10, init);
\\\`\\\`\\\`
Third argument \\\`init\\\` function â€” runs once with initialArg. Useful for localStorage reads, heavy derivations.

**Combine with Context â€” shared store:**
\\\`\\\`\\\`jsx
const StateCtx = createContext();
const DispatchCtx = createContext();

function Provider({ children }) {
  const [state, dispatch] = useReducer(reducer, initial);
  return (
    <DispatchCtx.Provider value={dispatch}>
      <StateCtx.Provider value={state}>
        {children}
      </StateCtx.Provider>
    </DispatchCtx.Provider>
  );
}

// Consumers
const state = useContext(StateCtx);
const dispatch = useContext(DispatchCtx);
\\\`\\\`\\\`

Dispatch context separate rakhne se consumers jo sirf dispatch karte hain (write-only) state change par re-render nahi hote. Flux/Redux pattern lite.

**Reducer immutability:**
Reducer **must return new state**, never mutate:
\\\`\\\`\\\`jsx
// âŒ Mutation â€” React won't re-render
case 'ADD_ITEM':
  state.items.push(action.item);
  return state;

// âœ… New array
case 'ADD_ITEM':
  return { ...state, items: [...state.items, action.item] };
\\\`\\\`\\\`

Immer library ke saath:
\\\`\\\`\\\`jsx
import { produce } from 'immer';
const reducer = produce((draft, action) => {
  switch (action.type) {
    case 'ADD_ITEM':
      draft.items.push(action.item); // draft mutation ok
  }
});
\\\`\\\`\\\`
Immer internally new immutable state return karta hai.

**useState se switch kab karen:**
Red flags:
- 4+ useState calls in one component
- setState calls batchy, dependent on each other
- Prop drilling dispatch-like functions
- Logic test karne me struggle

**useReducer vs Redux:**
useReducer local component state hai. Redux global app store. Patterns similar â€” Redux Toolkit me \\\`createSlice\\\` reducer + actions ek sath define karta hai.

**Interview answer:**
"useReducer useState ka cousin hai complex state ke liye. Switch tab karo jab multiple fields together update hoti hain (form with submitting/errors/success), jab transitions named actions jaisi lagti hain (ADD, TOGGLE, SUBMIT), jab next state computation non-trivial hai, ya jab deep children ko shared state access chahiye without prop drilling. Signature \\\`[state, dispatch] = useReducer(reducer, initial)\\\`. Two big benefits: dispatch ki reference stable hai so memoized children ko preserve karti hai, aur reducer pure function hone ki wajah se independently test ho sakti hai. Context + useReducer combo se lightweight Redux-like store banta hai. Immutability maintain karo â€” return new object every time, Immer library helpful hai."`,
    example: `// Shopping cart reducer
const initial = { items: [], total: 0 };

function cartReducer(state, action) {
  switch (action.type) {
    case 'ADD':
      return {
        items: [...state.items, action.item],
        total: state.total + action.item.price,
      };
    case 'REMOVE': {
      const removed = state.items.find(i => i.id === action.id);
      return {
        items: state.items.filter(i => i.id !== action.id),
        total: state.total - (removed?.price ?? 0),
      };
    }
    case 'CLEAR':
      return initial;
    default:
      return state;
  }
}

function Cart() {
  const [cart, dispatch] = useReducer(cartReducer, initial);

  return (
    <>
      <p>Total: \${cart.total}</p>
      <button onClick={() => dispatch({ type: 'ADD', item: { id: 1, price: 50 } })}>
        Add
      </button>
      <button onClick={() => dispatch({ type: 'CLEAR' })}>Clear</button>
      {cart.items.map(i => (
        <div key={i.id}>
          {i.id} â€” \${i.price}
          <button onClick={() => dispatch({ type: 'REMOVE', id: i.id })}>x</button>
        </div>
      ))}
    </>
  );
}

// Lazy init from localStorage
const [cart, dispatch] = useReducer(
  cartReducer,
  null,
  () => JSON.parse(localStorage.getItem('cart') ?? 'null') ?? initial,
);`,
  },
  {
    question: "Derived state anti-pattern â€” why storing computed values hurts",
    difficulty: 'Medium',
    answer: `Derived state means keeping in useState a value you can compute from existing props/state. It's an anti-pattern because now you have two sources of truth that can diverge â€” props change, but the derived state copy still shows the old value until you remember to sync via useEffect. Instead, compute derived values during render (filtered lists, totals, formatted strings, visibility). If the computation is expensive, wrap it in useMemo so React caches the result until deps change. Rare legitimate exceptions: when deriving and then letting the user edit the result (like a draft), you need separate state; otherwise prefer computing at render time.`,
    hinglish: `Bahut common beginner mistake â€” "props se initial state banao aur useState me rakho" â€” jo bugs ki chain start karti hai.

**The anti-pattern:**
\\\`\\\`\\\`jsx
function UserDisplay({ user }) {
  const [fullName, setFullName] = useState(user.first + ' ' + user.last);
  //                                           â†‘ captured once at mount

  return <h2>{fullName}</h2>;
}
\\\`\\\`\\\`

\\\`fullName\\\` state me rakha, initial value compute hui. Lekin parent user update karega to fullName wahi purana rahega â€” out of sync.

**Trying to fix with useEffect â€” ugly cascade:**
\\\`\\\`\\\`jsx
useEffect(() => {
  setFullName(user.first + ' ' + user.last);
}, [user.first, user.last]);
\\\`\\\`\\\`
Ab:
1. Extra render â€” props change par render 1, phir effect runs, setFullName, render 2.
2. Dependency array ki correctness remember karni padti hai.
3. More code for same result.

**The fix â€” just compute in render:**
\\\`\\\`\\\`jsx
function UserDisplay({ user }) {
  const fullName = user.first + ' ' + user.last; // computed every render
  return <h2>{fullName}</h2>;
}
\\\`\\\`\\\`
Fresh har render par â€” props ke sath hamesha in sync.

**Common anti-pattern examples:**

**1. Filtered list in state:**
\\\`\\\`\\\`jsx
// âŒ Bad
function List({ items, filter }) {
  const [filtered, setFiltered] = useState(items.filter(i => i.cat === filter));
  useEffect(() => {
    setFiltered(items.filter(i => i.cat === filter));
  }, [items, filter]);
}

// âœ… Good
function List({ items, filter }) {
  const filtered = items.filter(i => i.cat === filter);
  return <ul>{filtered.map(...)}</ul>;
}
\\\`\\\`\\\`

**2. Total in state:**
\\\`\\\`\\\`jsx
// âŒ Bad
const [total, setTotal] = useState(0);
useEffect(() => {
  setTotal(items.reduce((s, i) => s + i.price, 0));
}, [items]);

// âœ… Good
const total = items.reduce((s, i) => s + i.price, 0);
\\\`\\\`\\\`

**3. Visibility flags:**
\\\`\\\`\\\`jsx
// âŒ Bad
const [canSubmit, setCanSubmit] = useState(false);
useEffect(() => {
  setCanSubmit(name.length > 0 && email.includes('@'));
}, [name, email]);

// âœ… Good
const canSubmit = name.length > 0 && email.includes('@');
\\\`\\\`\\\`

**4. Mapped options:**
\\\`\\\`\\\`jsx
// âŒ Bad
const [options, setOptions] = useState([]);
useEffect(() => {
  setOptions(categories.map(c => ({ value: c.id, label: c.name })));
}, [categories]);

// âœ… Good
const options = categories.map(c => ({ value: c.id, label: c.name }));
\\\`\\\`\\\`

**Expensive computation â€” useMemo (not state):**
Agar derive karna costly hai (sorting 10,000 items, heavy regex):
\\\`\\\`\\\`jsx
const sorted = useMemo(
  () => items.slice().sort(complexCompare),
  [items],
);
\\\`\\\`\\\`

useMemo state nahi â€” sirf caching. Props/deps change par recompute, warna same reference. In-sync hamesha.

**When derived state is acceptable:**

**1. Edit draft of a prop:**
\\\`\\\`\\\`jsx
function EditForm({ user, onSave }) {
  const [draft, setDraft] = useState(user);
  // user prop initial, lekin user can edit
  // Save par onSave(draft) karo
}
\\\`\\\`\\\`
Yahan state is "user's edits that haven't been saved yet", not directly derived from \\\`user\\\` prop after the initial.

But handle "new user prop" case:
\\\`\\\`\\\`jsx
<EditForm key={user.id} user={user} />
\\\`\\\`\\\`
key change par reset ho jati state â€” proper way. Instead of \\\`useEffect(() => setDraft(user), [user])\\\` shenanigans.

**2. Transient animation state:**
Scroll position, hover state, animation progress â€” props se derive nahi, independent evolution.

**3. Keyed input with user interaction:**
\\\`\\\`\\\`jsx
function Search({ initialQuery }) {
  const [query, setQuery] = useState(initialQuery);
  // query = initial but user types new
}
\\\`\\\`\\\`

**Dan Abramov's rule:**
> "If some information never changes, don't put it in state. If some information is always recomputed from props/state, compute it in render."

**Red flags â€” you're probably doing derived state wrong:**
- useState + useEffect that just syncs from props
- Stale UI when props update
- "I need to reset state when prop changes"
- Can be computed cheaply from existing values

**Fix recipe:**
1. Remove useState.
2. Compute inline or in useMemo.
3. Delete sync useEffect.
4. Smaller, correct, less code.

**Reference stability for consumers:**
If derived value is used as useEffect dep or passed to memoized child:
\\\`\\\`\\\`jsx
const filtered = items.filter(...);  // new array every render

useEffect(() => {
  // runs every render â€” array ref changes
}, [filtered]);
\\\`\\\`\\\`

Fix â€” useMemo:
\\\`\\\`\\\`jsx
const filtered = useMemo(() => items.filter(...), [items]);
\\\`\\\`\\\`

**Interview answer:**
"Derived state means props ya existing state se computable value ko useState me store karna â€” ye anti-pattern hai kyunki ab two sources of truth hain jo diverge kar sakti hain. Jaise \\\`setFullName(user.first + ' ' + user.last)\\\` â€” user prop update hoga to fullName stale rahegi jab tak useEffect manually sync na kare, jo ek extra render aur unnecessary complexity banata hai. Fix simple â€” just compute during render; derived values props/state ke sath hamesha in sync rahte hain. Agar computation costly hai to useMemo use karo caching ke liye, state nahi. Legitimate exceptions sirf tab jab user actively edit kar raha ho draft (then use \\\`key\\\` prop for reset) ya state evolves independently. Dan Abramov ka rule: 'If it's computed, don't store it.'"`,
    example: `// âŒ Derived state anti-pattern
function Bad({ items }) {
  const [count, setCount] = useState(items.length);
  const [total, setTotal] = useState(items.reduce((a, i) => a + i.price, 0));
  useEffect(() => {
    setCount(items.length);
    setTotal(items.reduce((a, i) => a + i.price, 0));
  }, [items]);
  return <p>{count} items, total: {total}</p>;
}

// âœ… Just compute
function Good({ items }) {
  const count = items.length;
  const total = items.reduce((a, i) => a + i.price, 0);
  return <p>{count} items, total: {total}</p>;
}

// âœ… Expensive â€” useMemo (still not state)
function Sorted({ items, by }) {
  const sorted = useMemo(
    () => items.slice().sort((a, b) => a[by].localeCompare(b[by])),
    [items, by],
  );
  return <List items={sorted} />;
}

// âœ… Edit draft â€” legitimate state + key for reset
function EditUser({ user, onSave }) {
  const [draft, setDraft] = useState(user);
  return (
    <>
      <input value={draft.name} onChange={e => setDraft({ ...draft, name: e.target.value })} />
      <button onClick={() => onSave(draft)}>Save</button>
    </>
  );
}
// Parent: <EditUser key={user.id} user={user} onSave={save} />`,
  },
  {
    question: "forwardRef aur useImperativeHandle â€” custom component me ref access",
    difficulty: 'Hard',
    answer: `By default, refs attach only to DOM elements, not to custom components â€” <MyInput ref={r} /> gives you nothing. forwardRef wraps a component so a parent can pass a ref through to a DOM node (or imperative handle) inside: const MyInput = forwardRef((props, ref) => <input ref={ref} {...props} />). Use it for reusable inputs, buttons, text areas where the parent needs focus/measure/scroll. useImperativeHandle customizes what the ref exposes â€” instead of the raw DOM node, you expose an object with specific methods (focus, reset, scrollToTop) so the parent gets a controlled API. Use sparingly: imperative handles opt out of React's declarative model; prefer props when a declarative solution exists.`,
    hinglish: `Reusable UI libraries me yeh pattern essential hai â€” but over-use declarative React ki spirit tod deta hai.

**Problem â€” ref on custom component doesn't work:**
\\\`\\\`\\\`jsx
function MyInput(props) {
  return <input {...props} />;
}

function Parent() {
  const inputRef = useRef();
  return (
    <>
      <MyInput ref={inputRef} /> {/* ref ignored! Warning. */}
      <button onClick={() => inputRef.current.focus()}>Focus</button>
    </>
  );
}
\\\`\\\`\\\`

React custom components ko ref forward nahi karta by default â€” props me ref reach bhi nahi hoti.

**Solution 1 â€” forwardRef:**
\\\`\\\`\\\`jsx
import { forwardRef } from 'react';

const MyInput = forwardRef((props, ref) => {
  return <input ref={ref} {...props} />;
});

function Parent() {
  const inputRef = useRef();
  return (
    <>
      <MyInput ref={inputRef} />
      <button onClick={() => inputRef.current.focus()}>Focus</button>
    </>
  );
}
\\\`\\\`\\\`

Ab \\\`inputRef.current\\\` actual \\\`<input>\\\` DOM element hai. Focus, blur, select â€” sab kaam karte hain.

**Signature:**
\\\`\\\`\\\`jsx
forwardRef((props, ref) => JSX)
\\\`\\\`\\\`
Second argument ref hai â€” components ke props me ref automatically skip hoti hai, forwardRef me explicitly aati hai.

**React 19 (upcoming) â€” forwardRef optional:**
React 19 me \\\`ref\\\` normal prop ban jayega:
\\\`\\\`\\\`jsx
function MyInput({ ref, ...props }) {
  return <input ref={ref} {...props} />;
}
\\\`\\\`\\\`
No forwardRef wrapper needed. Backwards compat forwardRef still works. Yeh future-proof pattern.

**Problem with raw ref â€” exposes too much:**
\\\`\\\`\\\`jsx
const inputRef = useRef();
// Parent can do anything:
inputRef.current.focus();       // intended
inputRef.current.value = 'hi';  // bypass React state!
inputRef.current.remove();      // delete from DOM
\\\`\\\`\\\`

**Solution 2 â€” useImperativeHandle â€” controlled API:**
\\\`\\\`\\\`jsx
const MyInput = forwardRef((props, ref) => {
  const inputRef = useRef();

  useImperativeHandle(ref, () => ({
    focus: () => inputRef.current.focus(),
    clear: () => { inputRef.current.value = ''; },
    scrollIntoView: () => inputRef.current.scrollIntoView(),
    // No direct DOM exposure
  }), []);

  return <input ref={inputRef} {...props} />;
});

function Parent() {
  const myRef = useRef();
  // myRef.current has only { focus, clear, scrollIntoView }
  // Cannot do myRef.current.value = ... anymore â€” clean API
}
\\\`\\\`\\\`

Parent sirf aapke intended methods call kar sakta hai â€” black box encapsulation.

**Signature:**
\\\`\\\`\\\`jsx
useImperativeHandle(ref, () => exposedObject, [deps]);
\\\`\\\`\\\`
Third argument deps array like useEffect/useMemo.

**Real use cases:**

**1. Reusable form inputs:**
\\\`\\\`\\\`jsx
const PasswordInput = forwardRef((props, ref) => {
  const inputRef = useRef();
  useImperativeHandle(ref, () => ({
    focus: () => inputRef.current.focus(),
    reset: () => { inputRef.current.value = ''; props.onChange?.(''); },
  }));
  return <input type="password" ref={inputRef} {...props} />;
});

// Parent â€” reset on logout
function Form() {
  const pwdRef = useRef();
  const onLogout = () => pwdRef.current.reset();
  return <PasswordInput ref={pwdRef} />;
}
\\\`\\\`\\\`

**2. Modal control:**
\\\`\\\`\\\`jsx
const Modal = forwardRef((props, ref) => {
  const [open, setOpen] = useState(false);
  useImperativeHandle(ref, () => ({
    open: () => setOpen(true),
    close: () => setOpen(false),
    isOpen: () => open,
  }));
  if (!open) return null;
  return <div className="modal">{props.children}</div>;
});

function App() {
  const modalRef = useRef();
  return (
    <>
      <button onClick={() => modalRef.current.open()}>Open</button>
      <Modal ref={modalRef}>Hello</Modal>
    </>
  );
}
\\\`\\\`\\\`

**3. Video player control:**
\\\`\\\`\\\`jsx
const VideoPlayer = forwardRef((props, ref) => {
  const videoRef = useRef();
  useImperativeHandle(ref, () => ({
    play: () => videoRef.current.play(),
    pause: () => videoRef.current.pause(),
    seekTo: (t) => { videoRef.current.currentTime = t; },
  }));
  return <video ref={videoRef} src={props.src} />;
});
\\\`\\\`\\\`

**When to avoid â€” prefer declarative:**

**âŒ Imperative:**
\\\`\\\`\\\`jsx
<Modal ref={modalRef} />
modalRef.current.open();  // imperative trigger
\\\`\\\`\\\`

**âœ… Declarative:**
\\\`\\\`\\\`jsx
const [open, setOpen] = useState(false);
<Modal open={open} onClose={() => setOpen(false)} />
\\\`\\\`\\\`

Declarative preferable because:
- State in React, not scattered imperatively.
- Server-rendering safe.
- Debugging easier â€” state visible in React DevTools.
- Testing easier.

**Legitimate use for imperative:**
- Media controls (play/pause/seek).
- Focus management (focus input after modal opens).
- Scroll to position after action.
- Third-party library integration (open file picker, start measurement).
- Any imperative browser API (canvas, WebGL).

**TypeScript signatures:**
\\\`\\\`\\\`tsx
interface MyInputHandle {
  focus: () => void;
  reset: () => void;
}

const MyInput = forwardRef<MyInputHandle, { placeholder?: string }>((props, ref) => {
  const inputRef = useRef<HTMLInputElement>(null);
  useImperativeHandle(ref, () => ({
    focus: () => inputRef.current?.focus(),
    reset: () => { if (inputRef.current) inputRef.current.value = ''; },
  }));
  return <input ref={inputRef} {...props} />;
});
\\\`\\\`\\\`

**Common mistake â€” not passing ref to forwardRef:**
\\\`\\\`\\\`jsx
const MyInput = forwardRef((props) => {  // â† ref missing
  return <input />;
});
// Ref consumed but not used â€” nothing happens
\\\`\\\`\\\`

**useImperativeHandle deps:**
\\\`\\\`\\\`jsx
useImperativeHandle(ref, () => ({
  reset: () => resetFn(value),
}), [value]);  // important â€” value change par re-create karo
\\\`\\\`\\\`

**Interview answer:**
"Default me ref custom components me reach nahi hoti â€” forwardRef se parent ka ref inside pass hota hai jahan aap kisi DOM node ya imperative handle se attach karte ho. Simple forward me parent ko raw DOM milta hai jo over-exposure hai â€” useImperativeHandle se controlled API expose karte hain, sirf focus/reset/open jaisi methods, no direct DOM. Use cases reusable inputs, modals, video players, scroll controllers â€” anything imperative. Lekin main pehle declarative solution try karta hu â€” state + props â€” kyunki React ka main spirit declarative hai. Imperative handle sirf jab props se express nahi ho sakta (focus timing, media control). React 19 me ref normal prop ban raha hai so forwardRef wrapper deprecated ho jayega."`,
    example: `// Basic forwardRef
const MyInput = forwardRef((props, ref) => (
  <input ref={ref} {...props} />
));

function Form() {
  const ref = useRef();
  return (
    <>
      <MyInput ref={ref} placeholder="name" />
      <button onClick={() => ref.current.focus()}>Focus</button>
    </>
  );
}

// Custom handle with useImperativeHandle
const TextArea = forwardRef((props, ref) => {
  const taRef = useRef();
  useImperativeHandle(ref, () => ({
    focus: () => taRef.current.focus(),
    insertAtCursor: (text) => {
      const el = taRef.current;
      const start = el.selectionStart;
      el.value = el.value.slice(0, start) + text + el.value.slice(start);
      el.selectionStart = el.selectionEnd = start + text.length;
      el.focus();
    },
  }), []);
  return <textarea ref={taRef} {...props} />;
});

function Editor() {
  const ref = useRef();
  return (
    <>
      <TextArea ref={ref} />
      <button onClick={() => ref.current.insertAtCursor('@mention')}>
        Insert mention
      </button>
    </>
  );
}`,
  },
  {
    question: "CSR vs SSR aur hydration",
    difficulty: 'Hard',
    answer: `Client-side rendering (CSR) sends an empty HTML shell plus a JavaScript bundle; the browser downloads, parses, runs React, and only then builds the DOM. Fast after the first visit (cached JS) but slow initial paint and bad for SEO on content-heavy pages. Server-side rendering (SSR) runs React on the server to produce the full HTML, sent on first request â€” users see content immediately, search engines index easily. The server-generated HTML is non-interactive until React "hydrates" it: downloads the JS, walks the same tree, attaches event handlers, and takes over. React 18's streaming SSR + Selective Hydration lets interactive parts become responsive while slower parts stream in. Next.js and Remix are the common frameworks.`,
    hinglish: `Rendering strategies interview me senior-level question hai, especially performance aur SEO ke context me.

**Client-Side Rendering (CSR) â€” classic React SPA:**

Flow:
1. User URL hits server.
2. Server returns minimal HTML: \\\`<div id="root"></div>\\\` + \\\`<script src="bundle.js"></script>\\\`.
3. Browser downloads JS (500KB+).
4. JS runs, React mounts, API calls fire for data.
5. React renders, user sees content.

Time to first content: 2-5 seconds on slow network. Blank white page meanwhile.

\\\`\\\`\\\`html
<!-- What server sends -->
<!DOCTYPE html>
<html>
  <head><title>App</title></head>
  <body>
    <div id="root"></div>
    <script src="/bundle.js"></script>
  </body>
</html>
\\\`\\\`\\\`

**Pros:** cheap infra (static files), fast navigation after first load, interactive by design.
**Cons:** slow TTFP (time to first paint), bad SEO for crawlers that don't run JS well, poor perceived performance.

**Server-Side Rendering (SSR):**

Flow:
1. User URL hits server.
2. Server runs React (renderToString), produces full HTML with content.
3. Server sends complete HTML.
4. Browser paints immediately â€” user sees content.
5. JS bundle downloads in parallel.
6. React **hydrates** the HTML.

Time to first content: <500ms. HTML already visible.

\\\`\\\`\\\`html
<!-- Server pre-rendered -->
<div id="root">
  <header>Welcome Rahul</header>
  <main>
    <article>Full article content here...</article>
  </main>
</div>
<script src="/bundle.js"></script>
\\\`\\\`\\\`

**Pros:** fast first paint, great SEO, better for slow devices, meta tags server-generated.
**Cons:** server CPU cost, complex deployment, "flash" possibility if JS slow to load.

**Hydration â€” kya hai:**
HTML server pe pre-rendered aa gayi, lekin interactive nahi hai â€” koi event listener attached nahi, state empty. Hydration me React:

1. Download JS bundle.
2. Component tree ko server render jaisa hi dobara render kare (mentally).
3. HTML DOM se match kare â€” "same tree? good."
4. Event listeners attach kare, useState initial values set kare.
5. Effects run â€” useEffect fire.
6. App interactive ho jaata hai.

Hydration ke pehle: content visible lekin clicks kuch nahi karti.
Hydration ke baad: fully interactive.

**Entry point:**
\\\`\\\`\\\`jsx
// index.jsx â€” CSR
import { createRoot } from 'react-dom/client';
createRoot(document.getElementById('root')).render(<App />);

// Hydration â€” SSR
import { hydrateRoot } from 'react-dom/client';
hydrateRoot(document.getElementById('root'), <App />);
\\\`\\\`\\\`

**Hydration mismatch â€” famous error:**
Agar client-side render alag output deti hai server se:
\\\`\\\`\\\`
Error: Hydration failed because the initial UI does not match what was rendered on the server.
\\\`\\\`\\\`

Common causes:
- Server + client timestamps alag.
- \\\`Math.random()\\\`, \\\`Date.now()\\\` me difference.
- Browser-only APIs (window, document) check kiye bina use.
- Localization/timezone differences.

Fix:
\\\`\\\`\\\`jsx
const [mounted, setMounted] = useState(false);
useEffect(() => setMounted(true), []);

return mounted ? <ClientOnlyComponent /> : <Placeholder />;
\\\`\\\`\\\`

**Static Site Generation (SSG):**
SSR ka variant â€” build time pe HTML generate karo, CDN se serve karo:
\\\`\\\`\\\`
Build: React â†’ HTML files (static)
Request: CDN sends HTML (sub-100ms)
Hydration: same as SSR
\\\`\\\`\\\`
Blog, docs, marketing pages â€” perfect. Next.js \\\`getStaticProps\\\`, Gatsby.

**Incremental Static Regeneration (ISR):**
Static + periodic rebuild. Best of SSG + fresh data. Next.js \\\`revalidate\\\`.

**React 18 â€” Streaming SSR + Selective Hydration:**

Pre-React 18:
1. Server mounts entire tree.
2. All data must resolve.
3. Full HTML sent at once.
4. Client hydrates entire tree before interactive.

Slow data â†’ slow first paint. Fully blocking.

React 18 streaming:
\\\`\\\`\\\`jsx
<Suspense fallback={<Spinner />}>
  <SlowDataComponent />
</Suspense>
\\\`\\\`\\\`
1. Fast parts stream immediately (shell + loading state).
2. Server sends chunks as data resolves.
3. Browser progressively fills in.
4. Each chunk hydrates when ready â€” rest of app usable during.

**Selective Hydration:**
User clicks on sidebar â†’ React prioritizes hydrating sidebar, hydrate main area later. Interactivity feels instant.

**React Server Components (RSC) â€” next evolution:**
Components that render **only on server** â€” no JS bundle for them. Data fetch inline, no client-server boundary. Next.js App Router base.

**When to choose each:**

| | CSR | SSR | SSG |
|---|-----|-----|-----|
| Dashboard | âœ… | | |
| Marketing site | | | âœ… |
| E-commerce | | âœ… | |
| Blog | | | âœ… |
| Admin panel | âœ… | | |
| News site | | âœ… | |

**Frameworks:**
- **Next.js** â€” SSR + SSG + ISR + RSC, all modes.
- **Remix** â€” SSR-first, server mutations.
- **Gatsby** â€” SSG focus.
- **Vite SSR** â€” DIY setup.

**Metrics affected:**

| Metric | CSR | SSR |
|--------|-----|-----|
| TTFB (Time to First Byte) | Fast | Slower |
| FCP (First Contentful Paint) | Slow | Fast |
| LCP (Largest Contentful Paint) | Slow | Fast |
| TTI (Time to Interactive) | Medium | Medium |

**SEO:**
Google abhi JS execute karta hai lekin:
- Complex SPAs still indexing issues.
- Social cards (OG tags) need server HTML â€” crawlers don't run JS.
- SSR meta tags dynamic per route.

**Interview answer:**
"CSR me server khali shell bhejta hai + JS bundle; client pe React mount karke render karta hai â€” slow TTFP, bad SEO, cheap infra. SSR me server React run karke full HTML pre-generate karta hai aur bhejta hai â€” fast first paint, great SEO, server CPU cost. Dono me hydration critical step hai â€” pre-rendered HTML non-interactive hoti hai jab tak React client pe download hoke event listeners attach na kare. Hydration mismatch error aaje jab client render server se diverge kare â€” random values, timezone differences se. React 18 ne Streaming SSR aur Selective Hydration add kiye â€” Suspense boundaries chunks me progressive stream karti hain, user interaction wali parts pehle hydrate hoti hain. Choice use case par â€” marketing sites SSG, ecommerce SSR, admin dashboards CSR. Next.js, Remix saari strategies support karte hain."`,
    example: `// CSR mount
import { createRoot } from 'react-dom/client';
createRoot(document.getElementById('root')).render(<App />);

// SSR mount (hydration)
import { hydrateRoot } from 'react-dom/client';
hydrateRoot(document.getElementById('root'), <App />);

// Node.js server generating HTML
import { renderToString } from 'react-dom/server';

app.get('/*', (req, res) => {
  const html = renderToString(<App url={req.url} />);
  res.send(\`
    <!DOCTYPE html>
    <html>
      <head><title>App</title></head>
      <body>
        <div id="root">\${html}</div>
        <script src="/bundle.js"></script>
      </body>
    </html>
  \`);
});

// Hydration mismatch fix
function TimeDisplay() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return <span>--:--</span>;  // placeholder during SSR
  return <span>{new Date().toLocaleTimeString()}</span>;
}

// React 18 streaming with Suspense
function Page() {
  return (
    <main>
      <Header />
      <Suspense fallback={<Spinner />}>
        <SlowFeed />
      </Suspense>
    </main>
  );
}`,
  },
  {
    question: "Large list virtualization â€” thousands of rows render",
    difficulty: 'Hard',
    answer: `Rendering 10,000 rows in React is slow because the DOM has 10,000 nodes â€” layout, paint, scroll all suffer. Virtualization (also called windowing) renders only the rows currently visible in the viewport plus a small buffer; as the user scrolls, rows outside slide out of the DOM and new ones slide in. react-window and react-virtualized are the standard libraries. Key wins: constant DOM size regardless of data count, smooth 60fps scrolling, less memory. Downsides: find-in-page (Ctrl+F) only searches rendered rows; measurement of variable heights needs extra work; some screen readers see fewer items. Use when row count exceeds a few hundred and rows are moderate size.`,
    hinglish: `Yeh performance scale karne ka standard technique hai â€” list big ho toh aur koi raasta nahi.

**Problem â€” naive rendering:**
\\\`\\\`\\\`jsx
function BigList({ items }) {
  return (
    <ul>
      {items.map(i => <Row key={i.id} item={i} />)}
    </ul>
  );
}
// 10,000 items = 10,000 <Row> components = 10,000+ DOM nodes
\\\`\\\`\\\`

Impact:
- Initial render slow (seconds).
- Scroll janky â€” layout recalc on every scroll.
- Memory â€” each DOM node ~1-2KB, so 20-30MB just for the list.
- Paint time long â€” browser paints all 10,000 even if most are offscreen.

**Virtualization idea:**
Container ka height fixed hai (say 500px), each row 50px â€” matlab 10 rows visible at a time. So 10 rows DOM me rakho, baaki ke scroll position se calculate karo kaunse dikhne chahiye.

\\\`\\\`\\\`
Viewport (500px)
â”Œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”
â”‚ Row 23      â”‚ â† actually in DOM
â”‚ Row 24      â”‚
â”‚ Row 25      â”‚
â”‚ ...         â”‚ (10 visible)
â”‚ Row 32      â”‚
â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜
     â†“ scroll
Rows 1-22, 33-10000 â†’ NOT in DOM, just placeholder space
\\\`\\\`\\\`

**react-window â€” most popular:**

\\\`\\\`\\\`jsx
import { FixedSizeList as List } from 'react-window';

function Row({ index, style }) {
  return <div style={style}>Row {index}</div>;
}

function BigList() {
  return (
    <List
      height={500}
      itemCount={10000}
      itemSize={50}
      width="100%"
    >
      {Row}
    </List>
  );
}
\\\`\\\`\\\`

List DOM me sirf visible + buffer (~15-20 rows) rakhegi. Scroll â€” buffer window slide karti hai, DOM nodes recycle hoti hain.

**Props:**
- \\\`height\\\` â€” container height
- \\\`itemCount\\\` â€” total items
- \\\`itemSize\\\` â€” each row height (fixed)
- \\\`width\\\` â€” container width

\\\`style\\\` prop row ko position (absolute positioning se) â€” critical to spread.

**Variable heights â€” VariableSizeList:**
\\\`\\\`\\\`jsx
import { VariableSizeList as List } from 'react-window';

const getItemSize = (index) => items[index].height;

<List
  height={500}
  itemCount={items.length}
  itemSize={getItemSize}
>
  {Row}
</List>
\\\`\\\`\\\`

Dynamic heights thode slower aur measurement complex â€” react-virtualized me AutoSizer available.

**Grid â€” 2D virtualization:**
\\\`\\\`\\\`jsx
import { FixedSizeGrid as Grid } from 'react-window';

<Grid
  columnCount={1000}
  columnWidth={100}
  rowCount={1000}
  rowHeight={50}
  height={500}
  width={800}
>
  {Cell}
</Grid>
\\\`\\\`\\\`

Rows x columns â€” only visible cells rendered. Spreadsheets, large tables.

**Intersection Observer approach (manual):**
\\\`\\\`\\\`jsx
function VirtualList({ items, rowHeight = 50, overscan = 5 }) {
  const [range, setRange] = useState({ start: 0, end: 20 });
  const containerRef = useRef();

  useEffect(() => {
    const el = containerRef.current;
    const onScroll = () => {
      const start = Math.floor(el.scrollTop / rowHeight);
      const end = start + Math.ceil(el.clientHeight / rowHeight);
      setRange({
        start: Math.max(0, start - overscan),
        end: Math.min(items.length, end + overscan),
      });
    };
    el.addEventListener('scroll', onScroll);
    return () => el.removeEventListener('scroll', onScroll);
  }, [items.length, rowHeight]);

  return (
    <div ref={containerRef} style={{ height: 500, overflow: 'auto' }}>
      <div style={{ height: items.length * rowHeight, position: 'relative' }}>
        {items.slice(range.start, range.end).map((item, i) => (
          <div
            key={item.id}
            style={{
              position: 'absolute',
              top: (range.start + i) * rowHeight,
              height: rowHeight,
              width: '100%',
            }}
          >
            {item.name}
          </div>
        ))}
      </div>
    </div>
  );
}
\\\`\\\`\\\`

DIY â€” understand hota hai but libraries corner cases handle karti hain (resize, dynamic sizes, keyboard nav).

**Alternatives â€” tanstack/react-virtual:**
Modern lib, headless, supports advanced features:
\\\`\\\`\\\`jsx
import { useVirtualizer } from '@tanstack/react-virtual';

function List({ items }) {
  const parentRef = useRef();
  const rowVirtualizer = useVirtualizer({
    count: items.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => 50,
  });

  return (
    <div ref={parentRef} style={{ height: 500, overflow: 'auto' }}>
      <div style={{ height: rowVirtualizer.getTotalSize(), position: 'relative' }}>
        {rowVirtualizer.getVirtualItems().map(virtualRow => (
          <div
            key={virtualRow.key}
            style={{
              position: 'absolute',
              top: virtualRow.start,
              height: virtualRow.size,
              width: '100%',
            }}
          >
            {items[virtualRow.index].name}
          </div>
        ))}
      </div>
    </div>
  );
}
\\\`\\\`\\\`

**Trade-offs â€” downsides:**

**1. Find-in-page (Ctrl+F):**
Browser only searches rendered DOM. Offscreen rows invisible to Ctrl+F.
Mitigation: custom search UI that filters data, or disable virtualization when user triggers search.

**2. Accessibility:**
Screen readers see only rendered items â€” totalCount ki awareness kam. aria-rowcount, aria-rowindex set karo properly.

**3. Variable heights measurement:**
Dynamic content jaise comments â€” need to measure. ResizeObserver + cache or estimate.

**4. Scroll restoration:**
Browser tabs back â†’ scroll position may not restore because rows weren't in DOM.

**5. Anchor links (#id):**
Agar aap \\\`#row-500\\\` deep-link karte ho, element rendered nahi so scrollIntoView fail. Manually scrollTo use karo based on index.

**When to virtualize:**
- > 500 items with moderate complexity.
- > 100 items with heavy per-row rendering.
- Scroll feels janky.
- Memory concerns (mobile).

**When not to virtualize:**
- < 100 items.
- Simple rows.
- Need Ctrl+F.
- Anchor-link heavy pages.

**React Native equivalent:**
\\\`FlatList\\\` already virtualized by default. \\\`VirtualizedList\\\` lower-level.

**Interview answer:**
"Virtualization (windowing) matlab list ki sirf visible rows render karna, baaki ke liye space maintain karna â€” DOM constant size rehti hai regardless of total count. react-window ya tanstack/react-virtual standard libraries hain â€” FixedSizeList fixed heights ke liye, VariableSizeList ya dynamic measurement for variable. Row component ko library se diya hua \\\`style\\\` prop spread karna important hai â€” isi se absolute positioning hoti hai. Trade-offs: Ctrl+F only renders rows searches, screen readers ko total count manually bataana padta hai via aria attrs, anchor links scroll fail ho sakte hain. 500+ items se zyada hon ya rendering heavy ho tabhi use karo â€” small lists me complexity worth nahi. React Native me FlatList already virtualized by default."`,
    example: `// react-window basic
import { FixedSizeList as List } from 'react-window';

function Row({ index, style, data }) {
  const item = data[index];
  return (
    <div style={style}>
      <strong>{item.name}</strong> â€” {item.email}
    </div>
  );
}

function ContactList({ contacts }) {
  return (
    <List
      height={600}
      itemCount={contacts.length}
      itemSize={60}
      width="100%"
      itemData={contacts}
    >
      {Row}
    </List>
  );
}

// 100,000 contacts render smoothly

// With variable heights
import { VariableSizeList } from 'react-window';

function Chat({ messages }) {
  return (
    <VariableSizeList
      height={500}
      itemCount={messages.length}
      itemSize={(i) => messages[i].text.length > 100 ? 120 : 60}
      width="100%"
    >
      {({ index, style }) => (
        <div style={style}>{messages[index].text}</div>
      )}
    </VariableSizeList>
  );
}`,
  },

  {
    question: "PropTypes aur default props in modern React",
    difficulty: 'Medium',
    answer: `PropTypes provides runtime type checking for props in development â€” nothing in production. Install prop-types, define MyComponent.propTypes = { name: PropTypes.string.isRequired, age: PropTypes.number }, and React logs a warning when props don't match. In TypeScript projects, PropTypes are redundant because the compiler catches issues at build time â€” most new codebases skip PropTypes entirely. Default props today are usually set via destructuring defaults: function Button({ type = 'button', size = 'md' }) â€” the old static defaultProps on function components is being deprecated. Use defaultProps only for class components (still fine) or legacy codebases. For required props without a sensible default, document via types and let the warning or TypeScript error guide callers.`,
    hinglish: `PropTypes aur defaultProps React ki documentation aur dev-time safety ke tools hain â€” but modern TypeScript ke saath inka role kam ho gaya.

**PropTypes â€” runtime type check (development only):**

Install:
\\\`\\\`\\\`
npm install prop-types
\\\`\\\`\\\`

Usage:
\\\`\\\`\\\`jsx
import PropTypes from 'prop-types';

function UserCard({ name, age, email, isAdmin, onLogout }) {
  return <div>{name} â€” {age}</div>;
}

UserCard.propTypes = {
  name: PropTypes.string.isRequired,
  age: PropTypes.number,
  email: PropTypes.string.isRequired,
  isAdmin: PropTypes.bool,
  onLogout: PropTypes.func,
};
\\\`\\\`\\\`

Wrong props pe console warning:
\\\`\\\`\\\`
Warning: Failed prop type: The prop \`age\` is marked as required in \`UserCard\`,
but its value is \`undefined\`.
\\\`\\\`\\\`

**Production me strip:**
React production build me PropTypes code dead-code eliminated hoti hai â€” zero overhead. Development me helpful warnings.

**Available validators:**
\\\`\\\`\\\`jsx
MyComp.propTypes = {
  // Primitives
  str: PropTypes.string,
  num: PropTypes.number,
  bool: PropTypes.bool,
  fn: PropTypes.func,
  obj: PropTypes.object,
  arr: PropTypes.array,
  sym: PropTypes.symbol,

  // Any JS value
  anything: PropTypes.any,

  // React
  node: PropTypes.node,       // anything renderable (number, string, element, array)
  element: PropTypes.element, // React element (<Foo />)
  elementType: PropTypes.elementType, // 'div' or component

  // Enum
  size: PropTypes.oneOf(['sm', 'md', 'lg']),

  // Union
  id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),

  // Arrays of
  tags: PropTypes.arrayOf(PropTypes.string),
  users: PropTypes.arrayOf(PropTypes.shape({ id: PropTypes.number, name: PropTypes.string })),

  // Object with specific shape
  user: PropTypes.shape({
    id: PropTypes.number.isRequired,
    name: PropTypes.string.isRequired,
    email: PropTypes.string,
  }),

  // Object with same-shape values
  counts: PropTypes.objectOf(PropTypes.number),

  // Instance of class
  date: PropTypes.instanceOf(Date),

  // Custom validator
  customProp: (props, propName, componentName) => {
    if (!/^[a-z]+$/.test(props[propName])) {
      return new Error(\`Invalid \\\${propName}\`);
    }
  },
};
\\\`\\\`\\\`

**TypeScript equivalent â€” compile-time:**
\\\`\\\`\\\`tsx
interface UserCardProps {
  name: string;         // required by default
  age?: number;         // optional
  email: string;
  isAdmin?: boolean;
  onLogout?: () => void;
}

function UserCard({ name, age, email, isAdmin, onLogout }: UserCardProps) {
  return <div>{name}</div>;
}
\\\`\\\`\\\`

Fayde TypeScript ke:
- Build time pe pakad, runtime nahi.
- Autocomplete in IDE.
- Refactor-safe â€” rename propagates.
- No bundle size cost.

**Modern codebases: TypeScript > PropTypes.** New projects me PropTypes mostly skip hoti hain.

**Default props â€” modern way:**

**Destructuring defaults:**
\\\`\\\`\\\`jsx
function Button({
  type = 'button',
  size = 'md',
  variant = 'primary',
  children,
  onClick,
}) {
  return <button type={type} className={\\\`btn btn-\\\${size} btn-\\\${variant}\\\`} onClick={onClick}>{children}</button>;
}
\\\`\\\`\\\`

Default kicks in sirf tab jab prop \\\`undefined\\\` hai â€” \\\`null\\\` pass karoge to \\\`null\\\` hi aayega.

**Static defaultProps â€” legacy:**
\\\`\\\`\\\`jsx
function Button({ type, size }) {
  return <button type={type} className={\\\`btn-\\\${size}\\\`} />;
}

Button.defaultProps = {
  type: 'button',
  size: 'md',
};
\\\`\\\`\\\`

React team function components ke liye defaultProps deprecate kar raha hai. Reasons:
- Destructuring defaults cleaner hai.
- TypeScript sath me better.
- Easier to read at call site.

Class components me defaultProps abhi bhi standard:
\\\`\\\`\\\`jsx
class Button extends React.Component {
  static defaultProps = { type: 'button', size: 'md' };
  render() { ... }
}
\\\`\\\`\\\`

**Default props gotcha â€” explicit undefined vs missing:**
\\\`\\\`\\\`jsx
<Button type={userPref} />
// If userPref is undefined â€” default 'button' used (good).
// If userPref is null â€” null used (may cause issue).
\\\`\\\`\\\`

Fix for null cases:
\\\`\\\`\\\`jsx
function Button({ type }) {
  type = type ?? 'button';  // nullish coalescing handles null
}
\\\`\\\`\\\`

**Default props for complex objects:**
Default parameter har render par naya object:
\\\`\\\`\\\`jsx
function Comp({ config = { theme: 'dark' } }) { ... }
// Every render: new {theme:'dark'} object
// Breaks memo'd children taking config
\\\`\\\`\\\`

Fix â€” module-level constant:
\\\`\\\`\\\`jsx
const DEFAULT_CONFIG = { theme: 'dark' };
function Comp({ config = DEFAULT_CONFIG }) { ... }
// Same reference always
\\\`\\\`\\\`

**PropTypes + TypeScript â€” redundant:**
TypeScript interface already covers it. Keeping both is maintenance cost.

**Documentation â€” why these tools exist:**
Even if TypeScript hai, PropTypes / interface:
- Tells readers "yeh component kya expect karta hai".
- Enforces intended usage.
- Catches typos at consumer side.

In documentation generators (Storybook, react-docgen) same info surface karte hain.

**When PropTypes still useful:**
- JavaScript-only codebase (no TS).
- Public npm package where consumers may not use TS.
- Runtime validation from server data (TS types are compile-time only).

**Modern alternatives:**
- **Zod** â€” schema validation at runtime + TS types.
- **io-ts** â€” functional validators.
- **TypeScript + runtime schema** â€” Zod/Yup for form validation + types.

**Interview answer:**
"PropTypes runtime me props validate karti hai development me â€” wrong type pe console warning, production me strip ho jaati hai. TypeScript codebases me PropTypes mostly redundant hain kyunki compile-time safety zyada strong aur efficient hai, aur IDE autocomplete milti hai. Default props modern React me destructuring defaults se karte hain (\\\`{ type = 'button' }\\\`) â€” Button.defaultProps function components ke liye deprecate ho raha hai. Default parameter sirf \\\`undefined\\\` par kicks in, \\\`null\\\` par nahi â€” so defensive me nullish coalescing use karo. Complex object defaults ko module-level constant banake default parameter me reference pass karo, warna har render par naya object memo tod deta hai. Public npm packages me jahan consumers TS use na kare, PropTypes abhi bhi useful hai."`,
    example: `// PropTypes (JS-only codebase)
import PropTypes from 'prop-types';

function Avatar({ src, size = 40, alt }) {
  return <img src={src} width={size} height={size} alt={alt} />;
}

Avatar.propTypes = {
  src: PropTypes.string.isRequired,
  size: PropTypes.number,
  alt: PropTypes.string.isRequired,
};

// TypeScript (modern)
interface AvatarProps {
  src: string;
  size?: number;
  alt: string;
}

function AvatarTS({ src, size = 40, alt }: AvatarProps) {
  return <img src={src} width={size} height={size} alt={alt} />;
}

// Avoid new object every render
const DEFAULT_THEME = { bg: '#fff', fg: '#000' };
function Panel({ theme = DEFAULT_THEME }) {
  // stable reference across renders
}

// Null handling
function Card({ title }) {
  const displayTitle = title ?? 'Untitled';
  return <h3>{displayTitle}</h3>;
}`,
  },
  {
    question: "useId hook â€” unique IDs ke liye stable identifier",
    difficulty: 'Medium',
    answer: `useId returns a stable unique ID string for a component instance. Use it to associate form labels with inputs (htmlFor/id), to link aria attributes (aria-describedby, aria-labelledby) to related elements, and to avoid ID collisions when a component is used many times on a page. Unlike Math.random() or a counter, useId returns the same ID across re-renders and is safe for server-side rendering â€” client and server produce matching IDs, preventing hydration mismatches. Don't use it as a list key; it's designed for one ID per component, not per list item. You can combine the base ID with a suffix (\${id}-email) when a single component has several related elements.`,
    hinglish: `Yeh React 18 me introduce hua chota but important hook â€” ID collisions aur SSR hydration issues solve karta hai.

**Problem â€” unique IDs chahiye labels/inputs me:**
\\\`\\\`\\\`jsx
function LoginForm() {
  return (
    <>
      <label htmlFor="email">Email</label>
      <input id="email" />
      <label htmlFor="password">Password</label>
      <input id="password" />
    </>
  );
}
\\\`\\\`\\\`

Agar component multiple times render ho (do login forms ek page pe), same \\\`id="email"\\\` repeat â€” HTML invalid hoti hai, aur label click karne pe konsa input focus hoga unclear.

**Old workarounds â€” flawed:**

**1. Math.random() / uuid â€” SSR hydration mismatch:**
\\\`\\\`\\\`jsx
const id = useRef(Math.random().toString(36));
// Server renders id="0.234..."
// Client generates id="0.892..."
// Hydration mismatch!
\\\`\\\`\\\`

**2. Counter:**
\\\`\\\`\\\`jsx
let counter = 0;
const id = useRef(\\\`id-\\\${counter++}\\\`);
// Server/client order mismatch possible
// Also module-scoped counter bugs
\\\`\\\`\\\`

**useId â€” React's answer (React 18+):**
\\\`\\\`\\\`jsx
import { useId } from 'react';

function LoginForm() {
  const emailId = useId();
  const passwordId = useId();

  return (
    <>
      <label htmlFor={emailId}>Email</label>
      <input id={emailId} />
      <label htmlFor={passwordId}>Password</label>
      <input id={passwordId} />
    </>
  );
}
\\\`\\\`\\\`

Properties:
- **Stable across renders** â€” same component instance, same ID.
- **Unique per instance** â€” 2 LoginForm's get different IDs.
- **SSR safe** â€” server and client produce same IDs.
- **Opaque format** â€” like \\\`:r0:\\\` or \\\`:r1:\\\`, don't rely on structure.

**Multiple related elements â€” add suffix:**
\\\`\\\`\\\`jsx
function FormField({ label, type }) {
  const id = useId();
  const emailId = \\\`\\\${id}-email\\\`;
  const errorId = \\\`\\\${id}-error\\\`;

  return (
    <>
      <label htmlFor={emailId}>{label}</label>
      <input id={emailId} type={type} aria-describedby={errorId} />
      <span id={errorId} role="alert">{error}</span>
    </>
  );
}
\\\`\\\`\\\`

Ek \\\`useId()\\\` se multiple IDs derive karo â€” doosra useId call karne ki zarurat nahi.

**Common use cases:**

**1. Form label/input:**
\\\`\\\`\\\`jsx
const id = useId();
<label htmlFor={id}>Name</label>
<input id={id} />
\\\`\\\`\\\`

**2. aria-labelledby / aria-describedby:**
\\\`\\\`\\\`jsx
const headingId = useId();
<div role="dialog" aria-labelledby={headingId}>
  <h2 id={headingId}>Confirm Delete</h2>
</div>
\\\`\\\`\\\`

**3. Tooltip trigger + content:**
\\\`\\\`\\\`jsx
const tipId = useId();
<button aria-describedby={tipId}>Info</button>
<div role="tooltip" id={tipId}>More info here</div>
\\\`\\\`\\\`

**4. Checkbox groups:**
\\\`\\\`\\\`jsx
function CheckboxGroup({ options }) {
  const baseId = useId();
  return options.map((opt, i) => (
    <label key={opt}>
      <input id={\\\`\\\${baseId}-\\\${i}\\\`} type="checkbox" />
      {opt}
    </label>
  ));
}
\\\`\\\`\\\`

**Don't use for:**

**1. List keys:**
\\\`\\\`\\\`jsx
// âŒ Wrong â€” useId is one per instance, not per item
items.map(item => <Row key={useId()} />);  // Hook in loop â€” error
items.map(item => <Row key={id} />);        // All items same key â€” bug

// âœ… Use stable id from data
items.map(item => <Row key={item.id} />);
\\\`\\\`\\\`

**2. CSS selectors (except unique IDs):**
useId produces strings like \\\`:r0:\\\` â€” valid for DOM id but tricky for CSS (colons need escaping). Don't rely on selector targeting unless escaped.

**3. Keys that need to be guessable:**
useId is opaque â€” don't hardcode routes/paths depending on it.

**React 17 fallback:**
React <18 me useId available nahi. Fallback:
\\\`\\\`\\\`jsx
import { nanoid } from 'nanoid';

function useStableId() {
  const [id] = useState(() => nanoid());
  return id;
}
\\\`\\\`\\\`
Lekin SSR hydration bugs ka risk â€” useId officially fix karta hai.

**SSR behavior:**
Server renders tree, useId assigns \\\`:r0:\\\`, \\\`:r1:\\\`... based on render order. Client hydrates same tree, assigns same IDs in same order. Match.

**Microfrontends / multiple React roots:**
Separate roots alag identifier prefix use karte hain to avoid collision. ReactDOM.createRoot me pass kar sakte ho:
\\\`\\\`\\\`jsx
import { createRoot } from 'react-dom/client';
const root = createRoot(container, {
  identifierPrefix: 'app-',
});
// Now useId returns :app-r0: etc
\\\`\\\`\\\`

**Alternative â€” generate at build time:**
Design systems kabhi build time pe IDs bake karte hain. Not useful for reusable components.

**react-aria, radix-ui:**
These libraries pehle apni implementations use karte the; React 18 ke baad useId switch ho gaye.

**TypeScript:**
\\\`\\\`\\\`tsx
const id: string = useId();
\\\`\\\`\\\`
Normal string type.

**Interview answer:**
"useId React 18 me introduce hua ek hook jo stable aur unique ID string return karta hai component instance ke liye. Primary use labels aur inputs link karne (\\\`htmlFor\\\`), aria attributes jaise \\\`aria-labelledby\\\` / \\\`aria-describedby\\\`, aur same component multiple times render hone par ID collision avoid karna. Math.random ya counter se better hai kyunki server aur client same IDs generate karte hain â€” SSR hydration mismatch nahi hoti. Ek useId ka result base banake suffix add karke multiple IDs derive kar sakte hain â€” har related element ke liye naya hook call karne ki zarurat nahi. Don't use as list keys â€” stable data id better hai, aur hooks rules loop me useId call ko allow nahi karte."`,
    example: `import { useId } from 'react';

function FormField({ label, type = 'text', error }) {
  const id = useId();
  const inputId = \`\${id}-input\`;
  const errorId = \`\${id}-error\`;

  return (
    <div>
      <label htmlFor={inputId}>{label}</label>
      <input
        id={inputId}
        type={type}
        aria-invalid={!!error}
        aria-describedby={error ? errorId : undefined}
      />
      {error && <span id={errorId} role="alert">{error}</span>}
    </div>
  );
}

// Multiple same forms â€” different IDs automatically
function Page() {
  return (
    <>
      <FormField label="Email" />
      <FormField label="Confirm Email" />
      {/* Two separate IDs â€” no collision */}
    </>
  );
}

// Dialog with aria-labelledby
function ConfirmDialog({ title, children }) {
  const titleId = useId();
  return (
    <div role="dialog" aria-labelledby={titleId}>
      <h2 id={titleId}>{title}</h2>
      {children}
    </div>
  );
}`,
  },
  {
    question: "useTransition â€” urgent vs non-urgent updates",
    difficulty: 'Hard',
    answer: `useTransition lets you mark certain state updates as non-urgent "transitions" so React can keep the UI responsive while expensive work renders in the background. Signature: const [isPending, startTransition] = useTransition(). Wrap the heavy setState in startTransition(() => setFilteredList(computeFilter(input))); the current input stays snappy while the filtered list re-renders without blocking keystrokes. isPending tells you a transition is in progress â€” show a subtle indicator without replacing the whole UI. Great for filter/search over large lists, tab switches with heavy content, and route transitions. Not for data fetching (that's Suspense).`,
    hinglish: `React 18 ka concurrent features ka star â€” jank-free UIs banane ka primary tool.

**Problem â€” urgent + heavy updates clash:**
\\\`\\\`\\\`jsx
function Search() {
  const [input, setInput] = useState('');
  const [results, setResults] = useState(largeList);

  const handleChange = (e) => {
    const value = e.target.value;
    setInput(value);
    setResults(largeList.filter(item => item.name.includes(value)));
    // 10,000 item filter â€” slow
  };

  return <input value={input} onChange={handleChange} />;
}
\\\`\\\`\\\`

Flow: Type â†’ setInput â†’ setResults â†’ both updates batched â†’ render blocks on filter computation â†’ next keystroke delayed.

User experience: typing laggy, cursor stutters.

**useTransition â€” split urgent from non-urgent:**
\\\`\\\`\\\`jsx
import { useTransition } from 'react';

function Search() {
  const [input, setInput] = useState('');
  const [results, setResults] = useState(largeList);
  const [isPending, startTransition] = useTransition();

  const handleChange = (e) => {
    const value = e.target.value;
    setInput(value);                                    // urgent â€” typing immediate

    startTransition(() => {
      setResults(largeList.filter(i => i.name.includes(value))); // non-urgent â€” background
    });
  };

  return (
    <>
      <input value={input} onChange={handleChange} />
      {isPending && <span>Filtering...</span>}
      <List items={results} />
    </>
  );
}
\\\`\\\`\\\`

Flow: Type â†’ setInput renders immediately â†’ startTransition schedules heavy filter in background â†’ React can pause/interrupt if new keystroke comes.

**Semantics:**

**Urgent update (normal setState):**
- Direct interactions â€” typing, clicking, dragging.
- Should feel instant.
- Cannot be interrupted.

**Transition update (inside startTransition):**
- Derived heavy work â€” computed lists, chart re-renders, route changes.
- Can be interrupted by urgent updates.
- React renders when there's time, not blocking urgent work.

**isPending:**
\\\`\\\`\\\`jsx
const [isPending, startTransition] = useTransition();
\\\`\\\`\\\`

\\\`isPending\\\` boolean:
- \\\`true\\\` â€” transition in progress.
- \\\`false\\\` â€” transition done or not started.

Use for subtle feedback â€” don't replace entire UI:
\\\`\\\`\\\`jsx
<div style={{ opacity: isPending ? 0.6 : 1 }}>
  <List items={results} />
</div>
\\\`\\\`\\\`

Users see "working..." but don't lose context.

**useDeferredValue â€” related hook:**
\\\`\\\`\\\`jsx
function Search() {
  const [input, setInput] = useState('');
  const deferredInput = useDeferredValue(input);
  // deferredInput lags behind input when React is busy

  const results = useMemo(
    () => largeList.filter(i => i.name.includes(deferredInput)),
    [deferredInput],
  );

  return <input value={input} onChange={e => setInput(e.target.value)} />;
}
\\\`\\\`\\\`

Difference: useTransition explicit setState wrap, useDeferredValue derive-from-value â€” passive approach.

**Real use cases:**

**1. Search / filter over large data:**
Already shown.

**2. Tab switching with heavy content:**
\\\`\\\`\\\`jsx
function Tabs() {
  const [tab, setTab] = useState('home');
  const [isPending, startTransition] = useTransition();

  const changeTab = (next) => {
    startTransition(() => setTab(next));
  };

  return (
    <>
      <TabBar current={tab} onChange={changeTab} isPending={isPending} />
      {tab === 'home' && <HomeHeavy />}
      {tab === 'profile' && <ProfileHeavy />}
    </>
  );
}
\\\`\\\`\\\`

User clicks a tab â€” old tab stays visible, new tab renders in background, swap when ready. Instant click response.

**3. Route transitions:**
\\\`\\\`\\\`jsx
const navigate = (path) => {
  startTransition(() => setRoute(path));
};
\\\`\\\`\\\`

Navigation libraries (react-router v7) internally use transitions.

**4. Chart re-renders on data change:**
\\\`\\\`\\\`jsx
startTransition(() => setChartData(newData));
\\\`\\\`\\\`

**What transitions don't help with:**

**1. Network / data fetching:**
useTransition matlab render ki urgency hai, na data loading ki. Suspense + data libraries handle that.

**2. CPU-bound main thread work:**
Event handler me 500ms synchronous loop? useTransition won't help â€” Web Workers use karo.

**3. Really fast updates:**
Agar filter 2ms me chalti hai, useTransition overkill â€” direct setState fine.

**startTransition â€” also available without hook:**
\\\`\\\`\\\`jsx
import { startTransition } from 'react';

// Outside component
startTransition(() => {
  setResults(filtered);
});
\\\`\\\`\\\`

Difference: no \\\`isPending\\\`. Used in event handlers or library code without using a hook.

**React 19 â€” Actions + useTransition:**
\\\`\\\`\\\`jsx
async function submit(data) {
  startTransition(async () => {
    await api.save(data);
    setSuccess(true);
  });
}
\\\`\\\`\\\`

React 19 me async functions bhi transition me chal sakte hain â€” smooth form submits.

**Gotcha â€” state outside transition still urgent:**
\\\`\\\`\\\`jsx
startTransition(() => {
  setInput(value);           // inside transition â€” non-urgent
  setResults(filter(value));
});
// Both lazy â€” typing feels laggy

// Better
setInput(value);              // urgent
startTransition(() => {
  setResults(filter(value));  // non-urgent
});
\\\`\\\`\\\`

**Side effect â€” stale isPending:**
If multiple startTransition calls rapid-fire, isPending reflects latest only.

**Priority model:**
React 18 scheduler internally:
- SyncLane (urgent) â€” processed immediately.
- Transition lanes â€” interruptible.
- Idle lanes â€” lowest priority.

User interaction = Sync. Transitions = Transition lane. requestIdleCallback-style = Idle.

**Interview answer:**
"useTransition React 18 ka hook hai jo kuch state updates ko 'non-urgent transition' mark karta hai â€” jisse urgent updates (typing, clicking) immediate response dete hain jabki expensive work background me render hota hai. Signature \\\`const [isPending, startTransition] = useTransition()\\\` â€” heavy setState ko startTransition me wrap karo. Primary use case search/filter over large lists, tab switches with heavy content, route changes. isPending UI me subtle indicator ke liye â€” poora replace nahi, bas opacity reduce ya spinner. Data fetching ke liye nahi â€” wahan Suspense. CPU-heavy work ke liye bhi nahi â€” wahan Web Workers. React 19 me async actions bhi transition support karegi â€” smooth form submits. Related useDeferredValue derive-from-value passive approach hai same goal ke liye."`,
    example: `function SearchableList({ allItems }) {
  const [query, setQuery] = useState('');
  const [filtered, setFiltered] = useState(allItems);
  const [isPending, startTransition] = useTransition();

  const onChange = (e) => {
    const value = e.target.value;
    setQuery(value);                              // urgent
    startTransition(() => {
      setFiltered(allItems.filter(i => i.name.toLowerCase().includes(value.toLowerCase())));
    });
  };

  return (
    <>
      <input value={query} onChange={onChange} placeholder="Search..." />
      <div style={{ opacity: isPending ? 0.6 : 1 }}>
        {filtered.map(i => <div key={i.id}>{i.name}</div>)}
      </div>
    </>
  );
}

// useDeferredValue alternative
function SearchableListDeferred({ allItems }) {
  const [query, setQuery] = useState('');
  const deferred = useDeferredValue(query);

  const filtered = useMemo(
    () => allItems.filter(i => i.name.toLowerCase().includes(deferred.toLowerCase())),
    [deferred, allItems],
  );

  return (
    <>
      <input value={query} onChange={e => setQuery(e.target.value)} />
      <List items={filtered} />
    </>
  );
}`,
  },
  {
    question: "React Testing Library â€” behavior-driven component tests",
    difficulty: 'Medium',
    answer: `React Testing Library (RTL) tests what the user sees and does, not implementation details. You render the component, query by user-visible attributes (text, role, label) with getBy/findBy/queryBy, simulate interactions with userEvent (preferred over fireEvent for realism), and assert via @testing-library/jest-dom matchers like toBeInTheDocument, toHaveTextContent. Rule: don't test internal state, hooks, or CSS classes â€” test the output. Use findBy when the result appears after async work, query* when checking absence, and get* when the element must be present now. Mock network with MSW; avoid mocking React hooks or the component itself.`,
    hinglish: `RTL modern React testing ka standard hai â€” Enzyme (implementation-focused) ki jagah le li. Philosophy: user ki tarah test karo, code ki internals nahi.

**Setup:**
\\\`\\\`\\\`
npm install --save-dev @testing-library/react @testing-library/user-event @testing-library/jest-dom
\\\`\\\`\\\`

Basic test:
\\\`\\\`\\\`jsx
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Counter from './Counter';

test('increments count on click', async () => {
  const user = userEvent.setup();
  render(<Counter />);

  const btn = screen.getByRole('button', { name: /increment/i });
  expect(screen.getByText(/count: 0/i)).toBeInTheDocument();

  await user.click(btn);
  expect(screen.getByText(/count: 1/i)).toBeInTheDocument();
});
\\\`\\\`\\\`

**Core philosophy â€” test like a user:**

âŒ **Bad â€” implementation details:**
\\\`\\\`\\\`jsx
expect(wrapper.state().count).toBe(1);        // Enzyme style, discouraged
expect(component.find('.btn-primary')).toHaveLength(1);  // CSS class brittle
\\\`\\\`\\\`

âœ… **Good â€” user-facing behavior:**
\\\`\\\`\\\`jsx
expect(screen.getByText('Count: 1')).toBeInTheDocument();
expect(screen.getByRole('button', { name: 'Increment' })).toBeEnabled();
\\\`\\\`\\\`

Refactor-safe â€” internal change karoge, tests pass.

**Query priority (RTL recommended):**

**1. Accessible queries (preferred):**
- \\\`getByRole('button', { name: ... })\\\` â€” most robust, screen reader-aligned.
- \\\`getByLabelText('Email')\\\` â€” form inputs.
- \\\`getByPlaceholderText(...)\\\` â€” less preferred.
- \\\`getByText('Welcome')\\\` â€” text content.

**2. Semantic queries:**
- \\\`getByAltText('profile pic')\\\` â€” img alt.
- \\\`getByTitle('Close')\\\` â€” rare.

**3. Test IDs (last resort):**
\\\`\\\`\\\`jsx
<div data-testid="chart-tooltip">...</div>
\\\`\\\`\\\`
\\\`\\\`\\\`jsx
screen.getByTestId('chart-tooltip');
\\\`\\\`\\\`
Fallback jab semantic query nahi mil rahi.

**getBy vs queryBy vs findBy:**

| Prefix | Not found | Found multiple | Use case |
|--------|-----------|----------------|----------|
| getBy | throws | throws | element present |
| queryBy | null | throws | checking absence |
| findBy | throws (after timeout) | throws | element appears async |

\\\`\\\`\\\`jsx
// Must exist now
expect(screen.getByText('Welcome')).toBeInTheDocument();

// Must NOT exist
expect(screen.queryByText('Error')).not.toBeInTheDocument();

// Will appear (async)
expect(await screen.findByText('Data loaded')).toBeInTheDocument();
\\\`\\\`\\\`

Multiple elements: \\\`getAllBy\\\` / \\\`queryAllBy\\\` / \\\`findAllBy\\\` â€” return arrays.

**Interactions â€” userEvent (preferred):**
\\\`\\\`\\\`jsx
const user = userEvent.setup();

await user.click(button);
await user.type(input, 'hello');          // types character by character
await user.clear(input);
await user.selectOptions(select, 'option2');
await user.upload(fileInput, new File([''], 'test.pdf'));
await user.tab();                          // focus next element
await user.keyboard('{Enter}');
await user.hover(element);
\\\`\\\`\\\`

**fireEvent â€” low-level, use sparingly:**
\\\`\\\`\\\`jsx
import { fireEvent } from '@testing-library/react';
fireEvent.click(button);
fireEvent.change(input, { target: { value: 'hello' } });
\\\`\\\`\\\`
fireEvent sirf change event dispatch karta hai â€” real user keystrokes, blur events miss. userEvent realistic flow deta hai.

**Assertions â€” jest-dom matchers:**
\\\`\\\`\\\`jsx
import '@testing-library/jest-dom';

expect(el).toBeInTheDocument();
expect(el).toBeVisible();
expect(el).toBeEnabled();
expect(el).toBeDisabled();
expect(el).toHaveValue('hello');
expect(el).toHaveClass('active');
expect(el).toHaveTextContent('Welcome');
expect(el).toHaveAttribute('aria-expanded', 'true');
expect(el).toHaveFocus();
\\\`\\\`\\\`

**Async behavior â€” waitFor:**
\\\`\\\`\\\`jsx
await waitFor(() => {
  expect(screen.getByText('Loaded')).toBeInTheDocument();
});
\\\`\\\`\\\`

\\\`findBy\\\` internally waitFor use karti hai â€” prefer findBy.

**Mocking network â€” MSW (Mock Service Worker):**
\\\`\\\`\\\`jsx
import { setupServer } from 'msw/node';
import { rest } from 'msw';

const server = setupServer(
  rest.get('/api/user/:id', (req, res, ctx) => {
    return res(ctx.json({ id: 1, name: 'Rahul' }));
  }),
);

beforeAll(() => server.listen());
afterEach(() => server.resetHandlers());
afterAll(() => server.close());

test('shows user name', async () => {
  render(<UserProfile id={1} />);
  expect(await screen.findByText('Rahul')).toBeInTheDocument();
});
\\\`\\\`\\\`

MSW intercepts fetch â€” tests closer to real behavior than jest.mock('axios').

**Testing hooks â€” renderHook:**
\\\`\\\`\\\`jsx
import { renderHook, act } from '@testing-library/react';
import useCounter from './useCounter';

test('useCounter increments', () => {
  const { result } = renderHook(() => useCounter(0));
  expect(result.current.count).toBe(0);

  act(() => {
    result.current.increment();
  });
  expect(result.current.count).toBe(1);
});
\\\`\\\`\\\`

For custom hooks â€” don't need wrapper component.

**Wrapper for context:**
\\\`\\\`\\\`jsx
const wrapper = ({ children }) => (
  <ThemeProvider theme="dark">
    <AuthProvider user={mockUser}>
      {children}
    </AuthProvider>
  </ThemeProvider>
);

render(<Comp />, { wrapper });
\\\`\\\`\\\`

Common providers extract karo shared setup me:
\\\`\\\`\\\`jsx
// test-utils.jsx
export function renderWithProviders(ui, options) {
  return render(ui, { wrapper: AllProviders, ...options });
}
\\\`\\\`\\\`

**What NOT to test:**
- Internal state (useState values).
- Hook names / count.
- CSS class names (unless exposing semantic info like \\\`aria-current\\\`).
- Component names / file structure.

**What TO test:**
- User interactions produce expected output.
- Correct data displayed.
- Forms submit with right values.
- Error states visible.
- Accessibility (roles, labels, keyboard nav).

**Common gotchas:**

**1. "not wrapped in act" warning:**
\\\`\\\`\\\`
Warning: An update to Comp inside a test was not wrapped in act(...)
\\\`\\\`\\\`
userEvent (with setup) usually auto-wraps. Direct state updates need act():
\\\`\\\`\\\`jsx
act(() => { setCounter(1); });
\\\`\\\`\\\`

**2. Async state not reflecting:**
\\\`\\\`\\\`jsx
// âŒ
render(<Comp />);
expect(screen.getByText('Loaded')).toBeInTheDocument();  // not yet!

// âœ…
expect(await screen.findByText('Loaded')).toBeInTheDocument();
\\\`\\\`\\\`

**3. Testing implementation detail:**
\\\`\\\`\\\`jsx
// âŒ
expect(screen.getByText('Loaded')).toHaveClass('MuiButton-root');

// âœ…
expect(screen.getByRole('button', { name: 'Load' })).toBeInTheDocument();
\\\`\\\`\\\`

**React Native equivalent:**
@testing-library/react-native â€” same API, native components.

**Interview answer:**
"React Testing Library behavior-focused testing promote karti hai â€” user ke perspective se, implementation detail se nahi. Render karo, screen queries se elements find karo (getByRole aur getByLabelText preferred, data-testid last resort), userEvent se interactions simulate karo, aur jest-dom matchers se assert karo. getBy present element ke liye, queryBy absence check, findBy async appear ke liye. Internal state ya hook count test nahi karta â€” sirf user-visible output. Network mocking ke liye MSW use karta hu jo real fetch intercept karta hai so tests actual behavior ke close hote hain. Custom hooks ke liye renderHook. React state updates ke liye act() me wrap karna padta hai warna warning â€” userEvent auto-wrap karta hai so mostly fine."`,
    example: `import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import LoginForm from './LoginForm';

test('submits valid credentials', async () => {
  const user = userEvent.setup();
  const onSubmit = jest.fn();
  render(<LoginForm onSubmit={onSubmit} />);

  await user.type(screen.getByLabelText(/email/i), 'rahul@test.com');
  await user.type(screen.getByLabelText(/password/i), 'secret123');
  await user.click(screen.getByRole('button', { name: /sign in/i }));

  expect(onSubmit).toHaveBeenCalledWith({
    email: 'rahul@test.com',
    password: 'secret123',
  });
});

test('shows error when password missing', async () => {
  const user = userEvent.setup();
  render(<LoginForm onSubmit={jest.fn()} />);

  await user.type(screen.getByLabelText(/email/i), 'rahul@test.com');
  await user.click(screen.getByRole('button', { name: /sign in/i }));

  expect(screen.getByRole('alert')).toHaveTextContent(/password is required/i);
});

test('loads user data', async () => {
  render(<UserProfile id={1} />);
  // Loading state initially
  expect(screen.getByText(/loading/i)).toBeInTheDocument();
  // Data appears after fetch
  expect(await screen.findByText(/rahul/i)).toBeInTheDocument();
});`,
  },
  {
    question: "Persist state to localStorage with lazy init",
    difficulty: 'Medium',
    answer: `A common pattern: a piece of state that survives reloads (theme, draft, cart). Initialize useState with a function that reads from localStorage â€” the function runs only on mount, avoiding expensive parses on every render. Write to localStorage inside a useEffect that watches the value. Guard both sides: JSON.parse can throw on corrupted data, localStorage is unavailable on SSR (wrap with typeof window checks), and quota exceeded errors happen at 5â€“10 MB. Pull this into a useLocalStorage custom hook to use the pattern across components. For multi-tab sync, listen to the storage event. Never store secrets or auth tokens â€” use httpOnly cookies.`,
    hinglish: `localStorage se state persist karna common pattern hai â€” theme toggle, dark mode, draft forms, sidebar collapsed state. Lazy init + useEffect combo use karte hain.

**Problem â€” naive approach:**
\\\`\\\`\\\`jsx
function App() {
  const stored = localStorage.getItem('theme');
  const [theme, setTheme] = useState(stored ?? 'light');

  // Save on change
  useEffect(() => {
    localStorage.setItem('theme', theme);
  }, [theme]);
}
\\\`\\\`\\\`

Issues:
1. \\\`localStorage.getItem\\\` har render par chalega (slow).
2. Server-side rendering me \\\`localStorage\\\` undefined â€” crash.
3. Complex values ke liye JSON.parse missing.
4. Corrupted data error throw karta hai.

**Lazy init â€” initializer function:**
\\\`\\\`\\\`jsx
function App() {
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('theme') ?? 'light';
    } catch {
      return 'light';
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('theme', theme);
    } catch (e) {
      console.error('localStorage write failed', e);
    }
  }, [theme]);

  return <ThemeProvider theme={theme}>...</ThemeProvider>;
}
\\\`\\\`\\\`

Function sirf mount par chalegi, baaki renders me cached initial value use hoti hai.

**Complex values (objects, arrays):**
\\\`\\\`\\\`jsx
const [cart, setCart] = useState(() => {
  try {
    const stored = localStorage.getItem('cart');
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
});

useEffect(() => {
  try {
    localStorage.setItem('cart', JSON.stringify(cart));
  } catch (e) {
    // quota exceeded, private mode, etc
    console.error(e);
  }
}, [cart]);
\\\`\\\`\\\`

**SSR safety:**
\\\`\\\`\\\`jsx
const [theme, setTheme] = useState(() => {
  if (typeof window === 'undefined') return 'light';  // SSR
  try {
    return localStorage.getItem('theme') ?? 'light';
  } catch {
    return 'light';
  }
});
\\\`\\\`\\\`

Server render par default, client hydration pe actual value â€” may cause brief flash. Fix with suppressHydrationWarning or inline script to set class before hydration.

**Custom hook â€” reusable:**
\\\`\\\`\\\`jsx
function useLocalStorage(key, defaultValue) {
  const [value, setValue] = useState(() => {
    if (typeof window === 'undefined') return defaultValue;
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : defaultValue;
    } catch {
      return defaultValue;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      console.error(\\\`localStorage set \\\${key}\\\`, e);
    }
  }, [key, value]);

  return [value, setValue];
}

// Usage
function App() {
  const [theme, setTheme] = useLocalStorage('theme', 'light');
  const [cart, setCart] = useLocalStorage('cart', []);
  return ...;
}
\\\`\\\`\\\`

**Multi-tab sync â€” storage event:**
localStorage change ek tab me hoti hai, dusre tabs me automatically reflect nahi hoti. storage event listen karo:
\\\`\\\`\\\`jsx
function useLocalStorageSync(key, defaultValue) {
  const [value, setValue] = useState(() => {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : defaultValue;
    } catch {
      return defaultValue;
    }
  });

  useEffect(() => {
    const handler = (e) => {
      if (e.key === key && e.newValue) {
        try {
          setValue(JSON.parse(e.newValue));
        } catch {}
      }
    };
    window.addEventListener('storage', handler);
    return () => window.removeEventListener('storage', handler);
  }, [key]);

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);

  return [value, setValue];
}
\\\`\\\`\\\`

**localStorage vs sessionStorage:**
- **localStorage**: persists across tabs/restarts (user manually clears).
- **sessionStorage**: tab-scoped, cleared when tab closes.

Same API. For checkout funnels: sessionStorage. For theme preference: localStorage.

**Size limits:**
- localStorage: 5-10 MB per origin (browser-dependent).
- Private mode: 0 or very limited.
- QuotaExceededError when full.

**Alternatives for larger data:**
- **IndexedDB**: megabytes/gigabytes, async API. Use with Dexie.js.
- **Cache API**: for request/response caching.
- **Service Worker**: offline storage.

**Never store in localStorage:**
- Auth tokens (JWT, session IDs) â€” XSS can steal. Use httpOnly cookies.
- Passwords (obviously).
- Credit card data.
- PII without encryption.

**Debouncing writes â€” frequent updates:**
\\\`\\\`\\\`jsx
function useLocalStorageDebounced(key, defaultValue, delay = 300) {
  const [value, setValue] = useState(/* ... init */);

  useEffect(() => {
    const t = setTimeout(() => {
      localStorage.setItem(key, JSON.stringify(value));
    }, delay);
    return () => clearTimeout(t);
  }, [key, value, delay]);

  return [value, setValue];
}
\\\`\\\`\\\`

Fast typing form ke liye useful â€” har keystroke pe localStorage write slow hai.

**Testing strategies:**
Jest mocks window.localStorage. Or use jsdom (default in CRA, Vite test).

**Zustand with persist middleware:**
Store state management + persist built-in:
\\\`\\\`\\\`jsx
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const useStore = create(
  persist(
    (set) => ({
      count: 0,
      increment: () => set(s => ({ count: s.count + 1 })),
    }),
    { name: 'app-store' },
  ),
);
\\\`\\\`\\\`

Redux persist, jotai atomWithStorage â€” similar patterns.

**Interview answer:**
"localStorage se state persist karne ke liye lazy init pattern use karta hu â€” useState me function pass karta hu jo mount par ek baar localStorage read karti hai, phir useEffect me jab value change ho tab write. Function form important hai kyunki normal argument har render par evaluate hota hai, slow + unnecessary reads. SSR safety ke liye \\\`typeof window\\\` check karta hu warna server pe crash. JSON.parse try/catch me wrap karna corrupted data ke liye zaroori. Reusable useLocalStorage hook me isko extract karta hu. Multi-tab sync ke liye \\\`storage\\\` event listen karta hu. Auth tokens kabhi localStorage me nahi â€” XSS risk, httpOnly cookies better. Bade data (MBs) ke liye IndexedDB prefer karo, Zustand/Redux persist libraries convenient integration."`,
    example: `function useLocalStorage(key, defaultValue) {
  const [value, setValue] = useState(() => {
    if (typeof window === 'undefined') return defaultValue;
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : defaultValue;
    } catch {
      return defaultValue;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      console.warn('ls write failed', e);
    }
  }, [key, value]);

  return [value, setValue];
}

function Settings() {
  const [theme, setTheme] = useLocalStorage('theme', 'light');
  const [prefs, setPrefs] = useLocalStorage('prefs', { lang: 'en', fontSize: 14 });

  return (
    <div className={theme}>
      <button onClick={() => setTheme(t => t === 'light' ? 'dark' : 'light')}>
        Toggle theme
      </button>
      <select value={prefs.lang} onChange={e => setPrefs({ ...prefs, lang: e.target.value })}>
        <option value="en">English</option>
        <option value="hi">Hindi</option>
      </select>
    </div>
  );
}

// Multi-tab sync
useEffect(() => {
  const onStorage = (e) => {
    if (e.key === 'theme' && e.newValue) setTheme(JSON.parse(e.newValue));
  };
  window.addEventListener('storage', onStorage);
  return () => window.removeEventListener('storage', onStorage);
}, []);`,
  },
  {
    question: "Modal with click-outside and Escape â€” practical pattern",
    difficulty: 'Medium',
    answer: `A well-behaved modal does four things: renders in a portal so overflow/z-index parents can't trap it, traps focus inside while open and restores focus to the trigger on close, closes on backdrop click (clicking the dark area around the modal) but not on clicks inside the content, and closes on the Escape key. Click-outside is implemented by wiring the backdrop's onClick to close and calling stopPropagation on the modal content. Escape is a keydown listener on document in useEffect with cleanup. For focus trap and ARIA roles (role="dialog", aria-modal), use a library like react-aria or radix-ui dialog â€” rolling your own correctly is hard.`,
    hinglish: `Modal production-ready banana bahut details ka kaam hai â€” accessibility, focus management, edge cases. Interview me isi liye practical question aata hai.

**Minimum modal:**
\\\`\\\`\\\`jsx
function Modal({ open, onClose, children }) {
  if (!open) return null;

  return (
    <div className="backdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        {children}
        <button onClick={onClose}>Close</button>
      </div>
    </div>
  );
}
\\\`\\\`\\\`

Backdrop click close karta hai, modal content click bubble rokta hai â€” click-outside pattern.

**Escape key â€” useEffect listener:**
\\\`\\\`\\\`jsx
useEffect(() => {
  if (!open) return;

  const onKey = (e) => {
    if (e.key === 'Escape') onClose();
  };

  document.addEventListener('keydown', onKey);
  return () => document.removeEventListener('keydown', onKey);
}, [open, onClose]);
\\\`\\\`\\\`

Listener attach jab open hai, cleanup close par â€” no leak.

**Portal â€” escape overflow:parent:**
\\\`\\\`\\\`jsx
import { createPortal } from 'react-dom';

function Modal({ open, onClose, children }) {
  if (!open) return null;

  return createPortal(
    <div className="backdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        {children}
      </div>
    </div>,
    document.body,
  );
}
\\\`\\\`\\\`

Portal use karne ki wajah: parent me \\\`overflow: hidden\\\` ya \\\`position: relative\\\` ho to modal clipping / z-index issues. Body me render karne se escape ho jaati hai.

**Body scroll lock â€” background scroll na ho:**
\\\`\\\`\\\`jsx
useEffect(() => {
  if (!open) return;
  const prev = document.body.style.overflow;
  document.body.style.overflow = 'hidden';
  return () => { document.body.style.overflow = prev; };
}, [open]);
\\\`\\\`\\\`

Modal open ho to background scroll freeze â€” user accidentally scroll kar ke confused na ho.

**Focus management â€” trap aur restore:**
Open karte waqt first focusable element focus karo:
\\\`\\\`\\\`jsx
const dialogRef = useRef();
const triggerRef = useRef();

useEffect(() => {
  if (!open) return;

  // Save current focus
  const previouslyFocused = document.activeElement;

  // Move focus into dialog
  const first = dialogRef.current?.querySelector(
    'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
  );
  first?.focus();

  return () => {
    // Restore focus on close
    previouslyFocused?.focus();
  };
}, [open]);
\\\`\\\`\\\`

Accessibility critical â€” keyboard users ko smooth flow mile.

**Focus trap â€” Tab inside modal:**
Tab modal se bahar na jaye:
\\\`\\\`\\\`jsx
useEffect(() => {
  if (!open) return;

  const handleTab = (e) => {
    if (e.key !== 'Tab') return;
    const focusable = dialogRef.current.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    const first = focusable[0];
    const last = focusable[focusable.length - 1];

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
\\\`\\\`\\\`

Complex to get right â€” libraries recommended.

**ARIA attributes:**
\\\`\\\`\\\`jsx
<div
  ref={dialogRef}
  className="modal"
  role="dialog"
  aria-modal="true"
  aria-labelledby={titleId}
  aria-describedby={descId}
  onClick={(e) => e.stopPropagation()}
>
  <h2 id={titleId}>Confirm Delete</h2>
  <p id={descId}>This action cannot be undone.</p>
</div>
\\\`\\\`\\\`

Screen readers ke liye:
- \\\`role="dialog"\\\` â€” ye modal hai.
- \\\`aria-modal="true"\\\` â€” fully blocks other content.
- \\\`aria-labelledby\\\` â€” modal ka title (useId ka sahi use case).
- \\\`aria-describedby\\\` â€” description paragraph.

**Complete reusable modal:**
\\\`\\\`\\\`jsx
function Modal({ open, onClose, title, children }) {
  const dialogRef = useRef();
  const titleId = useId();

  // Escape key + scroll lock + focus management
  useEffect(() => {
    if (!open) return;

    const previouslyFocused = document.activeElement;
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    dialogRef.current?.querySelector('button')?.focus();

    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
      previouslyFocused?.focus();
    };
  }, [open, onClose]);

  if (!open) return null;

  return createPortal(
    <div className="backdrop" onClick={onClose}>
      <div
        ref={dialogRef}
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        onClick={(e) => e.stopPropagation()}
      >
        <h2 id={titleId}>{title}</h2>
        {children}
        <button onClick={onClose}>Close</button>
      </div>
    </div>,
    document.body,
  );
}
\\\`\\\`\\\`

**Usage:**
\\\`\\\`\\\`jsx
function App() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button onClick={() => setOpen(true)}>Open</button>
      <Modal open={open} onClose={() => setOpen(false)} title="Hello">
        <p>Content here</p>
      </Modal>
    </>
  );
}
\\\`\\\`\\\`

**Libraries â€” recommended for production:**
- **Radix UI Dialog** â€” accessible, unstyled primitive.
- **Headless UI Dialog** â€” Tailwind-friendly.
- **React Aria useDialog** â€” React Aria's building blocks.
- **react-modal** â€” classic standalone.

In libraries me focus trap, ARIA, animation, portal â€” sab handled.

**Animation â€” framer-motion:**
\\\`\\\`\\\`jsx
<AnimatePresence>
  {open && (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      ...
    </motion.div>
  )}
</AnimatePresence>
\\\`\\\`\\\`

**Common bugs:**

**1. stopPropagation nahi lagaya modal pe:**
Modal content par click karoge to backdrop handler bhi fire â€” modal close ho jayega.

**2. Escape listener har time active:**
Agar listener modal mount hone par add nahi kiya, saari page par background me running â€” inefficient aur bugs.

**3. Focus restore nahi kiya:**
User Tab se modal open karta hai, close karne par focus khatam â€” screen reader users confused.

**4. Multiple modals:**
Nested modals / popovers â€” focus trap aur Escape handling conflict kar sakti hain. Stack management.

**Interview answer:**
"Production-ready modal me 4 cheezein dhyan rakhta hu â€” portal se body me render (overflow/z-index trap avoid), backdrop click close with stopPropagation on content, Escape key keydown listener document pe (useEffect with cleanup), aur focus management â€” previous focus save karke modal ke first element pe move, close par restore. Accessibility ke liye role='dialog', aria-modal, aria-labelledby with useId. Background scroll lock â€” body overflow hidden. Focus trap (Tab wraps inside) complex hai correctly, isi liye production me Radix UI ya Headless UI prefer karta hu â€” library me ARIA, focus trap, animation sab handled hain. Khud banata hu to accessibility ke corner cases chhoote hain."`,
    example: `function Modal({ open, onClose, title, children }) {
  const titleId = useId();
  const dialogRef = useRef();

  useEffect(() => {
    if (!open) return;
    const prev = document.activeElement;
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    dialogRef.current?.querySelector('[autofocus], button')?.focus();
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
      prev?.focus();
    };
  }, [open, onClose]);

  if (!open) return null;

  return createPortal(
    <div className="backdrop" onClick={onClose}>
      <div
        ref={dialogRef}
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        onClick={e => e.stopPropagation()}
      >
        <h2 id={titleId}>{title}</h2>
        <div>{children}</div>
        <button onClick={onClose} autoFocus>Close</button>
      </div>
    </div>,
    document.body,
  );
}`,
  },
  {
    question: "Children prop aur composition patterns",
    difficulty: 'Medium',
    answer: `children is the special prop React passes everything nested between a component's open and close tags: <Card><h2/><p/></Card>. Inside the component, render {children}. Three main composition patterns: generic container (Card wraps whatever you put inside), slots (named sections via separate props or compound components for header/body/footer), and render props (pass a function as children that renders based on state). Composition replaces inheritance in React â€” instead of extending a base Modal, you compose a Modal with your own content. It makes components flexible and keeps APIs simple. React.Children helpers (map, count, only) let you inspect and transform children when needed, though explicit props are usually clearer.`,
    hinglish: `Composition React ki main philosophy hai. Inheritance se zyada flexible â€” children prop hi iska foundation.

**Basic â€” children prop:**
\\\`\\\`\\\`jsx
function Card({ children }) {
  return <div className="card">{children}</div>;
}

<Card>
  <h2>Title</h2>
  <p>Body text</p>
</Card>
\\\`\\\`\\\`

JSX nested content \\\`children\\\` prop me as React elements aata hai.

**children can be anything:**
- Single element
- Array of elements
- String
- Number
- Boolean (false/null â€” rendered as nothing)
- Function (render prop pattern)
- Mix of above

\\\`\\\`\\\`jsx
<Card>Hello</Card>              // string
<Card>{42}</Card>                // number
<Card>{user && <Panel />}</Card> // conditional
<Card>{items.map(...)}</Card>    // array
<Card>
  <h1>A</h1>
  <h2>B</h2>
</Card>                          // array of elements
\\\`\\\`\\\`

**Pattern 1 â€” Generic container:**
\\\`\\\`\\\`jsx
function Section({ children }) {
  return <section className="section">{children}</section>;
}

function Panel({ title, children }) {
  return (
    <div className="panel">
      <h3>{title}</h3>
      {children}
    </div>
  );
}

<Section>
  <Panel title="Users">
    <UserList />
  </Panel>
</Section>
\\\`\\\`\\\`

Container decides wrapping, consumer decides content.

**Pattern 2 â€” Named slots via props:**
\\\`\\\`\\\`jsx
function Layout({ header, sidebar, main, footer }) {
  return (
    <div className="layout">
      <header>{header}</header>
      <aside>{sidebar}</aside>
      <main>{main}</main>
      <footer>{footer}</footer>
    </div>
  );
}

<Layout
  header={<TopNav />}
  sidebar={<Menu />}
  main={<Content />}
  footer={<Copyright />}
/>
\\\`\\\`\\\`

Multiple regions â€” children as props. Clear positions, more explicit than compound components.

**Pattern 3 â€” Compound components:**
\\\`\\\`\\\`jsx
function Card({ children }) {
  return <div className="card">{children}</div>;
}
Card.Header = function CardHeader({ children }) {
  return <div className="card-header">{children}</div>;
};
Card.Body = function CardBody({ children }) {
  return <div className="card-body">{children}</div>;
};
Card.Footer = function CardFooter({ children }) {
  return <div className="card-footer">{children}</div>;
};

<Card>
  <Card.Header>
    <h3>Title</h3>
  </Card.Header>
  <Card.Body>
    <p>Content</p>
  </Card.Body>
  <Card.Footer>
    <button>OK</button>
  </Card.Footer>
</Card>
\\\`\\\`\\\`

Pros: natural JSX hierarchy. Cons: implicit relationship â€” component knows nothing about order/presence of pieces unless using Context internally.

Advanced compound â€” Context based (Radix-style):
\\\`\\\`\\\`jsx
const TabsContext = createContext();

function Tabs({ defaultValue, children }) {
  const [active, setActive] = useState(defaultValue);
  return (
    <TabsContext.Provider value={{ active, setActive }}>
      {children}
    </TabsContext.Provider>
  );
}

function TabList({ children }) { return <div>{children}</div>; }

function Tab({ value, children }) {
  const { active, setActive } = useContext(TabsContext);
  return (
    <button
      aria-selected={active === value}
      onClick={() => setActive(value)}
    >
      {children}
    </button>
  );
}

function TabPanel({ value, children }) {
  const { active } = useContext(TabsContext);
  return active === value ? <div>{children}</div> : null;
}

Tabs.List = TabList;
Tabs.Tab = Tab;
Tabs.Panel = TabPanel;

<Tabs defaultValue="home">
  <Tabs.List>
    <Tabs.Tab value="home">Home</Tabs.Tab>
    <Tabs.Tab value="profile">Profile</Tabs.Tab>
  </Tabs.List>
  <Tabs.Panel value="home">Home content</Tabs.Panel>
  <Tabs.Panel value="profile">Profile content</Tabs.Panel>
</Tabs>
\\\`\\\`\\\`

**Pattern 4 â€” Render props (function as children):**
\\\`\\\`\\\`jsx
function MousePosition({ children }) {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  useEffect(() => {
    const onMove = (e) => setPos({ x: e.clientX, y: e.clientY });
    window.addEventListener('mousemove', onMove);
    return () => window.removeEventListener('mousemove', onMove);
  }, []);
  return children(pos);
}

<MousePosition>
  {({ x, y }) => <div>Mouse: {x}, {y}</div>}
</MousePosition>
\\\`\\\`\\\`

Caller customize rendering based on internal state. Hooks ne mostly replaced this pattern.

**Pattern 5 â€” Composition over inheritance:**

**âŒ Inheritance (not React way):**
\\\`\\\`\\\`jsx
class BaseModal { ... }
class ConfirmModal extends BaseModal { ... }
class AlertModal extends BaseModal { ... }
\\\`\\\`\\\`

**âœ… Composition:**
\\\`\\\`\\\`jsx
function Modal({ children }) { ... }

function ConfirmModal({ onConfirm, onCancel }) {
  return (
    <Modal>
      <p>Confirm?</p>
      <button onClick={onConfirm}>Yes</button>
      <button onClick={onCancel}>No</button>
    </Modal>
  );
}
\\\`\\\`\\\`

Modal ko wrap karo â€” koi inheritance tree nahi.

**React.Children helpers:**
\\\`\\\`\\\`jsx
import { Children } from 'react';

Children.count(children);     // number
Children.map(children, fn);   // like Array.map, handles single/multiple
Children.toArray(children);   // normalized array (adds keys)
Children.only(children);      // throws if not exactly one child
Children.forEach(children, fn);
\\\`\\\`\\\`

Mostly used in library components that inspect/transform children:
\\\`\\\`\\\`jsx
function RadioGroup({ children, value, onChange }) {
  return Children.map(children, (child) =>
    cloneElement(child, {
      checked: child.props.value === value,
      onChange: () => onChange(child.props.value),
    }),
  );
}
\\\`\\\`\\\`

cloneElement + Children.map common in low-level libs â€” explicit props usually clearer in app code.

**Children in TypeScript:**
\\\`\\\`\\\`tsx
interface CardProps {
  children: React.ReactNode;
}

interface RenderPropsProps {
  children: (pos: { x: number; y: number }) => React.ReactNode;
}
\\\`\\\`\\\`

**Fragment children:**
\\\`\\\`\\\`jsx
<Card>
  <>
    <h2>A</h2>
    <h3>B</h3>
  </>
</Card>
\\\`\\\`\\\`
Fragment ko bhi child mana jata hai â€” Children helpers correctly handle karte hain.

**When to use children vs props:**

**Children â€” flexible, open content:**
Card, Section, Modal, Panel â€” "yahan kuch bhi daal lo".

**Named props â€” specific slots:**
Layout (header/sidebar/footer), Dialog (title/description/actions) â€” "yahan specific thing jaayega".

**Interview answer:**
"children React ka special prop hai jo JSX me nested content ko automatically pass karta hai â€” anything from strings to arrays to functions. Composition patterns: generic container (Card wraps anything), named slots (Layout props header/sidebar/footer), compound components (Card.Header, Card.Body), aur render props (function as children). React composition over inheritance follow karta hai â€” base Modal se extend karne ki jagah aap wrap karte ho with your content. Compound components internally Context se share state karte hain (Radix UI pattern). Render props hooks aane se mostly replaced ho gaye but legacy / class components me milte hain. React.Children helpers (map, count, only, cloneElement) libraries me inspect/transform children karne ke liye use hoti hain â€” app code me explicit props clearer rehti hain."`,
    example: `// Generic container
function Card({ children }) {
  return <div className="card">{children}</div>;
}

// Named slots
function PageLayout({ header, sidebar, children }) {
  return (
    <div className="layout">
      <header>{header}</header>
      <aside>{sidebar}</aside>
      <main>{children}</main>
    </div>
  );
}

// Compound component with Context
const DisclosureContext = createContext();

function Disclosure({ children }) {
  const [open, setOpen] = useState(false);
  return (
    <DisclosureContext.Provider value={{ open, setOpen }}>
      {children}
    </DisclosureContext.Provider>
  );
}

Disclosure.Button = function Button({ children }) {
  const { open, setOpen } = useContext(DisclosureContext);
  return (
    <button aria-expanded={open} onClick={() => setOpen(o => !o)}>
      {children}
    </button>
  );
};

Disclosure.Panel = function Panel({ children }) {
  const { open } = useContext(DisclosureContext);
  return open ? <div>{children}</div> : null;
};

// Usage
<Disclosure>
  <Disclosure.Button>Toggle</Disclosure.Button>
  <Disclosure.Panel>Hidden content</Disclosure.Panel>
</Disclosure>`,
  },

];