export const javascript = [
  {
    question: "var vs let vs const",
    difficulty: 'Easy',
    answer: `var, let and const are the three ways to declare variables in JavaScript, and they differ in scope, hoisting and mutability.

var is function-scoped. It is hoisted and initialized as undefined, so you can access it before declaration without an error. It can be re-declared and re-assigned, which often leads to bugs.

let is block-scoped â€” meaning it lives only inside the nearest curly-braces block. It is also hoisted but kept in the Temporal Dead Zone until the line of declaration, so accessing it earlier throws a ReferenceError. It can be re-assigned but not re-declared in the same scope.

const is also block-scoped and behaves like let for scoping, but it cannot be re-assigned. Important: const does not mean the value is deeply immutable â€” if it holds an object or array, the inner contents can still be changed; only the binding is fixed.

In modern code I prefer const by default, and use let only when I genuinely need to re-assign. var is avoided except for very old codebases.`,
    hinglish: `Chalo bilkul basics se shuru karte hain. JavaScript me jab bhi aap koi value store karte ho (jaise naam, age, list), to aap ek "variable" banate ho. Variable banane ke 3 tareeke hain: var, let, aur const. Teenon kaam almost same lagta hai, lekin andar se bahut different hain. Interview me yahi test hota hai.

**var (purana tareeka):**
Yeh JavaScript ka sabse purana style hai. var ki 2 badi problem hain:
1. Iska scope "function" tak hota hai, matlab agar aap kisi if ya for loop ke andar var declare karo, to woh pure function me accessible ho jata hai â€” chahe loop se bahar ho. Yeh "leak" problem deta hai.
2. var "hoisted" hota hai â€” JavaScript code chalne se pehle sari var declarations ko top pe utha deta hai aur unhe undefined de deta hai. Isliye aap variable ko declare karne se pehle bhi use kar sakte ho, par value undefined milegi. Yeh confusing bugs ka reason banta hai.
Modern code me var use nahi karte, sirf purane codebases me dikhega.

**let (block scope wala):**
let ES6 me aaya tha (2015 me). Yeh "block scope" follow karta hai â€” matlab jin curly braces { } ke andar declare kiya, bas wahi tak accessible. if, for, while â€” har block ka apna scope.
let bhi hoisted hota hai par "Temporal Dead Zone" (TDZ) me rahta hai â€” matlab declare karne se pehle access karoge to ReferenceError aayega. Yeh achha hai kyunki galat use catch ho jata hai.
Aap let ki value baad me change kar sakte ho (re-assign), par same scope me do baar declare nahi kar sakte.

**const (constant):**
const bhi block scope hai, aur hoisting + TDZ let jaisa hi. Difference ek hi hai â€” const ko sirf ek baar assign kar sakte ho. Baad me change nahi.
BIG CATCH: const matlab "binding fixed hai", not "value fully immutable". Agar aapne const me object ya array rakha hai, to uske andar ki properties/items aap change kar sakte ho â€” bas naya object assign nahi kar sakte.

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
user.name = 'Singh';  // allowed â€” object mutated
// user = {};         // TypeError â€” binding reassigned`,
  },

  {
    question: "== vs ===",
    difficulty: 'Medium',
    answer: `== is loose equality â€” it converts both operands to the same type before comparing, so 2 == '2' is true. This type coercion has surprising rules, so it is a common source of bugs.

=== is strict equality â€” it checks both the value and the type. 2 === '2' is false because one is a number and the other is a string.

In production code I always use === (and !==) unless I explicitly need type coercion. Linters like ESLint typically enforce this rule.`,
    hinglish: `JavaScript me do values ko compare karne ke 2 operators hain: == aur ===. Dikhne me sirf ek "=" ka difference hai, lekin behavior me zameen-aasman ka fark hai.

**== (loose equality / double equals):**
Yeh pehle dono sides ki types ko same banata hai (coerce karta hai), phir compare karta hai. Matlab agar aap number 2 ko string '2' se compare karoge, to JavaScript string ko number me badal dega aur phir check karega. Result: true.
Problem yeh hai ki coercion rules kaafi weird hain. Jaise:
- 0 == '' â†’ true (dono 0 me convert ho jate hain)
- null == undefined â†’ true (special case)
- false == 0 â†’ true
- [] == false â†’ true (array empty string ban jata hai, phir 0)

Yeh "hidden conversions" aapke code me mystery bugs leke aati hain. Debugging me ghanto lag sakte hain.

**=== (strict equality / triple equals):**
Yeh value AUR type dono check karta hai. Agar types different hain, false â€” bas khatam. No conversion.
- 2 === '2' â†’ false (number vs string)
- 0 === '' â†’ false
- null === undefined â†’ false

**Interview answer kaise bolna hai:**
"Main hamesha === use karta hu. Reason simple hai â€” predictable behavior, no hidden type coercion, and it is enforced by most linters like ESLint. == use karna tabhi theek hai jab aap explicitly type coercion chahte ho, par usse behtar hai pehle hi convert kar lo aur phir === se compare karo. Jaise Number(str) === num."

**Exception jab == theek hai:**
Sirf ek common case â€” jab aapko null aur undefined dono ek saath check karne hain:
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
    difficulty: 'Medium',
    answer: `Hoisting is JavaScript's behaviour of moving declarations to the top of their scope during the compile phase, before the code actually runs.

Function declarations are hoisted completely â€” you can call a function before it appears in the code.

var declarations are hoisted and initialized as undefined, so accessing them before the line returns undefined, not an error.

let and const are also hoisted, but not initialized. They sit in the Temporal Dead Zone from the start of the block until their declaration line. Accessing them in that window throws a ReferenceError.

Hoisting is why "code just works" in some cases and fails cryptically in others. Using let and const consistently avoids most hoisting pitfalls.`,
    hinglish: `Hoisting JavaScript ka ek weird but important behavior hai. Interview me almost guaranteed question hai.

**Simple picture:**
JavaScript aapka code line by line nahi chalata directly. Pehle woh pura code scan karta hai (compile phase) aur "declarations" (jaise var x, function f, let y) ko mentally scope ke top pe utha leta hai. Phir actual execution shuru karta hai. Isi uthane ke process ko "hoisting" kehte hain.

**Alag alag types ka hoisting alag hota hai:**

1. **Function declaration (function foo() {}):**
Yeh fully hoisted hota hai â€” naam aur poori body dono top pe pahunch jaati hai. Isliye aap function ko pehle call kar sakte ho aur baad me declare bhi kar sakte ho â€” kaam karega.

2. **var x = 10:**
Sirf declaration hoist hota hai, assignment (= 10) wahin reh jata hai. JavaScript internally var x ko undefined assign kar deta hai top pe. Isliye declare se pehle access karoge to undefined milega, error nahi.

3. **let y = 10 / const z = 10:**
Yeh bhi hoist hote hain par unhe koi default value nahi milti. Yeh "Temporal Dead Zone" (TDZ) me rehte hain â€” scope ke start se declaration line tak. Is window me access karoge to ReferenceError aayega.
TDZ ka naam itna fancy hai lekin matlab simple hai: "variable exist karta hai lekin abhi istemaal nahi kar sakte."

4. **Function expression (const foo = function() {}):**
Yeh variable rule follow karta hai, function rule nahi. Matlab binding hoist hogi (let/const/var ke according), par value available nahi hogi. Pehle call = error.

**Interview tip:**
Agar koi pooche "hoisting kya hai?", to bolo: "JavaScript declarations ko compile phase me scope ke top pe uthata hai. Function declarations fully hoisted hoti hain, var hoist hoti hai lekin undefined ke saath, aur let/const hoist hoti hain lekin Temporal Dead Zone me rehti hain. Isiliye modern code me let/const prefer karta hu â€” TDZ catches silly mistakes early."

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
    difficulty: 'Medium',
    answer: `A closure is created when an inner function remembers and can access variables from its outer function's scope, even after the outer function has finished executing.

In other words, every function in JavaScript carries a backpack of the variables from the place where it was defined, not where it is called.

Closures are used everywhere in real code â€” data privacy, currying, memoization, event handlers, React hooks like useState and useEffect rely on closures internally.

The one thing to watch out for is stale closures â€” a function captures variables at definition time, so if those variables change later, the function may still see old values. This is a common gotcha in React useEffect.`,
    hinglish: `Closure JavaScript ka sabse important aur sabse poocha jane wala concept hai. Interview me almost har jagah aayega â€” React hooks bhi internally closures pe based hain.

**Sabse simple definition:**
Closure matlab â€” ek inner function jo apni outer function ki variables ko yaad rakhti hai, chahe outer function khatam ho chuki ho.

**Analogy samjho:**
Socho aap ek factory me kaam karte ho. Factory wale aapko ek briefcase dete hain jisme kuch tools hote hain. Factory band bhi ho jaaye, to bhi aap us briefcase ko leke kaam kar sakte ho kyunki aapke paas tools hain.
JavaScript me yahi hota hai â€” har function apne definition ki jagah ki variables ka "briefcase" (scope) leke chalti hai. Jab tak woh function alive hai, yeh variables bhi alive hain â€” chahe jahan define kiya tha woh function khatam ho chuki ho.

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

**Common gotcha â€” "Stale Closure":**
Closure variables ki "snapshot" nahi, "live reference" rakhti hai â€” lekin agar aap useEffect me dependency array galat likhoge, ya purani closure ko reuse karoge, to aapko purani value milti rahegi.
Example: setInterval ke andar aapne state use ki lekin dependency me nahi dala â€” har tick me aapko purana state dikhega. Yeh React me sabse common bug hai.
Fix: useEffect dependency array sahi karo, ya useRef use karo latest value ke liye.

**Interview answer:**
"Closure ek function hai jo apne outer scope ki variables ko remember karti hai, even after that outer scope has finished executing. Isse data privacy, memoization, aur stateful functions bana sakte hain. React me useState aur useEffect dono internally closures pe based hain â€” isiliye dependency arrays itne important hote hain, warna stale closure bug aa jata hai."`,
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
// 'count' is not accessible from outside â€” true privacy via closure`,
  },

  {
    question: "this keyword",
    difficulty: 'Medium',
    answer: `In JavaScript, this refers to the execution context of a function call â€” what object is calling it.

The value of this changes depending on how the function is invoked:
- As a method on an object, this is the object itself.
- As a plain function call in non-strict mode, this is the global object (window); in strict mode or inside modules it is undefined.
- With new, this is the newly created object.
- With call, apply or bind, you can set this explicitly.
- Inside an arrow function, this is not its own â€” it is taken lexically from the surrounding scope, which is exactly why arrow functions are great for callbacks that should not re-bind this.`,
    hinglish: `this JavaScript ka sabse confusing concept hai. Reason simple â€” iski value fix nahi hai. Jis tarah function call karte ho, uske hisab se this ki value badal jaati hai.

**Core rule:**
this = "function call kaun kar raha hai" (receiver object).

**5 situations, 5 behavior:**

1. **Method call â€” obj.fn():**
this = obj (dot ke left wala). Yeh sabse natural case hai.
Example: user.greet() â€” this = user.

2. **Plain function call â€” fn():**
Non-strict mode me this = global object (browser me window). Strict mode ya ES modules me this = undefined.
Yeh buri jagah hai â€” isiliye modern code "use strict" hamesha use karta hai.

3. **Constructor call â€” new Fn():**
this = ek naya khali object. JavaScript naya object banata hai, this ko usse point karta hai, aapka function usme properties set karta hai.
Example: new User('A') â€” this = new object, uski properties set hoti hain.

4. **call/apply/bind:**
Aap manually this set kar sakte ho. fn.call(obj) â€” call ke time this = obj.
bind naya function banata hai jisme this permanently fix ho.

5. **Arrow function â€” () => { ... }:**
Arrow function ka apna this nahi hota. Yeh bahar ke scope se this inherit karti hai (lexical this). Yahi reason hai ki arrow functions React me callbacks me popular hain â€” this bind nahi karna padta.

**Classic trap:**
const obj = { name: 'A', greet() { return this.name; } };
const g = obj.greet;
g(); // undefined (ya window.name)

Yahan greet method ko standalone function ke taur pe call kar diya â€” this lost ho gaya. Fix: g = obj.greet.bind(obj).

**React me kya:**
Class components me "this bind karna" ek purana dard tha â€” isliye ya to constructor me bind karte the, ya class property syntax (arrow) use karte the. Functional components me yeh problem hi nahi hai â€” koi this nahi.

**Interview me kaise samjhao:**
"this JavaScript me 'execution context' ko refer karta hai â€” jaisi aap function call karte ho, uske hisab se iski value change hoti hai. Method call me this woh object hota hai jis pe call hui, standalone call me global/undefined, new ke saath new object, aur call/apply/bind se manually set. Arrow function ka apna this nahi hota â€” woh outer scope se lexically le leta hai, isiliye callbacks me preferred hai."`,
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
    difficulty: 'Medium',
    answer: `call, apply and bind are three ways to control the value of this inside a function.

call invokes the function immediately with a given this and arguments passed one by one.
apply does the same thing, but takes arguments as an array â€” handy when you already have an array to spread.
bind does not call the function immediately. It returns a new function with this (and optionally some arguments) permanently fixed. You can call that new function later.

In modern code with arrow functions, you need these less, but they still come up when you work with older code, borrow methods from built-in prototypes, or write polyfills.`,
    hinglish: `this ko control karne ke 3 built-in methods hain JavaScript me: call, apply, aur bind. Yeh teenon function prototype pe milte hain â€” matlab har function pe directly call kar sakte ho.

**Scene set karo:**
Socho aapke paas ek function hai jo this.name use karta hai, lekin aap chahte ho ki yeh function kisi aur object ka name use kare. Normally this fix nahi hoti, par in 3 methods se aap manually set kar sakte ho.

**1. call(thisArg, arg1, arg2, ...):**
Yeh function ko IMMEDIATELY chalata hai. Pehla argument this ki value, baaki arguments comma-separated.
Example:
function greet(city) { return this.name + ' from ' + city; }
greet.call({ name: 'A' }, 'Delhi');  // "A from Delhi"
Memory trick: "call â†’ Comma-separated arguments".

**2. apply(thisArg, [arg1, arg2, ...]):**
Same jaisa call, bas arguments ARRAY me pass karte hain.
greet.apply({ name: 'A' }, ['Delhi']);
Yeh useful tab hai jab aapke paas pehle se array hai aur usse spread karne ki zarurat nahi.
Memory trick: "apply â†’ Array".

**3. bind(thisArg, arg1, ...):**
Yeh function ko TURANT NAHI chalata. Isse aapko ek naya function milta hai jisme this permanently fixed hai. Baad me jab marzi call karo.
const boundGreet = greet.bind({ name: 'A' }, 'Delhi');
boundGreet(); // "A from Delhi"
Memory trick: "bind â†’ Baad me use karo".

**Partial application (bind ka cool use):**
bind me aap sirf this nahi, kuch arguments bhi pre-set kar sakte ho.
function multiply(a, b) { return a * b; }
const double = multiply.bind(null, 2);
double(5); // 10

**Modern code me kahan use?**
Arrow functions aa gaye, class fields aa gaye â€” isliye bind ka use kam ho gaya hai. Lekin fir bhi kahan dikhte hain:
- Event handlers me (purane React classes).
- Legacy code / jQuery.
- Borrowing methods: Array.prototype.slice.call(arguments) â€” arguments ko real array bananae ke liye.
- Polyfills likhte waqt.

**Interview ready one-liner:**
"call aur apply function ko immediately execute karte hain â€” difference bas argument style ka hai (comma vs array). bind ek naya function return karta hai jisme this aur optionally kuch arguments fix hote hain â€” baad me call kar sakte ho. Modern arrow functions ne inka use kam kar diya hai par legacy code me yeh abhi bhi important hain."`,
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
    difficulty: 'Medium',
    answer: `Scope decides where in your code a variable is accessible. JavaScript has three kinds: global scope, function scope and block scope (introduced with let and const).

Lexical scope means scope is determined by where the code is written, not where or how it is called. An inner function can read variables from the outer function in which it was defined, and this chain continues outward until the global scope.

Lexical scope is what makes closures possible â€” the function remembers its outer variables because that outer scope is lexically its parent.`,
    hinglish: `Scope ek simple sawal ka answer hai: "Yeh variable kahan kahan accessible hai?"

**Scope ke 3 types:**

1. **Global scope:**
Agar aapne variable kisi function ya block ke bahar declare kiya hai, to woh pure program me accessible hai. Yeh dangerous hai kyunki name clashes ho sakte hain. Isliye modern code me global pollution avoid karte hain.

2. **Function scope:**
Jo variable function ke andar declare hua, bas wahi function ke andar accessible. Bahar nahi.
var is tarah ka scope follow karta hai.

3. **Block scope:**
let aur const ne introduce kiya tha (ES6). Jahan bhi curly braces { } hain â€” if, for, while, ya bas standalone block â€” uske andar declare variable sirf us block me accessible.

**Lexical scope â€” asal concept:**
"Lexical" matlab â€” "jahan likha hai, wahi matter karta hai". JavaScript me scope aap code kahan likhte ho uspe depend karta hai, call kahan se karte ho uspe nahi.

**Example se samjho:**
function outer() {
  const x = 'outer';
  function inner() {
    console.log(x); // 'outer' â€” accessible because inner is defined inside outer
  }
  return inner;
}
const fn = outer();
fn(); // 'outer' â€” still accessible

Yahan inner function define outer ke andar hua hai â€” isliye uska scope outer ka scope include karta hai. Chahe inner ko kahin se bhi call karo, yeh scope same rahega.

**Scope chain:**
Jab aap kisi variable ko access karte ho, JavaScript pehle current scope me dhundhta hai. Nahi mila to parent me, nahi mila to uske parent me, until global ya ReferenceError.
Yeh chain upar ki taraf jaati hai â€” "scope chain".

**Dynamic scope vs Lexical scope:**
Kuch purani languages me "dynamic scope" tha â€” scope call site se decide hota tha. JavaScript yeh follow nahi karti. Isliye yahan "lexical" (code structure-based) scope hai.

**Closure se connection:**
Closure is possible kyunki lexical scope â€” inner function ko pata hai uska parent kaun hai (code structure se), aur jab tak yeh inner function alive hai, uska parent scope bhi alive rahega.

**Interview me kaise bolo:**
"Scope decides variable access. JavaScript me 3 types hain: global, function, aur block (let/const se). Lexical scope matlab scope code likhte waqt determine hota hai, call time pe nahi â€” nested functions apne parent ki variables access kar sakti hain. Yeh property closures ka foundation hai."`,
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
    difficulty: 'Hard',
    answer: `JavaScript is single-threaded â€” it has one call stack. The event loop is the mechanism that lets single-threaded JS handle async work without blocking.

The flow is: synchronous code runs first on the call stack. When the stack is empty, the event loop checks queues of pending callbacks. It processes all microtasks first, then one macrotask, then loops again.

Microtasks include Promise .then/.catch/.finally, queueMicrotask and MutationObserver. They are high priority and run before any UI paint.

Macrotasks include setTimeout, setInterval, I/O callbacks, and UI events.

Understanding this order helps explain why a Promise resolved in a setTimeout appears to run "before" another setTimeout that was scheduled earlier.`,
    hinglish: `Event loop JavaScript ke async behavior ka dil hai. Yeh samajhna thoda complex lagta hai but interview me poocha zaroor jata hai. Chalo step by step.

**Basic problem:**
JavaScript single-threaded hai â€” matlab ek time pe sirf ek cheez chal sakti hai. Agar aap ek network call karo aur usko wait karo, to pura browser freeze ho jaaye. Yeh accept nahi hai. Toh JavaScript ko async kaam karna hai bina block kiye.

**Solution: Event loop**
JavaScript runtime 4 main cheezein use karta hai:

1. **Call stack:** Jo code abhi chal raha hai uska stack. Function call â†’ push. Return â†’ pop.

2. **Web APIs (browser me) / libuv (Node me):**
Jab aap setTimeout, fetch, DOM events jaisi async cheezein call karte ho, yeh browser/Node ke APIs handle karte hain â€” JavaScript thread free rehti hai.

3. **Task queue (Macrotask queue):**
Jab async kaam complete ho (jaise setTimeout timer bajega), uska callback yahan aata hai. setTimeout, setInterval, I/O, UI events sab macrotask hain.

4. **Microtask queue:**
Higher priority queue. Promise .then/.catch/.finally, queueMicrotask, MutationObserver yahan jate hain.

**Event loop algorithm:**
1. Call stack khaali hai? Nahi? Chalne do.
2. Haan khaali? Microtask queue me koi task hai? Sab run karo (ek ek karke, sab khatam hone tak).
3. Microtasks khatam? Macrotask queue se ek (sirf ek!) task uthao aur chalao.
4. Phir repeat â€” microtasks pehle, phir ek macrotask.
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
- setTimeout(0) actually "turant" nahi â€” kam se kam microtasks ke baad.

**React me implication:**
State updates batch hoti hain. Ek handler me 3 setState call karo, actual render ek hi baar hota hai event loop ke natural flow ki wajah se. React 18 me yeh behavior async code me bhi fix ho gaya (automatic batching).

**Interview answer:**
"JavaScript single-threaded hai â€” ek call stack. Event loop stack empty hone par pehle microtasks (Promises, queueMicrotask) run karta hai, phir ek macrotask (setTimeout, I/O). Microtasks higher priority hain aur render se pehle chalti hain. Isiliye Promise setTimeout se pehle resolve hoti hai, chahe setTimeout pehle schedule kiya ho."`,
    example: `console.log('A');
setTimeout(() => console.log('macro'), 0);
Promise.resolve().then(() => console.log('micro'));
console.log('B');

// Output order: A, B, micro, macro`,
  },

  {
    question: "Promises and async/await",
    difficulty: 'Medium',
    answer: `A Promise is an object that represents the eventual completion or failure of an asynchronous operation. It has three states: pending, fulfilled or rejected. Once settled, it cannot change state again.

You consume a Promise with .then for success, .catch for failures and .finally for cleanup that must run regardless.

async/await is syntactic sugar over Promises. Marking a function async makes it always return a Promise. Inside, await pauses execution until the awaited Promise settles, letting you write async code that reads like sync code. Errors are handled with try/catch.

Under the hood, async/await still uses the microtask queue, so an await expression is not literally "blocking" â€” it just yields control until its Promise resolves.

For running multiple async operations, Promise.all runs them in parallel and waits for all; Promise.allSettled waits for all regardless of success; Promise.race gives you the first to settle.`,
    hinglish: `Promise aur async/await modern JavaScript ke async handling ka core hai. Interview me 90% chance aata hai.

**Promise kya hai (basic se):**
Promise matlab "future me milne wali value ka vaada". Jab aap koi async kaam shuru karte ho (API call, file read, timer), usse immediate result nahi milta â€” ek Promise milta hai jo kehta hai "mujhe answer baad me milega, main aapko bata dunga".

**3 states:**
1. **Pending:** abhi kaam chal raha hai, result nahi aaya.
2. **Fulfilled:** kaam successfully ho gaya, value mil gayi.
3. **Rejected:** kaam fail ho gaya, error hai.

Ek baar Promise settle (fulfilled ya rejected) ho gaya, uska state fix hai â€” change nahi hoga.

**Promise consume karne ke tareeke:**
.then(successHandler) â€” jab resolve hua.
.catch(errorHandler) â€” jab reject hua.
.finally(cleanup) â€” success ya fail, dono case me chalega.

fetch('/api/user')
  .then(res => res.json())
  .then(data => console.log(data))
  .catch(err => console.error(err))
  .finally(() => hideLoader());

**Chaining:**
.then har call ek nayi Promise return karta hai, isliye aap chain bana sakte ho. Agar beech me koi reject karta hai, pura chain skip ho jata hai aur .catch tak jata hai.

**async/await â€” Promise ka sugar:**
Jab Promise chains long ho jaati thi, code .then().then().then() ki serial pyramid banti thi. ES2017 me async/await aaya â€” same Promise, lekin aap sync-jaisa code likh sakte ho.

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
3. await ek Promise ka result nikaalta hai â€” behind the scenes yeh .then se hi bana hai.
4. Error handling try/catch se â€” regular sync code jaisa.

**Parallel vs Serial:**
Agar aapko multiple async ops chahiye jo ek dusre pe depend nahi karte, parallel karo:
// SERIAL (slow) â€” har baar wait
const a = await fetchA();
const b = await fetchB();

// PARALLEL (fast) â€” dono ek saath
const [a, b] = await Promise.all([fetchA(), fetchB()]);

**Promise.all vs allSettled vs race:**
- Promise.all â†’ sab resolve ho to array of results. Koi bhi reject = pura fail.
- Promise.allSettled â†’ sab wait, success+fail dono ke objects.
- Promise.race â†’ jo bhi pehle complete ho (resolve ya reject).

**Common bug â€” await inside loop:**
Agar aap for loop me await lagate ho, serial ho jata hai. Parallel chahiye to map + Promise.all karo.

**Interview answer:**
"Promise ek async operation ki eventual value ko represent karta hai â€” pending, fulfilled, ya rejected. async/await usska cleaner syntax hai â€” code sync-jaisa padha ja sakta hai lekin internally wahi Promise + microtask queue use hoti hai. Parallel operations ke liye Promise.all use karta hu, aur error handling try/catch + .catch dono se karta hu production me."`,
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
    difficulty: 'Medium',
    answer: `Both debounce and throttle control how often a function runs when called repeatedly.

Debounce delays execution until the caller stops firing events for a given interval. It is perfect for things like a search input â€” you only want to hit the API after the user has stopped typing for 300 ms.

Throttle guarantees the function runs at most once every N milliseconds, no matter how many times it is called in between. Great for scroll or resize handlers where you still want continuous updates but at a controlled rate.

In short: debounce waits for a pause, throttle enforces a cooldown.`,
    hinglish: `Yeh dono performance techniques hain â€” function ko kitni baar run hone dena hai, usse control karte hain. Interview + real-world me bahut useful.

**Problem context:**
Socho aapke paas search bar hai. User type karta hai "a", "ap", "app", "appl", "apple" â€” 5 keystrokes. Agar har keystroke pe API call karoge, server pe 5 unnecessary requests jaayengi. Bada waste hai.
Ya scroll event â€” second me 60+ times fire hota hai. Agar har scroll pe heavy work karoge, UI lag ho jaayega.

Yahan debounce aur throttle kaam aate hain.

**Debounce â€” "ruko jab tak chup na ho jaye":**
Debounce kehta hai "jab aap ruk jaoge, tabhi main chalaunga". Agar lagatar call aati rahi, timer reset ho jata hai.
Example â€” search input (300ms debounce):
- User "a" type karta hai â†’ timer start 300ms.
- 100ms baad "p" type kiya â†’ timer reset, phir 300ms.
- 200ms baad "p" type kiya â†’ phir reset.
- 400ms kuch nahi kiya â†’ ab API call ho gayi.

Use cases:
- Search autocomplete.
- Form validation (user ruke, phir check karo).
- Window resize ke baad layout recalc.

**Throttle â€” "fix rate pe chalao":**
Throttle kehta hai "chahe kitna call aaye, main sirf N milliseconds me ek baar chalaunga". Lagatar call pe bhi fixed rate maintain hoti hai.
Example â€” scroll handler (100ms throttle):
- User scroll karta hai â†’ function chala.
- Agle 100ms me jitne bhi events aaye â†’ ignore.
- 100ms baad pehla scroll event â†’ function chala.
- Phir 100ms lock.

Use cases:
- Scroll handlers (infinite scroll, parallax).
- Mouse move / drag.
- API rate limiting.
- Progressive updates jaise video player ki progress bar.

**Key difference ek line me:**
- Debounce: "silence ka wait" â€” jab tak user ruk nahi jata, kuch nahi.
- Throttle: "cooldown" â€” regular interval pe chalta rahega.

**Analogy:**
- Debounce â†’ lift. Jab tak koi button press karta rahega, lift wait karegi. Sab ruk jaayenge, tab chalegi.
- Throttle â†’ heartbeat. Chahe aap kuch bhi karo, dil fixed rate pe dhadakta hai.

**Implementation detail:**
Dono closures aur setTimeout/Date use karte hain. Code examples me dekh sakte ho.

**Interview answer:**
"Debounce function ko tab chalata hai jab caller N ms tak chup rahe â€” search input me perfect hai kyunki hum sirf final typing pe API hit karna chahte hain. Throttle guarantee karta hai function N ms me at most ek baar chalega â€” scroll, resize jaisi lagatar firing events me useful. Debounce 'silence wait' hai, throttle 'rate limit'."`,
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

// search input â†’ debounce
input.addEventListener('input', debounce((e) => fetch('/q?s=' + e.target.value), 300));
// scroll handler â†’ throttle
window.addEventListener('scroll', throttle(() => console.log(window.scrollY), 100));`,
  },

  {
    question: "Prototype and prototypal inheritance",
    difficulty: 'Hard',
    answer: `Every JavaScript object has a hidden link called its prototype. When you access a property on an object, JavaScript first looks at the object itself, and if it is not there, follows the prototype chain upward until it finds the property or reaches null.

This is prototypal inheritance â€” objects inherit behaviour from other objects, not from classes. The class syntax introduced in ES6 is essentially syntactic sugar over this prototype chain.

Practically, this is why array methods like map and filter are available on every array â€” they live on Array.prototype, and every array's prototype points to it. Same for strings, functions, dates and so on.`,
    hinglish: `Prototype JavaScript ke inheritance model ka core hai. Java/C++ me classes se inherit karte hain â€” JavaScript me objects se objects inherit karte hain. Yeh "prototypal inheritance" hai.

**Basic fact:**
Har JavaScript object me ek chhupi hui property hoti hai â€” [[Prototype]] (jise aap __proto__ ya Object.getPrototypeOf(obj) se access karte ho). Yeh kisi doosre object ki taraf point karti hai.

**Property lookup kaise hota hai:**
Jab aap obj.prop access karte ho:
1. JavaScript pehle obj ke apne properties me dhundhta hai.
2. Nahi mila? obj ke prototype me dhundhta hai.
3. Wahan bhi nahi? Prototype ke prototype me jaata hai.
4. Yeh chain upar jaate rehti hai, jab tak kuch mile ya null aa jaaye (Object.prototype ka prototype null hai).

Yeh "prototype chain" hi inheritance ka foundation hai.

**Real example â€” Array me map kaise aata hai:**
const arr = [1, 2, 3];
arr.map(...)   // kaam karta hai

Yahan map arr ki apni property nahi hai. arr ka prototype Array.prototype hai, jisme map, filter, reduce sab hain. Jab aap arr.map lagate ho, chain upar jaata hai, Array.prototype me map mil jata hai.

Yeh har primitive wrapper me hota hai â€” strings, arrays, functions, dates. Sab ka ek built-in prototype hai jisme methods hain.

**Manual example:**
function Animal(name) { this.name = name; }
Animal.prototype.speak = function() { return this.name + ' speaks'; };

const dog = new Animal('Rex');
dog.speak(); // "Rex speaks"

- Animal ek constructor function hai.
- Animal.prototype ek object hai â€” ismein shared methods rakhte hain.
- new Animal() se bana object automatically Animal.prototype ko inherit kar leta hai.
- dog.speak call hone pe pehle dog me dhundha, nahi mila, phir Animal.prototype me gaya, mil gaya.

**Class syntax (ES6) actually prototype hi hai:**
class Animal {
  constructor(name) { this.name = name; }
  speak() { return this.name + ' speaks'; }
}

Yeh behind the scenes exactly wahi hai â€” speak Animal.prototype pe jaata hai. Class syntax clean hai but new concept nahi hai â€” just sugar.

**extends kaise kaam karta hai:**
class Dog extends Animal {}
// Dog.prototype ka __proto__ = Animal.prototype
// Dog instance â†’ Dog.prototype â†’ Animal.prototype â†’ Object.prototype â†’ null

**Prototype vs __proto__:**
- Animal.prototype â†’ Animal ka "children ke liye prototype template".
- someInstance.__proto__ â†’ actual chain link, Animal.prototype pe point karta hai.
- Modern code me Object.getPrototypeOf aur Object.setPrototypeOf prefer karte hain.

**Interview me kyun zaroori:**
- Classes samajh me aati hain.
- Why Object.create works.
- Debugging inheritance bugs.
- Monkey patching samajh me aati hai (Array.prototype pe method add karna â€” dangerous but possible).

**Interview answer:**
"Prototypal inheritance means objects inherit from other objects via a hidden __proto__ link. Jab aap property access karte ho, JavaScript prototype chain traverse karta hai upar ki taraf jab tak mile ya null aa jaaye. ES6 classes bas is prototype chain ka clean syntax hain â€” behind the scenes wahi mechanism hai. Isi wajah se Array methods like map har array pe milti hain â€” woh Array.prototype pe hain."`,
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
    difficulty: 'Medium',
    answer: `A shallow copy duplicates only the top-level properties of an object. If the object contains nested objects or arrays, those inner structures are shared by reference â€” mutating them changes both copies.

A deep copy duplicates everything recursively, so the new object is fully independent.

For simple JSON-safe data, JSON.parse(JSON.stringify(obj)) is a quick deep copy, but it drops undefined, functions, Dates, Maps and Sets. For reliable deep copies in modern environments, use structuredClone. For complex cases, libraries like Lodash's cloneDeep are common.

In React, shallow copies via spread are usually enough because state is modelled as immutable trees and only the changed branches are re-created.`,
    hinglish: `JavaScript me objects aur arrays references pe kaam karte hain. Isliye copy karna "sahi se" karna important hai, warna chupke se original data bhi change ho jata hai.

**Reference vs Value:**
Primitive types (number, string, boolean) value se pass hote hain â€” ek copy jaata hai.
Objects, arrays, functions reference se pass hote hain â€” ek pointer jaata hai memory me.

const a = { name: 'A' };
const b = a;
b.name = 'B';
console.log(a.name); // 'B' â€” yeh dono same object point kar rahe hain!

Isse bachne ke liye copy karte hain. Lekin copy karne ke 2 tareeke hain.

**Shallow Copy â€” "top layer naya":**
Sirf outer object ya array ki copy. Andar jo nested objects/arrays hain, un ke references share hote hain.

const user = { name: 'A', address: { city: 'Delhi' } };
const copy = { ...user };
copy.name = 'B';           // original safe
copy.address.city = 'Mumbai'; // original BHI change ho gaya!

Shallow copy ke tareeke:
- Spread operator: {...obj}, [...arr]
- Object.assign({}, obj)
- Array.from(arr), arr.slice()

**Deep Copy â€” "sab kuch naya":**
Recursively sabhi levels ki copy. Nested objects bhi naye banenge, references share nahi honge.

const copy = structuredClone(user);
copy.address.city = 'Mumbai'; // original safe

Deep copy ke tareeke:
1. **structuredClone** (modern, best) â€” native, Date, Map, Set, RegExp sab handle karta hai. Functions aur DOM nodes support nahi.
2. **JSON.parse(JSON.stringify(obj))** â€” quick hack, lekin drops: undefined, functions, Dates (string ban jaate hain), Map, Set, circular references (error throw karta hai).
3. **Lodash's cloneDeep** â€” robust, battle-tested, handles edge cases.
4. **Manual recursion** â€” jab aapko custom logic chahiye.

**React me kaise handle karein:**
React state updates ke liye aksar shallow copy enough hai. Kyun? Kyunki hum nested data update bhi naye references se karte hain:

setUser({ ...user, address: { ...user.address, city: 'Mumbai' } });

Yahan user ka naya outer object aur address ka naya inner object â€” dono naye references. React shallow equality se detect kar leta hai ki kuch change hua hai.

Deep clone ki zaroorat rare hai React me â€” usually jab aap external data copy karte ho jise mutate karna hai.

**Performance tip:**
Deep clone slow hota hai (recursion + memory). Jab tak zarurat na ho, shallow + manual nested spread prefer karo. Immer library use karo agar nested updates complex ho rahe hain â€” woh clean API deti hai.

**Interview answer:**
"Shallow copy sirf top-level ko duplicate karta hai; nested objects reference se share hote hain, so mutating them affects both. Deep copy har level ko recursively copy karta hai â€” fully independent. Modern code me structuredClone best hai, JSON.stringify quick hack but limited (functions, dates lose). React state updates me spread + manual nested spread sufficient hota hai â€” React shallow comparison hi karta hai."`,
    example: `const a = { name: 'A', meta: { active: true } };

const shallow = { ...a };
shallow.meta.active = false;
console.log(a.meta.active);  // false â€” shared reference

const deep = structuredClone(a);
deep.meta.active = true;
console.log(a.meta.active);  // false â€” independent`,
  },

  {
    question: "Callback, Callback Hell, Promises, async/await",
    difficulty: 'Medium',
    answer: `A callback is simply a function passed as an argument to another function, to be called later â€” for example, setTimeout, event listeners, old-style AJAX.

Callback Hell is what happens when several async operations are nested using callbacks â€” the code becomes deeply indented, hard to read and hard to error-handle. It's sometimes called the "pyramid of doom".

Promises solved this by letting you chain operations with .then/.catch, so flow is linear and errors propagate down the chain to a single catch.

async/await is the final polish â€” it lets you write promise-based code that reads like synchronous code, with try/catch for errors. This is the preferred style today.

Together these three steps show the evolution of async JavaScript â€” callbacks â†’ promises â†’ async/await.`,
    hinglish: `JavaScript ki async story ek evolution hai. Pehle problem thi, phir solution aaye â€” har solution behtar. Interviewer ko yeh pura story batao, bada impact padega.

**Stage 1: Callbacks (shuru me yahi tha):**
Callback matlab ek function jo doosre function me argument ke taur pe pass hota hai, aur baad me ("call back") execute hota hai.
setTimeout(() => console.log('hi'), 1000);
Yahan arrow function ek callback hai.

Purane dinon me saari async kaam callbacks se hoti thi â€” jQuery AJAX, Node fs, setTimeout. Chota kaam ho to theek, par jab multiple async ops chain karne ho, dard shuru.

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
1. Code right side me badhta jata hai â€” "pyramid" shape.
2. Har level pe error handling alag se likhna.
3. Reading order natural flow nahi follow karta â€” upar niche jaana padta hai.
4. Debugging difficult â€” stack trace useless.

Isse "callback hell" bola gaya. Legit nightmare.

**Stage 3: Promises (ES6 me solution):**
Promise concept simple hai â€” ek object jo future ki value represent karta hai. Chaining ne pyramid ko linear bana diya.

getUser(id)
  .then(user => getOrders(user.id))
  .then(orders => getPayment(orders[0].id))
  .then(payment => getShipping(payment.id))
  .then(ship => console.log(ship))
  .catch(err => console.error(err));

Fayde:
1. Linear flow â€” top to bottom padha jata hai.
2. Single .catch sab errors handle karta hai.
3. Composable â€” Promise.all, Promise.race se mix kar sakte ho.

Thoda better, but still "then().then().then()" boilerplate feel.

**Stage 4: async/await (ES2017 â€” modern default):**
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

**Interview tip â€” evolution story:**
Jab yeh question aaye, mat bolo ek-ek definition. Sunao kahaani:
"Pehle callbacks the, lekin nested async code ne 'callback hell' bana diya. Promises aayi, linear chaining ne usse theek kiya. Ab async/await Promise ka syntactic sugar hai â€” code sync jaisi lagti hai, error handling try/catch se, aur Promise.all se parallel bhi kar sakte ho. Internally sab kuch Promise + microtask queue hi hai."

**Pro tip:**
Async/await use karte waqt Promise.all mat bhoolo â€” parallel ops ko serial mat banao. Bina need ke har cheez await karne se performance kharab hoti hai.`,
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
    difficulty: 'Easy',
    answer: `Both use the same three-dot syntax but do opposite things depending on where they appear.

Spread expands an iterable (array, string, object) into individual elements â€” for example, cloning arrays, combining arrays, passing arguments to a function, or copying an object.

Rest collects remaining arguments into an array (or remaining properties into an object). You see it in function parameters and in destructuring to grab "everything else".

A good mental model: spread "unpacks", rest "packs".`,
    hinglish: `Interview me yeh question trick ki tarah pucha jata hai â€” same syntax, dono different kaam karte hain. Confusion isliye hoti hai kyunki dikhne me same hain: teen dots (...).

**Rule of thumb:**
- Spread â†’ "kholo aur bikher do" â€” ek cheez ko kai me break karo.
- Rest â†’ "samet lo" â€” kai cheezon ko ek me pack karo.

**Spread operator â€” kholne wala:**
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

**Rest operator â€” samtne wala:**
Jahan bhi multiple values ko ek array/object me grab karna ho.

1. Function parameters:
function sum(...nums) { return nums.reduce((a, b) => a + b, 0); }
sum(1, 2, 3, 4); // 10 â€” sab args nums array me

2. Destructuring arrays:
const [first, second, ...rest] = [1, 2, 3, 4, 5];
// first=1, second=2, rest=[3,4,5]

3. Destructuring objects:
const { name, ...others } = { name: 'A', age: 25, city: 'Delhi' };
// name='A', others={age:25, city:'Delhi'}

**Trick to remember:**
- Agar ... function call ya literal (array/object) me hai â†’ spread (unpack).
- Agar ... parameter list ya destructuring me hai â†’ rest (pack).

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
"Both use the three-dot syntax but do opposite things. Spread expands â€” unpack an array into elements, merge objects, copy data. Rest collects â€” pack remaining function args into an array, grab remaining properties in destructuring. Spread 'opens', rest 'collects'. Position decides â€” call site me spread, parameter/destructuring me rest."`,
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
    difficulty: 'Easy',
    answer: `Destructuring is an ES6 feature that lets you unpack values from arrays or properties from objects into standalone variables in a single line.

You can rename variables, provide default values, and destructure nested shapes directly. It is used heavily in React (destructuring props and state), Node.js (importing from modules) and everyday JavaScript to make code concise.`,
    hinglish: `Destructuring ES6 ka ek shandar feature hai â€” arrays ya objects se values nikaalne ka ek line ka tareeka. React me to roz dikhega.

**Problem jo solve karta hai:**
Purani style:
const name = user.name;
const age = user.age;
const city = user.city;

3 lines of boilerplate. Destructuring me:
const { name, age, city } = user;
Ek line, same kaam.

**Array Destructuring:**
Positional â€” index ke basis pe.
const arr = [1, 2, 3];
const [first, second, third] = arr;
// first=1, second=2, third=3

Skip karna chahte ho? Comma leave karo:
const [, , third] = arr; // first 2 skip

Rest ke saath:
const [head, ...tail] = [1, 2, 3, 4];
// head=1, tail=[2,3,4]

**Object Destructuring:**
Name-based â€” property name se.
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
Agar koi code review ke question me "clean karo" bole, destructuring aksar use karo. Explicit property access > destructuring kab? Jab aap sirf ek property use kar rahe ho â€” overkill ho jata hai.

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
    difficulty: 'Medium',
    answer: `A higher-order function either takes a function as an argument or returns one. JavaScript has many built-in HOFs, the most common being the array methods.

map transforms each item and returns a new array of the same length.
filter returns only the items that satisfy a predicate.
reduce reduces an array to a single value by combining items â€” a sum, a product, an object, or even a new array.

All three are non-mutating â€” they return a new array and leave the original alone. This matches well with React's immutable update style.

Beyond arrays, HOFs show up in functional composition, currying, debounce/throttle, and in React for custom hooks and HOCs.`,
    hinglish: `Higher-Order Function (HOF) functional programming ka base concept hai. Interview me array methods aksar poochte hain â€” yeh tabhi samajhoge jab HOF ki definition clear ho.

**Higher-Order Function kya hai:**
Ek function HOF hota hai agar yeh me se ek condition pura kare:
1. Argument me function leti hai.
2. Function return karti hai.

Basically â€” "functions ko data ki tarah use karti hai".

JavaScript me functions "first-class citizens" hain â€” matlab inhe variables me store, arguments me pass, return me use, sab kuch kar sakte ho. Isi property se HOFs possible hain.

**3 sabse zaroori built-in HOFs â€” map, filter, reduce:**

**1. map â€” transform every item:**
Har element pe ek function lagao, same length ka naya array milega.

const nums = [1, 2, 3];
const doubled = nums.map(n => n * 2); // [2, 4, 6]

Rule: input length = output length. Transformation ke liye.

Use cases:
- API response me kuch fields pick/modify karna.
- List of ids ko list of objects me convert.
- React me list render karte waqt .map(item => <Item ... />).

**2. filter â€” select matching items:**
Har element pe predicate (true/false return karne wali function) lagao, jin pe true aaya woh naya array me.

const nums = [1, 2, 3, 4, 5];
const evens = nums.filter(n => n % 2 === 0); // [2, 4]

Rule: input length â‰¥ output length. Selection ke liye.

Use cases:
- Search filter.
- Active users / non-deleted items.
- Form validation ke errors.

**3. reduce â€” combine everything into one:**
Sabse powerful but shuru me confusing. Array ko "ek value" me reduce karna â€” sum, product, object, kuch bhi.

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

**Chaining â€” asli power:**
Yeh 3 methods non-mutating hain â€” naya array/value return karte hain, original ko touch nahi karte. Isliye easily chain kar sakte ho:

const result = users
  .filter(u => u.active)
  .map(u => ({ id: u.id, name: u.name }))
  .reduce((acc, u) => { acc[u.id] = u.name; return acc; }, {});

**Immutability advantage:**
Yeh teenon original data ko preserve karte hain. React, Redux me yeh property critical hai â€” state update immutable rehna chahiye.

**Other HOFs worth knowing:**
- forEach â€” iterate without return.
- find â€” pehla match return, ya undefined.
- some â€” ek bhi true? boolean.
- every â€” sab true? boolean.
- flatMap â€” map + flat.
- sort â€” in-place mutate karta hai â€” careful! Copy karo pehle: [...arr].sort().

**Performance tip:**
Chain lambi ho to loop (for/for..of) fast ho sakta hai â€” kam allocations. Lekin readability > micro-perf in most cases.

**Interview answer:**
"HOF woh function hai jo function argument me leti hai ya return karti hai â€” JavaScript me functions first-class hain isliye yeh possible hai. Most common HOFs array methods hain: map transforms each item, filter selects matching ones, reduce combines everything into a single value. Teenon non-mutating hain â€” new array return karte hain â€” isiliye React aur Redux ke immutable update style me perfect fit hain."`,
    example: `const nums = [1, 2, 3, 4, 5];

nums.map(n => n * 2);                       // [2,4,6,8,10]
nums.filter(n => n % 2 === 0);              // [2,4]
nums.reduce((acc, n) => acc + n, 0);        // 15

// reduce â†’ group objects
const items = [{t:'fruit',n:'apple'},{t:'fruit',n:'mango'},{t:'veg',n:'onion'}];
const grouped = items.reduce((acc, it) => {
  (acc[it.t] ||= []).push(it.n);
  return acc;
}, {});
// { fruit:['apple','mango'], veg:['onion'] }`,
  },

  {
    question: "Pure functions and immutability",
    difficulty: 'Medium',
    answer: `A pure function has two properties: given the same input it always returns the same output, and it has no side effects â€” it does not modify external state, mutate its arguments, or do I/O.

Immutability is the practice of not mutating existing data. Instead of changing an object, you create a new object with the updated fields. For React, Redux and functional patterns, immutability is essential â€” libraries detect changes by reference, so mutating in place silently breaks re-renders and time-travel debugging.

In practice: use spread, map, filter, Object.assign, or libraries like Immer to update without mutating.`,
    hinglish: `Yeh 2 concepts functional programming ke dil hain, aur React/Redux me daily use hote hain. Agar aapko clear nahi hai, debugging nightmare hogi.

**Pure Function â€” predictable function:**
Ek function "pure" hai agar:
1. Same input de do, hamesha same output milega.
2. Koi side effect nahi â€” bahar ki duniya ko change nahi karti (no DOM, no network, no global variable, no console.log even).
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
1. **Predictable** â€” same input = same output. Debugging easy.
2. **Testable** â€” koi mock nahi chahiye, bas input do aur output check karo.
3. **Cacheable (memoizable)** â€” same input repeat to cache se return.
4. **Parallelizable** â€” kyunki kisi external state pe dependency nahi.
5. **Easy to reason about** â€” kaam predictable hai.

**Side effects kahan kare?**
Real apps me side effects chahiye (API, DOM, localStorage). Pure functions sab nahi ho sakti.
Strategy: "pure core + impure shell". Business logic pure rakho, side effects boundaries pe (event handlers, useEffect, API functions).

**Immutability â€” data badalne ka safe tareeka:**
Immutability ka matlab hai existing data ko modify nahi karna. Naya data banao jisme changes ho.

Mutable style (dangerous in React/Redux):
const user = { name: 'A', age: 25 };
user.age = 26; // mutation

Immutable style (safe):
const user = { name: 'A', age: 25 };
const updated = { ...user, age: 26 }; // naya object

**Kyun zaroori hai React/Redux me:**
React, Redux, reselect, memoized components â€” sab shallow reference comparison karte hain:
prevState === nextState ?

Agar aapne same object me andar ki property change ki, reference same hi rehti hai â€” React sochta hai kuch nahi badla, re-render nahi karta. Chup chaap bugs.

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

**Immer â€” nested updates ka savior:**
Immer library "mutable-style code likho, immutable produce karo":
import produce from 'immer';
const updated = produce(state, draft => {
  draft.user.address.city = 'Mumbai'; // looks like mutation!
});
// result is a new immutable object

Redux Toolkit internally Immer use karta hai. Isiliye RTK reducers me mutation code likh sakte ho safely.

**Interview answer:**
"Pure function dono conditions follow karti hai: same input par same output, aur zero side effects. Immutability matlab existing data mutate nahi karna, naya return karna. Yeh React aur Redux ke liye zaroori hai kyunki woh shallow reference comparison karte hain â€” mutate kiya aur reference same raha, to change detect nahi hoga. Immer library use karta hu complex nested updates ke liye â€” mutation-style code, immutable result."`,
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
    difficulty: 'Easy',
    answer: `undefined means a variable has been declared but no value has been assigned to it, or a function did not return anything. It is the default "absence" value JavaScript provides automatically.

null means intentional emptiness â€” the developer explicitly set a value to "nothing" to say "this is empty on purpose".

typeof undefined is 'undefined'. typeof null is the famous 'object' â€” a quirk from early JavaScript that was never fixed for backwards compatibility.

In practice, use undefined for uninitialized values and null when you want to explicitly signal "no value here".`,
    hinglish: `JavaScript me "nothing" represent karne ke do tareeke hain: null aur undefined. Dikhne me same lagte hain, lekin meaning aur usage alag hai. Interview me difference pucha jata hai aur edge cases me yeh bahut matter karte hain.

**undefined â€” "accidentally missing":**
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

Matlab â€” "missing by default, by language".

**null â€” "intentionally empty":**
null tab use karte ho jab aap khud se bolo "yahan koi value nahi hai, purposely khaali hai".
const user = { name: 'A', address: null }; // user has no address yet
function findUser(id) {
  const u = database.find(id);
  return u || null; // explicitly return null if not found
}

Matlab â€” "developer ne decide kiya 'nothing' hai".

**typeof â€” ek quirk yaad rakho:**
typeof undefined === 'undefined'  // sahi
typeof null === 'object'          // GALAT lagta hai but sach hai

Yeh JavaScript ki ek purani bug hai jo kabhi fix nahi hui (backwards compatibility). null actually object nahi hai â€” primitive hai â€” but typeof galat batata hai.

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
"undefined JavaScript automatic deta hai â€” variable declare but no value, function ka no return, missing property. null developer intentionally set karta hai â€” 'yeh khaali hai, by design'. typeof null 'object' aata hai (JavaScript ki ek known bug), typeof undefined 'undefined'. Modern JS me ?. aur ?? operators dono ko gracefully handle karte hain."`,
    example: `let a;              // undefined
console.log(a);
function f() {}
f();                // returns undefined

const b = null;     // explicit emptiness
typeof null;        // 'object' (historical bug)`,
  },

  {
    question: "Promise.all vs Promise.allSettled vs Promise.race",
    difficulty: 'Medium',
    answer: `All three take an iterable of Promises but resolve differently.

Promise.all resolves when every Promise fulfils, with an array of their results. If any one rejects, the entire Promise.all rejects immediately with that error. Use it when all operations are required to succeed.

Promise.allSettled waits for every Promise to settle regardless of success or failure, and returns an array with { status: 'fulfilled', value } or { status: 'rejected', reason } per entry. Use it when you want results from all, even if some fail.

Promise.race resolves or rejects with the first Promise to settle, success or failure. Useful for timeouts â€” race an operation against a timer.`,
    hinglish: `Multiple async operations handle karne ke 3 built-in methods hain Promise pe. Interview me scenario-based questions aate hain: "aap kaun sa use karoge?" Har ek ka specific use case hai.

**Setup â€” kyun chahiye:**
Imagine aapko 3 API se data chahiye dashboard banane ke liye. Teenon ko serial me await karo to 3x slow â€” har call wait karega pehle wali ka. Parallel me kaise karein? Yahan yeh 3 methods aate hain.

**1. Promise.all â€” "sab chahiye":**
Sabhi Promises parallel me chalati hai. Result:
- Sab fulfilled â†’ array of results.
- Koi bhi rejected â†’ pura Promise.all reject (first rejection).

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

Pitfall: ek Promise reject hone pe baaki abhi bhi chalti rehti hain background me â€” cancel nahi hoti (JavaScript me Promise cancellation native nahi hai). Bas unka result ignore ho jata hai.

**2. Promise.allSettled â€” "jo bhi bane":**
Sab Promises chalati hai, sab ke complete hone ka wait karti hai (chahe success ya fail). Result ek array hota hai with:
- { status: 'fulfilled', value: X } â€” successful.
- { status: 'rejected', reason: err } â€” failed.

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

Yeh ES2020 me aaya tha â€” older code me shim ya try/catch wrap karte the.

**3. Promise.race â€” "sabse pehle wala jeetega":**
Jo Promise pehle settle hoti hai (success ya fail), uska result aa jata hai. Baaki ignored.

Example â€” timeout pattern:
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

**4. Bonus â€” Promise.any (ES2021):**
Yeh bhi hai â€” jo pehli fulfilled hoti hai, uska result. Sabhi reject ho to AggregateError.
Difference from race: race pehli settle (fail ya pass) pe end. any pehli SUCCESS pe end.

**Summary table:**
Promise.all        â†’ sab success chahiye.
Promise.allSettled â†’ sab wait, success/fail dono results.
Promise.race       â†’ pehla jo settle ho (success ya fail).
Promise.any        â†’ pehla success (ES2021).

**Real-world examples:**
- Dashboard data (3 APIs sab chahiye): Promise.all.
- Background parallel ops (analytics, logs, ads): Promise.allSettled.
- API with timeout: Promise.race.
- Mirror servers (fastest wins): Promise.any.

**Interview answer:**
"Teenon parallel Promises handle karte hain par behavior alag hai. Promise.all sab success hone pe results deta hai, ek bhi reject = pura fail (all or nothing). Promise.allSettled sab wait karta hai aur har ka result (success/fail) deta hai â€” independent operations ke liye. Promise.race jo pehla settle ho usi ka result â€” timeouts aur fallback patterns ke liye. Promise.any ES2021 ka hai, pehla success chahiye."`,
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
    difficulty: 'Hard',
    answer: `Memoization is a performance technique where you cache the result of a function for a given input, so that if the function is called again with the same input you return the cached result instead of recomputing.

It works well for pure, deterministic and expensive functions. For simple cheap functions, memoization adds overhead and isn't worth it.

In React, useMemo memoizes a computed value and useCallback memoizes a function reference across renders â€” both reduce unnecessary work and unnecessary re-renders of memoized children.

Watch out for cache growth â€” a long-lived memo cache for unbounded inputs is effectively a memory leak.`,
    hinglish: `Memoization ek performance optimization technique hai â€” "ek baar compute kar lo, phir cache se do". Interview + real code me bahut aata hai, especially React me.

**Problem:**
Socho aapke paas ek slow function hai jo factorial calculate karta hai. Same input se baar baar call ho raha hai. Har baar wahi expensive calculation â€” waste hai.

**Solution â€” Memoization:**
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
1. **Pure functions** â€” same input = same output zaroori hai. Impure functions me cache stale/wrong ho jaayega.
2. **Expensive computations** â€” recursion, heavy math, data processing. Agar function fast hai, cache ka overhead faster se bhi slow ho sakta hai.
3. **Same inputs repeat hote hain** â€” agar har call unique input hai, cache ka fayda nahi.

**Classic use â€” Fibonacci:**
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

1. **useMemo â€” value memoize:**
Expensive computation ka result cache karo. Dependencies change hone pe hi recompute.
const sorted = useMemo(() => bigList.sort(), [bigList]);

2. **useCallback â€” function reference memoize:**
Function ka reference stable rakho. Dependencies same to same reference.
const handleClick = useCallback(() => doSomething(id), [id]);
Yeh zaroori hai jab child components React.memo wrapped ho â€” unki props shallow compare hoti hain, naya function reference = unnecessary re-render.

3. **React.memo â€” component memoize:**
Component wrap karo, props shallow equal hain to re-render skip.
const MemoChild = React.memo(Child);

**Caveats â€” overuse mat karo:**
- Cache memory leak kar sakta hai agar unbounded inputs ho (object keys, infinite args).
- Simple components me memoization ka overhead actual re-render se zyada ho sakta hai.
- useMemo har render pe dependencies check karta hai â€” yeh bhi free nahi.

Rule: pehle profile karo (React DevTools Profiler), phir memoize karo. "Premature optimization is the root of all evil."

**Cache strategies:**
1. **Unbounded Map** â€” simple, memory leak risk.
2. **LRU cache** (Least Recently Used) â€” fixed size, oldest evicted.
3. **Weak references** â€” WeakMap keys garbage collect ho sakti hain.

**Interview answer:**
"Memoization ek performance technique hai jisme pure function ke result ko input ke basis pe cache kar lete hain â€” same input pe recompute nahi hoti. Yeh expensive deterministic functions (recursion, heavy compute) ke liye best hai. React me useMemo values ke liye, useCallback functions ke liye, aur React.memo components ke liye use karta hu â€” lekin profile pehle karta hu, kyunki unnecessary memoization code aur memory dono ka waste hai."`,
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
    difficulty: 'Medium',
    answer: `Currying is the technique of converting a function that takes multiple arguments into a sequence of functions, each taking one argument at a time.

It is useful for creating specialized versions of a function (partial application), for composition, and for writing clean functional pipelines.

In practice, I use currying for small utility helpers â€” for example, a URL builder that gets fixed to a base URL, or a translator curried on a language â€” and let plain multi-arg functions do the rest.`,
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

**Partial application â€” currying ka actual fayda:**
Argument fix karke ek specialized function banana.

const add = curry((a, b, c) => a + b + c);
const add10 = add(10);           // b, c baaki hain
const add10_20 = add10(20);      // bas c baaki
add10_20(5); // 35

Real example â€” API client with fixed base URL:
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
Ramda, Lodash/fp â€” sabhi methods auto-curried hoti hain.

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
Currying strict hai â€” ek argument at a time.
Partial application flexible â€” kai arguments at once.
func.bind(null, a, b) // partial, no currying

Practice me dono term interchangeably use hote hain.

**Interview answer:**
"Currying ek technique hai jo multi-argument function ko aise unary functions ki chain me badalti hai jo ek-ek karke arguments leti hain â€” add(1)(2)(3) jaisa. Iska main benefit partial application hai â€” ek argument fix karke specialized versions banana, jaise 'API client with fixed base URL' ya 'event handler with pre-set field'. Functional composition pipelines me useful hai, Ramda/Lodash-fp jaise libraries auto-curry karte hain. Lekin over-use readability kharab karti hai, isliye selectively use karta hu."`,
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
    difficulty: 'Hard',
    answer: `Event delegation is the pattern of attaching a single event listener on a parent element and letting it handle events for all its child elements, taking advantage of event bubbling.

Benefits: better performance, fewer memory listeners and automatic support for dynamically added children â€” a new <li> appended later is still handled by the existing parent listener.

You typically inspect event.target inside the handler (or use event.target.closest(selector)) to figure out which child was interacted with.`,
    hinglish: `Event delegation ek smart DOM pattern hai jo performance aur dynamic content handling dono me help karta hai. Pehle samajhte hain yeh kaam kaise karta hai.

**Background â€” Event bubbling kya hai:**
DOM me jab aap kisi element pe click karte ho (ya koi event trigger hota hai), yeh event sirf us element pe nahi rukta â€” yeh upar ki taraf travel karta hai, parent, grandparent, body, document, window tak. Isi ko "bubbling" kehte hain.

Matlab aapne li pe click kiya, to click event: li â†’ ul â†’ body â†’ html â†’ document â€” sab pe fire hoga.

**Problem jo delegation solve karta hai:**
Socho aapke paas 1000 list items hain, har pe click handler lagana hai. Options:
1. Har li pe listener attach karo â€” 1000 listeners! Memory + setup time waste.
2. Agar user ne new li add kiya dynamically â€” uspe listener lagana bhoole = bug.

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
- event.target â†’ jahan actual click hua (e.g., li).
- event.currentTarget â†’ jis pe listener laga hai (e.g., ul).

**closest() â€” zaroori helper:**
Aksar child ke andar aur elements nested hote hain. User ne button pe click kiya but button li ke andar hai â€” aap event.target directly check nahi kar sakte.
e.target.closest('li') up-tree traverse karke sabse pehla li return karega â€” ya null agar koi li ancestor nahi.

**Benefits:**
1. **Performance:** 1000 listeners ki jagah 1. Memory kam, setup fast.
2. **Dynamic elements:** Baad me append kiya element bhi automatically handled, kyunki parent listener wahan hai.
3. **Clean teardown:** Component unmount me sirf parent listener remove karna.
4. **Flexible:** Alag alag child types ko ek jagah dispatch logic se handle kar sakte ho.

**React me kaise kaam karta hai:**
Interesting fact â€” React internally event delegation hi use karta hai. Jab tak React 16, saari events document pe delegate hoti thi. React 17+ me yeh root element pe shift ho gayi (microfrontend scenarios ke liye). Aapko ye socho mat hota â€” React abstract kar deta hai â€” but internally yeh pattern hi hai.

**Common gotchas:**
1. event.stopPropagation() delegation ko break kar sakta hai â€” child me stop kiya to parent tak nahi pahunchega.
2. Blur/focus events bubble nahi karte by default (use focusin/focusout for bubbling versions).
3. Conditional checks (e.target.closest) na karne par galat elements trigger ho jaate hain.

**Vanilla JS best practice:**
Agar aap ek same tarah ke multiple elements handle kar rahe ho (list items, cards, buttons in a toolbar), delegation prefer karo over individual listeners.

**Interview answer:**
"Event delegation ek pattern hai jisme ek parent element pe single listener lagate hain jo bubbling ke through saare children ke events handle karta hai. Fayde: performance (less listeners), dynamic children automatically handled, aur cleaner code. Implementation me event.target.closest(selector) se identify karte hain actual clicked child. React internally yahi mechanism use karta hai â€” ab root element pe."`,
    example: `document.getElementById('list').addEventListener('click', (e) => {
  const li = e.target.closest('li');
  if (!li) return;                     // clicked outside any <li>
  console.log('Clicked:', li.textContent);
});
// Works even for <li> added later via JS`,
  },

  {
    question: "Hoisting of functions vs variables",
    difficulty: 'Medium',
    answer: `There are two kinds of function in JavaScript when it comes to hoisting.

A function declaration â€” "function foo(){}" â€” is fully hoisted. The name and body are available anywhere in the surrounding scope, so you can call the function above its definition.

A function expression â€” "const foo = function(){}" â€” hoists only the variable binding. With var, the binding is undefined until the line of assignment, so calling it earlier throws a "is not a function" error. With let or const, it is in the Temporal Dead Zone and calling it earlier throws a ReferenceError.

Arrow functions behave like function expressions in this respect.`,
    hinglish: `Yeh question hoisting ke concept ka next level hai. Interviewer check karte hain ki aap "function" aur "variable" hoisting ka fine difference samjh ke bol sakte ho ya nahi.

**Pehle recap â€” Hoisting kya hai:**
JavaScript execution se pehle "declarations" ko scope ke top pe uthata hai. Assignments wahin rehte hain.

**2 kinds of functions â€” hoisting behavior alag:**

**1. Function Declaration â€” fully hoisted:**
Syntax:
function greet() { console.log('Hi'); }

Yahan "function" keyword se shuru hai, aur naam identifier hai. Yeh ENTIRE function (naam + body) hoist ho jata hai. Matlab aap declaration ke pehle call bhi kar sakte ho â€” kaam karega.

greet(); // "Hi" â€” perfectly fine
function greet() { console.log('Hi'); }

**2. Function Expression â€” bas binding hoist:**
Syntax:
const greet = function() { console.log('Hi'); };
ya
const greet = () => console.log('Hi');  // arrow â€” same behavior

Yahan "const greet" ek variable declaration hai. Right side me function hai jo value ke taur pe assign hoti hai. Yeh variable ka binding to hoist hoti hai (const ki TDZ rules ke according), par function body available nahi hoti declaration line ke pehle.

Agar var se likha:
console.log(typeof greet); // 'undefined'
greet(); // TypeError: greet is not a function
var greet = function() {};

Agar let/const se:
greet(); // ReferenceError: Cannot access 'greet' before initialization
const greet = function() {};

**Arrow functions:**
Arrow functions bhi function expressions hain. Same rules â€” variable binding hoist, value nahi.

**Rules of thumb:**
1. Function declarations â€” top pe chadh jaati hain, pehle call kar sakte ho.
2. Function expressions (including arrows) â€” line pe hi define hoti hain. Pehle call = error.

**Interview trick questions:**

Q1: What does this print?
console.log(foo());
function foo() { return 1; }
A: 1 â€” function declaration fully hoisted.

Q2: What does this print?
console.log(foo());
var foo = function() { return 1; };
A: TypeError â€” var hoisted as undefined, undefined() is not a function.

Q3: What does this print?
console.log(foo());
const foo = () => 1;
A: ReferenceError â€” TDZ.

Q4: What does this print?
function foo() { return 1; }
var foo = function() { return 2; };
console.log(foo());
A: 2 â€” function declaration hoists first, then var assignment runs later overwriting it.

**Best practice:**
Aaj kal ke code me mostly const + arrow use hota hai â€” expressions. Top-down declare karo, use karne se pehle. Hoisting pe depend karna avoid karo â€” intent clear rehta hai.

**Why does function declaration hoist fully?**
Historical reason + mutual recursion support. Jaise:
function even(n) { return n === 0 ? true : odd(n-1); }
function odd(n)  { return n === 0 ? false : even(n-1); }
Yahan dono ek dusre ko call karte hain â€” agar sirf line-by-line define hote, order problem hoti. Full hoisting isko handle karta hai.

**Interview answer:**
"Function declarations fully hoisted hoti hain â€” naam aur body dono available, aap pehle call kar sakte ho. Function expressions (including arrows) sirf variable binding hoist karte hain â€” value declaration line pe assign hoti hai. var-based expression se pehle call pe 'not a function' error aata hai (undefined), let/const se TDZ error. Mutual recursion ke liye function declaration ka full hoisting useful hai, lekin modern code me mostly expressions prefer karte hain kyunki intent clear rehta hai."`,
    example: `foo();                   // works
function foo() { console.log('decl'); }

// bar();                // TypeError / ReferenceError
const bar = () => console.log('expr');`,
  },

  {
    question: "Set and Map",
    difficulty: 'Medium',
    answer: `Set is a collection of unique values. Adding a duplicate is a no-op. It is iterable in insertion order and has size, add, delete, has methods. Great for de-duplicating arrays or tracking seen items.

Map is a collection of key-value pairs where keys can be of any type â€” including objects and functions, unlike plain object keys which must be strings or symbols. Map preserves insertion order and has a direct .size property, which plain objects do not.

In most day-to-day code I use plain objects for structured records and reach for Map when I need non-string keys or ordered insertion with frequent add/remove.`,
    hinglish: `Set aur Map ES6 me aaye the. Yeh array aur plain object ke alternatives hain, specific use cases ke liye. Interview me difference pucha jata hai.

**Set â€” unique values ka collection:**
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
- Iterable â€” for...of, spread operator, Array.from se array banao.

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

**Map â€” key-value with any key type:**
Map plain object ka alternative hai, lekin keys koi bhi type ki ho sakti hain â€” objects, functions, numbers, even NaN.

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
- Iterable â€” for...of returns [key, value] pairs.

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

**Weak variants â€” WeakSet aur WeakMap:**
Normal Set/Map apne references ko strong hold karte hain â€” GC nahi hota.
WeakSet/WeakMap sirf object references hold karte hain, aur "weak" â€” agar aur kahin reference na ho, GC kar dega.

const cache = new WeakMap();
cache.set(someObj, computedData);
// Jab someObj kahin aur reference na ho, cache entry auto cleanup ho jaayegi.

Use cases: private data storage, caching with auto-cleanup, metadata attachment.

**Interview answer:**
"Set unique values ka collection hai, duplicates automatically ignore hote hain. Main use arrays se duplicates hatana aur fast 'has' lookups. Map key-value hai lekin keys koi bhi type ki ho sakti hain â€” objects bhi â€” plain object me sirf strings/symbols chalte hain. Map insertion order preserve karta hai aur direct .size deta hai. Daily code me plain objects for structured records, Map jab non-string keys ya frequent add/remove ho. WeakSet/WeakMap rare lekin memory-sensitive caching ke liye useful."`,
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
    difficulty: 'Medium',
    answer: `A shallow comparison looks at the top-level properties of two objects (or arrays) and compares each with ===.

It is the mechanism React uses in React.memo, PureComponent and in the useMemo/useCallback dependency arrays â€” it checks whether the top-level references changed, not what's deeply inside.

The important implication: if you mutate a nested property but keep the same outer reference, React and other shallow-compare tools won't detect the change. This is a core reason for the "always return a new object" style in Redux reducers and React state updates.`,
    hinglish: `Shallow comparison React, Redux, aur memoization ka core mechanism hai. Agar aap yeh samjhe nahi, re-render bugs aapka peecha karenge.

**Problem â€” kyun important hai:**
JavaScript me objects ko compare kaise karein? === use karo, yeh references compare karta hai, actual data nahi.

{ a: 1 } === { a: 1 }  // false â€” different references, same data

Deep equality (recursive comparison) expensive hai â€” bade objects me saari nested properties check karni padti hain. React/Redux ke liye yeh har render pe karna too slow.

Solution: shallow comparison â€” sirf top-level properties ko === se check karo. Fast, but limitations hain.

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
shallowEqual(a, b); // true â€” meta ke references === hain

const c = { name: 'A', meta: { x: 1 } }; // new inner object, same data
shallowEqual(a, c); // false â€” meta references different hain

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

**Common gotcha â€” mutation break karta hai:**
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
setState(state); // same top ref â€” no re-render

Yeh sahi (new refs at every level):
setState({
  ...state,
  user: {
    ...state.user,
    address: { ...state.user.address, city: 'Mumbai' }
  }
});

Immer isi dard ke liye hai â€” mutation-style code, immutable result.

**Why not deep comparison?**
Deep compare correct hai but slow â€” O(n) at best, exponential at worst with cycles. React render pipeline me millions of times chalega â€” slow ho jaayega app. Shallow is a performance compromise.

**Interview answer:**
"Shallow comparison sirf top-level properties ko === se check karta hai, nested andar nahi dekha jata. React.memo, PureComponent, aur useSelector sab yahi mechanism use karte hain. Isiliye immutable updates critical hain â€” agar aapne andar ki property mutate ki aur outer reference same rakha, shallow compare 'no change' samjhega aur re-render skip ho jaayega â€” silent bug. Deep compare correct hoga but slow, so React performance ke liye shallow prefer karti hai."`,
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
    difficulty: 'Hard',
    answer: `setTimeout(fn, 0) does not run immediately â€” it schedules fn as a macrotask. It will only run after the current synchronous code and all pending microtasks are done, and generally after at least a minimum delay (often ~4 ms clamped).

queueMicrotask(fn) schedules fn as a microtask, so it runs as soon as the current synchronous code finishes, before any macrotask like setTimeout â€” same queue Promise .then callbacks use.

Use queueMicrotask (or Promise.resolve().then) when you want to defer work to "right after the current stack" without yielding to timers or UI. Use setTimeout(0) when you want to yield back to the browser so it can paint or process input first.`,
    hinglish: `Yeh advanced JavaScript async topic hai â€” event loop ki understanding test karta hai. Usually senior roles me pucha jata hai.

**Pehle context set karte hain:**
Event loop ko yaad karo â€” call stack khaali hone par engine queues check karta hai:
1. Microtask queue (high priority) â€” sab complete.
2. Phir ek macrotask queue me se le.
3. Phir render (agar needed).
4. Phir repeat.

Microtasks aur macrotasks alag queue hain. setTimeout macrotask queue me jaata hai, Promise.then microtask queue me.

**setTimeout(fn, 0):**
Dikhne me "turant chalao" lagta hai, actually "macrotask queue me daal do" karta hai.

Flow:
1. setTimeout(fn, 0) â†’ fn ko timer API ko bhejo.
2. Timer 0ms wait (actually ~4ms minimum clamp browsers me).
3. Callback macrotask queue me enqueue.
4. Event loop microtasks + synchronous code khatam hone ka wait.
5. Phir macrotask queue se fn pick karke run.

Matlab delay 0 nahi hoti â€” "jab tak abhi ki sync code, pending microtasks, aur browser work khatam na ho".

**queueMicrotask(fn):**
Yeh fn ko microtask queue me daal deti hai. Promise.resolve().then(fn) ka alternative hai, bina Promise object banaye.

Flow:
1. queueMicrotask(fn) â†’ fn microtask queue me add.
2. Current sync code khatam hoti hai.
3. Event loop microtask queue drain karta hai â€” fn chalati hai.
4. Phir render ya macrotask.

Bahut jaldi chalegi â€” same tick ke andar, before browser paint.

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

**setTimeout(fn, 0) â€” "browser ko moka do":**
Jab aapko browser ko paint karne ya user input process karne ka chance dena ho. Heavy compute split karne me useful.
Example:
function longTask() {
  for (let i = 0; i < 1000000; i++) heavyWork(i);
  setTimeout(() => showResult(), 0); // yield to paint
}
Browser bech me render + input handle kar lega.

**queueMicrotask(fn) â€” "sync ke turant baad":**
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

**Danger â€” microtask starvation:**
Agar aap microtask me aur microtasks schedule karte raho, event loop kabhi macrotask ya render tak nahi pahunchega. UI freeze ho sakti hai.

function recurse() {
  queueMicrotask(recurse); // infinite microtask chain!
}
recurse(); // browser freezes

setTimeout is "friendly" is sense me â€” har tick me yield karta hai.

**React internal:**
React scheduler intelligent choices karta hai macrotasks aur microtasks ke beech me. React 18 me useTransition low-priority updates ko macrotask me dalta hai so urgent input events pehle process ho sakte hain.

**Interview answer:**
"setTimeout(fn, 0) macrotask queue me schedule karta hai â€” current sync, pending microtasks, aur minimum timer delay (~4ms) ke baad chalta hai. queueMicrotask(fn) microtask queue me daalti hai â€” same ya next tick me, synchronous code ke turant baad, before macrotasks aur before browser paint. setTimeout(0) tab use karo jab browser ko yield karna ho (rendering, user input). queueMicrotask tab jab 'ab se next tick tak' me kuch karna ho bina UI yield kiye. Overuse microtasks kar sakta hai starvation â€” careful."`,
    example: `console.log('A');
setTimeout(() => console.log('timeout'), 0);
queueMicrotask(() => console.log('micro'));
console.log('B');
// A, B, micro, timeout`,
  },

  {
    question: "Modules: CommonJS vs ES Modules",
    difficulty: 'Medium',
    answer: `CommonJS (CJS) is the older Node.js module system. You import with require and export with module.exports. Modules are loaded synchronously at runtime, and the module values are evaluated when require runs.

ES Modules (ESM) is the standard for both modern browsers and modern Node.js. You use import and export. Modules are statically analysed â€” imports are resolved before the module body runs â€” which enables features like tree-shaking in bundlers so unused exports can be dropped.

In modern projects I default to ESM; CJS mainly comes up when working with older Node code or certain libraries. Node now supports both, but you generally pick one style per package via "type": "module" in package.json.`,
    hinglish: `Module systems JavaScript history me evolve hue hain. Aaj 2 main hain â€” CommonJS (purana Node style) aur ES Modules (modern standard). Interview me difference pucha jata hai.

**History samjho:**
JavaScript shuru me browser ke liye tha, wahan modules the hi nahi. Script tags se code load hota tha.
Node.js aaya 2009 me, usne CommonJS adopt kiya â€” server-side modules ki zarurat thi.
Phir browsers me bhi modules chahiye the â€” ES6 (2015) me official ES Modules standard aaya.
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
1. **Synchronous load:** require() file ko sync me load karta hai. Blocking â€” file read hone tak execution ruk jati hai.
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
2. **Static analysis:** Compiler imports/exports ko compile time pe determine kar leta hai. Tree-shaking possible â€” unused exports bundler remove kar deta hai.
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

**Interop â€” CJS aur ESM mix karna:**
Allowed but tricky.
- ESM can import CJS: import pkg from 'cjs-module'; (default import)
- CJS cannot directly require ESM â€” use dynamic import: const esm = await import('./esm-module.js');

Yeh tricky area hai aur migration ka pain ho sakta hai.

**Dynamic import (modern):**
Dono me aa gaya hai â€” ESM me import(), CJS me require (already dynamic).
const module = await import('./module.js');
Yeh code splitting (webpack lazy load) ke liye useful hai.

**Interview answer:**
"CommonJS Node ka purana module system hai â€” require/module.exports, synchronous runtime load. Dynamic conditional imports kar sakte ho but tree-shaking nahi. ES Modules modern standard hai â€” import/export, static analysis, async load, browsers aur modern Node dono me native support. Static nature ki wajah se bundlers dead code eliminate kar sakte hain. Modern projects me ESM default â€” package.json me 'type: module' ya .mjs extension. CJS mostly legacy code me milta hai. Interop possible hai but tricky, especially CJS se ESM import karte waqt dynamic import() use karna padta hai."`,
    example: `// CommonJS
const fs = require('fs');
module.exports = { readFile: fs.readFile };

// ES Modules
import fs from 'fs';
export function readFile(p) { return fs.promises.readFile(p); }`,
  },

  {
    question: "Error handling: try/catch, finally, throw",
    difficulty: 'Medium',
    answer: `try/catch lets you handle synchronous errors and errors in awaited Promises. The finally block runs regardless of success or error â€” perfect for cleanup like closing connections or hiding a loader.

Throwing a value turns it into an exception that unwinds the stack until some try/catch catches it or it becomes an unhandled error. It is best practice to throw Error instances (or custom Error subclasses) so you get a stack trace and a clear name.

For async code, wrap awaits in try/catch, and always handle Promise rejections â€” unhandled rejections can crash a Node process or leak errors in the browser.

In production I combine try/catch with central error reporting (Sentry) and user-facing error boundaries in React.`,
    hinglish: `Error handling production code ka critical part hai. Interview me puchte hain ki aap exceptions kaise handle karte ho aur crash kaise prevent karte ho.

**Basic structure â€” try/catch/finally:**
try {
  // Risky code â€” jo error throw kar sakta hai
  const result = riskyOperation();
} catch (err) {
  // Error pakdo
  console.error('Failed:', err.message);
} finally {
  // Hamesha chalega â€” success ya fail
  cleanup();
}

**try block:**
Jaha aapko lage error aa sakti hai, usse try me wrap karo. Agar error throw hui, execution turant catch me jump kar jati hai.

**catch (err) block:**
Error object me 3 cheezein milti hain usually:
- err.name â€” error type (TypeError, ReferenceError, custom).
- err.message â€” description.
- err.stack â€” stack trace, debugging ke liye.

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

**Unhandled rejections â€” danger:**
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
try { ... } catch { /* ignore */ } â€” bad. Kam se kam log karo.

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
"try/catch synchronous aur awaited Promise errors handle karta hai. finally cleanup ke liye (loader hide, connection close) â€” success/fail dono me chalta hai. throw ke time hamesha Error instance (ya subclass) throw karo â€” stack trace milta hai. Async code me try/catch await ke saath use karta hu, aur unhandled Promise rejections prevent karne ke liye global listeners bhi lagata hu (process.on 'unhandledRejection' Node me, window.onunhandledrejection browser me). Production me Sentry se central logging aur React me Error Boundaries se graceful UI fallback karta hu."`,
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
    difficulty: 'Medium',
    answer: `All three store small amounts of data on the client, but with different lifespans, scopes and send-to-server behaviour.

localStorage keeps data per origin with no expiry â€” it survives page reloads and browser restarts. ~5-10 MB. Not sent to the server automatically. Good for UI preferences, caches, non-sensitive user data.

sessionStorage is like localStorage but scoped to the tab â€” data clears when the tab closes. Good for short-lived state (a form draft within one session).

Cookies are small (~4 KB), sent with every HTTP request to the matching origin (hence used for auth), and support expiry, HttpOnly, Secure and SameSite flags. Modern web auth typically uses HttpOnly Secure cookies for JWTs so JS cannot read them, mitigating XSS token theft.

None of these are secure against the user â€” for sensitive data, encrypt and store server-side.`,
    hinglish: `Browser me data store karne ke 3 main options hain. Interview me specifically yeh pucha jata hai â€” aur security context me bhi.

**Comparison at a glance:**

| Feature | localStorage | sessionStorage | Cookies |
|---------|-------------|---------------|---------|
| Capacity | ~5-10 MB | ~5-10 MB | ~4 KB |
| Expiry | Never (manual clear) | Tab close pe gone | Configurable |
| Server access | No | No | Yes (automatic) |
| Scope | Per origin | Per tab | Per origin + path |
| API | Sync | Sync | Document.cookie / set-cookie header |

**1. localStorage â€” "permanent" local store:**
Data browser me per-origin store hota hai aur manual clear karne tak persist rehta hai. Browser restart ke baad bhi survive karta hai.

Capacity: ~5-10MB (browser depends).
API:
localStorage.setItem('theme', 'dark');
const theme = localStorage.getItem('theme');
localStorage.removeItem('theme');
localStorage.clear(); // sab delete

Values hamesha strings â€” objects ke liye JSON.stringify/parse:
localStorage.setItem('user', JSON.stringify(user));
const user = JSON.parse(localStorage.getItem('user') || 'null');

**Use cases:**
- UI preferences (theme, language).
- Non-sensitive user data cache.
- Draft forms.
- Feature flags (local overrides).

**Don't store:**
- Passwords, tokens (XSS vulnerable â€” koi bhi JS read kar sakta hai).
- Personal sensitive data (PII).

**2. sessionStorage â€” tab tak hi:**
localStorage jaisa hi API, but data sirf tab tak live hai. Tab close = data gone.
Important: naya tab khola to naya separate sessionStorage milega, same URL ho tab bhi.

**Use cases:**
- Multi-step forms ka draft (user tab band karega to fresh).
- Temporary session state.
- One-time banner dismissals.

**3. Cookies â€” server-side friendly:**
Oldest mechanism. Automatically har request ke saath server jaate hain (matching domain + path).

Set karne ke tareeke:
Client-side (JS):
document.cookie = 'theme=dark; path=/; max-age=86400';

Server-side (HTTP header):
Set-Cookie: session=abc123; HttpOnly; Secure; SameSite=Strict; Max-Age=3600

**Cookie attributes â€” security ka asli khel:**

- **HttpOnly:** JavaScript se access block. document.cookie me yeh cookies dikhti bhi nahi. XSS protection ke liye critical â€” token chura nahi sakte.
- **Secure:** Sirf HTTPS pe transmit. HTTP me send nahi hoti.
- **SameSite=Strict|Lax|None:** CSRF protection.
  - Strict: same-site requests pe hi send.
  - Lax: top-level navigation me cross-site allowed, baaki block.
  - None: cross-site allowed (Secure bhi mandatory).
- **Max-Age / Expires:** Expiry time.
- **Path / Domain:** Scope.

**Auth tokens kyun cookies me rakhte hain:**
- HttpOnly flag se JS se read nahi ho sakti â†’ XSS se token chori impossible.
- Automatic server tak send hoti hai har request pe.
- Secure + SameSite flags se protection layers.
- CSRF protection ke liye SameSite ya CSRF tokens use kiye jaate hain.

Alternative: token localStorage me rakho + har request me manually attach karo (Authorization: Bearer <token>). Common hai but XSS vulnerable â€” koi malicious script localStorage read kar sakta hai.

**Browser storage me aur options:**
- **IndexedDB:** Large structured data (images, files, offline-first apps). Async API, 50MB+ space.
- **Cache API:** Service worker ke saath offline/PWA.
- **Cookies with SameSite=None; Secure:** Cross-site contexts.

**General security points:**
1. Kuch bhi "secure" nahi hai client pe â€” user ya malicious script sab read kar sakta hai (non-HttpOnly cookies, localStorage, sessionStorage sab).
2. Sensitive data server-side rakho. Client ko sirf encrypted tokens ya references.
3. XSS prevention critical hai â€” CSP headers, input sanitization.

**Interview answer:**
"Teenon browser me data store karne ke options hain but alag use cases. localStorage ~5-10MB, never expires, server tak nahi jaata, synchronous â€” UI prefs, non-sensitive cache ke liye. sessionStorage same API but tab tak hi. Cookies chhote (~4KB), har request pe server tak jaate hain automatically, aur HttpOnly, Secure, SameSite flags se auth tokens secure rakhe jaate hain. Modern production me JWT tokens HttpOnly Secure cookies me rakhte hain â€” XSS se token theft prevent karne ke liye. localStorage me sensitive data kabhi mat rakho â€” koi bhi injected script read kar sakta hai."`,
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
    difficulty: 'Medium',
    answer: `A few output-based questions come up often:

1) typeof null â†’ 'object' (historical bug).
2) [] + [] â†’ '' (both coerce to empty strings).
3) [] + {} â†’ '[object Object]'.
4) 0.1 + 0.2 â†’ 0.30000000000000004 (floating-point).
5) NaN === NaN â†’ false; use Number.isNaN or Object.is.
6) 'b' + 'a' + +'a' + 'a' â†’ 'baNaNa'.

These test your understanding of coercion, numbers, and equality more than real-world code quality. In interviews, explain the mechanism â€” type coercion, IEEE-754 floats, NaN semantics â€” not just the memorised answer.`,
    hinglish: `Yeh "trick questions" interview me regular aate hain. Interviewer check karta hai ki aapko JavaScript internals ka mental model clear hai ya sirf ratta maara hai. Isliye har question ka "kyun" explain karo.

**1. typeof null â†’ 'object':**
Yeh JavaScript ki ek famous bug hai, original implementation se chali aayi. null ek primitive hai (object nahi), but typeof 'object' return karta hai.

Kyun hua: Early JS implementation me type-tagging system tha jahan objects ka tag 0 tha, aur null bhi 0 (null pointer). typeof check tag se hota tha, so null 'object' dikhta tha. Fix karne se backwards compatibility break hoti â€” isliye nahi ki.

Sahi check:
value === null  // explicit null check

**2. [] + [] â†’ '':**
Addition operator (+ ) numbers aur strings dono ke liye hai. Jab arrays ke saath use karo:
1. Arrays ko primitive me convert â€” toString() called.
2. [].toString() = '' (empty string).
3. '' + '' = ''.

So output empty string.

**3. [] + {} â†’ '[object Object]':**
1. [] â†’ ''.
2. {} â†’ '[object Object]' (default object toString).
3. '' + '[object Object]' = '[object Object]'.

Tricky part: {} + [] can give 0 in some REPLs â€” kyunki {} ko empty block samjha jata hai start of statement me, aur +[] â†’ 0.

**4. 0.1 + 0.2 â†’ 0.30000000000000004:**
JavaScript (aur almost sab languages) IEEE 754 double-precision floating-point use karti hain. 0.1 aur 0.2 binary me exactly represent nahi ho sakte â€” infinite repeating. Addition me chhoti si error aa jati hai.

Fix:
Math.abs(0.1 + 0.2 - 0.3) < Number.EPSILON // true
// ya
(0.1 + 0.2).toFixed(2) // "0.30"
// ya
Math.round((0.1 + 0.2) * 100) / 100 // 0.3

**5. NaN === NaN â†’ false:**
NaN ("Not a Number") IEEE 754 ka special value hai. Spec kehta hai NaN kabhi kisi se equal nahi, apne aap se bhi nahi.

Check NaN properly:
Number.isNaN(NaN)     // true (modern, strict)
isNaN('abc')          // true but LOOSE (type coerces first)
Object.is(NaN, NaN)   // true

Rule: Number.isNaN prefer karo â€” strict check without coercion.

**6. 'b' + 'a' + +'a' + 'a' â†’ 'baNaNa':**
Breakdown:
- 'b' + 'a' = 'ba' (string concat).
- +'a' â†’ unary plus 'a' ko number me badalne ki koshish â†’ NaN.
- 'ba' + NaN = 'baNaN' (string concat, NaN becomes 'NaN').
- 'baNaN' + 'a' = 'baNaNa'.

Result: 'baNaNa'. Literal banana spelled!

Yeh unary + aur string concat ka classic combo trick.

**7. Aur common tricky outputs:**

**a) 1 + '1' â†’ '11':**
Number + string = string concat. Order matter karta hai â€” '1' + 1 = '11' bhi.

**b) 1 - '1' â†’ 0:**
Minus operator numeric-only â€” string ko number me coerce.

**c) [] == ![] â†’ true:**
- ![] â†’ false (truthy ka opposite).
- [] == false â†’ [] coerce to '' â†’ '' == false â†’ '' coerce to 0 â†’ 0 == false â†’ 0 == 0 â†’ true.

**d) null == undefined â†’ true, null === undefined â†’ false:**
Loose equality me special rule.

**e) '5' - 3 vs '5' + 3:**
'5' - 3 = 2 (number).
'5' + 3 = '53' (string).

**f) typeof NaN â†’ 'number':**
NaN still "number" hai type-wise. "Not a Number" literally mislabel hai.

**g) [1, 2, 3].sort() â†’ [1, 2, 3], but [10, 1, 2].sort() â†’ [1, 10, 2]:**
sort() default string-based hoti hai! Numeric sort ke liye:
arr.sort((a, b) => a - b);

**h) {} + [] in REPL â†’ 0:**
Browser console me {} start of statement â†’ empty block. +[] â†’ +'' â†’ 0. Isliye 0.

Chrome DevTools me parens laga ke test karo:
({} + []) â†’ '[object Object]'

**Interview strategy:**
Agar aisa question aaye, jaldi answer dekho mat bolna. Reasoning bolo:
1. Pehle breakdown: "A plus B".
2. Coercion rules bataao: "Arrays toString karte hain, strings concat karti hain."
3. Final answer.

Rote answer aapko memorizer dikhayega. Reasoning aapko thinker dikhayega.

**Interview answer:**
"Yeh questions JavaScript ke type coercion, IEEE-754 floats, aur NaN semantics ka test karte hain. Jaise typeof null 'object' aata hai â€” JavaScript ki original implementation ki bug, backwards compat ki wajah se fix nahi hui. 0.1 + 0.2 exact 0.3 nahi aata kyunki binary floating-point representation me approximation hoti hai â€” Number.EPSILON se check karna sahi tareeka hai. NaN kisi ke bhi equal nahi, apne aap se bhi â€” Number.isNaN ya Object.is use karo. Main rote answer nahi deta, mechanism explain karta hu â€” coercion, hoisting, event loop â€” kyunki wahi real understanding dikhata hai."`,
    example: `typeof null;                         // 'object'
[] + [];                             // ''
[] + {};                             // '[object Object]'
0.1 + 0.2;                           // 0.30000000000000004
NaN === NaN;                         // false
Number.isNaN(NaN);                   // true
Object.is(NaN, NaN);                 // true`,
  },
  {
    question: "Memory management in JavaScript (garbage collection, memory leaks)",
    difficulty: 'Hard',
    answer: `JavaScript automatically manages memory using a garbage collector. Objects allocated in the heap are freed when no references point to them (reachability-based). V8 uses generational mark-and-sweep â€” young objects die fast (minor GC), long-lived ones graduate to the old generation (major GC). You cannot force GC, but you must avoid leaks: forgotten event listeners that keep DOM nodes alive, intervals or timeouts never cleared, caches that grow without eviction, accidental globals, and closures holding large objects. In React, clean up in useEffect's return; in Node, on process signals. Chrome DevTools Memory tab (heap snapshots, allocation timeline) is the tool to find leaks.`,
    hinglish: `Memory management ka question interview me isliye aata hai kyunki JavaScript me aap manually malloc/free nahi karte, lekin isse yeh matlab nahi ki memory issue hi nahi hogi.

**Background â€” memory kaha allocate hoti hai:**
JavaScript ki memory do areas me divide hoti hai:
1. **Stack:** Primitive values (number, boolean, string reference, null, undefined) aur function call frames. Fast, limited size.
2. **Heap:** Objects, arrays, functions, closures. Dynamic size, yahi par garbage collection chalti hai.

\\\`\\\`\\\`js
const user = { name: 'Rahul', age: 25 };
\\\`\\\`\\\`
Yahan \\\`user\\\` variable stack me, lekin \\\`{ name, age }\\\` object heap me allocate hota hai. Variable sirf ek reference (pointer) hold karta hai.

**Garbage Collection kaise kaam karti hai:**
Modern engines (V8, SpiderMonkey) **reachability-based GC** use karte hain:
- "Roots" se start hota hai â€” global scope, currently executing stack, active closures.
- Jo bhi object roots se reach ho sakta hai (chain of references), **alive**.
- Jo nahi reach ho sakta, **unreachable** â€” GC free kar degi.

V8 specifically **generational mark-and-sweep** use karta hai:
- **Young generation:** naye objects. Jaldi marte hain. Minor GC fast chalti hai.
- **Old generation:** 2 cycles survive karne wale. Major GC slow, kam chalti hai.
- **Mark phase:** roots se traverse karke live objects mark karo. **Sweep phase:** unmarked free karo.

**Common memory leaks jo interview me pucchte hain:**

**1. Event listeners na hatana:**
\\\`\\\`\\\`js
const btn = document.getElementById('x');
btn.addEventListener('click', handleClick);
// agar DOM se btn hata diya but listener attached raha -> leak
\\\`\\\`\\\`
Fix: \\\`removeEventListener\\\`, ya \\\`AbortController\\\` use karo.

**2. setInterval / setTimeout clear na karna:**
\\\`\\\`\\\`js
setInterval(() => poll(), 1000);
// component unmount hone par bhi chalta rehta hai
\\\`\\\`\\\`
Fix: \\\`clearInterval\\\` / \\\`clearTimeout\\\`.

**3. Closures me bade objects:**
\\\`\\\`\\\`js
function wrapper() {
  const bigData = new Array(1000000).fill(0);
  return () => bigData.length; // inner fn bigData use kar raha -> alive rahega
}
\\\`\\\`\\\`

**4. Global variables (galti se):**
\\\`\\\`\\\`js
function foo() {
  name = 'leak'; // var/let/const nahi -> window.name ban gaya
}
\\\`\\\`\\\`
Fix: \\\`'use strict'\\\` top par.

**5. Cache me unbounded growth:**
\\\`\\\`\\\`js
const cache = {};
function get(key) {
  if (!cache[key]) cache[key] = fetchData(key);
  return cache[key];
}
// cache kabhi khali nahi hoti
\\\`\\\`\\\`
Fix: LRU cache, WeakMap, ya size limit.

**6. Detached DOM nodes:**
\\\`\\\`\\\`js
let node = document.getElementById('x');
document.body.removeChild(node);
// node variable abhi bhi reference hold kar raha hai
\\\`\\\`\\\`
Fix: \\\`node = null\\\`.

**React / Node specific:**
- React: \\\`useEffect\\\` cleanup function return karo â€” listeners, subscriptions, timers clear karo.
- Node: \\\`process.on('SIGTERM')\\\` me cleanup, DB connections close karo.

**Leaks kaise dhundhe â€” Chrome DevTools:**
1. Memory tab kholo.
2. Heap snapshot lo (baseline).
3. Suspected action karo (modal open/close, route change).
4. Doosra snapshot lo.
5. Comparison me "Detached DOM" ya growing arrays dekho.
6. Performance tab me memory timeline â€” sawtooth pattern normal (GC chalti hai), baseline upar chadhna = leak.

**WeakMap / WeakSet:**
Normal Map ki keys strong references â€” key object GC nahi hoga jab tak Map me hai. WeakMap ki keys weak references â€” kahi aur se reach nahi ho raha, GC kar degi. Perfect for per-object metadata.

\\\`\\\`\\\`js
const metadata = new WeakMap();
let user = { id: 1 };
metadata.set(user, { lastSeen: Date.now() });
user = null; // user GC-eligible, metadata bhi auto-remove
\\\`\\\`\\\`

**Interview answer:**
"JavaScript V8 generational mark-and-sweep GC use karta hai. Objects heap me allocate hote hain aur jab roots se koi reach nahi kar sakta, free ho jate hain. Main common leaks ka dhyan rakhta hu: event listeners jo remove nahi kiye, timers jo clear nahi kiye, caches jo unbounded grow karte hain. React me useEffect cleanup, long-lived maps me WeakMap ya LRU. Debug karne ke liye Chrome DevTools me heap snapshots compare karta hu."`,
    example: `// Leak: timer not cleared
function startPolling() {
  const id = setInterval(() => fetch('/api/data'), 1000);
  // no way to stop -> leak after unmount
}

// Fix: return cleanup
function startPollingSafe() {
  const id = setInterval(() => fetch('/api/data'), 1000);
  return () => clearInterval(id);
}

// React cleanup
useEffect(() => {
  const handler = () => console.log('resize');
  window.addEventListener('resize', handler);
  return () => window.removeEventListener('resize', handler);
}, []);

// WeakMap for object metadata
const cache = new WeakMap();
function getUserMeta(user) {
  if (!cache.has(user)) cache.set(user, { ts: Date.now() });
  return cache.get(user);
}
// When 'user' is GC'd, its cache entry is auto-removed`,
  },
  {
    question: "Pagination in JavaScript (frontend aur backend both)",
    difficulty: 'Medium',
    answer: `Pagination means dividing a large dataset into smaller chunks (pages) so the UI loads fast and the server does less work per request. Two main strategies: (1) offset/limit â€” SELECT * LIMIT 10 OFFSET 20 for page 3 of 10 items; simple, but slow on huge tables and can show duplicates if data shifts. (2) cursor-based â€” pass the id or timestamp of the last item seen; stable, scales, used by Twitter/GitHub APIs. On the frontend you typically show numbered page controls or "Load more" / infinite scroll. Key concerns: show total count or just hasMore, handle rapid clicks (debounce, race protection with AbortController or a request id), preserve scroll position on back, and avoid re-fetching cached pages. For client-side arrays of known size, slice(start, end) does the job.`,
    hinglish: `Pagination ka question dono taraf se poochte hain â€” logic (algorithm) aur UX. Interview me yeh batana hota hai ki aap choti rows bhi aur million rows bhi handle kar sakte ho.

**Background â€” pagination kyun chahiye:**
Maan lo database me 1 lakh users hain aur aap sab ek sath frontend par dikhao:
- Server se 1 lakh rows query karna slow + memory heavy.
- Network par bada payload bhejna slow + user ka data kharch.
- Browser me 1 lakh DOM nodes render karna â€” page hang ho jayega.

Solution: ek page par 10-50 items dikhao, user scroll/click kare to agla page lao.

**Approach 1 â€” Offset / Limit (classic):**
Backend side:
\\\`\\\`\\\`sql
SELECT * FROM users ORDER BY id LIMIT 10 OFFSET 20;
\\\`\\\`\\\`
Matlab: 21st se 30th row do.

Frontend side:
\\\`\\\`\\\`js
async function loadPage(pageNum, pageSize = 10) {
  const offset = (pageNum - 1) * pageSize;
  const res = await fetch(\\\`/api/users?offset=\\\${offset}&limit=\\\${pageSize}\\\`);
  return res.json();
}
\\\`\\\`\\\`

**Pros:** simple, aap total count le sakte ho, page numbers dikha sakte ho ("Page 3 of 50").
**Cons:**
- Deep offsets slow â€” database ko 10,000 rows skip karni padti hain OFFSET 10000 me.
- Data shift ho raha ho (naya user add hua): same offset par pehle wala user ab appear hoga ya skip ho jayega (duplicate / miss bug).

**Approach 2 â€” Cursor-based (modern):**
Last item ka id ya timestamp cursor banao:
\\\`\\\`\\\`js
async function loadMore(lastId) {
  const res = await fetch(\\\`/api/users?after=\\\${lastId}&limit=10\\\`);
  return res.json(); // returns { items, nextCursor }
}
\\\`\\\`\\\`
Backend:
\\\`\\\`\\\`sql
SELECT * FROM users WHERE id > :after ORDER BY id LIMIT 10;
\\\`\\\`\\\`

**Pros:** fast on huge tables (index seek, no skip), stable even with inserts/deletes.
**Cons:** total count batana hard, "jump to page 50" possible nahi, sirf next/prev.

**Twitter, Facebook, GitHub, Firestore sab cursor-based use karte hain.**

**Frontend UI patterns:**

**1. Numbered pagination controls:**
\\\`\\\`\\\`jsx
<div>
  <button onClick={() => setPage(p => p - 1)} disabled={page === 1}>Prev</button>
  <span>Page {page} of {totalPages}</span>
  <button onClick={() => setPage(p => p + 1)} disabled={page === totalPages}>Next</button>
</div>
\\\`\\\`\\\`

**2. Load More button:**
\\\`\\\`\\\`jsx
<ul>{items.map(i => <li key={i.id}>{i.name}</li>)}</ul>
{hasMore && <button onClick={loadMore}>Load More</button>}
\\\`\\\`\\\`

**3. Infinite scroll:**
IntersectionObserver se bottom sentinel element observe karo:
\\\`\\\`\\\`js
const observer = new IntersectionObserver(([entry]) => {
  if (entry.isIntersecting) loadMore();
});
observer.observe(sentinelRef.current);
\\\`\\\`\\\`

**Client-side pagination (data already in memory):**
Agar array chota hai (200 items), server call ki zarurat nahi:
\\\`\\\`\\\`js
const PAGE_SIZE = 10;
const start = (page - 1) * PAGE_SIZE;
const pageItems = allItems.slice(start, start + PAGE_SIZE);
\\\`\\\`\\\`

**Common gotchas:**

**1. Rapid clicks race condition:**
User fast Next-Next-Next karta hai. Request 1 ka response Request 3 ke baad aa sakta hai â€” purana data naye ko overwrite kar dega. Fix:
\\\`\\\`\\\`js
const controller = useRef();
async function loadPage(p) {
  controller.current?.abort();
  controller.current = new AbortController();
  const res = await fetch(url, { signal: controller.current.signal });
  // ...
}
\\\`\\\`\\\`

**2. Scroll position lost on back:**
User page 5 pe tha, detail me gaya, back aaya â€” list top se start. Fix: scroll position ko sessionStorage me save karo ya router state me.

**3. Caching previous pages:**
User page 2 â†’ 3 â†’ 2: page 2 dubara fetch? Cache karo:
\\\`\\\`\\\`js
const cache = new Map();
async function get(page) {
  if (cache.has(page)) return cache.get(page);
  const data = await fetch(\\\`?page=\\\${page}\\\`).then(r => r.json());
  cache.set(page, data);
  return data;
}
\\\`\\\`\\\`

**4. Search + pagination:**
Search query change par page 1 par reset karo, warna user page 5 par "John" search karega aur empty results dikhenge.

**Interview answer:**
"Main pagination ka strategy data size par decide karta hu. Chote datasets (100-500 items) client side me slice karta hu. Medium (thousands) me offset/limit with numbered pages. Huge (millions, feeds, chat history) me cursor-based pagination â€” last seen id pass karke stable results milte hain aur database index seek karti hai, skip nahi. UI side par main rapid click race condition ke liye AbortController use karta hu, aur list screens par scroll position preserve karta hu. Infinite scroll ke liye IntersectionObserver zyada efficient hai scroll event listener se."`,
    example: `// Client-side slice pagination
const PAGE_SIZE = 10;
function getPage(items, page) {
  const start = (page - 1) * PAGE_SIZE;
  return items.slice(start, start + PAGE_SIZE);
}

// Server-side offset/limit with race protection
function usePagedUsers() {
  const [page, setPage] = useState(1);
  const [data, setData] = useState([]);
  const ctrl = useRef();

  useEffect(() => {
    ctrl.current?.abort();
    ctrl.current = new AbortController();
    fetch(\`/api/users?offset=\${(page-1)*10}&limit=10\`, { signal: ctrl.current.signal })
      .then(r => r.json())
      .then(setData)
      .catch(e => { if (e.name !== 'AbortError') console.error(e); });
  }, [page]);

  return { data, page, setPage };
}

// Cursor-based "Load more"
async function loadMore(lastId) {
  const res = await fetch(\`/api/feed?after=\${lastId ?? ''}&limit=20\`);
  const { items, nextCursor, hasMore } = await res.json();
  return { items, nextCursor, hasMore };
}`,
  },
  {
    question: "Primitives vs reference types in JavaScript",
    difficulty: 'Medium',
    answer: `JavaScript has seven primitives â€” string, number, boolean, null, undefined, symbol, bigint â€” and everything else (objects, arrays, functions, dates, maps, sets) is a reference type. Primitives are stored by value: assigning or passing them copies the value. Reference types are stored on the heap and the variable holds a pointer; assignment copies the pointer, not the data, so two variables can point to the same object and mutations affect both. === on primitives compares values; on objects/arrays it compares references â€” two separate {a:1} literals are not === even if contents match. This is why shallow/deep copy, immutability, and shallow comparison all come up right after this question.`,
    hinglish: `Yeh fundamental question hai aur baaki concepts (closures, mutation bugs, shallow copy, React re-renders) ki foundation hai.

**Seven primitives:**
1. **string** â€” \\\`'hello'\\\`
2. **number** â€” \\\`42\\\`, \\\`3.14\\\`
3. **boolean** â€” \\\`true\\\`, \\\`false\\\`
4. **null** â€” explicit "no value"
5. **undefined** â€” "not assigned"
6. **symbol** â€” unique id (ES6)
7. **bigint** â€” bade integers (ES2020), \\\`123n\\\`

**Reference types (sab objects):**
- Object: \\\`{}\\\`
- Array: \\\`[]\\\`
- Function: \\\`function(){}\\\`
- Date, Map, Set, RegExp, Error, Promise, class instances â€” sab objects.

**Storage difference:**

Primitives ki value directly stack me rakhi jaati hai (ya engine optimize kare to):
\\\`\\\`\\\`js
let a = 10;
let b = a;    // b me 10 copy ho gaya
b = 20;
console.log(a); // 10 â€” a untouched
\\\`\\\`\\\`

References: variable sirf pointer rakhta hai, actual object heap me hai:
\\\`\\\`\\\`js
let x = { n: 10 };
let y = x;     // y ko same pointer mila
y.n = 20;
console.log(x.n); // 20 â€” same object!
\\\`\\\`\\\`

**Function parameters same rule follow karte hain:**
\\\`\\\`\\\`js
function changePrim(v) { v = 100; }
function changeObj(o) { o.val = 100; }

let n = 5, obj = { val: 5 };
changePrim(n);     console.log(n);     // 5
changeObj(obj);    console.log(obj.val); // 100
\\\`\\\`\\\`

Primitive pass by value, object pass by reference (technically "pass by sharing").

**Equality comparison:**
\\\`\\\`\\\`js
1 === 1;                    // true (same value)
'a' === 'a';                // true
{} === {};                  // false (different references!)
[1,2] === [1,2];            // false
const o = {}; o === o;      // true (same reference)
\\\`\\\`\\\`

Yeh major gotcha hai â€” React me dependency arrays ya useMemo me reference equality kaam karta hai. Isi liye new object/array har render par naya reference ban jata hai aur children unnecessarily re-render hote hain.

**Spread operator primitive vs reference behaviour:**
\\\`\\\`\\\`js
const arr1 = [1, 2];
const arr2 = [...arr1];   // shallow copy â€” top-level values naye
arr2.push(3);
console.log(arr1);        // [1, 2] (unaffected)

const obj1 = { nested: { x: 1 } };
const obj2 = { ...obj1 };
obj2.nested.x = 99;
console.log(obj1.nested.x); // 99 â€” nested still shared!
\\\`\\\`\\\`

Isiliye deep copy ki zarurat padti hai: \\\`structuredClone(obj)\\\` ya libraries jaise lodash cloneDeep.

**typeof returns:**
\\\`\\\`\\\`js
typeof 'hi';          // 'string'
typeof 42;            // 'number'
typeof true;          // 'boolean'
typeof undefined;     // 'undefined'
typeof null;          // 'object' â† legendary JS bug
typeof Symbol();      // 'symbol'
typeof 10n;           // 'bigint'
typeof {};            // 'object'
typeof [];            // 'object'
typeof function(){};  // 'function'
\\\`\\\`\\\`

**Array check karne ka proper way:**
\\\`\\\`\\\`js
Array.isArray([]);    // true
typeof [];            // 'object' â€” don't rely on this
\\\`\\\`\\\`

**Interview answer:**
"JavaScript me saat primitive types hain â€” string, number, boolean, null, undefined, symbol, bigint â€” aur baaki sab reference types hain (objects, arrays, functions). Primitives value se copy hote hain, references pointer se. Isiliye do alag object literals \\\`{a:1} === {a:1}\\\` false aati hai â€” contents same lekin references alag. Function arguments me primitives safe hote hain (inside modification outside visible nahi), lekin objects pass hote hain pass-by-sharing se â€” inside mutation caller ko bhi dikhti hai. Yahi concept React me reference equality, shallow copy, aur immutability ka base hai."`,
    example: `// Value copy vs reference copy
let a = 10;
let b = a; b = 20;
console.log(a, b);         // 10 20

let x = { n: 10 };
let y = x; y.n = 20;
console.log(x.n, y.n);     // 20 20 â€” same object

// Equality
console.log(1 === 1);              // true
console.log({} === {});            // false
const r = {};
console.log(r === r);              // true

// Function args
function tweak(obj, num) {
  obj.val = 999;
  num = 999;
}
const o = { val: 1 };
let n = 1;
tweak(o, n);
console.log(o.val, n);     // 999 1`,
  },
  {
    question: "Arrow functions vs regular functions â€” key differences",
    difficulty: 'Easy',
    answer: `Arrow functions differ from regular functions in five main ways: (1) no own this â€” they capture this lexically from the enclosing scope, which is why arrow is the default inside React handlers and class methods; (2) no arguments object â€” use rest parameters (...args) instead; (3) cannot be used as constructors with new â€” no [[Construct]] internal slot; (4) no prototype property; (5) shorter syntax, implicit return for single expressions. Regular functions have their own this that is bound by how they are called (method, standalone, new, bind/call/apply). Use arrow for callbacks that need surrounding this; use regular (or methods) for object methods that should use the caller as this, for constructors, and for generators (function* cannot be arrow).`,
    hinglish: `Arrow functions ES6 me aaye aur ek major reason the \\\`this\\\` ki headache kam karna â€” lekin isse pehle samajh lo ki regular functions kyun confusing the.

**Problem â€” regular function me this:**
\\\`\\\`\\\`js
const obj = {
  name: 'Rahul',
  greet: function() {
    setTimeout(function() {
      console.log(this.name); // undefined! (strict) ya window.name
    }, 100);
  }
};
obj.greet();
\\\`\\\`\\\`
\\\`setTimeout\\\` ne \\\`function\\\` ko plain call kiya, to iska \\\`this\\\` object nahi raha. Pehle log \\\`var self = this;\\\` karte the ya \\\`.bind(this)\\\` use karte the.

**Arrow function solution:**
\\\`\\\`\\\`js
const obj = {
  name: 'Rahul',
  greet: function() {
    setTimeout(() => {
      console.log(this.name); // 'Rahul' â€” lexical this
    }, 100);
  }
};
\\\`\\\`\\\`
Arrow function apna \\\`this\\\` nahi banata, outer scope ka use karta hai.

**Full difference list:**

**1. this binding:**
- Regular: call-site decides. Method call = object, plain = undefined (strict) / global, new = instance, bind = fixed.
- Arrow: lexical â€” surrounding scope ka this permanent.

**2. arguments object:**
\\\`\\\`\\\`js
function reg() { console.log(arguments); } // works
const arr = () => { console.log(arguments); }; // ReferenceError (module) ya outer arguments
\\\`\\\`\\\`
Arrow me rest parameters use karo:
\\\`\\\`\\\`js
const arr = (...args) => console.log(args);
\\\`\\\`\\\`

**3. Constructor:**
\\\`\\\`\\\`js
function Person(name) { this.name = name; }
new Person('A'); // works

const PersonArr = (name) => { this.name = name; };
new PersonArr('A'); // TypeError: PersonArr is not a constructor
\\\`\\\`\\\`

**4. prototype property:**
\\\`\\\`\\\`js
function reg() {}
reg.prototype; // {} exists

const arr = () => {};
arr.prototype; // undefined
\\\`\\\`\\\`

**5. Syntax:**
\\\`\\\`\\\`js
// Single expression -> implicit return
const sq = x => x * x;

// Multi-line -> need {} aur explicit return
const add = (a, b) => {
  const sum = a + b;
  return sum;
};

// Returning object literal -> wrap in ()
const makeObj = (id) => ({ id, ts: Date.now() });
\\\`\\\`\\\`

**6. Generators banne ka option nahi:**
\\\`\\\`\\\`js
function* gen() { yield 1; } // valid
const gen = *() => { yield 1; }; // syntax error
\\\`\\\`\\\`

**7. Hoisting:**
- Regular function declarations fully hoisted (call before definition OK).
- Arrow (const/let assigned) temporal dead zone me â€” before definition call -> ReferenceError.

**Kab regular use karo:**
- Object methods jahan \\\`this\\\` object hona chahiye.
- Constructors (ya classes use karo).
- Prototype methods.
- Generator functions.
- Jab \\\`arguments\\\` object chahiye (rare).

**Kab arrow use karo:**
- Callbacks jo surrounding \\\`this\\\` chahte hain (React handlers, setTimeout, array methods).
- Short utility functions: \\\`arr.map(x => x * 2)\\\`.
- Functional composition.
- React functional components me event handlers.

**React example:**
\\\`\\\`\\\`jsx
class Counter extends React.Component {
  state = { count: 0 };
  // Arrow -> this = instance automatically, no bind needed
  increment = () => this.setState(s => ({ count: s.count + 1 }));
  render() {
    return <button onClick={this.increment}>+</button>;
  }
}
\\\`\\\`\\\`

**Interview answer:**
"Arrow functions regular se paanch jagah alag hain â€” apna this nahi, apna arguments nahi, new ke saath constructor nahi, prototype property nahi, aur shorter syntax with implicit return. Sabse important this ka difference hai â€” arrow lexically capture karta hai outer scope se, regular call-site par decide hota hai. Isi liye arrow callbacks ke liye perfect hai (map, setTimeout, event handlers) aur object methods / constructors ke liye regular ya method shorthand use karte hain."`,
    example: `// this behaviour
const obj = {
  val: 42,
  regular: function() { return this.val; },
  arrow: () => this && this.val,
};
console.log(obj.regular());  // 42
console.log(obj.arrow());    // undefined (outer this)

// arguments
function reg() { return arguments.length; }
const arr = (...args) => args.length;
console.log(reg(1,2,3));   // 3
console.log(arr(1,2,3));   // 3

// Constructor
function Dog(n) { this.n = n; }
new Dog('Rex');            // OK
const DogArr = (n) => { this.n = n; };
// new DogArr('Rex');      // TypeError

// Short syntax
const double = x => x * 2;
const sum = (a, b) => a + b;
const toObj = (id) => ({ id });`,
  },
  {
    question: "Template literals vs string concatenation",
    difficulty: 'Easy',
    answer: `Template literals use backticks and let you embed expressions with \${expr} and write multi-line strings naturally. They solve three problems with + concatenation: readability (one string vs many + joins), multi-line support (no \\n and + at every newline), and expression embedding (any JS expression, not just variables, can go inside \${}). Template literals also power tagged templates â€” a function processes the parts before returning the final string, which is how libraries like styled-components or SQL tag libraries work. For simple string joining they are just nicer syntax; for dynamic SQL or HTML you still need escaping â€” a template literal does not sanitize anything.`,
    hinglish: `Template literals ES6 me aaye aur ab pretty much standard hain. Interview me kyun poochhte hain: syntax to simple hai, lekin tagged templates aur escaping ki samajh test karte hain.

**Pre-ES6 ka dard (string concatenation):**
\\\`\\\`\\\`js
const name = 'Rahul';
const age = 25;
const msg = 'Hi ' + name + ', aap ' + age + ' saal ke hain.\\\\n' +
            'Welcome!';
\\\`\\\`\\\`
+ ka chain ugly, multi-line ke liye \\\\n manually, aur quotes escape karne me galti ho sakti hai.

**Template literal with backticks:**
\\\`\\\`\\\`js
const msg = \\\`Hi \\\${name}, aap \\\${age} saal ke hain.
Welcome!\\\`;
\\\`\\\`\\\`
Readable, multi-line bina \\\\n, aur expressions directly embed.

**Expression embedding â€” koi bhi JS expression:**
\\\`\\\`\\\`js
const items = ['a', 'b', 'c'];
const s = \\\`Count: \\\${items.length}, first: \\\${items[0].toUpperCase()}\\\`;
// Count: 3, first: A

const price = 100;
const total = \\\`Total: \\\$\\\${(price * 1.18).toFixed(2)}\\\`;
// Total: $118.00

const user = { name: 'Rahul' };
const g = \\\`Hello \\\${user?.name ?? 'Guest'}\\\`;
\\\`\\\`\\\`

**Multi-line strings naturally:**
\\\`\\\`\\\`js
const html = \\\`
  <div class="card">
    <h2>\\\${title}</h2>
    <p>\\\${description}</p>
  </div>
\\\`;
\\\`\\\`\\\`

**Tagged templates â€” advanced:**
Ek function template literal ke parts process kar sakta hai:
\\\`\\\`\\\`js
function highlight(strings, ...values) {
  return strings.reduce((acc, str, i) => {
    const val = values[i] !== undefined ? \\\`<b>\\\${values[i]}</b>\\\` : '';
    return acc + str + val;
  }, '');
}

const name = 'Rahul', score = 95;
const out = highlight\\\`Hello \\\${name}, score: \\\${score}\\\`;
// "Hello <b>Rahul</b>, score: <b>95</b>"
\\\`\\\`\\\`

Tagged templates ka real use:
- **styled-components:** \\\`styled.div\\\\\\\`color: red;\\\\\\\`\\\`
- **SQL safe query builders:** values ko parameterized query me daalna
- **GraphQL queries:** \\\`gql\\\\\\\`query {...}\\\\\\\`\\\`
- **Internationalization:** translations with interpolation

**Gotcha â€” escaping still needed:**
Template literal automatically escape nahi karta:
\\\`\\\`\\\`js
const userInput = '<script>alert(1)</script>';
const html = \\\`<div>\\\${userInput}</div>\\\`;
element.innerHTML = html; // XSS!
\\\`\\\`\\\`
Fix: textContent use karo, ya sanitize library.

**Backticks escape karna:**
Agar backtick andar chahiye:
\\\`\\\`\\\`js
const s = \\\`This has a \\\\\\\` backtick inside\\\`;
\\\`\\\`\\\`

**\\\${ escape karna:**
\\\`\\\`\\\`js
const s = \\\`Not interpolated: \\\\\\\${name}\\\`;
// "Not interpolated: \\\${name}"
\\\`\\\`\\\`

**Interview answer:**
"Template literals backtick syntax me hote hain aur string concatenation se teen main problems solve karte hain â€” expression embedding \\\${} ke saath, multi-line without \\\\n, aur cleaner readability. Simple interpolation ke alawa tagged templates powerful hain â€” ek function strings aur values ko process kar sakta hai, jo styled-components, SQL builders, aur GraphQL me use hoti hai. Ek baat dhyan rakhna â€” template literal automatic escaping nahi karti, HTML me daalte waqt XSS risk abhi bhi hai."`,
    example: `// Basic interpolation
const name = 'Rahul';
console.log(\`Hello \${name}\`);

// Expressions
const a = 5, b = 10;
console.log(\`Sum: \${a + b}, Max: \${Math.max(a, b)}\`);

// Multi-line
const html = \`
  <ul>
    \${items.map(i => \`<li>\${i}</li>\`).join('')}
  </ul>
\`;

// Tagged template
function sql(strings, ...values) {
  return {
    text: strings.reduce((acc, s, i) => acc + s + (i < values.length ? \`$\${i+1}\` : ''), ''),
    values,
  };
}
const id = 5;
const q = sql\`SELECT * FROM users WHERE id = \${id}\`;
// { text: 'SELECT * FROM users WHERE id = $1', values: [5] }`,
  },
  {
    question: "Default parameters in functions",
    difficulty: 'Medium',
    answer: `Default parameters give a fallback value when an argument is undefined (not null, not 0, not '' â€” only undefined). Before ES6 you wrote x = x || 10, which broke for legit falsy inputs (0, '', false). Default params only apply when the argument is literally omitted or passed as undefined; passing null uses null as the value. Defaults can be any expression â€” other parameters, function calls, destructured properties â€” and they are evaluated per call, not once at definition. This matters for object defaults: const f = (opts = {}) creates a fresh {} every call, avoiding shared-state bugs.`,
    hinglish: `Default parameters chota lagta hai lekin interview me isliye poochhte hain ki edge cases (null vs undefined, order of evaluation) samjhte hain ya nahi.

**Pre-ES6 way â€” hacky:**
\\\`\\\`\\\`js
function greet(name) {
  name = name || 'Guest';
  console.log('Hello ' + name);
}
greet();           // "Hello Guest"
greet('');         // "Hello Guest" â† BUG! empty string valid input tha
greet(0);          // "Hello 0" would be wrong if 0 was legit
\\\`\\\`\\\`
\\\`||\\\` sab falsy values (0, '', false, null) ko replace karta hai. Ye wrong hai jab falsy legitimate input ho sakta hai.

**ES6 default parameters:**
\\\`\\\`\\\`js
function greet(name = 'Guest') {
  console.log('Hello ' + name);
}
greet();              // "Hello Guest"
greet(undefined);     // "Hello Guest" (same as omitted)
greet(null);          // "Hello null" â† null is valid value, no default
greet('');            // "Hello " â† empty string respected
greet(0);             // "Hello 0" â† 0 respected
\\\`\\\`\\\`

**Rule:** default sirf undefined ke liye apply hota hai â€” null, 0, '', false pass hoe to wahi use honge.

**Default expression any JS expression:**
\\\`\\\`\\\`js
function timestamp(t = Date.now()) {
  return t;
}
timestamp();  // current time, evaluated per call
\\\`\\\`\\\`

**Earlier params ko use kar sakte hain:**
\\\`\\\`\\\`js
function makeUser(name, email = \\\`\\\${name}@example.com\\\`) {
  return { name, email };
}
makeUser('rahul'); // { name: 'rahul', email: 'rahul@example.com' }
\\\`\\\`\\\`

**Lekin reverse nahi â€” TDZ error:**
\\\`\\\`\\\`js
function bad(a = b, b = 10) { } // ReferenceError: Cannot access 'b' before initialization
\\\`\\\`\\\`

**Object destructuring + defaults â€” super powerful:**
\\\`\\\`\\\`js
function createUser({ name = 'Anon', role = 'user' } = {}) {
  return { name, role };
}
createUser();                   // { name: 'Anon', role: 'user' }
createUser({ name: 'Rahul' });  // { name: 'Rahul', role: 'user' }
createUser({ role: 'admin' });  // { name: 'Anon', role: 'admin' }
\\\`\\\`\\\`
Note \\\`= {}\\\` at end â€” agar caller kuch pass na kare, destructuring empty object pe chale, koi TypeError nahi.

**Shared mutable default â€” har call fresh:**
Python me ye bug hota hai (default list shared across calls), JavaScript me nahi:
\\\`\\\`\\\`js
function add(item, list = []) {
  list.push(item);
  return list;
}
add(1); // [1]
add(2); // [2] â€” fresh array har call
\\\`\\\`\\\`

**arguments object â€” defaults ignore karta hai:**
\\\`\\\`\\\`js
function f(a, b = 10) {
  console.log(arguments.length);
}
f(1);      // 1 (default fill nahi hoti arguments me)
f(1, 20);  // 2
\\\`\\\`\\\`

**length property â€” defaults count nahi hote:**
\\\`\\\`\\\`js
function f(a, b, c = 1) { }
f.length; // 2 (c is excluded because it has default)
\\\`\\\`\\\`

**Interview answer:**
"Default parameters sirf undefined ke case me apply hote hain â€” null, 0, '', false pass kiye to wahi use honge. Pre-ES6 me \\\`x = x || default\\\` common pattern tha lekin ye saari falsy values ko replace kar deta tha, legitimate 0 ya empty string ke saath bug deta tha. Default expression any JS expression ho sakta hai â€” function calls, earlier params, destructuring defaults. React ya Node me main object parameter + destructuring + default commonly use karta hu â€” caller ko partial options pass karne ki flexibility deta hai aur missing keys safe fallback."`,
    example: `// Basic default
function greet(name = 'Guest') { return \`Hi \${name}\`; }
greet();            // "Hi Guest"
greet(undefined);   // "Hi Guest"
greet(null);        // "Hi null"
greet('');          // "Hi "

// Expression as default
function stamp(t = Date.now(), id = Math.random()) { return { t, id }; }

// Use earlier param
function user(name, email = \`\${name}@site.com\`) { return { name, email }; }

// Object destructure with default
function config({ port = 3000, host = 'localhost' } = {}) {
  return \`\${host}:\${port}\`;
}
config();                 // "localhost:3000"
config({ port: 4000 });   // "localhost:4000"`,
  },

  {
    question: "Truthy aur falsy values in JavaScript",
    difficulty: 'Medium',
    answer: `Six values are falsy: false, 0 (and -0, 0n), '' (empty string), null, undefined, NaN. Everything else is truthy â€” including '0' (string zero), '  ' (whitespace), [] (empty array), {} (empty object), and functions. Conditionals (if, while, ternary) coerce their argument to boolean using these rules. The tricky bits: empty array/object are truthy (they are objects), but their length/key count is zero, so array.length or Object.keys(obj).length are better checks. Use explicit checks like value != null for "not null or undefined", or value === '' for empty string, when || would mis-handle a legit falsy value.`,
    hinglish: `Interview me yeh mostly tricky output questions ke through test hota hai â€” jaise \\\`if ([])\\\` kya karta hai, ya \\\`'0'\\\` truthy hai kya.

**6 falsy values â€” yaad rakho:**
1. \\\`false\\\`
2. \\\`0\\\`, \\\`-0\\\`, \\\`0n\\\` (BigInt zero)
3. \\\`''\\\` (empty string)
4. \\\`null\\\`
5. \\\`undefined\\\`
6. \\\`NaN\\\`

**Baaki sab truthy** â€” including:
- \\\`'0'\\\` (string zero) â€” truthy!
- \\\`' '\\\` (whitespace) â€” truthy
- \\\`[]\\\` (empty array) â€” truthy (it's an object)
- \\\`{}\\\` (empty object) â€” truthy
- \\\`function(){}\\\` â€” truthy
- \\\`new Boolean(false)\\\` â€” truthy (wrapper object)
- \\\`Infinity\\\`, \\\`-Infinity\\\` â€” truthy

**Conditionals internally Boolean() call karte hain:**
\\\`\\\`\\\`js
if (value) { } // same as if (Boolean(value))
\\\`\\\`\\\`

**Common tricky outputs:**
\\\`\\\`\\\`js
if ('0') console.log('truthy');        // prints (string '0' truthy)
if (0) console.log('truthy');          // doesn't print
if ([]) console.log('truthy');         // prints
if ({}) console.log('truthy');         // prints
if (null) console.log('truthy');       // doesn't print
if (NaN) console.log('truthy');        // doesn't print
if ('false') console.log('truthy');    // prints (non-empty string)
\\\`\\\`\\\`

**Logical operators return original value, not boolean:**
\\\`\\\`\\\`js
'hello' || 'world';   // 'hello' (first truthy)
'' || 'world';        // 'world' (first was falsy)
'hello' && 'world';   // 'world' (both truthy, returns last)
null && 'world';      // null (first falsy, short-circuit)
\\\`\\\`\\\`

**Common bug â€” empty array check:**
\\\`\\\`\\\`js
const items = [];
if (!items) { ... }         // never true â€” [] is truthy!
if (items.length === 0) ... // correct
if (!items.length) ...      // works too
\\\`\\\`\\\`

**Common bug â€” number zero vs empty:**
\\\`\\\`\\\`js
function display(count) {
  return count || 'none';
}
display(0);     // 'none' â† BUG! 0 is valid count
display(null);  // 'none' â† correct
\\\`\\\`\\\`
Fix nullish coalescing:
\\\`\\\`\\\`js
return count ?? 'none';
// 0 -> 0, null -> 'none', undefined -> 'none'
\\\`\\\`\\\`

**Explicit checks (production-safe):**
\\\`\\\`\\\`js
value === undefined                  // only undefined
value === null                       // only null
value == null                        // null OR undefined (one of few OK uses of ==)
typeof value === 'string'            // specifically string
Array.isArray(value) && value.length // non-empty array
\\\`\\\`\\\`

**Double negation (!!) â€” convert to real boolean:**
\\\`\\\`\\\`js
Boolean(0);   // false
!!0;          // false (same, shorter)
!!'hi';       // true
!!null;       // false

const hasUser = !!user; // normalize to boolean
\\\`\\\`\\\`

**Interview answer:**
"JavaScript me 6 falsy values hain â€” false, 0, empty string, null, undefined, NaN. Baaki sab truthy including empty array aur empty object (jo objects hain to truthy count hote hain, length check karna padta hai). Main \\\`||\\\` istemal karne se pehle socho ki falsy legitimate value ho sakti hai kya â€” agar haan, \\\`??\\\` (nullish coalescing) use karo jo sirf null/undefined par fallback deta hai. \\\`!!\\\` double negation se kisi bhi value ko real boolean me convert kar sakte hain."`,
    example: `// Falsy values
[false, 0, '', null, undefined, NaN].forEach(v => console.log(Boolean(v)));
// false false false false false false

// Tricky truthy
console.log(!!'0');    // true
console.log(!![]);     // true
console.log(!!{});     // true
console.log(!!' ');    // true

// Logical operators return value
console.log('A' || 'B');  // 'A'
console.log('' || 'B');   // 'B'
console.log('A' && 'B');  // 'B'
console.log(0 && 'B');    // 0

// Common bug & fix
const count = 0;
console.log(count || 'none');  // 'none' (bug)
console.log(count ?? 'none');  // 0 (correct)`,
  },
  {
    question: "Array.find vs Array.filter â€” kya farak hai",
    difficulty: 'Medium',
    answer: `find returns the first element that matches the predicate, or undefined if nothing matches. filter returns an array of all matching elements (possibly empty []). Use find when you want one specific item (user by id, first error), use filter when you want a subset (active users, non-empty strings). find short-circuits â€” stops at the first match â€” so it is faster for large arrays when you only need one. findIndex is the sibling that returns the index instead of the value. Both are non-mutating and run the predicate left-to-right.`,
    hinglish: `Yeh simple-sa question hai lekin interview me isliye poochhte hain ki do similar methods me distinction aur performance samajhte hain.

**Signatures:**
\\\`\\\`\\\`js
arr.find((item, index, array) => boolean)      // returns item | undefined
arr.filter((item, index, array) => boolean)    // returns item[]
\\\`\\\`\\\`

**Behaviour difference:**
\\\`\\\`\\\`js
const users = [
  { id: 1, active: true, name: 'A' },
  { id: 2, active: false, name: 'B' },
  { id: 3, active: true, name: 'C' },
];

users.find(u => u.active);
// { id: 1, active: true, name: 'A' } â€” first match only

users.filter(u => u.active);
// [{ id: 1, ... }, { id: 3, ... }] â€” all matches

users.find(u => u.id === 99);
// undefined

users.filter(u => u.id === 99);
// [] â€” empty array, NOT undefined
\\\`\\\`\\\`

**Jab find use karo:**
- One specific item needed (by id, first error, a flag)
- Lookup by condition
- Early-exit desired

**Jab filter use karo:**
- Subset needed (active items, matching category)
- Count: \\\`arr.filter(...).length\\\`
- Chain with map/reduce

**Performance â€” find short-circuits:**
\\\`\\\`\\\`js
const huge = Array.from({ length: 1_000_000 }, (_, i) => i);

huge.find(x => x === 10);   // runs ~11 iterations
huge.filter(x => x === 10); // runs all 1,000,000
\\\`\\\`\\\`

**findIndex sibling:**
\\\`\\\`\\\`js
const idx = users.findIndex(u => u.id === 2);  // 1
const idx2 = users.findIndex(u => u.id === 99); // -1
\\\`\\\`\\\`
Index-based updates ke liye useful:
\\\`\\\`\\\`js
const i = users.findIndex(u => u.id === 2);
if (i !== -1) users[i] = { ...users[i], active: true };
\\\`\\\`\\\`

**findLast / findLastIndex (ES2023):**
\\\`\\\`\\\`js
[1,2,3,4].findLast(x => x < 3);       // 2 (last match)
[1,2,3,4].findLastIndex(x => x < 3);  // 1
\\\`\\\`\\\`

**Checking existence â€” some / includes zyada natural:**
\\\`\\\`\\\`js
users.some(u => u.id === 2);     // true (boolean)
users.find(u => u.id === 2);     // object or undefined

[1,2,3].includes(2);             // true (primitive array)
[1,2,3].find(x => x === 2);      // 2
\\\`\\\`\\\`
Agar sirf existence check karna ho to \\\`some\\\` / \\\`includes\\\` zyada clear hain.

**find for null-check pattern:**
\\\`\\\`\\\`js
const user = users.find(u => u.id === id);
if (!user) return <NotFound />;
// use user safely
\\\`\\\`\\\`

**filter + map chain (vs reduce):**
\\\`\\\`\\\`js
// Approach 1: filter + map (2 passes, readable)
const activeNames = users.filter(u => u.active).map(u => u.name);

// Approach 2: reduce (1 pass, performance-critical)
const activeNames2 = users.reduce((acc, u) => {
  if (u.active) acc.push(u.name);
  return acc;
}, []);
\\\`\\\`\\\`
Readable code pehle choose karo â€” optimize sirf jab need ho.

**Gotcha â€” object equality:**
\\\`\\\`\\\`js
const target = { id: 1 };
[{ id: 1 }, { id: 2 }].find(o => o === target); // undefined!
// different references even if contents match
\\\`\\\`\\\`
Fix: compare by field:
\\\`\\\`\\\`js
arr.find(o => o.id === target.id);
\\\`\\\`\\\`

**Interview answer:**
"find pehla matching element return karta hai ya undefined â€” single lookup ke liye. filter sab matching ka array return karta hai â€” subset ke liye. find short-circuits so bade arrays me faster jab aapko ek hi chahiye. Agar sirf existence check karni ho, \\\`some\\\` boolean return karta hai jo zyada natural read hota hai. Index chahiye to \\\`findIndex\\\`, aur ES2023 me \\\`findLast\\\`/\\\`findLastIndex\\\` bhi aa gaye."`,
    example: `const items = [
  { id: 1, cat: 'book' },
  { id: 2, cat: 'pen' },
  { id: 3, cat: 'book' },
];

console.log(items.find(i => i.cat === 'book'));
// { id: 1, cat: 'book' }

console.log(items.filter(i => i.cat === 'book'));
// [{ id: 1, ... }, { id: 3, ... }]

console.log(items.find(i => i.cat === 'xx'));    // undefined
console.log(items.filter(i => i.cat === 'xx'));  // []

console.log(items.findIndex(i => i.id === 2));   // 1
console.log(items.some(i => i.cat === 'pen'));   // true`,
  },
  {
    question: "for...in vs for...of â€” kab kya use karen",
    difficulty: 'Medium',
    answer: `for...in iterates over enumerable string keys of an object (including inherited ones), so it's for plain objects when you need property names. for...of iterates over values produced by an iterable's [Symbol.iterator] protocol â€” arrays, strings, Maps, Sets, NodeLists, generator results. Using for...in on an array works but is buggy: you get indexes as strings ("0", "1") not values, order is not guaranteed in old specs, and it walks the prototype chain. Rule of thumb: for arrays use for...of or forEach; for object keys use Object.keys/entries/values; use for...in only when you genuinely need all enumerable properties including inherited ones (rare).`,
    hinglish: `Yeh 2 loops bahut confuse karti hain beginners ko kyunki naam similar hain lekin kaam bilkul alag hai.

**for...in â€” object properties:**
\\\`\\\`\\\`js
const obj = { a: 1, b: 2, c: 3 };
for (const key in obj) {
  console.log(key, obj[key]);
}
// a 1
// b 2
// c 3
\\\`\\\`\\\`
Keys enumerate karta hai â€” string keys, inherited bhi.

**for...of â€” iterable values:**
\\\`\\\`\\\`js
const arr = [10, 20, 30];
for (const value of arr) {
  console.log(value);
}
// 10
// 20
// 30
\\\`\\\`\\\`
Values enumerate karta hai â€” iterables se.

**Kya iterable hai:**
- Arrays
- Strings (character by character)
- Maps (entries [key, value])
- Sets (unique values)
- NodeList (document.querySelectorAll ka result)
- TypedArrays
- Generators
- arguments object
- Custom objects jin par Symbol.iterator defined ho

Plain objects iterable NAHI hain by default â€” isi liye \\\`for...of obj\\\` directly nahi chalta.

**Array ke saath problems:**

**1. for...in on array â€” indexes as strings:**
\\\`\\\`\\\`js
const arr = ['a', 'b', 'c'];
for (const i in arr) {
  console.log(typeof i, i); // "string" "0", "string" "1", "string" "2"
}
\\\`\\\`\\\`

**2. for...in walks prototype chain:**
\\\`\\\`\\\`js
Array.prototype.custom = function(){};
const arr = [1, 2];
for (const k in arr) console.log(k); // "0", "1", "custom" â† inherited!
\\\`\\\`\\\`

**3. Order not guaranteed (older specs).**

**Isi liye arrays me for...of ya forEach use karo:**
\\\`\\\`\\\`js
for (const v of arr) { ... }
arr.forEach((v, i) => { ... });
\\\`\\\`\\\`

**Objects me best practices:**

**Object.keys / values / entries:**
\\\`\\\`\\\`js
const obj = { a: 1, b: 2 };
Object.keys(obj);                        // ['a', 'b']
Object.values(obj);                      // [1, 2]
Object.entries(obj);                     // [['a', 1], ['b', 2]]

for (const [key, val] of Object.entries(obj)) {
  console.log(key, val);
}
\\\`\\\`\\\`
Ye own enumerable properties return karta hai (inherited nahi), aur ES2015+ me insertion order guaranteed.

**Maps aur Sets me for...of:**
\\\`\\\`\\\`js
const m = new Map([['a', 1], ['b', 2]]);
for (const [k, v] of m) console.log(k, v);

const s = new Set([1, 2, 3]);
for (const v of s) console.log(v);
\\\`\\\`\\\`
\\\`for...in\\\` Maps/Sets par kaam nahi karta.

**String me for...of character iterate karta hai:**
\\\`\\\`\\\`js
for (const ch of 'abc') console.log(ch); // 'a', 'b', 'c'
\\\`\\\`\\\`
Emoji / multi-byte chars sahi handle karta hai, string[i] nahi:
\\\`\\\`\\\`js
const s = 'aðŸ˜€b';
for (const ch of s) console.log(ch); // 'a', 'ðŸ˜€', 'b'
s[1]; // '\\\\uD83D' â† broken surrogate
\\\`\\\`\\\`

**break / continue dono me:**
\\\`\\\`\\\`js
for (const v of arr) {
  if (v === 3) continue;
  if (v === 5) break;
  console.log(v);
}
\\\`\\\`\\\`
\\\`.forEach()\\\` me break/continue NAHI chalta â€” \\\`return\\\` sirf current iteration skip karta hai.

**async/await support â€” for...of haan, forEach nahi:**
\\\`\\\`\\\`js
for (const url of urls) {
  const data = await fetch(url).then(r => r.json()); // works sequentially
}

urls.forEach(async (url) => {
  const data = await fetch(url).then(r => r.json()); // runs parallel, promises ignored
});
\\\`\\\`\\\`

**Rule of thumb table:**
- **Array values** â†’ \\\`for...of\\\` or \\\`.forEach\\\`
- **Array indexes needed too** â†’ \\\`arr.entries()\\\` + for...of
- **Object keys/values** â†’ \\\`Object.keys/values/entries\\\` + for...of
- **Map/Set** â†’ for...of
- **String chars** â†’ for...of
- **Need inherited props** â†’ for...in (rare, usually a code smell)

**Interview answer:**
"for...in object ki enumerable keys par iterate karta hai including inherited, aur arrays par use karna buggy â€” indexes strings ki form me aate hain aur prototype properties bhi aati hain. for...of iterable values par chalta hai â€” arrays, strings, Maps, Sets. Plain objects iterable nahi hain so Object.keys/entries ke saath for...of use karta hu. Arrays me for...of ya forEach. Ek important point â€” async/await ke saath for...of sequentially chalti hai lekin forEach me await ignore ho jata hai."`,
    example: `const obj = { a: 1, b: 2, c: 3 };
const arr = ['x', 'y', 'z'];
const map = new Map([['p', 1], ['q', 2]]);

for (const k in obj) console.log(k);          // a, b, c
for (const v of arr) console.log(v);          // x, y, z
for (const [k, v] of Object.entries(obj)) console.log(k, v);
for (const [k, v] of map) console.log(k, v);

// for...in on array (don't do this)
for (const i in arr) console.log(typeof i, i); // "string" "0" ...

// String with emoji
const s = 'aðŸ˜€b';
for (const ch of s) console.log(ch); // a, ðŸ˜€, b`,
  },
  {
    question: "JSON.stringify / JSON.parse ki limitations",
    difficulty: 'Medium',
    answer: `JSON.stringify + JSON.parse is the quick-and-dirty deep copy, but it silently drops or breaks several things: functions and symbols are omitted; undefined becomes nothing in arrays (replaced with null), objects (key dropped), or at top level; Date objects become ISO strings (not Date back); Map, Set, RegExp, BigInt all fail or stringify to {}; Infinity and NaN become null; circular references throw TypeError. In modern browsers and Node 17+, structuredClone(obj) handles Dates, Maps, Sets, RegExp, circular refs, and more â€” prefer it for deep clone. For data that will travel over HTTP, JSON is still the format, but be explicit about serialization: convert Dates to ISO strings and parse them back on receive.`,
    hinglish: `Yeh question isliye important hai ki har beginner JSON.parse(JSON.stringify(obj)) ko deep clone ke liye use karta hai â€” aur production me subtle bugs aate hain.

**Pehle basic use case:**
\\\`\\\`\\\`js
const original = { name: 'Rahul', nested: { age: 25 } };
const clone = JSON.parse(JSON.stringify(original));
clone.nested.age = 99;
console.log(original.nested.age); // 25 â€” original safe
\\\`\\\`\\\`
Simple data ke liye ye kaam karta hai.

**Problem 1 â€” Functions silently dropped:**
\\\`\\\`\\\`js
const obj = {
  name: 'Rahul',
  greet: function() { return 'hi'; },
};
JSON.parse(JSON.stringify(obj));
// { name: 'Rahul' } â€” greet gone!
\\\`\\\`\\\`

**Problem 2 â€” undefined behavior:**
\\\`\\\`\\\`js
JSON.stringify({ a: undefined });        // "{}" â€” key dropped
JSON.stringify([1, undefined, 3]);       // "[1,null,3]" â€” becomes null in array
JSON.stringify(undefined);               // undefined (not a JSON string)
\\\`\\\`\\\`

**Problem 3 â€” Date â†’ string, not Date back:**
\\\`\\\`\\\`js
const d = new Date();
const s = JSON.stringify({ d });
// '{"d":"2026-01-14T10:00:00.000Z"}'
const parsed = JSON.parse(s);
parsed.d instanceof Date;  // false â€” it's a string now
parsed.d.toISOString();    // TypeError: parsed.d.toISOString is not a function
\\\`\\\`\\\`
Fix: reviver function in parse:
\\\`\\\`\\\`js
JSON.parse(s, (key, val) => {
  if (typeof val === 'string' && /^\\\\d{4}-\\\\d{2}-\\\\d{2}T/.test(val)) {
    return new Date(val);
  }
  return val;
});
\\\`\\\`\\\`

**Problem 4 â€” Map, Set, RegExp disappear:**
\\\`\\\`\\\`js
JSON.stringify(new Map([['a', 1]]));   // '{}' â€” map ki keys enumerable nahi
JSON.stringify(new Set([1, 2, 3]));    // '{}'
JSON.stringify(/hello/g);               // '{}'
\\\`\\\`\\\`

**Problem 5 â€” Special numbers â†’ null:**
\\\`\\\`\\\`js
JSON.stringify({ x: Infinity });    // '{"x":null}'
JSON.stringify({ x: -Infinity });   // '{"x":null}'
JSON.stringify({ x: NaN });         // '{"x":null}'
\\\`\\\`\\\`

**Problem 6 â€” BigInt throws:**
\\\`\\\`\\\`js
JSON.stringify({ x: 10n });
// TypeError: Do not know how to serialize a BigInt
\\\`\\\`\\\`

**Problem 7 â€” Circular references throw:**
\\\`\\\`\\\`js
const obj = { name: 'A' };
obj.self = obj;
JSON.stringify(obj);
// TypeError: Converting circular structure to JSON
\\\`\\\`\\\`

**Problem 8 â€” Symbols dropped:**
\\\`\\\`\\\`js
const sym = Symbol('id');
JSON.stringify({ [sym]: 1, name: 'A' });  // '{"name":"A"}' â€” symbol key dropped
\\\`\\\`\\\`

**Problem 9 â€” Class instances lose their prototype:**
\\\`\\\`\\\`js
class User { constructor(n) { this.n = n; } greet() { return this.n; } }
const u = new User('A');
const clone = JSON.parse(JSON.stringify(u));
clone instanceof User;  // false â€” plain object now
clone.greet();           // TypeError
\\\`\\\`\\\`

**Solution â€” structuredClone (modern):**
Node 17+, browsers mostly supported:
\\\`\\\`\\\`js
const clone = structuredClone(original);
\\\`\\\`\\\`
Handles: Dates, Maps, Sets, RegExp, ArrayBuffer, TypedArrays, circular refs, Blob, File.
Doesn't handle: functions, DOM nodes, class prototypes (clone is plain Structured object).

**Other options:**
- Lodash \\\`_.cloneDeep\\\` â€” slow but handles more.
- Custom clone per data shape â€” fastest.
- Immer â€” produce immutable updates without clone-everything.

**JSON.stringify ka positive use â€” network serialization:**
Jab data server ko bhejna ho ya localStorage me store karna ho, JSON hi standard format hai. Lekin:
- Dates ko explicit ISO strings me convert karo aur receive par parse karo.
- BigInt ko string banao: \\\`String(x)\\\` + revive from string.
- Maps / Sets ko arrays me convert karo pehle.

**Pretty print aur filter:**
\\\`\\\`\\\`js
JSON.stringify(obj, null, 2);                  // 2-space indent
JSON.stringify(obj, ['name', 'age']);          // sirf these keys
JSON.stringify(obj, (k, v) => k === 'password' ? undefined : v); // filter function
\\\`\\\`\\\`

**Interview answer:**
"JSON.stringify + parse quick deep clone ke liye use hota hai lekin silently cheezein drop karta hai â€” functions, symbols, undefined, Dates jo strings ban jaati hain, Maps/Sets jo empty objects, BigInt jo throw karta hai, aur circular refs jo error dete hain. Main structuredClone use karta hu Node 17+ aur browsers me â€” Dates, Maps, circular refs sab handle karta hai. Network ke liye JSON hi format hai lekin Dates ko explicitly ISO strings bhejta hu aur receive par parse karta hu, warna 'toISOString is not a function' type bugs aate hain."`,
    example: `const data = {
  name: 'Rahul',
  birth: new Date('2000-01-01'),
  skills: new Set(['js', 'react']),
  greet: function() {},
  pk: Symbol('id'),
  score: NaN,
  big: 10n,
};

try {
  const bad = JSON.parse(JSON.stringify(data));
  console.log(bad);
  // { name: 'Rahul', birth: '2000-01-01T00:00:00.000Z', skills: {}, score: null }
  // greet, pk dropped; birth is string; skills is {}; BigInt would throw
} catch (e) {
  console.log('BigInt error:', e.message);
}

// Better
const good = structuredClone({
  name: 'Rahul',
  birth: new Date('2000-01-01'),
  skills: new Set(['js', 'react']),
});
console.log(good.birth instanceof Date);  // true
console.log(good.skills instanceof Set);  // true`,
  },
  {
    question: "'use strict' mode in JavaScript",
    difficulty: 'Medium',
    answer: `'use strict' is a pragma that opts a file or function into strict mode, which makes JavaScript less forgiving so bugs surface instead of silently passing. In strict mode: assigning to an undeclared variable throws instead of creating a global; this inside a plain function call is undefined instead of the global object; duplicate parameter names throw; writing to read-only properties or deleting non-deletable properties throws; with-statements are banned; and some reserved words are reserved. ES modules (import/export) and class bodies are automatically strict â€” no pragma needed. In 2026 nearly every project you see is strict by default via modules or TypeScript.`,
    hinglish: `'use strict' interview me isliye aata hai ki pre-ES6 JavaScript ke bugs aur modern code ka difference samajhne ke liye.

**Kaise enable karen:**
\\\`\\\`\\\`js
// Pure file:
'use strict';
// code...

// Specific function:
function foo() {
  'use strict';
  // code...
}
\\\`\\\`\\\`

**Lekin modern reality â€” automatic strict:**
- ES modules (\\\`.mjs\\\`, package.json me \\\`"type": "module"\\\`, Vite/Webpack me import/export) â†’ automatically strict.
- \\\`class\\\` bodies â†’ automatically strict.
- TypeScript compiled output â†’ usually strict.

Isi liye modern codebases me \\\`'use strict'\\\` pragma dikhta nahi â€” already on hai.

**Kya strict mode me change hota hai â€” important differences:**

**1. Assign to undeclared variable â†’ error:**
\\\`\\\`\\\`js
// Sloppy mode:
function foo() { name = 'A'; } // creates global window.name silently
foo();
console.log(window.name); // 'A' â† leak!

// Strict mode:
function foo() {
  'use strict';
  name = 'A'; // ReferenceError: name is not defined
}
\\\`\\\`\\\`
Ye accidental globals ka #1 cause hai. Strict mode isko catch karta hai.

**2. this in plain function call:**
\\\`\\\`\\\`js
function who() { return this; }

// Sloppy: who() â†’ window (ya global)
// Strict:  who() â†’ undefined
\\\`\\\`\\\`
Isi liye arrow functions ka \\\`this\\\` lexical rule strict mode ke saath natural hai.

**3. Duplicate parameters â†’ error:**
\\\`\\\`\\\`js
// Sloppy: function f(a, a) { } works (second a wins)
// Strict: SyntaxError
\\\`\\\`\\\`

**4. Read-only properties â†’ error:**
\\\`\\\`\\\`js
'use strict';
const obj = {};
Object.defineProperty(obj, 'x', { value: 1, writable: false });
obj.x = 2; // TypeError (silently ignored in sloppy)
\\\`\\\`\\\`

**5. Deleting non-deletable â†’ error:**
\\\`\\\`\\\`js
'use strict';
delete Object.prototype; // TypeError
\\\`\\\`\\\`

**6. with statement â†’ SyntaxError:**
\\\`\\\`\\\`js
'use strict';
with (obj) { x = 1; } // SyntaxError
\\\`\\\`\\\`
\\\`with\\\` already bad practice tha, strict me completely banned.

**7. Octal literal (old form) â†’ error:**
\\\`\\\`\\\`js
// Sloppy: 010 = 8 (octal)
// Strict: SyntaxError â€” use 0o10 instead
\\\`\\\`\\\`

**8. arguments aur parameters alag:**
\\\`\\\`\\\`js
function f(a) {
  a = 2;
  return arguments[0];
}
// Sloppy: f(1) â†’ 2 (arguments mirrors a)
// Strict: f(1) â†’ 1 (arguments decoupled)
\\\`\\\`\\\`

**9. Future reserved words:**
\\\`let, static, implements, interface, package, private, protected, public, yield\\\` â€” strict me reserved, variable names nahi bana sakte.

**Modules are implicitly strict:**
\\\`\\\`\\\`js
// user.module.js (ES module)
name = 'A'; // ReferenceError â€” no pragma needed
\\\`\\\`\\\`
Agar aap Vite / webpack / modern Node project me kaam kar rahe ho, strict already on hai.

**Mixing â€” careful:**
Script tag me multiple scripts hon:
\\\`\\\`\\\`html
<script>
  'use strict';
  function a() { x = 1; } // throws when called
</script>
<script>
  function b() { y = 1; } // sloppy, creates global y
</script>
\\\`\\\`\\\`
File-level pragma har script par alag apply hota hai.

**Performance:**
Strict mode minor performance benefits bhi deta hai kyunki engine optimizations easy ho jate hain (no with, deterministic this).

**Interview answer:**
"'use strict' JavaScript ko stricter semantics me run karta hai â€” undeclared variables throw karte hain, plain function call me this undefined hoti hai, duplicate params error, read-only properties par assignment throw. Yeh ES5 me aaya tha backwards-compatible way me pre-ES5 bugs catch karne ke liye. Modern code me alag se pragma likhne ki zarurat nahi â€” ES modules aur class bodies automatically strict hote hain. Main is feature ko appreciate karta hu kyunki accidental globals aur silent write failures ke bugs catch karta hai jo warna production me ghanton debug karne pade."`,
    example: `'use strict';

// This throws
function leak() {
  try {
    oops = 1; // ReferenceError
  } catch (e) {
    console.log('caught:', e.message);
  }
}
leak();

// this is undefined in plain call
function who() { return this; }
console.log(who()); // undefined

// Duplicate param â€” syntax error at parse time
// function f(a, a) {}  // SyntaxError

// Modules are implicitly strict â€” no pragma needed
// export default function() { x = 1; } // ReferenceError`,
  },
  {
    question: "fetch error handling â€” network vs HTTP errors, and AbortController",
    difficulty: 'Medium',
    answer: `fetch's biggest gotcha is that it only rejects on network failures (DNS, offline, CORS block). HTTP errors like 404 or 500 resolve the Promise with response.ok === false â€” your code must check response.ok and throw manually. Pair this with AbortController to cancel in-flight requests: pass controller.signal in options, call controller.abort() when the component unmounts or the user starts a new request; catch AbortError separately. For retry, wrap in a loop with try/catch and only retry on network errors or 5xx, not on 4xx (which are usually your bug). For timeouts, combine with AbortSignal.timeout(ms) in modern environments.`,
    hinglish: `fetch simple dikhta hai lekin interview me yahi detail me hoota hai â€” kyunki yahi production me sabse zyada bugs deta hai.

**Gotcha 1 â€” HTTP errors fetch ko reject NAHI karte:**
\\\`\\\`\\\`js
// Wrong assumption:
try {
  const res = await fetch('/api/404');
  const data = await res.json();
  console.log(data);
} catch (e) {
  console.log('error'); // yahaan nahi aayega 404 me!
}
\\\`\\\`\\\`
404, 500, 401 â€” sab resolve karte hain. Sirf network failure me reject hota hai.

**Sahi pattern:**
\\\`\\\`\\\`js
async function get(url) {
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(\\\`HTTP \\\${res.status}: \\\${res.statusText}\\\`);
  }
  return res.json();
}
\\\`\\\`\\\`

**Even better â€” error body bhi include:**
\\\`\\\`\\\`js
async function get(url, options) {
  const res = await fetch(url, options);
  if (!res.ok) {
    let msg = \\\`HTTP \\\${res.status}\\\`;
    try {
      const body = await res.json();
      msg = body.message || msg;
    } catch {}
    const err = new Error(msg);
    err.status = res.status;
    throw err;
  }
  return res.json();
}

try {
  await get('/api/user/5');
} catch (e) {
  if (e.status === 404) showNotFound();
  else if (e.status === 401) redirectToLogin();
  else showErrorToast(e.message);
}
\\\`\\\`\\\`

**AbortController â€” cancelling in-flight requests:**
\\\`\\\`\\\`js
const controller = new AbortController();
fetch('/api/data', { signal: controller.signal })
  .then(res => res.json())
  .catch(e => {
    if (e.name === 'AbortError') console.log('cancelled');
    else console.error('real error', e);
  });

// Later:
controller.abort(); // request stops
\\\`\\\`\\\`

**React use case â€” search bar race condition:**
\\\`\\\`\\\`jsx
function Search() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);

  useEffect(() => {
    if (!query) return;
    const ctrl = new AbortController();

    fetch(\\\`/api/search?q=\\\${query}\\\`, { signal: ctrl.signal })
      .then(r => r.json())
      .then(setResults)
      .catch(e => { if (e.name !== 'AbortError') console.error(e); });

    return () => ctrl.abort(); // cancel on query change or unmount
  }, [query]);

  return <input value={query} onChange={e => setQuery(e.target.value)} />;
}
\\\`\\\`\\\`
Fast-typing user: pehli request cancel hoti hai jab doosri start hoti hai. Old results new ko overwrite nahi karte.

**Timeout â€” modern approach:**
\\\`\\\`\\\`js
// AbortSignal.timeout (ES2022+)
try {
  const res = await fetch('/slow-api', {
    signal: AbortSignal.timeout(5000), // 5s
  });
} catch (e) {
  if (e.name === 'TimeoutError') console.log('too slow');
}
\\\`\\\`\\\`

**Older timeout pattern:**
\\\`\\\`\\\`js
function fetchWithTimeout(url, ms) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), ms);
  return fetch(url, { signal: ctrl.signal })
    .finally(() => clearTimeout(timer));
}
\\\`\\\`\\\`

**Retry pattern â€” exponential backoff:**
\\\`\\\`\\\`js
async function fetchRetry(url, { maxAttempts = 3, baseDelay = 500 } = {}) {
  for (let i = 1; i <= maxAttempts; i++) {
    try {
      const res = await fetch(url);
      if (!res.ok && res.status >= 500 && i < maxAttempts) {
        await new Promise(r => setTimeout(r, baseDelay * Math.pow(2, i - 1)));
        continue;
      }
      if (!res.ok) throw new Error(\\\`HTTP \\\${res.status}\\\`);
      return res.json();
    } catch (e) {
      if (i === maxAttempts || e.name === 'AbortError') throw e;
      await new Promise(r => setTimeout(r, baseDelay * Math.pow(2, i - 1)));
    }
  }
}
\\\`\\\`\\\`
4xx retry NAHI karni â€” wahi bug hai aapka. 5xx aur network errors retry worth hain.

**Multiple requests â€” Promise.all with abort:**
\\\`\\\`\\\`js
const ctrl = new AbortController();
try {
  const [users, posts] = await Promise.all([
    fetch('/api/users', { signal: ctrl.signal }).then(r => r.json()),
    fetch('/api/posts', { signal: ctrl.signal }).then(r => r.json()),
  ]);
} catch (e) {
  if (e.name === 'AbortError') { /* one cancel = all cancel */ }
}
\\\`\\\`\\\`

**axios se difference:**
Axios automatically response.ok check karta hai aur 4xx/5xx par reject karta hai. Isiliye fetch me manual handling karni padti hai. Modern teams libraries use karte hain (react-query, axios, ky) jo ye boilerplate hata dete hain.

**Interview answer:**
"fetch ka sabse bada gotcha â€” 4xx aur 5xx HTTP errors par reject nahi karta, response.ok manually check karna padta hai aur throw karna padta hai. Network failures (DNS, offline, CORS) par hi reject hota hai. Main er helper banata hu jo response.ok check karke error body ke saath throw karta hai aur status code attach karta hai, taki UI layer appropriate fallback dikha sake. In-flight cancel ke liye AbortController pass karta hu signal option me â€” React useEffect me component unmount ya dependency change par abort call karta hu, jisse search type-ahead me race conditions nahi aate. Timeout ke liye AbortSignal.timeout ya ek setTimeout + ctrl.abort pattern. Retry sirf network ya 5xx par, 4xx par nahi â€” wahi bug aapka hai."`,
    example: `async function apiGet(url, opts = {}) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), opts.timeout ?? 10_000);
  try {
    const res = await fetch(url, { ...opts, signal: ctrl.signal });
    if (!res.ok) {
      let msg = \`HTTP \${res.status}\`;
      try { msg = (await res.json()).message || msg; } catch {}
      const err = new Error(msg);
      err.status = res.status;
      throw err;
    }
    return res.json();
  } finally {
    clearTimeout(timer);
  }
}

// Usage with race protection
let currentCtrl;
async function search(query) {
  currentCtrl?.abort();
  currentCtrl = new AbortController();
  try {
    return await apiGet(\`/api/search?q=\${query}\`, { signal: currentCtrl.signal });
  } catch (e) {
    if (e.name !== 'AbortError') throw e;
  }
}`,
  },

  {
    question: "Event bubbling, capturing â€” DOM event flow",
    difficulty: 'Medium',
    answer: `When you click a nested element, the event travels in three phases: capture phase from document down to the target, target phase at the target, then bubble phase from the target back up. addEventListener has a third argument â€” options or a boolean capture flag â€” that determines which phase the listener fires in; the default is bubble. Most events bubble (click, input, keydown); a few don't (focus, blur, mouseenter â€” use focusin/focusout/mouseover if you need bubbling versions). event.target is the actual element clicked; event.currentTarget is the element the listener is attached to; they differ inside a delegated handler. event.stopPropagation() halts further travel in both phases.`,
    hinglish: `Event bubbling + capturing DOM ka core concept hai aur event delegation iske upar built hai.

**Three phases â€” example:**
HTML:
\\\`\\\`\\\`html
<div id="outer">
  <div id="middle">
    <button id="inner">Click</button>
  </div>
</div>
\\\`\\\`\\\`
Jab user button par click kare:

1. **Capture phase (down):** window â†’ document â†’ html â†’ body â†’ #outer â†’ #middle â†’ #inner
2. **Target phase:** #inner par
3. **Bubble phase (up):** #inner â†’ #middle â†’ #outer â†’ body â†’ html â†’ document â†’ window

Default listeners bubble me chalte hain.

**Listener attach â€” capture vs bubble:**
\\\`\\\`\\\`js
outer.addEventListener('click', () => console.log('outer'));
middle.addEventListener('click', () => console.log('middle'));
inner.addEventListener('click', () => console.log('inner'));

// Click inner -> output:
// inner
// middle
// outer
// (bubble up)
\\\`\\\`\\\`

Capture mode:
\\\`\\\`\\\`js
outer.addEventListener('click', () => console.log('outer-cap'), true);  // or { capture: true }
middle.addEventListener('click', () => console.log('middle-cap'), true);
inner.addEventListener('click', () => console.log('inner'));

// Click inner -> output:
// outer-cap
// middle-cap
// inner
\\\`\\\`\\\`

Capture phase first, then target/bubble.

**event.target vs event.currentTarget:**
\\\`\\\`\\\`js
outer.addEventListener('click', (e) => {
  console.log('target:', e.target.id);         // where click originated
  console.log('currentTarget:', e.currentTarget.id); // where listener attached
});
// Click inner:
// target: inner
// currentTarget: outer
\\\`\\\`\\\`

**stopPropagation â€” chain rokna:**
\\\`\\\`\\\`js
middle.addEventListener('click', (e) => {
  e.stopPropagation();
  console.log('middle only');
});
// Click inner -> inner handler runs, middle runs with stop, outer never runs
\\\`\\\`\\\`

**Events jo bubble NAHI karte:**
- \\\`focus\\\`, \\\`blur\\\` â€” but \\\`focusin\\\`/\\\`focusout\\\` bubble karte hain
- \\\`mouseenter\\\`, \\\`mouseleave\\\` â€” but \\\`mouseover\\\`/\\\`mouseout\\\` bubble
- \\\`load\\\` on images â€” but window me bubble karta hai
- Scroll event on element â€” document scroll bubble karta hai

**Delegation leverages bubbling:**
Alag alag children ke bajaye ek parent par listener:
\\\`\\\`\\\`js
document.querySelector('.list').addEventListener('click', (e) => {
  const li = e.target.closest('li');
  if (!li) return;
  console.log('clicked', li.dataset.id);
});
\\\`\\\`\\\`
Dynamically added \\\`<li>\\\` bhi automatically covered.

**React â€” Synthetic Events (slight difference):**
React 17+ events root pe delegate hote hain (document nahi, React root), but programmatic model same hai â€” stopPropagation React handlers par kaam karta hai, but native event abhi bhi bubble kar sakta hai parent native listeners tak. Rare edge case.

**Passive listeners â€” performance:**
Scroll / touch events me preventDefault avoid karoge:
\\\`\\\`\\\`js
el.addEventListener('scroll', handler, { passive: true });
\\\`\\\`\\\`
Browser ko guarantee deta hai preventDefault call nahi hoga, scrolling smooth rehti hai.

**Once option â€” auto-remove:**
\\\`\\\`\\\`js
btn.addEventListener('click', handler, { once: true });
// fires once, then auto-removed
\\\`\\\`\\\`

**Signal option â€” AbortController se remove:**
\\\`\\\`\\\`js
const ctrl = new AbortController();
btn.addEventListener('click', handler, { signal: ctrl.signal });
ctrl.abort(); // listener removed
\\\`\\\`\\\`
Multiple listeners ek saath remove karne ke liye perfect.

**Interview answer:**
"DOM event teen phases me travel karta hai â€” capture (window se target tak), target, aur bubble (target se window tak). Default addEventListener bubble phase me run hota hai, third argument true ya { capture: true } se capture me chale. event.target actual click wala element hai, event.currentTarget wo element jahan listener attached hai â€” delegation me ye distinction kaam aati hai. stopPropagation agar chain rokni ho, aur preventDefault default browser action rokne ke liye. Modern code me { once, signal } options bahut useful hain â€” signal + AbortController se multiple listeners ek saath remove kar sakte hain."`,
    example: `document.getElementById('outer').addEventListener('click', (e) => {
  console.log('outer bubble', e.target.id, 'â†’', e.currentTarget.id);
});
document.getElementById('outer').addEventListener('click', (e) => {
  console.log('outer capture');
}, true);
document.getElementById('inner').addEventListener('click', (e) => {
  console.log('inner');
  // e.stopPropagation(); // uncomment to block bubble
});

// Modern: auto-cleanup
const ctrl = new AbortController();
btn.addEventListener('click', handler, { signal: ctrl.signal, once: true });
// Later: ctrl.abort() removes all signal-attached listeners`,
  },
  {
    question: "preventDefault vs stopPropagation â€” kya farak hai",
    difficulty: 'Medium',
    answer: `preventDefault stops the browser's built-in action for an event: a link's navigation, a form's submission, a checkbox toggle, text selection on mousedown. It does nothing to other listeners. stopPropagation stops the event from travelling to further listeners in capture or bubble phase, but the default action still runs unless you also preventDefault. Return false from a jQuery/HTML attribute handler does both (JS event handler attached with addEventListener does not). For most needs you use preventDefault alone (block a form submit while still letting parent listeners log); use stopPropagation only when a nested element's event must not reach a parent handler.`,
    hinglish: `Ye do methods beginners ko sabse zyada confuse karte hain â€” same button-click me kis ka use karo.

**preventDefault â€” browser ka default action rokna:**
Har event ka ek "default behaviour" hota hai browser me:
- \\\`<a href>\\\` click â†’ navigate
- \\\`<form>\\\` submit â†’ page reload with POST
- \\\`<input type="checkbox">\\\` click â†’ toggle
- \\\`<input>\\\` keydown â†’ character enter
- \\\`mousedown\\\` on text â†’ text selection start
- \\\`contextmenu\\\` right click â†’ right-click menu

preventDefault() yeh rokta hai:
\\\`\\\`\\\`js
form.addEventListener('submit', (e) => {
  e.preventDefault();      // page reload rokna
  const data = new FormData(form);
  fetch('/api', { method: 'POST', body: data });
});

link.addEventListener('click', (e) => {
  e.preventDefault();      // navigation rokna
  openInModal(link.href);
});
\\\`\\\`\\\`
Lekin ye baaki listeners ko NAHI rokta â€” bubble/capture continue hoti hai.

**stopPropagation â€” event chain rokna:**
Event ko aur listeners tak nahi jaane dena:
\\\`\\\`\\\`js
const modal = document.getElementById('modal');
const closeBtn = document.getElementById('close');

modal.addEventListener('click', () => closeModal());
closeBtn.addEventListener('click', (e) => {
  e.stopPropagation();  // modal ka click handler mat chalao
  performCleanup();
  closeModal();
});
\\\`\\\`\\\`
Bina stopPropagation, closeBtn click par pehle button handler, phir bubble par modal handler bhi fire ho jata â€” maybe unintended.

**Side by side:**

| Action | preventDefault | stopPropagation |
|--------|----------------|-----------------|
| Browser default rokta hai | Haan | Nahi |
| Other listeners rokta hai | Nahi | Haan |
| Event phase | Target hone tak kuch nahi | Capture/bubble both affected |

**Jab dono chahiye:**
\\\`\\\`\\\`js
link.addEventListener('click', (e) => {
  e.preventDefault();     // no navigation
  e.stopPropagation();    // parent listener ko bhi mat batana
  doCustomThing();
});
\\\`\\\`\\\`

**stopImmediatePropagation â€” ek step aage:**
stopPropagation sirf _dusre elements_ par listeners rokta hai. Agar _same element_ par multiple listeners ho, baaki chalte hain.
\\\`\\\`\\\`js
btn.addEventListener('click', () => console.log('1'));
btn.addEventListener('click', (e) => { e.stopPropagation(); console.log('2'); });
btn.addEventListener('click', () => console.log('3'));

// Click: 1, 2, 3 (both run, parent doesn't)
\\\`\\\`\\\`
stopImmediatePropagation same element ke subsequent listeners bhi rokta hai:
\\\`\\\`\\\`js
btn.addEventListener('click', (e) => { e.stopImmediatePropagation(); console.log('2'); });
btn.addEventListener('click', () => console.log('3')); // never runs
\\\`\\\`\\\`

**Return false in different contexts:**
\\\`\\\`\\\`html
<a href="#" onclick="return false">Link</a>
\\\`\\\`\\\`
HTML attribute handler me \\\`return false\\\` = preventDefault + stopPropagation. jQuery me bhi same. But addEventListener me return false ka koi effect nahi:
\\\`\\\`\\\`js
link.addEventListener('click', (e) => {
  return false; // NOTHING â€” navigation still happens
});
\\\`\\\`\\\`

**React â€” same methods, different notes:**
\\\`\\\`\\\`jsx
<form onSubmit={(e) => {
  e.preventDefault();
  // React synthetic event me chalega
}}>
\\\`\\\`\\\`
React 17+ me events root pe pooling hota hai (nahi, pooling removed hua), aur stopPropagation React handlers tak rokti hai. Native DOM listeners jo attached hain root ke upar, unko still fire kar sakta hai (rare edge case).

**Practical patterns:**

**Modal â€” click outside to close:**
\\\`\\\`\\\`jsx
<div className="backdrop" onClick={close}>
  <div className="modal" onClick={(e) => e.stopPropagation()}>
    {/* content */}
  </div>
</div>
\\\`\\\`\\\`
Modal content par click â†’ stopPropagation â†’ backdrop handler nahi chalega.

**Link inside clickable card:**
\\\`\\\`\\\`jsx
<div onClick={openCard}>
  <a onClick={(e) => e.stopPropagation()} href="/other">Other link</a>
</div>
\\\`\\\`\\\`

**Form inside drawer:**
\\\`\\\`\\\`jsx
<form onSubmit={(e) => {
  e.preventDefault(); // page reload stop
  submitForm();       // but drawer-level listeners can still react
}}>
\\\`\\\`\\\`

**Interview answer:**
"preventDefault browser ke built-in action ko rokta hai â€” form submit, link navigate, checkbox toggle â€” but event abhi bhi bubble/capture phase me travel karti hai. stopPropagation reverse â€” event ko dusre listeners tak nahi jaane deta, lekin default action abhi bhi run karta hai unless preventDefault bhi call karo. Form submit me usually preventDefault alone chahiye; modal-inside-backdrop pattern me stopPropagation. Return false sirf HTML attribute aur jQuery me shortcut hai â€” addEventListener me useless. Ek level aage stopImmediatePropagation same element ke subsequent listeners bhi rokta hai."`,
    example: `// Form â€” preventDefault only
form.addEventListener('submit', (e) => {
  e.preventDefault();
  fetch('/api', { method: 'POST', body: new FormData(form) });
});

// Modal â€” stopPropagation on content
backdrop.addEventListener('click', closeModal);
modal.addEventListener('click', (e) => e.stopPropagation());

// Both â€” menu item that does its own thing
menuItem.addEventListener('click', (e) => {
  e.preventDefault();      // no href nav
  e.stopPropagation();     // no menu-close handler
  openDetail();
});

// Return false in addEventListener â€” ignored
link.addEventListener('click', () => false); // navigation still happens`,
  },
  {
    question: "Optional chaining (?.) and nullish coalescing (??)",
    difficulty: 'Medium',
    answer: `Optional chaining (?.) safely accesses nested properties, methods, or array indexes: if the value before ?. is null or undefined, the whole expression short-circuits to undefined instead of throwing "cannot read property". It works on properties (obj?.a), function calls (fn?.()), and dynamic keys (obj?.[key]). Nullish coalescing (??) returns the right side only when the left is null or undefined â€” unlike || which also replaces 0, '', and false. Together they replace a lot of pre-ES2020 defensive code. Both short-circuit, so (obj?.x) ?? 'default' is the standard safe-read-with-fallback pattern. Pair with optional chaining assignment (obj.x ??= 1) to set only if currently nullish.`,
    hinglish: `Yeh do operators ES2020 me aaye aur daily life me sabse useful features me hain.

**Problem optional chaining solve karta hai:**
\\\`\\\`\\\`js
const user = { profile: null };
console.log(user.profile.name); // TypeError: cannot read properties of null
\\\`\\\`\\\`

Pre-ES2020 defensive code:
\\\`\\\`\\\`js
const name = user && user.profile && user.profile.name;
\\\`\\\`\\\`
Three levels tak pahuchte hain to && chain long ho jati.

**Optional chaining â€” ?. :**
\\\`\\\`\\\`js
const name = user?.profile?.name;
// user null/undefined â†’ undefined
// user.profile null/undefined â†’ undefined
// else â†’ actual name
\\\`\\\`\\\`

**Short-circuit â€” subsequent evaluation nahi hoti:**
\\\`\\\`\\\`js
const x = null;
x?.a?.b?.c?.d?.e; // undefined (no error, no further access)
\\\`\\\`\\\`

**Three forms:**
\\\`\\\`\\\`js
obj?.prop              // property access
obj?.[key]             // computed/dynamic key
fn?.(arg)              // conditional function call
\\\`\\\`\\\`

**Conditional function call â€” super useful:**
\\\`\\\`\\\`js
props.onClick?.(event);
// if onClick exists call it; otherwise skip (no error)
\\\`\\\`\\\`

React me optional callback props ke liye perfect:
\\\`\\\`\\\`jsx
function Button({ onClick }) {
  return <button onClick={() => onClick?.()} />;
}
\\\`\\\`\\\`

**Array access:**
\\\`\\\`\\\`js
const arr = null;
arr?.[0]; // undefined
\\\`\\\`\\\`

**Problem nullish coalescing solve karta hai:**
\\\`\\\`\\\`js
const count = 0;
const display = count || 'none';  // 'none' â€” BUG! 0 is valid
\\\`\\\`\\\`

\\\`||\\\` sab falsy (0, '', false, null, undefined) ko replace karta hai.

**?? â€” only null/undefined:**
\\\`\\\`\\\`js
0 ?? 'default';        // 0 (valid number stays)
'' ?? 'default';       // '' (empty string stays)
false ?? 'default';    // false (valid boolean stays)
null ?? 'default';     // 'default'
undefined ?? 'default';// 'default'
\\\`\\\`\\\`

**Combo pattern â€” safe read with fallback:**
\\\`\\\`\\\`js
const city = user?.address?.city ?? 'Unknown';
const callback = props?.onError ?? (() => {});
const port = process.env.PORT ?? 3000;
\\\`\\\`\\\`

**?? aur || side by side (count = 0 case):**
\\\`\\\`\\\`js
const items = { count: 0 };
items.count || 'none';   // 'none' (bug)
items.count ?? 'none';   // 0 (correct)

const user = { age: 0 };
user.age || 18;          // 18 (bug â€” 0 is valid age)
user.age ?? 18;          // 0
\\\`\\\`\\\`

**Logical assignment operators (ES2021) â€” extension:**
\\\`\\\`\\\`js
obj.x ??= 1;  // set only if currently null/undefined
obj.y ||= 2;  // set only if currently falsy
obj.z &&= 3;  // set only if currently truthy
\\\`\\\`\\\`

Equivalent to:
\\\`\\\`\\\`js
obj.x = obj.x ?? 1;
obj.y = obj.y || 2;
obj.z = obj.z && 3;
\\\`\\\`\\\`

**Combining with destructuring + defaults:**
\\\`\\\`\\\`js
function fetchUser({ id, name = 'Anon' } = {}) {
  // default applies only if name === undefined
}
fetchUser({ id: 1 });              // name = 'Anon'
fetchUser({ id: 1, name: null });  // name = null â† default NOT applied
fetchUser({ id: 1, name: null ?? 'Anon' }); // 'Anon' (combine with ??)
\\\`\\\`\\\`

**Gotchas:**

**1. ?? aur || mix karne par parens zaroori:**
\\\`\\\`\\\`js
a || b ?? c;    // SyntaxError
(a || b) ?? c;  // OK
a || (b ?? c);  // OK
\\\`\\\`\\\`
Design decision â€” ambiguity ko force parenthesize karte hain.

**2. Optional chaining short-circuit expression ka whole:**
\\\`\\\`\\\`js
user?.profile.name.length;
// if user null â†’ undefined (profile.name.length NOT evaluated)
\\\`\\\`\\\`
Lekin:
\\\`\\\`\\\`js
user?.profile.name;
// if user exists but profile is null â†’ TypeError on .name!
\\\`\\\`\\\`
Har level par ?. likhna hoga chain safe banane ke liye.

**3. Don't overuse â€” ?? everywhere code smell:**
Agar aap har field par \\\`?.\\\` lagate ho type system (TypeScript) ka benefit kho dete ho. Compile-time guarantees ya runtime validation prefer karo.

**Interview answer:**
"Optional chaining ?. nested access ko safe banata hai â€” kisi bhi step par null/undefined mila to poori chain undefined return kar deti hai bina error ke. Three forms: property ?.a, dynamic ?.[key], function ?.(). Nullish coalescing ?? default fallback deta hai sirf null/undefined par â€” || ke saath 0, '', false legitimate values accidentally replace ho jaati hain. Main React me optional callbacks aur deep nested API responses ke liye combo use karta hu â€” \\\`user?.profile?.address?.city ?? 'Unknown'\\\`. ES2021 me ??=, ||=, &&= assignment operators bhi aa gaye. Ek baat â€” ?? aur || ek expression me mix karne par parens required, warna syntax error."`,
    example: `const user = {
  name: 'Rahul',
  profile: null,
  callbacks: {
    onSave: () => console.log('saved'),
  },
};

console.log(user?.profile?.city);              // undefined (no error)
console.log(user?.profile?.city ?? 'Unknown'); // 'Unknown'
console.log(user?.callbacks?.onSave?.());      // 'saved', then undefined
console.log(user?.callbacks?.onDelete?.());    // undefined (safe)

// ?? vs ||
const count = 0;
console.log(count || 'none');   // 'none' (bug)
console.log(count ?? 'none');   // 0

// Logical assignment
const cache = {};
cache.key ??= 'default';
console.log(cache.key); // 'default'
cache.key ??= 'other';
console.log(cache.key); // 'default' (unchanged)`,
  },
  {
    question: "Generators (function*) and yield",
    difficulty: 'Medium',
    answer: `Generators are functions declared with function* that can pause and resume. Calling a generator returns an iterator; each .next() call runs until the next yield, returns { value, done }, and pauses. They are the native way to produce lazy sequences â€” you can iterate huge or infinite ranges without materializing them. yield delegate (yield*) hands off to another iterable. Real uses in modern JS: custom iterators (anything behind for...of), state machines, async flows (older Redux-saga, co), stepping through tree structures, and producing values on demand. async generators (async function* with for await...of) handle streaming data. Generators are rarely used day-to-day but show deep JS knowledge in interviews.`,
    hinglish: `Generators advanced topic hai aur daily kaam me rarely use hote hain, lekin interview me isliye aate hain ki iterator protocol aur lazy evaluation samajhte ho ya nahi.

**Syntax â€” function*:**
\\\`\\\`\\\`js
function* counter() {
  yield 1;
  yield 2;
  yield 3;
}

const it = counter();
console.log(it.next()); // { value: 1, done: false }
console.log(it.next()); // { value: 2, done: false }
console.log(it.next()); // { value: 3, done: false }
console.log(it.next()); // { value: undefined, done: true }
\\\`\\\`\\\`

Generator call directly values nahi deti, iterator return karti hai. Har .next() me function next yield tak chalta hai, phir pause.

**for...of ke saath:**
\\\`\\\`\\\`js
for (const v of counter()) {
  console.log(v); // 1, 2, 3
}
\\\`\\\`\\\`

**Infinite sequences â€” lazy evaluation:**
\\\`\\\`\\\`js
function* naturals() {
  let n = 1;
  while (true) yield n++;
}

const it = naturals();
it.next().value; // 1
it.next().value; // 2
// kabhi khatam nahi hoti, lekin memory me sab numbers nahi
\\\`\\\`\\\`

Array banane ke bajaye jab zaroorat ho tabhi value compute hoti hai.

**Range generator:**
\\\`\\\`\\\`js
function* range(start, end, step = 1) {
  for (let i = start; i < end; i += step) yield i;
}

for (const x of range(0, 5)) console.log(x); // 0,1,2,3,4
[...range(1, 10, 2)]; // [1, 3, 5, 7, 9]
\\\`\\\`\\\`

**yield delegate (yield*) â€” compose iterables:**
\\\`\\\`\\\`js
function* inner() {
  yield 'b';
  yield 'c';
}

function* outer() {
  yield 'a';
  yield* inner();  // delegate
  yield 'd';
}

[...outer()]; // ['a', 'b', 'c', 'd']
\\\`\\\`\\\`

**Two-way communication â€” next(arg):**
\\\`\\\`\\\`js
function* convo() {
  const name = yield 'Your name?';
  yield \\\`Hello, \\\${name}!\\\`;
}

const g = convo();
console.log(g.next().value);        // 'Your name?'
console.log(g.next('Rahul').value); // 'Hello, Rahul!'
\\\`\\\`\\\`

Argument .next(value) me pass karte hain, aur wahi value previous yield expression ki banta hai. Yeh mechanism redux-saga aur co jaisi libraries ka base tha.

**return(), throw() methods:**
\\\`\\\`\\\`js
function* g() {
  try {
    yield 1;
    yield 2;
  } catch (e) {
    yield 'caught: ' + e;
  }
}

const it = g();
it.next();              // { value: 1, done: false }
it.throw('oops');       // { value: 'caught: oops', done: false }
it.return('bye');       // { value: 'bye', done: true }
\\\`\\\`\\\`

**Custom iterator banana â€” Symbol.iterator:**
\\\`\\\`\\\`js
class Playlist {
  constructor(songs) { this.songs = songs; }
  *[Symbol.iterator]() {
    for (const song of this.songs) yield song;
  }
}

const p = new Playlist(['A', 'B', 'C']);
for (const song of p) console.log(song);
[...p]; // ['A', 'B', 'C']
\\\`\\\`\\\`

Object ko iterable banane ka saaf way.

**Tree traversal:**
\\\`\\\`\\\`js
function* walk(node) {
  yield node.value;
  for (const child of node.children) yield* walk(child);
}

for (const v of walk(root)) console.log(v);
\\\`\\\`\\\`

**Async generators â€” async function* + for await...of:**
\\\`\\\`\\\`js
async function* fetchPages(url) {
  let next = url;
  while (next) {
    const res = await fetch(next).then(r => r.json());
    yield res.items;
    next = res.nextPage;
  }
}

for await (const items of fetchPages('/api/feed')) {
  render(items);
}
\\\`\\\`\\\`

Streaming / paginated APIs ke liye natural fit.

**Real-world usage:**
- **Redux-saga:** side effects declaratively (deprecated by redux-thunk + async/await for most teams).
- **Co, Koa old versions:** async flow before async/await.
- **Immer:** draft state (indirectly).
- **Backpressure / lazy pipelines.**
- **State machines.**

**Generators vs async/await:**
Async/await actually generators ke upar conceptually built hai â€” co library ne pehle generator + promise se async/await jaisa feel diya tha. Modern code me async/await use karte hain, generators sirf custom iterators aur streaming ke liye.

**Interview answer:**
"Generators function* se banate hain aur ek function jo pause/resume ho sakti hai. Call karne par iterator return hota hai; har .next() next yield tak run karta hai aur pause. Main use case lazy evaluation hai â€” infinite sequences, huge data ranges bina memory me poora rakhe, ya custom iterators via Symbol.iterator. yield* se dusre iterables delegate kar sakte hain, aur next(value) se generator ko input bhi de sakte hain. Modern code me async/await ne async flow me generators ki jagah le li hai, lekin streaming aur paginated APIs ke liye async generators with for await...of still elegant hain."`,
    example: `function* idGen() {
  let id = 1;
  while (true) yield id++;
}

const ids = idGen();
console.log(ids.next().value); // 1
console.log(ids.next().value); // 2

function* range(start, end) {
  for (let i = start; i <= end; i++) yield i;
}

[...range(1, 5)]; // [1, 2, 3, 4, 5]

// Delegated generator
function* fib(n) {
  let [a, b] = [0, 1];
  for (let i = 0; i < n; i++) {
    yield a;
    [a, b] = [b, a + b];
  }
}
[...fib(7)]; // [0, 1, 1, 2, 3, 5, 8]

// Custom iterable
const bag = {
  items: ['a', 'b', 'c'],
  *[Symbol.iterator]() { yield* this.items; },
};
for (const x of bag) console.log(x); // a, b, c`,
  },
  {
    question: "Web Workers in JavaScript",
    difficulty: 'Hard',
    answer: `Web Workers run JavaScript in a separate background thread so the main thread stays free for UI. The main thread and worker communicate only by messages â€” postMessage sends a copy (structured clone) or a Transferable for large buffers; the worker uses onmessage/postMessage back. Workers cannot touch the DOM or window, so they are suited for CPU-heavy tasks: image processing, parsing big JSON, cryptography, physics, parsing CSV, running WebAssembly. Three flavors: dedicated worker (one owner tab), shared worker (shared across tabs of same origin), service worker (separate model, used for offline/caching and push). In React or Node, a worker can prevent long computations from freezing the UI or blocking the event loop.`,
    hinglish: `JavaScript single-threaded hai â€” long work main thread par hoga to UI freeze ho jayegi. Web Workers isi problem ka solution hain.

**Problem â€” main thread kyun block hoti hai:**
\\\`\\\`\\\`js
function heavy() {
  let sum = 0;
  for (let i = 0; i < 1e10; i++) sum += i;
  return sum;
}
heavy(); // browser freeze ~15 sec, user kuch click nahi kar sakta
\\\`\\\`\\\`

Main thread me DOM, event handling, rendering sab chalta hai. CPU-heavy work isko block kar deta hai.

**Solution â€” Worker:**
Alag thread me calculation chalao, result postMessage se main thread ko.

**Basic setup â€” dedicated worker:**

**main.js:**
\\\`\\\`\\\`js
const worker = new Worker('./worker.js');

worker.postMessage({ type: 'compute', payload: 1e10 });

worker.onmessage = (e) => {
  console.log('Result:', e.data);
};

worker.onerror = (e) => {
  console.error('Worker error:', e.message);
};
\\\`\\\`\\\`

**worker.js:**
\\\`\\\`\\\`js
self.onmessage = (e) => {
  const { type, payload } = e.data;
  if (type === 'compute') {
    let sum = 0;
    for (let i = 0; i < payload; i++) sum += i;
    self.postMessage(sum);
  }
};
\\\`\\\`\\\`

Main thread continue chalti rehti hai while worker calculate karta hai.

**Module workers (ES modules):**
\\\`\\\`\\\`js
const worker = new Worker('./worker.mjs', { type: 'module' });
\\\`\\\`\\\`
Phir worker.js me import/export use kar sakte hain.

**Vite / Webpack me import syntax:**
\\\`\\\`\\\`js
// Vite
import MyWorker from './worker?worker';
const worker = new MyWorker();

// Inline
import MyWorker from './worker?worker&inline';
\\\`\\\`\\\`

**Kya worker me nahi mil sakta:**
- \\\`document\\\`, \\\`window\\\` nahi
- DOM methods nahi
- \\\`alert\\\`, \\\`confirm\\\` nahi
- localStorage nahi (sessionStorage bhi nahi) â€” IndexedDB mil sakta hai
- Parent se import nahi, sirf messages

**Kya milti hai:**
- \\\`fetch\\\`, \\\`XMLHttpRequest\\\`
- \\\`setTimeout\\\`, \\\`setInterval\\\`
- \\\`IndexedDB\\\`
- \\\`WebSocket\\\`
- \\\`crypto\\\`
- \\\`WebAssembly\\\`
- \\\`importScripts(url)\\\` â€” sync import (classic workers)
- \\\`Blob\\\`, \\\`FileReader\\\`
- \\\`Canvas\\\` via OffscreenCanvas

**Transferable objects â€” bada data efficiently:**
\\\`\\\`\\\`js
const buf = new ArrayBuffer(100_000_000);
worker.postMessage(buf, [buf]); // transfer ownership
// buf ab main thread me unusable (neutered)
\\\`\\\`\\\`
Without transfer: structured clone copy hota hai (slow for big data). Transfer me zero-copy â€” ownership move ho jati.

**Three types of workers:**

**1. Dedicated Worker** â€” one tab owns one worker. Most common.
**2. Shared Worker** â€” multiple tabs of same origin share one worker. Good for shared state.
**3. Service Worker** â€” separate model, mainly for offline caching, background sync, push notifications. Not for CPU work.

**Practical use cases:**
- Image / video processing (OffscreenCanvas se)
- Parsing big JSON / CSV
- PDF rendering (pdf.js worker)
- Cryptography (bcrypt, large hashing)
- Physics simulations, game logic
- Syntax highlighting of large text
- WebAssembly heavy computation

**Comlink library â€” RPC-style workers:**
Raw postMessage boilerplate kam karne ke liye:
\\\`\\\`\\\`js
// worker.js
import * as Comlink from 'comlink';
const api = {
  async compute(n) { /* heavy */ return result; },
};
Comlink.expose(api);

// main.js
import * as Comlink from 'comlink';
const api = Comlink.wrap(new Worker('./worker.js', { type: 'module' }));
const result = await api.compute(100); // feels like async function call
\\\`\\\`\\\`

**React pattern â€” custom hook:**
\\\`\\\`\\\`js
function useWorker() {
  const workerRef = useRef();
  useEffect(() => {
    workerRef.current = new Worker('./worker.js', { type: 'module' });
    return () => workerRef.current.terminate();
  }, []);

  const run = (data) => new Promise((resolve) => {
    workerRef.current.onmessage = (e) => resolve(e.data);
    workerRef.current.postMessage(data);
  });

  return run;
}
\\\`\\\`\\\`

**Node.js equivalent â€” worker_threads:**
\\\`\\\`\\\`js
const { Worker } = require('node:worker_threads');
const w = new Worker('./worker.js');
w.on('message', console.log);
w.postMessage({ data: 123 });
\\\`\\\`\\\`

**Interview answer:**
"Web Workers JavaScript ko alag thread me chalane dete hain so UI freeze nahi hoti. Main thread aur worker sirf postMessage/onmessage se communicate karte hain â€” structured clone ya Transferable for zero-copy of big ArrayBuffers. Worker DOM access nahi kar sakta, so sirf CPU work ke liye â€” parsing, crypto, image processing, WebAssembly. Three types: dedicated (one tab), shared (across tabs of same origin), service (offline caching). Raw API thodi ugly hai so teams Comlink jaisi library use karte hain jo workers ko async function calls jaisa feel deti hai. Node me equivalent worker_threads module."`,
    example: `// main.js
const worker = new Worker('./worker.js', { type: 'module' });

worker.postMessage({ nums: [1,2,3,4,5] });

worker.onmessage = (e) => {
  console.log('Sum:', e.data); // Sum: 15
};

// worker.js
self.onmessage = (e) => {
  const { nums } = e.data;
  const sum = nums.reduce((a, b) => a + b, 0);
  self.postMessage(sum);
};

// Transfer large buffer (zero-copy)
const buf = new ArrayBuffer(1_000_000);
worker.postMessage(buf, [buf]);

// Terminate when done
worker.terminate();`,
  },
  {
    question: "Race conditions in UI code â€” stale async results",
    difficulty: 'Hard',
    answer: `A race condition in UI happens when the result of a slower async request arrives after a newer one and overwrites the fresh state. The classic case is a search box: user types "re", then "rea", then "react" â€” three requests go out; "re"'s response arrives last and wipes out "react"'s results. Mitigations: AbortController to cancel earlier requests on each new one; a sequence id or latestRequestRef so late responses are ignored; debouncing the input so fewer requests fire; or a library like react-query that handles stale-response cancellation for you. In class components the same bug comes from setState on an unmounted component â€” the fix pattern is the same: cancel or ignore.`,
    hinglish: `Race condition production me real bugs ka cause banta hai aur interview me yeh dekhte hain ki async UI code me aap aware ho ya nahi.

**Problem â€” real world example:**
Search box me user tezi se type karta hai: "r" â†’ "re" â†’ "rea" â†’ "reac" â†’ "react"

Har keystroke par request jata hai:
\\\`\\\`\\\`js
useEffect(() => {
  fetch(\\\`/api/search?q=\\\${query}\\\`)
    .then(r => r.json())
    .then(setResults);
}, [query]);
\\\`\\\`\\\`

Network slow hai. Request timings:
- req1 ("r") dispatched 0ms, response at 800ms
- req2 ("re") dispatched 50ms, response at 200ms
- req3 ("rea") dispatched 100ms, response at 400ms
- req4 ("react") dispatched 200ms, response at 300ms

Response order: req2 (200ms) â†’ req4 (300ms) â†’ req3 (400ms) â†’ req1 (800ms)

Final setResults â€” req1 ka result! User "react" dekh raha hai input me, lekin results "r" ke hain. Bug.

**Mitigation 1 â€” AbortController:**
\\\`\\\`\\\`jsx
useEffect(() => {
  const ctrl = new AbortController();
  fetch(\\\`/api/search?q=\\\${query}\\\`, { signal: ctrl.signal })
    .then(r => r.json())
    .then(setResults)
    .catch(e => { if (e.name !== 'AbortError') console.error(e); });
  return () => ctrl.abort(); // query change par previous cancel
}, [query]);
\\\`\\\`\\\`

Har naye query par previous ka request cancel ho jata hai. Backend par bhi load kam.

**Mitigation 2 â€” Latest request id:**
Agar backend cancel support nahi karta, request id track karo:
\\\`\\\`\\\`jsx
const latestReq = useRef(0);

useEffect(() => {
  const id = ++latestReq.current;
  fetch(\\\`/api/search?q=\\\${query}\\\`)
    .then(r => r.json())
    .then(data => {
      if (id === latestReq.current) setResults(data);
      // late response just dropped
    });
}, [query]);
\\\`\\\`\\\`

Simple sequence number. Late response discard.

**Mitigation 3 â€” Debounce input:**
Request count kam karo â€” jab user type karna band kare tab fire:
\\\`\\\`\\\`jsx
useEffect(() => {
  const t = setTimeout(() => {
    fetch(\\\`/api/search?q=\\\${query}\\\`).then(r => r.json()).then(setResults);
  }, 300);
  return () => clearTimeout(t);
}, [query]);
\\\`\\\`\\\`

300ms idle hone par request. Race abhi bhi possible hai lekin kam.

**Best â€” combine debounce + abort:**
\\\`\\\`\\\`jsx
useEffect(() => {
  const ctrl = new AbortController();
  const t = setTimeout(() => {
    fetch(\\\`/api/search?q=\\\${query}\\\`, { signal: ctrl.signal })
      .then(r => r.json())
      .then(setResults)
      .catch(e => { if (e.name !== 'AbortError') console.error(e); });
  }, 300);
  return () => {
    clearTimeout(t);
    ctrl.abort();
  };
}, [query]);
\\\`\\\`\\\`

**Unmount setState warning â€” related bug:**
Component unmount ho gaya lekin pending request return karta hai aur setState chalaata hai:
\\\`\\\`\\\`jsx
useEffect(() => {
  fetch('/api/data').then(r => r.json()).then(setData);
  // unmount -> request still pending -> setState on unmounted component
}, []);
\\\`\\\`\\\`

React 18 me warning gone hai internally, lekin logical bug abhi bhi â€” unnecessary work.

Fix same pattern:
\\\`\\\`\\\`jsx
useEffect(() => {
  const ctrl = new AbortController();
  fetch('/api/data', { signal: ctrl.signal })
    .then(r => r.json())
    .then(setData)
    .catch(e => { if (e.name !== 'AbortError') console.error(e); });
  return () => ctrl.abort();
}, []);
\\\`\\\`\\\`

Ya mounted flag:
\\\`\\\`\\\`jsx
useEffect(() => {
  let mounted = true;
  fetch('/api/data').then(r => r.json()).then(d => {
    if (mounted) setData(d);
  });
  return () => { mounted = false; };
}, []);
\\\`\\\`\\\`

**react-query / tanstack-query automatically handles:**
\\\`\\\`\\\`js
const { data } = useQuery({
  queryKey: ['search', query],
  queryFn: ({ signal }) => fetch(\\\`/api/search?q=\\\${query}\\\`, { signal }).then(r => r.json()),
});
\\\`\\\`\\\`

Query key change par automatic cancellation, automatic stale handling. Isiliye production apps me log directly use nahi karte raw fetch.

**Multiple parallel requests â€” race amongst them:**
Agar 3 endpoints se data chahiye aur sab ek saath:
\\\`\\\`\\\`js
const [users, posts, comments] = await Promise.all([
  fetch('/api/users').then(r => r.json()),
  fetch('/api/posts').then(r => r.json()),
  fetch('/api/comments').then(r => r.json()),
]);
\\\`\\\`\\\`
Ye race NAHI hai â€” Promise.all wait karta hai sab complete hone ka. Lekin agar kahi kahi aap sequentially fire karte ho without await:
\\\`\\\`\\\`js
fetch('/api/users').then(setUsers);
fetch('/api/posts').then(setPosts);
// order of state updates not guaranteed
\\\`\\\`\\\`
Usually fine, lekin agar dependent state updates hain tebatch / useReducer use karo.

**Interview answer:**
"Race condition tab aati hai jab newer request ka result pehle aa gaya aur phir purana request ka slow response aake state overwrite kar deta hai â€” classic example search bar. Teen mitigations use karta hu: AbortController pass karke useEffect cleanup me previous request abort karna, ya ek latestReq ref rakhke late responses discard karna, aur input debounce taki unnecessary requests hi na chalen. Combined approach best hai. Production React apps me raw fetch rarely use karta hu â€” react-query ya SWR query key change par automatic cancellation aur stale handling karte hain. Unmount hone par bhi same pattern se setState leak avoid hoti hai."`,
    example: `// Buggy
function Search({ query }) {
  const [results, setResults] = useState([]);
  useEffect(() => {
    fetch(\`/api/search?q=\${query}\`).then(r => r.json()).then(setResults);
  }, [query]);
  return <List items={results} />;
}

// Fixed with AbortController + debounce
function SearchSafe({ query }) {
  const [results, setResults] = useState([]);
  useEffect(() => {
    const ctrl = new AbortController();
    const timer = setTimeout(() => {
      fetch(\`/api/search?q=\${query}\`, { signal: ctrl.signal })
        .then(r => r.json())
        .then(setResults)
        .catch(e => { if (e.name !== 'AbortError') console.error(e); });
    }, 300);
    return () => { clearTimeout(timer); ctrl.abort(); };
  }, [query]);
  return <List items={results} />;
}

// Latest-id approach (when abort not supported)
function SearchById({ query }) {
  const [results, setResults] = useState([]);
  const latest = useRef(0);
  useEffect(() => {
    const id = ++latest.current;
    fetch(\`/api/search?q=\${query}\`).then(r => r.json()).then(d => {
      if (id === latest.current) setResults(d);
    });
  }, [query]);
  return <List items={results} />;
}`,
  },

  {
    question: "BigInt â€” bade integers handle karna",
    difficulty: 'Medium',
    answer: `BigInt (ES2020) is a primitive type for integers beyond Number.MAX_SAFE_INTEGER (2^53 - 1). Create with the n suffix (123n) or the BigInt() constructor. Arithmetic works between two BigInts, but mixing BigInt with Number throws a TypeError â€” you must explicitly convert one side. BigInt supports +, -, *, /, %, **, and comparisons, but / truncates toward zero (no fractional result). Common uses: Twitter-style snowflake IDs, cryptographic computations, timestamps in microseconds, counters that could overflow. Note: JSON.stringify on BigInt throws, so you serialize it as a string. Performance is slower than Number.`,
    hinglish: `BigInt ES2020 me isliye aaya ki JavaScript ka Number 2^53-1 (9,007,199,254,740,991) se bada integer accurately store nahi kar sakta.

**Problem â€” large integers me precision loss:**
\\\`\\\`\\\`js
const big = 9007199254740993;
console.log(big);        // 9007199254740992 â† off by 1!
console.log(big + 1);    // 9007199254740992 (same, can't increment)

// Twitter / Discord snowflake IDs are 64-bit
const tweetId = 1234567890123456789;
console.log(tweetId); // 1234567890123456800 â† precision lost
\\\`\\\`\\\`

Isiliye bade IDs ko string ya BigInt me rakhte hain.

**BigInt banane ke 2 tareeke:**
\\\`\\\`\\\`js
const a = 123n;              // n suffix
const b = BigInt(456);       // from number
const c = BigInt('789');     // from string (safe for large)
const d = BigInt('0x1fffffffffffff'); // hex string ok
\\\`\\\`\\\`

**Max safe integer limits:**
\\\`\\\`\\\`js
Number.MAX_SAFE_INTEGER;  // 9007199254740991
Number.MIN_SAFE_INTEGER;  // -9007199254740991

// BigInt has no inherent limit (memory-bounded)
10n ** 100n; // works fine
\\\`\\\`\\\`

**Arithmetic â€” sirf BigInt ke saath BigInt:**
\\\`\\\`\\\`js
1n + 1n;           // 2n
10n * 10n;         // 100n
15n / 4n;          // 3n â† truncated, no decimals!
15n % 4n;          // 3n
2n ** 10n;         // 1024n

1n + 1;            // TypeError: Cannot mix BigInt and other types
\\\`\\\`\\\`

Mixing karne ke liye explicit conversion:
\\\`\\\`\\\`js
1n + BigInt(1);         // 2n
Number(1n) + 1;         // 2
\\\`\\\`\\\`

**Division truncates:**
\\\`\\\`\\\`js
10n / 3n;           // 3n (not 3.33)
-10n / 3n;          // -3n (truncates toward zero)
\\\`\\\`\\\`
Decimals chahiye to Number use karo ya scale up.

**Comparisons mix ho sakti hain (safe):**
\\\`\\\`\\\`js
1n < 2;             // true
1n === 1;           // false (different types)
1n == 1;            // true (loose equality coerces)
\\\`\\\`\\\`

**typeof:**
\\\`\\\`\\\`js
typeof 10n;         // 'bigint'
typeof 10;          // 'number'
\\\`\\\`\\\`

**Serialization â€” JSON.stringify throws:**
\\\`\\\`\\\`js
JSON.stringify({ id: 10n });
// TypeError: Do not know how to serialize a BigInt
\\\`\\\`\\\`

Fix â€” custom replacer:
\\\`\\\`\\\`js
JSON.stringify({ id: 10n }, (k, v) => typeof v === 'bigint' ? v.toString() : v);
// '{"id":"10"}'
\\\`\\\`\\\`

Receive side par string â†’ BigInt:
\\\`\\\`\\\`js
JSON.parse(str, (k, v) => k === 'id' ? BigInt(v) : v);
\\\`\\\`\\\`

**Array me BigInt:**
\\\`\\\`\\\`js
const arr = [1n, 2n, 3n];
arr.reduce((a, b) => a + b, 0n);  // 6n â€” seed bhi BigInt hona chahiye
\\\`\\\`\\\`

**Boolean coercion:**
\\\`\\\`\\\`js
Boolean(0n);         // false
Boolean(1n);         // true
if (0n) {}           // skipped
\\\`\\\`\\\`

**Performance considerations:**
BigInt slower hai Number se â€” arbitrary-precision math algorithm chalta hai. Jab actual need ho tabhi use karo (large IDs, crypto, huge counters). Default me Number use karte raho.

**Real-world use cases:**
- Twitter / X / Discord snowflake IDs (64-bit)
- Cryptography (RSA keys, hashes, nonces)
- Microsecond / nanosecond timestamps
- Lottery / probability with huge numbers
- Scientific calculations where overflow matters

**Database integration:**
Postgres BIGINT, MySQL BIGINT ke values 2^53 se bade ho sakte hain. Driver me ya ORM me BigInt handling configure karo warna silently precision loss hoga. Prisma me \\\`BigInt\\\` type hai jo JavaScript me bhi BigInt me aati hai.

**Mixing with Math:**
\\\`\\\`\\\`js
Math.max(1n, 2n);   // TypeError
\\\`\\\`\\\`
Math utilities BigInt accept nahi karti. Custom min/max likho:
\\\`\\\`\\\`js
const bigMax = (a, b) => a > b ? a : b;
\\\`\\\`\\\`

**Interview answer:**
"BigInt ES2020 primitive hai â€” arbitrary precision integers ke liye, Number.MAX_SAFE_INTEGER (2^53-1) se bade values handle karne ke liye. Suffix \\\`n\\\` ya \\\`BigInt()\\\` se banta hai. Main gotcha â€” BigInt ko Number ke saath mix nahi kar sakte directly, explicit conversion zaruri hai, aur division truncate karti hai (fractional nahi). JSON.stringify throw karta hai so network pe string me serialize karna padta hai. Use cases: Twitter-style IDs, crypto, large timestamps. Performance thodi slow hai Number se, so sirf jab actual need ho tab use karo."`,
    example: `const a = 123n;
const b = BigInt('9007199254740993');
console.log(a + b);                    // 9007199254740740114n... wait
console.log(typeof a);                 // 'bigint'

// Mixing error
try { console.log(1n + 1); } catch (e) { console.log(e.message); }

// Division truncates
console.log(10n / 3n);                 // 3n

// JSON â€” need custom replacer
const payload = { tweetId: 1234567890123456789n };
const s = JSON.stringify(payload, (k, v) => typeof v === 'bigint' ? v.toString() : v);
console.log(s); // {"tweetId":"1234567890123456789"}

// Round-trip
const parsed = JSON.parse(s, (k, v) => k === 'tweetId' ? BigInt(v) : v);
console.log(parsed.tweetId === 1234567890123456789n); // true`,
  },
  {
    question: "Symbol â€” unique keys aur well-known symbols",
    difficulty: 'Medium',
    answer: `Symbol is a primitive that is guaranteed unique â€” Symbol('x') !== Symbol('x') even with the same description. Create with Symbol(desc) or share via the global registry with Symbol.for(key). Main use: non-colliding object keys so a library can add properties to an object without clashing with user keys or other libraries. Symbols are not enumerated by for...in or Object.keys and are dropped by JSON.stringify â€” effectively "hidden". Well-known symbols (Symbol.iterator, Symbol.asyncIterator, Symbol.toPrimitive, etc.) let classes customize built-in behaviours like for...of, string conversion, instanceof.`,
    hinglish: `Symbol ES6 me aaya aur beginners ko pehle useless lagta hai â€” lekin iterators, Redux action types, library internals me widely use hota hai.

**Core property â€” uniqueness:**
\\\`\\\`\\\`js
const a = Symbol('id');
const b = Symbol('id');
console.log(a === b);    // false â€” har Symbol unique
console.log(a.toString()); // 'Symbol(id)'
console.log(a.description); // 'id'
\\\`\\\`\\\`

String 'id' sirf debugging label hai, uniqueness nahi deta.

**Primary use â€” unique object keys:**
Imagine library add karti hai metadata to objects:
\\\`\\\`\\\`js
// Library code
const INTERNAL = Symbol('internal');
export function wrap(obj) {
  obj[INTERNAL] = { created: Date.now() };
  return obj;
}

// User code
const user = { name: 'Rahul' };
wrap(user);
user.name;    // 'Rahul' (undisturbed)
user[INTERNAL]; // user ko ye key pata nahi, agar apna 'internal' bhi add kare to collision nahi
\\\`\\\`\\\`

String keys me 'internal' already use ho sakta hai, Symbol me collision guaranteed nahi.

**Enumeration â€” hidden by default:**
\\\`\\\`\\\`js
const id = Symbol('id');
const obj = { name: 'A', [id]: 42 };

Object.keys(obj);              // ['name'] â€” symbol excluded
Object.getOwnPropertyNames(obj); // ['name']
for (const k in obj) console.log(k); // 'name' only

// Specific symbol enumeration:
Object.getOwnPropertySymbols(obj); // [Symbol(id)]
Reflect.ownKeys(obj);               // ['name', Symbol(id)] â€” both
\\\`\\\`\\\`

JSON.stringify bhi symbols drop karta hai:
\\\`\\\`\\\`js
JSON.stringify({ [Symbol('x')]: 1, name: 'A' });
// '{"name":"A"}' â€” symbol key gone
\\\`\\\`\\\`

**Symbol.for â€” global registry:**
Jab across files/modules same Symbol chahiye:
\\\`\\\`\\\`js
const a = Symbol.for('shared');
const b = Symbol.for('shared');
a === b;  // true â€” same from registry

Symbol.keyFor(a); // 'shared' â€” inverse lookup
\\\`\\\`\\\`

Normal \\\`Symbol()\\\` har call par naya banata hai; \\\`Symbol.for()\\\` registry se same return karta hai.

**Well-known symbols â€” built-in behaviors customize:**

**Symbol.iterator â€” iterable banata hai:**
\\\`\\\`\\\`js
class Range {
  constructor(start, end) { this.start = start; this.end = end; }
  [Symbol.iterator]() {
    let current = this.start;
    const end = this.end;
    return {
      next() {
        return current < end
          ? { value: current++, done: false }
          : { value: undefined, done: true };
      }
    };
  }
}

for (const v of new Range(1, 4)) console.log(v); // 1, 2, 3
[...new Range(1, 4)]; // [1, 2, 3]
\\\`\\\`\\\`

**Symbol.asyncIterator â€” for await...of:**
\\\`\\\`\\\`js
const stream = {
  async *[Symbol.asyncIterator]() {
    yield await fetch('/page/1').then(r => r.json());
    yield await fetch('/page/2').then(r => r.json());
  }
};

for await (const page of stream) {
  console.log(page);
}
\\\`\\\`\\\`

**Symbol.toPrimitive â€” custom conversion:**
\\\`\\\`\\\`js
const money = {
  amount: 100,
  [Symbol.toPrimitive](hint) {
    if (hint === 'number') return this.amount;
    if (hint === 'string') return \\\`$\\\${this.amount}\\\`;
    return this.amount; // default
  }
};

+money;         // 100 (number hint)
\\\`\\\`\\\${money}\\\`;   // '$100' (string hint)
money + '';     // '100' (default hint)
\\\`\\\`\\\`

**Symbol.hasInstance â€” instanceof customize:**
\\\`\\\`\\\`js
class Even {
  static [Symbol.hasInstance](val) {
    return typeof val === 'number' && val % 2 === 0;
  }
}

4 instanceof Even;  // true
5 instanceof Even;  // false
\\\`\\\`\\\`

**Redux action types â€” common pattern:**
Pehle magic strings:
\\\`\\\`\\\`js
const ADD = 'ADD'; // hard-coded, collision possible
\\\`\\\`\\\`
Symbols se:
\\\`\\\`\\\`js
export const ADD = Symbol('ADD');
// consumers can import ADD and compare, no collision risk
\\\`\\\`\\\`

Lekin Redux practically strings use karta hai (serializable, dev tools dikhati hain). So this pattern not common in Redux.

**Cannot be new'd:**
\\\`\\\`\\\`js
new Symbol();  // TypeError
\\\`\\\`\\\`
Primitive hai, constructor nahi.

**Cannot auto-convert to string:**
\\\`\\\`\\\`js
const s = Symbol('x');
'hello ' + s;        // TypeError
\\\`\\\`\\\`\\\${s}\\\`\\\`\\\`;       // 'Symbol(x)' â€” template literal explicit toString karta hai
s.toString();        // 'Symbol(x)'
\\\`\\\`\\\`

**Interview answer:**
"Symbol ES6 me unique primitive hai â€” har Symbol() call naya unique value deta hai even same description ke saath. Primary use non-colliding object keys hai â€” libraries metadata add kar sakti hain bina user ke keys se clash kiye. Symbols enumeration me hidden hote hain (Object.keys, for...in, JSON.stringify ignore karte hain) â€” getOwnPropertySymbols se access karna padta hai. Well-known symbols jaise Symbol.iterator, Symbol.asyncIterator, Symbol.toPrimitive classes ko built-in JS behaviors customize karne dete hain â€” for...of me iterable banana, custom string/number conversion. Global sharing ke liye Symbol.for(key) registry hai."`,
    example: `const a = Symbol('id');
const b = Symbol('id');
console.log(a === b);           // false

// Hidden key
const user = { name: 'Rahul', [a]: 42 };
console.log(Object.keys(user)); // ['name']
console.log(user[a]);           // 42

// Global registry
const s1 = Symbol.for('session');
const s2 = Symbol.for('session');
console.log(s1 === s2);         // true

// Custom iterable
const bag = {
  items: ['x', 'y', 'z'],
  *[Symbol.iterator]() { yield* this.items; },
};
for (const v of bag) console.log(v); // x, y, z

// toPrimitive
const money = {
  amount: 100,
  [Symbol.toPrimitive](hint) {
    return hint === 'string' ? \`$\${this.amount}\` : this.amount;
  },
};
console.log(+money);              // 100
console.log(\`Price: \${money}\`);  // "Price: $100"`,
  },
  {
    question: "WeakMap aur WeakSet â€” kyun aur kab use karen",
    difficulty: 'Hard',
    answer: `WeakMap and WeakSet hold weak references to their keys/values (objects only â€” primitives not allowed). "Weak" means they don't prevent garbage collection: if the key object has no other references, it gets collected and its entry is automatically removed from the WeakMap/WeakSet. This solves a leak problem Map has â€” a Map holds strong references so a long-lived Map pinning objects prevents GC. Trade-offs: not iterable (no .size, no for...of, no .forEach, no .keys()), only three methods (set/get/has/delete for WeakMap). Use cases: per-DOM-node metadata, caches tied to object lifetimes, private data for class instances, React/library hidden state.`,
    hinglish: `WeakMap aur WeakSet memory management aur library design me important hain, lekin daily kaam me kam dikhte hain. Interview me isliye poochhte hain ki garbage collection ki understanding test ho.

**Problem â€” Map leak kar sakta hai:**
\\\`\\\`\\\`js
const cache = new Map();

function trackUser(user) {
  cache.set(user, { lastSeen: Date.now() });
}

let alice = { name: 'Alice' };
trackUser(alice);

alice = null;  // alice ki "normal" reference hatai
// lekin cache abhi bhi strong reference hold karti hai!
// Alice object GC nahi hoga, memory leak.
\\\`\\\`\\\`

Map ki keys strong references hain â€” key object GC-able nahi jab tak Map me hai.

**WeakMap â€” weak references:**
\\\`\\\`\\\`js
const cache = new WeakMap();

function trackUser(user) {
  cache.set(user, { lastSeen: Date.now() });
}

let alice = { name: 'Alice' };
trackUser(alice);

alice = null;
// Ab Alice ka koi normal reference nahi
// WeakMap ki key weak hai â†’ GC free kar degi
// cache entry bhi auto-remove ho jati hai
\\\`\\\`\\\`

**Restrictions:**

**1. Keys only objects (WeakMap) / only objects (WeakSet):**
\\\`\\\`\\\`js
const wm = new WeakMap();
wm.set('string', 1);     // TypeError
wm.set(123, 1);           // TypeError
wm.set({}, 1);            // OK

const ws = new WeakSet();
ws.add({});               // OK
ws.add('x');              // TypeError
\\\`\\\`\\\`
(ES2023 me Symbols bhi allowed hain â€” \\\`wm.set(Symbol('x'), 1)\\\`.)

**2. Not iterable â€” no size, no forEach, no keys():**
\\\`\\\`\\\`js
const wm = new WeakMap();
wm.size;              // undefined (property doesn't exist)
for (const x of wm) { } // TypeError: wm is not iterable
wm.forEach(...);      // TypeError
\\\`\\\`\\\`

Reason: agar iterate kar sakte to weak purpose defeat â€” tum references bana lete entries pe aur objects alive rahte.

**Sirf 4 methods:**
\\\`\\\`\\\`js
wm.set(obj, value);
wm.get(obj);         // undefined if not present
wm.has(obj);         // true/false
wm.delete(obj);
\\\`\\\`\\\`

WeakSet similar â€” add, has, delete.

**Use case 1 â€” per-DOM-node metadata:**
\\\`\\\`\\\`js
const nodeData = new WeakMap();

function markNode(el, info) {
  nodeData.set(el, info);
}

// Jab DOM se element remove ho aur sari references chhoot jayen, metadata auto-gone
\\\`\\\`\\\`

**Use case 2 â€” private data for class instances (pre-# fields):**
\\\`\\\`\\\`js
const privateData = new WeakMap();

class User {
  constructor(name, password) {
    this.name = name;
    privateData.set(this, { password });
  }
  checkPassword(p) {
    return privateData.get(this).password === p;
  }
}
\\\`\\\`\\\`

User instance GC hoga to password info bhi. Modern code me \\\`#private\\\` fields use karte hain, but WeakMap pattern still useful.

**Use case 3 â€” caching expensive computation per object:**
\\\`\\\`\\\`js
const cache = new WeakMap();

function heavyComputation(obj) {
  if (cache.has(obj)) return cache.get(obj);
  const result = /* expensive */;
  cache.set(obj, result);
  return result;
}
\\\`\\\`\\\`

Caller ko manual cleanup ki zarurat nahi â€” obj GC hone par cache entry bhi.

**Use case 4 â€” track "visited" objects:**
\\\`\\\`\\\`js
const visited = new WeakSet();

function process(node) {
  if (visited.has(node)) return; // cycle detected
  visited.add(node);
  node.children.forEach(process);
}
\\\`\\\`\\\`

Graph/tree traversal me cycles prevent karna, bina memory leak kiye.

**Map vs WeakMap decision:**

| Feature | Map | WeakMap |
|---------|-----|---------|
| Key type | any | object (+ ES2023 Symbol) |
| Iterate | yes | no |
| size | yes | no |
| Keys GC-able | no (strong) | yes (weak) |
| Serializable | partially | no |

Use **Map** when:
- Need to iterate entries
- Keys are primitives (strings, numbers)
- Want explicit size/clear
- Serialization needed

Use **WeakMap** when:
- Keys are objects with independent lifecycle
- Memory leak concern (long-lived map)
- Want tight coupling between key lifetime and entry

**FinalizationRegistry â€” advanced related topic:**
Observe when a weakly-held object is GC'd:
\\\`\\\`\\\`js
const registry = new FinalizationRegistry((heldValue) => {
  console.log('Collected:', heldValue);
});

let target = { name: 'A' };
registry.register(target, 'A-info');
target = null; // eventually: 'Collected: A-info'
\\\`\\\`\\\`
Caveat: timing not guaranteed, don't rely on this for correctness.

**Interview answer:**
"WeakMap aur WeakSet weak references hold karte hain object keys ke â€” jab key ka koi normal reference nahi rehta, GC uske entry ko auto-remove kar deti hai. Yeh Map/Set ke memory-leak problem ko solve karta hai jab long-lived mapping objects ko pin kar leti hai. Restrictions: keys must be objects, not iterable, no size/forEach. Main use karta hu per-object metadata ke liye, caches jo object lifetime se tied honi chahiye, aur library internals me private state per instance. Modern code me # private class fields ne kuch patterns replace kiye, but WeakMap library design me abhi bhi standard tool hai."`,
    example: `const wm = new WeakMap();

let obj = { id: 1 };
wm.set(obj, { meta: 'important' });

console.log(wm.get(obj));   // { meta: 'important' }
console.log(wm.has(obj));   // true

obj = null;
// WeakMap entry ab orphan â€” next GC cycle me remove ho jayegi

// Use case: per-element event tracker
const eventCounts = new WeakMap();
function track(el) {
  const current = eventCounts.get(el) ?? 0;
  eventCounts.set(el, current + 1);
}

// Private data pattern
const PRIVATE = new WeakMap();
class Account {
  constructor(bal) { PRIVATE.set(this, { bal }); }
  balance() { return PRIVATE.get(this).bal; }
}
const a = new Account(100);
console.log(a.balance());   // 100
console.log(a.bal);         // undefined (hidden)

// WeakSet for visited
const seen = new WeakSet();
function process(node) {
  if (seen.has(node)) return;
  seen.add(node);
}`,
  },
  {
    question: "const vs Object.freeze â€” real immutability ka difference",
    difficulty: 'Medium',
    answer: `const only prevents re-assigning the variable binding. The thing it points at can still change â€” const user = {}; user.name = 'A' is fine. Object.freeze(obj) shallow-freezes the object itself: existing properties become non-writable and non-configurable, and new ones cannot be added. But nested objects are untouched â€” obj.nested.x = 1 still works. For deep immutability you either recursively freeze, or use libraries like Immer / Immutable.js. In strict mode, writing to a frozen property throws; in sloppy mode it silently fails. React treats state as immutable by convention but doesn't actually freeze it â€” you have to spread/clone and set the new value.`,
    hinglish: `Yeh beginner ka #1 confusion hai â€” "mai to const se banaya tha, modify kyun ho gaya?"

**const â€” sirf binding freeze:**
\\\`\\\`\\\`js
const name = 'Rahul';
name = 'Amit';          // TypeError: Assignment to constant

const user = { age: 25 };
user = { age: 30 };     // TypeError (re-assign binding)
user.age = 30;          // OK! property mutate kar sakte hain
user.city = 'Delhi';    // OK! add bhi kar sakte hain
\\\`\\\`\\\`

const sirf "is variable name ko doosra reference mat de" guarantee karta hai. Underlying object pe koi lock nahi.

**Object.freeze â€” shallow freeze of object:**
\\\`\\\`\\\`js
const user = Object.freeze({ age: 25 });
user.age = 30;          // silently fails (sloppy) / TypeError (strict)
user.city = 'Delhi';    // silently fails / TypeError
delete user.age;        // silently fails / TypeError

console.log(user);      // { age: 25 } unchanged
Object.isFrozen(user);  // true
\\\`\\\`\\\`

**Shallow â€” nested untouched:**
\\\`\\\`\\\`js
const config = Object.freeze({
  server: { port: 3000 },
  tags: ['a', 'b'],
});

config.server = {};         // fails â† top level frozen
config.server.port = 4000;  // works! â† nested NOT frozen
config.tags.push('c');       // works!
console.log(config.server.port); // 4000
console.log(config.tags);        // ['a', 'b', 'c']
\\\`\\\`\\\`

**Deep freeze â€” manual recursion:**
\\\`\\\`\\\`js
function deepFreeze(obj) {
  Object.keys(obj).forEach((key) => {
    if (typeof obj[key] === 'object' && obj[key] !== null) {
      deepFreeze(obj[key]);
    }
  });
  return Object.freeze(obj);
}

const locked = deepFreeze({ server: { port: 3000 } });
locked.server.port = 4000; // fails / throws
console.log(locked.server.port); // 3000
\\\`\\\`\\\`

**Strict mode behavior difference:**
\\\`\\\`\\\`js
const x = Object.freeze({ a: 1 });

// Non-strict (sloppy):
x.a = 2; // silently ignored, no error

// Strict:
'use strict';
x.a = 2; // TypeError: Cannot assign to read only property 'a'
\\\`\\\`\\\`
ES modules strict by default, so error aata hai.

**Object.freeze vs Object.seal vs Object.preventExtensions:**

| Method | Add props | Remove props | Modify existing | Reconfigure |
|--------|-----------|--------------|-----------------|-------------|
| preventExtensions | âŒ | âœ… | âœ… | âœ… |
| seal | âŒ | âŒ | âœ… | âŒ |
| freeze | âŒ | âŒ | âŒ | âŒ |

\\\`\\\`\\\`js
Object.preventExtensions(obj); // no new keys, but existing modifiable
Object.seal(obj);              // locked keys, values still mutable
Object.freeze(obj);            // fully locked (shallow)
\\\`\\\`\\\`

**Checking frozen status:**
\\\`\\\`\\\`js
Object.isFrozen(obj);
Object.isSealed(obj);
Object.isExtensible(obj);
\\\`\\\`\\\`

**Array freeze:**
\\\`\\\`\\\`js
const arr = Object.freeze([1, 2, 3]);
arr.push(4);        // TypeError
arr[0] = 99;        // fails
arr.length = 0;     // fails
\\\`\\\`\\\`

**React state â€” convention vs enforcement:**
React assumes state is immutable but doesn't actually freeze it:
\\\`\\\`\\\`jsx
const [user, setUser] = useState({ name: 'A' });

// BAD â€” mutation, React doesn't detect, no re-render
user.name = 'B';
setUser(user);

// GOOD â€” new reference
setUser({ ...user, name: 'B' });
\\\`\\\`\\\`
Agar Object.freeze() lagao state me, mutation attempts error throw karenge â€” development me useful to catch bugs.

**Performance:**
Object.freeze() V8 me optimizations block kar sakti hai (hidden class transitions). Hot paths me heavy use se performance drop ho sakta hai. Config objects pe fine, large game state objects pe measure karo.

**Libraries for deep immutability:**
- **Immer:** mutable "draft" likho, immutable result banata hai (React/Redux standard).
- **Immutable.js:** persistent data structures (Map, List) with structural sharing.
- **TypeScript's \\\`readonly\\\`:** compile-time check, runtime me koi effect nahi.

**Interview answer:**
"const sirf variable binding ko freeze karta hai â€” reference change nahi kar sakte, lekin underlying object/array ki properties/elements freely modify ho sakti hain. Object.freeze shallow lock karta hai â€” top-level properties non-writable aur non-configurable ho jati hain, but nested objects untouched. Real immutability ke liye deepFreeze recursion karni padti hai, ya Immer/Immutable.js jaisi library. React me mutation silent bug ka cause banta hai â€” dev me Object.freeze lagana helpful hai mutation catch karne ke liye, production me Immer use karte hain."`,
    example: `const user = { name: 'A', meta: { role: 'admin' } };

// const doesn't prevent mutation
user.name = 'B';        // works
console.log(user.name); // 'B'

// Freeze top level
Object.freeze(user);
try { user.name = 'C'; } catch (e) { console.log(e.message); }
console.log(user.name); // 'B' (unchanged in strict mode)

// But nested still mutable!
user.meta.role = 'user';
console.log(user.meta.role); // 'user' â† changed

// Deep freeze
function deepFreeze(o) {
  Object.values(o).forEach(v => {
    if (v && typeof v === 'object') deepFreeze(v);
  });
  return Object.freeze(o);
}

const locked = deepFreeze({ a: { b: 1 } });
try { locked.a.b = 99; } catch (e) { console.log('deep frozen:', e.message); }
console.log(locked.a.b); // 1`,
  },
  {
    question: "encodeURIComponent vs encodeURI â€” URL encoding",
    difficulty: 'Medium',
    answer: `Both percent-encode characters that are unsafe in URLs, but they treat different character sets as safe. encodeURI is for encoding a whole URL â€” it leaves reserved characters like :, /, ?, #, &, =, @ intact. encodeURIComponent is for a single query parameter value â€” it encodes those reserved characters so they don't break the URL structure. Rule: use encodeURIComponent for every piece you plug into a URL (names, query values, path segments with spaces), use encodeURI only if you already have a full URL that you just need to make safe. Pair with decodeURIComponent / decodeURI on receive. For building complex URLs, URL and URLSearchParams classes do the encoding automatically.`,
    hinglish: `URL encoding bug production me subtle breakage deta hai â€” "John Doe" ya "a&b" query me daalna aur URL malformed ho jana.

**Problem â€” kyun encoding chahiye:**
URL me kuch characters reserved hain â€” \\\`/\\\`, \\\`?\\\`, \\\`&\\\`, \\\`=\\\`, \\\`#\\\`, \\\`:\\\`, space, etc. Agar user data me ye characters hon, URL structure break ho jati hai.

\\\`\\\`\\\`js
const name = 'John & Jane';
const url = \\\`/search?q=\\\${name}\\\`;
// '/search?q=John & Jane' â€” space URL me invalid, & second query param samjha jayega
\\\`\\\`\\\`

**encodeURIComponent â€” single piece encode:**
\\\`\\\`\\\`js
encodeURIComponent('John Doe');    // 'John%20Doe'
encodeURIComponent('a&b=c');       // 'a%26b%3Dc'
encodeURIComponent('/path');       // '%2Fpath' â† / bhi encoded
encodeURIComponent('hello world');  // 'hello%20world'
encodeURIComponent('à¤°à¤¾à¤¹à¥à¤²');        // '%E0%A4%B0%E0%A4%BE%E0%A4%B9%E0%A5%81%E0%A4%B2'
\\\`\\\`\\\`

Unsafe characters + reserved characters sab encode. Use for: query param values, path segments with special chars.

\\\`\\\`\\\`js
const name = 'John & Jane';
const url = \\\`/search?q=\\\${encodeURIComponent(name)}\\\`;
// '/search?q=John%20%26%20Jane' â€” safe
\\\`\\\`\\\`

**encodeURI â€” whole URL encode:**
\\\`\\\`\\\`js
encodeURI('https://example.com/path with space?q=a b');
// 'https://example.com/path%20with%20space?q=a%20b'

encodeURI('a&b');  // 'a&b' â† & reserved, NOT encoded
encodeURI('/path?x=1&y=2'); // '/path?x=1&y=2' â† structure preserved
\\\`\\\`\\\`

Spaces encode karta hai lekin \\\`? & = / # :\\\` chhodta hai (URL structure chars).

**Encoded character sets:**

encodeURI preserves (does NOT encode):
\\\`\\\`\\\`
A-Z a-z 0-9 ; , / ? : @ & = + $ - _ . ! ~ * ' ( ) #
\\\`\\\`\\\`

encodeURIComponent preserves only:
\\\`\\\`\\\`
A-Z a-z 0-9 - _ . ! ~ * ' ( )
\\\`\\\`\\\`

encodeURIComponent is more aggressive â€” it encodes even URL-structure characters.

**Jab galat choose karte ho:**

**Bug 1 â€” encodeURI for query value:**
\\\`\\\`\\\`js
const email = 'test@example.com';
const url = \\\`/user?email=\\\${encodeURI(email)}\\\`;
// '/user?email=test@example.com' â€” @ not encoded
// Server depending on framework, '@' problem ho sakti hai some setups me
\\\`\\\`\\\`

**Bug 2 â€” encodeURIComponent for full URL:**
\\\`\\\`\\\`js
const full = encodeURIComponent('https://example.com?q=hi');
// 'https%3A%2F%2Fexample.com%3Fq%3Dhi' â€” URL ruined
\\\`\\\`\\\`

**Bug 3 â€” no encoding at all:**
\\\`\\\`\\\`js
const search = 'a=b&c=d';
fetch(\\\`/api?q=\\\${search}\\\`);
// server reads q=a, c=d as separate params â€” bug
\\\`\\\`\\\`

**Modern best â€” URL / URLSearchParams:**
Manual encoding karne ki zarurat nahi, built-in classes handle karti hain:

\\\`\\\`\\\`js
const url = new URL('/api/search', 'https://example.com');
url.searchParams.set('q', 'John & Jane');
url.searchParams.set('page', '2');
console.log(url.toString());
// 'https://example.com/api/search?q=John+%26+Jane&page=2'
\\\`\\\`\\\`

URLSearchParams values ko automatically encode karta hai (note: space becomes \\\`+\\\` in form-encoded, equivalent).

**Parse incoming URL:**
\\\`\\\`\\\`js
const u = new URL('https://x.com/a?q=John%20%26%20Jane');
u.searchParams.get('q'); // 'John & Jane' â€” automatically decoded
\\\`\\\`\\\`

**Decode â€” reverse:**
\\\`\\\`\\\`js
decodeURIComponent('John%20%26%20Jane');  // 'John & Jane'
decodeURI('path%20with%20space');          // 'path with space'
\\\`\\\`\\\`

**Edge case â€” malformed encoding throws:**
\\\`\\\`\\\`js
decodeURIComponent('%E0'); // URIError (incomplete)
\\\`\\\`\\\`
Try/catch karo user input decode karte waqt.

**Form data (application/x-www-form-urlencoded):**
Historically forms space ko \\\`+\\\` me encode karte the. Modern URLSearchParams same follow karti hai:
\\\`\\\`\\\`js
new URLSearchParams({ q: 'hi there' }).toString();
// 'q=hi+there' â† space as +

encodeURIComponent('hi there');
// 'hi%20there' â† space as %20
\\\`\\\`\\\`
Both decode to same on server usually.

**Rule of thumb table:**
- Query param value â†’ \\\`encodeURIComponent\\\` ya URLSearchParams
- Path segment with spaces â†’ \\\`encodeURIComponent\\\`
- Already-built full URL (whole string) â†’ \\\`encodeURI\\\`
- Building URL from scratch â†’ URL + URLSearchParams
- Fragment (#section): \\\`encodeURIComponent\\\` for the value

**Interview answer:**
"Dono URL me unsafe characters ko percent-encode karte hain lekin alag scope. encodeURI poori URL ke liye hai â€” reserved chars jaise \\\`/ ? & = #\\\` ko chhodta hai taki URL structure intact rahe. encodeURIComponent single piece ke liye hai â€” jaise query param ka value ya path segment â€” aggressive encoding karti hai including reserved chars. Rule: har variable piece ko encodeURIComponent se wrap karo, poore URL par kabhi nahi. Modern code me main URL aur URLSearchParams classes use karta hu â€” automatic encoding/decoding handle kar leti hain aur manual bugs se bachati hain."`,
    example: `const name = 'John & Jane';
const email = 'a+b@test.com';

// Manual encoding
const url1 = \`/search?name=\${encodeURIComponent(name)}&email=\${encodeURIComponent(email)}\`;
console.log(url1);
// '/search?name=John%20%26%20Jane&email=a%2Bb%40test.com'

// encodeURI preserves @, /, ? â€” wrong for a value
console.log(encodeURI(name));  // 'John%20&%20Jane' â€” & stays, breaks query

// URL + URLSearchParams (preferred)
const u = new URL('/search', 'https://example.com');
u.searchParams.set('name', name);
u.searchParams.set('email', email);
console.log(u.toString());
// 'https://example.com/search?name=John+%26+Jane&email=a%2Bb%40test.com'

// Parse back
const parsed = new URL(u);
console.log(parsed.searchParams.get('name'));  // 'John & Jane' (decoded)`,
  },
  {
    question: "Array.some vs Array.every",
    difficulty: 'Medium',
    answer: `some returns true if at least one element matches the predicate; every returns true only if all elements match. Both short-circuit â€” some stops at the first true, every stops at the first false â€” so they are efficient on large arrays. Edge case: some([]) is false, every([]) is true (vacuous truth: with no counterexample, the claim holds). Use some for existence checks ("are there any admins?") and every for validation ("are all fields filled?"). Pair them with filter, find, and includes â€” they share a family of predicate-based array methods.`,
    hinglish: `Yeh common interview question hai aur daily coding me widely use hoti hain â€” validation, permissions, feature flags.

**Signatures:**
\\\`\\\`\\\`js
arr.some((item, index, array) => boolean)     // true if at least one matches
arr.every((item, index, array) => boolean)    // true if all match
\\\`\\\`\\\`

**Basic examples:**
\\\`\\\`\\\`js
const nums = [1, 2, 3, 4, 5];

nums.some(n => n > 3);      // true (4, 5 match)
nums.some(n => n > 10);     // false

nums.every(n => n > 0);     // true (all positive)
nums.every(n => n > 3);     // false (1, 2, 3 don't)
\\\`\\\`\\\`

**Short-circuit â€” performance:**
\\\`\\\`\\\`js
const huge = Array(1_000_000).fill(1);
huge[0] = 999;

huge.some(n => n === 999);   // runs 1 iteration â† stops at first true
huge.every(n => n === 1);    // runs 2 iterations â† stops at first false (index 0)
\\\`\\\`\\\`

**Empty array â€” vacuous truth gotcha:**
\\\`\\\`\\\`js
[].some(() => true);         // false (no element matches)
[].every(() => false);       // true  â† surprising!
\\\`\\\`\\\`

Mathematical: "all x in empty set have property P" trivially true because no counterexample exists. Code me ye bug ka source ban sakta hai:
\\\`\\\`\\\`js
function canSubmit(errors) {
  return errors.every(e => e === null);
}
canSubmit([]);  // true â† even without checking, considered valid
\\\`\\\`\\\`
Fix:
\\\`\\\`\\\`js
return errors.length > 0 && errors.every(e => e === null);
\\\`\\\`\\\`

**Common use cases:**

**some â€” existence check:**
\\\`\\\`\\\`js
const users = [{ role: 'user' }, { role: 'admin' }];
const hasAdmin = users.some(u => u.role === 'admin');  // true

const items = [{ valid: true }, { valid: false }];
const hasInvalid = items.some(i => !i.valid);  // true
\\\`\\\`\\\`

**every â€” validation:**
\\\`\\\`\\\`js
const form = { name: 'A', email: 'a@b.com', phone: '123' };
const filled = Object.values(form).every(v => v?.length > 0);  // true

const permissions = ['read', 'write', 'delete'];
const hasAllPerms = required.every(p => permissions.includes(p));
\\\`\\\`\\\`

**React â€” enable submit button:**
\\\`\\\`\\\`jsx
<button disabled={!fields.every(f => f.valid)}>Submit</button>
\\\`\\\`\\\`

**React â€” show warning if any unread:**
\\\`\\\`\\\`jsx
{notifications.some(n => !n.read) && <Badge />}
\\\`\\\`\\\`

**Chaining with other methods:**
\\\`\\\`\\\`js
// At least one expensive item
cart.filter(i => i.quantity > 0).some(i => i.price > 1000);

// All active users verified
users.filter(u => u.active).every(u => u.verified);
\\\`\\\`\\\`

**some vs find vs includes decision:**

\\\`\\\`\\\`js
const arr = [1, 2, 3];

arr.includes(2);              // true (primitive equality)
arr.some(x => x === 2);       // true
arr.find(x => x === 2);       // 2
arr.indexOf(2);               // 1

// Objects â€” includes doesn't work (reference equality)
const items = [{id: 1}, {id: 2}];
items.includes({id: 2});      // false (new object)
items.some(i => i.id === 2);  // true â† correct
\\\`\\\`\\\`

For primitives: \\\`includes\\\` saaf-saaf. For objects by field: \\\`some\\\`.

**Boolean wrapping with !!:**
\\\`\\\`\\\`js
const anyAdmin = !!users.find(u => u.isAdmin);  // works but weird
const anyAdmin2 = users.some(u => u.isAdmin);   // clearer intent
\\\`\\\`\\\`

**Negation patterns:**
\\\`\\\`\\\`js
// "No error" â€” use every with !... or !some
items.every(i => !i.error);
!items.some(i => i.error);
// Both equivalent, pick readability
\\\`\\\`\\\`

**Objects me â€” Object.keys/values ka use:**
\\\`\\\`\\\`js
const flags = { read: true, write: true, delete: false };
Object.values(flags).some(Boolean);   // true (at least one true)
Object.values(flags).every(Boolean);  // false (delete is false)
\\\`\\\`\\\`

**Interview answer:**
"some kam se kam ek element match kare to true deta hai, every sab match karen to true. Dono short-circuit karte hain â€” some first true par stop, every first false par â€” so large arrays me efficient. Ek important gotcha â€” empty array par every true return karta hai (vacuous truth), isliye validation me length check saath lagana padta hai. React me main some filter badges / warnings ke liye use karta hu aur every form validation / submit button enable karne ke liye. Objects me existence check karni ho to \\\`arr.some(x => x.id === target)\\\` â€” includes objects pe reference equality check karta hai so field-based search nahi kar sakta."`,
    example: `const products = [
  { name: 'A', stock: 5, price: 100 },
  { name: 'B', stock: 0, price: 200 },
  { name: 'C', stock: 10, price: 50 },
];

console.log(products.some(p => p.stock === 0));   // true
console.log(products.every(p => p.price > 0));    // true
console.log(products.every(p => p.stock > 0));    // false

// Empty array gotcha
console.log([].some(() => true));    // false
console.log([].every(() => false));  // true  â† vacuous

// Validation
const errors = [null, null, 'invalid'];
const isValid = errors.length > 0 && errors.every(e => e === null);
console.log(isValid);  // false

// Permissions
const userPerms = ['read', 'write'];
const needed = ['read', 'write', 'delete'];
const hasAll = needed.every(p => userPerms.includes(p));
console.log(hasAll);   // false (missing 'delete')`,
  },

  {
    question: "Remove duplicates from an array â€” different scenarios",
    difficulty: 'Medium',
    answer: `For primitive arrays (numbers, strings), the cleanest way is Array.from(new Set(arr)) or [...new Set(arr)] â€” Set guarantees uniqueness and preserves insertion order, O(n). For arrays of objects where equality is by a field, reduce with a seen Set or build a Map by key then take its values â€” both O(n). For deep equality (same contents, different references), you need a custom comparator or JSON.stringify-based key (with its own caveats: unstable key order, functions dropped). Older patterns like filter + indexOf are O(n^2) â€” avoid for large arrays. In React keys and lists this matters: duplicate ids can break reconciliation.`,
    hinglish: `Array se duplicates hatana daily task hai, lekin "which duplicates" definition par depend karta hai â€” primitive equality, by object field, ya deep equality.

**Case 1 â€” Primitives (numbers, strings, booleans):**
\\\`\\\`\\\`js
const arr = [1, 2, 2, 3, 1, 4];

// Best â€” Set
const unique = [...new Set(arr)];        // [1, 2, 3, 4]
// or
const unique2 = Array.from(new Set(arr));
\\\`\\\`\\\`

Set internally hash-based hai, O(n) lookup, insertion order preserve.

**Case 2 â€” Objects by field (e.g., unique users by id):**
Set direct kaam nahi karta â€” objects reference se compare hote hain:
\\\`\\\`\\\`js
const users = [
  { id: 1, name: 'A' },
  { id: 2, name: 'B' },
  { id: 1, name: 'A' },  // duplicate
];

[...new Set(users)];  // sab teenon â€” different references
\\\`\\\`\\\`

Approach 1 â€” reduce with seen Set:
\\\`\\\`\\\`js
const seen = new Set();
const unique = users.filter(u => {
  if (seen.has(u.id)) return false;
  seen.add(u.id);
  return true;
});
// [{id:1,name:'A'}, {id:2,name:'B'}]
\\\`\\\`\\\`

Approach 2 â€” Map by key:
\\\`\\\`\\\`js
const unique = [...new Map(users.map(u => [u.id, u])).values()];
\\\`\\\`\\\`

Dono O(n). Approach 2 me LAST occurrence wins (later entries overwrite in Map). Pehla occurrence chahiye to reverse logic:
\\\`\\\`\\\`js
const map = new Map();
users.forEach(u => { if (!map.has(u.id)) map.set(u.id, u); });
const unique = [...map.values()];  // first occurrence wins
\\\`\\\`\\\`

**Case 3 â€” Deep equality (same contents):**
Objects whose contents match should merge:
\\\`\\\`\\\`js
const items = [
  { x: 1, y: 2 },
  { x: 3, y: 4 },
  { x: 1, y: 2 },  // duplicate by content
];
\\\`\\\`\\\`

Quick dirty â€” JSON.stringify as key:
\\\`\\\`\\\`js
const unique = [...new Map(items.map(i => [JSON.stringify(i), i])).values()];
\\\`\\\`\\\`
Caveats:
- Key order: \\\`{x:1,y:2}\\\` vs \\\`{y:2,x:1}\\\` different strings hain.
- Functions / symbols drop ho jate hain.
- Dates ISO strings ban jati hain (okay-ish for this use).

Proper way â€” custom compare:
\\\`\\\`\\\`js
function uniqueBy(arr, equals) {
  return arr.filter((item, i) => !arr.slice(0, i).some(prev => equals(prev, item)));
}
// O(n^2) but handles any equality

uniqueBy(items, (a, b) => a.x === b.x && a.y === b.y);
\\\`\\\`\\\`
Hash function likh sako to fast:
\\\`\\\`\\\`js
const hash = (i) => \\\`\\\${i.x},\\\${i.y}\\\`;
const seen = new Set();
const unique = items.filter(i => {
  const h = hash(i);
  if (seen.has(h)) return false;
  seen.add(h);
  return true;
});
\\\`\\\`\\\`

**Anti-pattern â€” filter + indexOf (O(n^2)):**
\\\`\\\`\\\`js
const unique = arr.filter((v, i) => arr.indexOf(v) === i);
\\\`\\\`\\\`
Kaam karta hai primitives pe, lekin indexOf har call par array scan karta hai â€” 10,000 elements par slow. Use Set version instead.

**Case 4 â€” NaN handling (edge):**
\\\`\\\`\\\`js
[1, NaN, 2, NaN].indexOf(NaN);         // -1 â† indexOf uses === which fails for NaN
[...new Set([1, NaN, 2, NaN])];        // [1, NaN, 2] â† Set uses SameValueZero which treats NaN equal
\\\`\\\`\\\`

**Case 5 â€” Preserve order vs sort first:**
Order matters to? Preserve karne ke liye Set/Map/filter use karo (sab insertion order).

Agar sort karna fine hai:
\\\`\\\`\\\`js
arr.sort().filter((v, i, a) => v !== a[i - 1]);
// sorted order me adjacent duplicates filter â€” sirf sorted output chahiye to simpler
\\\`\\\`\\\`

**Case 6 â€” Count occurrences (not just unique):**
\\\`\\\`\\\`js
const counts = arr.reduce((acc, v) => {
  acc[v] = (acc[v] || 0) + 1;
  return acc;
}, {});
// { '1': 2, '2': 2, '3': 1, '4': 1 }
\\\`\\\`\\\`

**Lodash helpers (if already in project):**
\\\`\\\`\\\`js
_.uniq([1, 2, 2]);                        // [1, 2]
_.uniqBy(users, 'id');                    // by id field
_.uniqWith(items, _.isEqual);             // deep equality
\\\`\\\`\\\`

**React keys context:**
List render karte waqt duplicate ids React ko confuse karta hai â€” reconciliation goofs up, state leaks across items. De-dup karte waqt yeh dhyan rakho:
\\\`\\\`\\\`jsx
const items = dedupById(fetchedItems);
{items.map(i => <Row key={i.id} data={i} />)}
\\\`\\\`\\\`

**Interview answer:**
"Primitives ke liye \\\`[...new Set(arr)]\\\` â€” O(n), insertion order preserve. Objects by field ke liye \\\`new Map(arr.map(x => [x.id, x])).values()\\\` â€” Map last occurrence wins, pehla chahiye to manually check karo. Deep equality ke liye JSON.stringify as key quick hack hai (lekin key order aur special types ki caveats), proper way custom hash function ya compare function. filter + indexOf O(n^2) â€” avoid karo large arrays me. React lists me duplicate keys render bugs dete hain so de-dup frontend me server data par bhi important hota hai."`,
    example: `// Primitives
const nums = [1, 2, 2, 3, 1];
console.log([...new Set(nums)]);        // [1, 2, 3]

// Objects by id
const users = [
  { id: 1, name: 'A' },
  { id: 2, name: 'B' },
  { id: 1, name: 'A2' },
];
const byId = [...new Map(users.map(u => [u.id, u])).values()];
console.log(byId);                       // last-wins: A2, B

// First-wins
const map = new Map();
users.forEach(u => { if (!map.has(u.id)) map.set(u.id, u); });
console.log([...map.values()]);          // first-wins: A, B

// Deep content
const items = [{x:1,y:2}, {x:3,y:4}, {x:1,y:2}];
const deep = [...new Map(items.map(i => [JSON.stringify(i), i])).values()];
console.log(deep);                       // 2 items

// Count instead of removing
const counts = nums.reduce((a, v) => (a[v] = (a[v] || 0) + 1, a), {});
console.log(counts);                     // { '1': 2, '2': 2, '3': 1 }`,
  },
  {
    question: "Date aur time zones â€” common pitfalls",
    difficulty: 'Medium',
    answer: `JavaScript's Date stores an instant in time as milliseconds since the Unix epoch in UTC, but most methods render in the user's local time zone â€” that mismatch is the root of most bugs. new Date('2026-01-14') is parsed as UTC midnight, but getDate() returns the local-day number, which can be yesterday in time zones west of UTC. new Date('2026-01-14 10:00') (space) is parsed as local; new Date('2026-01-14T10:00') (T) too; append Z for UTC. Prefer sending ISO strings with timezone (toISOString() ends in Z), using UTC methods (getUTCDate, etc.) when storing/comparing dates, and libraries like date-fns, Luxon, or Temporal (new API) for anything non-trivial.`,
    hinglish: `Date-time bugs production me subtle breakage dete hain â€” "report dusre din dikh raha hai", "timestamp 5 hours off", "DST kar raha hai gadbad". Interview me isi liye poochte hain.

**Core concept â€” Date is an instant:**
Internally Date \\\`new Date()\\\` sirf ek number hold karta hai â€” milliseconds since epoch (1 Jan 1970 00:00:00 UTC).
\\\`\\\`\\\`js
Date.now();              // 1735680000000 (sample)
new Date().getTime();    // same
+new Date();             // same (numeric coercion)
\\\`\\\`\\\`

That instant kisi specific timezone se tied nahi â€” "display karne" par timezone decide hoti hai.

**Pitfall 1 â€” Parsing is tricky:**
\\\`\\\`\\\`js
new Date('2026-01-14');             // UTC midnight (ISO date-only = UTC)
new Date('2026-01-14T10:00:00');    // â† Local time! (no Z)
new Date('2026-01-14T10:00:00Z');   // UTC
new Date('2026-01-14 10:00:00');    // Local (space = legacy format)
new Date('01/14/2026');              // Local (US format)
new Date('14-01-2026');              // Invalid in Chrome, varies browser
\\\`\\\`\\\`

Rule: non-standard string parsing implementation-defined. Always pass full ISO 8601 with Z or offset.

**Pitfall 2 â€” getDate vs getUTCDate:**
\\\`\\\`\\\`js
// User in India (IST = UTC+5:30)
const d = new Date('2026-01-14');   // UTC midnight
d.getDate();      // 14 (IST) â€” matches
d.getUTCDate();   // 14 â€” matches

// User in Los Angeles (PST = UTC-8)
d.getDate();      // 13 â† previous day! UTC midnight is 4pm PST yesterday
d.getUTCDate();   // 14
\\\`\\\`\\\`

Date-only values me yahi #1 bug hota hai: "User ne 14 January daala, server par 13 dikh raha."

**Fix for date-only values:**
Date part ko UTC methods se read/write karo:
\\\`\\\`\\\`js
const d = new Date();
const dateStr = \\\`\\\${d.getUTCFullYear()}-\\\${String(d.getUTCMonth() + 1).padStart(2, '0')}-\\\${String(d.getUTCDate()).padStart(2, '0')}\\\`;
\\\`\\\`\\\`

Ya date-only values ke liye string hi use karo (\\\`'2026-01-14'\\\`), Date object ko skip karo.

**Pitfall 3 â€” toString vs toISOString:**
\\\`\\\`\\\`js
const d = new Date(1735680000000);
d.toString();         // 'Fri Dec 31 2024 22:30:00 GMT+0530 (India Standard Time)' â€” local
d.toLocaleString();   // locale-specific display
d.toISOString();      // '2024-12-31T17:00:00.000Z' â€” always UTC, machine-readable
d.toJSON();           // same as toISOString
\\\`\\\`\\\`

Server / database ko always ISO string bhejo. Display user ko toLocaleString() se karo.

**Pitfall 4 â€” Serialization:**
\\\`\\\`\\\`js
const payload = { created: new Date() };
JSON.stringify(payload);
// '{"created":"2026-01-14T10:00:00.000Z"}'  â† string, not Date

const parsed = JSON.parse(JSON.stringify(payload));
parsed.created instanceof Date;  // false â€” it's a string
parsed.created.toISOString();    // TypeError
\\\`\\\`\\\`

Fix on receive side:
\\\`\\\`\\\`js
const parsed = JSON.parse(str, (k, v) => {
  if (typeof v === 'string' && /^\\\\d{4}-\\\\d{2}-\\\\d{2}T/.test(v)) return new Date(v);
  return v;
});
\\\`\\\`\\\`

**Pitfall 5 â€” Months are 0-indexed:**
\\\`\\\`\\\`js
new Date(2026, 0, 14);  // January 14 (month 0 = January)
new Date(2026, 1, 14);  // February 14
\\\`\\\`\\\`

Legacy gotcha â€” Java se inherited.

**Pitfall 6 â€” Mutation:**
Date methods like setDate, setHours mutate the original:
\\\`\\\`\\\`js
const d = new Date();
const next = d;
next.setDate(next.getDate() + 1);
console.log(d);  // also advanced â† same reference
\\\`\\\`\\\`
Clone first: \\\`new Date(d)\\\`.

**Pitfall 7 â€” Daylight Saving Time:**
Local time addition 24 hours se next-day guarantee NAHI karta DST crossings par:
\\\`\\\`\\\`js
const d = new Date(2026, 2, 8);         // March 8, 2026 (US DST start)
d.setHours(d.getHours() + 24);
// Depending on zone, might land at 2am or 1am etc.
\\\`\\\`\\\`
Fix: UTC arithmetic use karo ya date-fns / Luxon.

**Pitfall 8 â€” Timezone ki user ko show kaise karni:**
\\\`\\\`\\\`js
new Intl.DateTimeFormat('en-IN', {
  dateStyle: 'medium',
  timeStyle: 'short',
  timeZone: 'Asia/Kolkata',
}).format(new Date());
// '14 Jan 2026, 3:30 pm'
\\\`\\\`\\\`

**Libraries:**

**date-fns (functional):**
\\\`\\\`\\\`js
import { format, addDays, differenceInDays } from 'date-fns';
format(new Date(), 'yyyy-MM-dd');
addDays(new Date(), 7);
differenceInDays(d1, d2);
\\\`\\\`\\\`

**Luxon (recommended for timezones):**
\\\`\\\`\\\`js
import { DateTime } from 'luxon';
DateTime.now().setZone('America/New_York').toFormat('yyyy-MM-dd HH:mm');
\\\`\\\`\\\`

**Temporal (new standard, Stage 3):**
Future-proof â€” Date ko replace karega:
\\\`\\\`\\\`js
Temporal.Now.plainDateTimeISO();
Temporal.PlainDate.from('2026-01-14');
\\\`\\\`\\\`
Modern browsers support (Firefox first, polyfill available).

**Rule of thumb:**
- Store UTC (ISO strings with Z)
- Compute in UTC
- Convert to local only for display, in the user's chosen timezone
- Date-only values (birthday, deadline) use strings or Temporal.PlainDate â€” never Date object

**Interview answer:**
"Date internally UTC milliseconds store karta hai, lekin most methods local timezone me render karte hain â€” yahi root cause hai bugs ka. Date-only values ke saath sabse common bug â€” user India me '14 January' daalta hai, serialize karke bheja, LA user ke paas 13 dikhta hai kyunki UTC midnight local me previous day. Rules main follow karta hu: storage aur transport me ISO strings with Z, computation UTC methods se, display Intl.DateTimeFormat se locale aur timezone explicit, aur date-only values ke liye Date object ki jagah plain string ya Temporal.PlainDate. Non-trivial timezone work ke liye Luxon, aur modern browsers me Temporal API standard ban raha hai."`,
    example: `// Instant in time â€” UTC internally
const d = new Date();
console.log(d.getTime());          // epoch ms
console.log(d.toISOString());       // '2026-01-14T10:00:00.000Z'
console.log(d.toString());          // local string

// Date-only bug in LA timezone
const bd = new Date('2026-01-14');  // UTC midnight
console.log(bd.getDate());          // 13 in LA, 14 in India
console.log(bd.getUTCDate());       // 14 everywhere

// Send to server â€” always ISO
fetch('/api', { body: JSON.stringify({ when: d.toISOString() }) });

// Display to user â€” Intl
const display = new Intl.DateTimeFormat('en-IN', {
  dateStyle: 'full',
  timeStyle: 'short',
  timeZone: 'Asia/Kolkata',
}).format(d);
console.log(display);

// Add days safely
function addDays(date, n) {
  const copy = new Date(date);
  copy.setUTCDate(copy.getUTCDate() + n);
  return copy;
}`,
  },
  {
    question: "JavaScript classes aur prototypes ka rishta",
    difficulty: 'Medium',
    answer: `class is syntactic sugar over JavaScript's prototype-based inheritance. Methods defined in the class body (not with the = arrow-field syntax) live on the constructor's prototype, so all instances share one function instead of each holding a copy. Instances delegate property lookup via their [[Prototype]] link (__proto__) to Constructor.prototype. extends sets up the chain: ChildCtor.prototype.__proto__ === ParentCtor.prototype, and super(...) calls the parent constructor. Under the hood new Dog() does: create {}, link its [[Prototype]] to Dog.prototype, run the constructor with this bound to the new object, return it. Classes add niceties (strict by default, private fields with #, static, better error messages) but they are not a new object model.`,
    hinglish: `JavaScript me \\\`class\\\` ES6 me aaya but JavaScript ka core prototype-based hi raha. Interview me yeh question dekhta hai ki class ke neeche kya hai.

**Pre-class â€” prototype pattern:**
\\\`\\\`\\\`js
function Dog(name) {
  this.name = name;
}
Dog.prototype.bark = function() {
  return \\\`\\\${this.name} barks\\\`;
};

const d = new Dog('Rex');
d.bark();       // 'Rex barks'
d.__proto__ === Dog.prototype;  // true
\\\`\\\`\\\`

\\\`bark\\\` har instance me copy nahi hai â€” Dog.prototype pe ek function hai, sab instances delegate karte hain lookup.

**class syntax â€” same thing under the hood:**
\\\`\\\`\\\`js
class Dog {
  constructor(name) {
    this.name = name;
  }
  bark() {
    return \\\`\\\${this.name} barks\\\`;
  }
}

const d = new Dog('Rex');
d.bark();
d.__proto__ === Dog.prototype;  // true
Object.getPrototypeOf(d) === Dog.prototype;  // true (preferred modern API)
\\\`\\\`\\\`

Same output, cleaner syntax. \\\`bark\\\` abhi bhi Dog.prototype pe hai.

**Verify â€” method shared:**
\\\`\\\`\\\`js
const d1 = new Dog('A');
const d2 = new Dog('B');
d1.bark === d2.bark;  // true â€” same function reference
\\\`\\\`\\\`

**new keyword ka mechanism:**
\\\`new Dog('Rex')\\\` ye 4 steps karta hai:
1. Ek naya plain object banao: \\\`{}\\\`.
2. Us object ka internal \\\`[[Prototype]]\\\` set karo \\\`Dog.prototype\\\` par.
3. Constructor function call karo with \\\`this\\\` bound to naya object.
4. Agar constructor explicit object return na kare, naya object return karo.

Manual implementation:
\\\`\\\`\\\`js
function myNew(Ctor, ...args) {
  const obj = Object.create(Ctor.prototype);
  const result = Ctor.apply(obj, args);
  return typeof result === 'object' && result !== null ? result : obj;
}

const d = myNew(Dog, 'Rex');
d.bark();  // works
\\\`\\\`\\\`

**Inheritance â€” extends aur super:**
\\\`\\\`\\\`js
class Animal {
  constructor(species) { this.species = species; }
  describe() { return \\\`a \\\${this.species}\\\`; }
}

class Dog extends Animal {
  constructor(name) {
    super('dog');  // parent constructor call
    this.name = name;
  }
  greet() { return \\\`\\\${this.name} is \\\${this.describe()}\\\`; }
}

const d = new Dog('Rex');
d.greet();  // 'Rex is a dog'
\\\`\\\`\\\`

Prototype chain:
\\\`\\\`\\\`
d
 â””â”€â”€ __proto__ â†’ Dog.prototype
                  â””â”€â”€ __proto__ â†’ Animal.prototype
                                   â””â”€â”€ __proto__ â†’ Object.prototype
                                                    â””â”€â”€ __proto__ â†’ null
\\\`\\\`\\\`

Property lookup chain ko walk karta hai bottom to top.

**Static methods â€” constructor function pe, not prototype:**
\\\`\\\`\\\`js
class MathUtils {
  static square(n) { return n * n; }
}

MathUtils.square(5);  // 25
const m = new MathUtils();
m.square;  // undefined â† instance pe nahi
\\\`\\\`\\\`

Static method = direct constructor function pe property.

**Class fields vs methods â€” important distinction:**
\\\`\\\`\\\`js
class A {
  // Method â€” on prototype
  method1() {}

  // Field with arrow â€” on each instance
  method2 = () => {};

  // Field with value
  count = 0;
}

const a = new A();
A.prototype.method1;  // function
A.prototype.method2;  // undefined
a.method2;            // function â€” but different instance per object
\\\`\\\`\\\`

\\\`method2\\\` \\\`this\\\` capture karta hai â€” React class components me bind-free event handlers ke liye perfect, but memory per-instance.

**Private fields â€” # prefix:**
\\\`\\\`\\\`js
class Account {
  #balance = 0;
  deposit(n) { this.#balance += n; }
  get balance() { return this.#balance; }
}

const a = new Account();
a.deposit(100);
a.balance;        // 100
a.#balance;       // SyntaxError (outside class)
\\\`\\\`\\\`

True private â€” not just convention like \\\`_name\\\`.

**Class me implicit strict mode:**
\\\`\\\`\\\`js
class X {
  foo() {
    this.x = 1;
    bar = 2;  // ReferenceError â€” strict mode on
  }
}
\\\`\\\`\\\`

**Instance check â€” instanceof uses prototype chain:**
\\\`\\\`\\\`js
d instanceof Dog;      // true
d instanceof Animal;   // true (chain me hai)
d instanceof Object;   // true

// Equivalent:
Dog.prototype.isPrototypeOf(d);  // true
\\\`\\\`\\\`

**Arrow functions can't be used as class methods when you want prototype method:**
\\\`\\\`\\\`js
class A {
  arrow = () => {};     // instance field â€” per-instance copy
  method() {}            // prototype method â€” shared
}
\\\`\\\`\\\`

Normal methods ke liye normal syntax chahiye, arrow syntax field banata hai.

**Why classes exist if same as prototypes:**
- Cleaner syntax (less boilerplate)
- Automatic strict mode
- Private fields (#)
- Static blocks, better static methods
- Built-in checking of super() call
- Better error messages
- Standardized inheritance

Prototype hacking abhi bhi possible, library authors kabhi-kabhi use karte hain.

**Interview answer:**
"class JavaScript me syntactic sugar hai prototype inheritance ke upar. Class body ke methods actually Constructor.prototype pe jate hain â€” sab instances same function reference share karte hain property lookup ke through [[Prototype]] delegation. extends sets up prototype chain: child class ki prototype.__proto__ parent ki prototype pe link hoti hai, aur super() parent constructor call karta hai. new keyword 4 steps karta hai: object banao, prototype link karo, constructor call with this, return. Class fields (= syntax) methods se alag hain â€” wo har instance pe copy hoti hain, isliye React class components me event handlers arrow = () => se bind-free banate the. ES2022 me # prefix se real private fields bhi aa gaye."`,
    example: `class Shape {
  constructor(name) { this.name = name; }
  describe() { return \`I am a \${this.name}\`; }
  static origin() { return { x: 0, y: 0 }; }
}

class Circle extends Shape {
  #radius;  // private field
  constructor(r) {
    super('circle');
    this.#radius = r;
  }
  area() { return Math.PI * this.#radius ** 2; }
}

const c = new Circle(5);
console.log(c.describe());        // 'I am a circle'
console.log(c.area().toFixed(2)); // '78.54'
console.log(c instanceof Shape);  // true
console.log(c instanceof Circle); // true

// All on prototype chain
console.log(Object.getPrototypeOf(c) === Circle.prototype);           // true
console.log(Object.getPrototypeOf(Circle.prototype) === Shape.prototype); // true

// Static on constructor
console.log(Shape.origin());      // { x: 0, y: 0 }
console.log(c.origin);            // undefined`,
  },
  {
    question: "Layout thrashing aur DOM performance",
    difficulty: 'Hard',
    answer: `Browsers batch style/layout work: when you change multiple properties, they usually coalesce into one layout + paint. Layout thrashing happens when code alternates writes (set style) and reads (getBoundingClientRect, offsetWidth, scrollTop) in the same tick â€” each read forces the browser to synchronously compute layout to give a current answer, flushing the pending writes first. Doing that in a loop turns one layout into N. Fixes: batch reads then writes (read all needed metrics, then make all style changes), toggle classes instead of individual properties, use transform/opacity for animations (compositor-only, no layout), use requestAnimationFrame to schedule work, and avoid synchronous forced layouts inside loops.`,
    hinglish: `Layout thrashing performance interview me senior-level question hai â€” basic DOM manipulation se aage ka.

**Background â€” browser pipeline:**
Jab aap DOM/CSS change karte ho, browser steps follow karta hai:
1. **JavaScript** â€” aap property change karte ho.
2. **Style** â€” CSS re-match.
3. **Layout** (reflow) â€” positions/sizes compute.
4. **Paint** â€” pixels draw.
5. **Composite** â€” layers merge.

Layout slowest hai (sync + geometry heavy). Browser isko batch karta hai â€” multiple writes ek saath "pending" rehti hain, phir ek layout me resolve.

**Problem â€” force sync layout:**
Agar aap "pending" writes ke baad geometry READ karte ho, browser ko sync layout karni padti hai â€” pending writes flush karke current answer compute karna.

\\\`\\\`\\\`js
// Bad â€” layout thrashing
elements.forEach(el => {
  el.style.width = (el.offsetWidth + 10) + 'px';
  // â†‘ read forces layout
  // â†‘ write schedules new layout
  // â†’ every iteration flushes & recomputes â†’ O(n) layouts
});
\\\`\\\`\\\`

1000 elements = 1000 layouts. Jank visible.

**Properties jo force sync layout karti hain (reads):**
- \\\`offsetWidth\\\`, \\\`offsetHeight\\\`, \\\`offsetTop\\\`, \\\`offsetLeft\\\`
- \\\`clientWidth\\\`, \\\`clientHeight\\\`, etc.
- \\\`scrollTop\\\`, \\\`scrollLeft\\\`, \\\`scrollWidth\\\`, \\\`scrollHeight\\\`
- \\\`getBoundingClientRect()\\\`, \\\`getClientRects()\\\`
- \\\`getComputedStyle()\\\` (most properties)
- \\\`innerText\\\` (triggers layout for CSS-dependent text)

**Fix â€” batch reads then writes:**
\\\`\\\`\\\`js
// Good â€” one layout
const widths = elements.map(el => el.offsetWidth);  // all reads first
elements.forEach((el, i) => {
  el.style.width = (widths[i] + 10) + 'px';          // then all writes
});
\\\`\\\`\\\`

Reads phase ek layout karti hai, writes phase next layout me jati hain.

**Classes vs individual styles:**
\\\`\\\`\\\`js
// Bad â€” multiple writes, each potentially triggering style recalc
el.style.width = '100px';
el.style.height = '100px';
el.style.background = 'red';
el.style.border = '1px solid';

// Good â€” one class change
el.classList.add('active');
\\\`\\\`\\\`

Browser multiple inline style writes batch karta hai, lekin class change clean + readable.

**Transform / opacity â€” compositor-only:**
Properties jo layout aur paint skip karti hain:
- \\\`transform\\\` (translate, scale, rotate)
- \\\`opacity\\\`
- \\\`filter\\\`
- \\\`will-change\\\`

Animations in CSS/JS use these for 60fps:
\\\`\\\`\\\`js
// Bad â€” animates top/left â†’ layout every frame
el.style.top = (y + px) + 'px';

// Good â€” transform only touches compositor
el.style.transform = \\\`translateY(\\\${y + px}px)\\\`;
\\\`\\\`\\\`

GPU-accelerated layer pe chalti hain â€” smooth.

**requestAnimationFrame â€” align with repaint:**
\\\`\\\`\\\`js
function animate() {
  // all reads
  const rect = el.getBoundingClientRect();

  // all writes
  requestAnimationFrame(() => {
    el.style.transform = \\\`translateX(\\\${rect.left + 1}px)\\\`;
  });
}
\\\`\\\`\\\`

rAF callbacks browser repaint se just pehle chalti hain. setTimeout(0) less efficient.

**IntersectionObserver / ResizeObserver â€” passive measurement:**
Pehle scroll/resize events ka listener har frame fire hoti thi, inside aap getBoundingClientRect call karte, layouts ki storm.

Modern API:
\\\`\\\`\\\`js
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) loadImage(e.target);
  });
});
imgs.forEach(img => io.observe(img));
\\\`\\\`\\\`
Browser internally efficient manner me hi notify karta hai, no forced layout.

**React / Virtual DOM angle:**
React batches state updates aur ek reconciliation me diff compute karke commit karta hai. Isi liye multiple setState in event handler ek render me merge hote hain. But React bhi DOM write karta hai â€” aap event handler me direct DOM read karte ho (ref.current.offsetHeight) to layout thrashing ho sakti hai.

**Devtools â€” Performance tab:**
Chrome devtools Performance â†’ record interaction â†’ "Layout Shift" ya purple blocks dekho. Long tasks (>50ms) interaction-to-next-paint ko slow karti hain.

**Virtualization â€” alag concern:**
10,000 rows render karne se layout slow ho sakti hai. react-window, react-virtualized sirf visible rows render karte hain.

**CSS contain property:**
\\\`\\\`\\\`css
.widget { contain: layout; }
\\\`\\\`\\\`
Browser ko hint ki is element ki layout outer tree ko affect nahi karti â€” scoped recompute, faster.

**Interview answer:**
"Layout thrashing tab hoti hai jab code ek hi tick me write-read-write-read alternate karta hai â€” har read browser ko force karti hai pending writes flush karke sync layout compute karne ke liye, so ek loop me N writes = N layouts. Fix do steps me kaam karna â€” pehle sab reads (offsetHeight, getBoundingClientRect), phir sab writes. Class toggle individual style assignments se zyada clean. Animations transform/opacity par rakhta hu kyunki ye compositor-only hain, layout skip hoti hai. Scroll/resize work ke liye IntersectionObserver/ResizeObserver use karta hu instead of synchronous listeners. Chrome Performance tab me purple blocks dekho â€” long tasks aur forced layouts wahi par highlight hoti hain."`,
    example: `// Bad â€” thrashing
function bumpAll(elements) {
  elements.forEach(el => {
    el.style.width = (el.offsetWidth + 10) + 'px';
    // read â†’ write â†’ read â†’ write ... O(n) layouts
  });
}

// Good â€” batched
function bumpAllFast(elements) {
  const widths = elements.map(el => el.offsetWidth);  // all reads
  elements.forEach((el, i) => {
    el.style.width = (widths[i] + 10) + 'px';          // all writes
  });
}

// Animation â€” use transform
let x = 0;
function frame() {
  x += 2;
  box.style.transform = \`translateX(\${x}px)\`;         // GPU compositor
  if (x < 500) requestAnimationFrame(frame);
}
frame();

// Observer instead of scroll event
new IntersectionObserver(entries => {
  entries.forEach(e => e.isIntersecting && load(e.target));
}).observe(image);`,
  },
  {
    question: "Unhandled promise rejections â€” kya hai aur avoid kaise karein",
    difficulty: 'Medium',
    answer: `If a Promise rejects and no .catch (or try/catch around await) handles it, browsers log an unhandledrejection event and Node.js prints a warning and (in recent versions) exits the process. Common causes: forgetting to return/await a Promise in an async chain (fire-and-forget without catch), async event handlers that throw without a wrapper, misuse of Promise.all without catching, and forEach(async ...) which ignores returned promises. Fixes: always await or return promises, wrap async event handlers with try/catch, use Promise.allSettled when partial failures are expected, and register a global unhandledrejection listener for logging as a last line of defence.`,
    hinglish: `"UnhandledPromiseRejection" warning production me daily aati hai aur lot of times silent bugs ka source hoti hai.

**Problem â€” rejection no catch:**
\\\`\\\`\\\`js
async function fetchUser(id) {
  const res = await fetch(\\\`/api/user/\\\${id}\\\`);
  if (!res.ok) throw new Error('fail');
  return res.json();
}

fetchUser(99);  // no .catch, no await
// If rejects â†’ Unhandled promise rejection
\\\`\\\`\\\`

Node (18+ default) process exit karta hai. Browser me \\\`unhandledrejection\\\` event + console warning.

**Common cause 1 â€” Fire and forget:**
\\\`\\\`\\\`js
async function submit() {
  await save();
  sendAnalytics();  // â† no await, no catch
}
\\\`\\\`\\\`

If \\\`sendAnalytics\\\` rejects, unhandled. Fix:
\\\`\\\`\\\`js
sendAnalytics().catch(err => log(err));
// OR
await sendAnalytics().catch(err => log(err));
\\\`\\\`\\\`

**Common cause 2 â€” forEach + async:**
\\\`\\\`\\\`js
items.forEach(async (item) => {
  await process(item);  // promise returned but forEach ignores
});
\\\`\\\`\\\`

Agar process reject kare, kahin catch nahi â€” unhandled. Fix:
\\\`\\\`\\\`js
for (const item of items) {
  await process(item);  // sequential
}
// OR parallel:
await Promise.all(items.map(process));
\\\`\\\`\\\`

**Common cause 3 â€” async event handler:**
\\\`\\\`\\\`js
btn.addEventListener('click', async () => {
  await submitForm();  // if throws â†’ unhandled
});
\\\`\\\`\\\`

Fix â€” try/catch:
\\\`\\\`\\\`js
btn.addEventListener('click', async () => {
  try {
    await submitForm();
  } catch (e) {
    showError(e.message);
  }
});
\\\`\\\`\\\`

**Common cause 4 â€” Promise.all partial fail:**
\\\`\\\`\\\`js
try {
  const [a, b] = await Promise.all([req1(), req2()]);
} catch (e) {
  // caught â€” but if req1 succeeded, its result is lost
}
\\\`\\\`\\\`

If aap partial success chaho:
\\\`\\\`\\\`js
const results = await Promise.allSettled([req1(), req2()]);
results.forEach(r => {
  if (r.status === 'fulfilled') use(r.value);
  else logError(r.reason);
});
\\\`\\\`\\\`

**Common cause 5 â€” Promise constructor throw:**
\\\`\\\`\\\`js
new Promise((resolve) => {
  throw new Error('oops');  // caught internally, becomes rejection
});
// If no .catch â†’ unhandled
\\\`\\\`\\\`

**Common cause 6 â€” Nested without rethrow:**
\\\`\\\`\\\`js
async function wrap() {
  try {
    doThing();  // async, not awaited!
  } catch (e) {
    // never catches â€” async rejection escapes
  }
}
\\\`\\\`\\\`

Fix: \\\`await doThing()\\\`.

**Global handler â€” last defence:**

**Browser:**
\\\`\\\`\\\`js
window.addEventListener('unhandledrejection', (e) => {
  console.error('Unhandled:', e.reason);
  // log to Sentry / monitoring
  e.preventDefault();  // suppress default browser warning (optional)
});

window.addEventListener('rejectionhandled', (e) => {
  // rejection that was handled late
});
\\\`\\\`\\\`

**Node.js:**
\\\`\\\`\\\`js
process.on('unhandledRejection', (reason, promise) => {
  logger.error('Unhandled', reason);
});
\\\`\\\`\\\`

**Don't rely on global handler** â€” fix the root cause. Global handler is monitoring, not solution.

**ESLint rule â€” no-floating-promises:**
TypeScript-eslint me rule hai jo lint error deta hai agar promise return hoti hai aur use not awaited / caught:
\\\`\\\`\\\`js
// error: Promises must be awaited...
fetchUser(1);

// ok
await fetchUser(1);
fetchUser(1).catch(handle);
void fetchUser(1);  // explicit "I don't care"
\\\`\\\`\\\`

**React â€” error boundaries don't catch async:**
Error boundaries only catch render errors, not async. For async errors:
\\\`\\\`\\\`jsx
function MyButton() {
  const [err, setErr] = useState(null);
  const onClick = async () => {
    try {
      await apiCall();
    } catch (e) {
      setErr(e.message);  // show in UI
    }
  };
  if (err) return <ErrorMessage msg={err} />;
  return <button onClick={onClick} />;
}
\\\`\\\`\\\`

**React Query / SWR handle this:**
Libraries isolate errors into state (\\\`error\\\` field) â€” no manual try/catch in each component.

**Pre-ES2015 vs modern:**
Pre-Promise days callback me err-first convention tha. Promises me reject explicit hai, chain me kahin bhi handle ho sakti hai. Modern async/await me try/catch structured error handling deta hai.

**Node version matters:**
- Node <15: warning + continue
- Node 15+: warning + eventually throw
- Node 18+: default mode "throw" â€” process exits

Isliye production Node apps me unhandled rejections absolutely fix karne padte hain.

**Interview answer:**
"UnhandledPromiseRejection tab aati hai jab promise reject ho aur koi .catch ya try/catch nahi lagi. Common sources â€” fire and forget calls (await/catch na lagana), forEach(async) jo returned promise ignore kar deta hai, async event handlers bina try/catch ke, aur Promise.all with silent partial failures. Fixes: har async call ko await ya .catch karo, event handlers me try/catch wrapper, bulk operations me Promise.all ya allSettled, aur ESLint me no-floating-promises rule ON. Last defence global unhandledrejection listener hai monitoring ke liye but actual fix code me hona chahiye. Modern Node 18+ default me process exit karta hai so production me ye warning ignore nahi kar sakte."`,
    example: `// Bad
async function flow() {
  save();          // fire and forget â€” if rejects, unhandled
  sendAnalytics(); // same
}

// Good
async function flowSafe() {
  await save();
  sendAnalytics().catch(e => log('analytics failed', e));
}

// forEach pitfall
items.forEach(async (i) => { await process(i); });  // rejections lost

// Fix â€” for...of (sequential) or Promise.all (parallel)
for (const i of items) await process(i);
await Promise.all(items.map(process));

// Global monitoring
window.addEventListener('unhandledrejection', (ev) => {
  console.error('[unhandled]', ev.reason);
  reportToSentry(ev.reason);
});

// Node
process.on('unhandledRejection', (reason) => {
  logger.error({ reason });
});`,
  },
  {
    question: "for await...of aur async iteration",
    difficulty: 'Medium',
    answer: `for await...of iterates over async iterables â€” anything with [Symbol.asyncIterator] â€” awaiting each value before the next iteration. Common sources: async generators (async function*), paginated APIs where each page is a fetch, readable streams in Node, incoming events. It processes items sequentially â€” if you want parallelism, use Promise.all over Array.from first, not for await. You can break/return out of it like a normal loop, which cancels the underlying iterator (calls its return()). Pair with AbortController for cancellation, and prefer for await over manually chaining .next() calls â€” cleaner syntax, automatic error throw into try/catch.`,
    hinglish: `for await...of streaming / paginated data ke liye natural fit hai, aur generators ke saath powerful combo banta hai.

**Basic syntax:**
\\\`\\\`\\\`js
for await (const value of asyncIterable) {
  console.log(value);
}
\\\`\\\`\\\`

Difference from \\\`for...of\\\`: har iteration me value ka promise await hota hai pehle, phir body chalti hai.

**Simple example â€” array of promises:**
\\\`\\\`\\\`js
const urls = ['/a', '/b', '/c'];
const promises = urls.map(u => fetch(u).then(r => r.json()));

for await (const data of promises) {
  console.log(data);  // waits for each in order
}
\\\`\\\`\\\`

Sequential? Nahi actually â€” promises already fire ho gayi map me, for await to unke results iterate karti hai. Wait is for "when result available".

**Truly sequential â€” async generator:**
\\\`\\\`\\\`js
async function* fetchSequential(urls) {
  for (const url of urls) {
    const res = await fetch(url);
    yield res.json();  // next fetch starts only after this consumed
  }
}

for await (const data of fetchSequential(urls)) {
  // â† first fetch starts, resolve, yield, then next
  console.log(data);
}
\\\`\\\`\\\`

**Pagination â€” classic use case:**
\\\`\\\`\\\`js
async function* fetchPages(url) {
  let next = url;
  while (next) {
    const res = await fetch(next).then(r => r.json());
    yield res.items;
    next = res.nextPage;  // cursor for next page
  }
}

for await (const items of fetchPages('/api/feed')) {
  render(items);
  if (shouldStop()) break;  // cleanly exits
}
\\\`\\\`\\\`

Break exit karte waqt iterator.return() call hoti hai automatically â€” generator me cleanup logic chalti hai (try/finally).

**Node streams â€” built-in async iterables:**
\\\`\\\`\\\`js
import { createReadStream } from 'node:fs';

const stream = createReadStream('big.txt', { encoding: 'utf8' });
for await (const chunk of stream) {
  processChunk(chunk);
}
\\\`\\\`\\\`

Stream ki native async iteration bahut clean hai manual \\\`.on('data')\\\` se.

**Custom async iterable:**
\\\`\\\`\\\`js
const sensor = {
  [Symbol.asyncIterator]() {
    let i = 0;
    return {
      async next() {
        if (i >= 5) return { done: true };
        await new Promise(r => setTimeout(r, 500));
        return { value: Math.random(), done: false };
      },
    };
  },
};

for await (const reading of sensor) {
  console.log(reading);
}
// prints 5 random numbers, 500ms apart
\\\`\\\`\\\`

**Error handling â€” try/catch:**
\\\`\\\`\\\`js
try {
  for await (const item of source) {
    process(item);
  }
} catch (e) {
  console.error('iteration failed:', e);
}
\\\`\\\`\\\`

Any thrown error (from source or body) caught here. Generator ke andar \\\`throw\\\` ya rejection â€” same path.

**Parallel vs sequential â€” common confusion:**
\\\`\\\`\\\`js
// Sequential (one at a time)
for await (const r of urls.map(u => fetch(u))) { ... }
// Wait â€” this is slightly misleading, promises fired at map time
// Sequential execution requires an async generator that awaits before yielding next
\\\`\\\`\\\`

For actual parallelism:
\\\`\\\`\\\`js
const results = await Promise.all(urls.map(u => fetch(u).then(r => r.json())));
\\\`\\\`\\\`

**Cancellation â€” AbortController:**
\\\`\\\`\\\`js
async function* fetchWithSignal(urls, signal) {
  for (const url of urls) {
    if (signal.aborted) return;
    yield await fetch(url, { signal }).then(r => r.json());
  }
}

const ctrl = new AbortController();
setTimeout(() => ctrl.abort(), 5000);  // stop after 5s

try {
  for await (const data of fetchWithSignal(urls, ctrl.signal)) {
    process(data);
  }
} catch (e) {
  if (e.name === 'AbortError') console.log('cancelled');
}
\\\`\\\`\\\`

**Server-Sent Events / WebSocket streams:**
Modern APIs me event streams ko async iterable bana rahe hain:
\\\`\\\`\\\`js
async function* sseStream(url) {
  const res = await fetch(url);
  const reader = res.body.getReader();
  const decoder = new TextDecoder();
  while (true) {
    const { value, done } = await reader.read();
    if (done) break;
    yield decoder.decode(value);
  }
}

for await (const chunk of sseStream('/events')) {
  handleEvent(chunk);
}
\\\`\\\`\\\`

**Observables vs async iteration:**
RxJS Observables push-based (producer controls), async iteration pull-based (consumer controls). Both have their place:
- Observables: hot streams, backpressure complex.
- Async iteration: simpler, backpressure natural (consumer awaits).

**React pattern â€” streaming responses:**
\\\`\\\`\\\`jsx
async function* chatStream(prompt) {
  const res = await fetch('/chat', { method: 'POST', body: prompt });
  const reader = res.body.getReader();
  const decoder = new TextDecoder();
  while (true) {
    const { value, done } = await reader.read();
    if (done) break;
    yield decoder.decode(value);
  }
}

function ChatBox() {
  const [text, setText] = useState('');
  const onSend = async (prompt) => {
    setText('');
    for await (const chunk of chatStream(prompt)) {
      setText(t => t + chunk);
    }
  };
  // ...
}
\\\`\\\`\\\`

LLM streaming responses, SSE, file uploads â€” sab cases.

**Compared with Promise.all for iteration:**
\\\`\\\`\\\`js
// Collect everything first â€” fine for small/known size
const all = await Promise.all(urls.map(fetch));

// Stream â€” process as each arrives, works for unbounded sources
for await (const r of generatorThatYieldsAsNeeded()) { process(r); }
\\\`\\\`\\\`

**Interview answer:**
"for await...of async iterables par chalta hai â€” anything with Symbol.asyncIterator. Har iteration body chalne se pehle value ka promise await karti hai. Main use cases streaming data, paginated APIs, Node file streams, server-sent events. Async generators (async function*) se cursor-based pagination clean banta hai â€” generator har page fetch karke yield karta hai, caller loop me consume karta hai, break clean cleanup karta hai iterator.return() se. Parallel execution chahiye to for await nahi â€” Promise.all karo map ke saath. Cancellation ke liye AbortController pass karo generator me, aur loop ke andar signal check karo. React me LLM / chat streaming aur file upload progress is pattern par naturally map hoti hain."`,
    example: `// Async generator for pagination
async function* fetchPages(baseUrl) {
  let cursor = null;
  do {
    const url = cursor ? \`\${baseUrl}?after=\${cursor}\` : baseUrl;
    const res = await fetch(url).then(r => r.json());
    yield res.items;
    cursor = res.nextCursor;
  } while (cursor);
}

// Consume sequentially
for await (const page of fetchPages('/api/feed')) {
  console.log('got', page.length, 'items');
  if (page.length === 0) break;
}

// Node file stream
import { createReadStream } from 'node:fs';
async function readLines(path) {
  let buffer = '';
  for await (const chunk of createReadStream(path, { encoding: 'utf8' })) {
    buffer += chunk;
    const lines = buffer.split('\\n');
    buffer = lines.pop();
    for (const line of lines) yield line;
  }
  if (buffer) yield buffer;
}

// With AbortController
async function run() {
  const ctrl = new AbortController();
  try {
    for await (const line of readLines('big.log')) {
      if (ctrl.signal.aborted) break;
      process(line);
    }
  } catch (e) {
    console.error(e);
  }
}`,
  },

];