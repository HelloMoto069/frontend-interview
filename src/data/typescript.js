export const typescript = [
  {
    question: "What is TypeScript and why use it",
    difficulty: 'Easy',
    answer: `TypeScript is a strongly typed superset of JavaScript that compiles down to plain JavaScript. It adds static type checking, interfaces, generics, enums and modern tooling on top of JS.

The key benefit is catching bugs at compile time rather than at runtime. When you rename a field, miss an argument, or pass the wrong shape to a function, TypeScript flags it in the editor immediately — which reduces the "it worked in dev but crashed in prod" class of bugs.

It also improves developer experience: autocomplete is far more accurate because the editor knows the shape of your data. In large codebases, this makes refactoring much safer.

In my current project we use TypeScript for exactly this reason — booking flows have many fields, and TS catches shape mismatches between the API and the UI before QA ever sees them.`,
    hinglish: `TypeScript 2012 me Microsoft ne release kiya tha. Aaj almost every modern JavaScript project me use hota hai — React, Node.js, Vue, Angular. Interview me yeh "kya aur kyun" fundamentals aata hai.

**Background — JavaScript ka problem:**
JavaScript "dynamically typed" hai — variables ko types pe pehle se decide nahi karna padta. Advantage: flexibility. Disadvantage: errors runtime pe pakde jaate hain, production tak pahunch jaate hain.

Example:
function add(a, b) { return a + b; }
add(2, 3);    // 5 — correct
add('2', 3);  // '23' — buggy (string concat, programmer unaware tha)

Yeh bug tabhi dikhega jab user actual scenario hit kare. Bade codebases me catastrophe ban jata hai.

**TypeScript ka solution — static types:**
Variables, functions, objects — har jagah types declare karo. Compiler check karta hai correct use ho raha ya nahi, pehle hi flag kar deta hai.

function add(a: number, b: number): number { return a + b; }
add(2, 3);        // OK
add('2', 3);      // ERROR: 'string' is not assignable to 'number'

Editor (VS Code) real-time red underline dikhata hai — commit se pehle hi fix.

**Superset concept:**
TypeScript JavaScript ka SUPERSET hai — matlab har valid JavaScript file is a valid TypeScript file. Aap gradual migrate kar sakte ho. Sirf ek file .ts me rename karo, types add karte jao jab chahiye.

**Compile vs Runtime:**
TypeScript ek COMPILER hai. Browser ya Node TypeScript directly execute nahi kar sakte — pehle tsc (TypeScript compiler) ya babel-typescript se JavaScript me compile hota hai, phir woh JS run hota hai.

Runtime pe TypeScript ka koi existence nahi — types erase ho jaate hain compilation me. Yeh "zero runtime cost" hai — production bundle me TypeScript ka koi overhead nahi.

**Key benefits:**

**1. Bugs caught at compile time:**
Shape mismatches, typos, missing properties — editor turant flag karta hai.

function sendMail(user) {
  return user.emial; // typo! runtime pe undefined, TS compile error pe
}

**2. Better autocomplete:**
Editor ko shape pata hai — property names suggest karta hai, invalid properties grey karta hai.

**3. Refactoring confidence:**
Property rename karoge, TS saari jagah reference find karega. JavaScript me grep + manual check painful tha.

**4. Self-documenting code:**
Function signature padh ke pata chalta hai arguments kya chahiye, return kya hoga. Comments ki zaroorat kam.

**5. IDE support:**
Go-to-definition, find-all-references, rename symbol — sab accurate.

**6. Team collaboration:**
Multiple developers, bada codebase — types contracts ensure karte hain.

**7. Open source ecosystem:**
Most npm packages abhi TypeScript definitions ship karte hain (@types or built-in). Aapko libraries bhi type-safe use kar sakte ho.

**Trade-offs — koi free lunch nahi:**

1. **Learning curve:** Types, generics, utility types — sikhne me time.
2. **Setup overhead:** tsconfig, build pipeline, types for libraries.
3. **Verbosity:** Simple scripts me types add karna effort.
4. **Compile time:** Large project me compile slow (incremental mitigates).
5. **Type gymnastics:** Advanced types (mapped, conditional) complex ho sakte hain.

**TypeScript "strictness" ka spectrum:**
- strict: true — maximum safety.
- loose mode — gradual migration ke liye.

Kisi feature ko disable kar sakte ho setup me — jaise strictNullChecks.

**TypeScript vs other type systems:**
- Flow (Facebook) — similar concept, kam adoption.
- JSDoc — comments me types, no compile step.
- Runtime validation (Zod, Yup) — complementary, not replacement.

TypeScript industry standard hai — 70%+ JavaScript projects use karte hain 2024 me.

**Real project use case:**
Imagine booking app — user flow me 20 fields. API payload shape complex. Without TypeScript:
- Backend shape change → kahan kahan code break hua pata nahi.
- Multiple developers → "yeh prop kya expect karta hai?" repeated question.
- Runtime crashes production me.

With TypeScript:
- API types ek jagah defined.
- Shape change → compile errors bataate hain kahan update karna hai.
- IDE me prop names suggest hote hain.

**Interview answer:**
"TypeScript JavaScript ka strongly typed superset hai jo static type checking, interfaces, generics, aur modern tooling add karta hai. Compile hoke plain JavaScript banta hai, so runtime pe zero cost hai. Main benefits: bugs compile time pe pakde jaate hain (shape mismatches, typos), autocomplete bahut accurate hota hai kyunki editor ko data shape pata hai, aur refactoring safe hoti hai — property rename ya shape change pe compile errors poore codebase me pakad lete hain. Bade codebases me yeh major productivity + reliability gain hai. Trade-offs: learning curve, setup overhead, aur kabhi kabhi verbosity — but industry standard aaj TypeScript hai, 70%+ modern JS projects ismein hain. Mera current project me booking flows me kaafi fields hote hain, aur TS API aur UI ke beech shape mismatches QA se pehle pakad leta hai."`,
    example: `function greet(name: string, age: number): string {
  return \`Hi \${name}, age \${age}\`;
}

greet('Anuruddh', 30);     // OK
// greet('Anuruddh', '30'); // compile-time error`,
  },

  {
    question: "Basic types and type inference",
    difficulty: 'Easy',
    answer: `TypeScript supports primitive types — string, number, boolean, null, undefined, symbol, bigint — plus arrays, tuples, objects, any, unknown, never and void.

Type inference means you often don't have to annotate types. If you write const x = 1, TS infers x as number. If you return a string from a function, the return type is inferred.

Good style is to annotate function parameters and public API types, and let the compiler infer local variables.

any disables type checking for a variable — use it sparingly. unknown is the safer alternative: you must narrow with a type check before using it. never represents values that never occur (like the return type of a function that always throws).`,
    hinglish: `TypeScript me types samajhne se pehle pehle JavaScript ke primitives ko yaad karo — string, number, boolean etc. TypeScript unke liye type names add karta hai aur aur bhi advanced types provide karta hai.

**Primitives — basic types:**

**1. string:**
let name: string = 'Anuruddh';

**2. number:**
All numbers including integers aur floats.
let age: number = 30;
let price: number = 99.99;

TypeScript me int, float alag nahi hote. Bas number.

**3. boolean:**
let isActive: boolean = true;

**4. null aur undefined:**
let a: null = null;
let b: undefined = undefined;

Usually standalone use nahi hote — union me milte hain: string | null.

**5. symbol:**
Unique identifiers ke liye (ES6 feature).
let s: symbol = Symbol('key');

**6. bigint:**
Bade integers ke liye (ES2020).
let big: bigint = 9007199254740991n;

**Collections:**

**7. Arrays:**
Do syntaxes:
let numbers: number[] = [1, 2, 3];
let strings: Array<string> = ['a', 'b'];

Dono same hain. First syntax common hai.

**8. Tuples:**
Fixed-length array with specific types at each position:
let point: [number, number] = [10, 20];
let user: [string, number, boolean] = ['A', 30, true];

Difference from array: length aur types fixed hain.

**9. Objects:**
Inline type ya separate interface:
let user: { name: string; age: number } = { name: 'A', age: 30 };

**Special types:**

**10. any — type checking band:**
let x: any = 'hello';
x = 42;
x = { ... };
x.anythingWorks();

any kehta hai "mujhe check mat karo". Dangerous — TypeScript ka pura purpose defeat ho jata hai. Only use karo last resort me, jaise third-party library without types.

**11. unknown — safer any:**
let x: unknown = JSON.parse(someJSON);
// x.length; // ERROR — can't use without narrowing
if (typeof x === 'string') {
  x.length; // OK — narrowed to string
}

unknown kuch bhi accept karta hai, lekin use karne se pehle type check mandatory. Safe alternative any ka.

**12. void — koi return nahi:**
Function jo kuch return nahi karta:
function log(msg: string): void {
  console.log(msg);
}

**13. never — never occurs:**
Function jo hamesha throw karta hai ya infinite loop me jata hai:
function fail(msg: string): never {
  throw new Error(msg);
}

Also exhaustiveness checks me kaam aata hai (discriminated unions).

**Type Inference — TypeScript ki smart feature:**

TypeScript aksar types khud infer karta hai. Aap explicitly annotate nahi karte:

let name = 'Anuruddh';  // inferred: string
let age = 30;           // inferred: number
let arr = [1, 2, 3];    // inferred: number[]

Functions me bhi:
function add(a: number, b: number) {
  return a + b; // return type inferred: number
}

**Rule of thumb — kab annotate, kab infer:**

**Annotate (explicit):**
- Function parameters — hamesha.
- Function return types — public APIs me explicit, internal me optional.
- Component props (React) — explicit.
- Variable jahan initial value se wrong infer hota hai.

**Let infer (implicit):**
- Local variables with clear initial value.
- Function return types internal helpers me.
- useState me initial value clear ho.

Example:
// Over-annotation
const name: string = 'A'; // redundant

// Appropriate
const name = 'A'; // let TS infer

// Needed
let user: User | null = null; // null se null type infer hoga, but want User | null

**Type assertions (casting):**

Jab aapko pata hai type kya hai but TypeScript ko nahi:

const el = document.getElementById('x') as HTMLInputElement;
// el.value available ab

Caution: assertions check nahi karti, type-level "trust me" hai. Galat assertion crash ho sakta hai runtime pe.

Alternative syntax (JSX me nahi use kar sakte):
const el = <HTMLInputElement>document.getElementById('x');

**Union types — "one of these":**
let id: string | number;
id = 'abc'; // OK
id = 42;    // OK
id = true;  // ERROR

Narrowing se use kar sakte ho:
if (typeof id === 'string') id.toUpperCase();

**Literal types — exact values:**
let direction: 'up' | 'down' | 'left' | 'right';
direction = 'up';     // OK
direction = 'sideways'; // ERROR

Status management me kaafi useful.

**Common gotchas:**

**1. any se any — poison spread:**
let x: any = 'hello';
let y = x; // y bhi any ho gaya!
y.anythingGoes(); // No check.

**2. undefined vs null:**
TypeScript me dono alag types. Union me dono include karna aksar zaroori:
function getUser(): User | null | undefined

**3. Array vs tuple confusion:**
const arr = [1, 'a']; // inferred (string | number)[]
const tup: [number, string] = [1, 'a']; // tuple

**4. Inference boundaries:**
const x = []; // inferred: never[]
x.push(1); // ERROR: 1 is not never

Fix: explicitly annotate — const x: number[] = [];

**Interview answer:**
"TypeScript me primitives hain string, number, boolean, null, undefined, symbol, bigint. Extras: array (T[] ya Array<T>), tuples (fixed-length typed [number, string]), objects, any, unknown, never, void. Type inference se TypeScript aksar explicit annotation ki zaroorat nahi — const name = 'A' automatic string infer. Rule of thumb: function parameters aur return types (specially public APIs) explicit annotate karo, local variables TypeScript ko infer karne do. any avoid karo — type checking disable hoti hai; unknown prefer karo — kuch bhi accept but use karne se pehle narrowing mandatory. never aisi value jo kabhi occur nahi hoti (always throw function, exhaustiveness check). Literal types ('idle' | 'loading' | 'error') status management me kaafi powerful hain."`,
    example: `let name = 'Anuruddh';                 // inferred: string
const ids: number[] = [1, 2, 3];
const point: [number, number] = [10, 20]; // tuple

let data: unknown = JSON.parse('"x"');
if (typeof data === 'string') data.toUpperCase();

function fail(msg: string): never { throw new Error(msg); }`,
  },

  {
    question: "Interface vs Type",
    difficulty: 'Easy',
    answer: `Both interface and type alias describe the shape of an object. They overlap a lot, with a few differences.

Interfaces are primarily for object shapes. They can be re-opened (declaration merging) and extended with extends, which makes them a natural fit for public APIs and library definitions.

Type aliases are more flexible. In addition to object shapes, they can represent unions, intersections, tuples, primitives, mapped types and conditional types. You can't re-open a type alias like an interface.

In practice, I use interface for public component props and external API models when I want extension or merging, and type for unions, utility types and discriminated unions.`,
    hinglish: `Interview me "interface vs type" bahut common question hai. Dikhne me similar lagte hain, lekin use cases different hain. Pehle dono ko samjhte hain, phir differences.

**Interface — object shape describe karne ke liye:**
interface User {
  id: number;
  name: string;
  email: string;
}

Usage:
const user: User = { id: 1, name: 'A', email: 'a@x.com' };

**Type alias — kisi bhi type ka naam:**
type User = {
  id: number;
  name: string;
  email: string;
};

Similar usage.

**Key differences:**

**1. Declaration Merging — interface only:**

Interface aap same naam se do baar declare kar sakte ho — merge ho jaata hai:

interface User { id: number; }
interface User { name: string; }

// Now User has both id and name
const u: User = { id: 1, name: 'A' };

Type alias me yeh error:
type User = { id: number; };
type User = { name: string; }; // ERROR: Duplicate identifier

**Kab useful hai declaration merging:**
- Libraries extend karna (e.g., React types augment karna).
- Window object pe property add karna.

declare global {
  interface Window { myCustomAPI: () => void; }
}

**2. Extension syntax different:**

Interface — extends keyword:
interface Admin extends User {
  role: 'admin';
}

Type alias — intersection (&):
type Admin = User & { role: 'admin' };

Dono similar kaam karte hain. Interface extends thoda cleaner padhti hai.

Multiple extensions:
interface Admin extends User, Permissions, Meta { ... }
type Admin = User & Permissions & Meta & { ... };

**3. Union types — type only:**

Type unions express kar sakti hai:
type Status = 'idle' | 'loading' | 'error';
type Id = string | number;

Interface sirf object shapes hain — unions nahi:
interface Status = 'idle' | 'loading'; // ERROR

**4. Primitive aliasing — type only:**

type UserID = string;
type Age = number;

Meaningful naming. Interface sirf objects ke liye.

**5. Tuples — type (mostly):**
type Point = [number, number];
type RGB = [number, number, number];

Interface me tuples awkward (possible but ugly).

**6. Mapped types, conditional types — type only:**

Advanced type manipulations type keyword me hoti hain:

type Partial<T> = { [K in keyof T]?: T[K] }; // mapped type
type Awaited<T> = T extends Promise<infer U> ? U : T; // conditional

Interface me nahi.

**7. Computed properties — type:**

type Keys = 'name' | 'age';
type Shape = { [K in Keys]: string };

Interface me not straightforward.

**Comparison summary:**

| Feature | Interface | Type |
|---------|-----------|------|
| Object shape | Yes | Yes |
| Union types | No | Yes |
| Intersection | Via extends | Via & |
| Declaration merging | Yes | No |
| Primitives/tuples | No | Yes |
| Mapped types | No | Yes |
| Conditional types | No | Yes |
| extends | Keyword | & operator |
| Performance (large projects) | Slightly better | Okay |

**When to use which — practical guidance:**

**Interface prefer karo jab:**
- Public API components / props define kar rahe ho (external code use karega).
- Libraries me shapes export kar rahe ho.
- OOP style — classes implement karti hain (interface tabhi fit hai).
- Future merging possible (declaration merging ki zaroorat).
- Pure object shapes.

Example:
interface ButtonProps {
  label: string;
  onClick: () => void;
  variant?: 'primary' | 'secondary';
}

**Type prefer karo jab:**
- Union, intersection, tuple needed.
- Primitive alias.
- Utility types compose karne hain.
- Advanced type manipulations (mapped, conditional, infer).
- Discriminated unions:

type NetworkState =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'success'; data: User }
  | { status: 'error'; error: Error };

**Mixing dono:**
Fine hai, actually common pattern:

type UserID = string;

interface User {
  id: UserID;
  name: string;
}

type UserRole = 'admin' | 'member';

interface UserWithRole extends User {
  role: UserRole;
}

**Common conventions in codebases:**

**React component props — interface commonly:**
interface Props { ... }
function Button(props: Props) { ... }

**Reasons:**
- External consumers extend kar sakte hain.
- Declaration merging possible if library.
- Convention established in React community.

**State unions, status types — type:**
type Status = 'loading' | 'success' | 'error';

**API response shapes — mix:**
interface ApiError {
  message: string;
  code: number;
}

type ApiResponse<T> =
  | { success: true; data: T }
  | { success: false; error: ApiError };

**Performance considerations — TypeScript team's advice:**

Microsoft official docs recommend:
- Interfaces for object types — slightly better performance in TS compiler.
- Type for everything else.

Bade codebases me TypeScript check speed matter karta hai. Interface preference performance win.

**Modern React projects me pattern:**

// Props → interface
interface CardProps {
  title: string;
  description?: string;
  children?: React.ReactNode;
}

// State unions → type
type LoadingState = 'idle' | 'loading' | 'success' | 'error';

// API shapes → interface
interface User { ... }

// Utility types → type
type UserPreview = Pick<User, 'id' | 'name'>;

**Common gotchas:**

**1. Readonly vs readonly modifier:**
Dono me readonly property-level me applicable:

interface User { readonly id: number; }
type User = { readonly id: number; };

**2. Optional properties:**

interface User { email?: string; } // email?: string | undefined
type User = { email?: string; };

Same syntax.

**3. Index signatures:**

interface Dict { [key: string]: number; }
type Dict = { [key: string]: number; };
type Dict = Record<string, number>; // utility type alternative

**4. Function types:**

interface Fn { (a: number): number; }
type Fn = (a: number) => number;

Second syntax cleaner for simple function types.

**Decision tree:**

Choose interface if:
├── Object shape?
│   ├── Yes
│   │   ├── Union/intersection with non-objects needed? → type
│   │   ├── Pure object + possibly extended? → interface
│   │   └── Mapped/conditional transformations? → type

**Interview answer:**
"Interface aur type dono object shapes define kar sakte hain, lekin use cases alag hain. Interface mainly object shapes ke liye hai — extends keyword se extend ho sakti hai, aur declaration merging support karti hai (same naam se multiple declarations auto-merge). Type alias zyada flexible hai — object shapes ke saath saath union types, intersections, primitives (type UserID = string), tuples, mapped types, aur conditional types bana sakte hain. Lekin type aliases merge nahi hote. React projects me general convention: component props aur external API models ke liye interface use karo (extension aur convention ke liye), aur union types (type Status = 'idle' | 'loading'), discriminated unions, utility types (Pick, Omit etc.) ke liye type use karo. TypeScript team compiler performance ke liye interface slightly prefer karta hai object types ke liye bade codebases me."`,
    example: `interface User { id: number; name: string }
interface User { email?: string }        // merged
interface Admin extends User { role: 'admin' }

type Id = string | number;
type Point = { x: number; y: number };
type Status = 'idle' | 'loading' | 'error';`,
  },

  {
    question: "Union and intersection types",
    difficulty: 'Medium',
    answer: `A union type allows a value to be one of several types. You write it with the pipe symbol — for example, string | number. Unions are everywhere: ids that can be strings or numbers, status enums, props that accept multiple shapes.

To safely use a union value you narrow it — using typeof, instanceof, in, or a discriminant field. Once narrowed, TypeScript treats it as the specific type inside the branch.

An intersection type combines multiple types using & — the resulting type has all properties of all parts. Intersections are useful when composing types from smaller pieces, like a BaseEntity & TimeStamps & { role: string }.`,
    hinglish: `Union aur intersection types TypeScript ke sabse powerful features hain. Daily code me kaafi use hote hain aur interview me frequently puche jate hain.

**Union Types (|) — "one of these":**

Ek value kai types me se koi ek ho sakti hai.

type Id = string | number;

const a: Id = 'abc';   // OK
const b: Id = 42;      // OK
const c: Id = true;    // ERROR: boolean not in union

**Real-world unions:**

**1. API response — success or error:**
type Result = User | Error;

**2. Status enums:**
type Status = 'idle' | 'loading' | 'success' | 'error';

**3. Nullable values:**
type MaybeUser = User | null;

**4. Function overloads:**
function search(query: string | string[]): Result[];

**5. Mixed value types:**
type FormValue = string | number | boolean | Date;

**Narrowing — union ko specific type me:**

Union me direct use me limitation:
type Id = string | number;
function format(id: Id) {
  return id.toUpperCase(); // ERROR — number pe toUpperCase nahi
}

Narrowing zaroori:

**a) typeof — primitives ke liye:**
function format(id: string | number) {
  if (typeof id === 'string') {
    return id.toUpperCase(); // OK — string narrowed
  }
  return id.toFixed(2); // OK — number narrowed
}

**b) instanceof — classes ke liye:**
function handle(val: Error | Response) {
  if (val instanceof Error) {
    return val.message; // Error narrowed
  }
  return val.status; // Response narrowed
}

**c) 'in' operator — property existence check:**
type Admin = { role: 'admin'; permissions: string[] };
type User = { role: 'user'; name: string };

function handle(u: Admin | User) {
  if ('permissions' in u) {
    return u.permissions; // Admin narrowed
  }
  return u.name; // User narrowed
}

**d) Equality with literal — status unions:**
type Status = 'idle' | 'loading' | 'error';

function render(s: Status) {
  if (s === 'loading') return 'Loading...';
  // s is 'idle' | 'error' here
}

**e) Discriminant property — most powerful:**

Discriminated unions (next question me detail me) — common literal property se branches distinguish.

type Shape =
  | { kind: 'circle'; radius: number }
  | { kind: 'square'; side: number }
  | { kind: 'rectangle'; width: number; height: number };

function area(shape: Shape) {
  switch (shape.kind) {
    case 'circle': return Math.PI * shape.radius ** 2;
    case 'square': return shape.side ** 2;
    case 'rectangle': return shape.width * shape.height;
  }
}

Yeh pattern react state management me super powerful hai.

**f) User-defined type guards:**
function isString(val: unknown): val is string {
  return typeof val === 'string';
}

Return type "val is string" TypeScript ko batata hai — true return hone pe val string type samjho:
if (isString(data)) {
  data.toUpperCase(); // OK
}

**g) Assertion functions:**
function assertUser(val: unknown): asserts val is User {
  if (typeof val !== 'object') throw new Error('Not user');
}

assertUser(data);
data.name; // OK — assertion ne narrow kiya

**Intersection Types (&) — "all of these":**

Multiple types ek saath combine.

type HasName = { name: string };
type HasAge = { age: number };
type Person = HasName & HasAge;

const p: Person = { name: 'A', age: 30 }; // DONO properties zaroori

**Intersection ke use cases:**

**1. Composing types from smaller pieces:**
type Timestamps = { createdAt: string; updatedAt: string };
type User = { id: number; name: string };
type UserRecord = User & Timestamps;

**2. Adding properties to generic types:**
type WithId<T> = T & { id: number };
type UserWithId = WithId<User>;

**3. Extending third-party types:**
type ExtendedProps = BaseProps & {
  customField: string;
};

**4. Function overlaps:**
type Clickable = { onClick: () => void };
type Focusable = { onFocus: () => void };
type Interactive = Clickable & Focusable;

**Union vs Intersection — classic confusion:**

Intuitive to expect:
- Union — fewer values (restrictive).
- Intersection — more values (permissive).

Reality — OPPOSITE:
- Union — MORE possible values (either).
- Intersection — MORE REQUIRED properties (stricter).

Example:
type A = { x: number };
type B = { y: number };

type U = A | B;    // Either A or B. { x: 1 } OK, { y: 1 } OK.
type I = A & B;    // Both A and B. { x: 1, y: 1 } zaroori.

**Narrowing is critical with unions:**

TypeScript ka "flow analysis" code path samajhti hai aur variables ko branches me narrow karti hai:

function demo(val: string | number | null) {
  if (val === null) return 'null';           // val is null
  if (typeof val === 'string') return val;   // val is string
  return val.toFixed(2);                      // val is number (implicitly narrowed)
}

TypeScript se smart — pata chalta hai kahan kya type hai.

**Common mistakes:**

**1. Narrowing lost after function boundary:**
function demo(val: string | number) {
  if (typeof val === 'string') {
    nested(); // val narrowed here
    function nested() {
      val.toUpperCase(); // ERROR — nested fn me original union
    }
  }
}

Fix: inline logic or extract with narrow argument.

**2. Mutation lose narrowing:**
let val: string | null = 'a';
if (val !== null) {
  reassign();
  val.toUpperCase(); // ERROR — value may have changed
}
function reassign() { val = null; }

**3. Union with objects — property access:**
type U = { a: number } | { b: string };
function fn(x: U) {
  x.a; // ERROR — a may not exist
}

Must narrow via 'in' check.

**Real-world example — API response:**

type ApiResponse<T> =
  | { status: 'success'; data: T }
  | { status: 'error'; error: string };

async function fetchUser(id: number): Promise<ApiResponse<User>> {
  const r = await fetch('/api/user/' + id);
  if (!r.ok) {
    return { status: 'error', error: r.statusText };
  }
  return { status: 'success', data: await r.json() };
}

// Usage with narrowing
const result = await fetchUser(1);
if (result.status === 'success') {
  console.log(result.data.name); // narrowed to success
} else {
  console.error(result.error); // narrowed to error
}

Clean, type-safe API handling.

**Interview answer:**
"Union types (|) kehte hain value do me se koi ek type ho sakti hai — type Id = string | number. Intersection types (&) multiple types combine karte hain, resulting type me saari properties merge hoti hain — type UserRecord = User & Timestamps. Union ka use karte waqt 'narrowing' karni padti hai specific type ke operations ke liye — typeof primitives ke liye, instanceof classes, 'in' operator property existence check, literal equality checks, aur discriminated unions me 'kind' property pe switch. User-defined type guards (value is Type return type) aur assertion functions bhi narrow karte hain. Confusion point: intersection naam se restrictive lagta hai lekin actual me 'all of these' matlab more required properties — stricter. Union 'either' hai, more flexible value set. Real-world me discriminated unions API response handling ke liye bahut powerful hain — status field pe narrow karke success data ya error object safely access kar sakte hain."`,
    example: `type Id = string | number;
function format(id: Id) {
  return typeof id === 'string' ? id.toUpperCase() : id.toFixed(2);
}

type Timestamps = { createdAt: string; updatedAt: string };
type User = { id: number; name: string };
type UserWithTime = User & Timestamps;`,
  },

  {
    question: "Generics",
    difficulty: 'Medium',
    answer: `Generics let you write reusable code that works with different types while keeping full type safety.

Instead of saying "this function returns any", you parameterise it: a function that takes a value of type T returns something of type T. The caller supplies or infers T.

Generics are common in utility functions, data-structure classes, React hooks, and API helpers. For example, a useFetch hook can be generic over the response type so the caller gets strong typing on data.

You can also constrain generics with extends — "T must at least have an id field" — which lets you call .id safely inside the generic body.`,
    hinglish: `Generics TypeScript ka most powerful feature hai, lekin pehli baar mein confusing lagta hai. Analogy se samjho — generics "type ke variables" hain.

**Problem jo solve karte hain:**

Simple function imagine karo jo value return kare:
function identity(val: number): number {
  return val;
}
identity(42); // Works

Lekin agar string chahiye? Overload karna padega ya any use karna:
function identity(val: any): any {
  return val;
}
identity('hello').toUpperCase(); // Works but no type safety
identity(42).toUpperCase(); // Runtime crash — any se check nahi

Hum "type-safe reusability" chahte hain.

**Generics ka solution:**
function identity<T>(val: T): T {
  return val;
}

T ek "type variable" hai. Caller pass karta hai (or TypeScript infer karta hai):
identity<number>(42); // T=number, returns number
identity<string>('hi'); // T=string, returns string
identity(42); // T inferred to number

Return type input type se match karega — type safety preserved.

**Syntax breakdown:**
- <T> → type parameter declaration (function name ke baad).
- Multiple parameters: <T, U, V>.
- Common names: T (Type), K (Key), V (Value), E (Element), R (Return).

**Where generics are used:**

**1. Generic functions:**
function first<T>(arr: T[]): T | undefined {
  return arr[0];
}
first([1, 2, 3]);      // T=number → returns number | undefined
first(['a', 'b']);     // T=string → returns string | undefined

**2. Generic interfaces/types:**
interface Box<T> {
  value: T;
}
const n: Box<number> = { value: 42 };
const s: Box<string> = { value: 'hi' };

**3. Generic classes:**
class Container<T> {
  private items: T[] = [];
  add(item: T) { this.items.push(item); }
  get(i: number): T { return this.items[i]; }
}

const c = new Container<string>();
c.add('hi'); // OK
c.add(42);   // ERROR

**4. React hooks (super common):**
function useState<T>(initial: T): [T, (v: T) => void] {
  // ...
}
const [count, setCount] = useState(0);        // T inferred to number
const [user, setUser] = useState<User | null>(null); // Explicit T

**5. Utility functions:**
function fetchData<T>(url: string): Promise<T> {
  return fetch(url).then(r => r.json());
}
const users = await fetchData<User[]>('/api/users');

**6. Promise, Array, Map built-in:**
Promise<T> — resolves to T.
Array<T> — array of T.
Map<K, V> — key-value with types.

**Constraints — extends keyword:**

Kabhi kabhi generic pe restriction chahiye:

function printLength<T>(item: T) {
  console.log(item.length); // ERROR — T may not have length
}

Fix — constrain T:
function printLength<T extends { length: number }>(item: T) {
  console.log(item.length); // OK
}
printLength('hello');     // string has length ✓
printLength([1, 2, 3]);   // array has length ✓
printLength(42);          // ERROR — number no length

**Real use case — getById:**
function getById<T extends { id: number }>(items: T[], id: number): T | undefined {
  return items.find(i => i.id === id);
}

Any array of objects with "id" works, return type correct.

**Default generic types:**

function createArray<T = string>(len: number, val: T): T[] {
  return Array(len).fill(val);
}

createArray(3, 'a');     // T=string
createArray<number>(3, 0); // T=number explicit

useState<T = undefined> similar pattern me.

**Multiple type parameters:**

function swap<A, B>(tuple: [A, B]): [B, A] {
  return [tuple[1], tuple[0]];
}
const result = swap([1, 'hello']); // [string, number]

**Generic constraints referring each other:**

function getProp<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}

const user = { id: 1, name: 'A' };
getProp(user, 'id');   // number
getProp(user, 'name'); // string
getProp(user, 'xyz');  // ERROR — invalid key

Yeh pattern Lodash, type-safe libraries me use hota hai.

**Custom hooks with generics — real React example:**

function useFetch<T>(url: string): { data: T | null; loading: boolean; error: Error | null } {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    fetch(url)
      .then(r => r.json())
      .then(d => { setData(d); setLoading(false); })
      .catch(e => { setError(e); setLoading(false); });
  }, [url]);

  return { data, loading, error };
}

Usage:
const { data: users, loading } = useFetch<User[]>('/api/users');
// users is User[] | null

**Generic React components:**

interface ListProps<T> {
  items: T[];
  renderItem: (item: T) => React.ReactNode;
}

function List<T>({ items, renderItem }: ListProps<T>) {
  return <div>{items.map(renderItem)}</div>;
}

<List items={users} renderItem={u => <div>{u.name}</div>} />

**Advanced patterns:**

**1. Conditional generic:**
type IsString<T> = T extends string ? true : false;
type A = IsString<'hello'>; // true
type B = IsString<42>; // false

**2. infer keyword (next question covers it):**
type Return<F> = F extends (...args: any[]) => infer R ? R : never;

**3. Recursive generics:**
type DeepReadonly<T> = { readonly [K in keyof T]: DeepReadonly<T[K]> };

**Common mistakes:**

**1. Over-generification:**
function log<T>(v: T) {
  console.log(v);
}
// Same as function log(v: any) basically — generic adds nothing yahan.

Use generics jab actual type relationship ho (input ↔ output).

**2. Missing constraint:**
function getLength<T>(x: T) {
  return x.length; // ERROR
}
Always constrain when using properties.

**3. Explicit type when not needed:**
identity<number>(42); // explicit
identity(42); // TS infers T — simpler

Prefer inference where possible.

**4. T confusion with any:**
<T>(v: T) ≠ (v: any). T ek "placeholder" hai specific caller ke type ka. any check off kar deta hai.

**5. Generic in TSX file — needs quirk:**
JSX me <T> → TS confused as JSX tag.

// ERROR in .tsx
const identity = <T>(v: T) => v;

// Fix: add trailing comma
const identity = <T,>(v: T) => v;
// Or use function keyword
function identity<T>(v: T): T { return v; }

**Generic best practices:**

1. **Start without generics.** Agar same function multiple types pe kaam karna chahiye, tabhi generics add karo.
2. **Meaningful names.** T is fine, but UserData or ItemType more readable in complex code.
3. **Constrain when accessing properties.** T extends { ... }.
4. **Default types when common case exists.** T = string default.
5. **Let TypeScript infer** jab bhi possible, explicit at hard-to-infer boundaries.

**Interview answer:**
"Generics 'type ko argument ki tarah pass karne' deta hai — reusable aur type-safe code likhne ke liye. Instead of 'this function returns any', aap parameterise karte ho — function type T le, return type T. TypeScript caller se infer kar leta hai ya caller explicit pass karta hai. Common use cases: utility functions (function first<T>(arr: T[]): T), data structure classes, React custom hooks (function useFetch<T>(url): { data: T | null }), aur generic React components. Constraints se generic ko restrict karte hain — <T extends { id: number }> matlab T ko at least id property hona chahiye. Multiple type parameters (<K extends keyof T, T>) advanced type-safe helpers banane ke liye kaam aate hain — jaise getProp(obj, key) jo exact return type infer karta hai. Promise<T>, Array<T>, Map<K, V> built-in generic types hain daily use karte hain hum."`,
    example: `function identity<T>(v: T): T { return v; }
identity<number>(1); identity('hi'); // T inferred

function getById<T extends { id: number }>(items: T[], id: number): T | undefined {
  return items.find(i => i.id === id);
}

// Custom hook pattern
// function useFetch<T>(url: string): { data: T | null; loading: boolean } { ... }`,
  },

  {
    question: "Utility types (Partial, Pick, Omit, Record, Required, Readonly)",
    difficulty: 'Medium',
    answer: `TypeScript ships built-in utility types that transform existing types.

Partial<T> makes all properties optional — useful for update DTOs.
Required<T> makes all properties required.
Readonly<T> makes all properties read-only.
Pick<T, K> selects a subset of keys from T.
Omit<T, K> removes a subset of keys from T.
Record<K, T> builds an object type with keys of K mapped to values of T — great for lookup maps.
Exclude<T, U> / Extract<T, U> work on unions.
ReturnType<F> and Parameters<F> infer the return type and parameter tuple of a function type.

These make types easy to compose without rewriting shapes.`,
    hinglish: `Utility types TypeScript ke built-in helpers hain jo existing types ko transform karte hain. Real projects me kaafi use hote hain — interview me specifically puche jate hain "ye kya karte hain aur kab use karte hain".

**Problem jo solve karte hain:**

Imagine User type hai:
type User = {
  id: number;
  name: string;
  email: string;
  password: string;
  role: 'admin' | 'user';
};

Different contexts me alag "views" chahiye:
- API update endpoint — all fields optional.
- Public user list — password nahi, baaki saari.
- User preview card — sirf id aur name.
- Response — all fields including timestamps.

Manually har variant likhoge — DRY violated, sync issues. Utility types transform karte hain.

**Core utility types:**

**1. Partial<T> — sab optional:**
type UserUpdate = Partial<User>;
// { id?: number; name?: string; email?: string; password?: string; role?: ...; }

Usage — PATCH endpoint:
function updateUser(id: number, changes: Partial<User>) {
  // Any subset of fields valid
}
updateUser(1, { name: 'New Name' }); // OK — only name
updateUser(1, { email: 'x', role: 'admin' }); // OK

**2. Required<T> — sab mandatory:**
type RequiredUser = Required<User>;
// All fields non-optional, even if originally optional

Useful jab aap ensure karna chahte ho ki saari fields present hain.

**3. Readonly<T> — immutable:**
type FrozenUser = Readonly<User>;
// Can't modify properties after creation

const u: FrozenUser = { id: 1, ... };
u.id = 2; // ERROR — read-only

Redux state, immutable props me use hota hai.

**4. Pick<T, K> — specific keys:**
type UserPreview = Pick<User, 'id' | 'name'>;
// { id: number; name: string; }

Use case — list view jahan sirf few fields chahiye:
function renderUserCard(u: UserPreview) {
  return <div>{u.name}</div>;
}

**5. Omit<T, K> — exclude keys:**
type PublicUser = Omit<User, 'password'>;
// All fields except password

Public API responses, logs me password strip karne ke liye.

**6. Record<K, V> — key-value map:**
type RoleCounts = Record<'admin' | 'user', number>;
// { admin: number; user: number; }

Better than { [key: string]: number } kyunki key values restricted.

type Fruits = 'apple' | 'banana';
type FruitPrices = Record<Fruits, number>;
const prices: FruitPrices = { apple: 2, banana: 1 };
// Missing fruit → compile error

**7. Exclude<T, U> — union subtract:**
type Role = 'admin' | 'user' | 'guest';
type NonGuest = Exclude<Role, 'guest'>;
// 'admin' | 'user'

**8. Extract<T, U> — union intersect:**
type Numeric = Extract<string | number | boolean, number>;
// number

**9. NonNullable<T> — remove null/undefined:**
type MaybeString = string | null | undefined;
type JustString = NonNullable<MaybeString>;
// string

**10. ReturnType<F> — function return type:**
function getUser(id: number): User { return {} as User; }

type UserResult = ReturnType<typeof getUser>;
// User

Zaroori jab type koi function ke return pe depend karta ho.

**11. Parameters<F> — function parameters tuple:**
function createPost(title: string, content: string, authorId: number) {}

type Params = Parameters<typeof createPost>;
// [title: string, content: string, authorId: number]

type FirstParam = Params[0]; // string

**12. ConstructorParameters<T> — class constructor params:**
class User2 {
  constructor(public id: number, public name: string) {}
}
type UserArgs = ConstructorParameters<typeof User2>;
// [id: number, name: string]

**13. InstanceType<T> — class instance type:**
type UserInstance = InstanceType<typeof User2>;
// User2

**14. Awaited<T> — unwrap Promise (TS 4.5+):**
type P = Promise<Promise<string>>;
type R = Awaited<P>;
// string (flat unwrap)

Async functions me handy.

**Real project patterns:**

**Pattern 1: DTO (Data Transfer Object):**

Full model internal:
type User = { id: number; name: string; email: string; password: string; createdAt: Date; };

API responses:
type UserDTO = Omit<User, 'password'>;

Creation input:
type UserCreate = Omit<User, 'id' | 'createdAt'>;

Updates:
type UserUpdate = Partial<Omit<User, 'id' | 'createdAt'>>;

Public preview:
type UserCard = Pick<User, 'id' | 'name' | 'avatar'>;

**Pattern 2: Component props variants:**

interface BaseButtonProps {
  label: string;
  onClick: () => void;
  disabled?: boolean;
  variant?: 'primary' | 'secondary';
}

// Icon-only button — label becomes optional
type IconButtonProps = Omit<BaseButtonProps, 'label'> & {
  icon: string;
};

**Pattern 3: Form values:**

type UserForm = Partial<User>; // Form state during editing
type UserFinal = Required<UserCreate>; // After validation, ready to submit

**Pattern 4: Response types:**

type ApiResponse<T> = {
  data: T;
  status: 'success' | 'error';
  meta: {
    timestamp: Date;
    count: number;
  };
};

type UserResponse = ApiResponse<User>;
type UsersResponse = ApiResponse<User[]>;

**Pattern 5: Permission maps:**

type Permission = 'read' | 'write' | 'delete';
type Resource = 'post' | 'comment' | 'user';

type PermissionMatrix = Record<Resource, Record<Permission, boolean>>;
const perms: PermissionMatrix = {
  post: { read: true, write: true, delete: false },
  comment: { read: true, write: true, delete: true },
  user: { read: true, write: false, delete: false },
};

**Combining utility types:**

type PartialRequiredUser = Required<Partial<User>>;
// Chain — optional pehle, phir mandatory

type OptionalPickedUser = Partial<Pick<User, 'name' | 'email'>>;
// Sirf name, email pick kiya aur dono optional

**Advanced utility types (TS 4.1+):**

**Uppercase<T>, Lowercase<T>, Capitalize<T>, Uncapitalize<T>:**
type Yell = Uppercase<'hello'>; // 'HELLO'

**Template literal types:**
type Greeting = \`Hello, \${string}!\`;
type ID<T extends string> = \`id_\${T}\`;
type UserId = ID<'user'>; // 'id_user'

**Custom utility types — ye bhi likh sakte ho:**

type DeepPartial<T> = T extends object ? { [K in keyof T]?: DeepPartial<T[K]> } : T;

Common gotcha: Partial sirf top-level optional karta hai. Nested objects me DeepPartial chahiye.

**Common mistakes:**

**1. Readonly superficial:**
type R = Readonly<{ nested: { x: number } }>;
const r: R = { nested: { x: 1 } };
r.nested = ...;  // ERROR
r.nested.x = 2;  // OK — readonly shallow

Fix: DeepReadonly custom type.

**2. Pick from union — awkward:**
type U = { a: string } | { b: number };
type Pick1 = Pick<U, 'a'>; // ERROR — 'a' nahi hai pure union me

Narrow first.

**3. Record over-use:**
type X = Record<string, any>; // Too loose
Record generic keys ke saath powerful hai (union), string general me loose.

**Interview answer:**
"Utility types TypeScript ke built-in helpers hain jo existing types ko transform karte hain — manually rewrite karne ki zaroorat nahi. Most common: Partial<T> sab fields optional banata hai (update DTOs), Required<T> sab mandatory, Readonly<T> immutable, Pick<T, K> sirf specific keys select, Omit<T, K> keys remove (public responses jahan password drop karna hai), Record<K, V> key-value map (lookup tables). ReturnType<typeof func> aur Parameters<typeof func> function signatures se types infer karte hain. Combine kar sakte ho — Partial<Pick<User, 'name' | 'email'>>. Advanced ones Awaited<T> Promise unwrap karta hai, aur TS 4.1+ me template literal types (Uppercase, Lowercase etc.). Real projects me yeh daily use hote hain DTOs, update payloads, form states, API responses, permission maps. Readonly aur Partial shallow hote hain — deep variants khud likhne padte hain nested structures ke liye."`,
    example: `type User = { id: number; name: string; email: string; role: 'admin' | 'user' };

type UserUpdate = Partial<User>;                       // all optional
type UserPublic = Omit<User, 'email'>;                 // drop email
type UserPreview = Pick<User, 'id' | 'name'>;
type RoleCounts = Record<'admin' | 'user', number>;

function get(id: number): User { return {} as any; }
type R = ReturnType<typeof get>;                       // User`,
  },

  {
    question: "Enum vs union of string literals",
    difficulty: 'Medium',
    answer: `Enums give you a named set of constants. TypeScript has both numeric and string enums. They compile to JS objects, which means they exist at runtime and take some bundle size.

A union of string literals — for example type Status = 'idle' | 'loading' | 'error' — gives you the same compile-time safety without any runtime footprint, and works nicely with switch narrowing.

In most modern code I prefer string-literal unions + const objects over enums. They're lighter, tree-shakeable, and behave more predictably with JavaScript tooling. Enums still make sense when you need reverse lookups or shared values across tools.`,
    hinglish: `TypeScript me "named constants" represent karne ke 2 tarike hain — enums (old approach) aur string literal unions (modern approach). Interview me "enum kyun avoid karte ho" classic question hai.

**Enum — traditional approach:**

Enum ek set of named constants hai:

enum Status {
  Idle,
  Loading,
  Success,
  Error
}

Status.Idle === 0
Status.Loading === 1
Status.Success === 2
Status.Error === 3

Automatic numeric values. String values bhi assign kar sakte ho:

enum Status {
  Idle = 'idle',
  Loading = 'loading',
  Success = 'success',
  Error = 'error'
}

Status.Idle === 'idle'

**Enum compilation — key issue:**

enum Status { Idle = 'idle', Loading = 'loading' }

JavaScript me compile:
var Status;
(function (Status) {
  Status["Idle"] = "idle";
  Status["Loading"] = "loading";
})(Status || (Status = {}));

Yeh runtime object create karta hai — bundle size add, tree-shake hard.

**String literal union — modern approach:**

type Status = 'idle' | 'loading' | 'success' | 'error';

function setStatus(s: Status) {
  // ...
}
setStatus('idle');     // OK
setStatus('invalid');  // ERROR

**JavaScript me compile:**
Zero runtime output. Type sirf compile time check, erase ho jaata hai.

**Comparison:**

| Feature | Enum | String Literal Union |
|---------|------|---------------------|
| Runtime cost | Yes (object) | Zero |
| Bundle size | Adds | None |
| Tree-shakable | Partial | Fully |
| Type safety | Yes | Yes |
| Autocomplete | Yes | Yes |
| Reverse lookup | Yes (numeric only) | No |
| Readability | Status.Idle | 'idle' |
| Narrowing | Yes | Yes |
| Equality checks | === Status.Idle | === 'idle' |

**Enum problems in detail:**

**1. Const enums — special case:**
const enum Status { Idle = 'idle' }

Compile me inline hote hain — object nahi banta. But:
- isolatedModules mode me fail (Vite, Babel compile each file independently).
- Modern tooling incompatible.
- Deprecated recommendation in many styleguides.

**2. Numeric enums — footgun:**
enum Status { Idle, Loading }

function set(s: Status) { ... }
set(999); // No error! Any number accepted
set(-1); // No error!

Numeric enum any number accept karti hai — type safety weak.

String enums thodi strict, but reverse lookup gone:
enum S { Idle = 'idle' }
S[0]; // undefined (string enums no reverse)

**3. Ambient enums — declaration files:**
Working with .d.ts complications.

**4. Bundle bloat example:**
Project me 100 enums → ~100 extra objects in bundle → bytes add karte hain mobile pe.

**Better alternative — const object:**

const Status = {
  Idle: 'idle',
  Loading: 'loading',
  Success: 'success',
  Error: 'error'
} as const;

type Status = typeof Status[keyof typeof Status];
// 'idle' | 'loading' | 'success' | 'error'

// Usage
function set(s: Status) { ... }
set(Status.Idle); // OK — autocomplete works
set('error');     // OK — literal also fine

Benefits:
- Runtime me object exists if needed (console log, iterate).
- Type generated from values.
- Tree-shakable with modern bundlers.

**When might enum make sense:**

**1. Legacy codebases:**
Jahan already enum convention set hai, consistency.

**2. Reverse lookups (numeric enums):**
enum Direction { North, South, East, West }
Direction[0]; // 'North'

String literals yeh nahi kar sakte easily.

**3. Shared with backend:**
Backend numeric codes use karti hai (0, 1, 2) — enum mapping easier.

**4. Flags enum:**
enum Permissions {
  Read = 1,
  Write = 2,
  Delete = 4,
  All = 7
}

Bitwise flags — enum convention.

**Modern recommendation (TypeScript team):**

TypeScript 5+ me enum improvements aaye hain, but community consensus:
- **New code:** string literal unions + const object.
- **Legacy:** Enums as-is, migrate opportunistically.
- **Const enum:** Avoid (compatibility issues).

**Discriminated union pattern — super common:**

Status just a string nahi, kabhi kabhi related data chahiye:

type State =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'success'; data: User }
  | { status: 'error'; message: string };

Enum se yeh possible nahi. Discriminated unions enum ko replace karti hain state modeling me.

**Autocomplete behavior:**

Modern IDEs me dono me autocomplete:

const s: Status = ''; // IDE suggests 'idle', 'loading', ...
function setStatus(s: Status) { }
setStatus(/* autocomplete */)

Developer experience similar.

**Exhaustiveness checks:**

Both support kar sakte hain switch pe:

type Status = 'idle' | 'loading' | 'error';

function render(s: Status) {
  switch (s) {
    case 'idle': return 'Ready';
    case 'loading': return 'Wait';
    case 'error': return 'Oops';
    default:
      const _: never = s; // ensures all cases handled
      return _;
  }
}

**Migration from enum to union:**

Before:
enum Role {
  Admin = 'admin',
  User = 'user',
  Guest = 'guest'
}
function check(r: Role) { }
check(Role.Admin);

After:
export const Role = {
  Admin: 'admin',
  User: 'user',
  Guest: 'guest'
} as const;
export type Role = typeof Role[keyof typeof Role];

function check(r: Role) { }
check(Role.Admin); // Same API
check('admin');    // Also OK — literal

Zero API breakage, zero runtime cost.

**Common gotchas:**

**1. Template literal types + enums:**
enum E { A, B }
type T = \`prefix-\${E}\`; // Works but awkward

Unions cleaner here.

**2. JSON serialization:**
Enums with mixed strings/numbers — serializable but gotchas.
Unions always readable string.

**3. Iterating enum:**
for (const key in Status) { ... } // includes reverse mappings for numeric — careful!

**4. TypeScript enum equality:**
Enum members with same value but different enums NOT equal in TS strict mode:
enum A { X = 1 }
enum B { X = 1 }
A.X === B.X; // OK runtime, but TS complains

Union me no such issue.

**Interview answer:**
"Enums TypeScript me named constants hain, lekin compile ke baad runtime object banate hain — bundle size add hota hai aur tree-shaking tough. String literal unions (type Status = 'idle' | 'loading' | 'error') same compile-time safety deti hain zero runtime cost ke saath — type erase ho jaati hai production JS me. Numeric enums me type safety weak hai (koi bhi number accept kar leta hai). Modern convention: string literal union + const object combo use karo — const Status = { Idle: 'idle' } as const; type Status = typeof Status[keyof typeof Status]. Yeh same autocomplete + narrowing deta hai lekin zero overhead. Enum tabhi use karo jab reverse lookup zaroori (numeric enum se index to name), legacy codebase consistency, backend numeric codes map karna, ya bitwise flags. Discriminated unions enums ki jagah complex state modeling ke liye bahut powerful hain — { status: 'success'; data: User } type patterns enum me possible nahi."`,
    example: `// Enum (runtime object)
enum Status { Idle = 'idle', Loading = 'loading', Error = 'error' }

// Better in most cases
type Status2 = 'idle' | 'loading' | 'error';
const Status2 = { Idle: 'idle', Loading: 'loading', Error: 'error' } as const;

function handle(s: Status2) {
  if (s === 'error') { /* narrowed */ }
}`,
  },

  {
    question: "Type guards and narrowing",
    difficulty: 'Medium',
    answer: `Type guards narrow a broader type to a more specific one inside a block so TypeScript lets you access type-specific members safely.

Built-in guards include typeof for primitives, instanceof for classes, in for property existence, and equality checks for literal unions. You can also write user-defined guards — a function that returns value is Thing tells TS "if this returns true, treat value as Thing inside the block".

For discriminated unions, add a literal 'kind' field — TS can then narrow via switch on that field.`,
    hinglish: `Type guards aur narrowing TypeScript ka daily bread hain. Union types use karte waqt specific operations karne ke liye narrow karna padta hai.

**Problem jo solve karte hain:**

Union type me direct access limited:
function format(val: string | number) {
  val.toUpperCase(); // ERROR — number me toUpperCase nahi
}

TypeScript flow analysis se narrow kar sakti hai agar check ho:
function format(val: string | number) {
  if (typeof val === 'string') {
    val.toUpperCase(); // OK — narrowed to string in this branch
  } else {
    val.toFixed(2); // OK — narrowed to number
  }
}

Yeh "type guard" aur "narrowing" hai.

**Built-in type guards:**

**1. typeof — primitives:**
- 'string', 'number', 'boolean', 'bigint', 'symbol', 'undefined', 'object', 'function'

function process(val: string | number | boolean) {
  if (typeof val === 'string') return val.length;
  if (typeof val === 'number') return val.toFixed();
  return val ? 'yes' : 'no'; // boolean
}

**Important gotcha — typeof null:**
typeof null === 'object' // JavaScript quirk
Null-check separately:
if (val === null) return;

**Array check:**
typeof [] === 'object' // not 'array'
Array.isArray() use karo:
if (Array.isArray(val)) ...

**2. instanceof — classes:**

function handle(err: Error | string) {
  if (err instanceof Error) {
    return err.message; // Error narrowed
  }
  return err; // string
}

Custom classes bhi:
class ValidationError extends Error { field: string; }

function logError(e: Error | ValidationError) {
  if (e instanceof ValidationError) {
    console.log(e.field); // narrowed
  }
}

**Limitation:** instanceof sirf classes pe kaam karta hai, plain objects pe nahi.

**3. in operator — property existence:**

type Admin = { role: 'admin'; permissions: string[] };
type User = { role: 'user'; email: string };

function process(p: Admin | User) {
  if ('permissions' in p) {
    return p.permissions; // Admin narrowed
  }
  return p.email; // User narrowed
}

Plain object shapes me useful jahan class nahi hai.

**4. Equality narrowing — literal types:**

type Status = 'idle' | 'loading' | 'error';

function label(s: Status) {
  if (s === 'loading') return 'Please wait';
  if (s === 'error') return 'Oops';
  return 'Ready'; // s narrowed to 'idle'
}

**5. Truthiness narrowing:**

function process(val: string | null | undefined) {
  if (val) {
    return val.toUpperCase(); // null/undefined excluded
  }
  return 'empty';
}

**Caveat — falsy values:**
'' (empty string) aur 0 bhi falsy hain — intentional ho sakta hai, agar null/undefined check specific chahiye to:
if (val !== null && val !== undefined) { ... }
ya
if (val != null) { ... } // yeh both null aur undefined check karta hai

**6. Discriminated unions — best pattern:**

Already covered union types me — ek common literal field (discriminant):

type Shape =
  | { kind: 'circle'; radius: number }
  | { kind: 'square'; side: number }
  | { kind: 'rectangle'; width: number; height: number };

function area(sh: Shape) {
  switch (sh.kind) {
    case 'circle': return Math.PI * sh.radius ** 2;
    case 'square': return sh.side ** 2;
    case 'rectangle': return sh.width * sh.height;
  }
}

TypeScript 'kind' pe switch karne pe exact branch narrow kar deta hai.

**User-defined type guards — type predicates:**

Custom logic se narrow karne ke liye:

function isString(val: unknown): val is string {
  return typeof val === 'string';
}

function process(val: unknown) {
  if (isString(val)) {
    val.toUpperCase(); // OK — val narrowed to string
  }
}

**"val is string" return type key hai:**
- Function true return kare to val string type samjho.
- false pe nahi guarantee — but kuch types me elimination.

**Complex custom guards:**

interface User {
  id: number;
  name: string;
  email: string;
}

function isUser(obj: unknown): obj is User {
  return (
    typeof obj === 'object' &&
    obj !== null &&
    'id' in obj &&
    'name' in obj &&
    'email' in obj
  );
}

const data = JSON.parse(responseText);
if (isUser(data)) {
  console.log(data.name); // narrowed
}

API responses validate karne me useful.

**Zod library pattern:**
Runtime validators jaise Zod same concept use karte hain:

const UserSchema = z.object({ id: z.number(), name: z.string() });
type User = z.infer<typeof UserSchema>;

const result = UserSchema.safeParse(data);
if (result.success) {
  result.data.name; // typed
}

Production code me runtime + type safety dono deta hai.

**Assertion functions (TS 3.7+):**

Type guard function instead of return boolean, throw karti hai:

function assertIsString(val: unknown): asserts val is string {
  if (typeof val !== 'string') {
    throw new Error('Not a string');
  }
}

assertIsString(data);
data.toUpperCase(); // OK — assertion ke baad narrowed

Use case — validators jo invalid me throw karte hain, baaki code me narrowed assume.

**Non-null assertion (!):**

Variable non-null hai aapko confident hai:
const user = getUser(); // User | null
user!.name; // trust — "yeh null nahi hai"

Caution: TS check bypass hota hai, runtime pe galat ho to crash. Only use jab 100% sure.

**Optional chaining (?.) with narrowing:**

const user = getUser();
user?.name; // if user, return name, else undefined

Narrowing nahi — safe access deta hai.

**Nullish coalescing (??):**

const name = user?.name ?? 'Anonymous';
// null/undefined check, 0 aur '' preserve

**Equality narrowing edge cases:**

**1. Object identity:**
if (obj1 === obj2) { ... }
Both same reference → types merge, usually narrow.

**2. Const narrowing:**
function process(val: 'a' | 'b') {
  const x = 'a';
  if (val === x) { ... } // works, literal narrowed
}

**3. Switch exhaustiveness:**

type Role = 'admin' | 'user' | 'guest';

function label(r: Role) {
  switch (r) {
    case 'admin': return 'A';
    case 'user': return 'U';
    // Missing 'guest' — TS wo complain if we use never pattern
  }
}

Add never check:
default:
  const _: never = r;
  return _;

Naya case add karoge future me — compile error force karega handle karne ko.

**Common mistakes:**

**1. Narrowing lost in callbacks:**
function demo(val: string | null) {
  if (val === null) return;
  setTimeout(() => {
    val.toUpperCase(); // ERROR — closure me narrowing lost
  }, 1000);
}

Fix: assign to new variable:
if (val === null) return;
const safe = val;
setTimeout(() => safe.toUpperCase(), 1000);

**2. Narrowing lost after mutation:**
let val: string | null = 'a';
if (val !== null) {
  reassign();
  val.length; // ERROR — may have been mutated
}

**3. in on class instances:**
'prop' in instance works, but prototype properties bhi match karte hain.

**4. Narrowing with unions of objects — need discriminant:**
type U = { x: number } | { y: number };
function demo(v: U) {
  v.x; // ERROR
  if ('x' in v) v.x; // OK
}

Discriminated unions (kind field) better.

**5. Type predicates return false ko wrong assume karta hai:**
function isNumber(v: unknown): v is number {
  return typeof v === 'number';
}

Agar isNumber(v) false, v "not number" — but TS doesn't fully narrow in else branch.

**Flow analysis depth:**

TypeScript control flow sophisticated hai:

function demo(val: string | number) {
  if (typeof val !== 'string') {
    val.toFixed(2); // val is number — narrowed by negation
  }
}

**let variables — narrowing wider:**
let x: string | number = 'a';
x = 42;
x.toFixed(); // works — TS tracks reassignment

**const variables — narrowing stricter:**
const x: 'a' | 'b' = 'a';
x; // actually 'a' narrowed after init

**Interview answer:**
"Type guards checks hain jo TypeScript ko batate hain is branch me value kaun si specific type ki hai — narrowing possible ho jata hai. Built-in options: typeof primitives ke liye (string, number, boolean etc. — but typeof null='object' gotcha), instanceof classes ke liye, 'in' operator plain object property existence check, equality checks literal unions ke liye, aur discriminated unions me common 'kind' field pe switch. User-defined type guards 'value is Type' return type ke saath custom validators banate hain — function isUser(obj): obj is User. Assertion functions (TS 3.7+) throw karti hain invalid cases me — asserts val is string. Narrowing ke bina generic parameter ke member safely access nahi kar sakte. Advanced: Zod jaise libraries runtime validators + type guards combine karti hain production code me. Exhaustiveness checks ke liye default branch me never variable (const _: never = s) assign karte hain — naya case add hone pe compile error nudge karta hai handle karne ko."`,
    example: `type Shape =
  | { kind: 'circle'; r: number }
  | { kind: 'square'; s: number };

function area(sh: Shape) {
  switch (sh.kind) {
    case 'circle': return Math.PI * sh.r ** 2;
    case 'square': return sh.s ** 2;
  }
}

// Custom guard
function isString(v: unknown): v is string {
  return typeof v === 'string';
}`,
  },

  {
    question: "any vs unknown vs never",
    difficulty: 'Medium',
    answer: `any disables type checking for a value — it accepts anything and lets you do anything with it. It is the escape hatch, but overusing it defeats the purpose of TypeScript.

unknown is the safe sibling of any. It accepts anything, but you cannot use it as a specific type without first narrowing it with a type check. This forces you to acknowledge "I don't know the type yet".

never represents values that never occur — the return type of a function that always throws or runs forever, and the type that remains after you have narrowed away all branches. It is also useful for exhaustiveness checks in switch statements over discriminated unions.`,
    hinglish: `TypeScript me teen "special" types hain jo primitives se alag behavior rakhti hain. Interview me specifically poocha jata hai "any vs unknown kyun important hai" aur "never ka use kya hai".

**any — type checking escape hatch:**

any sabse flexible aur sabse dangerous type hai. Yeh kehta hai "TypeScript, isko check mat karo":

let val: any = 'hello';
val = 42;
val = { anything: true };
val = () => 'go';

val.toUpperCase();      // Compiles — may crash
val.doesNotExist();     // Compiles — crash guaranteed
val.foo.bar.baz;        // Compiles — crash
val();                  // Compiles — may crash

any TypeScript ka pura purpose defeat kar deta hai. Jahan any, wahan runtime crash risk.

**Jahan any accidentally come:**

1. **Implicit any (strict off):**
function demo(val) { // if 'noImplicitAny': false, this is any
  return val.length;
}

**Fix:** tsconfig me "strict": true ya "noImplicitAny": true.

2. **JSON.parse returns any:**
const data = JSON.parse(text); // data is any
data.foo.bar; // no error, risky

3. **3rd-party libraries without types:**
import * as lib from 'untyped-lib'; // any

**Fix:** declare types yourself or find @types/lib.

4. **Explicit any:**
const data: any = fetchResponse;

Hamesha avoid karo — "quick fix" that bites later.

**any transitivity — spread problem:**

let x: any = 'hello';
let y = x; // y is any
y.anything(); // no check

Any propagates — poison spread.

**unknown — safe sibling of any:**

unknown kuch bhi accept karta hai, lekin use karne se pehle narrow karna mandatory:

let val: unknown = 'hello';
val.toUpperCase(); // ERROR — can't use without narrowing

if (typeof val === 'string') {
  val.toUpperCase(); // OK — narrowed to string
}

Benefits:
- Type safety preserved.
- Explicit acknowledgment "I don't know type yet".
- Forces narrowing — runtime check pehle.

**Real use cases for unknown:**

**1. JSON parsing:**
function safeParse(text: string): unknown {
  return JSON.parse(text);
}

const data = safeParse(apiResponse);
// Must validate before use
if (typeof data === 'object' && data !== null && 'name' in data) {
  // safe access
}

**2. Error handling (TS 4.4+):**
try {
  doSomething();
} catch (err) { // err is unknown by default
  if (err instanceof Error) {
    console.log(err.message);
  } else if (typeof err === 'string') {
    console.log(err);
  }
}

**3. Public API signatures:**
function trackEvent(name: string, data: unknown) {
  // Caller passes anything, we handle generically
  console.log(JSON.stringify(data));
}

**4. Type-safe wrappers around any sources:**
async function fetchJSON<T>(url: string): Promise<T> {
  const response = await fetch(url);
  const data: unknown = await response.json();
  return data as T; // Final cast — document trust
}

**any vs unknown — summary:**

| Feature | any | unknown |
|---------|-----|---------|
| Accepts anything | Yes | Yes |
| Can access members directly | Yes (unsafe) | No (must narrow) |
| Can pass to other types | Yes | No |
| Type safety | None | Yes |
| When to use | Never | External/unknown data |

**never — values that never occur:**

never represent karta hai type jo "assume never happens":

- Function jo hamesha throw karta hai.
- Function jo infinite loop me rehta hai.
- Narrowing ke baad empty type.
- Exhaustiveness check.

**Throw function:**
function fail(msg: string): never {
  throw new Error(msg);
}

function demo() {
  return fail('bad'); // return type — never (doesn't return normally)
}

**Infinite loop:**
function serve(): never {
  while (true) {
    processRequest();
  }
}

**Empty intersection:**
type Bad = string & number;
// Impossible — becomes never
const x: Bad = null!; // can't assign anything

**Narrowed to nothing:**
function check(val: string) {
  if (typeof val !== 'string') {
    // val is never — impossible branch
    val.whatever; // OK — never has all members
  }
}

**Exhaustiveness checks — never's killer use:**

type Shape = { kind: 'circle' } | { kind: 'square' } | { kind: 'triangle' };

function area(sh: Shape) {
  switch (sh.kind) {
    case 'circle': return 1;
    case 'square': return 2;
    case 'triangle': return 3;
    default:
      const _: never = sh; // TS enforces — no missed cases
      return _;
  }
}

Koi naya shape type add karoge future me — yeh switch statement compile error throw karega "Type 'xxx' is not assignable to type 'never'".

Yeh missing cases catch karne ka best pattern hai.

**assertNever helper pattern:**

function assertNever(val: never): never {
  throw new Error('Unhandled: ' + JSON.stringify(val));
}

switch (sh.kind) {
  case 'circle': return 1;
  case 'square': return 2;
  default: return assertNever(sh); // compile + runtime safety
}

**never in advanced types:**

**1. Conditional type filtering:**
type OnlyStrings<T> = T extends string ? T : never;
type Result = OnlyStrings<string | number | boolean>; // string

never union me "disappear" ho jata hai — so filtering ke liye useful.

**2. Mapped type key filtering:**
type StringKeys<T> = {
  [K in keyof T]: T[K] extends string ? K : never
}[keyof T];

type User = { id: number; name: string; email: string };
type SK = StringKeys<User>; // 'name' | 'email'

Yeh advanced technique daily code me kam, library-level me powerful.

**Type relationships:**

- any:
  - assignable to any type.
  - can receive any type.
  - essentially "off switch" for type system.

- unknown:
  - can receive any type.
  - NOT assignable to anything except any/unknown.
  - "top type" with safety.

- never:
  - assignable to EVERY type.
  - NO value can be assigned to it (except never itself).
  - "bottom type" — empty set.

**Visualizing:**
unknown ↙         ↘
      specific    specific
      types       types
         ↘      ↙
         never

unknown "superset of everything", never "subset of everything".

**Common patterns:**

**1. unknown for safer error typing:**
Pre-TS 4.4, catch's e tha any. Ab unknown default — safer.

tsconfig: "useUnknownInCatchVariables": true

**2. never for impossible branches:**
switch default, type assertions impossibility.

**3. any only in very specific cases:**
- Migrating JS → TS gradual.
- 3rd-party library quick wrapper (until proper types).
- Highly dynamic code (reflection, deserialization — but prefer unknown).

**Enforcement with lints:**

ESLint rules:
- @typescript-eslint/no-explicit-any — warn on explicit any.
- @typescript-eslint/no-unsafe-* — any-adjacent operations.

Production codebases strict.

**Casting carefully:**

any se specific type cast:
const val: any = fetchData();
const user = val as User; // Trust me, don't check
user.name; // No runtime check, may crash

unknown se cast:
const val: unknown = fetchData();
if (isUser(val)) { // runtime check
  val.name; // safe
}

**Interview answer:**
"any type checking off kar deta hai — accepts anything, can do anything with it. Dangerous escape hatch — type safety khoti hai, poison transitively spread hota hai (any to any). unknown any ka safer sibling hai — kuch bhi accept karta hai, lekin use karne se pehle narrowing mandatory hai (typeof, instanceof, custom guards se). JSON.parse, catch errors, external APIs ke liye unknown ideal hai. never 'values that never occur' type hai — function jo hamesha throw kare ya infinite loop me, aur narrowing ke baad empty type. never ka killer use: exhaustiveness checks — switch me default: const _: never = value assign karte hain, discriminated union me naya case add hone pe compile error aa jaata hai handle karne ke liye — missing cases ko catch karne ka cleanest pattern. assertNever(value) helper runtime + compile time safety deta hai. any avoid karo production code me, unknown use karo external data ke liye, never exhaustiveness checks aur impossibility expression ke liye."`,
    example: `function assertNever(v: never): never { throw new Error('unexpected ' + JSON.stringify(v)); }

type Shape = { kind: 'circle' } | { kind: 'square' };
function handle(s: Shape) {
  switch (s.kind) {
    case 'circle': return 1;
    case 'square': return 2;
    default: return assertNever(s);     // compile error if a branch is missed
  }
}`,
  },

  {
    question: "keyof, typeof and indexed access types",
    difficulty: 'Medium',
    answer: `keyof returns a union of all property keys of a type. typeof (in type position) extracts the TypeScript type of a value. Indexed access types — T[K] — let you look up the type of a property by its key.

Together, these are the building blocks of many utility types. For example, Pick and Omit are built with keyof plus indexed access.

They are also useful when writing generic helpers — a function that accepts an object and a key, and returns the type of that property.`,
    hinglish: `TypeScript me teen "meta" operators hain jo types ke saath manipulation karne dete hain — keyof, typeof, aur indexed access. Yeh advanced features lag sakte hain, but library-level code aur utility types ki building blocks hain.

**1. keyof operator — keys ka union:**

keyof ek type leta hai aur uski keys ka string literal union return karta hai.

interface User {
  id: number;
  name: string;
  email: string;
}

type UserKeys = keyof User;
// 'id' | 'name' | 'email'

**Why useful:**

Function jo specific property pe kaam kare:
function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}

const user = { id: 1, name: 'A', email: 'a@x' };
getProperty(user, 'name'); // string
getProperty(user, 'id');   // number
getProperty(user, 'xyz');  // ERROR — not a key

Type-safe property access.

**keyof with other types:**

keyof Record<string, number>; // string | number (JS keys)
keyof {}; // never — no keys
keyof any; // string | number | symbol

**2. typeof operator (in type position):**

JavaScript ka typeof runtime me type string return karta hai ('string', 'number', etc.).

TypeScript me typeof type position me use karne pe us value ka STATIC type extract karta hai:

const user = { id: 1, name: 'A', email: 'a@x' };

type User = typeof user;
// { id: number; name: string; email: string; }

// Now use User as a type
function processUser(u: User) { ... }

**Key difference:**
- Runtime typeof — returns string.
- Type-position typeof — extracts TypeScript type.

**Common use cases:**

**1. Config objects:**
const config = {
  apiUrl: 'https://api.com',
  timeout: 5000,
  retries: 3
};

type Config = typeof config;

function createClient(opts: Config) { ... }

**2. State initialization:**
const initialState = {
  user: null,
  loading: false,
  error: null
};

type State = typeof initialState;

**3. Functions:**
function greet(name: string): string {
  return 'Hello ' + name;
}

type GreetFn = typeof greet;
// (name: string) => string

type GreetReturn = ReturnType<typeof greet>; // string
type GreetParams = Parameters<typeof greet>; // [name: string]

**4. Classes:**
class User {
  constructor(public id: number) {}
}

type UserClass = typeof User; // The class itself
type UserInstance = InstanceType<typeof User>; // Instance type
type ConstrParams = ConstructorParameters<typeof User>; // [id: number]

**5. Enums and const assertions:**
const Status = {
  Idle: 'idle',
  Loading: 'loading',
  Error: 'error'
} as const;

type StatusType = typeof Status;
type StatusValue = typeof Status[keyof typeof Status];
// 'idle' | 'loading' | 'error'

Const assertions (as const) typeof ke saath powerful pattern deti hain.

**3. Indexed access types (T[K]):**

Type ki property ka type lookup:

type User = { id: number; name: string; };

type IdType = User['id'];      // number
type NameType = User['name'];  // string

**Union indexing:**
type Combined = User['id' | 'name']; // number | string

**All values via keyof:**
type AllValues = User[keyof User]; // number | string (saari values)

**Array elements:**
type Numbers = number[];
type Item = Numbers[number]; // number (element type)

**Tuple access:**
type Tuple = [string, number, boolean];
type First = Tuple[0]; // string
type Second = Tuple[1]; // number

**Combining all three — real power:**

const api = {
  endpoints: {
    users: '/users',
    posts: '/posts',
    comments: '/comments'
  },
  version: '1.0.0'
};

// Extract endpoints type
type Endpoints = typeof api.endpoints;
type EndpointKey = keyof typeof api.endpoints;
// 'users' | 'posts' | 'comments'

type EndpointValue = typeof api.endpoints[keyof typeof api.endpoints];
// '/users' | '/posts' | '/comments'

function callApi(endpoint: EndpointKey) {
  return fetch(api.endpoints[endpoint]);
}

callApi('users'); // OK
callApi('xyz');   // ERROR

**Building Pick manually — seeing utility types internals:**

type MyPick<T, K extends keyof T> = {
  [P in K]: T[P];
};

type UserPreview = MyPick<User, 'id' | 'name'>;

Breakdown:
- K extends keyof T → K ko valid keys tak restrict.
- [P in K] → iterate over K.
- T[P] → P key ka value type.

This is exactly how built-in Pick works internally.

**Advanced patterns:**

**1. Generic helper with keyof + indexed access:**

function pluck<T, K extends keyof T>(items: T[], key: K): T[K][] {
  return items.map(item => item[key]);
}

const users = [{ id: 1, name: 'A' }, { id: 2, name: 'B' }];
pluck(users, 'id'); // number[]
pluck(users, 'name'); // string[]

**2. Mapped types using keyof:**

Make all properties optional:
type AllOptional<T> = { [K in keyof T]?: T[K] };

Make specific property optional:
type PartialBy<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>;

type UserWithOptionalEmail = PartialBy<User, 'email'>;
// id required, name required, email optional

**3. Transform property types:**

Make all string properties uppercase keys:
type Uppercased<T> = {
  [K in keyof T as Uppercase<string & K>]: T[K]
};

type U = Uppercased<User>; // ID, NAME (uppercase keys)

**4. Function from object methods:**

const handlers = {
  onClick: (e: MouseEvent) => {},
  onFocus: (e: FocusEvent) => {},
};

type HandlerNames = keyof typeof handlers; // 'onClick' | 'onFocus'
type HandlerFns = typeof handlers[HandlerNames];
// (e: MouseEvent) => void | (e: FocusEvent) => void

**5. Database schema inference:**

const schema = {
  users: {
    id: 'number',
    name: 'string'
  },
  posts: {
    id: 'number',
    title: 'string'
  }
} as const;

type TableName = keyof typeof schema;
type TableColumns<T extends TableName> = keyof typeof schema[T];

type UserColumns = TableColumns<'users'>; // 'id' | 'name'

ORMs type-safe query builders is pattern se banate hain.

**Common gotchas:**

**1. typeof name shadowing:**
let x = 42;
type X = typeof x; // number

But x is a runtime value; TypeScript resolves "typeof x" in type context only.

**2. keyof on union types:**
type A = { x: number };
type B = { y: number };
type U = A | B;
type K = keyof U; // never (only common keys)

Solution: distribute manually or use & (intersection).

**3. Index signatures + keyof:**
type Dict = { [key: string]: number };
keyof Dict; // string | number (JS keys)

**4. Symbol keys:**
keyof interface with symbol keys includes symbol.

**5. Const vs let:**
const x = 'a';
typeof x; // 'a' — literal type

let y = 'a';
typeof y; // string — widened

Const narrows more.

**6. Nested access:**
type User = { profile: { avatar: string } };
type AvatarType = User['profile']['avatar']; // string

Deep access chainable.

**Interview answer:**
"keyof T type T ki saari keys ka string literal union return karta hai — type UserKeys = keyof User = 'id' | 'name' | 'email'. typeof type position me use karne pe value ka static type extract karta hai — const config = {...}; type Config = typeof config. Indexed access types (T[K]) property K ka value type lookup karta hai — type NameType = User['name'] = string. Teeno combined utility types ki building blocks hain — Pick, Omit, Record etc. ke internal implementation me yeh use hote hain. Real-world uses: const objects + as const se enum replacement (type StatusValue = typeof Status[keyof typeof Status]), ORMs me type-safe query builders, generic helpers jaise getProperty(obj, key) jo exact return type infer karti hai, aur API endpoint definitions se type-safe clients. Advanced patterns: mapped types with keyof (Make certain properties optional), function parameter extraction, class instance types via InstanceType<typeof User>. Typeof + keyof + indexed access daily utility code aur library-level APIs me power deti hain."`,
    example: `const user = { id: 1, name: 'A', email: 'a@x' };
type User = typeof user;                   // { id:number; name:string; email:string }
type Keys = keyof User;                    // 'id' | 'name' | 'email'
type NameType = User['name'];              // string

function getProp<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}
getProp(user, 'id');                       // number`,
  },

  {
    question: "Mapped types and conditional types",
    difficulty: 'Medium',
    answer: `Mapped types transform an existing type by iterating over its keys. Partial, Required and Readonly are themselves mapped types. You can also change keys, add modifiers like ? or readonly, or filter keys with as clauses.

Conditional types let you decide a type based on another — T extends U ? X : Y. Combined with infer, they can extract parts of types. For example, ReturnType<F> is defined using infer R.

These features look advanced but show up a lot when writing shared utility types, strongly typed ORMs, or form libraries.`,
    hinglish: `Mapped types aur conditional types TypeScript ke advanced features hain. Interview me senior roles me poochte hain, aur library-level code me essential hain.

**Mapped Types — type transform:**

Ek existing type ki keys pe iterate karke naya type bana sakte ho:

type MyPartial<T> = {
  [K in keyof T]?: T[K]
};

type User = { id: number; name: string };
type UserPartial = MyPartial<User>;
// { id?: number; name?: string }

**Syntax breakdown:**
- [K in keyof T] → T ki har key K pe loop.
- T[K] → us key ki value type.
- ? → optional modifier.

Built-in Partial, Required, Readonly actually mapped types hi hain internally.

**Common mapped types — built-in replicas:**

**Partial<T> — all optional:**
type Partial<T> = { [K in keyof T]?: T[K] };

**Required<T> — all mandatory:**
type Required<T> = { [K in keyof T]-?: T[K] };
// -? removes the optional modifier

**Readonly<T> — all readonly:**
type Readonly<T> = { readonly [K in keyof T]: T[K] };

**Mutable<T> — remove readonly (custom):**
type Mutable<T> = { -readonly [K in keyof T]: T[K] };

Minus modifier (+/-) add/remove kar sakte hain.

**Key remapping (TS 4.1+):**

Keys ko transform karke rename:

type Prefix<T, P extends string> = {
  [K in keyof T as \`\${P}\${Capitalize<string & K>}\`]: T[K]
};

type User = { id: number; name: string };
type PrefixedUser = Prefix<User, 'user'>;
// { userId: number; userName: string }

Getter method types generate kar sakte ho:
type Getters<T> = {
  [K in keyof T as \`get\${Capitalize<string & K>}\`]: () => T[K]
};

type UserGetters = Getters<User>;
// { getId: () => number; getName: () => string }

**Filter keys via 'as never':**

Sirf string value wale keys:
type StringKeys<T> = {
  [K in keyof T as T[K] extends string ? K : never]: T[K]
};

type U = { id: number; name: string; email: string };
type SK = StringKeys<U>;
// { name: string; email: string }

**Conditional Types — if-else for types:**

Type decide karte hain based on condition:

type IsString<T> = T extends string ? true : false;

type A = IsString<'hello'>; // true
type B = IsString<42>;      // false

**Syntax:**
T extends U ? X : Y

"Agar T is subtype of U, to X, nahi to Y".

**Real-world conditional types:**

**1. NonNullable:**
type NonNullable<T> = T extends null | undefined ? never : T;

type A = NonNullable<string | null>; // string

**2. Unwrap Promise:**
type Awaited<T> = T extends Promise<infer U> ? U : T;

type R = Awaited<Promise<number>>; // number
type S = Awaited<string>; // string (no change)

**3. Function parameters:**
type Parameters<F> = F extends (...args: infer P) => any ? P : never;

**4. Function return type:**
type ReturnType<F> = F extends (...args: any[]) => infer R ? R : never;

**infer keyword — extract parts:**

infer "variable of type" declare karta hai conditional type ke andar. Pattern matching ke jaisa.

Example — array element type:
type ElementType<T> = T extends (infer E)[] ? E : T;

type E1 = ElementType<number[]>; // number
type E2 = ElementType<string[]>; // string
type E3 = ElementType<'hello'>; // 'hello' (not array, returns input)

**First tuple element:**
type Head<T> = T extends [infer H, ...any[]] ? H : never;

type F = Head<[number, string, boolean]>; // number

**Promise chain unwrap:**
type DeepAwait<T> = T extends Promise<infer U> ? DeepAwait<U> : T;

type X = DeepAwait<Promise<Promise<Promise<string>>>>; // string

**Distributive conditional types:**

Important subtle behavior — jab T union type ho:

type ToArray<T> = T extends any ? T[] : never;
type R = ToArray<string | number>;
// string[] | number[] (distributes over union)

Each union member se separately check hoti hai.

Agar distribution NAHI chahiye to:
type ToArrayNoDistr<T> = [T] extends [any] ? T[] : never;
type R2 = ToArrayNoDistr<string | number>;
// (string | number)[]

Tuple me wrap karne pe distribution disabled.

**Combining mapped + conditional:**

**Nullable fields:**
type Nullable<T> = {
  [K in keyof T]: T[K] | null
};

type U = Nullable<User>;
// { id: number | null; name: string | null }

**Deep readonly:**
type DeepReadonly<T> = T extends object ? {
  readonly [K in keyof T]: DeepReadonly<T[K]>
} : T;

Recursive — nested objects bhi readonly.

**Deep partial:**
type DeepPartial<T> = T extends object ? {
  [K in keyof T]?: DeepPartial<T[K]>
} : T;

**Required fields only (exclude optional):**
type RequiredKeys<T> = {
  [K in keyof T]-?: {} extends { [P in K]: T[K] } ? never : K
}[keyof T];

type User = { id: number; name?: string; email: string };
type RK = RequiredKeys<User>; // 'id' | 'email'

Yeh advanced magic hai, but shows power.

**Real-world examples:**

**1. Form state helpers:**
type FormErrors<T> = {
  [K in keyof T]?: string
};

type FormValues<T> = {
  [K in keyof T]: T[K]
};

type UserForm = FormValues<User>;
type UserErrors = FormErrors<User>;

**2. Event handler types:**
type EventHandlers<T> = {
  [K in keyof T as \`on\${Capitalize<string & K>}Change\`]: (value: T[K]) => void
};

type UserHandlers = EventHandlers<User>;
// { onIdChange: (v: number) => void; onNameChange: (v: string) => void }

**3. Redux action creators:**
type ActionCreator<T> = {
  [K in keyof T]: (payload: T[K]) => { type: K; payload: T[K] }
};

type Actions = { setUser: User; setLoading: boolean };
type Creators = ActionCreator<Actions>;

**4. API response wrapper:**
type ApiResponse<T> = T extends Array<infer U>
  ? { data: U[]; count: number }
  : { data: T };

type R1 = ApiResponse<User[]>; // { data: User[]; count: number }
type R2 = ApiResponse<User>;   // { data: User }

**5. Typed event emitter:**
type Events = {
  click: { x: number; y: number };
  hover: { element: HTMLElement };
};

class EventEmitter<T extends Record<string, unknown>> {
  on<K extends keyof T>(event: K, cb: (payload: T[K]) => void) { ... }
  emit<K extends keyof T>(event: K, payload: T[K]) { ... }
}

const e = new EventEmitter<Events>();
e.on('click', (p) => console.log(p.x)); // p is { x, y }

**Template literal types + mapped:**

HTML events:
type HTMLEventName = 'click' | 'focus' | 'blur';
type EventHandler = \`on\${Capitalize<HTMLEventName>}\`;
// 'onClick' | 'onFocus' | 'onBlur'

**Common gotchas:**

**1. Distribution surprise:**
type ExtractNumber<T> = T extends number ? T : never;
type R = ExtractNumber<string | number>; // number

Distribution usually desired, but check if boxed types behave weird.

**2. Recursion depth limit:**
TypeScript 4.x pre tak 50 levels. Deep structures me stack overflow risk.

**3. Mapped type key constraints:**
[K in keyof T] — K is string | number | symbol.
String operations (Capitalize) ke liye K to string constrain karo:
Capitalize<string & K>

**4. Infer only in conditional type:**
type Bad = { [K in keyof T]: infer U }; // ERROR

infer sirf extends clause ke andar.

**5. Performance:**
Deep conditional chains compile slow karte hain. Bade library types — profile with tsc --extendedDiagnostics.

**Interview answer:**
"Mapped types ek existing type ki keys pe loop maarke naya type generate karte hain — [K in keyof T]: NewValue syntax. Partial, Required, Readonly actually mapped types hi hain internally. Modifiers +?, -?, readonly, -readonly se properties ko optional/mandatory/readonly bana sakte hain. Key remapping (TS 4.1+) ke saath [K in keyof T as newKey]: ... se keys bhi transform ho sakti hain — getter methods generate karna, keys prefix karna etc. Conditional types if-else for types hain — T extends U ? X : Y. infer keyword conditional ke andar type variable declare karta hai pattern-match style me — type ReturnType<F> = F extends (...args: any[]) => infer R ? R : never me R extract hota hai function return se. Distributive conditional types union ke har member se separately check karte hain (default behavior) — [T] extends [U] me wrap karke disable kar sakte hain. Combined power — deep readonly, deep partial, typed event emitters, form helpers, Redux action creators sab yahin se banate hain. Advanced feature but library-level code aur strongly-typed abstractions me essential."`,
    example: `// Mapped: all keys optional + readonly
type PartialReadonly<T> = { readonly [K in keyof T]?: T[K] };

// Conditional: unwrap Promise
type Awaited2<T> = T extends Promise<infer U> ? U : T;
type R = Awaited2<Promise<number>>; // number

// Filter keys by value type (advanced)
type StringKeys<T> = { [K in keyof T]: T[K] extends string ? K : never }[keyof T];
type SK = StringKeys<{ a: string; b: number; c: string }>; // 'a' | 'c'`,
  },

  {
    question: "React with TypeScript: typing props and events",
    difficulty: 'Medium',
    answer: `Component props are typed with an interface or type. For children, use React.ReactNode, and for event handlers use the specific React event types — React.MouseEvent<HTMLButtonElement>, React.ChangeEvent<HTMLInputElement>, etc.

useState can be given an explicit type when the initial value is null or an empty array where inference would be too narrow. useRef is often typed with the DOM element — useRef<HTMLInputElement>(null).

Writing components as plain functions with typed props works great; React.FC is no longer recommended because it implicitly adds children and complicates generics.`,
    hinglish: `TypeScript + React combination industry standard hai. Component props, events, hooks sab type-safe karte hain. Interview me specifically React + TS patterns puche jate hain.

**Props typing:**

**Approach 1 — interface (common for components):**
interface ButtonProps {
  label: string;
  onClick: () => void;
  disabled?: boolean;
  variant?: 'primary' | 'secondary';
}

function Button({ label, onClick, disabled, variant }: ButtonProps) {
  return <button onClick={onClick} disabled={disabled}>{label}</button>;
}

**Approach 2 — type alias (also valid):**
type ButtonProps = {
  label: string;
  onClick: () => void;
};

Dono kaam karte hain. Convention — components me interface, utility types me type.

**Children prop:**

React.ReactNode — sabse flexible, almost all children types accept karta hai:
- Strings, numbers.
- Elements.
- Arrays of nodes.
- null, undefined, false.
- Fragments.

interface CardProps {
  title: string;
  children?: React.ReactNode;
}

function Card({ title, children }: CardProps) {
  return <div><h2>{title}</h2>{children}</div>;
}

**Other children-related types:**
- React.ReactElement — only JSX elements.
- React.ReactChild — element/string/number (strict).
- React.ReactNode — most permissive (recommended).
- JSX.Element — single element.

**Event typing:**

React provides specific event types per element:

**Mouse events:**
onClick: (e: React.MouseEvent<HTMLButtonElement>) => void
onMouseEnter: (e: React.MouseEvent<HTMLDivElement>) => void

**Keyboard events:**
onKeyDown: (e: React.KeyboardEvent<HTMLInputElement>) => void

**Form events:**
onChange: (e: React.ChangeEvent<HTMLInputElement>) => void
onSubmit: (e: React.FormEvent<HTMLFormElement>) => void

**Focus events:**
onFocus: (e: React.FocusEvent<HTMLInputElement>) => void
onBlur: (e: React.FocusEvent<HTMLInputElement>) => void

**Drag events:**
onDragStart: (e: React.DragEvent<HTMLDivElement>) => void

**Example:**
function SearchInput() {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    console.log(e.target.value);
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      // submit
    }
  };

  return <input onChange={handleChange} onKeyPress={handleKeyPress} />;
}

**Element reference types:**

HTML element types:
- HTMLButtonElement
- HTMLInputElement
- HTMLDivElement
- HTMLFormElement
- HTMLSelectElement
- HTMLTextAreaElement

Event ka generic parameter element type specify karta hai — e.currentTarget strongly typed.

**Hooks with TypeScript:**

**useState — inference usually works:**
const [count, setCount] = useState(0); // inferred as number
const [name, setName] = useState(''); // inferred as string

**Explicit typing needed jab:**

1. **Initial is null/undefined:**
const [user, setUser] = useState<User | null>(null);

Agar sirf useState(null) likhte to type sirf null infer hoti — later setUser(someUser) fail.

2. **Empty array / object:**
const [items, setItems] = useState<Item[]>([]);
const [config, setConfig] = useState<Partial<Config>>({});

3. **Union types:**
const [status, setStatus] = useState<'idle' | 'loading' | 'error'>('idle');

**useRef typing:**

DOM references:
const inputRef = useRef<HTMLInputElement>(null);

<input ref={inputRef} />

inputRef.current → HTMLInputElement | null

Access ke time null check karo:
inputRef.current?.focus();

**Mutable value refs:**
const timerRef = useRef<NodeJS.Timeout | null>(null);

timerRef.current = setInterval(...);

**useEffect — usually no typing needed:**

useEffect(() => {
  // side effect
  return () => {
    // cleanup
  };
}, [deps]);

**useContext typing:**

const UserContext = createContext<User | null>(null);

// In component
const user = useContext(UserContext); // User | null

**Custom hooks with generics:**

function useLocalStorage<T>(key: string, initial: T): [T, (v: T) => void] {
  const [value, setValue] = useState<T>(() => {
    const stored = localStorage.getItem(key);
    return stored ? JSON.parse(stored) : initial;
  });

  const setAndStore = (v: T) => {
    setValue(v);
    localStorage.setItem(key, JSON.stringify(v));
  };

  return [value, setAndStore];
}

// Usage with type inference
const [theme, setTheme] = useLocalStorage('theme', 'light');
// theme: string

**Why React.FC was deprecated:**

Old pattern:
const Button: React.FC<ButtonProps> = ({ label }) => <button>{label}</button>;

Problems:
1. **Implicitly adds children prop** — always optional, even when component doesn't want children.
2. **Doesn't work well with generics** — forces awkward syntax.
3. **Return type too strict** — can't return array of elements directly.
4. **defaultProps deprecated** — React.FC supports it but React doesn't recommend.

**Modern pattern — no FC:**

function Button({ label }: ButtonProps) {
  return <button>{label}</button>;
}

Or arrow:
const Button = ({ label }: ButtonProps) => <button>{label}</button>;

Cleaner, flexible, generic-friendly.

**Generic components:**

interface ListProps<T> {
  items: T[];
  renderItem: (item: T) => React.ReactNode;
  keyExtractor?: (item: T) => string | number;
}

function List<T>({ items, renderItem, keyExtractor }: ListProps<T>) {
  return (
    <ul>
      {items.map((item, i) => (
        <li key={keyExtractor?.(item) ?? i}>{renderItem(item)}</li>
      ))}
    </ul>
  );
}

// Usage
<List
  items={users}
  renderItem={(u) => <span>{u.name}</span>}
  keyExtractor={(u) => u.id}
/>

**Discriminated union props — conditional props:**

type ButtonProps =
  | { variant: 'link'; href: string }
  | { variant: 'button'; onClick: () => void };

function Button(props: ButtonProps) {
  if (props.variant === 'link') {
    return <a href={props.href}>Click</a>;
  }
  return <button onClick={props.onClick}>Click</button>;
}

<Button variant="link" href="/page" />     // OK
<Button variant="button" onClick={fn} />   // OK
<Button variant="link" onClick={fn} />     // ERROR

Powerful for enforcing valid prop combinations.

**Component props extending HTML attributes:**

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary';
}

function Button({ variant, ...rest }: ButtonProps) {
  return <button {...rest} className={variant} />;
}

// All HTML button attrs available (disabled, onClick, type, etc.)
<Button type="submit" disabled variant="primary">Save</Button>

**Common patterns:**

**1. Polymorphic components (as prop):**
type AsProp<C extends React.ElementType> = {
  as?: C;
  children?: React.ReactNode;
};

**2. forwardRef typing:**
const Input = React.forwardRef<HTMLInputElement, InputProps>((props, ref) => (
  <input ref={ref} {...props} />
));

**3. CSS prop types (styled-components):**
interface StyledProps {
  theme: 'dark' | 'light';
  size?: 'sm' | 'md' | 'lg';
}

**Common mistakes:**

**1. Using 'any' in event handlers:**
onChange={(e: any) => ...}  // BAD
onChange={(e: React.ChangeEvent<HTMLInputElement>) => ...} // GOOD

**2. object or {} as children type:**
children: object; // bad
children: React.ReactNode; // right

**3. Not typing async callbacks:**
onClick={async () => await save()} // return type inference

**4. Over-using React.FC:**
Deprecated pattern — avoid.

**Interview answer:**
"React + TypeScript me components ke props ko interface ya type alias se define karte hain. Children ke liye React.ReactNode most permissive (strings, elements, fragments, arrays sab accept). Events ko specific types se type karte hain — React.MouseEvent<HTMLButtonElement>, React.ChangeEvent<HTMLInputElement>, React.FormEvent<HTMLFormElement> etc. Hooks: useState usually inference karta hai but explicit typing chahiye jab initial null/undefined ho ya empty array — useState<User | null>(null), useState<Item[]>([]). useRef DOM refs ke liye useRef<HTMLInputElement>(null) — current access null check mandatory. Custom hooks generics ke saath type-safe banate hain — function useLocalStorage<T>(key, initial): [T, (v: T) => void]. React.FC avoid karo — implicitly children add karta hai, generics ke saath awkward, plain function with typed props cleaner. Advanced patterns: discriminated union props (conditional required props), HTML attributes extend (interface Props extends React.ButtonHTMLAttributes<HTMLButtonElement>), forwardRef typing with React.forwardRef<RefType, PropsType>, aur polymorphic components (as prop)."`,
    example: `type Props = {
  title: string;
  onClick: (e: React.MouseEvent<HTMLButtonElement>) => void;
  children?: React.ReactNode;
};

function Btn({ title, onClick, children }: Props) {
  const ref = React.useRef<HTMLButtonElement>(null);
  const [count, setCount] = React.useState<number | null>(null);
  return <button ref={ref} onClick={onClick}>{title}{children}</button>;
}`,
  },

  {
    question: "Discriminated unions and exhaustive checks",
    difficulty: 'Medium',
    answer: `A discriminated union is a union of object types that share a common literal field — the discriminant. Narrowing on that field lets TypeScript treat each branch as a specific shape with its own properties.

This pattern is perfect for modelling states — idle, loading, success, error — or operations with different payloads.

For exhaustiveness, use a switch and assign the final default to a never variable or an assertNever helper. If you add a new branch to the union later, TS will complain at that spot, nudging you to handle the new case.`,
    hinglish: `Discriminated unions TypeScript ka ek super powerful pattern hai — state management, API responses, action types me daily use hota hai. Exhaustiveness checks future-proof code banate hain.

**Discriminated Union kya hai:**

Ek union of object types jahan sab branches me ek common LITERAL field hota hai — "discriminant" ya "tag".

type Shape =
  | { kind: 'circle'; radius: number }
  | { kind: 'square'; side: number }
  | { kind: 'rectangle'; width: number; height: number };

Sab me 'kind' field hai, but value different literal hai ('circle', 'square', 'rectangle'). Yeh "discriminant" hai.

**Narrowing via discriminant:**

function area(shape: Shape) {
  if (shape.kind === 'circle') {
    return Math.PI * shape.radius ** 2; // radius available
  }
  if (shape.kind === 'square') {
    return shape.side ** 2; // side available
  }
  // Rectangle narrowed here
  return shape.width * shape.height;
}

TypeScript 'kind' field pe switch karne pe exact branch narrow karti hai.

**Switch pattern (cleaner):**
function area(shape: Shape) {
  switch (shape.kind) {
    case 'circle':    return Math.PI * shape.radius ** 2;
    case 'square':    return shape.side ** 2;
    case 'rectangle': return shape.width * shape.height;
  }
}

**Common discriminant field names:**
- kind, type, tag, status, variant.
- Literal strings easiest.
- Number literals bhi possible but string clearer.

**Real-world use cases:**

**1. API response state:**
type AsyncState<T> =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'success'; data: T }
  | { status: 'error'; error: Error };

function render(state: AsyncState<User>) {
  switch (state.status) {
    case 'idle':    return <p>Click to load</p>;
    case 'loading': return <Spinner />;
    case 'success': return <UserCard user={state.data} />;
    case 'error':   return <p>Error: {state.error.message}</p>;
  }
}

Yeh pattern React apps me super common hai.

**2. Redux-style actions:**
type Action =
  | { type: 'ADD_TODO'; payload: { text: string } }
  | { type: 'TOGGLE_TODO'; payload: { id: number } }
  | { type: 'DELETE_TODO'; payload: { id: number } }
  | { type: 'CLEAR_ALL' };

function reducer(state: Todo[], action: Action): Todo[] {
  switch (action.type) {
    case 'ADD_TODO':
      return [...state, { id: Date.now(), text: action.payload.text, done: false }];
    case 'TOGGLE_TODO':
      return state.map(t => t.id === action.payload.id ? { ...t, done: !t.done } : t);
    case 'DELETE_TODO':
      return state.filter(t => t.id !== action.payload.id);
    case 'CLEAR_ALL':
      return [];
  }
}

**3. Form validation results:**
type ValidationResult =
  | { valid: true; data: FormValues }
  | { valid: false; errors: Record<string, string> };

function handleSubmit(result: ValidationResult) {
  if (result.valid) {
    submit(result.data);
  } else {
    showErrors(result.errors);
  }
}

**4. Payment status:**
type PaymentStatus =
  | { kind: 'pending' }
  | { kind: 'succeeded'; transactionId: string }
  | { kind: 'failed'; reason: string; retryable: boolean }
  | { kind: 'refunded'; refundId: string; amount: number };

**5. Game events:**
type GameEvent =
  | { type: 'playerMoved'; player: Player; from: Position; to: Position }
  | { type: 'playerDied'; player: Player; cause: string }
  | { type: 'gameEnded'; winner: Player | null };

**Exhaustiveness Checks — the killer feature:**

Switch me saari cases handle nahi ki to TypeScript force karti hai handle karne ko:

type Status = 'idle' | 'loading' | 'success' | 'error';

function label(s: Status): string {
  switch (s) {
    case 'idle': return 'Ready';
    case 'loading': return 'Wait';
    case 'success': return 'Done';
    // Missing 'error'
  }
  // TS: Not all code paths return a value (if strict)
}

Yeh warning noticed nahi hoti kabhi kabhi. Explicit check:

**Pattern 1 — never variable:**
function label(s: Status): string {
  switch (s) {
    case 'idle': return 'Ready';
    case 'loading': return 'Wait';
    case 'success': return 'Done';
    case 'error': return 'Oops';
    default:
      const _exhaustive: never = s;
      return _exhaustive;
  }
}

Agar new case add karoge Status me (jaise 'cancelled'), yeh switch compile error throw karega — 'cancelled' never assign nahi ho sakti.

**Pattern 2 — assertNever helper:**
function assertNever(value: never): never {
  throw new Error('Unhandled case: ' + JSON.stringify(value));
}

function label(s: Status): string {
  switch (s) {
    case 'idle': return 'Ready';
    case 'loading': return 'Wait';
    case 'success': return 'Done';
    case 'error': return 'Oops';
    default: return assertNever(s);
  }
}

Both compile time + runtime safety. Future changes me helpful.

**Why "never" works:**
- 'idle', 'loading', 'success', 'error' sab branches narrow kar deti hain.
- Default branch me s has type "never" (impossible state).
- Agar new case add karoge, s uss case me "not never" ho jata hai → assertNever compile error.

**Key TypeScript enforcement:**

Benefits of exhaustiveness checks:
1. **Future changes safe:** Union me new member add — all switches that need updating fail compilation.
2. **Explicit handling:** No silent missed cases.
3. **Documentation:** Reader samajhta hai "yeh case possible nahi hoga".

**Error type unions bhi powerful:**

Different error types with different fields:
type ApiError =
  | { kind: 'network'; url: string }
  | { kind: 'validation'; fields: string[] }
  | { kind: 'permission'; required: string }
  | { kind: 'unknown'; message: string };

function handleError(err: ApiError) {
  switch (err.kind) {
    case 'network':    retry(err.url); break;
    case 'validation': showFieldErrors(err.fields); break;
    case 'permission': redirectToLogin(err.required); break;
    case 'unknown':    logError(err.message); break;
  }
}

Each error case has its own typed fields — relevant data available in each branch.

**Nested discriminated unions:**

type Vehicle =
  | { type: 'car'; details: { kind: 'sedan'; doors: 4 } | { kind: 'suv'; seats: 7 } }
  | { type: 'bike'; details: { kind: 'mountain'; gears: number } | { kind: 'road'; weight: number } };

function describe(v: Vehicle) {
  switch (v.type) {
    case 'car':
      switch (v.details.kind) {
        case 'sedan': return \`\${v.details.doors}-door sedan\`;
        case 'suv': return \`\${v.details.seats}-seat SUV\`;
      }
      break;
    case 'bike':
      switch (v.details.kind) {
        case 'mountain': return \`\${v.details.gears}-gear mountain\`;
        case 'road': return \`\${v.details.weight}kg road\`;
      }
  }
}

**Advantages over alternatives:**

**vs Classes/inheritance:**
No methods — pure data. Serialization-friendly (JSON).

**vs Separate types + runtime checks:**
No manual property checks everywhere — TS does it.

**vs Enums:**
Each case can carry different data. Enum sirf constants.

**vs Discriminated by property presence:**
Kabhi kabhi 'kind' field ki jagah 'in' operator se check kar sakte ho:
type A = { data: string };
type B = { error: Error };
type U = A | B;

function handle(u: U) {
  if ('data' in u) ... // works
}

But explicit discriminant cleaner.

**Common patterns:**

**1. React state machines:**
type ModalState =
  | { state: 'closed' }
  | { state: 'open'; content: ReactNode }
  | { state: 'confirming'; content: ReactNode; onConfirm: () => void };

**2. Type-safe routers:**
type Route =
  | { path: 'home' }
  | { path: 'user'; params: { id: number } }
  | { path: 'post'; params: { slug: string; comment?: number } };

**3. Form field types:**
type FormField =
  | { type: 'text'; placeholder: string; maxLength?: number }
  | { type: 'number'; min?: number; max?: number }
  | { type: 'select'; options: string[] }
  | { type: 'checkbox' };

**Common gotchas:**

**1. Discriminant must be literal:**
type Bad =
  | { kind: string; ... } // too wide — can't narrow
  | { kind: string; ... };

Fix: use literal strings.

**2. Property presence check sometimes insufficient:**
type A = { a?: string; b?: number };
'a' in u; // Not reliable if optional

Use discriminant always.

**3. Switch fall-through:**
switch (s.kind) {
  case 'a': // fall-through intentional?
  case 'b': handle(s); break;
}

Fall-through bug-prone — explicit cases better.

**4. Default case misuse:**
default: return 'unknown'; // skips never check

Use never pattern for safety.

**5. Returning early vs break:**
Both work. Return more concise in functional code.

**Interview answer:**
"Discriminated union = sab branches me ek common literal field (usually 'kind', 'type', 'status', 'tag') ho. Switch me usi field pe narrow karte hain — each case apne specific properties access kar sakta hai type-safely. React apps me super common patterns: AsyncState<T> ({ status: 'idle' } | { status: 'loading' } | { status: 'success'; data: T } | { status: 'error'; error: Error }), Redux action types, form validation results, payment status. Exhaustiveness check pattern: switch ke default branch me 'const _: never = value' assign karo, ya assertNever(value) helper call karo — agar union me future me koi naya case add karoge, saari switches jahan handle nahi hua compile error throw karengi. Yeh 'sync-by-enforcement' hai — code aur types saath me evolve karte hain. Alternatives (classes, enums, property presence checks) se superior kyunki pure data (JSON-safe), each case carries different typed data, aur TypeScript full narrowing karti hai."`,
    example: `type State =
  | { kind: 'idle' }
  | { kind: 'loading' }
  | { kind: 'success'; data: string }
  | { kind: 'error'; message: string };

function render(s: State) {
  switch (s.kind) {
    case 'idle':    return 'Ready';
    case 'loading': return 'Loading...';
    case 'success': return s.data;
    case 'error':   return s.message;
    default:        const _: never = s; return _;
  }
}`,
  },

  {
    question: "tsconfig essentials",
    difficulty: 'Medium',
    answer: `tsconfig.json controls how TypeScript compiles your code. A few options matter most.

target chooses the JS output — es2020 is a common sweet spot. module chooses the module format — esnext or commonjs.

strict enables all strict flags, including noImplicitAny, strictNullChecks, strictFunctionTypes and more. Keeping strict on is highly recommended — it is where most of TS's value lives.

jsx tells TS how to emit JSX — "react-jsx" for the new transform.

Important path options: baseUrl and paths for import aliases (e.g. "@/*" instead of relative imports); outDir for compiled output; include and exclude to scope the project.

skipLibCheck: true is standard to avoid noisy errors from type definitions.`,
    hinglish: `tsconfig.json TypeScript compiler ka configuration file hai. Yahan se decide karte hain code kaise compile hoga, kitni strict type checking hogi, aur project kahan tak scope hai. Interview me tsconfig knobs puche jate hain.

**File structure:**
{
  "compilerOptions": { ... },  // Compiler behavior
  "include": [...],             // Files to compile
  "exclude": [...],             // Skip these
  "files": [...],               // Explicit list (rare)
  "extends": "./base.json",     // Inherit from another config
  "references": [...]           // Project references (monorepos)
}

**Essential compilerOptions:**

**1. target — output JavaScript version:**
"target": "ES2020"

Options:
- ES5 — oldest browsers (IE support).
- ES2015 (ES6) — Classes, arrow functions, let/const.
- ES2017 — async/await.
- ES2020 — optional chaining, nullish coalescing, BigInt.
- ES2022 — top-level await, private fields.
- ESNext — latest.

**Rule of thumb:** ES2020 safe choice modern apps me. Older for libraries supporting IE.

**2. module — module format:**
"module": "ESNext"  // or "commonjs"

Options:
- commonjs — Node.js default (require/module.exports).
- esnext — Native ES modules (import/export, preserved as-is).
- es2015, es2020, es2022 — specific ES versions.
- node16 / nodenext — Node.js hybrid mode.

Modern setup:
- Bundler (Vite, webpack): "esnext" or "ESNext".
- Node app: "commonjs" ya "node16".

**3. moduleResolution — module file lookup:**
"moduleResolution": "Bundler"  // or "Node"

Options:
- Node — traditional Node.js resolution.
- Bundler (TS 5+) — modern bundler-aware.
- Node16 / NodeNext — strict Node.js resolution (.js extensions mandatory).

**4. strict — THE most important flag:**
"strict": true

Enables sab strict checks:
- strictNullChecks — null/undefined checks.
- noImplicitAny — any disallowed.
- strictFunctionTypes — function parameter contravariance.
- strictBindCallApply — bind/call/apply checks.
- strictPropertyInitialization — class properties initialized.
- alwaysStrict — 'use strict' emitted.
- noImplicitThis — this must be typed.
- useUnknownInCatchVariables — catch (e: unknown).

**Keep strict: true** — yahan se TS ka asli value aata hai. Legacy codebases me gradual migrate.

**Individual flags:**
Agar strict: true full migrate karna tough, individually enable karo:
"noImplicitAny": true,
"strictNullChecks": true,

**5. jsx — JSX compilation:**
"jsx": "react-jsx"  // modern React 17+

Options:
- preserve — Pass through, bundler handles.
- react — Old React.createElement transform.
- react-jsx — New automatic JSX transform (React 17+, no need to import React).
- react-jsxdev — Dev mode with extra info.

**6. esModuleInterop — CommonJS/ES Module compatibility:**
"esModuleInterop": true

Enables:
import React from 'react'; // was awkward without this

default import from CommonJS libraries.

**7. skipLibCheck — skip .d.ts files:**
"skipLibCheck": true

Node_modules me type errors noisy ho sakti hain — skip karte hain compilation.

**Pros:** Faster compile, no third-party noise.
**Cons:** Could hide real issues.

Modern projects me "true" preferred.

**8. forceConsistentCasingInFileNames:**
"forceConsistentCasingInFileNames": true

Windows case-insensitive, Linux case-sensitive. Yeh ensure karta hai import paths case match.

**Path options:**

**9. baseUrl — base path for module resolution:**
"baseUrl": "."

Imports relative to this.

**10. paths — import aliases:**
"paths": {
  "@/*": ["src/*"],
  "@components/*": ["src/components/*"],
  "@utils/*": ["src/utils/*"]
}

Usage:
import { Button } from '@/components/Button';
// instead of
import { Button } from '../../../components/Button';

**Important:** paths ko bundler/runtime bhi samjhne chahiye. Vite/webpack me alias duplicate karna padta hai config me.

**11. outDir — compiled output:**
"outDir": "./dist"

Where compiled .js files go.

**12. rootDir — source root:**
"rootDir": "./src"

Compile boundary.

**13. include / exclude:**
"include": ["src/**/*"],
"exclude": ["node_modules", "dist", "**/*.test.ts"]

Glob patterns.

**Type emission:**

**14. declaration — generate .d.ts files:**
"declaration": true

Libraries publishing ke liye zaroori. Consumers ko types milti hain.

**15. declarationMap — source maps for .d.ts:**
"declarationMap": true

Go-to-definition .ts source jaata hai .d.ts ki jagah.

**16. sourceMap — JS source maps:**
"sourceMap": true

Debugging me original TS source show hota hai.

**17. noEmit — type check only:**
"noEmit": true

Bundler compilation karega, TS sirf check. Common in Vite setups.

**Checking options:**

**18. noUnusedLocals / noUnusedParameters:**
"noUnusedLocals": true,
"noUnusedParameters": true

Unused code warn karta hai.

**19. noFallthroughCasesInSwitch:**
"noFallthroughCasesInSwitch": true

Switch cases me missing break detect karta hai.

**20. noImplicitReturns:**
"noImplicitReturns": true

Function me saari paths return karni chahiye.

**21. exactOptionalPropertyTypes (TS 4.4+):**
"exactOptionalPropertyTypes": true

{ x?: number } ko { x?: number | undefined } alag treat karta hai. Stricter.

**Modern tsconfig templates:**

**React + Vite:**
{
  "compilerOptions": {
    "target": "ES2020",
    "useDefineForClassFields": true,
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "skipLibCheck": true,
    "moduleResolution": "Bundler",
    "allowImportingTsExtensions": true,
    "resolveJsonModule": true,
    "isolatedModules": true,
    "noEmit": true,
    "jsx": "react-jsx",
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true
  },
  "include": ["src"],
  "references": [{ "path": "./tsconfig.node.json" }]
}

**Node.js backend:**
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "commonjs",
    "lib": ["ES2022"],
    "outDir": "./dist",
    "rootDir": "./src",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true,
    "declaration": true,
    "declarationMap": true,
    "sourceMap": true,
    "resolveJsonModule": true
  },
  "include": ["src/**/*"],
  "exclude": ["node_modules", "dist", "**/*.test.ts"]
}

**Library:**
Similar to backend but:
- "declaration": true critical.
- "composite": true for build-time guarantees.
- Dual ESM + CJS builds common.

**Project references (monorepos):**

Bade projects me multiple tsconfigs:
// tsconfig.json
{
  "references": [
    { "path": "./packages/shared" },
    { "path": "./packages/web" },
    { "path": "./packages/api" }
  ]
}

Each package apna tsconfig has. Incremental builds possible.

**Common gotchas:**

**1. Missing lib:**
"lib": ["ES2020", "DOM"]

DOM types ke liye lib me "DOM" zaroori. Omit karo → document, window errors.

**2. Path aliases not resolving runtime:**
TS compile karega, but bundler/Node resolve kaise karega? tsconfig-paths loader ya bundler alias config zaroori.

**3. isolatedModules:**
"isolatedModules": true — Babel/esbuild compatibility ke liye. Const enum error aur similar.

**4. verbatimModuleSyntax (TS 5+):**
"verbatimModuleSyntax": true

import type explicit mandatory karta hai.

**5. allowJs + checkJs:**
"allowJs": true, "checkJs": true

JS files bhi check karta hai TS-style. Gradual migration useful.

**Performance tuning:**

For large projects:
- "incremental": true — build cache.
- "composite": true — project references ke saath.
- "tsBuildInfoFile": "..." — cache file location.

**Interview answer:**
"tsconfig.json TypeScript compiler ka configuration hai. Key knobs: target (output JS version — ES2020 safe choice modern apps me), module (ESNext bundlers ke liye, commonjs Node ke liye), strict (all strict flags enable — YAHAN SE TS ka asli value aata hai, must be true), jsx ('react-jsx' modern React ke liye — React import nahi karna padta), baseUrl + paths (import aliases — '@/*' se '../../../' hell avoid), outDir/rootDir/include/exclude (project scope), esModuleInterop (CommonJS imports clean), skipLibCheck (node_modules .d.ts files skip — faster compile). Extra checks: noUnusedLocals, noImplicitReturns, noFallthroughCasesInSwitch quality improve karte hain. Modern setups: Vite project me noEmit: true (bundler compile karega, TS sirf check), isolatedModules: true (per-file transpile compatibility). declaration: true libraries publish karne ke liye zaroori. Monorepos me project references multiple tsconfigs link karte hain incremental builds ke liye."`,
    example: `// tsconfig.json
{
  "compilerOptions": {
    "target": "ES2020",
    "module": "ESNext",
    "moduleResolution": "Bundler",
    "jsx": "react-jsx",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "baseUrl": ".",
    "paths": { "@/*": ["src/*"] }
  },
  "include": ["src"]
}`,
  },
  {
    question: "The `satisfies` operator — type-check without widening",
    difficulty: 'Medium',
    answer: `The \`satisfies\` operator (TS 4.9+) checks that a value conforms to a type **without** replacing the inferred type with the asserted one. Compared to a type annotation (\`: Type\`) which widens the value's type, or \`as Type\` which forcibly reinterprets, \`satisfies\` validates shape + preserves the specific literal types inferred. Common use: config objects where you want key/value checking + still get narrow literal types for autocomplete and discriminated unions. Example: \`const route = { path: '/users', method: 'GET' } satisfies Route;\` keeps \`method\` as \`'GET'\` literal, not widened to \`string\`.`,
    hinglish: `\\\`satisfies\\\` TypeScript 4.9 me aaya — modern TS code me must-know.

**Problem — type annotation widens:**

\\\`\\\`\\\`ts
type Route = { path: string; method: 'GET' | 'POST' };

const route: Route = {
  path: '/users',
  method: 'GET',
};

route.method;  // type: 'GET' | 'POST' (widened to union)
\\\`\\\`\\\`

Even though we wrote \\\`'GET'\\\`, type widens to the full union. Autocomplete on \\\`route.method\\\` shows both.

**Problem — \\\`as\\\` loses safety:**

\\\`\\\`\\\`ts
const route = {
  path: '/users',
  method: 'GOT',  // typo, no error!
} as Route;
\\\`\\\`\\\`

\\\`as\\\` tells TS "trust me, this is Route" — no shape check. Dangerous.

**\\\`satisfies\\\` solution:**

\\\`\\\`\\\`ts
const route = {
  path: '/users',
  method: 'GET',
} satisfies Route;

route.method;  // type: 'GET' (literal preserved!)
route.path;    // type: string

// Shape still checked:
const bad = {
  path: '/users',
  method: 'GOT',  // ← Error: not assignable to 'GET' | 'POST'
} satisfies Route;
\\\`\\\`\\\`

Best of both: shape validated + literal types preserved.

**Classic use — config object:**

\\\`\\\`\\\`ts
type Colors = Record<string, string | { light: string; dark: string }>;

const colors = {
  red: 'red',
  green: 'green',
  blue: { light: '#aaf', dark: '#008' },
} satisfies Colors;

colors.blue.light;  // works — TS knows this is an object
colors.red;         // 'red' (literal string)
\\\`\\\`\\\`

Without \\\`satisfies\\\`, \\\`colors.blue\\\` would be \\\`string | { light, dark }\\\` — need narrowing every time.

**Discriminated unions:**

\\\`\\\`\\\`ts
type Action =
  | { type: 'ADD'; payload: number }
  | { type: 'REMOVE'; id: string };

const addAction = {
  type: 'ADD',
  payload: 10,
} satisfies Action;

// addAction.type is 'ADD', so TS knows payload exists
addAction.payload.toFixed(2);  // ok
\\\`\\\`\\\`

**Route table pattern:**

\\\`\\\`\\\`ts
type Handler<P = any> = (params: P) => Promise<unknown>;

const routes = {
  '/users': (p: { id: string }) => fetchUser(p.id),
  '/orders': (p: { userId: string }) => fetchOrders(p.userId),
  '/health': () => Promise.resolve({ ok: true }),
} satisfies Record<string, Handler>;

routes['/users']  // signature: (p: { id: string }) => ...
routes['/orders'] // signature: (p: { userId: string }) => ...
\\\`\\\`\\\`

Each route's handler preserves its specific param type!

**When to use:**

| Need | Use |
|------|-----|
| Validate shape + widen to type | \\\`: Type\\\` annotation |
| Validate shape + keep literals | \\\`satisfies Type\\\` |
| Force reinterpretation (last resort) | \\\`as Type\\\` |

**Patterns:**

**1. Readonly config:**
\\\`\\\`\\\`ts
const config = {
  env: 'production',
  retries: 3,
  endpoints: {
    users: '/api/users',
    orders: '/api/orders',
  },
} as const satisfies AppConfig;
\\\`\\\`\\\`

Combined \\\`as const\\\` (deep readonly + literal) + \\\`satisfies\\\` (validation).

**2. Enum alternative:**
\\\`\\\`\\\`ts
const Role = {
  ADMIN: 'admin',
  USER: 'user',
  GUEST: 'guest',
} as const satisfies Record<string, string>;

type RoleKey = keyof typeof Role;  // 'ADMIN' | 'USER' | 'GUEST'
type RoleValue = (typeof Role)[RoleKey];  // 'admin' | 'user' | 'guest'
\\\`\\\`\\\`

Safer than enum, zero runtime overhead.

**3. Type-safe switch mapping:**
\\\`\\\`\\\`ts
const statusHandlers = {
  loading: () => <Spinner />,
  success: (data: User) => <UserCard user={data} />,
  error: (msg: string) => <Error message={msg} />,
} satisfies Record<Status, (arg?: any) => JSX.Element>;
\\\`\\\`\\\`

**Pre-TS 4.9 workarounds:**

Helper function:
\\\`\\\`\\\`ts
function satisfies<T>(value: T): T { return value; }
// Usage (before 4.9):
const route = satisfies<Route>({ path: '/users', method: 'GET' });
// But this widens too — not perfect substitute
\\\`\\\`\\\`

Generic constraint trick:
\\\`\\\`\\\`ts
const create = <T extends Route>(x: T): T => x;
const route = create({ path: '/users', method: 'GET' });
// route.method: 'GET' preserved
\\\`\\\`\\\`

Native \\\`satisfies\\\` cleaner.

**Common mistakes:**

**1. Using as when satisfies fits:**
\\\`\\\`\\\`ts
// Bad — no shape check
const data = { x: 1, y: 'oops' } as Point;  // Point = { x: number; y: number }

// Good
const data = { x: 1, y: 2 } satisfies Point;
\\\`\\\`\\\`

**2. Thinking satisfies replaces annotation:**
Annotation widens → if you WANT widening (e.g., for reassignment later), keep \\\`: Type\\\`. \\\`satisfies\\\` for when you want to keep narrow.

**Interview answer:**
"\\\`satisfies\\\` operator TS 4.9+ me — value ki shape type-check kare without widening. Problem: \\\`: Type\\\` annotation value ko union type pe widen karta hai (\\\`method\\\` stays \\\`'GET' | 'POST'\\\` instead of literal \\\`'GET'\\\`). \\\`as Type\\\` dangerous — no shape check, typo chalti hai. \\\`satisfies\\\` dono best: shape validated (typo catches) + literal types preserved (autocomplete, discriminated unions kaam karte). Classic uses: config objects (\\\`colors.blue.light\\\` directly access without narrowing), route tables (each handler param type preserve), \\\`as const satisfies\\\` combined for deep-readonly validated config, enum alternative without runtime overhead. \\\`satisfies\\\` annotation ko replace nahi karta — reassignable variable chahiye to annotation use karo, narrow literal preserve chahiye to \\\`satisfies\\\`."`,
    example: `// TS 4.9+ satisfies examples

// 1. Config with preserved literals
type RouteDef = { path: string; method: 'GET' | 'POST' | 'DELETE' };

const userRoutes = {
  list:   { path: '/users',    method: 'GET' },
  create: { path: '/users',    method: 'POST' },
  remove: { path: '/users/:id', method: 'DELETE' },
} satisfies Record<string, RouteDef>;

userRoutes.list.method;  // type: 'GET' (literal)
userRoutes.create.method;  // type: 'POST'

// 2. Combined with as const
const appConfig = {
  apiUrl: 'https://api.example.com',
  retries: 3,
  features: ['dark-mode', 'beta-feed'],
} as const satisfies {
  apiUrl: string;
  retries: number;
  features: readonly string[];
};

appConfig.features[0];  // type: 'dark-mode' (literal, not string)

// 3. Discriminated union — preserved variants
type FormField =
  | { kind: 'text'; maxLength: number }
  | { kind: 'number'; min: number; max: number };

const nameField = {
  kind: 'text',
  maxLength: 50,
} satisfies FormField;
nameField.maxLength.toFixed();  // ok — TS knows it's text variant

// 4. Enum replacement
const Status = {
  PENDING: 'pending',
  COMPLETE: 'complete',
  FAILED: 'failed',
} as const satisfies Record<string, string>;

type StatusKey = keyof typeof Status;           // 'PENDING' | 'COMPLETE' | 'FAILED'
type StatusValue = (typeof Status)[StatusKey];  // 'pending' | 'complete' | 'failed'

function handleStatus(s: StatusValue) { /* ... */ }
handleStatus(Status.PENDING);  // ok

// 5. API route handlers — param types preserved per route
type Handler<P> = (params: P) => Promise<unknown>;

const handlers = {
  getUser: (p: { userId: string }) => fetch(\`/users/\${p.userId}\`),
  listOrders: (p: { userId: string; page: number }) => fetch(\`/orders?u=\${p.userId}\`),
  health: () => Promise.resolve({ ok: true }),
} satisfies Record<string, Handler<any>>;

// Each handler preserves its specific param shape
handlers.listOrders({ userId: 'u1', page: 2 });  // ok
handlers.listOrders({ userId: 'u1' });  // Error: page missing`,
  },
  {
    question: "Branded (nominal) types — prevent mixing unlabeled strings/numbers",
    difficulty: 'Hard',
    answer: `TypeScript is **structural**: any string is assignable to any other string type alias. This means \`UserId\` (= \`string\`) and \`OrderId\` (= \`string\`) are interchangeable — a bug source. **Branded types** simulate nominal typing by intersecting a primitive with a unique marker, making IDs incompatible even if both underlie strings. Pattern: \`type UserId = string & { readonly __brand: 'UserId' };\` + a constructor function that returns the branded type. Values pass through the constructor (which may validate), and the brand prevents accidental cross-use. Zero runtime cost — brands exist only in types.`,
    hinglish: `TypeScript structural typing default — same shape = compatible, naam matter nahi. Problem: domain-specific IDs mix ho jaate hain.

**Problem — unlabeled primitives interchange:**

\\\`\\\`\\\`ts
type UserId = string;
type OrderId = string;

function deleteUser(id: UserId) { /* ... */ }

const orderId: OrderId = 'O-123';
deleteUser(orderId);  // ✗ COMPILES but semantically wrong!
\\\`\\\`\\\`

Both are \\\`string\\\` — TS allows the swap. Silent bug.

**Branded types pattern:**

\\\`\\\`\\\`ts
type UserId = string & { readonly __brand: 'UserId' };
type OrderId = string & { readonly __brand: 'OrderId' };

// Constructors — only way to create branded values
function userId(s: string): UserId {
  if (!s.startsWith('U-')) throw new Error('invalid user id');
  return s as UserId;
}

function orderId(s: string): OrderId {
  if (!s.startsWith('O-')) throw new Error('invalid order id');
  return s as OrderId;
}

function deleteUser(id: UserId) { /* ... */ }

const u = userId('U-42');
const o = orderId('O-123');

deleteUser(u);  // ok
deleteUser(o);  // ✓ Error: OrderId not assignable to UserId
deleteUser('U-42');  // ✓ Error: string not assignable to UserId
\\\`\\\`\\\`

The \\\`__brand\\\` field never exists at runtime (just a type marker). But in types, \\\`string & { __brand: 'UserId' }\\\` ≠ \\\`string & { __brand: 'OrderId' }\\\`.

**Why it works:**

Intersection \\\`string & { __brand: 'X' }\\\` means "a string that also has this marker." Since no plain string actually has that marker field, only values that pass through the constructor (which asserts \\\`as UserId\\\`) can be used.

**Reusable Brand utility:**

\\\`\\\`\\\`ts
type Brand<T, B> = T & { readonly __brand: B };

type UserId = Brand<string, 'UserId'>;
type OrderId = Brand<string, 'OrderId'>;
type Email = Brand<string, 'Email'>;
type PositiveNumber = Brand<number, 'PositiveNumber'>;

function email(s: string): Email {
  if (!/^[^@]+@[^@]+$/.test(s)) throw new Error('invalid email');
  return s as Email;
}

function positiveNumber(n: number): PositiveNumber {
  if (n <= 0) throw new Error('must be positive');
  return n as PositiveNumber;
}
\\\`\\\`\\\`

Function argument \\\`Email\\\` guarantees it was validated:
\\\`\\\`\\\`ts
function sendEmail(to: Email, body: string) { /* no re-validation needed */ }
\\\`\\\`\\\`

**Benefits:**

1. **Compile-time safety:**
Mixing \\\`UserId\\\` + \\\`OrderId\\\` caught at build.

2. **Invariants encoded:**
\\\`PositiveNumber\\\` guarantees > 0 — downstream code can trust.

3. **Self-documenting:**
Function signature says exactly what kind of string.

4. **Zero runtime cost:**
\\\`__brand\\\` field never allocated; types erased.

**Alternative branding techniques:**

**Unique symbol:**
\\\`\\\`\\\`ts
declare const USER_ID_BRAND: unique symbol;
type UserId = string & { [USER_ID_BRAND]: true };
\\\`\\\`\\\`

More rigorous (symbols can't be forged). Verbose.

**Opaque type helper (fp-ts, io-ts, zod have these):**
\\\`\\\`\\\`ts
type Opaque<T, N extends string> = T & { readonly _tag: N };
type UserId = Opaque<string, 'UserId'>;
\\\`\\\`\\\`

**Zod + brand:**
\\\`\\\`\\\`ts
import { z } from 'zod';
const UserIdSchema = z.string().brand<'UserId'>();
type UserId = z.infer<typeof UserIdSchema>;

const id = UserIdSchema.parse('U-42');  // validates + brands
\\\`\\\`\\\`

Combines validation + branding.

**Real examples:**

**1. Currency (avoid mixing USD/INR):**
\\\`\\\`\\\`ts
type USD = Brand<number, 'USD'>;
type INR = Brand<number, 'INR'>;

function toINR(usd: USD, rate: number): INR {
  return (usd * rate) as INR;
}

const price = 100 as USD;
toINR(price, 83);  // ok
toINR(100, 83);    // Error — unbranded number
\\\`\\\`\\\`

**2. Validated inputs:**
\\\`\\\`\\\`ts
type EmailAddress = Brand<string, 'EmailAddress'>;
type URL = Brand<string, 'URL'>;
type IsoDate = Brand<string, 'IsoDate'>;

function sendTo(email: EmailAddress) { /* trusted */ }
\\\`\\\`\\\`

**3. Sanitized HTML:**
\\\`\\\`\\\`ts
type SafeHtml = Brand<string, 'SafeHtml'>;
function escape(s: string): SafeHtml { return escapeHtml(s) as SafeHtml; }

function render(html: SafeHtml) { /* XSS safe */ }
render('<script>' as SafeHtml);  // Can only bypass via explicit cast
\\\`\\\`\\\`

**Downsides:**

1. **Mild syntax overhead:**
Brand types + constructors everywhere.

2. **Serialization:**
JSON.parse returns unbranded strings — need to re-brand.

3. **Legacy code:**
Plain strings everywhere — migrating slow.

4. **DB layer:**
Query results need re-branding at boundary.

**Pattern — domain boundary:**

Brand at input validation:
\\\`\\\`\\\`ts
// API layer
app.post('/users/:id', (req, res) => {
  const id = userId(req.params.id);  // validate + brand once
  // from here on, TS enforces correct use
  deleteUser(id);
});
\\\`\\\`\\\`

Brand at DB boundary:
\\\`\\\`\\\`ts
async function findUser(id: UserId): Promise<User> {
  const row = await db.query('SELECT * FROM users WHERE id = $1', [id]);
  return { id: row.id as UserId, name: row.name, ... };
}
\\\`\\\`\\\`

**Interview answer:**
"Branded types TypeScript me nominal typing simulate — structural default problem avoid. Problem: \\\`type UserId = string\\\` + \\\`type OrderId = string\\\` interchangeable (dono string hain), bug source. Solution: intersection with unique marker — \\\`type UserId = string & { readonly __brand: 'UserId' }\\\`. Constructor function validate + assert \\\`as UserId\\\`. Zero runtime cost (\\\`__brand\\\` type-only). Reusable \\\`type Brand<T, B> = T & { readonly __brand: B }\\\`. Uses: domain IDs (UserId vs OrderId), validated inputs (Email, URL, IsoDate), currency (USD vs INR), sanitized strings (SafeHtml for XSS). Zod + brand validation + branding combined (\\\`z.string().brand<'UserId'>()\\\`). Brand at domain boundary — API input validation ya DB query result — downstream type-safe. Downsides: mild syntax, JSON.parse returns unbranded (re-brand), DB layer boundary rebrand needed. Overall worth for domain-sensitive IDs."`,
    example: `// Branded types in practice
type Brand<T, B> = T & { readonly __brand: B };

type UserId = Brand<string, 'UserId'>;
type OrderId = Brand<string, 'OrderId'>;
type Email = Brand<string, 'Email'>;
type Cents = Brand<number, 'Cents'>;
type Rupees = Brand<number, 'Rupees'>;

// Smart constructors with validation
function userId(s: string): UserId {
  if (!/^U-[0-9]{4,}$/.test(s)) throw new Error('invalid user id');
  return s as UserId;
}

function email(s: string): Email {
  if (!/^[^@\\s]+@[^@\\s]+\\.[^@\\s]+$/.test(s)) throw new Error('invalid email');
  return s.toLowerCase() as Email;
}

function cents(n: number): Cents {
  if (!Number.isInteger(n) || n < 0) throw new Error('cents must be non-negative integer');
  return n as Cents;
}

function rupeesToCents(r: Rupees): Cents {
  return Math.round(r * 100) as Cents;
}

// Repository boundary — rebrand on read
type UserRow = { id: string; email: string; createdAt: string };
type User = { id: UserId; email: Email; createdAt: Date };

async function findUser(id: UserId): Promise<User | null> {
  const row = await db.queryOne<UserRow>('SELECT * FROM users WHERE id = $1', [id]);
  if (!row) return null;
  return {
    id: userId(row.id),
    email: email(row.email),
    createdAt: new Date(row.createdAt),
  };
}

// API — brand at input
function deleteUser(id: UserId): Promise<void> {
  return db.query('DELETE FROM users WHERE id = $1', [id]);
}

app.post('/users/:id/delete', async (req, res) => {
  try {
    const id = userId(req.params.id);
    await deleteUser(id);
    res.json({ ok: true });
  } catch (e) {
    res.status(400).json({ error: (e as Error).message });
  }
});

// Attempting to mix at compile time:
const oid = 'O-42' as OrderId;
// deleteUser(oid);  // ✗ Error: OrderId not assignable to UserId
// deleteUser('U-42');  // ✗ Error: string not assignable to UserId`,
  },
  {
    question: "Catch block typing (unknown error), Result-type pattern for API errors",
    difficulty: 'Medium',
    answer: `In modern TS (\`useUnknownInCatchVariables: true\` under strict), caught errors are \`unknown\` — you can't assume \`.message\` or \`.stack\`. Safe handling: narrow with \`instanceof Error\` or custom error classes, convert via \`String(e)\` as a fallback. For API responses, model success/failure explicitly with a **Result discriminated union** — \`{ ok: true; data } | { ok: false; error }\` — forcing callers to check \`ok\` before accessing \`data\` or \`error\`. This eliminates \`try/catch\` for expected failures (validation errors, business rule violations) while \`throw\` stays for truly exceptional/programming errors.`,
    hinglish: `Error handling TS me subtle — caught errors are \\\`unknown\\\` default, aur business errors ke liye exceptions overkill.

**Catch block — unknown error:**

Modern TS (strict / \\\`useUnknownInCatchVariables\\\`) me:

\\\`\\\`\\\`ts
try {
  someOperation();
} catch (e) {
  // e is unknown — can't access .message directly
  console.log(e.message);  // ✗ Error: 'e' is of type 'unknown'
}
\\\`\\\`\\\`

Reason: anyone can \\\`throw\\\` anything (\\\`throw 'string'\\\`, \\\`throw 42\\\`, \\\`throw { custom: true }\\\`).

**Safe handling:**

\\\`\\\`\\\`ts
try {
  someOperation();
} catch (e) {
  if (e instanceof Error) {
    console.log(e.message, e.stack);
  } else if (typeof e === 'string') {
    console.log(e);
  } else {
    console.log('Unknown error:', String(e));
  }
}
\\\`\\\`\\\`

**Helper pattern:**

\\\`\\\`\\\`ts
function getErrorMessage(e: unknown): string {
  if (e instanceof Error) return e.message;
  if (typeof e === 'string') return e;
  try { return JSON.stringify(e); }
  catch { return String(e); }
}

try { ... } catch (e) {
  logger.error(getErrorMessage(e));
}
\\\`\\\`\\\`

**Custom error classes:**

\\\`\\\`\\\`ts
class ValidationError extends Error {
  constructor(message: string, public field: string) {
    super(message);
    this.name = 'ValidationError';
  }
}

class NotFoundError extends Error {
  constructor(public resourceType: string, public id: string) {
    super(\\\`\\\${resourceType} \\\${id} not found\\\`);
    this.name = 'NotFoundError';
  }
}

try {
  await updateUser(id, data);
} catch (e) {
  if (e instanceof ValidationError) {
    return res.status(400).json({ error: e.message, field: e.field });
  }
  if (e instanceof NotFoundError) {
    return res.status(404).json({ error: e.message });
  }
  logger.error(getErrorMessage(e));
  return res.status(500).json({ error: 'internal' });
}
\\\`\\\`\\\`

Custom error subclasses + \\\`instanceof\\\` → type-safe narrowing.

**Why exceptions aren't always right:**

Exceptions break control flow:
- Caller may forget to catch.
- Stack traces expensive.
- Can't distinguish "expected" business errors from "programming bug".
- Chained ops: one throws → whole try{} bails, hard to recover partially.

For expected failures (validation, parsing, business rules), **Result type** better.

**Result discriminated union:**

\\\`\\\`\\\`ts
type Result<T, E = string> =
  | { ok: true; value: T }
  | { ok: false; error: E };

function parseJson<T>(input: string): Result<T> {
  try {
    const value = JSON.parse(input) as T;
    return { ok: true, value };
  } catch (e) {
    return { ok: false, error: getErrorMessage(e) };
  }
}

const result = parseJson<User>('{"name":"R"}');
if (result.ok) {
  result.value.name;  // narrowed to User
} else {
  console.log(result.error);  // narrowed to string
}
\\\`\\\`\\\`

Caller **must** check \\\`ok\\\` — TS narrows safely.

**API response pattern:**

\\\`\\\`\\\`ts
type ApiResponse<T> =
  | { status: 'success'; data: T }
  | { status: 'error'; error: { code: string; message: string } }
  | { status: 'loading' };

async function fetchUser(id: string): Promise<ApiResponse<User>> {
  try {
    const res = await fetch(\\\`/api/users/\\\${id}\\\`);
    if (!res.ok) {
      return { status: 'error', error: { code: 'HTTP_' + res.status, message: res.statusText } };
    }
    const data = await res.json();
    return { status: 'success', data };
  } catch (e) {
    return { status: 'error', error: { code: 'NETWORK', message: getErrorMessage(e) } };
  }
}

// Usage:
const r = await fetchUser('u1');
switch (r.status) {
  case 'success':
    return r.data;
  case 'error':
    showError(r.error.message);
    break;
}
\\\`\\\`\\\`

**Combining with rich error types:**

\\\`\\\`\\\`ts
type UserError =
  | { kind: 'not_found'; id: string }
  | { kind: 'invalid_email'; email: string }
  | { kind: 'duplicate_email'; email: string }
  | { kind: 'db_error'; detail: string };

async function createUser(input: unknown): Promise<Result<User, UserError>> {
  const parsed = parseInput(input);
  if (!parsed.ok) return { ok: false, error: { kind: 'invalid_email', email: parsed.email } };

  const existing = await db.findByEmail(parsed.email);
  if (existing) return { ok: false, error: { kind: 'duplicate_email', email: parsed.email } };

  try {
    const user = await db.createUser(parsed);
    return { ok: true, value: user };
  } catch (e) {
    return { ok: false, error: { kind: 'db_error', detail: getErrorMessage(e) } };
  }
}

// Caller handles each case explicitly:
const result = await createUser(input);
if (result.ok) {
  res.status(201).json(result.value);
} else {
  switch (result.error.kind) {
    case 'invalid_email': return res.status(400).json({ error: 'bad email' });
    case 'duplicate_email': return res.status(409).json({ error: 'email taken' });
    case 'not_found': return res.status(404).json({ error: 'not found' });
    case 'db_error': return res.status(500).json({ error: 'server error' });
  }
}
\\\`\\\`\\\`

TS exhaustiveness checks ensure all cases handled.

**When to use what:**

| Situation | Pattern |
|-----------|---------|
| Programmer error, truly exceptional | \\\`throw\\\` |
| Expected business/validation error | Result type |
| Async with recoverable failures | Result/ApiResponse |
| Parsing untrusted input | Result + schema (Zod) |

**With Zod for parsing:**

\\\`\\\`\\\`ts
const UserSchema = z.object({ id: z.string(), name: z.string(), email: z.string().email() });

function parseUser(input: unknown): Result<z.infer<typeof UserSchema>> {
  const parsed = UserSchema.safeParse(input);
  if (parsed.success) return { ok: true, value: parsed.data };
  return { ok: false, error: parsed.error.message };
}
\\\`\\\`\\\`

Zod's \\\`safeParse\\\` returns a Result already.

**neverthrow library:**

For heavy use, \\\`neverthrow\\\` npm package provides Result monad with \\\`.map\\\`, \\\`.andThen\\\`, \\\`.unwrap\\\` chaining.

**Interview answer:**
"TS strict mode me caught errors \\\`unknown\\\` (anyone can throw anything — string, number, object), \\\`.message\\\` direct access error. Narrow: \\\`instanceof Error\\\`, custom error classes (ValidationError extends Error) + instanceof check for typed handling. Helper \\\`getErrorMessage(e: unknown): string\\\` reusable. For expected business errors exceptions overkill — Result discriminated union: \\\`{ ok: true; value } | { ok: false; error }\\\`. Caller must check \\\`ok\\\` first, TS narrows safely, exhaustiveness check ensures all cases handled. API response pattern: \\\`{ status: 'success' | 'error' | 'loading' }\\\` discriminator. Rich error type union (not_found, invalid_email, duplicate_email, db_error) switch over kind each case. When to throw vs Result: throw for programmer errors / truly exceptional, Result for expected failures (validation, parsing, business rules). Zod safeParse returns Result built-in; neverthrow npm for heavy functional Result monad with .map/.andThen chaining."`,
    example: `// Full pattern — safe catch + Result
class ValidationError extends Error {
  constructor(message: string, public field: string) {
    super(message);
    this.name = 'ValidationError';
  }
}

function getErrorMessage(e: unknown): string {
  if (e instanceof Error) return e.message;
  if (typeof e === 'string') return e;
  return 'Unknown error';
}

type Result<T, E = string> =
  | { ok: true; value: T }
  | { ok: false; error: E };

// Parse + validate combines Result + custom errors
function parsePositiveInt(input: string): Result<number, string> {
  const n = Number(input);
  if (!Number.isInteger(n)) return { ok: false, error: 'not an integer' };
  if (n <= 0) return { ok: false, error: 'must be positive' };
  return { ok: true, value: n };
}

// Chain operations
async function createOrder(input: {
  productId: string;
  quantity: string;
}): Promise<Result<Order, { kind: string; detail: string }>> {
  const qty = parsePositiveInt(input.quantity);
  if (!qty.ok) return { ok: false, error: { kind: 'bad_quantity', detail: qty.error } };

  try {
    const product = await db.findProduct(input.productId);
    if (!product) return { ok: false, error: { kind: 'not_found', detail: input.productId } };
    if (product.stock < qty.value) return { ok: false, error: { kind: 'oversold', detail: \`stock=\${product.stock}\` } };
    const order = await db.createOrder({ productId: product.id, quantity: qty.value });
    return { ok: true, value: order };
  } catch (e) {
    return { ok: false, error: { kind: 'db_error', detail: getErrorMessage(e) } };
  }
}

// Caller — exhaustive
app.post('/orders', async (req, res) => {
  const result = await createOrder(req.body);
  if (result.ok) {
    return res.status(201).json(result.value);
  }
  switch (result.error.kind) {
    case 'bad_quantity':
      return res.status(400).json({ error: result.error.detail });
    case 'not_found':
      return res.status(404).json({ error: 'product not found' });
    case 'oversold':
      return res.status(409).json({ error: 'out of stock' });
    case 'db_error':
      logger.error(result.error.detail);
      return res.status(500).json({ error: 'server error' });
  }
  // Exhaustiveness — if new error kind added, TS errors here
  const _exhaustive: never = result.error;
});`,
  },
  {
    question: "Non-null assertion (!), optional chaining (?.), nullish coalescing (??)",
    difficulty: 'Easy',
    answer: `**Optional chaining** \`obj?.prop\` safely accesses nested values — short-circuits to \`undefined\` if any link is null/undefined. **Nullish coalescing** \`x ?? fallback\` uses fallback only when x is null/undefined (unlike \`||\` which also triggers on 0, '', false). **Non-null assertion** \`value!\` tells TS "this is not null/undefined" — compile-time only, no runtime check — **risky**, use as last resort. Common safe patterns: \`user?.address?.city ?? 'Unknown'\`, \`count ?? 0\`. Avoid \`!\` where narrowing works; it crashes at runtime when wrong. For objects guaranteed non-null (DOM elements queried by selector), still safer to narrow with an early return.`,
    hinglish: `TS me null/undefined handle karne ke modern operators — safe patterns + common mistakes.

**Optional chaining (?.):**

Safe access without crashes:
\\\`\\\`\\\`ts
const user: { name?: string; address?: { city?: string } } = {};

// Without ?.
if (user.address && user.address.city) {
  console.log(user.address.city.toUpperCase());
}

// With ?.
console.log(user.address?.city?.toUpperCase());
\\\`\\\`\\\`

Any link null/undefined → whole expression \\\`undefined\\\`. No crash.

Works with:
\\\`\\\`\\\`ts
user?.address        // property
users?.[0]           // index
user?.greet?.()      // method call
\\\`\\\`\\\`

Null-safe chaining without nested conditionals.

**Nullish coalescing (??):**

Fallback only for null/undefined:
\\\`\\\`\\\`ts
const value: number | null | undefined = 0;

value || 10;   // 10  ← wrong! 0 is valid
value ?? 10;   // 0   ← correct
\\\`\\\`\\\`

\\\`||\\\` triggers on falsy: \\\`0, '', false, null, undefined, NaN\\\`.
\\\`??\\\` triggers only on \\\`null, undefined\\\`.

Use \\\`??\\\` when 0, '', false are valid values:

\\\`\\\`\\\`ts
const page = req.query.page ?? 1;        // page 0 shouldn't fall back to 1 if 0 valid
const enabled = settings.enabled ?? true; // false valid
const name = user.name ?? 'Anonymous';   // empty string invalid → '' triggers ?? no, only null/undefined
\\\`\\\`\\\`

Wait — empty string:
\\\`\\\`\\\`ts
const name: string = '';
name ?? 'default';  // '' (not default, because '' is not null/undefined)
name || 'default';  // 'default' (empty string is falsy)
\\\`\\\`\\\`

Depends on whether empty string should trigger fallback.

**Combining ?. and ??:**

\\\`\\\`\\\`ts
const city = user?.address?.city ?? 'Unknown';
const retries = config?.retries ?? 3;
\\\`\\\`\\\`

Very common pattern.

**Non-null assertion (!) — compile-time only:**

\\\`\\\`\\\`ts
function findUser(id: string): User | undefined { ... }

const user = findUser('u1');
user.name;  // ✗ Error: user may be undefined
user!.name;  // ok at compile time — but may crash at runtime!
\\\`\\\`\\\`

\\\`!\\\` says "trust me." No runtime check. If \\\`user\\\` actually undefined → crash.

**When \\\`!\\\` is tolerable:**

1. **DOM query where you control markup:**
\\\`\\\`\\\`ts
const root = document.getElementById('root')!;  // you know root exists
\\\`\\\`\\\`
Still: prefer narrowing (\\\`if (!root) throw\\\`) for safety.

2. **After explicit check (narrower prefers):**
\\\`\\\`\\\`ts
if (user === undefined) throw new Error('user required');
// After this, TS should narrow; !. rarely needed
\\\`\\\`\\\`

3. **Test code:**
Quick-and-dirty mocking.

**When \\\`!\\\` is bad:**

\\\`\\\`\\\`ts
const data = JSON.parse(input)!;  // ✗ no validation, likely crashes
const result = response.data!.items!.map(...);  // ✗ hiding real null
\\\`\\\`\\\`

Fix: validate/narrow properly, use Result type, or Zod.

**Patterns:**

**1. Config defaults:**
\\\`\\\`\\\`ts
interface Config {
  port?: number;
  host?: string;
  retries?: number;
}

const config: Config = loadConfig();

const resolved = {
  port: config.port ?? 3000,
  host: config.host ?? 'localhost',
  retries: config.retries ?? 3,
};
\\\`\\\`\\\`

**2. Chained optional access:**
\\\`\\\`\\\`ts
interface Response {
  data?: {
    user?: {
      profile?: { avatarUrl?: string };
    };
  };
}

const avatarUrl = response.data?.user?.profile?.avatarUrl ?? '/default.png';
\\\`\\\`\\\`

**3. Function call on possible undefined:**
\\\`\\\`\\\`ts
onClickHandler?.(event);  // call if exists, else undefined
\\\`\\\`\\\`

**4. Array index:**
\\\`\\\`\\\`ts
const first = items[0];  // without strict, type: T (may crash)
// With noUncheckedIndexedAccess: items[0] is T | undefined
const first = items[0] ?? defaultItem;
\\\`\\\`\\\`

**5. Short-circuit assignment:**
\\\`\\\`\\\`ts
// ES2021: logical assignment operators
value ??= defaultValue;   // value = value ?? defaultValue
value ||= defaultValue;   // falsy check
value &&= newValue;       // only reassign if truthy
\\\`\\\`\\\`

**Common mistakes:**

**1. || instead of ?? with valid zero:**
\\\`\\\`\\\`ts
const quantity = input || 1;  // Bug: quantity 0 becomes 1
const quantity = input ?? 1;  // 0 stays 0
\\\`\\\`\\\`

**2. Non-null assert chaining:**
\\\`\\\`\\\`ts
response!.data!.items!.forEach(...);  // ✗ multiple ! — hiding real problems
\\\`\\\`\\\`
Fix: validate structure once at boundary.

**3. ?? inside condition with || semantics intended:**
\\\`\\\`\\\`ts
if (user.name ?? user.email) { ... }  // works but confusing
if (user.name || user.email) { ... }  // more conventional
\\\`\\\`\\\`

**4. Mixing ?? and || without parens:**
\\\`\\\`\\\`ts
const x = a ?? b || c;  // ✗ Syntax error — require parens
const x = (a ?? b) || c;  // ok
const x = a ?? (b || c);  // ok
\\\`\\\`\\\`

TS enforces grouping between \\\`??\\\` and \\\`||\\\`/\\\`&&\\\`.

**Alternative — type narrowing:**

\\\`\\\`\\\`ts
function processUser(user?: User) {
  if (!user) return;  // narrow
  // Here user is User (not undefined)
  console.log(user.name);
}
\\\`\\\`\\\`

Early return ≥ ?. chains for readability sometimes.

**Interview answer:**
"Optional chaining \\\`?.\\\` safe access — any link null/undefined to whole expression undefined, no crash (\\\`user?.address?.city\\\`). Works on properties, arrays (\\\`arr?.[0]\\\`), method calls (\\\`fn?.()\\\`). Nullish coalescing \\\`??\\\` fallback only for null/undefined — critical difference from \\\`||\\\` which triggers on all falsy (0, '', false). Use \\\`??\\\` when 0/''/false are valid values (\\\`count ?? 10\\\` keeps 0, \\\`count || 10\\\` returns 10 for 0 — bug). Common combined: \\\`user?.address?.city ?? 'Unknown'\\\`. Non-null assertion \\\`!\\\` compile-time only, no runtime check — risky. Tolerable: DOM getElementById where markup guaranteed, after explicit check narrower preferred, test mocks. Bad: JSON.parse(x)!, response!.data!.items! chaining (hiding real nulls). Prefer narrowing (early return) over \\\`!\\\`. ES2021 logical assignment \\\`??=\\\`, \\\`||=\\\`, \\\`&&=\\\`. Mixing \\\`??\\\` + \\\`||\\\` needs parens — TS enforces. Early return + narrowing often cleaner than long ?. chains."`,
    example: `// Real-world patterns

interface UserProfile {
  id: string;
  name?: string;
  email?: string;
  settings?: {
    theme?: 'light' | 'dark';
    notifications?: {
      email?: boolean;
      sms?: boolean;
    };
  };
  avatar?: { url?: string; alt?: string };
}

function renderUser(user: UserProfile) {
  // Chained optional access with fallback
  const displayName = user.name ?? user.email ?? 'Anonymous';
  const theme = user.settings?.theme ?? 'light';
  const emailNotif = user.settings?.notifications?.email ?? true;
  const avatarUrl = user.avatar?.url ?? '/default-avatar.png';

  return { displayName, theme, emailNotif, avatarUrl };
}

// Config defaults
interface AppConfig {
  port?: number;
  dbUrl?: string;
  cache?: { ttl?: number; maxSize?: number };
}

function resolveConfig(raw: AppConfig = {}) {
  return {
    port: raw.port ?? 3000,
    dbUrl: raw.dbUrl ?? 'postgres://localhost/app',
    cache: {
      ttl: raw.cache?.ttl ?? 3600,
      maxSize: raw.cache?.maxSize ?? 1000,
    },
  };
}

// WRONG — || with valid 0
function badSetRetries(input: number | undefined) {
  const retries = input || 3;  // Bug: input=0 → retries=3 (should stay 0)
  return retries;
}

// RIGHT — ?? preserves 0
function goodSetRetries(input: number | undefined) {
  const retries = input ?? 3;  // 0 stays 0
  return retries;
}

// Non-null assertion — tolerable DOM pattern (safer version uses narrowing)
function initApp() {
  // Risky — crashes if #root missing
  // const root = document.getElementById('root')!;

  // Better — narrow
  const root = document.getElementById('root');
  if (!root) throw new Error('#root not found');
  // Here root: HTMLElement (narrowed from HTMLElement | null)
  ReactDOM.createRoot(root).render(<App />);
}

// Optional method call
function emit(handler?: (data: any) => void, data: any) {
  handler?.(data);  // if handler, call it; else undefined
}

// Logical assignment
const cache: Record<string, unknown> = {};
function memoize(key: string, compute: () => unknown) {
  cache[key] ??= compute();  // only compute if cache[key] is null/undefined
  return cache[key];
}`,
  },
  {
    question: "Type assertion (`as`) pitfalls, JSON.parse safety, schema validation",
    difficulty: 'Medium',
    answer: `\`value as Type\` tells TS to treat a value as a different type without runtime check — it's a **trust-me** operator. Misuse: asserting JSON.parse output as a specific type without validation hides real-world shape mismatches that crash later. Rule of thumb: only use \`as\` when you truly know more than TS (e.g., after custom narrowing, or converting between known-compatible types). Safe pattern for untrusted data: parse to \`unknown\`, validate at the boundary with a **schema library** (Zod, Valibot, io-ts) that returns the proper type after confirming shape. Zod example: \`UserSchema.parse(data)\` throws on mismatch; \`safeParse\` returns a Result. For API responses, types alone aren't enough — add runtime validation at trust boundaries.`,
    hinglish: `\\\`as\\\` TypeScript ka escape hatch — safety bypass. Overuse se bugs runtime pe aate hain.

**What \\\`as\\\` actually does:**

\\\`\\\`\\\`ts
const x = 'hello' as number;  // ✗ Error — unrelated types

const x = 'hello' as unknown as number;  // ✓ compiles (double cast bypass)
x.toFixed();  // crashes at runtime — 'hello' doesn't have toFixed
\\\`\\\`\\\`

\\\`as\\\` compile-time only. No runtime check.

**Common misuse — JSON.parse:**

\\\`\\\`\\\`ts
interface User { id: string; name: string; age: number; }

const data = JSON.parse(apiResponse) as User;
// TS thinks data is User.
// But what if API returned { id: 123, naaame: "typo" }?
data.name.toUpperCase();  // ✗ runtime crash
\\\`\\\`\\\`

Dangerous. \\\`as\\\` LIES to TS.

**Safer: unknown + validation:**

\\\`\\\`\\\`ts
function isUser(x: unknown): x is User {
  return (
    typeof x === 'object' &&
    x !== null &&
    typeof (x as any).id === 'string' &&
    typeof (x as any).name === 'string' &&
    typeof (x as any).age === 'number'
  );
}

const data: unknown = JSON.parse(apiResponse);
if (!isUser(data)) throw new Error('invalid user shape');
data.name.toUpperCase();  // ok — data narrowed to User
\\\`\\\`\\\`

Manual validators work but verbose.

**Schema validation libraries — Zod:**

\\\`\\\`\\\`ts
import { z } from 'zod';

const UserSchema = z.object({
  id: z.string(),
  name: z.string().min(1).max(100),
  age: z.number().int().positive(),
  email: z.string().email(),
  role: z.enum(['admin', 'user', 'guest']),
  createdAt: z.string().datetime(),
});

type User = z.infer<typeof UserSchema>;  // auto-derived TS type

// Parse — throws on invalid
try {
  const user = UserSchema.parse(JSON.parse(apiResponse));
  // user: User (fully validated)
} catch (e) {
  console.error('validation failed', e);
}

// SafeParse — Result-style
const result = UserSchema.safeParse(JSON.parse(apiResponse));
if (result.success) {
  console.log(result.data);  // User
} else {
  console.log(result.error.issues);  // detailed errors
}
\\\`\\\`\\\`

Zod validates shape + types + business rules in one pass. Type auto-derived — no duplication.

**Alternatives:**

- **Valibot**: smaller, modular.
- **io-ts**: fp-ts ecosystem.
- **Yup**: form-focused.
- **Joi**: Node.js tradition.
- **Ajv**: JSON Schema standard.

Zod most popular in TS ecosystem.

**When \\\`as\\\` is legit:**

**1. Narrowing TS can't see:**
\\\`\\\`\\\`ts
const el = document.querySelector('.user-card');
// el: Element | null — but we know it's HTMLDivElement
if (el) {
  const div = el as HTMLDivElement;
  div.offsetHeight;  // accessing div-specific property
}
\\\`\\\`\\\`

Or better: narrow via \\\`instanceof HTMLDivElement\\\`.

**2. Converting between compatible types:**
\\\`\\\`\\\`ts
const config = (loadConfig() ?? {}) as AppConfig;  // we know shape
\\\`\\\`\\\`

**3. "as const" — different purpose:**
\\\`\\\`\\\`ts
const colors = ['red', 'green', 'blue'] as const;
// Not a type assertion — tells TS to narrow to literals
\\\`\\\`\\\`

**4. Branded types:**
\\\`\\\`\\\`ts
function userId(s: string): UserId {
  validate(s);
  return s as UserId;  // last-step branding
}
\\\`\\\`\\\`

Encapsulated inside safe constructor.

**Dangerous patterns to avoid:**

**1. as any to shut up TS:**
\\\`\\\`\\\`ts
(obj as any).mysteryMethod();  // ✗ no safety
\\\`\\\`\\\`

Instead: find real type, add missing declaration, or use unknown + narrowing.

**2. Double cast as unknown as T:**
\\\`\\\`\\\`ts
const x = someValue as unknown as TargetType;  // ✗ bypassing TS
\\\`\\\`\\\`

Red flag. Means types incompatible.

**3. Casting arrays:**
\\\`\\\`\\\`ts
const strings: string[] = numbers as string[];  // ✗ nothing converts them
\\\`\\\`\\\`

Use \\\`.map(String)\\\` instead.

**4. Mock returns in tests:**
\\\`\\\`\\\`ts
mockApi.getUser.mockResolvedValue({ name: 'R' } as User);
// ✗ real User has more fields
\\\`\\\`\\\`

Pass complete mock or use \\\`Partial<User>\\\` + factory.

**Boundary validation strategy:**

**Where to validate:**
1. API responses (fetch, axios).
2. File reads (JSON, YAML config).
3. localStorage / sessionStorage reads.
4. URL params / query strings.
5. Form inputs.
6. Message queue payloads.

Validate once at entry, types trusted inside.

**Example — full flow:**

\\\`\\\`\\\`ts
// Define schema once
const ApiUserSchema = z.object({
  id: z.string().uuid(),
  email: z.string().email(),
  name: z.string().min(1),
  joinedAt: z.string().datetime().transform(s => new Date(s)),
});

type ApiUser = z.infer<typeof ApiUserSchema>;

async function fetchUser(id: string): Promise<ApiUser> {
  const res = await fetch(\\\`/api/users/\\\${id}\\\`);
  if (!res.ok) throw new Error('fetch failed');
  const raw = await res.json();  // any
  return ApiUserSchema.parse(raw);  // validated + typed
}

// Downstream uses trusted type:
function greetUser(user: ApiUser) {
  console.log(\\\`Hi \\\${user.name}, joined \\\${user.joinedAt.toDateString()}\\\`);
}
\\\`\\\`\\\`

**Schema-first design:**

Define schemas → derive types → API contracts, form validation, response parsing, feature flag configs all share schemas.

**tRPC** / GraphQL end-to-end type safety eliminate manual validation for internal APIs.

**Interview answer:**
"\\\`as\\\` compile-time assertion — no runtime check, trust-me operator. Common misuse: JSON.parse(x) as User → API shape mismatch runtime crash, data.name.toUpperCase() throws if missing. Safe: parse to unknown + validate at boundary. Schema libraries: Zod most popular — define schema once, auto-derive type via \\\`z.infer\\\`, \\\`parse\\\` throws on invalid, \\\`safeParse\\\` returns Result. Alternatives: Valibot (lighter), io-ts (fp-ts), Ajv (JSON Schema standard). When \\\`as\\\` legit: narrowing TS can't infer (querySelector return type), inside branded-type constructors (after validation), \\\`as const\\\` (different purpose — literal narrowing). Avoid: \\\`as any\\\` to suppress errors, double-cast \\\`as unknown as T\\\` (red flag), array type cast without conversion. Boundary validation strategy: API responses, file reads, localStorage, URL params, form inputs, queue payloads — validate once at entry, trusted inside. tRPC/GraphQL eliminate manual validation for internal APIs end-to-end type safety."`,
    example: `// Zod example — schema-first type safety
import { z } from 'zod';

// Define schema
const OrderSchema = z.object({
  id: z.string().uuid(),
  customerId: z.string(),
  items: z.array(z.object({
    productId: z.string(),
    qty: z.number().int().positive(),
    priceCents: z.number().int().nonnegative(),
  })).min(1, 'at least one item'),
  total: z.number().int().nonnegative(),
  status: z.enum(['draft', 'submitted', 'paid', 'shipped', 'cancelled']),
  createdAt: z.string().datetime().transform(s => new Date(s)),
  shippingAddress: z.object({
    line1: z.string().min(1),
    city: z.string().min(1),
    pincode: z.string().regex(/^\\d{6}$/),
  }).optional(),
});

type Order = z.infer<typeof OrderSchema>;

// Boundary — API fetch
async function fetchOrder(id: string): Promise<Order> {
  const res = await fetch(\`/api/orders/\${id}\`);
  if (!res.ok) throw new Error(\`HTTP \${res.status}\`);
  const raw: unknown = await res.json();
  return OrderSchema.parse(raw);  // throws if invalid
}

// Safer — Result-style
async function tryFetchOrder(id: string): Promise<
  | { ok: true; order: Order }
  | { ok: false; error: string }
> {
  try {
    const res = await fetch(\`/api/orders/\${id}\`);
    if (!res.ok) return { ok: false, error: \`HTTP \${res.status}\` };
    const raw = await res.json();
    const parsed = OrderSchema.safeParse(raw);
    if (!parsed.success) {
      return { ok: false, error: parsed.error.issues.map(i => i.path.join('.') + ': ' + i.message).join('; ') };
    }
    return { ok: true, order: parsed.data };
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : 'unknown' };
  }
}

// Form input validation
const SignupSchema = z.object({
  email: z.string().email('invalid email'),
  password: z.string().min(8, 'min 8 chars').regex(/[A-Z]/, 'needs uppercase'),
  age: z.number().int().min(18, 'must be 18+'),
});

function validateSignup(formData: FormData) {
  const data = {
    email: formData.get('email'),
    password: formData.get('password'),
    age: Number(formData.get('age')),
  };
  return SignupSchema.safeParse(data);
}

// localStorage
function loadPreferences(): UserPreferences {
  const raw = localStorage.getItem('prefs');
  if (!raw) return defaultPrefs;
  try {
    return UserPreferencesSchema.parse(JSON.parse(raw));
  } catch {
    localStorage.removeItem('prefs');  // corrupted
    return defaultPrefs;
  }
}`,
  },
  {
    question: "`as const` — literal narrowing, readonly tuples, typed config",
    difficulty: 'Medium',
    answer: `\`as const\` is a **const assertion** that narrows a value's inferred type as much as possible: literals stay literal (\`'GET'\` not widened to \`string\`), object properties become \`readonly\`, arrays become \`readonly\` tuples with literal elements. It's not a type assertion like \`as T\` — it's TS-specific syntax that affects inference. Classic uses: route/action tables, enum replacements, deriving union types from object values (\`type Role = typeof Roles[keyof typeof Roles]\`), immutable config, action types in Redux-style code. Pairs beautifully with \`satisfies\` for validated config. No runtime effect — compile-time only.`,
    hinglish: `\\\`as const\\\` const assertion — modern TS me frequently needed for type precision.

**Without \\\`as const\\\` — widening:**

\\\`\\\`\\\`ts
const config = {
  method: 'GET',
  cache: true,
  retries: 3,
};

// Inferred:
// { method: string; cache: boolean; retries: number }

config.method = 'POST';  // allowed — method is just string
\\\`\\\`\\\`

TS "widens" literal types to their general types.

**With \\\`as const\\\`:**

\\\`\\\`\\\`ts
const config = {
  method: 'GET',
  cache: true,
  retries: 3,
} as const;

// Inferred:
// { readonly method: 'GET'; readonly cache: true; readonly retries: 3 }

config.method = 'POST';  // ✗ Error — readonly
config.method;  // 'GET' literal
\\\`\\\`\\\`

Deep readonly + preserved literals.

**Array vs readonly tuple:**

\\\`\\\`\\\`ts
const sizes = ['small', 'medium', 'large'];
// Inferred: string[]

const sizes = ['small', 'medium', 'large'] as const;
// Inferred: readonly ['small', 'medium', 'large']
\\\`\\\`\\\`

Each element's literal preserved. Array treated as fixed tuple.

**Use case 1 — deriving union types:**

\\\`\\\`\\\`ts
const roles = ['admin', 'user', 'guest'] as const;
type Role = typeof roles[number];
// 'admin' | 'user' | 'guest'

function assignRole(role: Role) { ... }
assignRole('admin');    // ok
assignRole('manager');  // ✗ Error
\\\`\\\`\\\`

Single source of truth — array + type.

**Use case 2 — enum replacement:**

\\\`\\\`\\\`ts
// Instead of:
enum Status { PENDING = 'pending', COMPLETE = 'complete' }

// Modern approach:
const Status = {
  PENDING: 'pending',
  COMPLETE: 'complete',
  FAILED: 'failed',
} as const;

type StatusKey = keyof typeof Status;           // 'PENDING' | 'COMPLETE' | 'FAILED'
type StatusValue = (typeof Status)[StatusKey];  // 'pending' | 'complete' | 'failed'

function setStatus(s: StatusValue) { ... }
setStatus(Status.PENDING);  // ok
\\\`\\\`\\\`

Zero runtime overhead vs \\\`enum\\\` which generates helper code.

**Use case 3 — route table:**

\\\`\\\`\\\`ts
const routes = {
  home: '/',
  users: '/users',
  userDetail: '/users/:id',
  orders: '/orders',
} as const;

type RouteKey = keyof typeof routes;      // 'home' | 'users' | 'userDetail' | 'orders'
type RoutePath = typeof routes[RouteKey]; // '/' | '/users' | '/users/:id' | '/orders'

function navigate(key: RouteKey) {
  router.push(routes[key]);
}
\\\`\\\`\\\`

**Use case 4 — Redux-style action types:**

\\\`\\\`\\\`ts
const incrementAction = { type: 'counter/increment', payload: 1 } as const;
// Type: { readonly type: 'counter/increment'; readonly payload: 1 }

// Without as const, type: { type: string; payload: number }
// Reducer switch on action.type wouldn't narrow properly.
\\\`\\\`\\\`

**Use case 5 — immutable config:**

\\\`\\\`\\\`ts
const API_CONFIG = {
  baseUrl: 'https://api.example.com',
  timeout: 30000,
  retries: 3,
  endpoints: {
    users: '/users',
    orders: '/orders',
  },
} as const;

// Can't mutate anywhere:
API_CONFIG.timeout = 10000;             // ✗ Error
API_CONFIG.endpoints.users = '/new';    // ✗ Error (deep readonly)
\\\`\\\`\\\`

Safety for shared config.

**Use case 6 — discriminated union variants:**

\\\`\\\`\\\`ts
const loading = { status: 'loading' } as const;
const success = (data: User) => ({ status: 'success', data } as const);
const error = (msg: string) => ({ status: 'error', message: msg } as const);

type State =
  | typeof loading
  | ReturnType<typeof success>
  | ReturnType<typeof error>;

function render(state: State) {
  switch (state.status) {
    case 'loading': return 'Loading...';
    case 'success': return state.data.name;  // narrowed to success
    case 'error': return state.message;
  }
}
\\\`\\\`\\\`

**Combining with \\\`satisfies\\\`:**

\\\`\\\`\\\`ts
type Theme = { primary: string; secondary: string; };

const lightTheme = {
  primary: '#ffffff',
  secondary: '#000000',
} as const satisfies Theme;

lightTheme.primary;  // '#ffffff' literal, not string
// Shape validated against Theme
\\\`\\\`\\\`

**Partial usage — specific positions:**

\\\`\\\`\\\`ts
const action = {
  type: 'ADD_USER' as const,  // just this literal
  payload: someUser,           // let payload widen normally
};
// type: { type: 'ADD_USER'; payload: User }
\\\`\\\`\\\`

Narrow only what needs narrowing.

**Const assertion limits:**

**1. Not a runtime freeze:**
TS-only. For runtime immutability, use \\\`Object.freeze\\\` or \\\`const\\\` + good discipline.

\\\`\\\`\\\`ts
const config = { x: 1 } as const;
(config as any).x = 2;  // mutates at runtime — TS doesn't block casts
\\\`\\\`\\\`

**2. Can't use with regular variables:**
\\\`\\\`\\\`ts
let x = 'hello' as const;  // works but let kinda defeats purpose
\\\`\\\`\\\`

Use with \\\`const\\\` for consistency.

**3. Function return — not with regular as const:**
\\\`\\\`\\\`ts
function create() {
  return { x: 1, y: 2 };  // Return type widened
}

function create() {
  return { x: 1, y: 2 } as const;  // Return type narrow
}
\\\`\\\`\\\`

**4. Template literals too:**
\\\`\\\`\\\`ts
const greeting = \\\`hello \\\${name}\\\` as const;  // Error — variable makes it non-literal
const greeting = 'hello world' as const;    // 'hello world'
\\\`\\\`\\\`

**\\\`as const\\\` vs readonly modifier:**

\\\`\\\`\\\`ts
const a: readonly string[] = ['x'];  // readonly, but array of string
const b = ['x'] as const;             // readonly tuple ['x']
\\\`\\\`\\\`

\\\`as const\\\` more specific — preserves literals.

**Interview answer:**
"\\\`as const\\\` const assertion — value ko maximally narrow infer karta: literals stay literal (\\\`'GET'\\\` not widened to string), object properties readonly, arrays readonly tuples. Compile-time only, no runtime effect. Classic uses: deriving union types from array (\\\`type Role = typeof roles[number]\\\` gives 'admin'|'user'|'guest'), enum replacement without runtime overhead (\\\`const Status = { PENDING: 'pending' } as const; type StatusValue = typeof Status[keyof typeof Status]\\\`), route tables, immutable config (deep readonly), Redux action types for narrowing switches. \\\`as const satisfies T\\\` combined: readonly + literal + shape validated. Not a runtime freeze — TS only; cast as any still mutates. Different from \\\`readonly\\\` modifier — \\\`as const\\\` more specific preserves literals, readonly just prevents assignment but keeps widened types. Partial use \\\`type: 'X' as const\\\` narrows only that position."`,
    example: `// Classic patterns

// 1. Deriving unions from arrays
const HTTP_METHODS = ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'] as const;
type HttpMethod = typeof HTTP_METHODS[number];
// 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'

function request(url: string, method: HttpMethod) { /* ... */ }
request('/api', 'GET');     // ok
request('/api', 'TRACE');   // ✗ Error

// 2. Enum replacement
const UserRole = {
  ADMIN: 'admin',
  EDITOR: 'editor',
  VIEWER: 'viewer',
} as const;

type UserRoleKey = keyof typeof UserRole;       // 'ADMIN' | 'EDITOR' | 'VIEWER'
type UserRoleValue = typeof UserRole[UserRoleKey]; // 'admin' | 'editor' | 'viewer'

function hasPermission(role: UserRoleValue, action: string): boolean {
  if (role === UserRole.ADMIN) return true;
  // TS narrows: action === 'admin' here
  return false;
}

// 3. Immutable app config
const CONFIG = {
  api: {
    baseUrl: 'https://api.example.com',
    version: 'v2',
  },
  pagination: {
    pageSize: 25,
    maxPages: 100,
  },
  features: ['comments', 'reactions', 'bookmarks'],
} as const;

// All nested + arrays are readonly
// CONFIG.pagination.pageSize = 50;  // ✗ Error
// CONFIG.features.push('shares');    // ✗ Error

type FeatureFlag = typeof CONFIG.features[number];
// 'comments' | 'reactions' | 'bookmarks'

// 4. Discriminated union with as const
function fetchResult<T>(data: T | null, error: Error | null) {
  if (error) return { status: 'error', error: error.message } as const;
  if (data) return { status: 'success', data } as const;
  return { status: 'loading' } as const;
}

const r = fetchResult(user, null);
switch (r.status) {
  case 'success': console.log(r.data); break;   // r.data: User
  case 'error':   console.log(r.error); break;  // r.error: string
  case 'loading': console.log('waiting'); break;
}

// 5. as const + satisfies — best of both
type Routes = Record<string, { path: string; auth: boolean }>;

const routes = {
  home:    { path: '/',       auth: false },
  profile: { path: '/me',     auth: true },
  admin:   { path: '/admin',  auth: true },
} as const satisfies Routes;

routes.home.path;   // '/' literal preserved
routes.admin.auth;  // true literal
// Shape validated against Routes type

// 6. Typed state machine states
const states = {
  idle: { kind: 'idle' },
  loading: { kind: 'loading' },
  success: (data: unknown) => ({ kind: 'success', data } as const),
  error: (msg: string) => ({ kind: 'error', msg } as const),
} as const;`,
  },

  {
    question: "Function overloading vs generic/union signatures",
    difficulty: 'Medium',
    answer: `**Function overloading** declares multiple call signatures for one implementation so TS gives callers accurate return types based on which input shape they pass. Pattern: write overload signatures (no body), then one implementation signature with a union/any that handles all. Use when: (1) different input types produce **different** return types that can't be expressed with generics, (2) you want to prevent certain parameter combinations. Alternatives: **generics** (preserve input↔output relationship elegantly for parallel types), **union types** (same return regardless), **conditional types** (advanced — return depends on input type). Prefer generics/conditionals when they fit — overloading can be verbose and error-prone (overloads must match implementation).`,
    hinglish: `Function overloading classic TS feature — ek function multiple signatures de sakta hai.

**Basic overload syntax:**

\\\`\\\`\\\`ts
// Overload signatures (no body)
function format(value: string): string;
function format(value: number): string;
function format(value: Date): string;

// Implementation signature (with body) — union covers all
function format(value: string | number | Date): string {
  if (value instanceof Date) return value.toISOString();
  if (typeof value === 'number') return value.toFixed(2);
  return value.toUpperCase();
}

format('hello');       // string
format(42);            // string
format(new Date());    // string
format(true);          // ✗ Error — no matching overload
\\\`\\\`\\\`

Caller sees only overload signatures. Implementation must handle all.

**Classic example — different return types:**

\\\`\\\`\\\`ts
function parseInput(input: string): string;
function parseInput(input: number[]): number;
function parseInput(input: boolean): boolean;

function parseInput(input: string | number[] | boolean): string | number | boolean {
  if (typeof input === 'string') return input.trim();
  if (Array.isArray(input)) return input.reduce((a, b) => a + b, 0);
  return !input;
}

const s = parseInput('hi');      // s: string
const n = parseInput([1, 2, 3]); // n: number
const b = parseInput(true);      // b: boolean
\\\`\\\`\\\`

Caller gets specific return type per input.

**Why not just union return?**

\\\`\\\`\\\`ts
function parseInput(input: string | number[] | boolean): string | number | boolean {
  // ...
}

const result = parseInput('hi');
// result: string | number | boolean — caller must narrow every time
\\\`\\\`\\\`

Caller loses precision. Overloads give exact return.

**Overload gotcha — implementation signature not callable:**

\\\`\\\`\\\`ts
function format(value: string): string;
function format(value: number): string;
function format(value: string | number): string {  // impl not visible to caller
  // ...
}

format('x' as string | number);  // ✗ Error — no overload matches union
\\\`\\\`\\\`

Impl signature not an overload. Union input requires union overload.

Fix:
\\\`\\\`\\\`ts
function format(value: string): string;
function format(value: number): string;
function format(value: string | number): string;  // expose union explicitly
function format(value: string | number): string { /* ... */ }
\\\`\\\`\\\`

**Generics — often better:**

Same input/output type relationship:
\\\`\\\`\\\`ts
function identity<T>(x: T): T { return x; }

const s = identity('hello');  // s: string
const n = identity(42);       // n: number
\\\`\\\`\\\`

No overload needed. Generics preserve relationship.

**Union types — when return same:**

\\\`\\\`\\\`ts
function toString(value: string | number): string {
  return String(value);
}
\\\`\\\`\\\`

No overload needed.

**Conditional types — advanced alternative:**

\\\`\\\`\\\`ts
type ParseResult<T> =
  T extends string ? string :
  T extends number[] ? number :
  T extends boolean ? boolean :
  never;

function parseInput<T extends string | number[] | boolean>(input: T): ParseResult<T> {
  if (typeof input === 'string') return input.trim() as ParseResult<T>;
  if (Array.isArray(input)) return input.reduce((a, b) => a + b, 0) as ParseResult<T>;
  return !input as ParseResult<T>;
}

const s = parseInput('hi');       // s: string
const n = parseInput([1, 2, 3]);  // n: number
const b = parseInput(true);       // b: boolean
\\\`\\\`\\\`

More complex but single function, no overload duplication.

**Common overload uses:**

**1. DOM API-like (different element types):**
\\\`\\\`\\\`ts
function createElement(tag: 'div'): HTMLDivElement;
function createElement(tag: 'input'): HTMLInputElement;
function createElement(tag: 'img'): HTMLImageElement;
function createElement(tag: string): HTMLElement;

function createElement(tag: string): HTMLElement {
  return document.createElement(tag);
}

const div = createElement('div');     // div: HTMLDivElement
const input = createElement('input'); // input: HTMLInputElement
\\\`\\\`\\\`

TS lib does this for actual createElement.

**2. Builder methods:**
\\\`\\\`\\\`ts
class Query {
  where(condition: string): this;
  where(key: string, value: unknown): this;
  where(key: string, op: string, value: unknown): this;
  where(...args: unknown[]): this {
    // parse args, add condition
    return this;
  }
}

query.where('active = true');
query.where('age', 18);
query.where('age', '>', 18);
\\\`\\\`\\\`

**3. Event emitter:**
\\\`\\\`\\\`ts
interface Events {
  click: { x: number; y: number };
  focus: { target: string };
  keydown: { key: string };
}

class Emitter {
  on<K extends keyof Events>(event: K, handler: (data: Events[K]) => void): void {
    // ...
  }
}

emitter.on('click', (e) => console.log(e.x, e.y));  // e: { x, y }
emitter.on('focus', (e) => console.log(e.target));  // e: { target }
\\\`\\\`\\\`

Generic + mapped type — no overload needed.

**4. API with optional args:**
\\\`\\\`\\\`ts
function fetchUser(id: string): Promise<User>;
function fetchUser(id: string, options: FetchOptions): Promise<User>;
function fetchUser(id: string, options?: FetchOptions): Promise<User> {
  // ...
}
\\\`\\\`\\\`

Overload or optional param both work. Optional param simpler:
\\\`\\\`\\\`ts
function fetchUser(id: string, options?: FetchOptions): Promise<User> { ... }
\\\`\\\`\\\`

**Overload pitfalls:**

**1. Order matters:**
Specific first, general last:
\\\`\\\`\\\`ts
function fn(x: string): 'string';
function fn(x: number): 'number';
function fn(x: 'special'): 'special';  // ← never reached — string overload matches first
function fn(x: any): any { ... }
\\\`\\\`\\\`

TS picks first matching overload.

**2. Implementation must satisfy all:**
\\\`\\\`\\\`ts
function f(x: string): string;
function f(x: number): number;
function f(x: any): string | number {  // must accept all, return union
  if (typeof x === 'string') return x;
  return x;
}
\\\`\\\`\\\`

**3. Overload not bypassable:**
Once overloaded, impl signature inaccessible to callers.

**Modern alternative — use overloads sparingly:**

Most cases: generics, union, conditional types, or discriminated unions solve without overloads.

Overloads best for:
- Legacy JS APIs with wildly different signatures.
- Cases where all other approaches get awkward.

**Interview answer:**
"Function overloading me ek function multiple call signatures declare karta — callers ko specific return type per input shape milta. Pattern: overload signatures (no body) + ek implementation signature (body, union handle). Different input → different return when generics/conditionals fit nahi (format(string→string), format(number→number) distinct). Alternative: generics preserve input↔output relationship elegantly (identity<T>(x: T): T), union type when return same regardless, conditional types advanced (\\\`T extends string ? string : T extends number ? number : never\\\`). Overload gotchas: implementation signature not visible to callers (union input needs union overload declared), order matters (specific first, general last), impl must satisfy all. Common uses: DOM createElement (tag → specific element type), builder methods with varied args, event emitter (though mapped generic better). Modern preference: use overload sparingly — generics/conditional types/discriminated unions handle most cases cleaner. Overload best for legacy JS APIs with wildly different signatures."`,
    example: `// Full overload patterns

// 1. Classic different-return overload
function toArray(value: string): string[];
function toArray(value: number): number[];
function toArray(value: boolean): boolean[];
function toArray(value: unknown): unknown[] {
  return [value];
}
const strs = toArray('x');    // string[]
const nums = toArray(1);      // number[]

// 2. DOM-style — specific tag → specific element
function makeEl(tag: 'div'): HTMLDivElement;
function makeEl(tag: 'input'): HTMLInputElement;
function makeEl(tag: 'img'): HTMLImageElement;
function makeEl(tag: 'canvas'): HTMLCanvasElement;
function makeEl(tag: string): HTMLElement;
function makeEl(tag: string): HTMLElement {
  return document.createElement(tag);
}

// 3. Overload for optional-arg ambiguity
function format(value: Date): string;
function format(value: Date, locale: string): string;
function format(value: Date, locale: string, options: Intl.DateTimeFormatOptions): string;
function format(
  value: Date,
  locale: string = 'en',
  options: Intl.DateTimeFormatOptions = {}
): string {
  return new Intl.DateTimeFormat(locale, options).format(value);
}

// 4. Builder with chaining overloads
class QueryBuilder {
  where(sql: string): this;
  where(key: string, value: unknown): this;
  where(key: string, op: '=' | '!=' | '>' | '<', value: unknown): this;
  where(...args: unknown[]): this {
    if (args.length === 1) {
      // raw SQL string
    } else if (args.length === 2) {
      // key = value
    } else {
      // key op value
    }
    return this;
  }
}

const q = new QueryBuilder()
  .where('active = true')
  .where('role', 'admin')
  .where('age', '>', 18);

// 5. Generic alternative — often cleaner than overload
interface Events {
  'user:login': { userId: string; at: Date };
  'user:logout': { userId: string };
  'order:placed': { orderId: string; total: number };
}

class TypedEmitter {
  on<K extends keyof Events>(event: K, handler: (data: Events[K]) => void): void {
    // ...
  }
  emit<K extends keyof Events>(event: K, data: Events[K]): void {
    // ...
  }
}

const e = new TypedEmitter();
e.on('user:login', (data) => data.userId);  // data: { userId, at }
e.emit('order:placed', { orderId: 'O1', total: 500 });

// 6. Conditional type alternative — one function, precise return
type Parsed<T> =
  T extends string ? string :
  T extends number ? number :
  T extends boolean ? boolean :
  never;

function parse<T extends string | number | boolean>(input: T): Parsed<T> {
  return input as Parsed<T>;  // actual logic would convert
}

const p1 = parse('hello');  // string
const p2 = parse(42);       // number
const p3 = parse(true);     // boolean`,
  },
  {
    question: "Class access modifiers (public/private/protected), parameter properties, #private",
    difficulty: 'Easy',
    answer: `TS access modifiers are **compile-time** restrictions on class members: **public** (default, accessible anywhere), **private** (only inside the class), **protected** (class + subclasses). They don't exist at runtime — a cast to \`any\` bypasses them. **Parameter properties** let you declare + assign class fields in the constructor signature (\`constructor(public id: string)\`) — eliminating boilerplate. **ECMAScript \`#private\` fields** (true JS feature) enforce privacy at **runtime** — unmatchable from outside, even via reflection. Prefer \`#\` fields in new code for real encapsulation; use TS modifiers when working with existing codebases or JavaScript interop is a concern. \`readonly\` makes properties immutable after construction.`,
    hinglish: `TS class modifiers aur modern JS private fields me difference + practical patterns.

**TS modifiers — compile-time only:**

\\\`\\\`\\\`ts
class Account {
  public id: string;          // accessible anywhere (default)
  private balance: number;     // only inside class
  protected owner: string;     // class + subclasses

  constructor(id: string, balance: number, owner: string) {
    this.id = id;
    this.balance = balance;
    this.owner = owner;
  }
}

const acc = new Account('A1', 1000, 'Rahul');
acc.id;       // ok
acc.balance;  // ✗ Error — private
acc.owner;    // ✗ Error — protected
\\\`\\\`\\\`

**Important: compile-time only.** Runtime JS has no concept:
\\\`\\\`\\\`ts
(acc as any).balance;  // 1000 — accessible!
\\\`\\\`\\\`

Cast to \\\`any\\\` bypasses. Not true encapsulation.

**Parameter properties — shorthand:**

Instead of:
\\\`\\\`\\\`ts
class Account {
  public id: string;
  private balance: number;
  protected owner: string;

  constructor(id: string, balance: number, owner: string) {
    this.id = id;
    this.balance = balance;
    this.owner = owner;
  }
}
\\\`\\\`\\\`

Shorthand:
\\\`\\\`\\\`ts
class Account {
  constructor(
    public id: string,
    private balance: number,
    protected owner: string,
  ) {}
}
\\\`\\\`\\\`

Modifier prefix on constructor param → declare field + assign in one step. Common in Angular / DI-heavy code.

**ECMAScript #private fields — runtime enforced:**

Native JS feature, not TS-specific:
\\\`\\\`\\\`ts
class Account {
  id: string;
  #balance: number;  // true private
  #owner: string;

  constructor(id: string, balance: number, owner: string) {
    this.id = id;
    this.#balance = balance;
    this.#owner = owner;
  }

  getBalance() { return this.#balance; }
}

const acc = new Account('A1', 1000, 'Rahul');
acc.id;         // ok
acc.#balance;   // ✗ SyntaxError at compile time
(acc as any)['#balance'];  // undefined — cannot access
\\\`\\\`\\\`

\\\`#\\\` fields truly inaccessible from outside — syntax-level + runtime enforcement.

**\\\`#\\\` vs private — differences:**

| | TS \\\`private\\\` | JS \\\`#\\\` |
|-|---------------|----------|
| Enforcement | Compile-time | Runtime |
| Castable bypass | Yes (as any) | No |
| Subclass accessible | No | No |
| Reflection (JSON.stringify) | Serialized (yes) | Not serialized |
| In existing object.hasOwnProperty | Yes | No (special handling) |
| Older runtime target | Works | Need ES2022 target |
| Access pattern | this.field | this.#field |

**Mixing TS + # (common):**

\\\`\\\`\\\`ts
class User {
  readonly id: string;
  #passwordHash: string;
  private secretKey: string;
  public email: string;

  constructor(id: string, email: string, passwordHash: string, secretKey: string) {
    this.id = id;
    this.email = email;
    this.#passwordHash = passwordHash;
    this.secretKey = secretKey;
  }
}
\\\`\\\`\\\`

Mix strategically:
- \\\`#\\\` for sensitive values (passwords, keys).
- TS private for internal implementation details.
- Public for API.
- readonly for construction-time-set.

**readonly — immutable after init:**

\\\`\\\`\\\`ts
class Order {
  constructor(
    public readonly id: string,
    public readonly items: readonly OrderItem[],
  ) {}
}

const o = new Order('O1', [...]);
o.id = 'O2';     // ✗ Error — readonly
o.items.push(x); // ✗ Error — readonly array
\\\`\\\`\\\`

**Shallow readonly — gotcha:**

\\\`\\\`\\\`ts
class Config {
  readonly settings: { timeout: number };
}

const c = new Config();
c.settings = {...};         // ✗ Error
c.settings.timeout = 100;   // ✓ allowed — only reference is readonly
\\\`\\\`\\\`

Deep immutability needs \\\`Readonly<T>\\\` or recursive types or Object.freeze.

**Protected access — subclass inheritance:**

\\\`\\\`\\\`ts
class Vehicle {
  protected speed: number = 0;

  protected accelerate(delta: number) {
    this.speed += delta;
  }
}

class Car extends Vehicle {
  drive() {
    this.accelerate(10);  // ok — protected accessible in subclass
    console.log(this.speed);
  }
}

class Owner {
  v = new Vehicle();
  check() {
    this.v.speed;  // ✗ Error — protected
  }
}
\\\`\\\`\\\`

Protected for implementation details subclasses need.

**Static members with access modifiers:**

\\\`\\\`\\\`ts
class Counter {
  private static count = 0;

  static increment() { Counter.count++; }
  static get value() { return Counter.count; }
}

Counter.increment();
Counter.value;  // 1
Counter.count;  // ✗ Error — private
\\\`\\\`\\\`

**Abstract classes + modifiers:**

\\\`\\\`\\\`ts
abstract class Animal {
  protected abstract sound(): string;  // must be implemented, protected scope

  describe() {
    return \\\`A \\\${this.constructor.name} says \\\${this.sound()}\\\`;
  }
}

class Dog extends Animal {
  protected sound() { return 'woof'; }
}

const d = new Dog();
d.describe();     // ok
d.sound();        // ✗ Error — protected
\\\`\\\`\\\`

**Getters/setters with modifiers:**

\\\`\\\`\\\`ts
class Temperature {
  #celsius: number;

  constructor(celsius: number) {
    this.#celsius = celsius;
  }

  get fahrenheit() { return (this.#celsius * 9) / 5 + 32; }
  set fahrenheit(f: number) { this.#celsius = ((f - 32) * 5) / 9; }

  get celsius() { return this.#celsius; }
  private set celsius(c: number) {
    if (c < -273.15) throw new Error('below absolute zero');
    this.#celsius = c;
  }
}
\\\`\\\`\\\`

**Choosing — guidelines:**

1. **New code:** use \\\`#\\\` for sensitive/private state.
2. **Legacy TS codebases:** \\\`private\\\` modifier remains fine if you've standardized.
3. **Interop with plain JS:** \\\`#\\\` can be surprising for JS consumers; document.
4. **DI (Angular, Nest):** parameter properties common — \\\`constructor(private svc: Service)\\\`.
5. **Readonly:** always for IDs, creation timestamps, immutable value objects.

**Interview answer:**
"TS access modifiers compile-time only: \\\`public\\\` (default), \\\`private\\\` (class-only), \\\`protected\\\` (class + subclass). No runtime enforcement — cast to \\\`any\\\` bypasses, serialization sees them. Parameter properties shorthand: \\\`constructor(public id: string, private secret: string)\\\` declare + assign in one step — Angular / DI codebases me common. ECMAScript \\\`#private\\\` fields (ES2022) true runtime enforcement — syntax-level + reflection safe (hasOwnProperty, JSON.stringify skip, (as any) bypass nahi). Prefer \\\`#\\\` for sensitive values (passwords, keys), TS \\\`private\\\` for internal implementation details. \\\`readonly\\\` immutable after construction (property reference, not deep). Protected for implementation details subclasses need. Static + modifiers work (private static count). Abstract classes with protected abstract methods. In new code: \\\`#\\\` fields for sensitive, TS modifiers for convention in team codebase. Legacy TS still fine with \\\`private\\\`."`,
    example: `// Real-world — User class with mix of modifiers
class User {
  // Public identity
  readonly id: string;
  public email: string;

  // Protected — subclasses access, not external
  protected lastLogin: Date | null = null;

  // Private via TS — convention only, bypassable
  private _loginCount: number = 0;

  // Truly private — runtime enforced
  #passwordHash: string;
  #sessionSecret: string;

  constructor(id: string, email: string, passwordHash: string) {
    this.id = id;
    this.email = email;
    this.#passwordHash = passwordHash;
    this.#sessionSecret = crypto.randomUUID();
  }

  verifyPassword(plain: string): boolean {
    return bcrypt.compareSync(plain, this.#passwordHash);
  }

  recordLogin() {
    this.lastLogin = new Date();
    this._loginCount++;
  }

  getStats() {
    return { loginCount: this._loginCount, lastLogin: this.lastLogin };
  }
}

class AdminUser extends User {
  #permissions: Set<string>;

  constructor(id: string, email: string, passwordHash: string, perms: string[]) {
    super(id, email, passwordHash);
    this.#permissions = new Set(perms);
  }

  checkPermission(perm: string) {
    return this.#permissions.has(perm);
  }

  // protected lastLogin accessible here
  lastSeenSummary() {
    return this.lastLogin ? \`Last seen \${this.lastLogin.toISOString()}\` : 'Never';
  }
}

// Parameter properties — DI style
class OrderService {
  constructor(
    private readonly userRepo: UserRepository,
    private readonly orderRepo: OrderRepository,
    private readonly logger: Logger,
  ) {}

  async placeOrder(userId: string, items: Item[]) {
    this.logger.info('placing order', { userId });
    const user = await this.userRepo.find(userId);
    // ...
  }
}

// Factory + parameter properties + readonly
class Money {
  constructor(
    public readonly amount: number,
    public readonly currency: 'USD' | 'INR' | 'EUR',
  ) {
    if (amount < 0) throw new Error('negative amount');
    Object.freeze(this);  // runtime immutability for value object
  }

  add(other: Money): Money {
    if (this.currency !== other.currency) throw new Error('currency mismatch');
    return new Money(this.amount + other.amount, this.currency);
  }
}

// Serialization note
const u = new User('u1', 'r@x.com', 'hash');
console.log(JSON.stringify(u));
// Shows public + protected (private TS) fields, but NOT # fields:
// {"id":"u1","email":"r@x.com","lastLogin":null,"_loginCount":0}`,
  },
  {
    question: "Declaration files (.d.ts), @types, module augmentation",
    difficulty: 'Medium',
    answer: `**.d.ts** files declare types without implementation — describing shape of JS code for TS to type-check against. Three main cases: (1) **@types/\* packages** on DefinitelyTyped (e.g., \`@types/node\`, \`@types/lodash\`) provide community types for untyped JS libraries. (2) Writing your own .d.ts for internal JS modules or globals. (3) **Module augmentation** — extending existing module types (e.g., adding \`user\` to \`Express.Request\`) via \`declare module 'express' { interface Request { user?: User } }\`. **Declaration merging** lets interfaces with the same name combine across files/libraries. Use ambient declarations (\`declare module 'foo';\`) for quick untyped imports. Libraries typically ship their own types (\`types\` field in package.json) — no @types needed.`,
    hinglish: `.d.ts files aur @types ecosystem TS ecosystem ka foundation. Advanced augmentation patterns bhi.

**.d.ts — declaration-only files:**

Describe types, no implementation:
\\\`\\\`\\\`ts
// math-utils.d.ts
export function add(a: number, b: number): number;
export function multiply(a: number, b: number): number;
export const PI: number;
\\\`\\\`\\\`

No function body — just type declarations. Paired with JS implementation:
\\\`\\\`\\\`js
// math-utils.js
export function add(a, b) { return a + b; }
export function multiply(a, b) { return a * b; }
export const PI = 3.14159;
\\\`\\\`\\\`

TS uses .d.ts for type checking; JS actually runs.

**@types packages — DefinitelyTyped:**

Community-maintained type packages:
\\\`\\\`\\\`bash
npm i -D @types/lodash @types/express @types/node
\\\`\\\`\\\`

Nothing to import — TS picks up automatically from \\\`node_modules/@types\\\`.

\\\`\\\`\\\`ts
import _ from 'lodash';
import express from 'express';
// All typed thanks to @types packages
\\\`\\\`\\\`

**Libraries ship own types:**

Modern packages include types:
\\\`\\\`\\\`json
// package.json
{
  "main": "./dist/index.js",
  "types": "./dist/index.d.ts",
  "exports": {
    ".": {
      "import": "./dist/index.esm.js",
      "require": "./dist/index.cjs.js",
      "types": "./dist/index.d.ts"
    }
  }
}
\\\`\\\`\\\`

No separate @types needed. React, Vue, Vite etc. ship their own.

**Writing your own .d.ts:**

**1. For an untyped library:**
\\\`\\\`\\\`ts
// types/my-lib.d.ts
declare module 'my-lib' {
  export function doThing(x: string): number;
  export const config: {
    host: string;
    port: number;
  };
}
\\\`\\\`\\\`

\\\`\\\`\\\`ts
// usage
import { doThing } from 'my-lib';  // now typed
\\\`\\\`\\\`

tsconfig.json needs to include the file:
\\\`\\\`\\\`json
{
  "include": ["src/**/*", "types/**/*.d.ts"]
}
\\\`\\\`\\\`

**2. Quick-and-dirty:**
\\\`\\\`\\\`ts
// types/shims.d.ts
declare module 'untyped-lib';  // treats everything as 'any'
\\\`\\\`\\\`

Fast unblock, less safety.

**3. Global types:**
\\\`\\\`\\\`ts
// globals.d.ts
declare global {
  interface Window {
    myLibrary: {
      version: string;
      init(): void;
    };
  }

  const __BUILD_DATE__: string;  // injected by bundler
}

export {};  // makes this a module
\\\`\\\`\\\`

\\\`\\\`\\\`ts
window.myLibrary.init();  // typed
console.log(__BUILD_DATE__);  // typed
\\\`\\\`\\\`

**4. Non-code imports (CSS modules, images):**
\\\`\\\`\\\`ts
// types/modules.d.ts
declare module '*.module.css' {
  const classes: Record<string, string>;
  export default classes;
}

declare module '*.svg' {
  const url: string;
  export default url;
}

declare module '*.png' { const url: string; export default url; }
\\\`\\\`\\\`

\\\`\\\`\\\`ts
import styles from './Button.module.css';  // styles: Record<string, string>
import logoUrl from './logo.svg';           // logoUrl: string
\\\`\\\`\\\`

**Module augmentation — extend existing types:**

Classic example — add \\\`user\\\` to Express Request:
\\\`\\\`\\\`ts
// types/express.d.ts
import { User } from '../models/user';

declare global {
  namespace Express {
    interface Request {
      user?: User;
    }
  }
}

export {};
\\\`\\\`\\\`

\\\`\\\`\\\`ts
app.use((req, res, next) => {
  req.user = { id: 'u1', name: 'R' };  // typed!
  next();
});

app.get('/me', (req, res) => {
  res.json(req.user);  // typed
});
\\\`\\\`\\\`

**Augmenting module declarations:**
\\\`\\\`\\\`ts
// types/augment.d.ts
declare module 'express-serve-static-core' {
  interface Request {
    requestId: string;
    rateLimit?: { remaining: number };
  }
}

export {};
\\\`\\\`\\\`

**Declaration merging:**

Multiple interfaces/classes with same name in same scope → merged.

\\\`\\\`\\\`ts
// file1.ts
interface User {
  id: string;
  name: string;
}

// file2.ts
interface User {
  email: string;
}

// Result: User = { id: string; name: string; email: string }
\\\`\\\`\\\`

Used by libraries (DOM lib, React) + augmentation patterns.

**Namespace merging:**
\\\`\\\`\\\`ts
namespace Animals {
  export class Dog {}
}

namespace Animals {
  export class Cat {}
}

// Animals has both Dog and Cat
\\\`\\\`\\\`

**Class + namespace merging:**
\\\`\\\`\\\`ts
class Album {}
namespace Album {
  export const BEST = 'OK Computer';
}

new Album();     // class
Album.BEST;      // namespace value
\\\`\\\`\\\`

**React component + static properties:**
\\\`\\\`\\\`tsx
interface ButtonProps { label: string; }
function Button(props: ButtonProps) { return <button>{props.label}</button>; }

namespace Button {
  export const Icon = () => <span>ICN</span>;
}

<Button label="Click" />
<Button.Icon />
\\\`\\\`\\\`

**Triple-slash directives (old):**

\\\`\\\`\\\`ts
/// <reference types="node" />
/// <reference path="./other.d.ts" />
\\\`\\\`\\\`

Legacy. Modern: use \\\`types\\\` in tsconfig or just imports.

**When to write .d.ts yourself:**

1. **Untyped npm package** — write minimal ambient declaration.
2. **Legacy JS code** in TS project — describe shape.
3. **Globals** — \\\`window.X\\\`, build-time constants.
4. **Asset imports** — CSS, images in build tooling.
5. **Augmenting libraries** — adding fields to Express.Request, extending global types.

**Common mistakes:**

**1. Not including .d.ts in tsconfig:**
Must be under \\\`include\\\` glob.

**2. Augmenting without \\\`export {}\\\`:**
Without export, file is script (not module); augmentation doesn't scope correctly.

**3. Over-ambient declarations:**
\\\`\\\`\\\`ts
declare module 'everything';  // loses all type safety
\\\`\\\`\\\`

**4. Mismatched types in augmentation:**
\\\`\\\`\\\`ts
// augmenting Express.Request with incompatible type → confusion later
\\\`\\\`\\\`

**Interview answer:**
"\\\`.d.ts\\\` files type declarations without implementation — TS uses for checking, JS runs. Three main uses: @types packages (DefinitelyTyped community types for untyped libraries like @types/node, @types/lodash — TS auto-discovers from node_modules/@types), self-shipped library types (modern packages include own .d.ts via package.json \\\`types\\\` field — React, Vue), custom declarations for own code. Writing own .d.ts: untyped library → \\\`declare module 'lib' { export function ... }\\\`, globals → \\\`declare global { interface Window { ... } }\\\`, non-code imports → \\\`declare module '*.module.css' { ... }\\\`. Module augmentation extends existing types without forking (classic: adding req.user to Express.Request — \\\`declare global { namespace Express { interface Request { user?: User } } }\\\`). Declaration merging — same-name interfaces/namespaces combine across files/libraries (foundation of DOM lib, used by augmentation). Common pitfalls: forgetting \\\`export {}\\\` in augmentation files, not including .d.ts in tsconfig include, over-ambient \\\`declare module 'everything'\\\` loses safety."`,
    example: `// Custom .d.ts files in a project

// types/global.d.ts — globals + build constants
declare global {
  interface Window {
    analytics: {
      track(event: string, data?: Record<string, unknown>): void;
      identify(userId: string): void;
    };
  }

  // Injected by bundler
  const __APP_VERSION__: string;
  const __BUILD_DATE__: string;

  // Node env
  namespace NodeJS {
    interface ProcessEnv {
      DATABASE_URL: string;
      JWT_SECRET: string;
      NODE_ENV: 'development' | 'production' | 'test';
    }
  }
}

export {};  // makes this a module

// types/css-modules.d.ts
declare module '*.module.css' {
  const classes: Record<string, string>;
  export default classes;
}
declare module '*.module.scss' {
  const classes: Record<string, string>;
  export default classes;
}

// types/images.d.ts
declare module '*.svg' { const url: string; export default url; }
declare module '*.png' { const url: string; export default url; }
declare module '*.jpg' { const url: string; export default url; }

// types/express.d.ts — augment Express.Request
import { User } from '../src/models/user';

declare global {
  namespace Express {
    interface Request {
      user?: User;
      requestId: string;
      startTime: number;
    }
  }
}

export {};

// types/untyped-lib.d.ts — quick ambient module
declare module 'cool-untyped-lib' {
  export interface Options {
    timeout?: number;
    retries?: number;
  }
  export function initialize(opts?: Options): Promise<void>;
  export const version: string;
}

// Usage
import { initialize } from 'cool-untyped-lib';  // typed
import styles from './Button.module.css';       // typed as Record<string, string>
import logoUrl from './logo.svg';                // typed as string

app.use((req, res, next) => {
  req.user = { id: 'u1', email: 'r@x.com' };  // typed thanks to augmentation
  req.requestId = crypto.randomUUID();
  next();
});

console.log(process.env.DATABASE_URL);  // typed as string
console.log(window.analytics);  // typed
console.log(__APP_VERSION__);  // typed as string

// tsconfig.json must include:
// "include": ["src/**/*", "types/**/*.d.ts"]`,
  },
  {
    question: "Strict mode options — strictNullChecks, noImplicitAny, noUncheckedIndexedAccess",
    difficulty: 'Medium',
    answer: `tsconfig.json's \`"strict": true\` enables a cluster of stricter checks: **noImplicitAny** (errors when TS would infer \`any\`), **strictNullChecks** (null/undefined not assignable to other types without explicit union), **strictFunctionTypes** (contravariant parameter checking), **strictPropertyInitialization** (class fields must be initialized), **strictBindCallApply**, **alwaysStrict** (emits \`"use strict"\`), **useUnknownInCatchVariables** (catch params as unknown). Additional non-strict but valuable: **noUncheckedIndexedAccess** (array/object index access includes undefined), **exactOptionalPropertyTypes** (distinguishes missing property vs undefined value), **noImplicitOverride** (must mark overriding methods). Turn on strict for new projects; migrate legacy incrementally by enabling one option at a time.`,
    hinglish: `TS strict mode = modern codebases ka baseline. Options samajhna + migration strategy.

**\\\`"strict": true\\\` ka bundle:**

\\\`\\\`\\\`json
{
  "compilerOptions": {
    "strict": true
    // Equivalent to turning on:
    // noImplicitAny: true
    // strictNullChecks: true
    // strictFunctionTypes: true
    // strictBindCallApply: true
    // strictPropertyInitialization: true
    // noImplicitThis: true
    // alwaysStrict: true
    // useUnknownInCatchVariables: true
  }
}
\\\`\\\`\\\`

Har option alag se bhi set kar sakte — \\\`strict\\\` shortcut.

**1. noImplicitAny:**

\\\`\\\`\\\`ts
// Without strict:
function greet(name) {  // name: any (implicit)
  return 'hi ' + name;
}

// With noImplicitAny:
function greet(name) {  // ✗ Error — implicit any
  return 'hi ' + name;
}

// Fix:
function greet(name: string) { return 'hi ' + name; }
\\\`\\\`\\\`

Forces explicit types at function boundaries. Catches most type-safety holes.

**2. strictNullChecks — most impactful:**

\\\`\\\`\\\`ts
// Without:
function getUser(id: string): User {
  const user = findById(id);  // may return undefined
  return user;  // ok to TS — null/undefined assignable to anything
}

getUser('x').name;  // may crash at runtime

// With strictNullChecks:
function getUser(id: string): User {
  const user = findById(id);  // User | undefined
  return user;  // ✗ Error
}

// Fix: narrow or return union
function getUser(id: string): User | undefined {
  return findById(id);
}

// Or narrow:
function getUserOrThrow(id: string): User {
  const user = findById(id);
  if (!user) throw new Error('not found');
  return user;
}
\\\`\\\`\\\`

Huge safety win. Prevents most "cannot read property X of undefined" runtime errors.

**3. strictFunctionTypes — contravariance:**

\\\`\\\`\\\`ts
type Handler<T> = (arg: T) => void;

let animalHandler: Handler<Animal>;
let dogHandler: Handler<Dog>;  // Dog extends Animal

// Without strictFunctionTypes:
animalHandler = dogHandler;  // ✓ ALLOWED but unsafe — animalHandler may be called with Cat

// With strictFunctionTypes:
animalHandler = dogHandler;  // ✗ Error — proper contravariance
\\\`\\\`\\\`

Catches rare but real bugs around callback assignment.

**4. strictPropertyInitialization:**

\\\`\\\`\\\`ts
class User {
  id: string;  // ✗ Error — not initialized
  name: string;  // ✗ Error
}

// Fixes:
class User {
  id: string = '';         // default value
  name!: string;           // definite assignment (!)  — use carefully
  // OR:
  constructor(public id: string, public name: string) {}  // parameter properties
}
\\\`\\\`\\\`

**5. useUnknownInCatchVariables (TS 4.4+):**

\\\`\\\`\\\`ts
try { ... } catch (e) {
  // Pre-4.4: e: any
  // Strict/4.4+: e: unknown
  e.message;  // ✗ Error — must narrow
}

// Fix:
try { ... } catch (e) {
  if (e instanceof Error) console.log(e.message);
}
\\\`\\\`\\\`

**Non-strict but valuable:**

**noUncheckedIndexedAccess:**

\\\`\\\`\\\`ts
const items: string[] = ['a', 'b'];
items[0];  // without: string; with: string | undefined
items[5];  // without: string (lies!); with: undefined
\\\`\\\`\\\`

\\\`\\\`\\\`ts
const map: Record<string, number> = {};
map['key'];  // without: number; with: number | undefined
\\\`\\\`\\\`

Catches many "undefined slipped through" bugs. Forces explicit handling.

Downside: lots of \\\`?.\\\` or non-null assertions.

**exactOptionalPropertyTypes:**

\\\`\\\`\\\`ts
interface User {
  name?: string;  // means: may be missing
}

// Without exactOptional:
const u: User = { name: undefined };  // ✓ allowed

// With exactOptional:
const u: User = { name: undefined };  // ✗ Error — name is optional (may be missing), not "may be undefined"
const u: User = {};                   // ✓ ok (missing)
const u: User = { name: 'R' };        // ✓ ok (present)
\\\`\\\`\\\`

Distinguishes "missing" from "explicitly undefined." Rare but matters for careful APIs.

**noImplicitOverride:**

\\\`\\\`\\\`ts
class Parent {
  greet() { return 'hi'; }
}

class Child extends Parent {
  greet() { return 'hey'; }  // overriding — but no indication
}

// With noImplicitOverride:
class Child extends Parent {
  override greet() { return 'hey'; }  // must mark
}

// Prevents accidental override when parent method renamed:
class Parent {
  greet() { return 'hi'; }  // renamed to say_hi later
}

class Child extends Parent {
  override greet() { return 'hey'; }  // ✗ Error — greet no longer in parent
}
\\\`\\\`\\\`

**Other strict-adjacent options:**

- **noFallthroughCasesInSwitch**: missing break warning.
- **noUnusedLocals / noUnusedParameters**: dead code.
- **noImplicitReturns**: all code paths must return.

**Migration strategy — legacy JS → strict TS:**

**Phase 1:**
\\\`\\\`\\\`json
{
  "allowJs": true,
  "strict": false,
  "noImplicitAny": false
}
\\\`\\\`\\\`
Compile everything, no strictness.

**Phase 2:**
Rename .js → .ts incrementally. Fix critical errors.

**Phase 3:**
Enable noImplicitAny. Fix new errors.

**Phase 4:**
Enable strictNullChecks (big project, big changes). Null/undefined handling everywhere.

**Phase 5:**
Enable remaining strict options.

**Phase 6:**
noUncheckedIndexedAccess (if team willing).

**Per-file opt-in:**

\\\`\\\`\\\`ts
// @ts-strict-ignore
// legacy file
\\\`\\\`\\\`

Or exclude in tsconfig per path.

**Recommended for new projects:**

\\\`\\\`\\\`json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "ESNext",
    "moduleResolution": "bundler",
    "strict": true,
    "noUncheckedIndexedAccess": true,
    "noImplicitOverride": true,
    "noFallthroughCasesInSwitch": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "exactOptionalPropertyTypes": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "resolveJsonModule": true
  }
}
\\\`\\\`\\\`

Modern baseline.

**Interview answer:**
"\\\`strict: true\\\` bundle enables: noImplicitAny (no implicit any inference — function params must be typed), strictNullChecks (null/undefined not assignable without explicit union — biggest safety win, prevents 'cannot read property X of undefined' bugs), strictFunctionTypes (proper contravariance callback assignment), strictPropertyInitialization (class fields must initialize or ! or constructor), useUnknownInCatchVariables (catch param unknown, narrow before use), alwaysStrict, noImplicitThis, strictBindCallApply. Non-strict but valuable: noUncheckedIndexedAccess (array/object index returns T | undefined — catches 'slipped through' bugs), exactOptionalPropertyTypes (distinguishes missing property vs explicit undefined), noImplicitOverride (\\\`override\\\` keyword required). Migration legacy JS→strict phased: allowJs + strict false → rename .ts incrementally → noImplicitAny → strictNullChecks (big migration) → remaining → noUncheckedIndexedAccess. Modern projects: strict + all non-strict safety options + bundler moduleResolution + skipLibCheck."`,
    example: `// tsconfig.json — modern strict baseline
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "ESNext",
    "moduleResolution": "bundler",
    "lib": ["ES2022", "DOM", "DOM.Iterable"],

    "strict": true,
    "noUncheckedIndexedAccess": true,
    "exactOptionalPropertyTypes": true,
    "noImplicitOverride": true,
    "noFallthroughCasesInSwitch": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,

    "esModuleInterop": true,
    "resolveJsonModule": true,
    "isolatedModules": true,
    "allowSyntheticDefaultImports": true,
    "forceConsistentCasingInFileNames": true,

    "skipLibCheck": true,
    "incremental": true,
    "sourceMap": true,
    "declaration": true,
    "declarationMap": true,

    "paths": {
      "@/*": ["./src/*"],
      "@utils/*": ["./src/utils/*"]
    },

    "outDir": "./dist",
    "rootDir": "./src"
  },
  "include": ["src/**/*", "types/**/*.d.ts"],
  "exclude": ["node_modules", "dist", "**/*.test.ts"]
}

// Code that strict mode catches:

// strictNullChecks catches:
function getFirst<T>(arr: T[]): T {
  return arr[0];  // ✗ with noUncheckedIndexedAccess: T | undefined
}

// Fix:
function getFirst<T>(arr: T[]): T | undefined { return arr[0]; }
function getFirstOrThrow<T>(arr: T[]): T {
  if (arr.length === 0) throw new Error('empty');
  return arr[0]!;  // safe here because of check above
}

// strictPropertyInitialization catches:
class ServiceBad {
  private db: Database;  // ✗ not initialized
}

class ServiceGood {
  private db: Database;
  constructor(db: Database) {
    this.db = db;
  }
}

// useUnknownInCatchVariables catches:
try { ... } catch (e) {
  console.log(e.message);  // ✗ e is unknown
}

// Fix:
try { ... } catch (e) {
  const msg = e instanceof Error ? e.message : String(e);
  console.log(msg);
}

// exactOptionalPropertyTypes catches:
interface Options { timeout?: number; }
const opts: Options = { timeout: undefined };  // ✗ with exactOptional

// Fix: omit property or use explicit union
interface Options { timeout?: number | undefined; }  // if you want to allow undefined`,
  },
  {
    question: "ReadonlyArray, Readonly<T>, deep vs shallow immutability",
    difficulty: 'Medium',
    answer: `**readonly** prevents reassignment of a property reference but doesn't make nested objects immutable — it's shallow. **ReadonlyArray<T>** (or \`readonly T[]\`) prevents mutation methods like push/pop/splice; also only shallow (array itself frozen, but element objects mutable). **Readonly<T>** utility type makes all properties of an object readonly. For deep immutability, use recursive \`DeepReadonly<T>\` types, or rely on \`Object.freeze\` + \`as const\` at runtime. In practice, shallow readonly often enough — combined with immutable-update patterns (spread for copies) — to prevent accidental mutation without complex type machinery. Libraries like Immer let you "mutate" a draft with the result being a new immutable object.`,
    hinglish: `TypeScript me immutability — readonly types ka layered approach.

**readonly keyword — shallow:**

\\\`\\\`\\\`ts
interface User {
  readonly id: string;
  name: string;
  readonly settings: { theme: string };
}

const u: User = { id: 'u1', name: 'R', settings: { theme: 'dark' } };

u.id = 'u2';              // ✗ Error — readonly
u.name = 'S';             // ✓ ok (not readonly)
u.settings = { theme: 'light' };  // ✗ Error (reference readonly)
u.settings.theme = 'light';        // ✓ ALLOWED (shallow — inner mutable!)
\\\`\\\`\\\`

\\\`readonly\\\` blocks assignment to the property; doesn't make nested objects immutable.

**ReadonlyArray / readonly T[]:**

\\\`\\\`\\\`ts
const nums: ReadonlyArray<number> = [1, 2, 3];
// Equivalent:
const nums: readonly number[] = [1, 2, 3];

nums.push(4);       // ✗ Error
nums[0] = 10;       // ✗ Error
nums.sort();        // ✗ Error (mutates)

// Allowed non-mutating:
const doubled = nums.map(n => n * 2);
const filtered = nums.filter(n => n > 1);
const length = nums.length;
\\\`\\\`\\\`

Mutating methods removed from type. Non-mutating still available.

**Still shallow:**
\\\`\\\`\\\`ts
const items: readonly { name: string }[] = [{ name: 'a' }];
items.push(...);      // ✗ Error
items[0].name = 'b';  // ✓ ALLOWED (inner object mutable)
\\\`\\\`\\\`

**Readonly<T> utility:**

\\\`\\\`\\\`ts
interface Point { x: number; y: number; }

type RP = Readonly<Point>;
// { readonly x: number; readonly y: number }

const p: RP = { x: 1, y: 2 };
p.x = 10;  // ✗ Error
\\\`\\\`\\\`

Applies \\\`readonly\\\` to all top-level props. Still shallow — nested objects not touched.

**DeepReadonly — custom:**

\\\`\\\`\\\`ts
type DeepReadonly<T> = {
  readonly [K in keyof T]: T[K] extends object
    ? DeepReadonly<T[K]>
    : T[K];
};

interface User {
  id: string;
  profile: {
    name: string;
    address: { city: string };
  };
  tags: string[];
}

type FrozenUser = DeepReadonly<User>;

const u: FrozenUser = {
  id: 'u1',
  profile: { name: 'R', address: { city: 'Delhi' } },
  tags: ['dev'],
};

u.id = 'u2';                        // ✗ Error
u.profile.name = 'S';               // ✗ Error (deep)
u.profile.address.city = 'Mumbai';  // ✗ Error (deep)
u.tags.push('senior');              // ✗ Error (deep)
\\\`\\\`\\\`

Recursive mapped type — all levels readonly.

**Note:** more complex type (handles functions, arrays, Maps, Sets, Dates). Robust versions in utility-types npm package.

**Runtime vs compile-time:**

TS \\\`readonly\\\` compile-time only:
\\\`\\\`\\\`ts
const u = { id: 'u1' } as Readonly<{ id: string }>;
(u as any).id = 'u2';  // mutates at runtime
\\\`\\\`\\\`

For runtime: \\\`Object.freeze\\\`:
\\\`\\\`\\\`ts
const config = Object.freeze({ port: 3000 });
config.port = 5000;  // silently fails (or throws in strict mode)
\\\`\\\`\\\`

Still shallow by default. Deep freeze:
\\\`\\\`\\\`ts
function deepFreeze<T>(obj: T): T {
  Object.getOwnPropertyNames(obj).forEach((prop) => {
    const value = (obj as any)[prop];
    if (value && typeof value === 'object' && !Object.isFrozen(value)) {
      deepFreeze(value);
    }
  });
  return Object.freeze(obj);
}
\\\`\\\`\\\`

**as const — deep readonly at compile-time:**

\\\`\\\`\\\`ts
const config = {
  port: 3000,
  endpoints: {
    users: '/users',
    orders: '/orders',
  },
  features: ['a', 'b', 'c'],
} as const;

// All deeply readonly at compile time
config.port = 5000;             // ✗ Error
config.endpoints.users = '/x';  // ✗ Error
config.features.push('d');      // ✗ Error
\\\`\\\`\\\`

Perfect for compile-time config.

**Immutable update patterns:**

Create new objects instead of mutating:
\\\`\\\`\\\`ts
// Mutation (bad for shared state)
state.user.name = 'New';

// Immutable update
const newState = {
  ...state,
  user: { ...state.user, name: 'New' },
};
\\\`\\\`\\\`

For arrays:
\\\`\\\`\\\`ts
// Mutation
arr.push(item);
arr.splice(2, 1);

// Immutable
const newArr = [...arr, item];
const removed = arr.filter((_, i) => i !== 2);
const updated = arr.map((x, i) => i === 2 ? { ...x, done: true } : x);
\\\`\\\`\\\`

**Immer — "mutate" draft, get immutable result:**

\\\`\\\`\\\`ts
import produce from 'immer';

const newState = produce(state, (draft) => {
  draft.user.name = 'New';       // mutation-like on draft
  draft.tags.push('new');
  draft.scores[0] += 1;
});
// newState is new immutable object; state unchanged
\\\`\\\`\\\`

Immer handles the deep copy for you. Great in Redux Toolkit, React state.

**When to use what:**

| Need | Tool |
|------|------|
| Prevent reassignment, shallow | \\\`readonly\\\` on field |
| Prevent array mutation, shallow | \\\`readonly T[]\\\` / \\\`ReadonlyArray<T>\\\` |
| Prevent all top-level props reassign | \\\`Readonly<T>\\\` |
| Deep compile-time immutability | \\\`DeepReadonly<T>\\\` or \\\`as const\\\` |
| Runtime shallow freeze | \\\`Object.freeze\\\` |
| Runtime deep freeze | custom \\\`deepFreeze\\\` |
| Immutable state updates | spread syntax or Immer |

**In function signatures:**

Readonly for inputs → signal no-mutation contract:
\\\`\\\`\\\`ts
function sum(nums: readonly number[]): number {
  return nums.reduce((a, b) => a + b, 0);
}

function sortNums(nums: number[]): number[] {
  return nums.sort();  // mutates!
}

function safeSort(nums: readonly number[]): number[] {
  return [...nums].sort();  // copy first
}
\\\`\\\`\\\`

Make it obvious whether function mutates.

**Interview answer:**
"\\\`readonly\\\` shallow — property reference can't reassign, but nested objects mutable. ReadonlyArray/readonly T[] removes push/pop/splice but inner objects still mutable. Readonly<T> utility applies readonly to top-level props only. For deep: custom DeepReadonly recursive mapped type (robust utility-types npm package), or \\\`as const\\\` for compile-time constants (deeply readonly). TS readonly compile-time only — cast as any bypasses at runtime. Runtime: Object.freeze (shallow) or deepFreeze helper. Immutable updates via spread syntax or Immer (mutate-like draft → new immutable). In function signatures: \\\`readonly T[]\\\` params signal no-mutation contract — \\\`sort()\\\` disallowed, forces \\\`[...nums].sort()\\\`. Decision: readonly for simple fields, as const for typed configs, Immer for complex nested state (Redux Toolkit default), deepFreeze for runtime safety."`,
    example: `// Immutability layers

// 1. Shallow readonly
interface ApiClient {
  readonly baseUrl: string;      // can't reassign
  readonly defaultHeaders: Record<string, string>;  // ref readonly, content not
  timeout: number;               // mutable
}

// 2. Readonly utility
type ReadOnlyUser = Readonly<{ id: string; name: string }>;
// { readonly id: string; readonly name: string }

// 3. DeepReadonly (recursive)
type DeepReadonly<T> = {
  readonly [K in keyof T]: T[K] extends (infer U)[] ? ReadonlyArray<DeepReadonly<U>>
    : T[K] extends object ? DeepReadonly<T[K]>
    : T[K];
};

interface AppState {
  user: { name: string; prefs: { theme: 'light' | 'dark' } };
  todos: { id: string; done: boolean }[];
}

type FrozenState = DeepReadonly<AppState>;

const state: FrozenState = {
  user: { name: 'R', prefs: { theme: 'dark' } },
  todos: [{ id: '1', done: false }],
};

// All deeply readonly:
// state.user.name = 'S';           // ✗
// state.user.prefs.theme = 'light';// ✗
// state.todos.push(...);           // ✗
// state.todos[0].done = true;      // ✗

// 4. as const — compile-time deep immutable
const APP_CONFIG = {
  api: { url: 'https://api.com', version: 'v1' },
  features: ['a', 'b', 'c'],
  limits: { maxRetries: 3, timeout: 30000 },
} as const;

// All nested + arrays readonly

// 5. Immutable update patterns
function updateUser(state: FrozenState, newName: string): FrozenState {
  return {
    ...state,
    user: { ...state.user, name: newName },
  };
}

function toggleTodo(state: FrozenState, todoId: string): FrozenState {
  return {
    ...state,
    todos: state.todos.map(t =>
      t.id === todoId ? { ...t, done: !t.done } : t
    ),
  };
}

// 6. Function signature — readonly input contract
function sumSafe(nums: readonly number[]): number {
  return nums.reduce((a, b) => a + b, 0);
  // Can't mutate; forces immutable usage
}

function sortedCopy<T>(arr: readonly T[], compareFn: (a: T, b: T) => number): T[] {
  return [...arr].sort(compareFn);  // copy, then sort
}

// 7. Immer for complex updates (library)
import produce from 'immer';

function addTodo(state: FrozenState, todo: { id: string; done: boolean }): FrozenState {
  return produce(state, (draft) => {
    draft.todos.push(todo);  // "mutate" the draft — produces new immutable
  });
}

// 8. Runtime deep freeze
function deepFreeze<T>(obj: T): T {
  if (obj && typeof obj === 'object' && !Object.isFrozen(obj)) {
    Object.getOwnPropertyNames(obj).forEach((key) => {
      deepFreeze((obj as any)[key]);
    });
    Object.freeze(obj);
  }
  return obj;
}

const immutableConfig = deepFreeze({ api: { url: 'x' }, features: ['a'] });`,
  },
  {
    question: "JS → TS migration strategy, Babel vs tsc, build tooling",
    difficulty: 'Hard',
    answer: `**Migration strategy** (incremental, not big-bang): (1) Configure \`allowJs: true\` + \`noEmit: true\` — TS checks JS without compiling. (2) Add \`// @ts-check\` to selected .js files + JSDoc types. (3) Rename .js→.ts gradually, fix new errors. (4) Start permissive (\`strict: false\`) → enable \`noImplicitAny\` → \`strictNullChecks\` (biggest jump) → remaining strict options. (5) Delete \`any\` as you go. **Babel vs tsc**: tsc both type-checks and transpiles; Babel only transpiles (strips types without checking). Modern setup often uses Babel/esbuild/SWC for fast transpilation + separate tsc run for type checking (two tools, two jobs). Vite/Next.js/Create React App use this split. Use tsc alone when you need declaration file (.d.ts) emission for a published library.`,
    hinglish: `TS adoption real-world me migration + tooling decisions se shuru hota hai.

**Migration strategy — incremental:**

**Phase 0 — Audit:**
- How many .js files?
- Any existing JSDoc types?
- Which dependencies lack types? (\\\`@types/...\\\` available?)
- CI constraints?

**Phase 1 — Setup without breaking:**

\\\`\\\`\\\`json
{
  "compilerOptions": {
    "allowJs": true,
    "checkJs": false,
    "noEmit": true,
    "strict": false,
    "target": "ES2020",
    "esModuleInterop": true,
    "moduleResolution": "node"
  },
  "include": ["src/**/*"]
}
\\\`\\\`\\\`

TS acknowledges JS, doesn't force checking. CI unchanged. Build still runs via existing tools.

**Phase 2 — Opt-in file checking:**

Add \\\`// @ts-check\\\` to high-value files:
\\\`\\\`\\\`js
// @ts-check

/**
 * @param {string} name
 * @param {number} age
 * @returns {string}
 */
function greet(name, age) {
  return \\\`Hi \\\${name}, age \\\${age}\\\`;
}
\\\`\\\`\\\`

JSDoc types + \\\`@ts-check\\\` = type checking in .js. No file rename needed.

**Phase 3 — Rename key files:**

Start with "leaf" files (few imports):
- \\\`utils.js\\\` → \\\`utils.ts\\\`
- \\\`types/common.js\\\` → \\\`types/common.ts\\\`

Avoid touching heavy-import files first — cascading errors.

**Phase 4 — Fix new errors:**

Common patterns:
\\\`\\\`\\\`ts
// Untyped library — quick shim
declare module 'untyped-lib';  // treats as any

// JSON import — enable:
// tsconfig: "resolveJsonModule": true
import config from './config.json';

// Default import issues (CommonJS compat):
// enable: "esModuleInterop": true, "allowSyntheticDefaultImports": true
\\\`\\\`\\\`

**Phase 5 — Gradual strict:**

\\\`\\\`\\\`json
{
  "noImplicitAny": true
}
\\\`\\\`\\\`

Fix new errors (typed function params).

\\\`\\\`\\\`json
{
  "strictNullChecks": true
}
\\\`\\\`\\\`

BIGGEST change. All code suddenly null-aware. Expect lots of errors. Fix critical paths.

Then enable remaining strict options one by one.

**Phase 6 — Remove any:**

\\\`\\\`\\\`bash
grep -r ": any" src/ | wc -l  # track progress
\\\`\\\`\\\`

Replace \\\`any\\\` with real types, \\\`unknown\\\`, or generics.

**Phase 7 — Enable \\\`strict: true\\\` + bonus options:**

\\\`\\\`\\\`json
{
  "strict": true,
  "noUncheckedIndexedAccess": true,
  "exactOptionalPropertyTypes": true
}
\\\`\\\`\\\`

**Per-file opt-out (temporary):**

\\\`\\\`\\\`ts
// @ts-nocheck
// ... rest of file not checked
\\\`\\\`\\\`

Or:
\\\`\\\`\\\`ts
// @ts-expect-error - fix this later
const x: number = 'string';
\\\`\\\`\\\`

Track with lint rule later.

**Babel vs tsc — the big question:**

**tsc (TypeScript Compiler):**
- Type checks + transpiles to JS.
- Can emit .d.ts files.
- Slower (does more work).
- Single tool.

**Babel:**
- Only transpiles — **does not type check**.
- Strips TS syntax.
- Fast.
- Rich plugin ecosystem (legacy decorators, JSX, polyfills).
- No .d.ts emission.

**Modern consensus — split roles:**

\\\`\\\`\\\`
Babel/esbuild/SWC:  Fast transpilation (build/dev server)
tsc --noEmit:        Type checking (CI, pre-commit)
\\\`\\\`\\\`

Example tooling:
- **Vite**: esbuild for transpile + separate \\\`vue-tsc\\\` / \\\`tsc\\\` run for checks.
- **Next.js**: SWC transpiler + optional TS checking.
- **Create React App**: Babel transpile + separate tsc.
- **Webpack**: Babel/ts-loader + ForkTsCheckerWebpackPlugin.

Why split?
- Transpile: fast (esbuild 10-100x faster than tsc).
- Type check: thorough (only tsc does real checking).
- Both run independently.

**tsc alone when:**
- Publishing library with .d.ts files.
- Want single tool (small projects).
- Custom plugin needs (less common).

**Monorepo considerations:**

**Project references:**
\\\`\\\`\\\`json
// root tsconfig.json
{
  "references": [
    { "path": "./packages/shared" },
    { "path": "./packages/web" },
    { "path": "./packages/api" }
  ]
}
\\\`\\\`\\\`

Incremental builds, package dependency tracking.

**Build tools comparison:**

| Tool | Transpile | Type check | Speed | d.ts |
|------|-----------|------------|-------|------|
| tsc | ✓ | ✓ | Slow | ✓ |
| Babel | ✓ | ✗ | Fast | ✗ |
| esbuild | ✓ | ✗ | Very fast | ✗ |
| SWC | ✓ | ✗ | Very fast | ✗ |
| Vite | esbuild + Rollup | via plugin | Fast | via plugin |

**Package.json scripts (typical):**

\\\`\\\`\\\`json
{
  "scripts": {
    "dev": "vite",
    "build": "tsc --noEmit && vite build",
    "typecheck": "tsc --noEmit",
    "test": "vitest"
  }
}
\\\`\\\`\\\`

Build order: typecheck first → bundle (fast).

**Emitting .d.ts for libraries:**

\\\`\\\`\\\`json
{
  "compilerOptions": {
    "declaration": true,
    "emitDeclarationOnly": true,  // tsc emits ONLY .d.ts, Vite does code
    "declarationDir": "./dist/types"
  }
}
\\\`\\\`\\\`

Combined with Rollup/Vite for actual bundle.

**Migration tips:**

1. **Start with highest-value code:** critical logic, API boundaries.
2. **Keep team unblocked:** small PRs, not "migration" branches.
3. **Celebrate milestones:** "100 files migrated," "strict mode on."
4. **Metrics:** error count, any count, percentage .ts files.
5. **Don't bike-shed:** some files stay .js forever is fine.

**Common mistakes:**

**1. Turning on strict all at once:**
Too many errors, team overwhelmed, migration stalls.

**2. Over-typing:**
\\\`\\\`\\\`ts
const x: number = 1;  // inference works, redundant
\\\`\\\`\\\`

**3. any everywhere to silence errors:**
Defeats purpose.

**4. Mixing config:**
Half strict, half not → inconsistent.

**5. No CI gate:**
TS errors accumulate.

**Interview answer:**
"JS→TS migration incremental: Phase 1 \\\`allowJs: true\\\` + \\\`noEmit\\\`, TS acknowledges JS without breaking build. Phase 2 \\\`// @ts-check\\\` + JSDoc types in high-value .js files. Phase 3 rename leaf files .js→.ts gradually (few imports first, avoid cascade). Phase 4 fix errors (declare module for untyped libs, enable esModuleInterop/resolveJsonModule). Phase 5 enable noImplicitAny → strictNullChecks (BIG change, null-aware everywhere) → remaining strict. Phase 6 remove any usage. Phase 7 full strict + noUncheckedIndexedAccess. Per-file opt-out \\\`@ts-nocheck\\\` / \\\`@ts-expect-error\\\` temporary. Babel vs tsc: tsc transpiles + type-checks + emits .d.ts (slower). Babel only transpiles (strips TS, no checking). Modern consensus split: esbuild/SWC/Babel fast transpile (10-100x faster) + \\\`tsc --noEmit\\\` separate type check CI. Vite, Next.js, CRA all use this split. tsc alone for publishing libraries needing .d.ts. Monorepo project references for incremental builds. Common mistakes: full strict all-at-once overwhelms, any to silence errors defeats purpose, no CI gate accumulates errors."`,
    example: `// package.json — modern split-tool setup
{
  "scripts": {
    "dev": "vite",
    "build": "npm run typecheck && vite build",
    "build:lib": "tsc -p tsconfig.types.json && vite build",
    "typecheck": "tsc --noEmit",
    "typecheck:watch": "tsc --noEmit --watch",
    "lint": "eslint src --ext .ts,.tsx",
    "test": "vitest"
  },
  "devDependencies": {
    "typescript": "^5.3.0",
    "vite": "^5.0.0",
    "@vitejs/plugin-react": "^4.0.0",
    "vitest": "^1.0.0"
  }
}

// tsconfig.json — strict modern
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "ESNext",
    "moduleResolution": "bundler",
    "lib": ["ES2022", "DOM", "DOM.Iterable"],
    "jsx": "react-jsx",

    "strict": true,
    "noUncheckedIndexedAccess": true,
    "exactOptionalPropertyTypes": true,
    "noImplicitOverride": true,

    "esModuleInterop": true,
    "resolveJsonModule": true,
    "isolatedModules": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true,

    "noEmit": true,
    "allowJs": true,

    "paths": {
      "@/*": ["./src/*"]
    }
  },
  "include": ["src/**/*", "types/**/*.d.ts"],
  "exclude": ["node_modules", "dist"]
}

// tsconfig.types.json — for library .d.ts emission
{
  "extends": "./tsconfig.json",
  "compilerOptions": {
    "noEmit": false,
    "declaration": true,
    "emitDeclarationOnly": true,
    "outDir": "./dist/types"
  }
}

// Migration helper — JSDoc with @ts-check (no rename needed)
// @ts-check

/**
 * @typedef {Object} User
 * @property {string} id
 * @property {string} name
 * @property {string} [email]
 */

/**
 * @param {User} user
 * @returns {string}
 */
function greet(user) {
  return \`Hi \${user.name}\`;
}

// Gradual migration tracker script
// scripts/ts-progress.js
import fs from 'node:fs';
import path from 'node:path';

function count(dir) {
  let ts = 0, js = 0, anyCount = 0;
  for (const name of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, name.name);
    if (name.isDirectory() && !['node_modules', 'dist'].includes(name.name)) {
      const sub = count(full);
      ts += sub.ts; js += sub.js; anyCount += sub.anyCount;
    } else if (name.name.endsWith('.ts') || name.name.endsWith('.tsx')) {
      ts++;
      const content = fs.readFileSync(full, 'utf8');
      anyCount += (content.match(/: any\\b/g) || []).length;
    } else if (name.name.endsWith('.js') || name.name.endsWith('.jsx')) {
      js++;
    }
  }
  return { ts, js, anyCount };
}

const stats = count('./src');
console.log(\`.ts: \${stats.ts}, .js: \${stats.js}, any usage: \${stats.anyCount}\`);
console.log(\`TS adoption: \${((stats.ts / (stats.ts + stats.js)) * 100).toFixed(1)}%\`);`,
  },

];
