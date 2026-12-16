export const javascript = [
  {
    question: "var vs let vs const",
    answer: `var, let and const are the three ways to declare variables in JavaScript, and they differ in scope, hoisting and mutability.

var is function-scoped. It is hoisted and initialized as undefined, so you can access it before declaration without an error. It can be re-declared and re-assigned, which often leads to bugs.

let is block-scoped — meaning it lives only inside the nearest curly-braces block. It is also hoisted but kept in the Temporal Dead Zone until the line of declaration, so accessing it earlier throws a ReferenceError. It can be re-assigned but not re-declared in the same scope.

const is also block-scoped and behaves like let for scoping, but it cannot be re-assigned. Important: const does not mean the value is deeply immutable — if it holds an object or array, the inner contents can still be changed; only the binding is fixed.

In modern code I prefer const by default, and use let only when I genuinely need to re-assign. var is avoided except for very old codebases.`,
    hinglish: `Chalo bilkul basics se shuru karte hain. JavaScript me jab bhi aap koi value store karte ho (jaise naam, age, list), to aap ek "variable" banate ho. Variable banane ke 3 tareeke hain: var, let, aur const. Teenon kaam almost same lagta hai, lekin andar se bahut different hain. Interview me yahi test hota hai.

**var (purana tareeka):**
Yeh JavaScript ka sabse purana style hai. var ki 2 badi problem hain:
1. Iska scope "function" tak hota hai, matlab agar aap kisi if ya for loop ke andar var declare karo, to woh pure function me accessible ho jata hai — chahe loop se bahar ho. Yeh "leak" problem deta hai.
2. var "hoisted" hota hai — JavaScript code chalne se pehle sari var declarations ko top pe utha deta hai aur unhe undefined de deta hai. Isliye aap variable ko declare karne se pehle bhi use kar sakte ho, par value undefined milegi. Yeh confusing bugs ka reason banta hai.
Modern code me var use nahi karte, sirf purane codebases me dikhega.

**let (block scope wala):**
let ES6 me aaya tha (2015 me). Yeh "block scope" follow karta hai — matlab jin curly braces { } ke andar declare kiya, bas wahi tak accessible. if, for, while — har block ka apna scope.
let bhi hoisted hota hai par "Temporal Dead Zone" (TDZ) me rahta hai — matlab declare karne se pehle access karoge to ReferenceError aayega. Yeh achha hai kyunki galat use catch ho jata hai.
Aap let ki value baad me change kar sakte ho (re-assign), par same scope me do baar declare nahi kar sakte.

**const (constant):**
const bhi block scope hai, aur hoisting + TDZ let jaisa hi. Difference ek hi hai — const ko sirf ek baar assign kar sakte ho. Baad me change nahi.
BIG CATCH: const matlab "binding fixed hai", not "value fully immutable". Agar aapne const me object ya array rakha hai, to uske andar ki properties/items aap change kar sakte ho — bas naya object assign nahi kar sakte.

**Rule of thumb (interview-worthy):**
- Default hamesha const use karo (safe, predictable).
- Jab zaroori ho re-assignment, tabhi let.
- var avoid karo.

Interview me agar puche "const object kyun change ho sakta hai?", to bolna: "const freezes the binding, not the internal structure. For true deep immutability use Object.freeze or libraries like Immer."`,
    example: `function demo() {
  if (true) {
    var a = 1;
    let b = 2;
    const c = 3;
  }
  console.log(a); // 1  (var leaks out)
  // console.log(b); // ReferenceError
  // console.log(c); // ReferenceError
}

const user = { name: 'Anuruddh' };
user.name = 'Singh';  // allowed — object mutated
// user = {};         // TypeError — binding reassigned`,
  },

  {
    question: "== vs ===",
    answer: `== is loose equality — it converts both operands to the same type before comparing, so 2 == '2' is true. This type coercion has surprising rules, so it is a common source of bugs.

=== is strict equality — it checks both the value and the type. 2 === '2' is false because one is a number and the other is a string.

In production code I always use === (and !==) unless I explicitly need type coercion. Linters like ESLint typically enforce this rule.`,
    hinglish: `JavaScript me do values ko compare karne ke 2 operators hain: == aur ===. Dikhne me sirf ek "=" ka difference hai, lekin behavior me zameen-aasman ka fark hai.

**== (loose equality / double equals):**
Yeh pehle dono sides ki types ko same banata hai (coerce karta hai), phir compare karta hai. Matlab agar aap number 2 ko string '2' se compare karoge, to JavaScript string ko number me badal dega aur phir check karega. Result: true.
Problem yeh hai ki coercion rules kaafi weird hain. Jaise:
- 0 == '' → true (dono 0 me convert ho jate hain)
- null == undefined → true (special case)
- false == 0 → true
- [] == false → true (array empty string ban jata hai, phir 0)

Yeh "hidden conversions" aapke code me mystery bugs leke aati hain. Debugging me ghanto lag sakte hain.

**=== (strict equality / triple equals):**
Yeh value AUR type dono check karta hai. Agar types different hain, false — bas khatam. No conversion.
- 2 === '2' → false (number vs string)
- 0 === '' → false
- null === undefined → false

**Interview answer kaise bolna hai:**
"Main hamesha === use karta hu. Reason simple hai — predictable behavior, no hidden type coercion, and it is enforced by most linters like ESLint. == use karna tabhi theek hai jab aap explicitly type coercion chahte ho, par usse behtar hai pehle hi convert kar lo aur phir === se compare karo. Jaise Number(str) === num."

**Exception jab == theek hai:**
Sirf ek common case — jab aapko null aur undefined dono ek saath check karne hain:
value == null  // true for both null and undefined

Lekin modern JS me isi ke liye ?? (nullish coalescing) aa gaya hai.`,
    example: `2 == '2';   // true  (coerced)
2 === '2';  // false (different types)

null == undefined;   // true  (special case)
null === undefined;  // false

0 == '';    // true   (both coerce to 0)
0 === '';   // false`,
  },

  {
    question: "Hoisting",
    answer: `Hoisting is JavaScript's behaviour of moving declarations to the top of their scope during the compile phase, before the code actually runs.

Function declarations are hoisted completely — you can call a function before it appears in the code.

var declarations are hoisted and initialized as undefined, so accessing them before the line returns undefined, not an error.

let and const are also hoisted, but not initialized. They sit in the Temporal Dead Zone from the start of the block until their declaration line. Accessing them in that window throws a ReferenceError.

Hoisting is why "code just works" in some cases and fails cryptically in others. Using let and const consistently avoids most hoisting pitfalls.`,
    hinglish: `Hoisting JavaScript ka ek weird but important behavior hai. Interview me almost guaranteed question hai.

**Simple picture:**
JavaScript aapka code line by line nahi chalata directly. Pehle woh pura code scan karta hai (compile phase) aur "declarations" (jaise var x, function f, let y) ko mentally scope ke top pe utha leta hai. Phir actual execution shuru karta hai. Isi uthane ke process ko "hoisting" kehte hain.

**Alag alag types ka hoisting alag hota hai:**

1. **Function declaration (function foo() {}):**
Yeh fully hoisted hota hai — naam aur poori body dono top pe pahunch jaati hai. Isliye aap function ko pehle call kar sakte ho aur baad me declare bhi kar sakte ho — kaam karega.

2. **var x = 10:**
Sirf declaration hoist hota hai, assignment (= 10) wahin reh jata hai. JavaScript internally var x ko undefined assign kar deta hai top pe. Isliye declare se pehle access karoge to undefined milega, error nahi.

3. **let y = 10 / const z = 10:**
Yeh bhi hoist hote hain par unhe koi default value nahi milti. Yeh "Temporal Dead Zone" (TDZ) me rehte hain — scope ke start se declaration line tak. Is window me access karoge to ReferenceError aayega.
TDZ ka naam itna fancy hai lekin matlab simple hai: "variable exist karta hai lekin abhi istemaal nahi kar sakte."

4. **Function expression (const foo = function() {}):**
Yeh variable rule follow karta hai, function rule nahi. Matlab binding hoist hogi (let/const/var ke according), par value available nahi hogi. Pehle call = error.

**Interview tip:**
Agar koi pooche "hoisting kya hai?", to bolo: "JavaScript declarations ko compile phase me scope ke top pe uthata hai. Function declarations fully hoisted hoti hain, var hoist hoti hai lekin undefined ke saath, aur let/const hoist hoti hain lekin Temporal Dead Zone me rehti hain. Isiliye modern code me let/const prefer karta hu — TDZ catches silly mistakes early."

**Practical wisdom:**
Hoisting pe depend mat karo. Variables declare karo top pe, functions ko use karne se pehle define karo. Code clean rahega.`,
    example: `greet();                 // "Hi"  (function declaration fully hoisted)
function greet() { console.log('Hi'); }

console.log(x);          // undefined (var hoisted)
var x = 10;

// console.log(y);       // ReferenceError (TDZ)
let y = 20;`,
  },

  {
    question: "Closures",
    answer: `A closure is created when an inner function remembers and can access variables from its outer function's scope, even after the outer function has finished executing.

In other words, every function in JavaScript carries a backpack of the variables from the place where it was defined, not where it is called.

Closures are used everywhere in real code — data privacy, currying, memoization, event handlers, React hooks like useState and useEffect rely on closures internally.

The one thing to watch out for is stale closures — a function captures variables at definition time, so if those variables change later, the function may still see old values. This is a common gotcha in React useEffect.`,
    hinglish: `Closure JavaScript ka sabse important aur sabse poocha jane wala concept hai. Interview me almost har jagah aayega — React hooks bhi internally closures pe based hain.

**Sabse simple definition:**
Closure matlab — ek inner function jo apni outer function ki variables ko yaad rakhti hai, chahe outer function khatam ho chuki ho.

**Analogy samjho:**
Socho aap ek factory me kaam karte ho. Factory wale aapko ek briefcase dete hain jisme kuch tools hote hain. Factory band bhi ho jaaye, to bhi aap us briefcase ko leke kaam kar sakte ho kyunki aapke paas tools hain.
JavaScript me yahi hota hai — har function apne definition ki jagah ki variables ka "briefcase" (scope) leke chalti hai. Jab tak woh function alive hai, yeh variables bhi alive hain — chahe jahan define kiya tha woh function khatam ho chuki ho.

**Code se samjho:**
function makeCounter() {
  let count = 0;
  return function() {
    count++;
    return count;
  };
}
const counter = makeCounter();
counter(); // 1
counter(); // 2

Yahan makeCounter() chal ke khatam ho gayi, lekin inner function abhi bhi count variable ko access kar raha hai. Yeh count ko makeCounter ka scope delete nahi hone de raha kyunki inner function usse use kar raha hai. Yahi closure hai.

**Real-world use cases:**
1. **Data privacy:** count variable outside se access nahi kar sakte. Private banane ka tareeka.
2. **Counter / cache / memoization:** state yaad rakhne ke liye.
3. **Event handlers / callbacks:** button click handler me outer variables yaad rehte hain.
4. **React hooks:** useState ka setter closure se banta hai. useEffect ke andar aapke state values closure se aati hain.
5. **Currying aur partial application:** ek argument fix karke naya function banana.

**Common gotcha — "Stale Closure":**
Closure variables ki "snapshot" nahi, "live reference" rakhti hai — lekin agar aap useEffect me dependency array galat likhoge, ya purani closure ko reuse karoge, to aapko purani value milti rahegi.
Example: setInterval ke andar aapne state use ki lekin dependency me nahi dala — har tick me aapko purana state dikhega. Yeh React me sabse common bug hai.
Fix: useEffect dependency array sahi karo, ya useRef use karo latest value ke liye.

**Interview answer:**
"Closure ek function hai jo apne outer scope ki variables ko remember karti hai, even after that outer scope has finished executing. Isse data privacy, memoization, aur stateful functions bana sakte hain. React me useState aur useEffect dono internally closures pe based hain — isiliye dependency arrays itne important hote hain, warna stale closure bug aa jata hai."`,
    example: `function makeCounter() {
  let count = 0;             // private variable
  return function() {
    count += 1;
    return count;
  };
}

const c = makeCounter();
c(); // 1
c(); // 2
c(); // 3
// 'count' is not accessible from outside — true privacy via closure`,
  },

  {
    question: "this keyword",
    answer: `In JavaScript, this refers to the execution context of a function call — what object is calling it.

The value of this changes depending on how the function is invoked:
- As a method on an object, this is the object itself.
- As a plain function call in non-strict mode, this is the global object (window); in strict mode or inside modules it is undefined.
- With new, this is the newly created object.
- With call, apply or bind, you can set this explicitly.
- Inside an arrow function, this is not its own — it is taken lexically from the surrounding scope, which is exactly why arrow functions are great for callbacks that should not re-bind this.`,
    hinglish: `this JavaScript ka sabse confusing concept hai. Reason simple — iski value fix nahi hai. Jis tarah function call karte ho, uske hisab se this ki value badal jaati hai.

**Core rule:**
this = "function call kaun kar raha hai" (receiver object).

**5 situations, 5 behavior:**

1. **Method call — obj.fn():**
this = obj (dot ke left wala). Yeh sabse natural case hai.
Example: user.greet() — this = user.

2. **Plain function call — fn():**
Non-strict mode me this = global object (browser me window). Strict mode ya ES modules me this = undefined.
Yeh buri jagah hai — isiliye modern code "use strict" hamesha use karta hai.

3. **Constructor call — new Fn():**
this = ek naya khali object. JavaScript naya object banata hai, this ko usse point karta hai, aapka function usme properties set karta hai.
Example: new User('A') — this = new object, uski properties set hoti hain.

4. **call/apply/bind:**
Aap manually this set kar sakte ho. fn.call(obj) — call ke time this = obj.
bind naya function banata hai jisme this permanently fix ho.

5. **Arrow function — () => { ... }:**
Arrow function ka apna this nahi hota. Yeh bahar ke scope se this inherit karti hai (lexical this). Yahi reason hai ki arrow functions React me callbacks me popular hain — this bind nahi karna padta.

**Classic trap:**
const obj = { name: 'A', greet() { return this.name; } };
const g = obj.greet;
g(); // undefined (ya window.name)

Yahan greet method ko standalone function ke taur pe call kar diya — this lost ho gaya. Fix: g = obj.greet.bind(obj).

**React me kya:**
Class components me "this bind karna" ek purana dard tha — isliye ya to constructor me bind karte the, ya class property syntax (arrow) use karte the. Functional components me yeh problem hi nahi hai — koi this nahi.

**Interview me kaise samjhao:**
"this JavaScript me 'execution context' ko refer karta hai — jaisi aap function call karte ho, uske hisab se iski value change hoti hai. Method call me this woh object hota hai jis pe call hui, standalone call me global/undefined, new ke saath new object, aur call/apply/bind se manually set. Arrow function ka apna this nahi hota — woh outer scope se lexically le leta hai, isiliye callbacks me preferred hai."`,
    example: `const obj = {
  name: 'A',
  greet() { return this.name; },           // 'A'
  greetArrow: () => this?.name,             // undefined (lexical this)
};

obj.greet();                                // 'A'
const g = obj.greet; g();                   // undefined (strict)
g.call({ name: 'B' });                      // 'B'`,
  },

  {
    question: "call, apply, bind",
    answer: `call, apply and bind are three ways to control the value of this inside a function.

call invokes the function immediately with a given this and arguments passed one by one.
apply does the same thing, but takes arguments as an array — handy when you already have an array to spread.
bind does not call the function immediately. It returns a new function with this (and optionally some arguments) permanently fixed. You can call that new function later.

In modern code with arrow functions, you need these less, but they still come up when you work with older code, borrow methods from built-in prototypes, or write polyfills.`,
    hinglish: `this ko control karne ke 3 built-in methods hain JavaScript me: call, apply, aur bind. Yeh teenon function prototype pe milte hain — matlab har function pe directly call kar sakte ho.

**Scene set karo:**
Socho aapke paas ek function hai jo this.name use karta hai, lekin aap chahte ho ki yeh function kisi aur object ka name use kare. Normally this fix nahi hoti, par in 3 methods se aap manually set kar sakte ho.

**1. call(thisArg, arg1, arg2, ...):**
Yeh function ko IMMEDIATELY chalata hai. Pehla argument this ki value, baaki arguments comma-separated.
Example:
function greet(city) { return this.name + ' from ' + city; }
greet.call({ name: 'A' }, 'Delhi');  // "A from Delhi"
Memory trick: "call → Comma-separated arguments".

**2. apply(thisArg, [arg1, arg2, ...]):**
Same jaisa call, bas arguments ARRAY me pass karte hain.
greet.apply({ name: 'A' }, ['Delhi']);
Yeh useful tab hai jab aapke paas pehle se array hai aur usse spread karne ki zarurat nahi.
Memory trick: "apply → Array".

**3. bind(thisArg, arg1, ...):**
Yeh function ko TURANT NAHI chalata. Isse aapko ek naya function milta hai jisme this permanently fixed hai. Baad me jab marzi call karo.
const boundGreet = greet.bind({ name: 'A' }, 'Delhi');
boundGreet(); // "A from Delhi"
Memory trick: "bind → Baad me use karo".

**Partial application (bind ka cool use):**
bind me aap sirf this nahi, kuch arguments bhi pre-set kar sakte ho.
function multiply(a, b) { return a * b; }
const double = multiply.bind(null, 2);
double(5); // 10

**Modern code me kahan use?**
Arrow functions aa gaye, class fields aa gaye — isliye bind ka use kam ho gaya hai. Lekin fir bhi kahan dikhte hain:
- Event handlers me (purane React classes).
- Legacy code / jQuery.
- Borrowing methods: Array.prototype.slice.call(arguments) — arguments ko real array bananae ke liye.
- Polyfills likhte waqt.

**Interview ready one-liner:**
"call aur apply function ko immediately execute karte hain — difference bas argument style ka hai (comma vs array). bind ek naya function return karta hai jisme this aur optionally kuch arguments fix hote hain — baad me call kar sakte ho. Modern arrow functions ne inka use kam kar diya hai par legacy code me yeh abhi bhi important hain."`,
    example: `function intro(city, country) {
  return \`\${this.name} from \${city}, \${country}\`;
}

const user = { name: 'Anuruddh' };

intro.call(user, 'Delhi', 'India');        // immediate, comma
intro.apply(user, ['Delhi', 'India']);     // immediate, array
const later = intro.bind(user, 'Delhi');
later('India');                            // call later`,
  },

  {
    question: "Scope and lexical scope",
    answer: `Scope decides where in your code a variable is accessible. JavaScript has three kinds: global scope, function scope and block scope (introduced with let and const).

Lexical scope means scope is determined by where the code is written, not where or how it is called. An inner function can read variables from the outer function in which it was defined, and this chain continues outward until the global scope.

Lexical scope is what makes closures possible — the function remembers its outer variables because that outer scope is lexically its parent.`,
    hinglish: `Scope ek simple sawal ka answer hai: "Yeh variable kahan kahan accessible hai?"

**Scope ke 3 types:**

1. **Global scope:**
Agar aapne variable kisi function ya block ke bahar declare kiya hai, to woh pure program me accessible hai. Yeh dangerous hai kyunki name clashes ho sakte hain. Isliye modern code me global pollution avoid karte hain.

2. **Function scope:**
Jo variable function ke andar declare hua, bas wahi function ke andar accessible. Bahar nahi.
var is tarah ka scope follow karta hai.

3. **Block scope:**
let aur const ne introduce kiya tha (ES6). Jahan bhi curly braces { } hain — if, for, while, ya bas standalone block — uske andar declare variable sirf us block me accessible.

**Lexical scope — asal concept:**
"Lexical" matlab — "jahan likha hai, wahi matter karta hai". JavaScript me scope aap code kahan likhte ho uspe depend karta hai, call kahan se karte ho uspe nahi.

**Example se samjho:**
function outer() {
  const x = 'outer';
  function inner() {
    console.log(x); // 'outer' — accessible because inner is defined inside outer
  }
  return inner;
}
const fn = outer();
fn(); // 'outer' — still accessible

Yahan inner function define outer ke andar hua hai — isliye uska scope outer ka scope include karta hai. Chahe inner ko kahin se bhi call karo, yeh scope same rahega.

**Scope chain:**
Jab aap kisi variable ko access karte ho, JavaScript pehle current scope me dhundhta hai. Nahi mila to parent me, nahi mila to uske parent me, until global ya ReferenceError.
Yeh chain upar ki taraf jaati hai — "scope chain".

**Dynamic scope vs Lexical scope:**
Kuch purani languages me "dynamic scope" tha — scope call site se decide hota tha. JavaScript yeh follow nahi karti. Isliye yahan "lexical" (code structure-based) scope hai.

**Closure se connection:**
Closure is possible kyunki lexical scope — inner function ko pata hai uska parent kaun hai (code structure se), aur jab tak yeh inner function alive hai, uska parent scope bhi alive rahega.

**Interview me kaise bolo:**
"Scope decides variable access. JavaScript me 3 types hain: global, function, aur block (let/const se). Lexical scope matlab scope code likhte waqt determine hota hai, call time pe nahi — nested functions apne parent ki variables access kar sakti hain. Yeh property closures ka foundation hai."`,
    example: `const g = 'global';
function outer() {
  const o = 'outer';
  function inner() {
    const i = 'inner';
    console.log(g, o, i);   // sees all three
  }
  inner();
  // console.log(i); // ReferenceError
}
outer();`,
  },

  {
    question: "Event loop (microtasks vs macrotasks)",
    answer: `JavaScript is single-threaded — it has one call stack. The event loop is the mechanism that lets single-threaded JS handle async work without blocking.

The flow is: synchronous code runs first on the call stack. When the stack is empty, the event loop checks queues of pending callbacks. It processes all microtasks first, then one macrotask, then loops again.

Microtasks include Promise .then/.catch/.finally, queueMicrotask and MutationObserver. They are high priority and run before any UI paint.

Macrotasks include setTimeout, setInterval, I/O callbacks, and UI events.

Understanding this order helps explain why a Promise resolved in a setTimeout appears to run "before" another setTimeout that was scheduled earlier.`,
    hinglish: `Event loop JavaScript ke async behavior ka dil hai. Yeh samajhna thoda complex lagta hai but interview me poocha zaroor jata hai. Chalo step by step.

**Basic problem:**
JavaScript single-threaded hai — matlab ek time pe sirf ek cheez chal sakti hai. Agar aap ek network call karo aur usko wait karo, to pura browser freeze ho jaaye. Yeh accept nahi hai. Toh JavaScript ko async kaam karna hai bina block kiye.

**Solution: Event loop**
JavaScript runtime 4 main cheezein use karta hai:

1. **Call stack:** Jo code abhi chal raha hai uska stack. Function call → push. Return → pop.

2. **Web APIs (browser me) / libuv (Node me):**
Jab aap setTimeout, fetch, DOM events jaisi async cheezein call karte ho, yeh browser/Node ke APIs handle karte hain — JavaScript thread free rehti hai.

3. **Task queue (Macrotask queue):**
Jab async kaam complete ho (jaise setTimeout timer bajega), uska callback yahan aata hai. setTimeout, setInterval, I/O, UI events sab macrotask hain.

4. **Microtask queue:**
Higher priority queue. Promise .then/.catch/.finally, queueMicrotask, MutationObserver yahan jate hain.

**Event loop algorithm:**
1. Call stack khaali hai? Nahi? Chalne do.
2. Haan khaali? Microtask queue me koi task hai? Sab run karo (ek ek karke, sab khatam hone tak).
3. Microtasks khatam? Macrotask queue se ek (sirf ek!) task uthao aur chalao.
4. Phir repeat — microtasks pehle, phir ek macrotask.
5. Beech me browser render bhi karta hai.

**Classic interview question:**
console.log('A');
setTimeout(() => console.log('B'), 0);
Promise.resolve().then(() => console.log('C'));
console.log('D');

Output kya hoga?
- A, D (sync pehle)
- C (microtask priority)
- B (macrotask)

Final: A D C B

**Kyun zaroori hai samajhna:**
- Debugging async code tab aasan hoti hai.
- UI jank samjh me aati hai (long tasks block karte hain).
- Promise race conditions clear hoti hain.
- setTimeout(0) actually "turant" nahi — kam se kam microtasks ke baad.

**React me implication:**
State updates batch hoti hain. Ek handler me 3 setState call karo, actual render ek hi baar hota hai event loop ke natural flow ki wajah se. React 18 me yeh behavior async code me bhi fix ho gaya (automatic batching).

**Interview answer:**
"JavaScript single-threaded hai — ek call stack. Event loop stack empty hone par pehle microtasks (Promises, queueMicrotask) run karta hai, phir ek macrotask (setTimeout, I/O). Microtasks higher priority hain aur render se pehle chalti hain. Isiliye Promise setTimeout se pehle resolve hoti hai, chahe setTimeout pehle schedule kiya ho."`,
    example: `console.log('A');
setTimeout(() => console.log('macro'), 0);
Promise.resolve().then(() => console.log('micro'));
console.log('B');

// Output order: A, B, micro, macro`,
  },

  {
    question: "Promises and async/await",
    answer: `A Promise is an object that represents the eventual completion or failure of an asynchronous operation. It has three states: pending, fulfilled or rejected. Once settled, it cannot change state again.

You consume a Promise with .then for success, .catch for failures and .finally for cleanup that must run regardless.

async/await is syntactic sugar over Promises. Marking a function async makes it always return a Promise. Inside, await pauses execution until the awaited Promise settles, letting you write async code that reads like sync code. Errors are handled with try/catch.

Under the hood, async/await still uses the microtask queue, so an await expression is not literally "blocking" — it just yields control until its Promise resolves.

For running multiple async operations, Promise.all runs them in parallel and waits for all; Promise.allSettled waits for all regardless of success; Promise.race gives you the first to settle.`,
    hinglish: `Promise aur async/await modern JavaScript ke async handling ka core hai. Interview me 90% chance aata hai.

**Promise kya hai (basic se):**
Promise matlab "future me milne wali value ka vaada". Jab aap koi async kaam shuru karte ho (API call, file read, timer), usse immediate result nahi milta — ek Promise milta hai jo kehta hai "mujhe answer baad me milega, main aapko bata dunga".

**3 states:**
1. **Pending:** abhi kaam chal raha hai, result nahi aaya.
2. **Fulfilled:** kaam successfully ho gaya, value mil gayi.
3. **Rejected:** kaam fail ho gaya, error hai.

Ek baar Promise settle (fulfilled ya rejected) ho gaya, uska state fix hai — change nahi hoga.

**Promise consume karne ke tareeke:**
.then(successHandler) — jab resolve hua.
.catch(errorHandler) — jab reject hua.
.finally(cleanup) — success ya fail, dono case me chalega.

fetch('/api/user')
  .then(res => res.json())
  .then(data => console.log(data))
  .catch(err => console.error(err))
  .finally(() => hideLoader());

**Chaining:**
.then har call ek nayi Promise return karta hai, isliye aap chain bana sakte ho. Agar beech me koi reject karta hai, pura chain skip ho jata hai aur .catch tak jata hai.

**async/await — Promise ka sugar:**
Jab Promise chains long ho jaati thi, code .then().then().then() ki serial pyramid banti thi. ES2017 me async/await aaya — same Promise, lekin aap sync-jaisa code likh sakte ho.

async function loadUser() {
  try {
    const res = await fetch('/api/user');
    const user = await res.json();
    return user;
  } catch (err) {
    console.error(err);
  }
}

**Rules of async/await:**
1. async function hamesha ek Promise return karti hai (chahe aap return me number dena).
2. await sirf async function ke andar kaam karta hai (ya top-level await in ES modules).
3. await ek Promise ka result nikaalta hai — behind the scenes yeh .then se hi bana hai.
4. Error handling try/catch se — regular sync code jaisa.

**Parallel vs Serial:**
Agar aapko multiple async ops chahiye jo ek dusre pe depend nahi karte, parallel karo:
// SERIAL (slow) — har baar wait
const a = await fetchA();
const b = await fetchB();

// PARALLEL (fast) — dono ek saath
const [a, b] = await Promise.all([fetchA(), fetchB()]);

**Promise.all vs allSettled vs race:**
- Promise.all → sab resolve ho to array of results. Koi bhi reject = pura fail.
- Promise.allSettled → sab wait, success+fail dono ke objects.
- Promise.race → jo bhi pehle complete ho (resolve ya reject).

**Common bug — await inside loop:**
Agar aap for loop me await lagate ho, serial ho jata hai. Parallel chahiye to map + Promise.all karo.

**Interview answer:**
"Promise ek async operation ki eventual value ko represent karta hai — pending, fulfilled, ya rejected. async/await usska cleaner syntax hai — code sync-jaisa padha ja sakta hai lekin internally wahi Promise + microtask queue use hoti hai. Parallel operations ke liye Promise.all use karta hu, aur error handling try/catch + .catch dono se karta hu production me."`,
    example: `async function loadUser(id) {
  try {
    const res = await fetch('/api/user/' + id);
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const user = await res.json();
    return user;
  } catch (err) {
    console.error('loadUser failed:', err);
    throw err;
  }
}

const [a, b] = await Promise.all([loadUser(1), loadUser(2)]);`,
  },

  {
    question: "Debounce vs throttle",
    answer: `Both debounce and throttle control how often a function runs when called repeatedly.

Debounce delays execution until the caller stops firing events for a given interval. It is perfect for things like a search input — you only want to hit the API after the user has stopped typing for 300 ms.

Throttle guarantees the function runs at most once every N milliseconds, no matter how many times it is called in between. Great for scroll or resize handlers where you still want continuous updates but at a controlled rate.

In short: debounce waits for a pause, throttle enforces a cooldown.`,
    hinglish: `Yeh dono performance techniques hain — function ko kitni baar run hone dena hai, usse control karte hain. Interview + real-world me bahut useful.

**Problem context:**
Socho aapke paas search bar hai. User type karta hai "a", "ap", "app", "appl", "apple" — 5 keystrokes. Agar har keystroke pe API call karoge, server pe 5 unnecessary requests jaayengi. Bada waste hai.
Ya scroll event — second me 60+ times fire hota hai. Agar har scroll pe heavy work karoge, UI lag ho jaayega.

Yahan debounce aur throttle kaam aate hain.

**Debounce — "ruko jab tak chup na ho jaye":**
Debounce kehta hai "jab aap ruk jaoge, tabhi main chalaunga". Agar lagatar call aati rahi, timer reset ho jata hai.
Example — search input (300ms debounce):
- User "a" type karta hai → timer start 300ms.
- 100ms baad "p" type kiya → timer reset, phir 300ms.
- 200ms baad "p" type kiya → phir reset.
- 400ms kuch nahi kiya → ab API call ho gayi.

Use cases:
- Search autocomplete.
- Form validation (user ruke, phir check karo).
- Window resize ke baad layout recalc.

**Throttle — "fix rate pe chalao":**
Throttle kehta hai "chahe kitna call aaye, main sirf N milliseconds me ek baar chalaunga". Lagatar call pe bhi fixed rate maintain hoti hai.
Example — scroll handler (100ms throttle):
- User scroll karta hai → function chala.
- Agle 100ms me jitne bhi events aaye → ignore.
- 100ms baad pehla scroll event → function chala.
- Phir 100ms lock.

Use cases:
- Scroll handlers (infinite scroll, parallax).
- Mouse move / drag.
- API rate limiting.
- Progressive updates jaise video player ki progress bar.

**Key difference ek line me:**
- Debounce: "silence ka wait" — jab tak user ruk nahi jata, kuch nahi.
- Throttle: "cooldown" — regular interval pe chalta rahega.

**Analogy:**
- Debounce → lift. Jab tak koi button press karta rahega, lift wait karegi. Sab ruk jaayenge, tab chalegi.
- Throttle → heartbeat. Chahe aap kuch bhi karo, dil fixed rate pe dhadakta hai.

**Implementation detail:**
Dono closures aur setTimeout/Date use karte hain. Code examples me dekh sakte ho.

**Interview answer:**
"Debounce function ko tab chalata hai jab caller N ms tak chup rahe — search input me perfect hai kyunki hum sirf final typing pe API hit karna chahte hain. Throttle guarantee karta hai function N ms me at most ek baar chalega — scroll, resize jaisi lagatar firing events me useful. Debounce 'silence wait' hai, throttle 'rate limit'."`,
    example: `const debounce = (fn, ms) => {
  let t;
  return (...args) => {
    clearTimeout(t);
    t = setTimeout(() => fn(...args), ms);
  };
};

const throttle = (fn, ms) => {
  let last = 0;
  return (...args) => {
    const now = Date.now();
    if (now - last >= ms) { last = now; fn(...args); }
  };
};

// search input → debounce
input.addEventListener('input', debounce((e) => fetch('/q?s=' + e.target.value), 300));
// scroll handler → throttle
window.addEventListener('scroll', throttle(() => console.log(window.scrollY), 100));`,
  },

  {
    question: "Prototype and prototypal inheritance",
    answer: `Every JavaScript object has a hidden link called its prototype. When you access a property on an object, JavaScript first looks at the object itself, and if it is not there, follows the prototype chain upward until it finds the property or reaches null.

This is prototypal inheritance — objects inherit behaviour from other objects, not from classes. The class syntax introduced in ES6 is essentially syntactic sugar over this prototype chain.

Practically, this is why array methods like map and filter are available on every array — they live on Array.prototype, and every array's prototype points to it. Same for strings, functions, dates and so on.`,
    hinglish: `Prototype JavaScript ke inheritance model ka core hai. Java/C++ me classes se inherit karte hain — JavaScript me objects se objects inherit karte hain. Yeh "prototypal inheritance" hai.

**Basic fact:**
Har JavaScript object me ek chhupi hui property hoti hai — [[Prototype]] (jise aap __proto__ ya Object.getPrototypeOf(obj) se access karte ho). Yeh kisi doosre object ki taraf point karti hai.

**Property lookup kaise hota hai:**
Jab aap obj.prop access karte ho:
1. JavaScript pehle obj ke apne properties me dhundhta hai.
2. Nahi mila? obj ke prototype me dhundhta hai.
3. Wahan bhi nahi? Prototype ke prototype me jaata hai.
4. Yeh chain upar jaate rehti hai, jab tak kuch mile ya null aa jaaye (Object.prototype ka prototype null hai).

Yeh "prototype chain" hi inheritance ka foundation hai.

**Real example — Array me map kaise aata hai:**
const arr = [1, 2, 3];
arr.map(...)   // kaam karta hai

Yahan map arr ki apni property nahi hai. arr ka prototype Array.prototype hai, jisme map, filter, reduce sab hain. Jab aap arr.map lagate ho, chain upar jaata hai, Array.prototype me map mil jata hai.

Yeh har primitive wrapper me hota hai — strings, arrays, functions, dates. Sab ka ek built-in prototype hai jisme methods hain.

**Manual example:**
function Animal(name) { this.name = name; }
Animal.prototype.speak = function() { return this.name + ' speaks'; };

const dog = new Animal('Rex');
dog.speak(); // "Rex speaks"

- Animal ek constructor function hai.
- Animal.prototype ek object hai — ismein shared methods rakhte hain.
- new Animal() se bana object automatically Animal.prototype ko inherit kar leta hai.
- dog.speak call hone pe pehle dog me dhundha, nahi mila, phir Animal.prototype me gaya, mil gaya.

**Class syntax (ES6) actually prototype hi hai:**
class Animal {
  constructor(name) { this.name = name; }
  speak() { return this.name + ' speaks'; }
}

Yeh behind the scenes exactly wahi hai — speak Animal.prototype pe jaata hai. Class syntax clean hai but new concept nahi hai — just sugar.

**extends kaise kaam karta hai:**
class Dog extends Animal {}
// Dog.prototype ka __proto__ = Animal.prototype
// Dog instance → Dog.prototype → Animal.prototype → Object.prototype → null

**Prototype vs __proto__:**
- Animal.prototype → Animal ka "children ke liye prototype template".
- someInstance.__proto__ → actual chain link, Animal.prototype pe point karta hai.
- Modern code me Object.getPrototypeOf aur Object.setPrototypeOf prefer karte hain.

**Interview me kyun zaroori:**
- Classes samajh me aati hain.
- Why Object.create works.
- Debugging inheritance bugs.
- Monkey patching samajh me aati hai (Array.prototype pe method add karna — dangerous but possible).

**Interview answer:**
"Prototypal inheritance means objects inherit from other objects via a hidden __proto__ link. Jab aap property access karte ho, JavaScript prototype chain traverse karta hai upar ki taraf jab tak mile ya null aa jaaye. ES6 classes bas is prototype chain ka clean syntax hain — behind the scenes wahi mechanism hai. Isi wajah se Array methods like map har array pe milti hain — woh Array.prototype pe hain."`,
    example: `function Animal(name) { this.name = name; }
Animal.prototype.speak = function () { return this.name + ' speaks'; };

const a = new Animal('Dog');
a.speak();                         // 'Dog speaks'
a.__proto__ === Animal.prototype;  // true

// Class syntax is the same underneath
class Cat extends Animal {}
new Cat('Kitty').speak();          // 'Kitty speaks'`,
  },

  {
    question: "Shallow copy vs deep copy",
    answer: `A shallow copy duplicates only the top-level properties of an object. If the object contains nested objects or arrays, those inner structures are shared by reference — mutating them changes both copies.

A deep copy duplicates everything recursively, so the new object is fully independent.

For simple JSON-safe data, JSON.parse(JSON.stringify(obj)) is a quick deep copy, but it drops undefined, functions, Dates, Maps and Sets. For reliable deep copies in modern environments, use structuredClone. For complex cases, libraries like Lodash's cloneDeep are common.

In React, shallow copies via spread are usually enough because state is modelled as immutable trees and only the changed branches are re-created.`,
    hinglish: `JavaScript me objects aur arrays references pe kaam karte hain. Isliye copy karna "sahi se" karna important hai, warna chupke se original data bhi change ho jata hai.

**Reference vs Value:**
Primitive types (number, string, boolean) value se pass hote hain — ek copy jaata hai.
Objects, arrays, functions reference se pass hote hain — ek pointer jaata hai memory me.

const a = { name: 'A' };
const b = a;
b.name = 'B';
console.log(a.name); // 'B' — yeh dono same object point kar rahe hain!

Isse bachne ke liye copy karte hain. Lekin copy karne ke 2 tareeke hain.

**Shallow Copy — "top layer naya":**
Sirf outer object ya array ki copy. Andar jo nested objects/arrays hain, un ke references share hote hain.

const user = { name: 'A', address: { city: 'Delhi' } };
const copy = { ...user };
copy.name = 'B';           // original safe
copy.address.city = 'Mumbai'; // original BHI change ho gaya!

Shallow copy ke tareeke:
- Spread operator: {...obj}, [...arr]
- Object.assign({}, obj)
- Array.from(arr), arr.slice()

**Deep Copy — "sab kuch naya":**
Recursively sabhi levels ki copy. Nested objects bhi naye banenge, references share nahi honge.

const copy = structuredClone(user);
copy.address.city = 'Mumbai'; // original safe

Deep copy ke tareeke:
1. **structuredClone** (modern, best) — native, Date, Map, Set, RegExp sab handle karta hai. Functions aur DOM nodes support nahi.
2. **JSON.parse(JSON.stringify(obj))** — quick hack, lekin drops: undefined, functions, Dates (string ban jaate hain), Map, Set, circular references (error throw karta hai).
3. **Lodash's cloneDeep** — robust, battle-tested, handles edge cases.
4. **Manual recursion** — jab aapko custom logic chahiye.

**React me kaise handle karein:**
React state updates ke liye aksar shallow copy enough hai. Kyun? Kyunki hum nested data update bhi naye references se karte hain:

setUser({ ...user, address: { ...user.address, city: 'Mumbai' } });

Yahan user ka naya outer object aur address ka naya inner object — dono naye references. React shallow equality se detect kar leta hai ki kuch change hua hai.

Deep clone ki zaroorat rare hai React me — usually jab aap external data copy karte ho jise mutate karna hai.

**Performance tip:**
Deep clone slow hota hai (recursion + memory). Jab tak zarurat na ho, shallow + manual nested spread prefer karo. Immer library use karo agar nested updates complex ho rahe hain — woh clean API deti hai.

**Interview answer:**
"Shallow copy sirf top-level ko duplicate karta hai; nested objects reference se share hote hain, so mutating them affects both. Deep copy har level ko recursively copy karta hai — fully independent. Modern code me structuredClone best hai, JSON.stringify quick hack but limited (functions, dates lose). React state updates me spread + manual nested spread sufficient hota hai — React shallow comparison hi karta hai."`,
    example: `const a = { name: 'A', meta: { active: true } };

const shallow = { ...a };
shallow.meta.active = false;
console.log(a.meta.active);  // false — shared reference

const deep = structuredClone(a);
deep.meta.active = true;
console.log(a.meta.active);  // false — independent`,
  },

  {
    question: "Callback, Callback Hell, Promises, async/await",
    answer: `A callback is simply a function passed as an argument to another function, to be called later — for example, setTimeout, event listeners, old-style AJAX.

Callback Hell is what happens when several async operations are nested using callbacks — the code becomes deeply indented, hard to read and hard to error-handle. It's sometimes called the "pyramid of doom".

Promises solved this by letting you chain operations with .then/.catch, so flow is linear and errors propagate down the chain to a single catch.

async/await is the final polish — it lets you write promise-based code that reads like synchronous code, with try/catch for errors. This is the preferred style today.

Together these three steps show the evolution of async JavaScript — callbacks → promises → async/await.`,
    hinglish: `JavaScript ki async story ek evolution hai. Pehle problem thi, phir solution aaye — har solution behtar. Interviewer ko yeh pura story batao, bada impact padega.

**Stage 1: Callbacks (shuru me yahi tha):**
Callback matlab ek function jo doosre function me argument ke taur pe pass hota hai, aur baad me ("call back") execute hota hai.
setTimeout(() => console.log('hi'), 1000);
Yahan arrow function ek callback hai.

Purane dinon me saari async kaam callbacks se hoti thi — jQuery AJAX, Node fs, setTimeout. Chota kaam ho to theek, par jab multiple async ops chain karne ho, dard shuru.

**Stage 2: Callback Hell ("Pyramid of Doom"):**
Imagine:
getUser(id, (user) => {
  getOrders(user.id, (orders) => {
    getPayment(orders[0].id, (payment) => {
      getShipping(payment.id, (ship) => {
        console.log(ship);
      }, errorHandler);
    }, errorHandler);
  }, errorHandler);
}, errorHandler);

Problems:
1. Code right side me badhta jata hai — "pyramid" shape.
2. Har level pe error handling alag se likhna.
3. Reading order natural flow nahi follow karta — upar niche jaana padta hai.
4. Debugging difficult — stack trace useless.

Isse "callback hell" bola gaya. Legit nightmare.

**Stage 3: Promises (ES6 me solution):**
Promise concept simple hai — ek object jo future ki value represent karta hai. Chaining ne pyramid ko linear bana diya.

getUser(id)
  .then(user => getOrders(user.id))
  .then(orders => getPayment(orders[0].id))
  .then(payment => getShipping(payment.id))
  .then(ship => console.log(ship))
  .catch(err => console.error(err));

Fayde:
1. Linear flow — top to bottom padha jata hai.
2. Single .catch sab errors handle karta hai.
3. Composable — Promise.all, Promise.race se mix kar sakte ho.

Thoda better, but still "then().then().then()" boilerplate feel.

**Stage 4: async/await (ES2017 — modern default):**
Promise ka syntactic sugar. Sync code jaisi readability.

async function run() {
  try {
    const user = await getUser(id);
    const orders = await getOrders(user.id);
    const payment = await getPayment(orders[0].id);
    const ship = await getShipping(payment.id);
    console.log(ship);
  } catch (err) {
    console.error(err);
  }
}

Yeh code almost sync jaisi lagti hai. try/catch familiar hai. Reading top-to-bottom flow natural hai.

**Interview tip — evolution story:**
Jab yeh question aaye, mat bolo ek-ek definition. Sunao kahaani:
"Pehle callbacks the, lekin nested async code ne 'callback hell' bana diya. Promises aayi, linear chaining ne usse theek kiya. Ab async/await Promise ka syntactic sugar hai — code sync jaisi lagti hai, error handling try/catch se, aur Promise.all se parallel bhi kar sakte ho. Internally sab kuch Promise + microtask queue hi hai."

**Pro tip:**
Async/await use karte waqt Promise.all mat bhoolo — parallel ops ko serial mat banao. Bina need ke har cheez await karne se performance kharab hoti hai.`,
    example: `// Callback style
getUser(1, (user) => {
  getOrders(user.id, (orders) => {
    getPayment(orders[0].id, (p) => console.log(p));
  });
});

// Promises
getUser(1)
  .then(u => getOrders(u.id))
  .then(os => getPayment(os[0].id))
  .then(console.log)
  .catch(console.error);

// async/await
async function run() {
  try {
    const u = await getUser(1);
    const os = await getOrders(u.id);
    console.log(await getPayment(os[0].id));
  } catch (e) { console.error(e); }
}`,
  },

  {
    question: "Rest vs spread operator",
    answer: `Both use the same three-dot syntax but do opposite things depending on where they appear.

Spread expands an iterable (array, string, object) into individual elements — for example, cloning arrays, combining arrays, passing arguments to a function, or copying an object.

Rest collects remaining arguments into an array (or remaining properties into an object). You see it in function parameters and in destructuring to grab "everything else".

A good mental model: spread "unpacks", rest "packs".`,
    hinglish: `Interview me yeh question trick ki tarah pucha jata hai — same syntax, dono different kaam karte hain. Confusion isliye hoti hai kyunki dikhne me same hain: teen dots (...).

**Rule of thumb:**
- Spread → "kholo aur bikher do" — ek cheez ko kai me break karo.
- Rest → "samet lo" — kai cheezon ko ek me pack karo.

**Spread operator — kholne wala:**
Jahan bhi iterable (array, string, iterable object) ko individual elements me break karna ho.

1. Array clone/merge:
const a = [1, 2, 3];
const b = [...a, 4, 5]; // [1,2,3,4,5]
const c = [...a, ...b]; // merge

2. Object clone/merge:
const user = { name: 'A' };
const updated = { ...user, age: 25 };
const merged = { ...a, ...b }; // right wins conflicts

3. Function arguments:
const nums = [1, 2, 3];
Math.max(...nums); // 3 (unpacks into 3 args)

4. String to array:
const chars = [...'hello']; // ['h','e','l','l','o']

**Rest operator — samtne wala:**
Jahan bhi multiple values ko ek array/object me grab karna ho.

1. Function parameters:
function sum(...nums) { return nums.reduce((a, b) => a + b, 0); }
sum(1, 2, 3, 4); // 10 — sab args nums array me

2. Destructuring arrays:
const [first, second, ...rest] = [1, 2, 3, 4, 5];
// first=1, second=2, rest=[3,4,5]

3. Destructuring objects:
const { name, ...others } = { name: 'A', age: 25, city: 'Delhi' };
// name='A', others={age:25, city:'Delhi'}

**Trick to remember:**
- Agar ... function call ya literal (array/object) me hai → spread (unpack).
- Agar ... parameter list ya destructuring me hai → rest (pack).

**Common mistakes:**
1. Rest hamesha last parameter hona chahiye.
   function foo(...rest, last) {} // SyntaxError
2. Spread objects shallow copy hi karta hai, deep nahi.
3. Older browsers me polyfill chahiye ho sakta hai.

**React me kahan:**
- Props forward karna: <Button {...props} />
- State update: setState({ ...state, loading: true })
- Array me item push/update:
  setList([...list, newItem]);
  setList(list.map(x => x.id === id ? {...x, ...updates} : x));

**Interview answer:**
"Both use the three-dot syntax but do opposite things. Spread expands — unpack an array into elements, merge objects, copy data. Rest collects — pack remaining function args into an array, grab remaining properties in destructuring. Spread 'opens', rest 'collects'. Position decides — call site me spread, parameter/destructuring me rest."`,
    example: `// Spread
const a = [1, 2, 3];
const b = [...a, 4, 5];              // [1,2,3,4,5]
const user = { name: 'A' };
const withAge = { ...user, age: 25 };

// Rest
function sum(first, ...others) { return first + others.length; }
sum(10, 20, 30, 40);                 // 10 + 3

const { name, ...rest } = withAge;   // rest = { age: 25 }`,
  },

  {
    question: "Destructuring",
    answer: `Destructuring is an ES6 feature that lets you unpack values from arrays or properties from objects into standalone variables in a single line.

You can rename variables, provide default values, and destructure nested shapes directly. It is used heavily in React (destructuring props and state), Node.js (importing from modules) and everyday JavaScript to make code concise.`,
    hinglish: `Destructuring ES6 ka ek shandar feature hai — arrays ya objects se values nikaalne ka ek line ka tareeka. React me to roz dikhega.

**Problem jo solve karta hai:**
Purani style:
const name = user.name;
const age = user.age;
const city = user.city;

3 lines of boilerplate. Destructuring me:
const { name, age, city } = user;
Ek line, same kaam.

**Array Destructuring:**
Positional — index ke basis pe.
const arr = [1, 2, 3];
const [first, second, third] = arr;
// first=1, second=2, third=3

Skip karna chahte ho? Comma leave karo:
const [, , third] = arr; // first 2 skip

Rest ke saath:
const [head, ...tail] = [1, 2, 3, 4];
// head=1, tail=[2,3,4]

**Object Destructuring:**
Name-based — property name se.
const user = { name: 'A', age: 25 };
const { name, age } = user;

**Rename (alias):**
Property ka naam dusra variable name me chahiye?
const { name: fullName } = user;
// fullName = 'A'
Use case: existing variable se clash avoid karna, ya meaningful naam dena.

**Default values:**
Agar property undefined hai, default use karo:
const { city = 'Delhi' } = user; // city='Delhi' if user.city missing
Zaroori: default sirf undefined pe lagta hai, null pe NAHI.

**Nested destructuring:**
const api = { data: { user: { name: 'A' } } };
const { data: { user: { name } } } = api;
// name = 'A'
Lekin nested chain lamba ho to readability giri jaati hai. Simple rakho.

**Function parameters:**
Yahan destructuring ka magic hota hai:
function greet({ name, age = 0 }) {
  return \`\${name} is \${age}\`;
}
greet({ name: 'A', age: 25 });
// "A is 25"
No separate ".name" access. React components me yahi pattern chalta hai:
function Card({ title, author, date }) { ... }

**Mixed (array of objects):**
const users = [{ name: 'A' }, { name: 'B' }];
const [{ name: first }, { name: second }] = users;
// first='A', second='B'

**React me daily use:**
const { user, loading, error } = useQuery(...);
const [count, setCount] = useState(0);
function Profile({ name, avatar }) { ... }
import { useState, useEffect } from 'react';

Yeh sab destructuring hain.

**Interview me tip:**
Agar koi code review ke question me "clean karo" bole, destructuring aksar use karo. Explicit property access > destructuring kab? Jab aap sirf ek property use kar rahe ho — overkill ho jata hai.

**Interview answer:**
"Destructuring ek ES6 feature hai jo arrays aur objects se values ek line me variables me unpack karne deta hai. Aap rename, default values, aur nested destructuring sab kar sakte ho. React me props aur state destructure karna almost default pattern hai, aur function parameters me destructuring API ko self-documenting banati hai."`,
    example: `// Array
const [a, b, ...rest] = [1, 2, 3, 4]; // a=1, b=2, rest=[3,4]

// Object + rename + default
const user = { name: 'Anuruddh', role: 'FE' };
const { name: fullName, city = 'Delhi' } = user;

// Nested
const api = { data: { id: 1, items: [10, 20] } };
const { data: { id, items: [first] } } = api; // id=1, first=10

// React
function Profile({ name, age = 0 }) { return name + ' ' + age; }`,
  },

  {
    question: "Higher Order Functions, map, filter, reduce",
    answer: `A higher-order function either takes a function as an argument or returns one. JavaScript has many built-in HOFs, the most common being the array methods.

map transforms each item and returns a new array of the same length.
filter returns only the items that satisfy a predicate.
reduce reduces an array to a single value by combining items — a sum, a product, an object, or even a new array.

All three are non-mutating — they return a new array and leave the original alone. This matches well with React's immutable update style.

Beyond arrays, HOFs show up in functional composition, currying, debounce/throttle, and in React for custom hooks and HOCs.`,
    hinglish: `Higher-Order Function (HOF) functional programming ka base concept hai. Interview me array methods aksar poochte hain — yeh tabhi samajhoge jab HOF ki definition clear ho.

**Higher-Order Function kya hai:**
Ek function HOF hota hai agar yeh me se ek condition pura kare:
1. Argument me function leti hai.
2. Function return karti hai.

Basically — "functions ko data ki tarah use karti hai".

JavaScript me functions "first-class citizens" hain — matlab inhe variables me store, arguments me pass, return me use, sab kuch kar sakte ho. Isi property se HOFs possible hain.

**3 sabse zaroori built-in HOFs — map, filter, reduce:**

**1. map — transform every item:**
Har element pe ek function lagao, same length ka naya array milega.

const nums = [1, 2, 3];
const doubled = nums.map(n => n * 2); // [2, 4, 6]

Rule: input length = output length. Transformation ke liye.

Use cases:
- API response me kuch fields pick/modify karna.
- List of ids ko list of objects me convert.
- React me list render karte waqt .map(item => <Item ... />).

**2. filter — select matching items:**
Har element pe predicate (true/false return karne wali function) lagao, jin pe true aaya woh naya array me.

const nums = [1, 2, 3, 4, 5];
const evens = nums.filter(n => n % 2 === 0); // [2, 4]

Rule: input length ≥ output length. Selection ke liye.

Use cases:
- Search filter.
- Active users / non-deleted items.
- Form validation ke errors.

**3. reduce — combine everything into one:**
Sabse powerful but shuru me confusing. Array ko "ek value" me reduce karna — sum, product, object, kuch bhi.

Signature: arr.reduce(callback, initialValue)
callback: (accumulator, currentItem) => newAccumulator

const sum = [1, 2, 3, 4].reduce((acc, n) => acc + n, 0); // 10
const max = [3, 7, 2, 9].reduce((m, n) => Math.max(m, n), -Infinity); // 9

Object/grouping:
const items = [{t:'fruit',n:'apple'},{t:'fruit',n:'mango'},{t:'veg',n:'onion'}];
const grouped = items.reduce((acc, it) => {
  (acc[it.t] = acc[it.t] || []).push(it.n);
  return acc;
}, {});
// { fruit: ['apple','mango'], veg: ['onion'] }

**Chaining — asli power:**
Yeh 3 methods non-mutating hain — naya array/value return karte hain, original ko touch nahi karte. Isliye easily chain kar sakte ho:

const result = users
  .filter(u => u.active)
  .map(u => ({ id: u.id, name: u.name }))
  .reduce((acc, u) => { acc[u.id] = u.name; return acc; }, {});

**Immutability advantage:**
Yeh teenon original data ko preserve karte hain. React, Redux me yeh property critical hai — state update immutable rehna chahiye.

**Other HOFs worth knowing:**
- forEach — iterate without return.
- find — pehla match return, ya undefined.
- some — ek bhi true? boolean.
- every — sab true? boolean.
- flatMap — map + flat.
- sort — in-place mutate karta hai — careful! Copy karo pehle: [...arr].sort().

**Performance tip:**
Chain lambi ho to loop (for/for..of) fast ho sakta hai — kam allocations. Lekin readability > micro-perf in most cases.

**Interview answer:**
"HOF woh function hai jo function argument me leti hai ya return karti hai — JavaScript me functions first-class hain isliye yeh possible hai. Most common HOFs array methods hain: map transforms each item, filter selects matching ones, reduce combines everything into a single value. Teenon non-mutating hain — new array return karte hain — isiliye React aur Redux ke immutable update style me perfect fit hain."`,
    example: `const nums = [1, 2, 3, 4, 5];

nums.map(n => n * 2);                       // [2,4,6,8,10]
nums.filter(n => n % 2 === 0);              // [2,4]
nums.reduce((acc, n) => acc + n, 0);        // 15

// reduce → group objects
const items = [{t:'fruit',n:'apple'},{t:'fruit',n:'mango'},{t:'veg',n:'onion'}];
const grouped = items.reduce((acc, it) => {
  (acc[it.t] ||= []).push(it.n);
  return acc;
}, {});
// { fruit:['apple','mango'], veg:['onion'] }`,
  },

  {
    question: "Pure functions and immutability",
    answer: `A pure function has two properties: given the same input it always returns the same output, and it has no side effects — it does not modify external state, mutate its arguments, or do I/O.

Immutability is the practice of not mutating existing data. Instead of changing an object, you create a new object with the updated fields. For React, Redux and functional patterns, immutability is essential — libraries detect changes by reference, so mutating in place silently breaks re-renders and time-travel debugging.

In practice: use spread, map, filter, Object.assign, or libraries like Immer to update without mutating.`,
    hinglish: `Yeh 2 concepts functional programming ke dil hain, aur React/Redux me daily use hote hain. Agar aapko clear nahi hai, debugging nightmare hogi.

**Pure Function — predictable function:**
Ek function "pure" hai agar:
1. Same input de do, hamesha same output milega.
2. Koi side effect nahi — bahar ki duniya ko change nahi karti (no DOM, no network, no global variable, no console.log even).
3. Apne arguments ko mutate nahi karti.

Example of pure:
function add(a, b) { return a + b; }
add(2, 3) // hamesha 5

Example of impure:
let count = 0;
function addCount(n) { count += n; return count; } // external state change

function logAndReturn(n) { console.log(n); return n; } // side effect: console

function pushToList(list, item) { list.push(item); return list; } // mutates arg

**Pure functions ke fayde:**
1. **Predictable** — same input = same output. Debugging easy.
2. **Testable** — koi mock nahi chahiye, bas input do aur output check karo.
3. **Cacheable (memoizable)** — same input repeat to cache se return.
4. **Parallelizable** — kyunki kisi external state pe dependency nahi.
5. **Easy to reason about** — kaam predictable hai.

**Side effects kahan kare?**
Real apps me side effects chahiye (API, DOM, localStorage). Pure functions sab nahi ho sakti.
Strategy: "pure core + impure shell". Business logic pure rakho, side effects boundaries pe (event handlers, useEffect, API functions).

**Immutability — data badalne ka safe tareeka:**
Immutability ka matlab hai existing data ko modify nahi karna. Naya data banao jisme changes ho.

Mutable style (dangerous in React/Redux):
const user = { name: 'A', age: 25 };
user.age = 26; // mutation

Immutable style (safe):
const user = { name: 'A', age: 25 };
const updated = { ...user, age: 26 }; // naya object

**Kyun zaroori hai React/Redux me:**
React, Redux, reselect, memoized components — sab shallow reference comparison karte hain:
prevState === nextState ?

Agar aapne same object me andar ki property change ki, reference same hi rehti hai — React sochta hai kuch nahi badla, re-render nahi karta. Chup chaap bugs.

Naya reference banane se React/Redux ko pata chalta hai "yeh badla hai, update karo".

**Common immutable updates:**
Array:
- Add: [...arr, item]
- Remove: arr.filter(x => x.id !== id)
- Update: arr.map(x => x.id === id ? {...x, ...changes} : x)

Object:
- Add/Update: { ...obj, key: value }
- Remove: const { removed, ...rest } = obj
- Deep update: nested spread chain.

Nested updates hell ho sakte hain:
{ ...state, user: { ...state.user, address: { ...state.user.address, city: 'X' }}}

**Immer — nested updates ka savior:**
Immer library "mutable-style code likho, immutable produce karo":
import produce from 'immer';
const updated = produce(state, draft => {
  draft.user.address.city = 'Mumbai'; // looks like mutation!
});
// result is a new immutable object

Redux Toolkit internally Immer use karta hai. Isiliye RTK reducers me mutation code likh sakte ho safely.

**Interview answer:**
"Pure function dono conditions follow karti hai: same input par same output, aur zero side effects. Immutability matlab existing data mutate nahi karna, naya return karna. Yeh React aur Redux ke liye zaroori hai kyunki woh shallow reference comparison karte hain — mutate kiya aur reference same raha, to change detect nahi hoga. Immer library use karta hu complex nested updates ke liye — mutation-style code, immutable result."`,
    example: `// Pure
const add = (a, b) => a + b;

// Impure (reads/writes external state)
let total = 0;
const addImpure = (n) => { total += n; return total; };

// Immutable update
const user = { name: 'A', roles: ['dev'] };
const updated = { ...user, roles: [...user.roles, 'admin'] };`,
  },

  {
    question: "Null vs undefined",
    answer: `undefined means a variable has been declared but no value has been assigned to it, or a function did not return anything. It is the default "absence" value JavaScript provides automatically.

null means intentional emptiness — the developer explicitly set a value to "nothing" to say "this is empty on purpose".

typeof undefined is 'undefined'. typeof null is the famous 'object' — a quirk from early JavaScript that was never fixed for backwards compatibility.

In practice, use undefined for uninitialized values and null when you want to explicitly signal "no value here".`,
    hinglish: `JavaScript me "nothing" represent karne ke do tareeke hain: null aur undefined. Dikhne me same lagte hain, lekin meaning aur usage alag hai. Interview me difference pucha jata hai aur edge cases me yeh bahut matter karte hain.

**undefined — "accidentally missing":**
undefined JavaScript khud deta hai jab:
1. Variable declare kiya but value assign nahi ki.
   let x; console.log(x); // undefined
2. Function me parameter pass nahi kiya.
   function f(a, b) { console.log(b); } f(1); // b is undefined
3. Function ne kuch return nahi kiya.
   function noop() {} console.log(noop()); // undefined
4. Object property exist nahi karti.
   const obj = {}; console.log(obj.x); // undefined
5. Array index out of range.
   [1,2,3][10] // undefined

Matlab — "missing by default, by language".

**null — "intentionally empty":**
null tab use karte ho jab aap khud se bolo "yahan koi value nahi hai, purposely khaali hai".
const user = { name: 'A', address: null }; // user has no address yet
function findUser(id) {
  const u = database.find(id);
  return u || null; // explicitly return null if not found
}

Matlab — "developer ne decide kiya 'nothing' hai".

**typeof — ek quirk yaad rakho:**
typeof undefined === 'undefined'  // sahi
typeof null === 'object'          // GALAT lagta hai but sach hai

Yeh JavaScript ki ek purani bug hai jo kabhi fix nahi hui (backwards compatibility). null actually object nahi hai — primitive hai — but typeof galat batata hai.

Check karne ka sahi tareeka:
value === null              // null check
value === undefined         // undefined check
value == null               // dono check (loose equality special case)

**== comparison me:**
null == undefined  // true  (special case in loose equality)
null === undefined // false (different types)

**Modern JS features:**
1. **Optional chaining (?.):**
Property access safely, undefined deta hai agar beech me null/undefined mila.
user?.address?.city // undefined, not error

2. **Nullish coalescing (??):**
"Agar null ya undefined hai, fallback use karo":
const name = user.name ?? 'Anonymous';
Note: ?? sirf null/undefined par triggers, || saari falsy (0, '', false) par.

Example difference:
const count = 0;
count || 10  // 10 (0 is falsy)
count ?? 10  // 0 (0 is not null/undefined)

**TypeScript me:**
TypeScript me inka distinction aur matter karta hai. strictNullChecks on hone par null aur undefined explicitly handle karna padta hai.
let name: string | null = null; // allowed
let age: number = undefined;    // error

**Interview answer:**
"undefined JavaScript automatic deta hai — variable declare but no value, function ka no return, missing property. null developer intentionally set karta hai — 'yeh khaali hai, by design'. typeof null 'object' aata hai (JavaScript ki ek known bug), typeof undefined 'undefined'. Modern JS me ?. aur ?? operators dono ko gracefully handle karte hain."`,
    example: `let a;              // undefined
console.log(a);
function f() {}
f();                // returns undefined

const b = null;     // explicit emptiness
typeof null;        // 'object' (historical bug)`,
  },

  {
    question: "Promise.all vs Promise.allSettled vs Promise.race",
    answer: `All three take an iterable of Promises but resolve differently.

Promise.all resolves when every Promise fulfils, with an array of their results. If any one rejects, the entire Promise.all rejects immediately with that error. Use it when all operations are required to succeed.

Promise.allSettled waits for every Promise to settle regardless of success or failure, and returns an array with { status: 'fulfilled', value } or { status: 'rejected', reason } per entry. Use it when you want results from all, even if some fail.

Promise.race resolves or rejects with the first Promise to settle, success or failure. Useful for timeouts — race an operation against a timer.`,
    hinglish: `Multiple async operations handle karne ke 3 built-in methods hain Promise pe. Interview me scenario-based questions aate hain: "aap kaun sa use karoge?" Har ek ka specific use case hai.

**Setup — kyun chahiye:**
Imagine aapko 3 API se data chahiye dashboard banane ke liye. Teenon ko serial me await karo to 3x slow — har call wait karega pehle wali ka. Parallel me kaise karein? Yahan yeh 3 methods aate hain.

**1. Promise.all — "sab chahiye":**
Sabhi Promises parallel me chalati hai. Result:
- Sab fulfilled → array of results.
- Koi bhi rejected → pura Promise.all reject (first rejection).

Example:
const [user, posts, comments] = await Promise.all([
  fetch('/user'),
  fetch('/posts'),
  fetch('/comments')
]);

Jab use karo:
- Operations independent hain but sab chahiye.
- Agar koi bhi fail ho jaaye, feature kaam nahi karega.
- "All or nothing" behavior chahiye.

Pitfall: ek Promise reject hone pe baaki abhi bhi chalti rehti hain background me — cancel nahi hoti (JavaScript me Promise cancellation native nahi hai). Bas unka result ignore ho jata hai.

**2. Promise.allSettled — "jo bhi bane":**
Sab Promises chalati hai, sab ke complete hone ka wait karti hai (chahe success ya fail). Result ek array hota hai with:
- { status: 'fulfilled', value: X } — successful.
- { status: 'rejected', reason: err } — failed.

Example:
const results = await Promise.allSettled([
  fetch('/ad'),
  fetch('/content'),
  fetch('/analytics')
]);
results.forEach(r => {
  if (r.status === 'fulfilled') console.log(r.value);
  else console.warn('skip:', r.reason);
});

Jab use karo:
- Non-critical parallel operations (analytics, ads, prefetch).
- Partial failure acceptable hai.
- Har result ka alag se handling chahiye.

Yeh ES2020 me aaya tha — older code me shim ya try/catch wrap karte the.

**3. Promise.race — "sabse pehle wala jeetega":**
Jo Promise pehle settle hoti hai (success ya fail), uska result aa jata hai. Baaki ignored.

Example — timeout pattern:
const timeout = (ms) => new Promise((_, rej) =>
  setTimeout(() => rej(new Error('timeout')), ms)
);
try {
  const data = await Promise.race([
    fetch('/slow-api'),
    timeout(5000)
  ]);
} catch (e) {
  console.error(e.message); // 'timeout' if API took too long
}

Jab use karo:
- Timeouts implement karne ke liye.
- Multiple sources se fastest response chahiye.
- Fallback patterns (primary + backup server).

Note: race me bhi baaki Promises background me chalti rehti hain. Resources waste ho sakte hain agar careful nahi hue.

**4. Bonus — Promise.any (ES2021):**
Yeh bhi hai — jo pehli fulfilled hoti hai, uska result. Sabhi reject ho to AggregateError.
Difference from race: race pehli settle (fail ya pass) pe end. any pehli SUCCESS pe end.

**Summary table:**
Promise.all        → sab success chahiye.
Promise.allSettled → sab wait, success/fail dono results.
Promise.race       → pehla jo settle ho (success ya fail).
Promise.any        → pehla success (ES2021).

**Real-world examples:**
- Dashboard data (3 APIs sab chahiye): Promise.all.
- Background parallel ops (analytics, logs, ads): Promise.allSettled.
- API with timeout: Promise.race.
- Mirror servers (fastest wins): Promise.any.

**Interview answer:**
"Teenon parallel Promises handle karte hain par behavior alag hai. Promise.all sab success hone pe results deta hai, ek bhi reject = pura fail (all or nothing). Promise.allSettled sab wait karta hai aur har ka result (success/fail) deta hai — independent operations ke liye. Promise.race jo pehla settle ho usi ka result — timeouts aur fallback patterns ke liye. Promise.any ES2021 ka hai, pehla success chahiye."`,
    example: `const p1 = fetch('/api/a');
const p2 = fetch('/api/b');

await Promise.all([p1, p2]);        // dono success chahiye
await Promise.allSettled([p1, p2]); // dono ke results, chahe fail ho

// Timeout pattern
const timeout = (ms) => new Promise((_, rej) => setTimeout(() => rej('timeout'), ms));
await Promise.race([fetch('/slow'), timeout(2000)]);`,
  },

  {
    question: "Memoization",
    answer: `Memoization is a performance technique where you cache the result of a function for a given input, so that if the function is called again with the same input you return the cached result instead of recomputing.

It works well for pure, deterministic and expensive functions. For simple cheap functions, memoization adds overhead and isn't worth it.

In React, useMemo memoizes a computed value and useCallback memoizes a function reference across renders — both reduce unnecessary work and unnecessary re-renders of memoized children.

Watch out for cache growth — a long-lived memo cache for unbounded inputs is effectively a memory leak.`,
    hinglish: `Memoization ek performance optimization technique hai — "ek baar compute kar lo, phir cache se do". Interview + real code me bahut aata hai, especially React me.

**Problem:**
Socho aapke paas ek slow function hai jo factorial calculate karta hai. Same input se baar baar call ho raha hai. Har baar wahi expensive calculation — waste hai.

**Solution — Memoization:**
Ek cache (Map/object) rakho. Jab function call ho:
1. Input ko cache me dhundho.
2. Mila? Direct cached result do, compute mat karo.
3. Nahi mila? Compute karo, cache me store karo, phir return.

Example:
function memoize(fn) {
  const cache = new Map();
  return function(arg) {
    if (cache.has(arg)) return cache.get(arg);
    const result = fn(arg);
    cache.set(arg, result);
    return result;
  };
}

const slowSquare = (n) => { console.log('computing...'); return n * n; };
const fastSquare = memoize(slowSquare);
fastSquare(4); // 'computing...' 16
fastSquare(4); // 16 (cache hit, no log)

**When memoization helps:**
1. **Pure functions** — same input = same output zaroori hai. Impure functions me cache stale/wrong ho jaayega.
2. **Expensive computations** — recursion, heavy math, data processing. Agar function fast hai, cache ka overhead faster se bhi slow ho sakta hai.
3. **Same inputs repeat hote hain** — agar har call unique input hai, cache ka fayda nahi.

**Classic use — Fibonacci:**
Normal recursion exponential O(2^n) hoti hai.
function fib(n) {
  if (n <= 1) return n;
  return fib(n-1) + fib(n-2);
}
fib(40) slow.

With memoization:
const memoFib = memoize((n) => n <= 1 ? n : memoFib(n-1) + memoFib(n-2));
fib(40) instant.

**React me memoization:**
React me re-renders se bachne ke 3 hooks hain:

1. **useMemo — value memoize:**
Expensive computation ka result cache karo. Dependencies change hone pe hi recompute.
const sorted = useMemo(() => bigList.sort(), [bigList]);

2. **useCallback — function reference memoize:**
Function ka reference stable rakho. Dependencies same to same reference.
const handleClick = useCallback(() => doSomething(id), [id]);
Yeh zaroori hai jab child components React.memo wrapped ho — unki props shallow compare hoti hain, naya function reference = unnecessary re-render.

3. **React.memo — component memoize:**
Component wrap karo, props shallow equal hain to re-render skip.
const MemoChild = React.memo(Child);

**Caveats — overuse mat karo:**
- Cache memory leak kar sakta hai agar unbounded inputs ho (object keys, infinite args).
- Simple components me memoization ka overhead actual re-render se zyada ho sakta hai.
- useMemo har render pe dependencies check karta hai — yeh bhi free nahi.

Rule: pehle profile karo (React DevTools Profiler), phir memoize karo. "Premature optimization is the root of all evil."

**Cache strategies:**
1. **Unbounded Map** — simple, memory leak risk.
2. **LRU cache** (Least Recently Used) — fixed size, oldest evicted.
3. **Weak references** — WeakMap keys garbage collect ho sakti hain.

**Interview answer:**
"Memoization ek performance technique hai jisme pure function ke result ko input ke basis pe cache kar lete hain — same input pe recompute nahi hoti. Yeh expensive deterministic functions (recursion, heavy compute) ke liye best hai. React me useMemo values ke liye, useCallback functions ke liye, aur React.memo components ke liye use karta hu — lekin profile pehle karta hu, kyunki unnecessary memoization code aur memory dono ka waste hai."`,
    example: `function memoize(fn) {
  const cache = new Map();
  return (arg) => {
    if (cache.has(arg)) return cache.get(arg);
    const res = fn(arg);
    cache.set(arg, res);
    return res;
  };
}

const slowSquare = (n) => { console.log('compute'); return n * n; };
const square = memoize(slowSquare);
square(4); // compute, returns 16
square(4); // cache hit`,
  },

  {
    question: "Currying",
    answer: `Currying is the technique of converting a function that takes multiple arguments into a sequence of functions, each taking one argument at a time.

It is useful for creating specialized versions of a function (partial application), for composition, and for writing clean functional pipelines.

In practice, I use currying for small utility helpers — for example, a URL builder that gets fixed to a base URL, or a translator curried on a language — and let plain multi-arg functions do the rest.`,
    hinglish: `Currying functional programming se aaya hai. Interview me kaafi puchte hain, par real code me use selective hai. Concept samjho pehle.

**Currying kya hai:**
Ek function jo multiple arguments leti hai, usse aisa banao ki ek baar me ek argument le, aur ek function return kare jo agla argument le. Final argument aane par actual kaam karta hai.

Normal function:
function add(a, b, c) { return a + b + c; }
add(1, 2, 3); // 6

Curried version:
function addCurried(a) {
  return function(b) {
    return function(c) {
      return a + b + c;
    };
  };
}
addCurried(1)(2)(3); // 6

Arrow version (cleaner):
const addCurried = a => b => c => a + b + c;
addCurried(1)(2)(3); // 6

**Partial application — currying ka actual fayda:**
Argument fix karke ek specialized function banana.

const add = curry((a, b, c) => a + b + c);
const add10 = add(10);           // b, c baaki hain
const add10_20 = add10(20);      // bas c baaki
add10_20(5); // 35

Real example — API client with fixed base URL:
const request = (baseUrl) => (endpoint) => (options) =>
  fetch(baseUrl + endpoint, options);

const apiRequest = request('https://api.example.com');
const usersRequest = apiRequest('/users');
usersRequest({ method: 'GET' });

**Composition me useful:**
Pipe aur compose patterns functional code me popular hain:
const pipe = (...fns) => (x) => fns.reduce((v, f) => f(v), x);
const transform = pipe(
  trim,
  toLowerCase,
  removeSpaces
);
transform('  Hello World  '); // 'helloworld'

Ye fns typically curried hoti hain jo one argument leti hain.

**Automatic curry helper:**
Manual curry likhna tedious hai. Generic curry helper:
function curry(fn) {
  return function curried(...args) {
    if (args.length >= fn.length) {
      return fn.apply(this, args);
    }
    return function(...more) {
      return curried.apply(this, args.concat(more));
    };
  };
}

const add = curry((a, b, c) => a + b + c);
add(1, 2, 3);    // 6
add(1)(2)(3);    // 6
add(1, 2)(3);    // 6
add(1)(2, 3);    // 6

**Real-world use:**
1. **Event handlers me pre-bind:**
const handleChange = (field) => (e) => setForm({...form, [field]: e.target.value});
<input onChange={handleChange('name')} />

2. **Configurable utilities:**
const multiplyBy = (factor) => (n) => n * factor;
const double = multiplyBy(2);
const triple = multiplyBy(3);

3. **Functional libraries:**
Ramda, Lodash/fp — sabhi methods auto-curried hoti hain.

**Kab currying use karein:**
Positive:
- Small specialized helpers banane ho.
- Functional composition pipelines.
- Event handlers me params bind karne ho.

Negative:
- Over-use se code hard-to-read ho jata hai.
- Debugging stack traces complex.
- Team ko familiar nahi to maintenance pain.

Rule: curry tabhi jab actual readability benefit mile. "Curry everything" mantra mat follow karo.

**vs Partial Application (subtle difference):**
Currying strict hai — ek argument at a time.
Partial application flexible — kai arguments at once.
func.bind(null, a, b) // partial, no currying

Practice me dono term interchangeably use hote hain.

**Interview answer:**
"Currying ek technique hai jo multi-argument function ko aise unary functions ki chain me badalti hai jo ek-ek karke arguments leti hain — add(1)(2)(3) jaisa. Iska main benefit partial application hai — ek argument fix karke specialized versions banana, jaise 'API client with fixed base URL' ya 'event handler with pre-set field'. Functional composition pipelines me useful hai, Ramda/Lodash-fp jaise libraries auto-curry karte hain. Lekin over-use readability kharab karti hai, isliye selectively use karta hu."`,
    example: `// Curried
const sum = (a) => (b) => (c) => a + b + c;
sum(1)(2)(3); // 6

// Partial application
const add10 = sum(10);
add10(5)(3);  // 18

// Generic curry helper
function curry(fn) {
  return function curried(...args) {
    if (args.length >= fn.length) return fn(...args);
    return (...more) => curried(...args, ...more);
  };
}
const add = curry((a, b, c) => a + b + c);
add(1)(2)(3); add(1, 2)(3); add(1)(2, 3); // all 6`,
  },

  {
    question: "Event delegation",
    answer: `Event delegation is the pattern of attaching a single event listener on a parent element and letting it handle events for all its child elements, taking advantage of event bubbling.

Benefits: better performance, fewer memory listeners and automatic support for dynamically added children — a new <li> appended later is still handled by the existing parent listener.

You typically inspect event.target inside the handler (or use event.target.closest(selector)) to figure out which child was interacted with.`,
    hinglish: `Event delegation ek smart DOM pattern hai jo performance aur dynamic content handling dono me help karta hai. Pehle samajhte hain yeh kaam kaise karta hai.

**Background — Event bubbling kya hai:**
DOM me jab aap kisi element pe click karte ho (ya koi event trigger hota hai), yeh event sirf us element pe nahi rukta — yeh upar ki taraf travel karta hai, parent, grandparent, body, document, window tak. Isi ko "bubbling" kehte hain.

Matlab aapne li pe click kiya, to click event: li → ul → body → html → document — sab pe fire hoga.

**Problem jo delegation solve karta hai:**
Socho aapke paas 1000 list items hain, har pe click handler lagana hai. Options:
1. Har li pe listener attach karo — 1000 listeners! Memory + setup time waste.
2. Agar user ne new li add kiya dynamically — uspe listener lagana bhoole = bug.

Delegation solution:
Parent (ul) pe ek hi listener lagao. Jab bhi click ho, yeh bubbling se parent tak pahunchega. Phir event.target se dekho ki asli click kaunse li pe hua.

**Simple implementation:**
HTML:
<ul id="list">
  <li>Apple</li>
  <li>Banana</li>
  <li>Cherry</li>
</ul>

JS:
document.getElementById('list').addEventListener('click', (e) => {
  const li = e.target.closest('li');
  if (!li) return; // user ne li ke bahar click kiya
  console.log('Clicked:', li.textContent);
});

Yahan ek listener, infinite children handle karta hai.

**event.target vs event.currentTarget:**
Confusion aati hai:
- event.target → jahan actual click hua (e.g., li).
- event.currentTarget → jis pe listener laga hai (e.g., ul).

**closest() — zaroori helper:**
Aksar child ke andar aur elements nested hote hain. User ne button pe click kiya but button li ke andar hai — aap event.target directly check nahi kar sakte.
e.target.closest('li') up-tree traverse karke sabse pehla li return karega — ya null agar koi li ancestor nahi.

**Benefits:**
1. **Performance:** 1000 listeners ki jagah 1. Memory kam, setup fast.
2. **Dynamic elements:** Baad me append kiya element bhi automatically handled, kyunki parent listener wahan hai.
3. **Clean teardown:** Component unmount me sirf parent listener remove karna.
4. **Flexible:** Alag alag child types ko ek jagah dispatch logic se handle kar sakte ho.

**React me kaise kaam karta hai:**
Interesting fact — React internally event delegation hi use karta hai. Jab tak React 16, saari events document pe delegate hoti thi. React 17+ me yeh root element pe shift ho gayi (microfrontend scenarios ke liye). Aapko ye socho mat hota — React abstract kar deta hai — but internally yeh pattern hi hai.

**Common gotchas:**
1. event.stopPropagation() delegation ko break kar sakta hai — child me stop kiya to parent tak nahi pahunchega.
2. Blur/focus events bubble nahi karte by default (use focusin/focusout for bubbling versions).
3. Conditional checks (e.target.closest) na karne par galat elements trigger ho jaate hain.

**Vanilla JS best practice:**
Agar aap ek same tarah ke multiple elements handle kar rahe ho (list items, cards, buttons in a toolbar), delegation prefer karo over individual listeners.

**Interview answer:**
"Event delegation ek pattern hai jisme ek parent element pe single listener lagate hain jo bubbling ke through saare children ke events handle karta hai. Fayde: performance (less listeners), dynamic children automatically handled, aur cleaner code. Implementation me event.target.closest(selector) se identify karte hain actual clicked child. React internally yahi mechanism use karta hai — ab root element pe."`,
    example: `document.getElementById('list').addEventListener('click', (e) => {
  const li = e.target.closest('li');
  if (!li) return;                     // clicked outside any <li>
  console.log('Clicked:', li.textContent);
});
// Works even for <li> added later via JS`,
  },

  {
    question: "Hoisting of functions vs variables",
    answer: `There are two kinds of function in JavaScript when it comes to hoisting.

A function declaration — "function foo(){}" — is fully hoisted. The name and body are available anywhere in the surrounding scope, so you can call the function above its definition.

A function expression — "const foo = function(){}" — hoists only the variable binding. With var, the binding is undefined until the line of assignment, so calling it earlier throws a "is not a function" error. With let or const, it is in the Temporal Dead Zone and calling it earlier throws a ReferenceError.

Arrow functions behave like function expressions in this respect.`,
    hinglish: `Yeh question hoisting ke concept ka next level hai. Interviewer check karte hain ki aap "function" aur "variable" hoisting ka fine difference samjh ke bol sakte ho ya nahi.

**Pehle recap — Hoisting kya hai:**
JavaScript execution se pehle "declarations" ko scope ke top pe uthata hai. Assignments wahin rehte hain.

**2 kinds of functions — hoisting behavior alag:**

**1. Function Declaration — fully hoisted:**
Syntax:
function greet() { console.log('Hi'); }

Yahan "function" keyword se shuru hai, aur naam identifier hai. Yeh ENTIRE function (naam + body) hoist ho jata hai. Matlab aap declaration ke pehle call bhi kar sakte ho — kaam karega.

greet(); // "Hi" — perfectly fine
function greet() { console.log('Hi'); }

**2. Function Expression — bas binding hoist:**
Syntax:
const greet = function() { console.log('Hi'); };
ya
const greet = () => console.log('Hi');  // arrow — same behavior

Yahan "const greet" ek variable declaration hai. Right side me function hai jo value ke taur pe assign hoti hai. Yeh variable ka binding to hoist hoti hai (const ki TDZ rules ke according), par function body available nahi hoti declaration line ke pehle.

Agar var se likha:
console.log(typeof greet); // 'undefined'
greet(); // TypeError: greet is not a function
var greet = function() {};

Agar let/const se:
greet(); // ReferenceError: Cannot access 'greet' before initialization
const greet = function() {};

**Arrow functions:**
Arrow functions bhi function expressions hain. Same rules — variable binding hoist, value nahi.

**Rules of thumb:**
1. Function declarations — top pe chadh jaati hain, pehle call kar sakte ho.
2. Function expressions (including arrows) — line pe hi define hoti hain. Pehle call = error.

**Interview trick questions:**

Q1: What does this print?
console.log(foo());
function foo() { return 1; }
A: 1 — function declaration fully hoisted.

Q2: What does this print?
console.log(foo());
var foo = function() { return 1; };
A: TypeError — var hoisted as undefined, undefined() is not a function.

Q3: What does this print?
console.log(foo());
const foo = () => 1;
A: ReferenceError — TDZ.

Q4: What does this print?
function foo() { return 1; }
var foo = function() { return 2; };
console.log(foo());
A: 2 — function declaration hoists first, then var assignment runs later overwriting it.

**Best practice:**
Aaj kal ke code me mostly const + arrow use hota hai — expressions. Top-down declare karo, use karne se pehle. Hoisting pe depend karna avoid karo — intent clear rehta hai.

**Why does function declaration hoist fully?**
Historical reason + mutual recursion support. Jaise:
function even(n) { return n === 0 ? true : odd(n-1); }
function odd(n)  { return n === 0 ? false : even(n-1); }
Yahan dono ek dusre ko call karte hain — agar sirf line-by-line define hote, order problem hoti. Full hoisting isko handle karta hai.

**Interview answer:**
"Function declarations fully hoisted hoti hain — naam aur body dono available, aap pehle call kar sakte ho. Function expressions (including arrows) sirf variable binding hoist karte hain — value declaration line pe assign hoti hai. var-based expression se pehle call pe 'not a function' error aata hai (undefined), let/const se TDZ error. Mutual recursion ke liye function declaration ka full hoisting useful hai, lekin modern code me mostly expressions prefer karte hain kyunki intent clear rehta hai."`,
    example: `foo();                   // works
function foo() { console.log('decl'); }

// bar();                // TypeError / ReferenceError
const bar = () => console.log('expr');`,
  },

  {
    question: "Set and Map",
    answer: `Set is a collection of unique values. Adding a duplicate is a no-op. It is iterable in insertion order and has size, add, delete, has methods. Great for de-duplicating arrays or tracking seen items.

Map is a collection of key-value pairs where keys can be of any type — including objects and functions, unlike plain object keys which must be strings or symbols. Map preserves insertion order and has a direct .size property, which plain objects do not.

In most day-to-day code I use plain objects for structured records and reach for Map when I need non-string keys or ordered insertion with frequent add/remove.`,
    hinglish: `Set aur Map ES6 me aaye the. Yeh array aur plain object ke alternatives hain, specific use cases ke liye. Interview me difference pucha jata hai.

**Set — unique values ka collection:**
Set ka single rule hai: duplicates allowed nahi.

const tags = new Set();
tags.add('react');
tags.add('javascript');
tags.add('react');       // ignored, already exists
tags.size;               // 2
tags.has('react');       // true
tags.delete('react');    // true
[...tags];               // ['javascript']

**Features:**
- Insertion order preserve karta hai (iteration me same order milta hai).
- size property directly available (array ki tarah length).
- Methods: add, has, delete, clear.
- Iterable — for...of, spread operator, Array.from se array banao.

**Set ke use cases:**

1. **De-duplication of arrays:**
const unique = [...new Set([1, 2, 2, 3, 3, 4])]; // [1, 2, 3, 4]
One-liner. Super common pattern.

2. **Tracking "seen" items:**
const seen = new Set();
for (const item of items) {
  if (seen.has(item.id)) continue;
  seen.add(item.id);
  process(item);
}

3. **Check membership fast:**
Set.has() O(1) hai, Array.includes() O(n). Bade datasets me huge difference.

**Set vs Array:**
Use Set jab: uniqueness matter kare, fast lookups chahiye, order matter na kare zyada.
Use Array jab: ordered list, duplicates allowed, index-based access.

**Map — key-value with any key type:**
Map plain object ka alternative hai, lekin keys koi bhi type ki ho sakti hain — objects, functions, numbers, even NaN.

const map = new Map();
const userObj = { id: 1 };
map.set(userObj, 'first user');   // object as key!
map.set('string-key', 'value');
map.set(42, 'number key');
map.get(userObj);                 // 'first user'
map.size;                         // 3

**Map ke features:**
- Keys koi bhi type (objects, functions, numbers, strings).
- Insertion order preserve.
- .size directly available.
- Methods: set, get, has, delete, clear.
- Iterable — for...of returns [key, value] pairs.

**Map vs Plain Object:**
Plain objects:
- Keys sirf string/symbol (numbers bhi string me convert).
- Prototype chain inherit (default methods jaise toString).
- Count karne ke liye Object.keys().length.
- Direct property access: obj.key, obj['key'].

Map:
- Any type keys.
- Pure data structure, no prototype inheritance.
- Built-in size.
- Methods via API: map.get(), map.set().

**Kab Map use karein:**
1. Keys strings nahi hain (objects, functions).
2. Frequent add/remove operations hain (Map more efficient).
3. Order matter karta hai insertion ka.
4. size frequently chahiye.

**Kab plain object use karein:**
1. Simple records (user profile data).
2. JSON me serialize karna hai (Map JSON stringify properly nahi karti bina custom handler).
3. Struct-like data with known fields.
4. Static shape, bahut add/remove nahi.

**Weak variants — WeakSet aur WeakMap:**
Normal Set/Map apne references ko strong hold karte hain — GC nahi hota.
WeakSet/WeakMap sirf object references hold karte hain, aur "weak" — agar aur kahin reference na ho, GC kar dega.

const cache = new WeakMap();
cache.set(someObj, computedData);
// Jab someObj kahin aur reference na ho, cache entry auto cleanup ho jaayegi.

Use cases: private data storage, caching with auto-cleanup, metadata attachment.

**Interview answer:**
"Set unique values ka collection hai, duplicates automatically ignore hote hain. Main use arrays se duplicates hatana aur fast 'has' lookups. Map key-value hai lekin keys koi bhi type ki ho sakti hain — objects bhi — plain object me sirf strings/symbols chalte hain. Map insertion order preserve karta hai aur direct .size deta hai. Daily code me plain objects for structured records, Map jab non-string keys ya frequent add/remove ho. WeakSet/WeakMap rare lekin memory-sensitive caching ke liye useful."`,
    example: `// Set
const s = new Set([1, 2, 2, 3]);
[...s];              // [1,2,3]
s.add(4); s.has(2);  // true

// Map with object keys
const m = new Map();
const key = { id: 1 };
m.set(key, 'first');
m.get(key);          // 'first'
m.size;              // 1`,
  },

  {
    question: "Shallow comparison",
    answer: `A shallow comparison looks at the top-level properties of two objects (or arrays) and compares each with ===.

It is the mechanism React uses in React.memo, PureComponent and in the useMemo/useCallback dependency arrays — it checks whether the top-level references changed, not what's deeply inside.

The important implication: if you mutate a nested property but keep the same outer reference, React and other shallow-compare tools won't detect the change. This is a core reason for the "always return a new object" style in Redux reducers and React state updates.`,
    hinglish: `Shallow comparison React, Redux, aur memoization ka core mechanism hai. Agar aap yeh samjhe nahi, re-render bugs aapka peecha karenge.

**Problem — kyun important hai:**
JavaScript me objects ko compare kaise karein? === use karo, yeh references compare karta hai, actual data nahi.

{ a: 1 } === { a: 1 }  // false — different references, same data

Deep equality (recursive comparison) expensive hai — bade objects me saari nested properties check karni padti hain. React/Redux ke liye yeh har render pe karna too slow.

Solution: shallow comparison — sirf top-level properties ko === se check karo. Fast, but limitations hain.

**Shallow compare ka algorithm:**
function shallowEqual(a, b) {
  // Same reference? Done.
  if (Object.is(a, b)) return true;
  // One is null/undefined?
  if (!a || !b) return false;
  // Same number of keys?
  const keysA = Object.keys(a);
  const keysB = Object.keys(b);
  if (keysA.length !== keysB.length) return false;
  // Each top-level key === in both?
  return keysA.every(k => Object.is(a[k], b[k]));
}

**Key insight:**
Yeh sirf "top level" check karta hai. Agar nested object hai, uske internal values dekhe BINA uske reference ko === se compare karta hai.

const a = { name: 'A', meta: { x: 1 } };
const b = { name: 'A', meta: a.meta }; // same inner reference
shallowEqual(a, b); // true — meta ke references === hain

const c = { name: 'A', meta: { x: 1 } }; // new inner object, same data
shallowEqual(a, c); // false — meta references different hain

**React me kahan use hota hai:**

1. **React.memo:**
Component wrap karo, props shallow equal hain to re-render skip.
const MemoProfile = React.memo(Profile);
// Agar props ka shallow comparison equal, React re-render skip karega.

2. **PureComponent (class-based, purana):**
class extends React.PureComponent me shouldComponentUpdate internally shallow compare karta hai.

3. **useMemo / useCallback dependencies:**
Dependency array me value change detect karne ke liye bhi shallow comparison (Object.is).
useEffect(() => {...}, [user, settings]); // user, settings ka === check.

4. **Redux (useSelector):**
useSelector shallow compare karta hai by default (same reference return kiya to skip).
Deep comparison chahiye to shallowEqual function provide karo ya reselect use karo.

**Common gotcha — mutation break karta hai:**
Yeh code buggy hai:
const [user, setUser] = useState({ name: 'A', age: 25 });
const handleBirthday = () => {
  user.age++;         // mutation! same reference
  setUser(user);      // React dekhega: same ref, "no change", skip re-render
};

Fix:
const handleBirthday = () => {
  setUser({ ...user, age: user.age + 1 }); // new reference, re-render
};

**Nested state ka trap:**
const [state, setState] = useState({ user: { address: { city: 'Delhi' } } });

Yeh wrong:
state.user.address.city = 'Mumbai';
setState(state); // same top ref — no re-render

Yeh sahi (new refs at every level):
setState({
  ...state,
  user: {
    ...state.user,
    address: { ...state.user.address, city: 'Mumbai' }
  }
});

Immer isi dard ke liye hai — mutation-style code, immutable result.

**Why not deep comparison?**
Deep compare correct hai but slow — O(n) at best, exponential at worst with cycles. React render pipeline me millions of times chalega — slow ho jaayega app. Shallow is a performance compromise.

**Interview answer:**
"Shallow comparison sirf top-level properties ko === se check karta hai, nested andar nahi dekha jata. React.memo, PureComponent, aur useSelector sab yahi mechanism use karte hain. Isiliye immutable updates critical hain — agar aapne andar ki property mutate ki aur outer reference same rakha, shallow compare 'no change' samjhega aur re-render skip ho jaayega — silent bug. Deep compare correct hoga but slow, so React performance ke liye shallow prefer karti hai."`,
    example: `function shallowEqual(a, b) {
  if (Object.is(a, b)) return true;
  if (!a || !b) return false;
  const ka = Object.keys(a), kb = Object.keys(b);
  if (ka.length !== kb.length) return false;
  return ka.every(k => Object.is(a[k], b[k]));
}

const a = { n: 1, inner: { x: 1 } };
const b = { n: 1, inner: a.inner };
shallowEqual(a, b);   // true (same inner ref, not deep compared)`,
  },

  {
    question: "setTimeout(0) vs queueMicrotask",
    answer: `setTimeout(fn, 0) does not run immediately — it schedules fn as a macrotask. It will only run after the current synchronous code and all pending microtasks are done, and generally after at least a minimum delay (often ~4 ms clamped).

queueMicrotask(fn) schedules fn as a microtask, so it runs as soon as the current synchronous code finishes, before any macrotask like setTimeout — same queue Promise .then callbacks use.

Use queueMicrotask (or Promise.resolve().then) when you want to defer work to "right after the current stack" without yielding to timers or UI. Use setTimeout(0) when you want to yield back to the browser so it can paint or process input first.`,
    hinglish: `Yeh advanced JavaScript async topic hai — event loop ki understanding test karta hai. Usually senior roles me pucha jata hai.

**Pehle context set karte hain:**
Event loop ko yaad karo — call stack khaali hone par engine queues check karta hai:
1. Microtask queue (high priority) — sab complete.
2. Phir ek macrotask queue me se le.
3. Phir render (agar needed).
4. Phir repeat.

Microtasks aur macrotasks alag queue hain. setTimeout macrotask queue me jaata hai, Promise.then microtask queue me.

**setTimeout(fn, 0):**
Dikhne me "turant chalao" lagta hai, actually "macrotask queue me daal do" karta hai.

Flow:
1. setTimeout(fn, 0) → fn ko timer API ko bhejo.
2. Timer 0ms wait (actually ~4ms minimum clamp browsers me).
3. Callback macrotask queue me enqueue.
4. Event loop microtasks + synchronous code khatam hone ka wait.
5. Phir macrotask queue se fn pick karke run.

Matlab delay 0 nahi hoti — "jab tak abhi ki sync code, pending microtasks, aur browser work khatam na ho".

**queueMicrotask(fn):**
Yeh fn ko microtask queue me daal deti hai. Promise.resolve().then(fn) ka alternative hai, bina Promise object banaye.

Flow:
1. queueMicrotask(fn) → fn microtask queue me add.
2. Current sync code khatam hoti hai.
3. Event loop microtask queue drain karta hai — fn chalati hai.
4. Phir render ya macrotask.

Bahut jaldi chalegi — same tick ke andar, before browser paint.

**Difference example:**
console.log('A');
setTimeout(() => console.log('timeout'), 0);
queueMicrotask(() => console.log('microtask'));
Promise.resolve().then(() => console.log('promise'));
console.log('B');

Output:
A
B
microtask
promise
timeout

Explanation:
- A, B sync first.
- Microtask queue drain: microtask, promise (order of enqueue).
- Then macrotask: timeout.

**Kab kya use karo:**

**setTimeout(fn, 0) — "browser ko moka do":**
Jab aapko browser ko paint karne ya user input process karne ka chance dena ho. Heavy compute split karne me useful.
Example:
function longTask() {
  for (let i = 0; i < 1000000; i++) heavyWork(i);
  setTimeout(() => showResult(), 0); // yield to paint
}
Browser bech me render + input handle kar lega.

**queueMicrotask(fn) — "sync ke turant baad":**
Jab aapko synchronous code ke baad turant chalana ho, bina browser yield kiye. API consistency ke liye useful.
Example:
function notifyAll(subscribers) {
  // Run notifications after current stack but before browser can react
  subscribers.forEach(sub =>
    queueMicrotask(() => sub.notify())
  );
}

**Why Promise.resolve().then() works same:**
.then callback microtask queue me jaata hai. queueMicrotask basically yahi hai, par Promise bana ne ka overhead nahi.

**Danger — microtask starvation:**
Agar aap microtask me aur microtasks schedule karte raho, event loop kabhi macrotask ya render tak nahi pahunchega. UI freeze ho sakti hai.

function recurse() {
  queueMicrotask(recurse); // infinite microtask chain!
}
recurse(); // browser freezes

setTimeout is "friendly" is sense me — har tick me yield karta hai.

**React internal:**
React scheduler intelligent choices karta hai macrotasks aur microtasks ke beech me. React 18 me useTransition low-priority updates ko macrotask me dalta hai so urgent input events pehle process ho sakte hain.

**Interview answer:**
"setTimeout(fn, 0) macrotask queue me schedule karta hai — current sync, pending microtasks, aur minimum timer delay (~4ms) ke baad chalta hai. queueMicrotask(fn) microtask queue me daalti hai — same ya next tick me, synchronous code ke turant baad, before macrotasks aur before browser paint. setTimeout(0) tab use karo jab browser ko yield karna ho (rendering, user input). queueMicrotask tab jab 'ab se next tick tak' me kuch karna ho bina UI yield kiye. Overuse microtasks kar sakta hai starvation — careful."`,
    example: `console.log('A');
setTimeout(() => console.log('timeout'), 0);
queueMicrotask(() => console.log('micro'));
console.log('B');
// A, B, micro, timeout`,
  },

  {
    question: "Modules: CommonJS vs ES Modules",
    answer: `CommonJS (CJS) is the older Node.js module system. You import with require and export with module.exports. Modules are loaded synchronously at runtime, and the module values are evaluated when require runs.

ES Modules (ESM) is the standard for both modern browsers and modern Node.js. You use import and export. Modules are statically analysed — imports are resolved before the module body runs — which enables features like tree-shaking in bundlers so unused exports can be dropped.

In modern projects I default to ESM; CJS mainly comes up when working with older Node code or certain libraries. Node now supports both, but you generally pick one style per package via "type": "module" in package.json.`,
    hinglish: `Module systems JavaScript history me evolve hue hain. Aaj 2 main hain — CommonJS (purana Node style) aur ES Modules (modern standard). Interview me difference pucha jata hai.

**History samjho:**
JavaScript shuru me browser ke liye tha, wahan modules the hi nahi. Script tags se code load hota tha.
Node.js aaya 2009 me, usne CommonJS adopt kiya — server-side modules ki zarurat thi.
Phir browsers me bhi modules chahiye the — ES6 (2015) me official ES Modules standard aaya.
Ab Node me bhi dono support hain, par ESM default standard hai.

**CommonJS (CJS):**
Node ka traditional module system. Syntax:

Exporting (math.js):
function add(a, b) { return a + b; }
module.exports = { add };
// ya
exports.add = add;

Importing (app.js):
const { add } = require('./math');
const math = require('./math'); // whole object
console.log(add(2, 3));

**CJS characteristics:**
1. **Synchronous load:** require() file ko sync me load karta hai. Blocking — file read hone tak execution ruk jati hai.
2. **Runtime resolution:** Imports runtime me resolve hote hain. Conditional require possible:
   if (condition) { const x = require('./maybe'); }
3. **Dynamic:** require() ka string compute kar sakte ho.
4. **No tree-shaking:** Dynamic nature ki wajah se bundlers unused exports detect nahi kar sakte easily.
5. **Default behavior in older Node (without "type": "module").**

**ES Modules (ESM):**
Modern standard, browsers + Node dono me. Syntax:

Exporting (math.js):
export function add(a, b) { return a + b; }
export const PI = 3.14;
export default function multiply(a, b) { return a * b; } // default export

Importing (app.js):
import multiply, { add, PI } from './math.js';
import * as math from './math.js';
console.log(add(2, 3));

**ESM characteristics:**
1. **Asynchronous load:** import statements statically resolve hote hain. Browsers me async load, non-blocking.
2. **Static analysis:** Compiler imports/exports ko compile time pe determine kar leta hai. Tree-shaking possible — unused exports bundler remove kar deta hai.
3. **Hoisted imports:** import statements top pe hoist hoti hain, file me kahin bhi likho.
4. **Strict mode by default.**
5. **Top-level await support** (modern Node, modern browsers).

**Dono me differences table:**

| Feature | CommonJS | ES Modules |
|---------|----------|-----------|
| Syntax  | require / module.exports | import / export |
| Loading | Synchronous | Async / static |
| Resolution | Runtime | Compile-time |
| Tree-shaking | Nahi | Haan |
| Dynamic imports | require() me direct | import() function |
| this | module.exports | undefined |
| Browser | Nahi (bundler se) | Native support |

**Node me enable kaise karein:**
package.json me:
{
  "type": "module"   // ESM default
}
ya
{
  "type": "commonjs" // CJS default
}

File extension se bhi: .mjs = ESM, .cjs = CommonJS.

**Interop — CJS aur ESM mix karna:**
Allowed but tricky.
- ESM can import CJS: import pkg from 'cjs-module'; (default import)
- CJS cannot directly require ESM — use dynamic import: const esm = await import('./esm-module.js');

Yeh tricky area hai aur migration ka pain ho sakta hai.

**Dynamic import (modern):**
Dono me aa gaya hai — ESM me import(), CJS me require (already dynamic).
const module = await import('./module.js');
Yeh code splitting (webpack lazy load) ke liye useful hai.

**Interview answer:**
"CommonJS Node ka purana module system hai — require/module.exports, synchronous runtime load. Dynamic conditional imports kar sakte ho but tree-shaking nahi. ES Modules modern standard hai — import/export, static analysis, async load, browsers aur modern Node dono me native support. Static nature ki wajah se bundlers dead code eliminate kar sakte hain. Modern projects me ESM default — package.json me 'type: module' ya .mjs extension. CJS mostly legacy code me milta hai. Interop possible hai but tricky, especially CJS se ESM import karte waqt dynamic import() use karna padta hai."`,
    example: `// CommonJS
const fs = require('fs');
module.exports = { readFile: fs.readFile };

// ES Modules
import fs from 'fs';
export function readFile(p) { return fs.promises.readFile(p); }`,
  },

  {
    question: "Error handling: try/catch, finally, throw",
    answer: `try/catch lets you handle synchronous errors and errors in awaited Promises. The finally block runs regardless of success or error — perfect for cleanup like closing connections or hiding a loader.

Throwing a value turns it into an exception that unwinds the stack until some try/catch catches it or it becomes an unhandled error. It is best practice to throw Error instances (or custom Error subclasses) so you get a stack trace and a clear name.

For async code, wrap awaits in try/catch, and always handle Promise rejections — unhandled rejections can crash a Node process or leak errors in the browser.

In production I combine try/catch with central error reporting (Sentry) and user-facing error boundaries in React.`,
    hinglish: `Error handling production code ka critical part hai. Interview me puchte hain ki aap exceptions kaise handle karte ho aur crash kaise prevent karte ho.

**Basic structure — try/catch/finally:**
try {
  // Risky code — jo error throw kar sakta hai
  const result = riskyOperation();
} catch (err) {
  // Error pakdo
  console.error('Failed:', err.message);
} finally {
  // Hamesha chalega — success ya fail
  cleanup();
}

**try block:**
Jaha aapko lage error aa sakti hai, usse try me wrap karo. Agar error throw hui, execution turant catch me jump kar jati hai.

**catch (err) block:**
Error object me 3 cheezein milti hain usually:
- err.name — error type (TypeError, ReferenceError, custom).
- err.message — description.
- err.stack — stack trace, debugging ke liye.

Modern JS (ES2019) me aap parameter bhi skip kar sakte ho:
try { ... } catch { ... } // ignore error details

**finally block:**
Execution kaise bhi end ho (success, throw, return), finally hamesha chalega. Cleanup ke liye perfect:
- Loader hide karna.
- File/connection close karna.
- Locks release karna.
- Logging.

**throw statement:**
Manual error raise karne ke liye:
if (age < 0) throw new Error('Age cannot be negative');
Best practice: Error object throw karo (ya Error subclass), not strings ya plain objects. Stack trace milta hai.

**Custom Error classes:**
Production me specific error types banana useful hai:

class ValidationError extends Error {
  constructor(message, field) {
    super(message);
    this.name = 'ValidationError';
    this.field = field;
  }
}

class ApiError extends Error {
  constructor(message, status) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

// Usage:
try {
  const r = await fetch('/api');
  if (!r.ok) throw new ApiError('Failed', r.status);
} catch (err) {
  if (err instanceof ApiError && err.status === 401) {
    redirectToLogin();
  } else if (err instanceof ValidationError) {
    showFieldError(err.field, err.message);
  } else {
    logToSentry(err);
  }
}

**Async code me error handling:**
try/catch async/await ke saath natural lagti hai:

async function loadData() {
  try {
    const data = await fetch('/api');
    return await data.json();
  } catch (err) {
    console.error('Load failed:', err);
    throw err; // re-throw to let caller decide
  }
}

**Promise chain me:**
fetch('/api')
  .then(r => r.json())
  .then(data => process(data))
  .catch(err => console.error(err)); // handles any .then error

**Unhandled rejections — danger:**
Agar aapne Promise reject kiya aur kahin .catch nahi lagaya:
- Node me unhandled rejection process crash kar sakti hai (default behavior).
- Browser console me warning.
- Window event listener se catch kar sakte ho:

window.addEventListener('unhandledrejection', (e) => {
  logToSentry(e.reason);
  e.preventDefault();
});

process.on('unhandledRejection', (reason) => {
  logger.error(reason);
  process.exit(1);
});

**Best practices:**

1. **Specific errors throw karo:**
Generic Error ke bajay custom classes. Better handling + reporting.

2. **Error boundaries use karo React me:**
class ErrorBoundary extends React.Component {
  componentDidCatch(error, info) {
    logToSentry(error, info);
  }
  render() {
    return this.state.hasError ? <Fallback /> : this.props.children;
  }
}

3. **Don't swallow errors:**
try { ... } catch { /* ignore */ } — bad. Kam se kam log karo.

4. **Re-throw ya transform:**
Low-level error high-level error me wrap karo:
try {
  await db.query(sql);
} catch (dbErr) {
  throw new ApplicationError('Failed to load user', { cause: dbErr });
}

5. **Centralized logging (Sentry etc.):**
Production me errors ka visibility critical hai. Sentry/Bugsnag automatic capture karte hain.

6. **User-friendly messages:**
User ko "TypeError: cannot read property 'x' of undefined" mat dikhao. Friendly messages dikhao, details logs me jaye.

**Interview answer:**
"try/catch synchronous aur awaited Promise errors handle karta hai. finally cleanup ke liye (loader hide, connection close) — success/fail dono me chalta hai. throw ke time hamesha Error instance (ya subclass) throw karo — stack trace milta hai. Async code me try/catch await ke saath use karta hu, aur unhandled Promise rejections prevent karne ke liye global listeners bhi lagata hu (process.on 'unhandledRejection' Node me, window.onunhandledrejection browser me). Production me Sentry se central logging aur React me Error Boundaries se graceful UI fallback karta hu."`,
    example: `class ApiError extends Error {
  constructor(message, status) { super(message); this.status = status; }
}

async function getUser() {
  try {
    const r = await fetch('/api/user');
    if (!r.ok) throw new ApiError('Fetch failed', r.status);
    return await r.json();
  } catch (e) {
    console.error(e);
    throw e;        // re-throw to let caller handle
  } finally {
    hideLoader();
  }
}`,
  },

  {
    question: "Local storage vs session storage vs cookies",
    answer: `All three store small amounts of data on the client, but with different lifespans, scopes and send-to-server behaviour.

localStorage keeps data per origin with no expiry — it survives page reloads and browser restarts. ~5-10 MB. Not sent to the server automatically. Good for UI preferences, caches, non-sensitive user data.

sessionStorage is like localStorage but scoped to the tab — data clears when the tab closes. Good for short-lived state (a form draft within one session).

Cookies are small (~4 KB), sent with every HTTP request to the matching origin (hence used for auth), and support expiry, HttpOnly, Secure and SameSite flags. Modern web auth typically uses HttpOnly Secure cookies for JWTs so JS cannot read them, mitigating XSS token theft.

None of these are secure against the user — for sensitive data, encrypt and store server-side.`,
    hinglish: `Browser me data store karne ke 3 main options hain. Interview me specifically yeh pucha jata hai — aur security context me bhi.

**Comparison at a glance:**

| Feature | localStorage | sessionStorage | Cookies |
|---------|-------------|---------------|---------|
| Capacity | ~5-10 MB | ~5-10 MB | ~4 KB |
| Expiry | Never (manual clear) | Tab close pe gone | Configurable |
| Server access | No | No | Yes (automatic) |
| Scope | Per origin | Per tab | Per origin + path |
| API | Sync | Sync | Document.cookie / set-cookie header |

**1. localStorage — "permanent" local store:**
Data browser me per-origin store hota hai aur manual clear karne tak persist rehta hai. Browser restart ke baad bhi survive karta hai.

Capacity: ~5-10MB (browser depends).
API:
localStorage.setItem('theme', 'dark');
const theme = localStorage.getItem('theme');
localStorage.removeItem('theme');
localStorage.clear(); // sab delete

Values hamesha strings — objects ke liye JSON.stringify/parse:
localStorage.setItem('user', JSON.stringify(user));
const user = JSON.parse(localStorage.getItem('user') || 'null');

**Use cases:**
- UI preferences (theme, language).
- Non-sensitive user data cache.
- Draft forms.
- Feature flags (local overrides).

**Don't store:**
- Passwords, tokens (XSS vulnerable — koi bhi JS read kar sakta hai).
- Personal sensitive data (PII).

**2. sessionStorage — tab tak hi:**
localStorage jaisa hi API, but data sirf tab tak live hai. Tab close = data gone.
Important: naya tab khola to naya separate sessionStorage milega, same URL ho tab bhi.

**Use cases:**
- Multi-step forms ka draft (user tab band karega to fresh).
- Temporary session state.
- One-time banner dismissals.

**3. Cookies — server-side friendly:**
Oldest mechanism. Automatically har request ke saath server jaate hain (matching domain + path).

Set karne ke tareeke:
Client-side (JS):
document.cookie = 'theme=dark; path=/; max-age=86400';

Server-side (HTTP header):
Set-Cookie: session=abc123; HttpOnly; Secure; SameSite=Strict; Max-Age=3600

**Cookie attributes — security ka asli khel:**

- **HttpOnly:** JavaScript se access block. document.cookie me yeh cookies dikhti bhi nahi. XSS protection ke liye critical — token chura nahi sakte.
- **Secure:** Sirf HTTPS pe transmit. HTTP me send nahi hoti.
- **SameSite=Strict|Lax|None:** CSRF protection.
  - Strict: same-site requests pe hi send.
  - Lax: top-level navigation me cross-site allowed, baaki block.
  - None: cross-site allowed (Secure bhi mandatory).
- **Max-Age / Expires:** Expiry time.
- **Path / Domain:** Scope.

**Auth tokens kyun cookies me rakhte hain:**
- HttpOnly flag se JS se read nahi ho sakti → XSS se token chori impossible.
- Automatic server tak send hoti hai har request pe.
- Secure + SameSite flags se protection layers.
- CSRF protection ke liye SameSite ya CSRF tokens use kiye jaate hain.

Alternative: token localStorage me rakho + har request me manually attach karo (Authorization: Bearer <token>). Common hai but XSS vulnerable — koi malicious script localStorage read kar sakta hai.

**Browser storage me aur options:**
- **IndexedDB:** Large structured data (images, files, offline-first apps). Async API, 50MB+ space.
- **Cache API:** Service worker ke saath offline/PWA.
- **Cookies with SameSite=None; Secure:** Cross-site contexts.

**General security points:**
1. Kuch bhi "secure" nahi hai client pe — user ya malicious script sab read kar sakta hai (non-HttpOnly cookies, localStorage, sessionStorage sab).
2. Sensitive data server-side rakho. Client ko sirf encrypted tokens ya references.
3. XSS prevention critical hai — CSP headers, input sanitization.

**Interview answer:**
"Teenon browser me data store karne ke options hain but alag use cases. localStorage ~5-10MB, never expires, server tak nahi jaata, synchronous — UI prefs, non-sensitive cache ke liye. sessionStorage same API but tab tak hi. Cookies chhote (~4KB), har request pe server tak jaate hain automatically, aur HttpOnly, Secure, SameSite flags se auth tokens secure rakhe jaate hain. Modern production me JWT tokens HttpOnly Secure cookies me rakhte hain — XSS se token theft prevent karne ke liye. localStorage me sensitive data kabhi mat rakho — koi bhi injected script read kar sakta hai."`,
    example: `// Preferences in localStorage
localStorage.setItem('theme', 'dark');
const t = localStorage.getItem('theme');

// Draft in sessionStorage
sessionStorage.setItem('draft', JSON.stringify(form));

// Cookies (client-side readable; HttpOnly ones come from server)
document.cookie = 'lang=en; path=/; max-age=86400; SameSite=Lax; Secure';`,
  },

  {
    question: "Common interview tricky outputs",
    answer: `A few output-based questions come up often:

1) typeof null → 'object' (historical bug).
2) [] + [] → '' (both coerce to empty strings).
3) [] + {} → '[object Object]'.
4) 0.1 + 0.2 → 0.30000000000000004 (floating-point).
5) NaN === NaN → false; use Number.isNaN or Object.is.
6) 'b' + 'a' + +'a' + 'a' → 'baNaNa'.

These test your understanding of coercion, numbers, and equality more than real-world code quality. In interviews, explain the mechanism — type coercion, IEEE-754 floats, NaN semantics — not just the memorised answer.`,
    hinglish: `Yeh "trick questions" interview me regular aate hain. Interviewer check karta hai ki aapko JavaScript internals ka mental model clear hai ya sirf ratta maara hai. Isliye har question ka "kyun" explain karo.

**1. typeof null → 'object':**
Yeh JavaScript ki ek famous bug hai, original implementation se chali aayi. null ek primitive hai (object nahi), but typeof 'object' return karta hai.

Kyun hua: Early JS implementation me type-tagging system tha jahan objects ka tag 0 tha, aur null bhi 0 (null pointer). typeof check tag se hota tha, so null 'object' dikhta tha. Fix karne se backwards compatibility break hoti — isliye nahi ki.

Sahi check:
value === null  // explicit null check

**2. [] + [] → '':**
Addition operator (+ ) numbers aur strings dono ke liye hai. Jab arrays ke saath use karo:
1. Arrays ko primitive me convert — toString() called.
2. [].toString() = '' (empty string).
3. '' + '' = ''.

So output empty string.

**3. [] + {} → '[object Object]':**
1. [] → ''.
2. {} → '[object Object]' (default object toString).
3. '' + '[object Object]' = '[object Object]'.

Tricky part: {} + [] can give 0 in some REPLs — kyunki {} ko empty block samjha jata hai start of statement me, aur +[] → 0.

**4. 0.1 + 0.2 → 0.30000000000000004:**
JavaScript (aur almost sab languages) IEEE 754 double-precision floating-point use karti hain. 0.1 aur 0.2 binary me exactly represent nahi ho sakte — infinite repeating. Addition me chhoti si error aa jati hai.

Fix:
Math.abs(0.1 + 0.2 - 0.3) < Number.EPSILON // true
// ya
(0.1 + 0.2).toFixed(2) // "0.30"
// ya
Math.round((0.1 + 0.2) * 100) / 100 // 0.3

**5. NaN === NaN → false:**
NaN ("Not a Number") IEEE 754 ka special value hai. Spec kehta hai NaN kabhi kisi se equal nahi, apne aap se bhi nahi.

Check NaN properly:
Number.isNaN(NaN)     // true (modern, strict)
isNaN('abc')          // true but LOOSE (type coerces first)
Object.is(NaN, NaN)   // true

Rule: Number.isNaN prefer karo — strict check without coercion.

**6. 'b' + 'a' + +'a' + 'a' → 'baNaNa':**
Breakdown:
- 'b' + 'a' = 'ba' (string concat).
- +'a' → unary plus 'a' ko number me badalne ki koshish → NaN.
- 'ba' + NaN = 'baNaN' (string concat, NaN becomes 'NaN').
- 'baNaN' + 'a' = 'baNaNa'.

Result: 'baNaNa'. Literal banana spelled!

Yeh unary + aur string concat ka classic combo trick.

**7. Aur common tricky outputs:**

**a) 1 + '1' → '11':**
Number + string = string concat. Order matter karta hai — '1' + 1 = '11' bhi.

**b) 1 - '1' → 0:**
Minus operator numeric-only — string ko number me coerce.

**c) [] == ![] → true:**
- ![] → false (truthy ka opposite).
- [] == false → [] coerce to '' → '' == false → '' coerce to 0 → 0 == false → 0 == 0 → true.

**d) null == undefined → true, null === undefined → false:**
Loose equality me special rule.

**e) '5' - 3 vs '5' + 3:**
'5' - 3 = 2 (number).
'5' + 3 = '53' (string).

**f) typeof NaN → 'number':**
NaN still "number" hai type-wise. "Not a Number" literally mislabel hai.

**g) [1, 2, 3].sort() → [1, 2, 3], but [10, 1, 2].sort() → [1, 10, 2]:**
sort() default string-based hoti hai! Numeric sort ke liye:
arr.sort((a, b) => a - b);

**h) {} + [] in REPL → 0:**
Browser console me {} start of statement → empty block. +[] → +'' → 0. Isliye 0.

Chrome DevTools me parens laga ke test karo:
({} + []) → '[object Object]'

**Interview strategy:**
Agar aisa question aaye, jaldi answer dekho mat bolna. Reasoning bolo:
1. Pehle breakdown: "A plus B".
2. Coercion rules bataao: "Arrays toString karte hain, strings concat karti hain."
3. Final answer.

Rote answer aapko memorizer dikhayega. Reasoning aapko thinker dikhayega.

**Interview answer:**
"Yeh questions JavaScript ke type coercion, IEEE-754 floats, aur NaN semantics ka test karte hain. Jaise typeof null 'object' aata hai — JavaScript ki original implementation ki bug, backwards compat ki wajah se fix nahi hui. 0.1 + 0.2 exact 0.3 nahi aata kyunki binary floating-point representation me approximation hoti hai — Number.EPSILON se check karna sahi tareeka hai. NaN kisi ke bhi equal nahi, apne aap se bhi — Number.isNaN ya Object.is use karo. Main rote answer nahi deta, mechanism explain karta hu — coercion, hoisting, event loop — kyunki wahi real understanding dikhata hai."`,
    example: `typeof null;                         // 'object'
[] + [];                             // ''
[] + {};                             // '[object Object]'
0.1 + 0.2;                           // 0.30000000000000004
NaN === NaN;                         // false
Number.isNaN(NaN);                   // true
Object.is(NaN, NaN);                 // true`,
  },
];
