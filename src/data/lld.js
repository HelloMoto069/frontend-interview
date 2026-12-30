export const lld = [
  {
    question: "SOLID principles — SRP, OCP, LSP, ISP, DIP",
    difficulty: 'Hard',
    answer: `SOLID is 5 principles for maintainable OOP code. **SRP (Single Responsibility):** class has one reason to change. **OCP (Open/Closed):** open for extension, closed for modification — add new behavior without editing existing code. **LSP (Liskov Substitution):** subtype must be usable wherever base type is expected without breaking. **ISP (Interface Segregation):** many small focused interfaces better than one fat interface — clients shouldn't depend on methods they don't use. **DIP (Dependency Inversion):** depend on abstractions (interfaces), not concrete classes. Together these reduce coupling, improve testability, and make code easier to extend without breaking existing features.`,
    hinglish: `SOLID principles senior interview me must-know — maintainable, extensible OOP design ka foundation.

**S — Single Responsibility Principle (SRP):**

"A class should have one reason to change."

Ek class ek hi job kare. Different concerns mix mat karo.

**Bad — God class:**
\\\`\\\`\\\`js
class User {
  constructor(name, email) {
    this.name = name;
    this.email = email;
  }
  save() { /* DB write */ }
  sendEmail() { /* SMTP */ }
  validate() { /* rules */ }
  formatJson() { /* format */ }
}
\\\`\\\`\\\`
Problems: email service change → User class change. DB change → User class change. Validation rule change → same class change. Too many "reasons to change."

**Good — split:**
\\\`\\\`\\\`js
class User { constructor(name, email) { ... } }  // only data + invariants
class UserRepository { save(user) { ... } }
class EmailService { sendTo(user) { ... } }
class UserValidator { validate(user) { ... } }
\\\`\\\`\\\`
Har class ek hi reason to change.

Detect SRP violation: class me methods unrelated hain, size grows constantly, different team members same class edit karte hain.

**O — Open/Closed Principle (OCP):**

"Software entities should be open for extension but closed for modification."

New behavior add karo new code se — existing code modify mat karo.

**Bad — switch statement:**
\\\`\\\`\\\`js
class PaymentProcessor {
  process(type, amount) {
    if (type === 'credit') { /* ... */ }
    else if (type === 'paypal') { /* ... */ }
    else if (type === 'crypto') { /* ... */ }
    // naya type → yahi file edit
  }
}
\\\`\\\`\\\`

**Good — polymorphism:**
\\\`\\\`\\\`js
class PaymentMethod {
  pay(amount) { throw new Error('abstract'); }
}
class CreditCardPayment extends PaymentMethod {
  pay(amount) { /* ... */ }
}
class PayPalPayment extends PaymentMethod {
  pay(amount) { /* ... */ }
}

class PaymentProcessor {
  process(method, amount) { return method.pay(amount); }
}
\\\`\\\`\\\`
New payment type → new class add. Core processor untouched.

Achieved via: inheritance, strategy pattern, plugin architecture.

**L — Liskov Substitution Principle (LSP):**

"Objects of superclass should be replaceable with objects of subclass without breaking."

Subclass should behave as superclass expects.

**Classic violation — Square-Rectangle:**
\\\`\\\`\\\`js
class Rectangle {
  constructor(w, h) { this.w = w; this.h = h; }
  setWidth(w) { this.w = w; }
  setHeight(h) { this.h = h; }
  area() { return this.w * this.h; }
}

class Square extends Rectangle {
  setWidth(w) { this.w = w; this.h = w; }  // violates!
  setHeight(h) { this.w = h; this.h = h; }
}

function test(rect) {
  rect.setWidth(5);
  rect.setHeight(10);
  console.assert(rect.area() === 50);  // fails for Square
}
\\\`\\\`\\\`

Square "is-a" Rectangle mathematically but behavior differs → LSP violated.

**Another:**
\\\`\\\`\\\`js
class Bird { fly() { ... } }
class Penguin extends Bird {
  fly() { throw new Error('penguin cant fly'); }
}
\\\`\\\`\\\`

Caller expects \\\`.fly()\\\` to work → runtime crash on Penguin.

Fix: better abstraction. \\\`Bird\\\` without fly, \\\`FlyingBird\\\` extends Bird.

LSP violated → inheritance galat chose kiya, "is-a" test fail.

**I — Interface Segregation Principle (ISP):**

"Clients should not be forced to depend on methods they don't use."

Fat interfaces break karo — chhote focused interfaces banao.

**Bad — fat interface:**
\\\`\\\`\\\`ts
interface Worker {
  work(): void;
  eat(): void;
  sleep(): void;
}

class Robot implements Worker {
  work() { ... }
  eat() { throw new Error('robot dont eat'); }  // forced empty
  sleep() { throw new Error('robot dont sleep'); }
}
\\\`\\\`\\\`

Robot doesn't eat/sleep but forced to implement.

**Good — split:**
\\\`\\\`\\\`ts
interface Workable { work(): void; }
interface Eatable { eat(): void; }
interface Sleepable { sleep(): void; }

class Human implements Workable, Eatable, Sleepable { ... }
class Robot implements Workable { ... }  // only what matters
\\\`\\\`\\\`

TypeScript/Java me useful; dynamic languages (JS) me duck typing already handles this but concept applies.

**D — Dependency Inversion Principle (DIP):**

"High-level modules should not depend on low-level modules. Both should depend on abstractions."

Concrete class pe depend mat karo — interface pe karo.

**Bad — concrete dependency:**
\\\`\\\`\\\`js
class MySQLDatabase {
  query(sql) { ... }
}

class UserService {
  constructor() {
    this.db = new MySQLDatabase();  // hard-coded
  }
  getUser(id) { return this.db.query(...); }
}
\\\`\\\`\\\`
DB change karna hai? UserService change karna padega. Testing? Mock mushkil.

**Good — inject interface:**
\\\`\\\`\\\`js
class UserService {
  constructor(db) {  // db implements Database interface
    this.db = db;
  }
  getUser(id) { return this.db.query(...); }
}

// Production:
const service = new UserService(new MySQLDatabase());
// Test:
const service = new UserService(new MockDatabase());
\\\`\\\`\\\`

Abstraction (Database interface) depend both high + low level.

DIP enables: DI (Dependency Injection), easy testing, swappable implementations.

**SOLID together:**

| Principle | Fixes |
|-----------|-------|
| SRP | God classes, spaghetti change scope |
| OCP | Switch/if-else proliferation on feature add |
| LSP | Surprise crashes from subclass substitution |
| ISP | Fat interfaces forcing empty implementations |
| DIP | Hard-coded dependencies, hard testing |

**Trade-offs:**
- Over-engineering: har small app me SOLID strictly follow karna waste. Judgment required.
- More classes = more files to navigate.
- Premature abstraction worse than late refactor.

Apply strongly in: long-lived codebases, multi-team projects, libraries, frameworks.

**Interview answer:**
"SOLID 5 principles: SRP ek class ek responsibility (change ka ek reason). OCP extension se add karo, existing modify mat (strategy pattern, polymorphism). LSP subclass must be substitutable for base — Square-Rectangle classic violation. ISP fat interfaces split karo, clients unused methods implement na karen. DIP concrete class ki jagah abstraction (interface) pe depend, DI enables testing + swapping. Together: coupling reduce, testability improve, extension easy. Over-engineering avoid karo chhote apps me — judgment call. Long-lived codebases, libraries, multi-team projects me strongly follow."`,
    example: `// OCP — adding new discount types without touching Checkout
// Bad:
class CheckoutBad {
  total(items, discountType) {
    let total = items.reduce((s, i) => s + i.price, 0);
    if (discountType === 'percent') total *= 0.9;
    else if (discountType === 'flat') total -= 100;
    else if (discountType === 'bogo') total -= items[0]?.price || 0;
    // new rule → edit this file
    return total;
  }
}

// Good — Strategy + OCP + DIP:
class DiscountStrategy { apply(total, items) { return total; } }
class PercentDiscount extends DiscountStrategy {
  constructor(pct) { super(); this.pct = pct; }
  apply(total) { return total * (1 - this.pct / 100); }
}
class FlatDiscount extends DiscountStrategy {
  constructor(amt) { super(); this.amt = amt; }
  apply(total) { return Math.max(0, total - this.amt); }
}

class Checkout {
  constructor(strategy) { this.strategy = strategy; }  // DIP
  total(items) {
    const sum = items.reduce((s, i) => s + i.price, 0);
    return this.strategy.apply(sum, items);
  }
}

// New discount type → new class, Checkout untouched (OCP):
class BuyOneGetOne extends DiscountStrategy {
  apply(total, items) { return total - (items[0]?.price || 0); }
}

const checkout = new Checkout(new PercentDiscount(10));
// test: new Checkout(new MockStrategy()) — DIP enables mocking`,
  },
  {
    question: "Encapsulation + abstraction — hide internal state, expose behavior",
    difficulty: 'Medium',
    answer: `Encapsulation bundles data (fields) with methods that operate on it, and hides internal state behind a public API. It prevents external code from putting the object in invalid states, centralizes validation, and reduces coupling — callers depend on behavior, not representation. Abstraction is related: it means exposing only essential features and hiding complexity. In code: private/protected fields; constructor validates invariants; public methods enforce rules on every change; no direct field access. Benefits: internal representation can change freely without breaking callers; invariants enforced in one place; easier to test and reason about.`,
    hinglish: `Encapsulation OOP ka foundational principle — data + behavior ek jagah bundle, state hide.

**Problem without encapsulation:**

\\\`\\\`\\\`js
const account = {
  balance: 1000,
  owner: 'Rahul',
};

// koi bhi external code:
account.balance = -500;  // invalid state!
account.balance = 'hello';  // type error, no safety
\\\`\\\`\\\`

No validation. Invariant "balance >= 0" nowhere enforced. Bugs spread across codebase.

**With encapsulation:**

\\\`\\\`\\\`js
class Account {
  #balance;  // private field
  #owner;

  constructor(owner, initial = 0) {
    if (initial < 0) throw new Error('initial cannot be negative');
    this.#balance = initial;
    this.#owner = owner;
  }

  deposit(amount) {
    if (amount <= 0) throw new Error('positive required');
    this.#balance += amount;
  }

  withdraw(amount) {
    if (amount <= 0) throw new Error('positive required');
    if (amount > this.#balance) throw new Error('insufficient funds');
    this.#balance -= amount;
  }

  get balance() { return this.#balance; }
  get owner() { return this.#owner; }
}

const acc = new Account('Rahul', 1000);
acc.withdraw(500);
// acc.#balance = -100  // syntax error — truly private
\\\`\\\`\\\`

JS private fields (\\\`#\\\`): truly inaccessible outside class.

**Benefits:**

1. **Invariants enforced:**
Balance kabhi negative nahi — guaranteed by class.

2. **Validation centralized:**
Deposit/withdraw rules ek jagah. Caller validate nahi karta.

3. **Loose coupling:**
Internal \\\`#balance\\\` number se BigInt me change? External code untouched.

4. **Easier to test:**
Behavior through methods test karo, internal state check karne ki zarurat nahi.

5. **Thread-ish safety:**
Single-threaded JS me moot, but conceptually encapsulated state me race protection easier.

**Abstraction — related concept:**

Abstraction = essential features show, complexity hide.

Example — Database class:
\\\`\\\`\\\`js
class Database {
  query(sql) { /* complex connection pool, retry, serialize */ }
}

// Caller:
db.query('SELECT * FROM users');  // one-liner, complexity hidden
\\\`\\\`\\\`

Caller connection pool, retries, timeouts, serialization — kuch nahi jaanta. Just "query it."

Encapsulation implementation; abstraction concept.

**Access modifiers:**

\\\`\\\`\\\`js
class Example {
  publicField = 'anyone';  // accessible outside
  _conventionalProtected = 'avoid externally';  // convention only
  #trulyPrivate = 'syntactically enforced';
}
\\\`\\\`\\\`

TypeScript:
\\\`\\\`\\\`ts
class Example {
  public p;  // default
  protected pr;  // subclass only
  private pr2;  // class only (type-check level, runtime JS still accesses)
  readonly ro;  // immutable after construction
}
\\\`\\\`\\\`

**Immutability enhances encapsulation:**

\\\`\\\`\\\`js
class Money {
  #amount;
  #currency;

  constructor(amount, currency) {
    this.#amount = amount;
    this.#currency = currency;
    Object.freeze(this);
  }

  add(other) {
    if (this.#currency !== other.#currency) throw new Error('currency mismatch');
    return new Money(this.#amount + other.#amount, this.#currency);  // new instance
  }

  get amount() { return this.#amount; }
}
\\\`\\\`\\\`

Value objects (Money, Date, Address) immutable → encapsulation + safety.

**Common anti-patterns:**

**1. Getters/Setters for every field:**
\\\`\\\`\\\`js
class Bad {
  #x;
  getX() { return this.#x; }
  setX(x) { this.#x = x; }  // just exposes directly, no encapsulation
}
\\\`\\\`\\\`
Pure setters without validation = no encapsulation benefit. Instead: intention-revealing methods (\\\`moveTo\\\`, \\\`rename\\\`).

**2. Exposing mutable collection:**
\\\`\\\`\\\`js
class Order {
  #items = [];
  getItems() { return this.#items; }  // external code can .push()!
}

const o = new Order();
o.getItems().push({ bad: true });  // bypassed validation
\\\`\\\`\\\`

Fix: return copy or frozen view:
\\\`\\\`\\\`js
getItems() { return [...this.#items]; }  // or Object.freeze([...this.#items])
addItem(item) { /* validate */ this.#items.push(item); }
\\\`\\\`\\\`

**3. Train wreck:**
\\\`\\\`\\\`js
account.getUser().getAddress().setCity('Delhi');  // violates Law of Demeter
\\\`\\\`\\\`
Chain depths pe depend karna fragile. Tell, don't ask:
\\\`\\\`\\\`js
account.updateCity('Delhi');
\\\`\\\`\\\`

**Interview answer:**
"Encapsulation data + methods bundle karta hai aur internal state hide behind public API. JS me \\\`#\\\` private fields syntactically enforced; TypeScript private/protected/readonly type-level. Benefits: invariants ek jagah enforce (Account balance kabhi negative nahi), validation centralized, internal representation freely change kar sakte without breaking callers, easier to test behavior. Abstraction related — complexity hide, essential show (Database.query one-liner behind pool/retry). Anti-patterns: pure getters/setters without validation (no benefit), mutable collection expose (caller directly push karega bypass validation), train wreck (a.b().c().d()) violates Law of Demeter — tell don't ask. Value objects (Money) immutable + encapsulated best."`,
    example: `// Order class — encapsulation + immutability + Law of Demeter
class Order {
  #id;
  #items = [];
  #status = 'draft';

  constructor(id) {
    this.#id = id;
  }

  addItem(product, qty) {
    if (this.#status !== 'draft') throw new Error('cannot modify after submit');
    if (qty <= 0) throw new Error('qty must be positive');
    this.#items.push({ productId: product.id, qty, price: product.price });
  }

  submit() {
    if (this.#items.length === 0) throw new Error('empty order');
    this.#status = 'submitted';
  }

  // Return defensive copy — external mutation can't corrupt state
  get items() { return this.#items.map(i => ({ ...i })); }
  get total() { return this.#items.reduce((s, i) => s + i.price * i.qty, 0); }
  get status() { return this.#status; }
  get id() { return this.#id; }
}

const o = new Order('O1');
o.addItem({ id: 'P1', price: 100 }, 2);
console.log(o.total);  // 200
o.items.push({ bad: true });  // this mutates the copy, not internal state
console.log(o.total);  // still 200 ✓
o.submit();
o.addItem({ id: 'P2', price: 50 }, 1);  // throws — status not draft`,
  },
  {
    question: "Composition vs inheritance — 'favor composition over inheritance'",
    difficulty: 'Medium',
    answer: `Inheritance is "is-a" (Dog extends Animal); composition is "has-a" (Car has an Engine). Inheritance creates rigid hierarchies, tight coupling to parent, and the "fragile base class" problem — a parent change breaks all children. Composition builds objects by combining smaller parts, offers runtime flexibility (swap parts), better testability (mock composed parts), and avoids deep inheritance trees. "Favor composition over inheritance" — a common principle — because inheritance is forever (locked into hierarchy at compile time), while composition is flexible. Use inheritance for true is-a relationships with stable base; use composition for behavior reuse without tight coupling.`,
    hinglish: `OOP me "favor composition over inheritance" classic advice — kyun aur kab?

**Inheritance ("is-a"):**

\\\`\\\`\\\`js
class Animal {
  eat() { console.log('eating'); }
}
class Dog extends Animal {
  bark() { console.log('woof'); }
}

const d = new Dog();
d.eat();  // inherited
d.bark();
\\\`\\\`\\\`

Dog **is-a** Animal. Natural hierarchy.

**Composition ("has-a"):**

\\\`\\\`\\\`js
class Engine {
  start() { console.log('vroom'); }
}
class Car {
  constructor() {
    this.engine = new Engine();
  }
  drive() { this.engine.start(); }
}
\\\`\\\`\\\`

Car **has-a** Engine. Combine small parts.

**Why inheritance can hurt:**

**1. Fragile base class:**

\\\`\\\`\\\`js
class Collection {
  add(item) { /* ... */ }
  addAll(items) { items.forEach(i => this.add(i)); }  // uses add internally
}

class CountingCollection extends Collection {
  #count = 0;
  add(item) { this.#count++; super.add(item); }
  addAll(items) { this.#count += items.length; super.addAll(items); }  // counts twice!
}
\\\`\\\`\\\`

Base class add() internally used by addAll(). Child overrides both. Double counting. Fragile.

Parent me chhota refactor → children silently break.

**2. Deep hierarchies:**

\\\`\\\`\\\`
Vehicle → LandVehicle → WheeledVehicle → Car → ElectricCar → TeslaModelS
\\\`\\\`\\\`

6 levels deep → each change ripples. Diamond problem (multiple inheritance).

**3. Can't change at runtime:**

Inheritance compile-time. Dog hamesha Animal — never Fish.

**4. Over-reliance leads to wrong is-a:**

\\\`\\\`\\\`js
class Stack extends ArrayList { ... }  // Stack is-a ArrayList? Not really — Stack is LIFO.
\\\`\\\`\\\`

Caller stack.get(5) kar sakta hai — not stack behavior. Should be composition:
\\\`\\\`\\\`js
class Stack {
  #data = [];
  push(x) { this.#data.push(x); }
  pop() { return this.#data.pop(); }
}
\\\`\\\`\\\`

**Composition benefits:**

**1. Runtime flexibility:**

\\\`\\\`\\\`js
class Car {
  constructor(engine) { this.engine = engine; }  // injected
}

const gasCar = new Car(new GasEngine());
const electricCar = new Car(new ElectricEngine());
// same Car class, different engines at runtime
\\\`\\\`\\\`

**2. Mix behaviors:**

\\\`\\\`\\\`js
class Character {
  constructor(movement, attack) {
    this.movement = movement;
    this.attack = attack;
  }
  move() { this.movement.move(); }
  fight() { this.attack.execute(); }
}

const warrior = new Character(new WalkMovement(), new SwordAttack());
const wizard = new Character(new FlyMovement(), new MagicAttack());
const assassin = new Character(new StealthMovement(), new DaggerAttack());
\\\`\\\`\\\`

With inheritance: 3^2 = 9 combination classes. Composition: 3 + 3 = 6 small parts.

**3. Testability:**

\\\`\\\`\\\`js
class OrderService {
  constructor(db, emailer, logger) {
    this.db = db; this.emailer = emailer; this.logger = logger;
  }
}

// Test:
const svc = new OrderService(mockDb, mockEmailer, mockLogger);
\\\`\\\`\\\`

Composed dependencies easily mocked.

**4. Avoids tight coupling:**

Subclass tightly coupled to parent's internals (fields, protected methods). Composition only depends on public API of composed object.

**When inheritance is appropriate:**

Use inheritance when:
- True **is-a** relationship (a Square is a Shape).
- Base class stable (rarely changes).
- Framework-provided (React.Component extends, Error subclassing).
- Shared behavior + state justifies.
- You control both base and child.

Example: \\\`class HttpError extends Error { }\\\` — legitimate is-a.

**When composition better:**

Use composition when:
- "has-a" / "uses-a" semantic.
- Behavior may vary at runtime.
- Multiple behaviors to combine.
- Base class might change (external library).
- You need to swap implementations.

**JS mixins — hybrid:**

\\\`\\\`\\\`js
const Serializable = (Base) => class extends Base {
  toJSON() { return JSON.stringify(this); }
};

const Cacheable = (Base) => class extends Base {
  cache() { /* ... */ }
};

class User extends Cacheable(Serializable(Object)) { ... }
\\\`\\\`\\\`

Multiple mixin behaviors. But complexity grows — composition usually cleaner.

**Delegation pattern:**

Composition with "forwarding":
\\\`\\\`\\\`js
class SortedList {
  #list = [];
  add(x) {
    this.#list.push(x);
    this.#list.sort();
  }
  get(i) { return this.#list[i]; }  // delegate
  get length() { return this.#list.length; }
}
\\\`\\\`\\\`

Inherit from Array? No — we don't want \\\`push()\\\` directly (would skip sort). Compose + delegate.

**Interview answer:**
"Inheritance is-a relationship (Dog extends Animal), composition has-a (Car has Engine). Favor composition over inheritance kyunki: fragile base class problem — parent change silently children break (CountingCollection example — addAll + add overlap). Deep hierarchies ripple. Compile-time fixed, no runtime flexibility. Composition runtime inject karne deta (Car with GasEngine ya ElectricEngine), mix behaviors avoid combinatorial class explosion (3 movements × 3 attacks = 6 parts vs 9 classes), testability via mocking composed dependencies. Inheritance use true is-a + stable base + framework (React.Component, Error subclass). Composition default choice for behavior reuse. JS mixins hybrid but composition usually cleaner."`,
    example: `// E-commerce — composition over inheritance
// Bad (inheritance explosion):
// Order → DiscountedOrder → TaxedOrder → ShippedOrder → DiscountedTaxedOrder → ...

// Good (composition — strategy + decorator feel):
class Order {
  #items = [];
  #pricingRules = [];

  constructor(pricingRules = []) {
    this.#pricingRules = pricingRules;
  }

  addItem(item) { this.#items.push(item); }

  total() {
    let subtotal = this.#items.reduce((s, i) => s + i.price * i.qty, 0);
    for (const rule of this.#pricingRules) {
      subtotal = rule.apply(subtotal, this.#items);
    }
    return subtotal;
  }
}

class PercentDiscount { apply(t) { return t * 0.9; } }
class Tax { constructor(rate) { this.rate = rate; } apply(t) { return t * (1 + this.rate); } }
class ShippingFee { apply(t) { return t + 50; } }

// Mix at runtime — any combination:
const o1 = new Order([new PercentDiscount(), new Tax(0.18)]);
const o2 = new Order([new Tax(0.18), new ShippingFee()]);
const o3 = new Order([]);  // no rules

// Testability — mock a rule:
class MockRule { apply(t) { return 100; } }
const testOrder = new Order([new MockRule()]);`,
  },
  {
    question: "Cohesion + coupling — high cohesion, low coupling",
    difficulty: 'Medium',
    answer: `**Cohesion** measures how closely related the responsibilities inside a module are — high cohesion means everything in a class serves one clear purpose. **Coupling** measures how much one module depends on others — low coupling means changes in one place rarely affect others. "High cohesion, low coupling" is the mantra for maintainable design. High cohesion detected by: class does one thing well, fields/methods all related. Low coupling by: classes interact through small stable interfaces, no reaching into internals, minimal dependencies. Benefits: easier to understand, change, test, and reuse. Low-cohesion code has unrelated methods crammed together ("God classes"); high-coupling code ripples across the codebase on changes.`,
    hinglish: `Cohesion aur coupling — software design ke do fundamental metrics. Together maintainability decide karte hain.

**Cohesion — "how focused":**

Class ke andar methods + data related hain kitne?

**High cohesion (good):**
\\\`\\\`\\\`js
class EmailValidator {
  isValidFormat(email) { /* regex */ }
  isValidDomain(email) { /* DNS */ }
  isDisposable(email) { /* check list */ }
}
\\\`\\\`\\\`
Sab methods email validation se related. One clear purpose.

**Low cohesion (bad — God class):**
\\\`\\\`\\\`js
class Utility {
  validateEmail(e) { ... }
  calculateTax(amount) { ... }
  formatDate(d) { ... }
  sendPushNotif(user) { ... }
  parseXML(xml) { ... }
}
\\\`\\\`\\\`
Unrelated methods dumped together. Hard to understand, name doesn't tell purpose. Each method different "reason to change" — SRP violation.

**Cohesion types (academic):**

| Level | Example | Quality |
|-------|---------|---------|
| Functional | EmailValidator | ⭐⭐⭐⭐⭐ Best |
| Sequential | Parser (lex → parse → optimize) | ⭐⭐⭐⭐ |
| Communicational | Methods using same data | ⭐⭐⭐ |
| Procedural | Steps of flow grouped | ⭐⭐ |
| Temporal | Called at startup | ⭐⭐ |
| Logical | validateX methods grouped | ⭐ |
| Coincidental | Random utility class | 👎 Worst |

**Coupling — "how much depending":**

Module A kitna know karta hai module B ke baare me?

**Loose coupling (good):**
\\\`\\\`\\\`js
class OrderService {
  constructor(repo) {  // depends on interface
    this.repo = repo;
  }
  createOrder(data) {
    return this.repo.save(data);
  }
}
\\\`\\\`\\\`
Only knows repo's save() method. Doesn't care if MySQL or Postgres or in-memory.

**Tight coupling (bad):**
\\\`\\\`\\\`js
class OrderService {
  createOrder(data) {
    const conn = mysql.createConnection(DB_CONFIG);  // hard-coded
    conn.query('INSERT INTO orders ...', [...]);
    conn.end();
    redis.set(\\\`order:\\\${data.id}\\\`, ...);  // direct Redis
    sendgridClient.send({ to: data.email, ... });  // direct SendGrid
    stripe.charge(...);  // direct Stripe
  }
}
\\\`\\\`\\\`
Knows MySQL schema, Redis, SendGrid, Stripe — all directly. Change any → change OrderService.

**Coupling types:**

**Content coupling (worst):**
One module modifies internals of another.
\\\`\\\`\\\`js
otherModule.privateData = 'hacked';
\\\`\\\`\\\`

**Common coupling:**
Multiple modules share mutable global state.
\\\`\\\`\\\`js
let currentUser;
function login(u) { currentUser = u; }
function logAction(a) { console.log(currentUser, a); }  // hidden dep
\\\`\\\`\\\`

**Control coupling:**
One module passes flag telling another how to behave.
\\\`\\\`\\\`js
function process(data, mode) {  // mode controls flow — coupled
  if (mode === 'fast') { ... }
}
\\\`\\\`\\\`

**Data coupling (best):**
Modules share only parameters.
\\\`\\\`\\\`js
function add(a, b) { return a + b; }
\\\`\\\`\\\`

**Detecting bad cohesion/coupling:**

**Signs of low cohesion:**
- Class/file > 500 lines, mixed concerns.
- Hard to name without "and" ("UserManagerAndMailer").
- Different teams edit same class for unrelated features.
- Hard to describe in one sentence.

**Signs of high coupling:**
- Touch one file → cascade of file edits.
- Can't test class in isolation (needs real DB, real external APIs).
- Changes to internal detail break callers.
- "Shotgun surgery" — one logical change = many places edit.

**Refactoring for better cohesion + coupling:**

**Extract class:**
\\\`\\\`\\\`js
// Before — low cohesion
class Order {
  #items;
  total() { ... }
  sendConfirmEmail() { ... }  // email concern leaked in
  logToAnalytics() { ... }  // analytics concern leaked
}

// After — higher cohesion
class Order { #items; total() { ... } }
class OrderEmailer { send(order) { ... } }
class OrderAnalytics { log(order) { ... } }
\\\`\\\`\\\`

**Dependency injection — reduce coupling:**
\\\`\\\`\\\`js
class OrderService {
  constructor(repo, emailer, analytics) {
    this.repo = repo;
    this.emailer = emailer;
    this.analytics = analytics;
  }
  create(data) {
    const order = this.repo.save(data);
    this.emailer.send(order);
    this.analytics.log(order);
    return order;
  }
}
// Test — swap with mocks
\\\`\\\`\\\`

**Interface segregation — reduce coupling:**
Small focused interfaces (ISP) → clients depend less.

**Law of Demeter ("Don't talk to strangers"):**
\\\`\\\`\\\`js
// Bad — a.b.c.d.e → coupled to whole chain
order.customer.address.city.name.toUpperCase();

// Good — tell don't ask
order.getCustomerCityName();  // or move behavior into Order
\\\`\\\`\\\`

**Relationship:**

Low cohesion → high coupling (unrelated things in one class → everything connects to it).
High cohesion → low coupling (focused modules, minimal dependencies).

One drives the other.

**Trade-offs:**

Extreme high cohesion → tiny classes everywhere, navigation overhead.
Extreme low coupling → interface everywhere, over-engineering.

Balance: enough separation for independent change, not fragmented for its own sake.

**Interview answer:**
"Cohesion class ke andar methods + data kitne related (one purpose vs grab-bag utility). Coupling modules ek doosre pe kitne dependent. 'High cohesion, low coupling' maintainability ka mantra. High cohesion detect: class describe in one sentence without 'and', change ka ek reason. Low coupling: interact through interfaces (DI), no direct internals touch, data coupling best (pure params), content coupling worst (private mutation), common (mutable globals) bad. Low cohesion → God class. High coupling → shotgun surgery (ek logical change = many files edit), tight to real dependencies cant test in isolation. Fix: extract class (cohesion), dependency injection (coupling), Law of Demeter (chain avoid — tell don't ask). Relationship: one drives other — focused modules naturally couple less. Balance zaroori — over-fragmentation bhi anti-pattern."`,
    example: `// Low cohesion + high coupling — before:
class Checkout {
  process(items, userId) {
    // 1. Validate
    for (const i of items) {
      if (i.qty <= 0) throw new Error('bad qty');
    }
    // 2. Calculate total
    let total = items.reduce((s, i) => s + i.price * i.qty, 0);
    const tax = total * 0.18;
    total += tax;
    // 3. Charge
    const stripeRes = stripeApi.charge(userId, total);  // tight coupled to Stripe
    // 4. Save
    mysqlConn.query('INSERT INTO orders ...', [userId, total]);  // direct MySQL
    // 5. Email
    smtpClient.send({ to: userId, body: \`Charged \${total}\` });  // direct SMTP
    // 6. Analytics
    googleAnalytics.track('purchase', { userId, total });  // direct GA
    return { ok: true, total };
  }
}

// High cohesion + low coupling — after:
class CheckoutService {
  constructor(validator, priceCalc, charger, orderRepo, notifier, analytics) {
    this.validator = validator;
    this.priceCalc = priceCalc;
    this.charger = charger;
    this.orderRepo = orderRepo;
    this.notifier = notifier;
    this.analytics = analytics;
  }

  async process(items, userId) {
    this.validator.validate(items);
    const total = this.priceCalc.calculate(items);
    const payment = await this.charger.charge(userId, total);
    const order = await this.orderRepo.save({ userId, total, paymentId: payment.id });
    await this.notifier.send(userId, order);
    this.analytics.track('purchase', { userId, total });
    return order;
  }
}

// Each dep behind interface — swappable, testable, focused
class ItemValidator { validate(items) { /* only validation */ } }
class PriceCalculator { calculate(items) { /* only pricing */ } }
// ... etc`,
  },
  {
    question: "Abstract class vs interface — when to use which",
    difficulty: 'Medium',
    answer: `An interface defines a contract — only method signatures, no implementation, no state. A class implements it to make the contract real. An abstract class is a partial implementation — can have concrete methods, state (fields), constructors, but has abstract methods that subclasses must implement. **Choose interface when:** you need multiple implementations, want loose coupling, enforce a contract without shared code, support multiple inheritance of behavior. **Choose abstract class when:** sharing common state/methods across subclasses, enforcing a template with hooks (Template Method), base provides partial impl + requires subclass to fill gaps. In JS: no native abstract classes — convention via throwing in base method; TypeScript has \`abstract class\` and \`interface\`.`,
    hinglish: `Abstract class vs interface — classic OOP interview question. JS me native support kam hai, TypeScript me clear.

**Interface — pure contract:**

TypeScript:
\\\`\\\`\\\`ts
interface Shape {
  area(): number;
  perimeter(): number;
}

class Circle implements Shape {
  constructor(private radius: number) {}
  area() { return Math.PI * this.radius ** 2; }
  perimeter() { return 2 * Math.PI * this.radius; }
}

class Rectangle implements Shape {
  constructor(private w: number, private h: number) {}
  area() { return this.w * this.h; }
  perimeter() { return 2 * (this.w + this.h); }
}
\\\`\\\`\\\`

- Only method signatures (no body).
- No state/fields.
- No constructor.
- A class can \\\`implements\\\` multiple interfaces.
- Compile-time contract only (no runtime cost in TS).

**Abstract class — partial implementation:**

TypeScript:
\\\`\\\`\\\`ts
abstract class Shape {
  constructor(public name: string) {}

  abstract area(): number;
  abstract perimeter(): number;

  describe() {  // shared concrete method
    return \\\`\\\${this.name}: area=\\\${this.area()}, perimeter=\\\${this.perimeter()}\\\`;
  }
}

class Circle extends Shape {
  constructor(private radius: number) {
    super('Circle');
  }
  area() { return Math.PI * this.radius ** 2; }
  perimeter() { return 2 * Math.PI * this.radius; }
}

const c = new Circle(5);
c.describe();  // inherited concrete method
// new Shape('x')  // ERROR: can't instantiate abstract
\\\`\\\`\\\`

- Can have concrete methods + fields + constructor.
- Can have abstract methods (must override).
- Cannot be instantiated directly.
- Single inheritance (one abstract parent).

**JS — no native abstract class:**

Convention:
\\\`\\\`\\\`js
class Shape {
  constructor() {
    if (new.target === Shape) throw new Error('abstract');
  }
  area() { throw new Error('must implement'); }
}

class Circle extends Shape {
  constructor(r) { super(); this.r = r; }
  area() { return Math.PI * this.r ** 2; }
}
\\\`\\\`\\\`

**When to use interface:**

1. **Multiple implementations likely:**
Database, Logger, Cache — many variants.

2. **Decouple contracts from implementations:**
\\\`\\\`\\\`ts
interface Repository<T> {
  findById(id: string): Promise<T>;
  save(entity: T): Promise<void>;
}

class PostgresUserRepo implements Repository<User> { ... }
class InMemoryUserRepo implements Repository<User> { ... }  // for tests
\\\`\\\`\\\`

3. **Multiple interface implementation ("multi-inheritance of behavior"):**
\\\`\\\`\\\`ts
interface Serializable { toJSON(): string; }
interface Comparable<T> { compareTo(other: T): number; }

class Money implements Serializable, Comparable<Money> { ... }
\\\`\\\`\\\`

4. **Public API / library design:**
Published interface = stable contract. Implementation private.

**When to use abstract class:**

1. **Share state + behavior across subclasses:**
\\\`\\\`\\\`ts
abstract class Animal {
  constructor(protected name: string, protected age: number) {}

  describe() { return \\\`\\\${this.name}, \\\${this.age} years\\\`; }  // shared
  abstract sound(): string;
}

class Dog extends Animal {
  sound() { return 'woof'; }
}
class Cat extends Animal {
  sound() { return 'meow'; }
}
\\\`\\\`\\\`

All animals share name + age + describe(). Only sound() varies.

2. **Template Method pattern:**
\\\`\\\`\\\`ts
abstract class ReportGenerator {
  generate() {  // template — fixed algorithm
    const data = this.loadData();
    const processed = this.transform(data);
    return this.format(processed);
  }

  protected abstract loadData(): any[];
  protected abstract format(data: any): string;

  protected transform(data: any[]) {  // default impl, overridable
    return data.filter(d => d.active);
  }
}

class CsvReport extends ReportGenerator {
  loadData() { return readFile('data.csv'); }
  format(data) { return data.join(','); }
}
\\\`\\\`\\\`

Algorithm skeleton fixed, steps vary.

3. **Partial implementation base:**
AbstractList (Java) — provides many methods on top of basic indexOf/size that subclass defines.

**Interface vs abstract class — decision table:**

| Need | Interface | Abstract Class |
|------|-----------|----------------|
| Multiple inheritance | ✅ | ❌ |
| State (fields) | ❌ | ✅ |
| Concrete methods | ❌ | ✅ |
| Constructor | ❌ | ✅ |
| Access modifiers | - | ✅ (protected etc.) |
| Can instantiate | - | ❌ |
| "is-a" relationship | optional | yes (strong) |
| "can-do" relationship | yes | optional |

**Both together:**

\\\`\\\`\\\`ts
interface Shape {
  area(): number;
  perimeter(): number;
}

abstract class BaseShape implements Shape {
  abstract area(): number;
  abstract perimeter(): number;

  describe() { return \\\`A=\\\${this.area()}, P=\\\${this.perimeter()}\\\`; }
}

class Circle extends BaseShape {
  constructor(private r: number) { super(); }
  area() { return Math.PI * this.r ** 2; }
  perimeter() { return 2 * Math.PI * this.r; }
}
\\\`\\\`\\\`

Interface = contract (anyone implements Shape).
Abstract class = convenient base (subclasses get describe() free).

**JS interfaces via duck typing:**

JS runtime doesn't enforce interfaces. Duck typing:
\\\`\\\`\\\`js
function printArea(shape) {
  console.log(shape.area());
}

printArea({ area: () => 25 });  // works
printArea(new Circle(5));  // works
\\\`\\\`\\\`

TypeScript adds compile-time safety; runtime still JS.

**Interview answer:**
"Interface pure contract (method signatures only, no state, no implementation) — compile-time enforce. Abstract class partial implementation (concrete methods + fields + constructor + abstract methods subclass fill) — can't instantiate. Interface use karo: multiple implementations likely, loose coupling, decouple contract from impl, multi-interface (Serializable + Comparable), library public API. Abstract class use karo: shared state/behavior across subclasses (Animal name+age+describe + abstract sound), Template Method (fixed algorithm, variable steps), partial impl base. Decision: 'is-a' strong + state share → abstract class; 'can-do' + multiple impls → interface. Both together: interface = contract, abstract class = convenient base. JS natively no abstract — convention throw in base; TypeScript \\\`abstract class\\\` keyword."`,
    example: `// Interface + abstract class combined
interface Payable {
  calculatePay(hoursWorked: number): number;
}

interface Taxable {
  calculateTax(income: number): number;
}

abstract class Employee implements Payable {
  constructor(
    public id: string,
    public name: string,
    protected baseRate: number
  ) {}

  abstract calculatePay(hoursWorked: number): number;

  // Shared concrete methods
  greet() { return \`Hi, I am \${this.name}\`; }
  toString() { return \`\${this.name} (\${this.id})\`; }
}

class HourlyEmployee extends Employee {
  calculatePay(hours: number) {
    return hours * this.baseRate;
  }
}

class SalariedEmployee extends Employee implements Taxable {
  calculatePay(hours: number) { return this.baseRate; }  // fixed
  calculateTax(income: number) { return income * 0.20; }
}

// JS runtime version — duck typing
class Logger {
  log(msg) { throw new Error('abstract'); }
}
class ConsoleLogger extends Logger {
  log(msg) { console.log(msg); }
}
class FileLogger extends Logger {
  log(msg) { fs.appendFileSync('app.log', msg); }
}

function useLogger(logger) {
  logger.log('test');  // duck-typed, any obj with .log() works
}`,
  },
  {
    question: "UML class + sequence diagrams — model classes and interactions",
    difficulty: 'Medium',
    answer: `UML (Unified Modeling Language) visualizes software designs. **Class diagram** shows static structure: classes with fields + methods, and relationships — inheritance (hollow arrow), implementation (dashed), association ("has reference to"), aggregation (hollow diamond — weak has-a), composition (filled diamond — strong has-a, child dies with parent), dependency (dashed arrow). Multiplicities (1, 0..1, *, 1..*) show cardinality. **Sequence diagram** shows runtime interactions over time: objects as vertical lifelines, messages as horizontal arrows between them in order. Useful for clarifying request flows (user → controller → service → repo → DB), timing, and spotting responsibility issues. Class = what exists; sequence = what happens.`,
    hinglish: `UML diagrams design communicate karne ka visual language. LLD interviews me draw karne ko bola jata hai.

**Class Diagram — static structure:**

Ek class box:
\\\`\\\`\\\`
┌─────────────────┐
│    User         │  ← class name
├─────────────────┤
│ - id: string    │  ← fields (- private, + public, # protected)
│ - email: string │
├─────────────────┤
│ + login(): bool │  ← methods
│ + logout(): void│
└─────────────────┘
\\\`\\\`\\\`

**Relationships:**

**1. Inheritance (generalization) — "is-a":**
\\\`\\\`\\\`
┌────────┐
│ Animal │
└───△────┘
    │
┌───┴────┐
│  Dog   │   Dog extends Animal
└────────┘
\\\`\\\`\\\`
Hollow triangle pointing to parent.

**2. Implementation — "implements":**
\\\`\\\`\\\`
┌──────────┐
│ <<interface>> │
│  Payable │
└────△─────┘
     ┆ (dashed)
     ┆
┌────┴────┐
│Employee │
└─────────┘
\\\`\\\`\\\`
Dashed arrow with hollow triangle.

**3. Association — "has reference to":**
\\\`\\\`\\\`
┌────────┐          ┌────────┐
│ User   │ ─────── │ Order  │
└────────┘  1    * └────────┘

one user has many orders
\\\`\\\`\\\`
Plain line. Multiplicity at ends (1, *, 0..1, 1..*).

**4. Aggregation — weak "has-a" (child can exist independently):**
\\\`\\\`\\\`
┌────────┐ ◇──────  ┌────────┐
│Library │          │ Book   │
└────────┘          └────────┘
\\\`\\\`\\\`
Hollow diamond at owner side. Library has Books. Book deleted ≠ Library deleted.

**5. Composition — strong "has-a" (child dies with parent):**
\\\`\\\`\\\`
┌────────┐ ◆──────  ┌────────┐
│ House  │          │ Room   │
└────────┘          └────────┘
\\\`\\\`\\\`
Filled diamond. House deleted → Rooms deleted. Child lifetime bound to parent.

**6. Dependency — "uses":**
\\\`\\\`\\\`
┌────────┐ ┈┈┈┈┈▶ ┌────────┐
│Service │        │ Logger │
└────────┘        └────────┘
\\\`\\\`\\\`
Dashed arrow. Service depends on Logger (parameter, local var).

**Multiplicity:**

| Notation | Meaning |
|----------|---------|
| 1 | exactly one |
| 0..1 | zero or one |
| * (or 0..*) | zero or many |
| 1..* | one or many |
| 2..5 | between 2 and 5 |

**Example — e-commerce:**

\\\`\\\`\\\`
          ┌─────────┐
          │ Customer │
          │ - name   │
          │ - email  │
          └────┬────┘
               │ 1
               │ places
               │ *
          ┌────▼────┐
          │  Order  │
          │ - id    │
          │ - total │
          └────┬────┘
            ◆  │ 1
               │ contains
               │ 1..*
          ┌────▼────┐          ┌────────┐
          │OrderItem│ ─────── │Product │
          │ - qty   │   *   1 └────────┘
          │ - price │
          └─────────┘
\\\`\\\`\\\`

Reading:
- Customer places 0 or more Orders (1 Customer → * Orders).
- Order composition of OrderItems (filled diamond — items die with order).
- OrderItem references a Product (association, product shared across orders).

**Sequence Diagram — runtime interactions:**

Objects as vertical lifelines; time flows top to bottom; messages as horizontal arrows.

**Example — login flow:**

\\\`\\\`\\\`
User          Controller        Service         Repository      DB
 │               │                 │                │           │
 │ login(e, p)   │                 │                │           │
 │──────────────▶│                 │                │           │
 │               │ authenticate()  │                │           │
 │               │────────────────▶│                │           │
 │               │                 │ findByEmail()  │           │
 │               │                 │───────────────▶│           │
 │               │                 │                │ SELECT    │
 │               │                 │                │──────────▶│
 │               │                 │                │◀──────────│
 │               │                 │◀───────────────│ user      │
 │               │                 │ verifyPassword()│          │
 │               │                 │────┐           │           │
 │               │                 │◀───┘ ok        │           │
 │               │◀────────────────│ token          │           │
 │◀──────────────│ 200 + token     │                │           │
\\\`\\\`\\\`

Arrows:
- Solid: synchronous call.
- Dashed: return.
- Open arrow: async message.
- Self-loop: internal call.

**When to use what:**

| Need | Diagram |
|------|---------|
| What classes exist, how related | Class diagram |
| How a request flows end-to-end | Sequence diagram |
| State transitions (Order: Created → Paid → Shipped) | State diagram |
| Deployment on servers | Deployment diagram |
| High-level use cases | Use case diagram |

**Tools:**
- draw.io (diagrams.net) — free, versatile.
- PlantUML — text-based, Git-friendly.
- Lucidchart — commercial.
- Mermaid — markdown-based (GitHub renders).

**PlantUML text example:**
\\\`\\\`\\\`
@startuml
class Order {
  - id: String
  - items: List<OrderItem>
  + total(): Money
}
class OrderItem {
  - qty: int
  - price: Money
}
Order "1" *-- "1..*" OrderItem
@enduml
\\\`\\\`\\\`

**Interview tips:**

Problem — "Design parking lot":
1. Start class diagram: ParkingLot, Level, Spot, Ticket, Vehicle, PricingStrategy.
2. Draw relationships: ParkingLot has Levels (composition), Level has Spots (composition), Ticket associates Vehicle + Spot.
3. Draw sequence for key flow: Vehicle enters → ParkingLot.allocateSpot() → Level.findSpot() → Ticket.create().

Interview me whiteboard pe hath se draw karo — perfect UML notation nahi, concepts matter.

**Common mistakes:**
- Confusing aggregation vs composition (diamond direction, filled vs hollow).
- Missing multiplicity.
- Showing every method (too cluttered — only important ones).
- Treating sequence diagram as flowchart.

**Interview answer:**
"UML visual language for design. Class diagram static structure: boxes with fields + methods; relationships inheritance (hollow triangle), implementation (dashed triangle), association (plain line), aggregation (hollow diamond — weak has-a, book independent of library), composition (filled diamond — strong has-a, room dies with house), dependency (dashed arrow). Multiplicities 1, *, 0..1, 1..* cardinality. Sequence diagram runtime interactions over time — objects as vertical lifelines, messages as horizontal arrows, solid sync, dashed return. Login flow user → controller → service → repo → DB visualize. Interview me use kab: class diagram 'what exists how related', sequence 'what happens when'. Tools: draw.io, PlantUML, Mermaid. Whiteboard pe perfect notation less important than communicating structure clearly."`,
    example: `// Parking lot — class diagram (Mermaid)
/*
classDiagram
  ParkingLot "1" *-- "1..*" Level : contains
  Level "1" *-- "1..*" ParkingSpot : contains
  ParkingSpot "1" o-- "0..1" Vehicle : occupied by
  Ticket "1" --> "1" Vehicle : for
  Ticket "1" --> "1" ParkingSpot : assigned
  ParkingLot "1" --> "1" PricingStrategy : uses
  Vehicle <|-- Car
  Vehicle <|-- Motorcycle
  Vehicle <|-- Truck

  class ParkingLot {
    - levels: List<Level>
    - strategy: PricingStrategy
    + park(v: Vehicle): Ticket
    + unpark(t: Ticket): Money
  }

  class Level {
    - spots: List<ParkingSpot>
    + findSpot(type: VehicleType): ParkingSpot
  }

  class ParkingSpot {
    - type: SpotType
    - occupied: bool
    + assign(v: Vehicle): void
    + release(): void
  }

  class Vehicle { <<abstract>>
    - plateNumber: String
    + type(): VehicleType
  }
*/

// Sequence — parking a car (Mermaid)
/*
sequenceDiagram
  participant Driver
  participant ParkingLot
  participant Level
  participant Ticket
  participant Spot

  Driver->>ParkingLot: park(car)
  ParkingLot->>Level: findSpot(CAR)
  Level->>Spot: available?
  Spot-->>Level: yes
  Level-->>ParkingLot: spot123
  ParkingLot->>Spot: assign(car)
  ParkingLot->>Ticket: create(car, spot123)
  Ticket-->>ParkingLot: ticket
  ParkingLot-->>Driver: ticket
*/`,
  },
  {
    question: "DTO vs domain model, anemic model anti-pattern",
    difficulty: 'Medium',
    answer: `A **DTO (Data Transfer Object)** is a simple data container for moving data across boundaries — API request/response bodies, between layers, over the wire. Only fields + getters/setters, no behavior. A **domain model** encapsulates business logic — invariants, validations, operations. Mixing them leads to leaked internals (API response exposing internal fields) or an **anemic domain model** — classes with only fields and getters/setters, with all logic in services. This is an anti-pattern because business rules scatter across services, invariants hard to enforce, and the model is just a glorified struct. Fix: put behavior on the model (rich domain model), use DTOs only at boundaries, map between them explicitly (manual or mapper library).`,
    hinglish: `Common anti-pattern — API shape aur domain logic ko mix karna, ya saara logic service me rakh ke model ko sirf data bag banana.

**DTO — Data Transfer Object:**

Pure data carrier. Boundaries pe use.

\\\`\\\`\\\`ts
// API request DTO
interface CreateOrderDto {
  customerId: string;
  items: { productId: string; qty: number }[];
  couponCode?: string;
}

// API response DTO
interface OrderResponseDto {
  id: string;
  total: number;
  items: OrderItemDto[];
  createdAt: string;
}

// Internal transfer between layers
interface OrderSummaryDto {
  id: string;
  status: string;
  totalCents: number;
}
\\\`\\\`\\\`

Characteristics:
- Only fields.
- No business logic.
- Often serializable (JSON).
- Represents a wire format or transfer shape.

**Domain Model — business logic:**

Rules + invariants + behavior.

\\\`\\\`\\\`ts
class Order {
  #id: string;
  #items: OrderItem[] = [];
  #status: OrderStatus = 'draft';

  constructor(id: string) {
    this.#id = id;
  }

  addItem(product: Product, qty: number) {
    if (this.#status !== 'draft') throw new Error('cannot modify after submit');
    if (qty <= 0) throw new Error('qty must be positive');
    if (this.#items.length >= 100) throw new Error('max 100 items');
    this.#items.push(new OrderItem(product, qty));
  }

  submit() {
    if (this.#items.length === 0) throw new Error('empty order');
    this.#status = 'submitted';
  }

  total(): Money {
    return this.#items.reduce(
      (sum, item) => sum.add(item.subtotal()),
      Money.zero('INR')
    );
  }

  get id() { return this.#id; }
  get status() { return this.#status; }
}
\\\`\\\`\\\`

Behavior + data bundled. Invariants enforced.

**Anemic Domain Model — ANTI-PATTERN:**

\\\`\\\`\\\`ts
// Just a data bag:
class Order {
  id: string;
  items: OrderItem[];
  status: string;
  total: number;
  // only getters/setters, no methods
}

// All logic in service:
class OrderService {
  addItem(order: Order, product: Product, qty: number) {
    if (order.status !== 'draft') throw new Error('cannot modify');
    if (qty <= 0) throw new Error('bad qty');
    if (order.items.length >= 100) throw new Error('max 100');
    order.items.push({ productId: product.id, qty, price: product.price });
    order.total = order.items.reduce((s, i) => s + i.price * i.qty, 0);
  }

  submit(order: Order) {
    if (order.items.length === 0) throw new Error('empty');
    order.status = 'submitted';
  }
}
\\\`\\\`\\\`

Problems:
- Business rules scattered across service methods.
- Order can be mutated bypassing service → invariants broken.
- Hard to find all rules about Order (grep across many services).
- No cohesion — Order is data + rules in OrderService are behavior.
- Just OOP wrapper around procedural code.

Martin Fowler calls this anti-pattern because it misses the point of OOP.

**Rich Domain Model — fix:**

Behavior lives with data:
\\\`\\\`\\\`ts
class Order {
  #items: OrderItem[] = [];
  addItem(product: Product, qty: number) {
    // validation + state update HERE
  }
  submit() { /* HERE */ }
  total(): Money { /* HERE */ }
}

// Service orchestrates — doesn't duplicate rules
class OrderService {
  constructor(private repo: OrderRepository, private emailer: EmailService) {}

  async createOrder(dto: CreateOrderDto): Promise<OrderResponseDto> {
    const order = new Order(uuid());
    for (const item of dto.items) {
      const product = await this.productRepo.find(item.productId);
      order.addItem(product, item.qty);  // rules inside addItem
    }
    order.submit();  // rules inside submit
    await this.repo.save(order);
    await this.emailer.send(order);
    return this.toResponseDto(order);
  }

  private toResponseDto(o: Order): OrderResponseDto { ... }
}
\\\`\\\`\\\`

**Why keep DTO ≠ Domain:**

**1. API shape ≠ internal shape:**

Internal Order has many fields: audit, soft-delete flag, encrypted payment id. API doesn't need all.

\\\`\\\`\\\`ts
class Order {
  // internal
  private paymentToken: string;
  private internalRiskScore: number;
  deletedAt?: Date;
}

interface OrderResponseDto {
  // only public fields
  id, items, total, status, createdAt
}
\\\`\\\`\\\`

Leaking internal fields = security + versioning issues.

**2. Decouple API changes from domain changes:**

Rename internal field? API stable (mapper layer).
Change API version? Domain unchanged.

**3. Validation separation:**

DTO validation: format (email syntax, non-empty).
Domain validation: invariants (can't modify after submit).

Both layers needed.

**Mapping between DTO ↔ Domain:**

Manual:
\\\`\\\`\\\`ts
function toResponseDto(order: Order): OrderResponseDto {
  return {
    id: order.id,
    total: order.total().amount,
    items: order.items.map(i => ({ productId: i.productId, qty: i.qty })),
    createdAt: order.createdAt.toISOString(),
  };
}

function fromCreateDto(dto: CreateOrderDto): Order {
  const order = new Order(uuid());
  for (const item of dto.items) {
    order.addItem(...);
  }
  return order;
}
\\\`\\\`\\\`

Libraries (Java: MapStruct; JS: class-transformer) automate.

**When anemic is OK:**

CRUD-heavy apps with simple rules — anemic may suffice. Admin dashboards, basic data entry.

But growth into complex rules → anemic grows pain.

**Rich model scope — don't over-apply:**

Pure data transfer ↔ domain rules:
- DTO for API/DB boundary.
- Rich model for complex business logic.
- Value objects (Money, Address) — small immutable rich objects.

Simple entity (just name + id)? Lightweight class fine — no need to force behavior.

**Interview answer:**
"DTO pure data carrier for boundaries (API request/response, between layers) — fields only, no logic, serializable. Domain model encapsulates business rules — invariants, validations, operations. Anemic domain model anti-pattern me model just data bag + saara logic service me scatter → rules multiple services me spread, invariants bypass possible, grep-across-services to find all rules. Rich domain model behavior + data together: Order.addItem() me validation + state update. Service orchestrates, doesn't duplicate rules. DTO ≠ Domain reasons: API shape ≠ internal (internal fields leak hoke security/versioning issues), decouple API change from domain change, validation separation (DTO format, domain invariants). Mapping manual ya libraries (class-transformer). Simple CRUD me anemic ok, but complex rules me pain — Martin Fowler anti-pattern bola. Value objects (Money, Address) small immutable rich objects for safety."`,
    example: `// Full example — Order with DTO + rich domain + mapping
// Domain
class Money {
  constructor(private cents: number, private currency: string) {}
  add(other: Money): Money {
    if (this.currency !== other.currency) throw new Error('currency mismatch');
    return new Money(this.cents + other.cents, this.currency);
  }
  get amount() { return this.cents / 100; }
  toJSON() { return { amount: this.amount, currency: this.currency }; }
}

class Order {
  #items: Array<{ product: Product; qty: number }> = [];
  #status: 'draft' | 'submitted' | 'paid' = 'draft';

  constructor(public readonly id: string, public readonly customerId: string) {}

  addItem(product: Product, qty: number) {
    if (this.#status !== 'draft') throw new Error('locked');
    if (qty <= 0) throw new Error('qty must be positive');
    this.#items.push({ product, qty });
  }

  submit() {
    if (this.#items.length === 0) throw new Error('empty');
    this.#status = 'submitted';
  }

  total(): Money {
    return this.#items.reduce(
      (sum, i) => sum.add(new Money(i.product.priceCents * i.qty, 'INR')),
      new Money(0, 'INR')
    );
  }

  get items() { return [...this.#items]; }
  get status() { return this.#status; }
}

// DTOs
interface CreateOrderDto { customerId: string; items: { productId: string; qty: number }[]; }
interface OrderResponseDto { id: string; status: string; total: number; items: any[]; }

// Mapper
function toResponseDto(o: Order): OrderResponseDto {
  return {
    id: o.id,
    status: o.status,
    total: o.total().amount,
    items: o.items.map(i => ({ productId: i.product.id, qty: i.qty })),
  };
}

// Service — orchestrates, doesn't duplicate rules
class OrderService {
  constructor(private repo: OrderRepository, private productRepo: ProductRepository) {}

  async create(dto: CreateOrderDto): Promise<OrderResponseDto> {
    const order = new Order(uuid(), dto.customerId);
    for (const i of dto.items) {
      const product = await this.productRepo.find(i.productId);
      order.addItem(product, i.qty);
    }
    order.submit();
    await this.repo.save(order);
    return toResponseDto(order);
  }
}`,
  },

  {
    question: "Singleton pattern — ensure one instance, global access",
    difficulty: 'Medium',
    answer: `Singleton restricts a class to a single instance with a global access point. Classic use: configuration readers, logger, database connection pool, thread pool. Implementation: private constructor (can't \`new\` externally), static instance field, static getInstance() method that lazy-creates on first call. **Pitfalls:** hidden global state (acts like global variable), hard to test (can't easily mock, state leaks across tests), concurrency issues during initialization in multi-threaded languages, tight coupling (callers depend on concrete Singleton). **Alternatives:** dependency injection (inject a single instance from a container), module pattern in JS (ES modules are singletons by default), or just use a regular class and manage lifecycle explicitly. Use Singleton sparingly — overused in beginner code; often DI + container is cleaner.`,
    hinglish: `Singleton classic pattern — ek class ki ek hi instance globally accessible. Simple lagta hai, lekin pitfalls real.

**Basic Singleton (JS):**

\\\`\\\`\\\`js
class Database {
  static #instance = null;

  constructor() {
    if (Database.#instance) {
      throw new Error('use getInstance()');
    }
    this.connection = this.#connect();
  }

  static getInstance() {
    if (!Database.#instance) {
      Database.#instance = new Database();
    }
    return Database.#instance;
  }

  #connect() { /* expensive setup */ }

  query(sql) { /* ... */ }
}

// Usage:
const db1 = Database.getInstance();
const db2 = Database.getInstance();
console.log(db1 === db2);  // true
\\\`\\\`\\\`

Private constructor via check; lazy init on first getInstance().

**Alternative — ES module singleton (JS idiomatic):**

\\\`\\\`\\\`js
// db.js
let connection = null;

export function getDb() {
  if (!connection) connection = createConnection();
  return connection;
}
\\\`\\\`\\\`

ES modules evaluate once — natural singleton. Cleaner than class gymnastics.

**TypeScript version:**

\\\`\\\`\\\`ts
class ConfigReader {
  private static instance: ConfigReader;
  private config: Record<string, string>;

  private constructor() {
    this.config = loadFromEnv();
  }

  static getInstance(): ConfigReader {
    if (!ConfigReader.instance) {
      ConfigReader.instance = new ConfigReader();
    }
    return ConfigReader.instance;
  }

  get(key: string): string | undefined {
    return this.config[key];
  }
}
\\\`\\\`\\\`

**When appropriate:**

1. **Truly one logical instance:**
App-wide config, logger, connection pool.

2. **Expensive to create:**
Create once, reuse (DB pool).

3. **Shared resource managed centrally:**
Metrics collector, event bus.

**Pitfalls:**

**1. Hidden global state:**

\\\`\\\`\\\`js
function processOrder(order) {
  Database.getInstance().save(order);  // dependency hidden in function body
  Logger.getInstance().info('saved');
}
\\\`\\\`\\\`

Function signature doesn't reveal deps. Readability + testability suffer.

**2. Hard to test:**

\\\`\\\`\\\`js
// Can't easily swap:
test('order save', () => {
  // How to use mock DB? Singleton holds real one.
});
\\\`\\\`\\\`

Solutions (ugly):
- Reset singleton between tests (polluted state).
- Static setInstance() method (breaks encapsulation).

Better: inject dependency.

**3. State leaks across tests:**

Test 1 modifies singleton state, test 2 sees it. Flaky tests.

**4. Threading issues (Java/C#, not JS):**

Two threads call getInstance() simultaneously before instance exists → two instances created. Fix: double-checked locking, static initializer.

**5. Subclassing issues:**

Singleton with inheritance confusing. Usually banned in practice.

**6. Lifecycle issues:**

When does Singleton die? Program end. What about tests needing fresh instance? Messy.

**7. God object risk:**

Singleton tempting dumping ground. "Make it a Singleton so everyone can access" → bloats.

**DI as alternative:**

\\\`\\\`\\\`js
// Instead of Database.getInstance() everywhere:
class OrderService {
  constructor(db, logger) {
    this.db = db;
    this.logger = logger;
  }
  save(order) {
    this.db.save(order);
    this.logger.info('saved');
  }
}

// Wiring at startup — one DB, one logger:
const db = new Database();
const logger = new Logger();
const orderService = new OrderService(db, logger);

// Test:
const testService = new OrderService(mockDb, mockLogger);
\\\`\\\`\\\`

One instance maintained by DI container (or manual wiring). Benefits of singleton (one instance) + benefits of DI (explicit deps, testable).

**Thread-safe Singleton (Java/C# style for reference):**

Double-checked locking:
\\\`\\\`\\\`java
public class Singleton {
  private static volatile Singleton instance;
  private Singleton() {}
  public static Singleton getInstance() {
    if (instance == null) {
      synchronized (Singleton.class) {
        if (instance == null) {
          instance = new Singleton();
        }
      }
    }
    return instance;
  }
}
\\\`\\\`\\\`

Or eager init:
\\\`\\\`\\\`java
public class Singleton {
  private static final Singleton INSTANCE = new Singleton();
  public static Singleton getInstance() { return INSTANCE; }
}
\\\`\\\`\\\`

JS single-threaded — these concerns don't apply.

**Singleton variants:**

**Multi-ton:**
Map of keyed singletons.
\\\`\\\`\\\`js
class ConnectionPool {
  static #pools = new Map();
  static get(dbName) {
    if (!ConnectionPool.#pools.has(dbName)) {
      ConnectionPool.#pools.set(dbName, new ConnectionPool(dbName));
    }
    return ConnectionPool.#pools.get(dbName);
  }
}
\\\`\\\`\\\`

**Monostate:**
All instances share static state. "Looks like regular class" but behaves like singleton.

**Modern verdict:**

In 2020s codebases: **DI preferred**. Singletons remain for:
- Framework-level utilities (Log4j).
- Entry points (main app).
- ES modules in JS/TS (free singleton).

Overuse of classic Singleton considered code smell.

**Interview answer:**
"Singleton ek class ka ek hi instance globally accessible — private constructor, static getInstance() lazy init. Classic use: config, logger, DB pool, thread pool. JS me ES module itself singleton (evaluated once) — cleaner than class gymnastics. Pitfalls: hidden global state (function signature me dependency nahi dikhti), hard to test (mock swap mushkil, state across tests leak), threading issues (Java me double-checked locking; JS single-threaded no issue), God object risk (dumping ground), lifecycle issues. Alternative dependency injection — one instance maintain in container, inject into consumers → explicit deps, testable, same benefit. Overuse considered code smell — DI preferred modern. Use sparingly: truly one logical instance + expensive creation."`,
    example: `// JS idiomatic — ES module singleton
// logger.js
let instance = null;

export function getLogger() {
  if (!instance) {
    instance = {
      logs: [],
      info(msg) { console.log('[INFO]', msg); this.logs.push(msg); },
      error(msg) { console.error('[ERROR]', msg); this.logs.push(msg); },
    };
  }
  return instance;
}

// anywhere:
import { getLogger } from './logger.js';
const log = getLogger();  // same instance everywhere

// Class-based
class ConnectionPool {
  static #instance = null;
  #connections = [];
  #maxSize = 10;

  constructor() {
    if (ConnectionPool.#instance) {
      throw new Error('use ConnectionPool.get()');
    }
  }

  static get() {
    if (!ConnectionPool.#instance) {
      ConnectionPool.#instance = Object.create(ConnectionPool.prototype);
      ConnectionPool.#instance.#connections = [];
      ConnectionPool.#instance.#maxSize = 10;
    }
    return ConnectionPool.#instance;
  }

  acquire() { /* lease a connection */ }
  release(conn) { /* return to pool */ }
}

// BETTER — inject explicitly (DI preferred):
class OrderService {
  constructor(pool) { this.pool = pool; }
  save(order) {
    const conn = this.pool.acquire();
    try { conn.query('INSERT ...'); }
    finally { this.pool.release(conn); }
  }
}

// Wire at app startup (one place):
const pool = ConnectionPool.get();
const orderService = new OrderService(pool);
// Test:
const testService = new OrderService(mockPool);`,
  },
  {
    question: "Factory + Builder patterns — centralize object creation",
    difficulty: 'Medium',
    answer: `**Factory** centralizes object creation, hiding concrete classes from callers. Variations: **Simple Factory** (static method returns one of several types based on input), **Factory Method** (subclass decides which class to instantiate), **Abstract Factory** (creates families of related objects). Use when construction is complex, type depends on config/input, or you want to swap implementations. **Builder** constructs complex objects step-by-step with many optional parameters, avoiding telescoping constructors. Returns the built object only when \`build()\` called; allows validation at build time, named-like parameter chaining, and immutability of the result. Choose Builder for objects with 5+ optional fields; choose Factory to encapsulate "which class to create" logic.`,
    hinglish: `Factory aur Builder dono creational patterns — object creation ko encapsulate karte hain, lekin different problems solve karte hain.

**Factory Pattern — "which class?":**

**Simple Factory:**
\\\`\\\`\\\`js
class NotificationFactory {
  static create(type) {
    switch (type) {
      case 'email': return new EmailNotifier();
      case 'sms': return new SMSNotifier();
      case 'push': return new PushNotifier();
      default: throw new Error(\\\`unknown: \\\${type}\\\`);
    }
  }
}

const n = NotificationFactory.create('email');
n.send('user@example.com', 'hi');
\\\`\\\`\\\`

Caller doesn't know EmailNotifier class exists — just asks factory for 'email' notifier.

**Factory Method — subclass decides:**

\\\`\\\`\\\`js
class Dialog {
  render() {
    const button = this.createButton();  // factory method
    button.render();
  }
  createButton() {  // override in subclass
    throw new Error('abstract');
  }
}

class WindowsDialog extends Dialog {
  createButton() { return new WindowsButton(); }
}
class MacDialog extends Dialog {
  createButton() { return new MacButton(); }
}
\\\`\\\`\\\`

Parent calls factory method, subclass provides implementation.

**Abstract Factory — family of related objects:**

\\\`\\\`\\\`js
class UIFactory {
  createButton() { throw new Error('abstract'); }
  createTextbox() { throw new Error('abstract'); }
  createCheckbox() { throw new Error('abstract'); }
}

class WindowsUIFactory extends UIFactory {
  createButton() { return new WindowsButton(); }
  createTextbox() { return new WindowsTextbox(); }
  createCheckbox() { return new WindowsCheckbox(); }
}

class MacUIFactory extends UIFactory {
  createButton() { return new MacButton(); }
  createTextbox() { return new MacTextbox(); }
  createCheckbox() { return new MacCheckbox(); }
}
\\\`\\\`\\\`

Theme-switching UI.

**When to use Factory:**

1. **Hide concrete class from caller:**
Library exposes factory; concrete types stay private.

2. **Type depends on config:**
Based on env var, choose MySQL vs Postgres repo.

3. **Complex construction:**
Multiple setup steps hidden behind \\\`create()\\\`.

4. **Decouple creation from usage:**
If class choice changes, only factory changes.

**Builder Pattern — "many optional fields":**

Problem — telescoping constructors:
\\\`\\\`\\\`js
class Pizza {
  constructor(size, cheese, mushrooms, olives, pepperoni, onions, extraCheese, thinCrust) {
    // 8 params, order matters, many optional
  }
}

new Pizza('large', true, false, true, false, true, false, true);  // unreadable
\\\`\\\`\\\`

**Builder solution:**

\\\`\\\`\\\`js
class PizzaBuilder {
  #config = {
    size: 'medium',
    toppings: [],
    thinCrust: false,
    extraCheese: false,
  };

  size(s) { this.#config.size = s; return this; }  // return this for chaining
  addTopping(t) { this.#config.toppings.push(t); return this; }
  thinCrust() { this.#config.thinCrust = true; return this; }
  extraCheese() { this.#config.extraCheese = true; return this; }

  build() {
    this.#validate();
    return new Pizza(this.#config);
  }

  #validate() {
    if (!['small', 'medium', 'large'].includes(this.#config.size)) {
      throw new Error('invalid size');
    }
    if (this.#config.toppings.length === 0) {
      throw new Error('at least one topping');
    }
  }
}

// Usage:
const pizza = new PizzaBuilder()
  .size('large')
  .addTopping('cheese')
  .addTopping('olives')
  .thinCrust()
  .build();
\\\`\\\`\\\`

Readable, validation at build(), order flexible.

**Advanced Builder — immutable result:**

\\\`\\\`\\\`js
class HttpRequest {
  constructor(config) {
    this.url = config.url;
    this.method = config.method;
    this.headers = Object.freeze({ ...config.headers });
    this.body = config.body;
    this.timeout = config.timeout;
    Object.freeze(this);
  }
}

class HttpRequestBuilder {
  #config = { method: 'GET', headers: {}, timeout: 30000 };

  url(u) { this.#config.url = u; return this; }
  method(m) { this.#config.method = m; return this; }
  header(key, value) { this.#config.headers[key] = value; return this; }
  body(b) { this.#config.body = b; return this; }
  timeout(ms) { this.#config.timeout = ms; return this; }

  build() {
    if (!this.#config.url) throw new Error('url required');
    return new HttpRequest(this.#config);
  }
}

const req = new HttpRequestBuilder()
  .url('https://api.com/users')
  .method('POST')
  .header('Auth', 'Bearer xyz')
  .body({ name: 'Rahul' })
  .build();
\\\`\\\`\\\`

**Alternative — options object (JS idiomatic):**

\\\`\\\`\\\`js
class Pizza {
  constructor({ size = 'medium', toppings = [], thinCrust = false } = {}) {
    if (!toppings.length) throw new Error('need toppings');
    this.size = size;
    this.toppings = toppings;
    this.thinCrust = thinCrust;
  }
}

new Pizza({
  size: 'large',
  toppings: ['cheese', 'olives'],
  thinCrust: true,
});
\\\`\\\`\\\`

JS/TS me often simpler than full Builder. Builder worth it when:
- Complex validation.
- Immutable result.
- Step-by-step construction (fluent interface).
- Many-step workflow.

**Factory vs Builder:**

| Need | Pattern |
|------|---------|
| Which class to create? | Factory |
| How to configure a complex single object? | Builder |
| Hide concrete type behind interface | Factory |
| Avoid telescoping constructors | Builder |
| Family of related types | Abstract Factory |

They can combine: factory returns a builder.

**Factory in real libraries:**

- \\\`new Date()\\\`, \\\`Date.now()\\\`, \\\`Date.parse()\\\` — factory methods.
- \\\`Array.from()\\\`, \\\`Array.of()\\\` — factory methods.
- React createElement → factory.

**Builder in real libraries:**

- jQuery chaining (fluent).
- Lodash _.chain.
- SQL query builders (Knex: \\\`db('users').where({...}).select()\\\`).
- React Testing Library screen.get... (fluent-ish).

**Interview answer:**
"Factory centralizes object creation, hide concrete class from caller. Simple factory switch-based return type; Factory Method parent calls abstract method, subclass implements; Abstract Factory family of related objects (WindowsUIFactory, MacUIFactory). Use karo: complex construction, type depends on config, decouple creation from usage. Builder complex objects with many optional fields construct karo step-by-step — telescoping constructor avoid. Methods return \\\`this\\\` for chaining, build() me validation + return final object. Advanced: immutable result via Object.freeze. JS me alternative: options object destructuring often simpler; Builder worth jab complex validation, immutable result, fluent step-by-step chahiye. Factory 'which class', Builder 'how to configure one complex object'. Combine possible: factory returns builder. Real: Date.parse factory, Knex query builder, React createElement factory."`,
    example: `// Factory + Builder combined — form builder
class FormField {
  constructor(config) {
    this.name = config.name;
    this.type = config.type;
    this.label = config.label;
    this.required = config.required;
    this.validators = config.validators || [];
    Object.freeze(this);
  }
}

class FormFieldBuilder {
  #config = { required: false, validators: [] };

  name(n) { this.#config.name = n; return this; }
  type(t) { this.#config.type = t; return this; }
  label(l) { this.#config.label = l; return this; }
  required() { this.#config.required = true; return this; }
  validator(fn) { this.#config.validators.push(fn); return this; }

  build() {
    if (!this.#config.name) throw new Error('name required');
    if (!this.#config.type) throw new Error('type required');
    return new FormField(this.#config);
  }
}

// Factory selects which builder preset to use:
class FormFieldFactory {
  static email(name) {
    return new FormFieldBuilder()
      .name(name)
      .type('email')
      .label('Email')
      .required()
      .validator(v => /^[^@]+@[^@]+$/.test(v));
  }

  static password(name) {
    return new FormFieldBuilder()
      .name(name)
      .type('password')
      .label('Password')
      .required()
      .validator(v => v.length >= 8);
  }

  static age(name) {
    return new FormFieldBuilder()
      .name(name)
      .type('number')
      .label('Age')
      .validator(v => v >= 18 && v <= 120);
  }
}

const email = FormFieldFactory.email('user_email').build();
const password = FormFieldFactory.password('user_pass').build();
const age = FormFieldFactory.age('user_age').validator(v => v !== 69).build();`,
  },
  {
    question: "Strategy pattern — swap algorithms at runtime",
    difficulty: 'Medium',
    answer: `Strategy encapsulates interchangeable behaviors behind a common interface so they can be swapped at runtime. The context class holds a reference to a Strategy interface and delegates work to it; different implementations provide different algorithms. Classic use: sorting algorithms, discount calculators, compression strategies, payment processors, pricing rules. Benefits: new algorithm → new class, no modification of context (OCP); runtime flexibility (change behavior without new object); eliminates big if/else or switch chains. In JS/TS, a strategy is often just a function passed as a parameter — simpler than a full class hierarchy. Strategy differs from State pattern (which also swaps behavior but reflects an object's internal state changes, not a chosen algorithm).`,
    hinglish: `Strategy — ek behavior ki multiple implementations, runtime pe swap. Simple + powerful pattern.

**Problem — if/else chain:**

\\\`\\\`\\\`js
class Order {
  calculateShipping(type) {
    if (type === 'standard') return this.weight * 5;
    if (type === 'express') return this.weight * 10 + 100;
    if (type === 'international') return this.weight * 25 + 500;
    // new shipping → edit this method (violates OCP)
  }
}
\\\`\\\`\\\`

Add overnight shipping → modify Order class. Tight coupling, hard to test independently.

**Strategy solution:**

\\\`\\\`\\\`js
// Strategy interface (conceptual)
class ShippingStrategy {
  calculate(weight) { throw new Error('abstract'); }
}

class StandardShipping extends ShippingStrategy {
  calculate(weight) { return weight * 5; }
}

class ExpressShipping extends ShippingStrategy {
  calculate(weight) { return weight * 10 + 100; }
}

class InternationalShipping extends ShippingStrategy {
  calculate(weight) { return weight * 25 + 500; }
}

// Context — delegates to strategy
class Order {
  constructor(weight, shippingStrategy) {
    this.weight = weight;
    this.shippingStrategy = shippingStrategy;
  }
  calculateShipping() {
    return this.shippingStrategy.calculate(this.weight);
  }
}

// Usage:
const order = new Order(5, new ExpressShipping());
order.calculateShipping();  // 150

// Switch strategy at runtime:
order.shippingStrategy = new InternationalShipping();
order.calculateShipping();  // 625

// New strategy: just add class, no edit to Order
class OvernightShipping extends ShippingStrategy {
  calculate(weight) { return weight * 50 + 2000; }
}
\\\`\\\`\\\`

**JS idiomatic — function as strategy:**

\\\`\\\`\\\`js
const shippingStrategies = {
  standard: (weight) => weight * 5,
  express: (weight) => weight * 10 + 100,
  international: (weight) => weight * 25 + 500,
  overnight: (weight) => weight * 50 + 2000,
};

class Order {
  constructor(weight, strategyName) {
    this.weight = weight;
    this.strategy = shippingStrategies[strategyName];
  }
  calculateShipping() {
    return this.strategy(this.weight);
  }
}
\\\`\\\`\\\`

JS functions are first-class — full class hierarchy overkill for simple strategies.

**Classic example — sorting:**

\\\`\\\`\\\`js
class SortContext {
  constructor(strategy) {
    this.strategy = strategy;
  }
  sort(items) {
    return this.strategy(items);
  }
}

const sorters = {
  byName: items => items.slice().sort((a, b) => a.name.localeCompare(b.name)),
  byPrice: items => items.slice().sort((a, b) => a.price - b.price),
  byDate: items => items.slice().sort((a, b) => b.date - a.date),
};

const products = [...];
const sorter = new SortContext(sorters.byPrice);
const sorted = sorter.sort(products);
\\\`\\\`\\\`

Native \\\`.sort(comparator)\\\` itself takes strategy function.

**Payment strategy:**

\\\`\\\`\\\`js
class PaymentStrategy {
  pay(amount) { throw new Error('abstract'); }
}

class CreditCardPayment extends PaymentStrategy {
  constructor(cardNumber, cvv) {
    super();
    this.cardNumber = cardNumber;
    this.cvv = cvv;
  }
  pay(amount) {
    // charge via Stripe
    return stripe.charge(this.cardNumber, amount);
  }
}

class PayPalPayment extends PaymentStrategy {
  constructor(email) { super(); this.email = email; }
  pay(amount) { return paypal.charge(this.email, amount); }
}

class UPIPayment extends PaymentStrategy {
  constructor(upiId) { super(); this.upiId = upiId; }
  pay(amount) { return upi.charge(this.upiId, amount); }
}

// Context:
class Checkout {
  constructor(paymentStrategy) {
    this.payment = paymentStrategy;
  }
  pay(amount) {
    return this.payment.pay(amount);
  }
}

const checkout = new Checkout(new CreditCardPayment('1234', '123'));
checkout.pay(500);
\\\`\\\`\\\`

**Compression strategy:**

\\\`\\\`\\\`js
class Compressor {
  constructor(strategy) { this.strategy = strategy; }
  compress(data) { return this.strategy.compress(data); }
  decompress(data) { return this.strategy.decompress(data); }
}

const gzipStrategy = {
  compress: (data) => zlib.gzipSync(data),
  decompress: (data) => zlib.gunzipSync(data),
};

const brotliStrategy = {
  compress: (data) => zlib.brotliCompressSync(data),
  decompress: (data) => zlib.brotliDecompressSync(data),
};
\\\`\\\`\\\`

**Strategy vs State pattern:**

| | Strategy | State |
|-|---------|-------|
| Why swap | Different algorithms for same task | Object's internal state changed |
| Who decides | Caller | Context itself |
| Example | Sorting (choice of algo) | Order (Draft → Paid → Shipped) |

**Strategy vs Template Method:**

| | Strategy | Template Method |
|-|---------|-----------------|
| Technique | Composition (inject strategy) | Inheritance (override steps) |
| Flexibility | Runtime swap | Compile-time (subclass) |
| Reuse | Strategy reusable across contexts | Tied to base class |

**React hooks ≈ strategy:**

\\\`\\\`\\\`jsx
function useAuth(authStrategy) {
  // authStrategy: { login, logout, getUser }
  const [user, setUser] = useState(null);
  const login = async (creds) => {
    const u = await authStrategy.login(creds);
    setUser(u);
  };
  // ...
}

// Different providers:
const localAuth = { login: ..., logout: ..., getUser: ... };
const googleAuth = { login: ..., logout: ..., getUser: ... };

useAuth(localAuth);  // or googleAuth
\\\`\\\`\\\`

**Benefits:**

- OCP: new behavior → new class/function, no context edit.
- Runtime switch: adapt behavior to user/config.
- Testability: mock strategy in tests.
- Eliminates big switch/if-else.
- Single responsibility: each strategy one concern.

**Drawbacks:**

- Extra classes/files.
- Caller must know which strategy to use.
- Overkill for simple one-off branches.

**Interview answer:**
"Strategy encapsulates interchangeable algorithms behind common interface, runtime swap. Classic: sorting, discount calculators, payment processors, compression. Problem: if/else chain violates OCP (new type → edit context). Solution: Strategy interface, concrete strategies (CreditCardPayment, PayPalPayment), context holds strategy reference + delegates. JS me often just function (first-class) — sorters = {byName: fn, byPrice: fn}, native .sort(comparator) itself takes strategy function. Benefits: OCP (new strategy without context change), runtime swap, testability (mock strategy), eliminates switch. Difference with State: Strategy caller decides (different algos for same task), State context decides (internal state changed). Difference with Template Method: Strategy composition (inject), Template inheritance (override steps). React hooks accepting strategy objects similar pattern."`,
    example: `// Discount strategy — OOP + functional
// Functional (JS idiomatic):
const discountStrategies = {
  none: (amount) => amount,
  percent: (pct) => (amount) => amount * (1 - pct / 100),
  flat: (off) => (amount) => Math.max(0, amount - off),
  bogo: (items) => {
    const sorted = [...items].sort((a, b) => b.price - a.price);
    return sorted.reduce((sum, item, i) => i % 2 === 0 ? sum + item.price : sum, 0);
  },
};

class Checkout {
  #items = [];
  #strategy;

  constructor(strategy = discountStrategies.none) {
    this.#strategy = strategy;
  }

  addItem(item) { this.#items.push(item); return this; }

  setDiscountStrategy(strategy) {
    this.#strategy = strategy;
    return this;
  }

  total() {
    const subtotal = this.#items.reduce((s, i) => s + i.price, 0);
    return this.#strategy(subtotal, this.#items);
  }
}

// Usage:
const checkout = new Checkout()
  .addItem({ name: 'A', price: 100 })
  .addItem({ name: 'B', price: 200 });

console.log(checkout.total());  // 300

checkout.setDiscountStrategy(discountStrategies.percent(10));
console.log(checkout.total());  // 270

checkout.setDiscountStrategy(discountStrategies.flat(50));
console.log(checkout.total());  // 250

// Add new strategy anytime:
const studentDiscount = (amount) => amount * 0.5;
checkout.setDiscountStrategy(studentDiscount);
console.log(checkout.total());  // 150`,
  },
  {
    question: "Observer (Pub/Sub) pattern — notify subscribers of events",
    difficulty: 'Hard',
    answer: `Observer defines a one-to-many dependency: when one object (Subject) changes state, all its dependents (Observers) are notified automatically. Classic implementation: Subject maintains a list of Observer references; emit() loops and calls each observer's update method. Pub/Sub is a variant where a central event bus mediates between publishers and subscribers who don't know about each other. Use cases: UI event listeners, domain events (OrderPlaced, UserRegistered), reactive state (RxJS, React useState + subscribers), notifications, logging. Benefits: loose coupling between emitters and receivers; many subscribers can react independently. Drawbacks: harder to debug (implicit flow), memory leaks if observers aren't unsubscribed, order-of-notification issues.`,
    hinglish: `Observer / Pub-Sub — event-driven architecture ka foundation. Reactive programming, event buses, UI event listeners sab isi se.

**Observer Pattern (direct Subject ↔ Observer):**

\\\`\\\`\\\`js
class Subject {
  #observers = [];

  subscribe(observer) {
    this.#observers.push(observer);
    return () => this.unsubscribe(observer);  // return unsubscribe fn
  }

  unsubscribe(observer) {
    this.#observers = this.#observers.filter(o => o !== observer);
  }

  notify(data) {
    for (const o of this.#observers) {
      o.update(data);
    }
  }
}

class Observer {
  constructor(name) { this.name = name; }
  update(data) {
    console.log(\\\`\\\${this.name} received:\\\`, data);
  }
}

// Usage:
const subject = new Subject();
const obs1 = new Observer('Alice');
const obs2 = new Observer('Bob');

subject.subscribe(obs1);
const unsub = subject.subscribe(obs2);

subject.notify({ price: 100 });
// Alice received: { price: 100 }
// Bob received: { price: 100 }

unsub();
subject.notify({ price: 200 });
// Only Alice
\\\`\\\`\\\`

**Pub/Sub (event bus — mediator):**

\\\`\\\`\\\`js
class EventBus {
  #handlers = new Map();

  on(event, handler) {
    if (!this.#handlers.has(event)) this.#handlers.set(event, []);
    this.#handlers.get(event).push(handler);
    return () => this.off(event, handler);
  }

  off(event, handler) {
    const list = this.#handlers.get(event);
    if (!list) return;
    this.#handlers.set(event, list.filter(h => h !== handler));
  }

  emit(event, ...args) {
    const list = this.#handlers.get(event);
    if (!list) return;
    for (const h of list) {
      try { h(...args); } catch (e) { console.error('handler failed', e); }
    }
  }
}

const bus = new EventBus();

bus.on('order.placed', (order) => console.log('Email:', order.id));
bus.on('order.placed', (order) => console.log('Analytics:', order.id));
bus.on('user.registered', (user) => console.log('Welcome:', user.email));

bus.emit('order.placed', { id: 'O123' });
// Email: O123
// Analytics: O123
\\\`\\\`\\\`

Publishers + subscribers don't know each other. Bus mediates. Loose coupling.

**Real examples:**

**Node.js EventEmitter:**
\\\`\\\`\\\`js
const EventEmitter = require('events');
const emitter = new EventEmitter();

emitter.on('data', (d) => console.log('got', d));
emitter.emit('data', 42);
\\\`\\\`\\\`

Built-in Pub/Sub in Node.

**DOM events:**
\\\`\\\`\\\`js
button.addEventListener('click', () => console.log('clicked'));
button.dispatchEvent(new CustomEvent('customThing', { detail: {...} }));
\\\`\\\`\\\`

**React — essentially Observer:**
\\\`\\\`\\\`jsx
const [count, setCount] = useState(0);
// useState subscribers (components) re-render on change
\\\`\\\`\\\`

React internals maintain subscription list; setState notifies subscribed components.

**RxJS Observable:**
\\\`\\\`\\\`js
const click$ = fromEvent(button, 'click');
click$.subscribe(() => console.log('clicked'));
click$.pipe(map(e => e.clientX)).subscribe(x => console.log('x:', x));
\\\`\\\`\\\`

Observable stream + multiple observers.

**Domain events — DDD style:**

\\\`\\\`\\\`js
class Order {
  #events = [];
  place() {
    // ...
    this.#events.push({ type: 'OrderPlaced', orderId: this.id, ts: Date.now() });
  }
  pullEvents() {
    const e = [...this.#events];
    this.#events = [];
    return e;
  }
}

// In service:
const order = new Order(...);
order.place();
const events = order.pullEvents();
for (const e of events) {
  bus.emit(e.type, e);
}
\\\`\\\`\\\`

Decouple: Order doesn't call EmailService directly; emits event, subscribers handle.

**Benefits:**

1. **Loose coupling:**
Order doesn't know about Email, Analytics. New subscriber → add handler, no code change to Order.

2. **One-to-many:**
Single event, many actions (email, analytics, log, fulfillment).

3. **Dynamic subscription:**
Subscribe/unsubscribe at runtime.

4. **Event-driven architecture:**
Microservices, UI, reactive streams.

**Drawbacks:**

**1. Hidden flow:**
Where does event go? Trace mushkil without good tooling. Logs essential.

**2. Memory leaks:**
Forgot to unsubscribe → observer holds reference → GC blocked.

\\\`\\\`\\\`js
useEffect(() => {
  const unsub = subject.subscribe(handler);
  return () => unsub();  // cleanup — critical in React
}, []);
\\\`\\\`\\\`

**3. Order-dependent:**
Handler 1 modifies data, handler 2 reads. Subscription order matters → fragile.

**4. Error handling:**
One handler throws, others may skip. Wrap in try-catch or use error-isolated bus.

**5. Testing:**
Must assert side effects (did email get sent?) — more complex than pure function tests.

**Async event handling:**

\\\`\\\`\\\`js
class AsyncEventBus {
  async emit(event, ...args) {
    const list = this.handlers.get(event) || [];
    await Promise.all(list.map(h => Promise.resolve(h(...args)).catch(console.error)));
  }
}
\\\`\\\`\\\`

Parallel async handlers.

**Patterns on top:**

**Event sourcing:**
Store all events; derive state by replaying.

**CQRS:**
Command changes state + emits event; Query reads projection.

**Saga:**
Long-running process listens to events across services.

**Interview answer:**
"Observer defines one-to-many dependency — Subject state change pe all Observers notify. Direct version: Subject maintains observers list, notify loops + calls update. Pub/Sub variant: central event bus mediates — publishers + subscribers don't know each other. JS me Node.js EventEmitter built-in, DOM events, React useState internally observer, RxJS Observable streams. Use cases: UI events, domain events (OrderPlaced), notifications, reactive state, microservices event-driven. Benefits: loose coupling (Order doesn't know Email/Analytics — just emits event), one-to-many (single emit, many reactions), dynamic sub/unsub, scales to event-driven architecture. Drawbacks: hidden flow (debug tough without tooling), memory leaks if forgot unsubscribe (critical in React useEffect cleanup), order-dependent handlers fragile, error in one handler can affect others — try-catch wrap. Patterns built on: event sourcing (store events, replay state), CQRS, Saga."`,
    example: `// Full pub/sub bus + typed events
class EventBus {
  #handlers = new Map();

  on(event, handler) {
    if (!this.#handlers.has(event)) this.#handlers.set(event, new Set());
    this.#handlers.get(event).add(handler);
    return () => this.#handlers.get(event)?.delete(handler);
  }

  once(event, handler) {
    const unsub = this.on(event, (...args) => {
      unsub();
      handler(...args);
    });
    return unsub;
  }

  emit(event, data) {
    const handlers = this.#handlers.get(event);
    if (!handlers) return;
    for (const h of handlers) {
      try { h(data); } catch (e) { console.error(\`handler for \${event} failed\`, e); }
    }
  }

  clear(event) {
    if (event) this.#handlers.delete(event);
    else this.#handlers.clear();
  }
}

// Domain usage:
const bus = new EventBus();

// Order service emits
class OrderService {
  constructor(bus, repo) { this.bus = bus; this.repo = repo; }
  async place(order) {
    await this.repo.save(order);
    this.bus.emit('order.placed', order);
  }
}

// Subscribers — totally decoupled from OrderService
bus.on('order.placed', (order) => emailService.sendConfirmation(order));
bus.on('order.placed', (order) => analytics.track('order_placed', order));
bus.on('order.placed', (order) => inventoryService.decrement(order.items));

const inventoryUnsub = bus.on('order.placed', ...);
// later:
inventoryUnsub();  // stop listening`,
  },
  {
    question: "Decorator + Adapter patterns — wrap for new behavior or compatibility",
    difficulty: 'Medium',
    answer: `**Decorator** adds behavior to an object at runtime by wrapping it — the wrapper implements the same interface, delegates to the wrapped object, and adds extra work before/after. Benefits: dynamic composition (combine wrappers), avoid subclass explosion, follows OCP. Use for cross-cutting concerns: caching, logging, retry, auth, timing. **Adapter** converts one interface to another so classes with incompatible interfaces can work together. The adapter implements the target interface and delegates to the adaptee, translating calls. Use when integrating a third-party library, migrating from legacy API, or adapting different protocols (HTTP ↔ gRPC). Decorator adds behavior; Adapter translates interfaces — same structural technique (wrap + delegate), different intent.`,
    hinglish: `Decorator aur Adapter dono structural patterns — object ko wrap karte hain, lekin alag reasons se.

**Decorator — add behavior without subclassing:**

Problem — subclass explosion:
\\\`\\\`\\\`
Coffee → CoffeeWithMilk, CoffeeWithSugar, CoffeeWithMilkAndSugar, CoffeeWithMilkAndSugarAndCream...
\\\`\\\`\\\`

2^n combinations → unmanageable.

**Decorator solution:**

\\\`\\\`\\\`js
class Coffee {
  cost() { return 50; }
  description() { return 'Coffee'; }
}

class CoffeeDecorator {
  constructor(coffee) { this.coffee = coffee; }
  cost() { return this.coffee.cost(); }
  description() { return this.coffee.description(); }
}

class MilkDecorator extends CoffeeDecorator {
  cost() { return this.coffee.cost() + 20; }
  description() { return this.coffee.description() + ', milk'; }
}

class SugarDecorator extends CoffeeDecorator {
  cost() { return this.coffee.cost() + 10; }
  description() { return this.coffee.description() + ', sugar'; }
}

class WhippedCreamDecorator extends CoffeeDecorator {
  cost() { return this.coffee.cost() + 30; }
  description() { return this.coffee.description() + ', whipped cream'; }
}

// Compose dynamically:
let coffee = new Coffee();
coffee = new MilkDecorator(coffee);
coffee = new SugarDecorator(coffee);
coffee = new WhippedCreamDecorator(coffee);

console.log(coffee.description());  // Coffee, milk, sugar, whipped cream
console.log(coffee.cost());  // 110
\\\`\\\`\\\`

Each decorator wraps previous. Call chain cascades.

**Real example — function decorator (JS idiomatic):**

Higher-order function:
\\\`\\\`\\\`js
function withLogging(fn) {
  return function(...args) {
    console.log(\\\`calling \\\${fn.name} with\\\`, args);
    const result = fn.apply(this, args);
    console.log(\\\`\\\${fn.name} returned\\\`, result);
    return result;
  };
}

function withRetry(fn, maxAttempts = 3) {
  return async function(...args) {
    let attempt = 0;
    while (attempt < maxAttempts) {
      try {
        return await fn.apply(this, args);
      } catch (e) {
        attempt++;
        if (attempt >= maxAttempts) throw e;
        await delay(100 * 2 ** attempt);  // backoff
      }
    }
  };
}

function withCache(fn) {
  const cache = new Map();
  return function(...args) {
    const key = JSON.stringify(args);
    if (cache.has(key)) return cache.get(key);
    const result = fn.apply(this, args);
    cache.set(key, result);
    return result;
  };
}

// Compose:
const fetchUser = async (id) => { /* API call */ };
const smartFetch = withLogging(withRetry(withCache(fetchUser)));
\\\`\\\`\\\`

Each wrapper adds one concern — orthogonal + composable.

**TypeScript class decorators (experimental):**
\\\`\\\`\\\`ts
function Logger(originalClass: any) {
  return class extends originalClass {
    log(msg: string) { console.log(\\\`[\\\${originalClass.name}]\\\`, msg); }
  };
}

@Logger
class MyService { ... }
\\\`\\\`\\\`

**Decorator vs inheritance:**

| | Inheritance | Decorator |
|-|-------------|-----------|
| Composition | Compile-time | Runtime |
| Combinations | Subclass per combo | Compose at runtime |
| Fragile base class | Risk | No |
| Multiple traits | Hard (single inh) | Easy (stack) |

**Adapter — make incompatible interfaces work:**

Scenario — third-party library has different interface than your code expects.

**Target (what your code expects):**
\\\`\\\`\\\`js
class PaymentGateway {
  charge(amount, cardNumber) { throw new Error('abstract'); }
}
\\\`\\\`\\\`

**Adaptee (third-party library):**
\\\`\\\`\\\`js
// External library — different interface
class StripeClient {
  createCharge(amountInCents, source) { ... }  // different names, types
}
\\\`\\\`\\\`

Your code expects \\\`charge(amount, cardNumber)\\\`, library has \\\`createCharge(amountInCents, source)\\\`.

**Adapter:**
\\\`\\\`\\\`js
class StripeAdapter extends PaymentGateway {
  constructor(stripeClient) {
    super();
    this.stripe = stripeClient;
  }
  charge(amount, cardNumber) {
    const amountInCents = Math.round(amount * 100);
    const source = { number: cardNumber };  // translate
    return this.stripe.createCharge(amountInCents, source);
  }
}

// Usage — code uses PaymentGateway interface:
const gateway = new StripeAdapter(new StripeClient());
gateway.charge(500, '1234-5678');  // adapter translates
\\\`\\\`\\\`

Third-party changes? Only adapter changes. Can swap Stripe → Razorpay:
\\\`\\\`\\\`js
class RazorpayAdapter extends PaymentGateway {
  charge(amount, cardNumber) {
    return this.razorpay.processPayment({ amount, card: cardNumber });
  }
}
\\\`\\\`\\\`

**Real examples:**

**React class component → function with hooks:**
Legacy library has class component; you need function version. Adapter wraps.

**JSON ↔ XML:**
API takes XML, your code emits JSON → adapter translates.

**Logger adapter:**
\\\`\\\`\\\`js
class LogAdapter {
  constructor(externalLogger) { this.logger = externalLogger; }
  info(msg) { this.logger.log('INFO', msg); }  // your interface
  error(msg) { this.logger.log('ERROR', msg); }
  warn(msg) { this.logger.log('WARN', msg); }
}
\\\`\\\`\\\`

**Database adapters:**
\\\`\\\`\\\`js
class UserRepository {
  save(user) { throw new Error('abstract'); }
  findById(id) { throw new Error('abstract'); }
}

class MongoUserRepo extends UserRepository {
  constructor(mongoCollection) { super(); this.coll = mongoCollection; }
  save(user) { return this.coll.insertOne(user); }
  findById(id) { return this.coll.findOne({ _id: id }); }
}

class PostgresUserRepo extends UserRepository {
  constructor(pgPool) { super(); this.pool = pgPool; }
  save(user) { return this.pool.query('INSERT INTO users ...', [...]); }
  findById(id) { return this.pool.query('SELECT * FROM users WHERE id=$1', [id]); }
}
\\\`\\\`\\\`

Business logic depends on \\\`UserRepository\\\` interface. Swap DB → swap adapter.

**Decorator vs Adapter:**

| | Decorator | Adapter |
|-|-----------|---------|
| Purpose | Add behavior | Translate interface |
| Interface | Same as wrapped | Different from adaptee |
| Why | Extend | Compatibility |
| Dynamic | Stacks at runtime | Usually static per pair |

Same structural technique (wrap + delegate), different intent.

**Interview answer:**
"Decorator wraps object to add behavior without subclassing. Implements same interface, delegates to wrapped + adds extra. Avoids subclass explosion (CoffeeWithMilkAndSugar etc. combinatorial). JS idiomatic: higher-order functions withLogging(withRetry(withCache(fn))) — orthogonal concerns stackable. OCP: new behavior → new decorator, no modification. Use: cross-cutting concerns caching/logging/retry/auth/timing. TypeScript @Decorator syntax experimental. Adapter converts incompatible interfaces — target interface implement karta, adaptee ko wrap + translate calls. Use: third-party library integration, legacy API migration, swap implementations (Stripe → Razorpay via same PaymentGateway interface). Repository pattern essentially adapter — business logic depends on abstract interface, Mongo/Postgres adapters. Same wrap+delegate technique, different intent: Decorator adds behavior, Adapter translates interfaces."`,
    example: `// Decorator — composable middleware (Express-ish)
function logger(handler) {
  return async (req, res, next) => {
    console.log(\`→ \${req.method} \${req.url}\`);
    const start = Date.now();
    try {
      await handler(req, res, next);
      console.log(\`← \${req.method} \${req.url} \${Date.now() - start}ms\`);
    } catch (e) {
      console.error(\`✗ \${req.url}\`, e);
      throw e;
    }
  };
}

function auth(handler) {
  return async (req, res, next) => {
    const token = req.headers['authorization'];
    if (!token) return res.status(401).end();
    req.user = await verifyToken(token);
    return handler(req, res, next);
  };
}

function rateLimit(perMin) {
  const hits = new Map();
  return (handler) => async (req, res, next) => {
    const count = (hits.get(req.ip) || 0) + 1;
    hits.set(req.ip, count);
    if (count > perMin) return res.status(429).end();
    setTimeout(() => hits.set(req.ip, Math.max(0, (hits.get(req.ip) || 0) - 1)), 60_000);
    return handler(req, res, next);
  };
}

async function baseHandler(req, res) {
  res.json({ user: req.user, data: 'secret' });
}

// Compose decorators:
const handler = logger(auth(rateLimit(100)(baseHandler)));

// Adapter — unify different HTTP clients
class HttpClient {
  async get(url, opts) { throw new Error('abstract'); }
  async post(url, body, opts) { throw new Error('abstract'); }
}

class AxiosAdapter extends HttpClient {
  constructor(axios) { super(); this.ax = axios; }
  async get(url, { headers } = {}) {
    const res = await this.ax.get(url, { headers });
    return { status: res.status, data: res.data };
  }
  async post(url, body, { headers } = {}) {
    const res = await this.ax.post(url, body, { headers });
    return { status: res.status, data: res.data };
  }
}

class FetchAdapter extends HttpClient {
  async get(url, { headers } = {}) {
    const res = await fetch(url, { headers });
    return { status: res.status, data: await res.json() };
  }
  async post(url, body, { headers } = {}) {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'content-type': 'application/json', ...headers },
      body: JSON.stringify(body),
    });
    return { status: res.status, data: await res.json() };
  }
}`,
  },
  {
    question: "Facade + Template Method patterns — simplify + reusable algorithms",
    difficulty: 'Hard',
    answer: `**Facade** provides a simplified interface over a complex subsystem — one class exposes a few methods that orchestrate many internal classes. Benefits: reduces coupling to subsystem internals, hides complexity from callers, provides a stable public API while internals can evolve. Common examples: ORM facade over DB driver + connection pool + migration + query builder; Express app facade over Node http module. **Template Method** defines the skeleton of an algorithm in a base class with abstract "hooks" that subclasses override to customize steps. The overall flow is fixed; only steps vary. Use when multiple variants follow the same procedure (e.g., file parsers with common validate → parse → transform → output steps, with parse differing per format).`,
    hinglish: `Facade aur Template Method — different complexity-management patterns.

**Facade — simplify complex subsystem:**

Problem — exposing internal complexity:

\\\`\\\`\\\`js
// Without facade — caller handles everything:
const connection = new DbConnection('postgres://...');
await connection.connect();
await connection.beginTransaction();
const result = await connection.query('SELECT ...');
const processed = await transformer.process(result);
await cache.set('key', processed);
await connection.commit();
await connection.close();
\\\`\\\`\\\`

Caller knows about connection, transaction, query, transformer, cache, closing — too much.

**Facade solution:**

\\\`\\\`\\\`js
class UserService {
  async getUser(id) {
    return await this.cache.getOrFetch(\\\`user:\\\${id}\\\`, async () => {
      const row = await this.db.query('SELECT * FROM users WHERE id = $1', [id]);
      return this.transformer.toUser(row[0]);
    });
  }
}

// Caller:
const user = await userService.getUser(123);
\\\`\\\`\\\`

One method hides DB connection, query, transformation, caching.

**Real example — Facade over multiple services:**

\\\`\\\`\\\`js
class OrderCheckoutFacade {
  constructor(inventory, payment, shipping, notification, analytics) {
    this.inventory = inventory;
    this.payment = payment;
    this.shipping = shipping;
    this.notification = notification;
    this.analytics = analytics;
  }

  async checkout(order) {
    // Orchestrate complex flow
    await this.inventory.reserve(order.items);
    const payment = await this.payment.charge(order.customer, order.total);
    const shipment = await this.shipping.schedule(order);
    await this.notification.sendConfirmation(order);
    this.analytics.track('checkout.completed', { orderId: order.id });
    return { paymentId: payment.id, shipmentId: shipment.id };
  }
}

// Controller — one call:
app.post('/checkout', async (req, res) => {
  const result = await checkoutFacade.checkout(req.body);
  res.json(result);
});
\\\`\\\`\\\`

Controller doesn't know about 5 separate services — just checkoutFacade.

**Facade vs Adapter:**

| | Facade | Adapter |
|-|--------|---------|
| Purpose | Simplify | Translate |
| Over | Multiple classes/subsystem | One class |
| New interface | Yes (simpler) | Yes (translated) |

Facade = convenience API; Adapter = compatibility.

**Facade benefits:**

1. **Loose coupling:**
Clients depend on facade, not subsystem details.

2. **Easier onboarding:**
Learn facade, not 15 internal classes.

3. **Change subsystem freely:**
Facade public API stable.

4. **Entry point for feature:**
OrderService, UserService — facades over domain logic.

**Facade drawbacks:**

- Can become God class if too much orchestration.
- Risk of leaky abstraction (expose internal details accidentally).
- Hides complexity but doesn't reduce it — costs remain.

**Template Method — algorithm skeleton with hooks:**

Problem — similar algorithms with slight variations:

\\\`\\\`\\\`js
class CsvProcessor {
  process(file) {
    const content = fs.readFileSync(file);
    const parsed = content.split('\\n').map(l => l.split(','));
    const validated = parsed.filter(row => row[0] && row[1]);
    const result = validated.map(row => ({ name: row[0], age: parseInt(row[1]) }));
    return result;
  }
}

class XmlProcessor {
  process(file) {
    const content = fs.readFileSync(file);
    const parsed = xmlToJson(content);
    const validated = parsed.items.filter(item => item.name && item.age);
    const result = validated.map(item => ({ name: item.name, age: parseInt(item.age) }));
    return result;
  }
}
\\\`\\\`\\\`

Same structure, different parsing. Duplication of flow.

**Template Method solution:**

\\\`\\\`\\\`js
class DataProcessor {
  // Template method — final algorithm
  process(file) {
    const content = this.read(file);
    const parsed = this.parse(content);  // hook
    const validated = this.validate(parsed);
    const result = this.transform(validated);
    this.save(result);
    return result;
  }

  // Common steps — default implementation
  read(file) { return fs.readFileSync(file); }

  validate(data) {
    return data.filter(row => row.name && row.age);
  }

  save(data) {
    fs.writeFileSync('output.json', JSON.stringify(data));
  }

  // Hooks — subclass overrides
  parse(content) { throw new Error('subclass must implement'); }
  transform(data) { throw new Error('subclass must implement'); }
}

class CsvProcessor extends DataProcessor {
  parse(content) {
    return content.toString().split('\\n').map(l => l.split(','));
  }
  transform(data) {
    return data.map(row => ({ name: row[0], age: parseInt(row[1]) }));
  }
}

class XmlProcessor extends DataProcessor {
  parse(content) {
    return xmlToJson(content).items;
  }
  transform(data) {
    return data.map(item => ({ name: item.name, age: parseInt(item.age) }));
  }
}

class JsonProcessor extends DataProcessor {
  parse(content) {
    return JSON.parse(content);
  }
  transform(data) {
    return data;  // already in target format
  }
}

// Usage:
const result = new CsvProcessor().process('data.csv');
\\\`\\\`\\\`

Algorithm skeleton (read → parse → validate → transform → save) fixed in base. Only parse + transform vary.

**Hooks + abstract methods:**

- **Abstract** (must override): parse, transform.
- **Hook** (optional override, default impl): validate, save.

Subclass customizes what varies, inherits rest.

**React component lifecycle = Template Method:**

Class component:
\\\`\\\`\\\`jsx
class MyComponent extends React.Component {
  componentDidMount() { ... }  // hook
  componentDidUpdate() { ... }  // hook
  componentWillUnmount() { ... }  // hook
  render() { return <div />; }  // abstract-ish
}
\\\`\\\`\\\`

React calls lifecycle hooks in defined order; you fill in.

**Template Method benefits:**

1. **Avoid duplication:**
Common code in base class.

2. **Enforce workflow:**
Subclass can't skip steps.

3. **Partial implementation:**
Default hooks for common cases.

**Template Method vs Strategy:**

| | Template Method | Strategy |
|-|-----------------|----------|
| Technique | Inheritance | Composition |
| Who decides | Subclass compile-time | Caller runtime |
| Reuse | Tied to base class | Reusable standalone |

Strategy more flexible; Template Method clearer for fixed workflow.

**Template Method + hooks ↔ pipeline:**

Alternative pipeline approach (composition):
\\\`\\\`\\\`js
async function processPipeline(file, { parse, transform }) {
  const content = await fs.promises.readFile(file);
  const parsed = parse(content);
  const validated = parsed.filter(r => r.name);
  const result = transform(validated);
  return result;
}

processPipeline('data.csv', {
  parse: (c) => c.toString().split('\\n').map(l => l.split(',')),
  transform: (data) => data.map(r => ({ name: r[0] })),
});
\\\`\\\`\\\`

Pipeline (function + strategies) vs Template Method (class + hooks) — tradeoff.

**Interview answer:**
"Facade complex subsystem ke upar simplified interface — ek class ke paas few methods jo internally many classes orchestrate. Reduce coupling to internals, hide complexity, stable public API. Example: UserService facade over DB + transformer + cache; OrderCheckoutFacade over inventory + payment + shipping + notification. Difference with Adapter: Facade simplify (new interface, over subsystem); Adapter translate (compatibility, over one class). Template Method algorithm skeleton base class me, abstract hooks subclass override. Common steps base, varying steps hooks. Example: CsvProcessor, XmlProcessor, JsonProcessor extend DataProcessor; read/validate/save common, parse/transform override. React lifecycle class component Template Method — componentDidMount hooks React calls kar leta. Difference with Strategy: Template Method inheritance (compile-time, subclass decides), Strategy composition (runtime inject). Alternative to Template Method: pipeline function + strategy objects — more functional JS idiomatic."`,
    example: `// Facade — API gateway for e-commerce
class ECommerceFacade {
  constructor(deps) {
    this.catalog = deps.catalog;
    this.cart = deps.cart;
    this.inventory = deps.inventory;
    this.payment = deps.payment;
    this.order = deps.order;
    this.email = deps.email;
  }

  async buyNow(userId, productId, qty, paymentMethod) {
    // orchestrate complex flow
    const product = await this.catalog.find(productId);
    if (!product) throw new Error('product not found');

    await this.inventory.reserve(productId, qty);
    try {
      const total = product.price * qty;
      const paymentResult = await this.payment.charge(userId, total, paymentMethod);

      const order = await this.order.create({
        userId, items: [{ productId, qty, price: product.price }],
        total, paymentId: paymentResult.id,
      });

      await this.inventory.confirm(productId, qty);
      await this.email.sendOrderConfirmation(userId, order);

      return order;
    } catch (e) {
      await this.inventory.release(productId, qty);
      throw e;
    }
  }
}

// Caller — one line:
const order = await ecommerce.buyNow('u1', 'p42', 2, { card: '1234' });

// Template Method — API request handler base
class ApiHandler {
  async handle(req, res) {
    try {
      await this.authenticate(req);        // hook
      await this.authorize(req);           // hook
      const data = this.parseInput(req);   // abstract
      this.validate(data);                 // hook
      const result = await this.execute(data, req);  // abstract
      this.logAccess(req, result);         // hook (default)
      res.json({ ok: true, data: result });
    } catch (e) {
      this.handleError(e, res);            // hook (default)
    }
  }

  // Default hooks (override if needed):
  async authenticate(req) {
    if (!req.headers.authorization) throw new UnauthorizedError();
  }
  async authorize(req) { /* default: allow */ }
  validate(data) { /* default: noop */ }
  logAccess(req, result) { console.log(req.url, result?.id); }
  handleError(e, res) {
    console.error(e);
    res.status(e.status || 500).json({ error: e.message });
  }

  // Abstract hooks (subclass must implement):
  parseInput(req) { throw new Error('abstract'); }
  async execute(data, req) { throw new Error('abstract'); }
}

class CreateUserHandler extends ApiHandler {
  parseInput(req) { return req.body; }
  validate(data) {
    if (!data.email) throw new Error('email required');
  }
  async execute(data) {
    return await db.users.create(data);
  }
}`,
  },
  {
    question: "State + Command patterns — state-dependent behavior and action objects",
    difficulty: 'Hard',
    answer: `**State** pattern models an object whose behavior changes with its internal state. Instead of big if/else on a status field, each state becomes a class implementing the same interface; the context delegates to its current state object and can transition between states cleanly. Use for workflows: Order (Draft → Paid → Shipped), TrafficLight, GamePlayer (Alive → Dead → Respawning). **Command** pattern encapsulates a request as an object, so you can parameterize, queue, log, and undo/redo actions. Each command has execute() (and often undo()); callers don't know the receiver — just invoke the command. Use for: undo/redo in editors, job queues (deferred execution), macro recording, transactions (apply + rollback). Both patterns make behavior explicit and composable instead of hidden in conditionals.`,
    hinglish: `State aur Command behavioral patterns — different concerns address karte hain.

**State Pattern — state-dependent behavior:**

Problem — status field + big if/else:

\\\`\\\`\\\`js
class Order {
  constructor() { this.status = 'draft'; }

  addItem(item) {
    if (this.status === 'draft') this.items.push(item);
    else if (this.status === 'submitted') throw new Error('locked');
    else if (this.status === 'paid') throw new Error('paid');
    else if (this.status === 'shipped') throw new Error('shipped');
  }

  submit() {
    if (this.status === 'draft') { this.status = 'submitted'; }
    else throw new Error('cant submit');
  }

  pay() {
    if (this.status === 'submitted') { this.status = 'paid'; }
    else throw new Error('cant pay');
  }

  ship() {
    if (this.status === 'paid') { this.status = 'shipped'; }
    else throw new Error('cant ship');
  }

  cancel() {
    if (this.status === 'draft' || this.status === 'submitted') { this.status = 'cancelled'; }
    else if (this.status === 'paid') { /* refund logic */ this.status = 'cancelled'; }
    else throw new Error('cant cancel');
  }
}
\\\`\\\`\\\`

Every method checks status. New state → every method touch. Fragile.

**State pattern solution:**

\\\`\\\`\\\`js
// Each state = a class implementing same interface
class DraftState {
  constructor(order) { this.order = order; }
  addItem(item) { this.order.items.push(item); }
  submit() { this.order.setState(new SubmittedState(this.order)); }
  pay() { throw new Error('submit first'); }
  ship() { throw new Error('not paid'); }
  cancel() { this.order.setState(new CancelledState(this.order)); }
}

class SubmittedState {
  constructor(order) { this.order = order; }
  addItem() { throw new Error('locked'); }
  submit() { throw new Error('already submitted'); }
  pay() { this.order.setState(new PaidState(this.order)); }
  ship() { throw new Error('not paid'); }
  cancel() { this.order.setState(new CancelledState(this.order)); }
}

class PaidState {
  constructor(order) { this.order = order; }
  addItem() { throw new Error('paid, locked'); }
  submit() { throw new Error('already submitted'); }
  pay() { throw new Error('already paid'); }
  ship() { this.order.setState(new ShippedState(this.order)); }
  cancel() { /* refund */ this.order.setState(new CancelledState(this.order)); }
}

class ShippedState { /* ... */ }
class CancelledState { /* ... */ }

// Context
class Order {
  constructor() {
    this.items = [];
    this.state = new DraftState(this);  // initial state
  }
  setState(newState) { this.state = newState; }

  addItem(item) { this.state.addItem(item); }
  submit() { this.state.submit(); }
  pay() { this.state.pay(); }
  ship() { this.state.ship(); }
  cancel() { this.state.cancel(); }
}
\\\`\\\`\\\`

Each state knows its valid transitions + behaviors. Context just delegates.

**State diagram:**

\\\`\\\`\\\`
Draft ──submit──▶ Submitted ──pay──▶ Paid ──ship──▶ Shipped
  │                    │              │
  └cancel──▶ Cancelled ◀cancel────────┘
\\\`\\\`\\\`

Each arrow = transition method. Invalid transitions throw.

**Benefits:**

1. **Explicit state machine:**
Transitions visible in code.

2. **OCP:**
New state → new class. Context unchanged.

3. **Localized behavior:**
Each state's rules in one class.

4. **Prevents invalid transitions:**
Current state throws on invalid action.

**Real examples:**

- TCP connection: Closed → Listening → Established → Closing.
- Document: Draft → Review → Published → Archived.
- Payment: Pending → Authorized → Captured → Refunded → Failed.

**State vs Strategy:**

Both swap behavior behind interface. Difference:
- Strategy: caller picks.
- State: context's internal state changes autonomously.

**Command Pattern — action as object:**

Problem — hard to undo, queue, log actions:

\\\`\\\`\\\`js
textEditor.insert('Hello');
textEditor.insert(' World');
textEditor.delete(0, 5);
// How to undo last action? No record of what happened.
\\\`\\\`\\\`

**Command solution:**

\\\`\\\`\\\`js
class Command {
  execute() { throw new Error('abstract'); }
  undo() { throw new Error('abstract'); }
}

class InsertCommand extends Command {
  constructor(editor, position, text) {
    super();
    this.editor = editor;
    this.position = position;
    this.text = text;
  }
  execute() {
    this.editor.insert(this.position, this.text);
  }
  undo() {
    this.editor.delete(this.position, this.text.length);
  }
}

class DeleteCommand extends Command {
  constructor(editor, position, length) {
    super();
    this.editor = editor;
    this.position = position;
    this.length = length;
    this.deletedText = '';  // store for undo
  }
  execute() {
    this.deletedText = this.editor.getText(this.position, this.length);
    this.editor.delete(this.position, this.length);
  }
  undo() {
    this.editor.insert(this.position, this.deletedText);
  }
}

// Invoker — tracks history for undo/redo
class CommandHistory {
  constructor() {
    this.history = [];
    this.undone = [];
  }
  execute(cmd) {
    cmd.execute();
    this.history.push(cmd);
    this.undone = [];  // clear redo stack
  }
  undo() {
    const cmd = this.history.pop();
    if (cmd) {
      cmd.undo();
      this.undone.push(cmd);
    }
  }
  redo() {
    const cmd = this.undone.pop();
    if (cmd) {
      cmd.execute();
      this.history.push(cmd);
    }
  }
}

// Usage:
const editor = new TextEditor();
const history = new CommandHistory();

history.execute(new InsertCommand(editor, 0, 'Hello'));
history.execute(new InsertCommand(editor, 5, ' World'));
history.undo();  // undo ' World' insert
history.redo();  // redo
\\\`\\\`\\\`

Each action stored as object → replay, undo, log, serialize.

**Use cases:**

**1. Undo/Redo:**
Editors (text, image, CAD), form wizards.

**2. Job queue:**
\\\`\\\`\\\`js
class SendEmailCommand extends Command {
  constructor(email) { super(); this.email = email; }
  async execute() { await emailService.send(this.email); }
}

queue.enqueue(new SendEmailCommand({ to: 'x@y.z', body: '...' }));
// Worker:
const cmd = await queue.dequeue();
await cmd.execute();
\\\`\\\`\\\`

Command = unit of work to execute later.

**3. Macro/Transaction:**
\\\`\\\`\\\`js
class MacroCommand extends Command {
  constructor(commands) { super(); this.commands = commands; }
  execute() {
    const executed = [];
    try {
      for (const cmd of this.commands) {
        cmd.execute();
        executed.push(cmd);
      }
    } catch (e) {
      executed.reverse().forEach(c => c.undo());  // rollback
      throw e;
    }
  }
  undo() { this.commands.reverse().forEach(c => c.undo()); }
}
\\\`\\\`\\\`

Composite command — all or nothing.

**4. Logging / Audit:**
\\\`\\\`\\\`js
class LoggedCommandExecutor {
  execute(cmd) {
    audit.log({ cmd: cmd.constructor.name, ts: Date.now(), params: cmd });
    cmd.execute();
  }
}
\\\`\\\`\\\`

**5. Request handling (CQRS):**
Commands represent state changes; separate from queries (read).

**Command benefits:**

1. **Decouple sender from receiver:**
Button doesn't know what delete does — just invokes DeleteCommand.

2. **Parameterize actions:**
Pass command as value, store in list, send over network.

3. **Undo/Redo:**
Store commands → reverse.

4. **Composability:**
Macros from multiple commands.

5. **Replay / Audit:**
Serialize commands → replay later.

**Drawbacks:**

- Class per action — many classes.
- Overkill for simple cases.

**JS alternative — closures:**

Command often = function in JS:
\\\`\\\`\\\`js
const history = [];
function execute(action, undoAction) {
  action();
  history.push({ action, undo: undoAction });
}

execute(() => editor.insert(0, 'Hi'), () => editor.delete(0, 2));
// undo:
history.pop().undo();
\\\`\\\`\\\`

Closures as lightweight commands.

**Interview answer:**
"State pattern state-dependent behavior ko class me encapsulate — big if/else status check ki jagah each state ek class, context current state object pe delegate, states transitions trigger karte. Order Draft → Submitted → Paid → Shipped — each state knows valid actions + next transitions. Benefits: explicit state machine, OCP (new state → new class), localized behavior, invalid transitions throw. Difference with Strategy: Strategy caller picks, State context's internal state changes autonomously. Command encapsulates action as object with execute() + undo(). Decouples sender from receiver (Button doesn't know what Delete does). Use cases: undo/redo (editors), job queues (defer execute), macro/transaction (composite command — all or nothing with rollback), logging/audit, CQRS commands vs queries. JS me closures lightweight commands ({action, undo} objects). Benefits: parameterize/queue/serialize actions, replay, undo. Drawback: class per action, overkill for simple."`,
    example: `// State machine — vending machine
class State {
  insertCoin() { throw new Error('invalid'); }
  selectProduct(p) { throw new Error('invalid'); }
  dispense() { throw new Error('invalid'); }
}

class IdleState extends State {
  constructor(machine) { super(); this.machine = machine; }
  insertCoin() {
    console.log('Coin accepted');
    this.machine.setState(new HasCoinState(this.machine));
  }
  selectProduct() { throw new Error('insert coin first'); }
}

class HasCoinState extends State {
  constructor(machine) { super(); this.machine = machine; }
  insertCoin() { console.log('refund extra'); }
  selectProduct(p) {
    if (!this.machine.inStock(p)) throw new Error('out of stock');
    this.machine.setState(new DispensingState(this.machine, p));
  }
}

class DispensingState extends State {
  constructor(machine, product) { super(); this.machine = machine; this.product = product; }
  insertCoin() { throw new Error('wait'); }
  selectProduct() { throw new Error('wait'); }
  dispense() {
    console.log('Dispensing', this.product);
    this.machine.decrementStock(this.product);
    this.machine.setState(new IdleState(this.machine));
  }
}

class VendingMachine {
  constructor() {
    this.stock = { chips: 5, soda: 3 };
    this.state = new IdleState(this);
  }
  setState(s) { this.state = s; }
  insertCoin() { this.state.insertCoin(); }
  selectProduct(p) { this.state.selectProduct(p); }
  dispense() { this.state.dispense(); }
  inStock(p) { return this.stock[p] > 0; }
  decrementStock(p) { this.stock[p]--; }
}

// Command — undo stack
class CommandHistory {
  stack = []; redo = [];
  execute(cmd) { cmd.execute(); this.stack.push(cmd); this.redo = []; }
  undo() { const c = this.stack.pop(); if (c) { c.undo(); this.redo.push(c); } }
  redoLast() { const c = this.redo.pop(); if (c) { c.execute(); this.stack.push(c); } }
}

class SetValueCommand {
  constructor(obj, key, value) {
    this.obj = obj; this.key = key; this.value = value;
    this.previous = obj[key];
  }
  execute() { this.obj[this.key] = this.value; }
  undo() { this.obj[this.key] = this.previous; }
}

const settings = { volume: 50 };
const hist = new CommandHistory();
hist.execute(new SetValueCommand(settings, 'volume', 80));
console.log(settings.volume);  // 80
hist.undo();
console.log(settings.volume);  // 50
hist.redoLast();
console.log(settings.volume);  // 80`,
  },

  {
    question: "Race conditions, atomic operations, thread safety",
    difficulty: 'Hard',
    answer: `A race condition occurs when correctness depends on timing between concurrent operations. Classic example: two requests check stock = 1, both see "available," both decrement → stock goes to -1 (oversold). Solutions: (1) **Atomic operations** — single CPU/DB instruction that can't be interrupted (SQL \`UPDATE ... SET count = count - 1 WHERE count > 0\`, Redis INCR, Java AtomicInteger). (2) **Locks** — only one thread holds a lock at a time (mutex, synchronized block, SELECT FOR UPDATE row lock). (3) **Optimistic concurrency** — version column; on save, check version matches then increment; retry on mismatch. (4) **Message queues** — serialize through a single worker. JavaScript is single-threaded for user code but async callbacks still race over external state (DB rows, Redis, files).`,
    hinglish: `Race conditions concurrent code ke most common bugs — result depends on timing jo unpredictable hai.

**Classic race condition:**

E-commerce — last item:
\\\`\\\`\\\`js
async function buyItem(productId) {
  const product = await db.query('SELECT stock FROM products WHERE id = ?', [productId]);
  if (product.stock > 0) {
    await db.query('UPDATE products SET stock = stock - 1 WHERE id = ?', [productId]);
    return { success: true };
  }
  return { success: false };
}
\\\`\\\`\\\`

Two users simultaneously stock=1 pe:
\\\`\\\`\\\`
Time  User A                    User B
T1    read stock=1
T2                              read stock=1
T3    check > 0? yes
T4                              check > 0? yes
T5    UPDATE stock = 0
T6                              UPDATE stock = -1  ← negative!
\\\`\\\`\\\`

Both succeed. Stock negative. Oversold.

**Fix 1 — atomic conditional update:**

\\\`\\\`\\\`sql
UPDATE products
SET stock = stock - 1
WHERE id = ? AND stock > 0;
\\\`\\\`\\\`

Rows affected: 1 → success, 0 → out of stock.

Database row-level lock during update. No read-then-write gap.

\\\`\\\`\\\`js
async function buyItem(productId) {
  const result = await db.query(
    'UPDATE products SET stock = stock - 1 WHERE id = ? AND stock > 0',
    [productId]
  );
  return { success: result.affectedRows === 1 };
}
\\\`\\\`\\\`

**Fix 2 — pessimistic lock (SELECT FOR UPDATE):**

\\\`\\\`\\\`sql
BEGIN;
SELECT stock FROM products WHERE id = ? FOR UPDATE;  -- locks row
-- app logic
UPDATE products SET stock = stock - 1 WHERE id = ?;
COMMIT;
\\\`\\\`\\\`

Row locked until transaction commits. Other sessions wait.

Throughput reduce — contention.

**Fix 3 — optimistic concurrency (version):**

\\\`\\\`\\\`sql
SELECT stock, version FROM products WHERE id = ?;
-- version = 5

UPDATE products
SET stock = stock - 1, version = version + 1
WHERE id = ? AND version = 5;
\\\`\\\`\\\`

Affected rows 0 → someone else updated → retry.

High throughput; retries on conflict.

**Fix 4 — Redis atomic:**

\\\`\\\`\\\`js
const newStock = await redis.decr(\\\`stock:\\\${productId}\\\`);
if (newStock < 0) {
  await redis.incr(\\\`stock:\\\${productId}\\\`);  // undo
  return { success: false };
}
return { success: true };
\\\`\\\`\\\`

DECR atomic. Still race if we decrement then check — ideally use Lua script:

\\\`\\\`\\\`lua
if redis.call('GET', KEYS[1]) > '0' then
  return redis.call('DECR', KEYS[1])
end
return -1
\\\`\\\`\\\`

Lua script atomic in Redis.

**Fix 5 — message queue serialization:**

All buy-item requests → queue → single worker processes one at a time.
No concurrency → no race.
Downside: serialized, slow.

**JS race conditions — single-threaded but async:**

JS user code single-threaded. But:

\\\`\\\`\\\`js
let balance = 100;

async function withdraw(amount) {
  if (balance >= amount) {
    await delay(100);  // DB call, I/O
    balance -= amount;
  }
}

Promise.all([withdraw(80), withdraw(80)]);
\\\`\\\`\\\`

Even in JS, the \\\`await\\\` yields — other microtask runs. Both see balance=100, both proceed, balance ends -60.

JS async doesn't eliminate race over shared state.

**Common race condition scenarios:**

**1. Double submit:**
User clicks button twice — two requests, both create order.

Fix: idempotency key, disable button on first click, server-side dedup.

**2. TOCTOU (Time-Of-Check-Time-Of-Use):**
Check permission → do action. Gap allows change.

\\\`\\\`\\\`js
if (await user.isAdmin()) {
  // user revoked between check and use
  await deleteAllData();
}
\\\`\\\`\\\`

Fix: atomic check+action in DB, or re-check in transaction.

**3. Lost update:**
Two writers read-modify-write; one overwrites other.

Fix: version column, atomic increment.

**4. Dirty read:**
Read uncommitted data; transaction rolls back → read invalid.

Fix: READ COMMITTED isolation level.

**5. Cache stampede:**
Cache expires; many requests simultaneously regenerate.

Fix: lock during regen, stale-while-revalidate.

**Thread-safe counter — language examples:**

**JS (no threads, but async):**
Use DB/Redis atomic or Promise chain lock.

**Java:**
\\\`\\\`\\\`java
AtomicInteger counter = new AtomicInteger(0);
counter.incrementAndGet();  // atomic
\\\`\\\`\\\`

Or synchronized:
\\\`\\\`\\\`java
synchronized(this) { counter++; }
\\\`\\\`\\\`

**Node.js in multi-process cluster:**
\\\`\\\`\\\`js
// Shared state via Redis
await redis.incr('counter');
\\\`\\\`\\\`

**Database isolation levels:**

| Level | Prevents |
|-------|----------|
| READ UNCOMMITTED | Nothing |
| READ COMMITTED | Dirty reads |
| REPEATABLE READ | Dirty + non-repeatable reads |
| SERIALIZABLE | All anomalies, lowest concurrency |

Trade-off: higher isolation = less concurrent, more correct.

**Immutability as prevention:**

Mutable shared state = race risk. Immutable data = no race.

\\\`\\\`\\\`js
// Mutable — race prone:
const config = { timeout: 5000 };
config.timeout = 10000;  // race if threads/async

// Immutable — safe:
const config = Object.freeze({ timeout: 5000 });
const newConfig = { ...config, timeout: 10000 };  // new object
\\\`\\\`\\\`

Functional programming reduces race issues.

**Testing concurrency bugs:**

- Stress test: hammer endpoint with concurrent requests.
- Fuzzing: random timing.
- Chaos: delay injection.
- Formal methods: TLA+ for critical systems.

**Interview answer:**
"Race condition correctness depends on timing between concurrent operations. Classic: two users buy last item — both read stock=1, both decrement → negative. Fixes: (1) Atomic DB operation UPDATE ... WHERE stock > 0 (single statement, row-level lock), (2) Pessimistic lock SELECT FOR UPDATE (block others, lower throughput), (3) Optimistic version column retry on mismatch (high throughput), (4) Redis DECR + Lua for atomic multi-step, (5) Message queue serialize through worker. JS single-threaded user code but await yields — shared state across async still races. Scenarios: double-submit (idempotency key fix), TOCTOU gap (atomic check+action), lost update (version), cache stampede (lock + stale-while-revalidate). Java AtomicInteger thread-safe primitives. DB isolation levels: READ COMMITTED default, SERIALIZABLE highest/slowest. Immutability prevents races — mutable shared state risk. Test: stress, chaos, concurrent load."`,
    example: `// Atomic inventory service
class InventoryService {
  constructor(db) { this.db = db; }

  // BAD — race prone
  async decrementBad(productId, qty) {
    const product = await this.db.query(
      'SELECT stock FROM products WHERE id = ?', [productId]
    );
    if (product.stock >= qty) {
      await this.db.query(
        'UPDATE products SET stock = stock - ? WHERE id = ?',
        [qty, productId]
      );
      return true;
    }
    return false;
  }

  // GOOD — atomic conditional update
  async decrement(productId, qty) {
    const result = await this.db.query(
      'UPDATE products SET stock = stock - ? WHERE id = ? AND stock >= ?',
      [qty, productId, qty]
    );
    return result.affectedRows === 1;
  }

  // GOOD — optimistic concurrency with retries
  async decrementOptimistic(productId, qty, maxRetries = 3) {
    for (let i = 0; i < maxRetries; i++) {
      const { stock, version } = await this.db.query(
        'SELECT stock, version FROM products WHERE id = ?', [productId]
      );
      if (stock < qty) return false;
      const result = await this.db.query(
        'UPDATE products SET stock = ?, version = version + 1 WHERE id = ? AND version = ?',
        [stock - qty, productId, version]
      );
      if (result.affectedRows === 1) return true;
      // Else: version changed, retry
    }
    throw new Error('too much contention');
  }

  // GOOD — Redis atomic
  async decrementRedis(productId, qty) {
    const lua = \`
      local stock = tonumber(redis.call('GET', KEYS[1]) or '0')
      local qty = tonumber(ARGV[1])
      if stock >= qty then
        return redis.call('DECRBY', KEYS[1], qty)
      end
      return -1
    \`;
    const result = await redis.eval(lua, 1, \`stock:\${productId}\`, qty);
    return result !== -1;
  }
}`,
  },
  {
    question: "Deadlocks, optimistic vs pessimistic locking, lock ordering",
    difficulty: 'Hard',
    answer: `A deadlock occurs when two or more operations wait forever for each other's locks. Classic: TX1 locks A then waits for B; TX2 locks B then waits for A. Prevention: **consistent lock ordering** (always acquire in same order globally, e.g., by id), **timeouts** (release if waiting too long), **try-lock** (don't block, fail fast), **small lock scope** (hold briefly), **avoid nested locks**. **Pessimistic locking** acquires a lock upfront, blocks others until released — good for high-contention critical sections but reduces throughput and risks deadlocks. **Optimistic locking** doesn't lock — reads, does work, checks a version column on write; retries if someone else changed data. Good for low-contention, high-throughput; pays cost only on conflict. SELECT FOR UPDATE is pessimistic; version columns are optimistic.`,
    hinglish: `Deadlock + locking strategies — concurrent systems me critical concepts.

**Deadlock — "stuck forever":**

\\\`\\\`\\\`
TX1: lock account_A
TX1: wants lock on account_B...
TX2: lock account_B (already took it)
TX2: wants lock on account_A... waiting on TX1
→ both wait forever
\\\`\\\`\\\`

Money transfer classic:
\\\`\\\`\\\`sql
-- Transaction 1: Rahul → Priya
BEGIN;
UPDATE accounts SET balance = balance - 100 WHERE id = 'Rahul';
UPDATE accounts SET balance = balance + 100 WHERE id = 'Priya';
COMMIT;

-- Transaction 2: Priya → Rahul (concurrent)
BEGIN;
UPDATE accounts SET balance = balance - 50 WHERE id = 'Priya';
UPDATE accounts SET balance = balance + 50 WHERE id = 'Rahul';
COMMIT;
\\\`\\\`\\\`

TX1 locks Rahul, TX2 locks Priya. Then each wants the other → deadlock.

DB usually detects + rolls back one. "Deadlock detected: TX2 aborted".

**Prevention — consistent lock order:**

Always lock accounts in sorted order:
\\\`\\\`\\\`js
async function transfer(from, to, amount) {
  const [first, second] = [from, to].sort();  // lexical order
  await db.query('UPDATE accounts SET ... WHERE id = ?', [first]);
  await db.query('UPDATE accounts SET ... WHERE id = ?', [second]);
}
\\\`\\\`\\\`

Both transactions lock in same order (e.g., Priya, Rahul alphabetically). No circular wait.

**Other prevention techniques:**

**1. Timeouts:**
\\\`\\\`\\\`sql
SET lock_timeout = '2s';
\\\`\\\`\\\`

Wait max 2s, then fail. Retry at app level.

**2. Try-lock (non-blocking):**
\\\`\\\`\\\`sql
SELECT ... FOR UPDATE NOWAIT;  -- fail immediately if can't acquire
SELECT ... FOR UPDATE SKIP LOCKED;  -- skip locked rows (queue workers)
\\\`\\\`\\\`

**3. Small lock scope:**

Hold locks briefly:
\\\`\\\`\\\`sql
BEGIN;
-- bad: slow operation inside
SELECT ... FOR UPDATE;
-- call external API (10s)
UPDATE ...;
COMMIT;
\\\`\\\`\\\`

\\\`\\\`\\\`sql
-- Good: fast transaction
BEGIN;
UPDATE accounts SET balance = ... WHERE id = ?;
COMMIT;
-- external API after
\\\`\\\`\\\`

**4. Avoid nested locks:**
\\\`\\\`\\\`js
mutex1.lock();
mutex2.lock();  // nested → risk
// ...
mutex2.unlock();
mutex1.unlock();
\\\`\\\`\\\`

Nested → ordering risk. Prefer single lock or larger-grained lock.

**Pessimistic Locking:**

"Assume conflict, lock upfront."

\\\`\\\`\\\`sql
BEGIN;
SELECT * FROM accounts WHERE id = 'A' FOR UPDATE;  -- lock row
-- No one else can read-for-update or write this row until COMMIT
UPDATE accounts SET balance = balance - 100 WHERE id = 'A';
COMMIT;
\\\`\\\`\\\`

Use when:
- High contention (many writers on same row).
- Critical correctness (money, inventory).
- Short transactions.

Pros:
- Guaranteed no conflict.
- Simple logic.

Cons:
- Blocks others — throughput reduce.
- Deadlock risk.
- Long transactions hold locks long → cascade.

**Optimistic Locking:**

"Assume no conflict, detect at write."

Version column:
\\\`\\\`\\\`sql
-- Read
SELECT balance, version FROM accounts WHERE id = 'A';
-- balance = 1000, version = 5

-- App logic (no lock)
new_balance = balance - 100;

-- Write with version check
UPDATE accounts SET balance = ?, version = version + 1
WHERE id = 'A' AND version = 5;
\\\`\\\`\\\`

If affected rows = 0 → someone else updated → retry.

\\\`\\\`\\\`js
async function updateOptimistic(id, update, maxRetries = 3) {
  for (let i = 0; i < maxRetries; i++) {
    const row = await db.query('SELECT *, version FROM t WHERE id = ?', [id]);
    const newValues = update(row);
    const result = await db.query(
      'UPDATE t SET ..., version = version + 1 WHERE id = ? AND version = ?',
      [id, row.version]
    );
    if (result.affectedRows === 1) return newValues;
    // conflict — retry
  }
  throw new Error('conflict after retries');
}
\\\`\\\`\\\`

Use when:
- Low contention (rare conflicts).
- High throughput priority.
- Can retry safely (idempotent logic).

Pros:
- No locks → high concurrency.
- No deadlocks (nothing waits).
- Fast common case.

Cons:
- Retries on conflict (slow under high contention).
- App-level handling complexity.
- Lost work on conflict.

**Row vs Table Locks:**

**Row lock:**
\\\`\\\`\\\`sql
SELECT * FROM users WHERE id = 1 FOR UPDATE;
\\\`\\\`\\\`
Only id=1 locked. Others unaffected.

**Table lock:**
\\\`\\\`\\\`sql
LOCK TABLE users IN EXCLUSIVE MODE;
\\\`\\\`\\\`
Whole table — rarely used, high impact.

**Shared vs Exclusive locks:**

**Shared (read):** multiple readers ok.
**Exclusive (write):** only one, blocks all.

\\\`\\\`\\\`sql
SELECT ... FOR SHARE;        -- shared
SELECT ... FOR UPDATE;       -- exclusive
\\\`\\\`\\\`

**Distributed locks (across servers):**

Node 1 and Node 2 both want to run a job once.

**Redis-based (Redlock):**
\\\`\\\`\\\`js
const lock = await redlock.acquire(['locks:job'], 30000);  // 30s TTL
try {
  // critical section
} finally {
  await lock.release();
}
\\\`\\\`\\\`

TTL prevents infinite lock if holder crashes.

**Database advisory lock:**
\\\`\\\`\\\`sql
SELECT pg_advisory_lock(12345);
-- critical section
SELECT pg_advisory_unlock(12345);
\\\`\\\`\\\`

**Deadlock detection (DB):**

DBs detect cycles in lock graph. Victim rolled back:
\\\`\\\`\\\`
ERROR: deadlock detected
HINT: Process 1234 waits for ...; blocked by process 5678.
Process 5678 waits for ...; blocked by process 1234.
\\\`\\\`\\\`

App should retry on deadlock error (transient).

\\\`\\\`\\\`js
async function withRetry(op, maxRetries = 3) {
  for (let i = 0; i < maxRetries; i++) {
    try {
      return await op();
    } catch (e) {
      if (isDeadlockError(e) && i < maxRetries - 1) {
        await delay(100 * 2 ** i);
        continue;
      }
      throw e;
    }
  }
}
\\\`\\\`\\\`

**Lock-free data structures (advanced):**

- Compare-and-swap (CAS).
- Lock-free queues (atomic operations).
- Concurrent hashmaps.

More complex, higher performance, specialized.

**Interview answer:**
"Deadlock do or more operations circular wait each other's locks. Classic: TX1 locks A wants B, TX2 locks B wants A — stuck. DB usually detects + rollback one, app should retry. Prevention: consistent lock ordering (always by id globally — sort karo), timeouts, try-lock (NOWAIT, SKIP LOCKED), small lock scope (short transactions, no slow calls inside), avoid nested locks. Pessimistic locking SELECT FOR UPDATE — lock upfront, block others, use for high contention + critical correctness (money, inventory) — low throughput, deadlock risk. Optimistic locking version column, no lock, write check version match + retry on mismatch — high throughput, low-contention preferred, retries on conflict. Row locks default granularity, table locks rarely. Shared (read) vs Exclusive (write) locks. Distributed locks across servers: Redlock with Redis + TTL (crash safety), or pg_advisory_lock. Lock-free data structures (CAS) advanced — specialized high-perf."`,
    example: `// Account transfer — deadlock-safe with consistent ordering
async function transfer(fromId, toId, amount) {
  // Sort to ensure consistent lock order
  const [firstId, secondId] = [fromId, toId].sort();
  const firstIsFrom = firstId === fromId;

  await db.transaction(async (tx) => {
    // Lock in sorted order
    const first = await tx.query('SELECT * FROM accounts WHERE id = ? FOR UPDATE', [firstId]);
    const second = await tx.query('SELECT * FROM accounts WHERE id = ? FOR UPDATE', [secondId]);

    const from = firstIsFrom ? first : second;
    const to = firstIsFrom ? second : first;

    if (from.balance < amount) throw new Error('insufficient funds');

    await tx.query('UPDATE accounts SET balance = balance - ? WHERE id = ?', [amount, fromId]);
    await tx.query('UPDATE accounts SET balance = balance + ? WHERE id = ?', [amount, toId]);
  });
}

// Retry wrapper for deadlocks
async function withDeadlockRetry(fn, maxAttempts = 3) {
  for (let i = 0; i < maxAttempts; i++) {
    try { return await fn(); }
    catch (e) {
      if (e.code === 'DEADLOCK_DETECTED' && i < maxAttempts - 1) {
        await new Promise(r => setTimeout(r, Math.random() * 100 * 2 ** i));
        continue;
      }
      throw e;
    }
  }
}

// Optimistic version
async function updateProfile(userId, updates) {
  for (let attempt = 0; attempt < 3; attempt++) {
    const user = await db.query('SELECT * FROM users WHERE id = ?', [userId]);
    const merged = { ...user, ...updates };
    const result = await db.query(
      'UPDATE users SET name = ?, email = ?, version = version + 1 WHERE id = ? AND version = ?',
      [merged.name, merged.email, userId, user.version]
    );
    if (result.affectedRows === 1) return merged;
  }
  throw new Error('update conflict');
}`,
  },
  {
    question: "Design an LRU cache (hash map + doubly linked list)",
    difficulty: 'Hard',
    answer: `LRU (Least Recently Used) cache evicts the oldest-accessed item when full. Required operations: O(1) \`get(key)\` and O(1) \`put(key, value)\`. Data structures: a **hash map** for O(1) key → node lookup, and a **doubly linked list** to track recency order. On \`get\`: find via map, move node to head of list. On \`put\`: if exists, update + move to head; if new, add to head; if over capacity, remove tail node + delete from map. The doubly linked list allows O(1) removal of any node (we hold the reference via map). JS can use \`Map\` which preserves insertion order — simpler implementation: delete + re-set on access.`,
    hinglish: `LRU cache classic interview question — O(1) get + put required.

**Requirements:**
- Fixed capacity.
- \\\`get(key)\\\` returns value if exists, else -1 (or undefined). O(1).
- \\\`put(key, value)\\\` inserts/updates. If over capacity, evict least recently used. O(1).

**Why not just array/map?**

Map alone: O(1) lookup but can't track recency efficiently.
Array: O(n) to find or move items.

Combination: hash map (lookup) + doubly linked list (order).

**Design:**

**DoublyLinkedList:**
\\\`\\\`\\\`
head ⇄ node1 ⇄ node2 ⇄ node3 ⇄ tail
\\\`\\\`\\\`

- Head = most recent.
- Tail = least recent (eviction candidate).
- Each node: { key, value, prev, next }.

**Operations:**

**get(key):**
1. Look up node in map.
2. If found, move node to head of list.
3. Return value.
4. Else return -1.

**put(key, value):**
1. If key exists: update value, move to head.
2. Else:
   - If at capacity: remove tail node, delete from map.
   - Create new node, add to head, put in map.

Node reference in map → O(1) direct access to list node.

**Implementation (vanilla, verbose):**

\\\`\\\`\\\`js
class Node {
  constructor(key, value) {
    this.key = key;
    this.value = value;
    this.prev = null;
    this.next = null;
  }
}

class LRUCache {
  constructor(capacity) {
    this.capacity = capacity;
    this.map = new Map();  // key → Node
    // Sentinel head + tail — simplifies edge cases
    this.head = new Node(0, 0);
    this.tail = new Node(0, 0);
    this.head.next = this.tail;
    this.tail.prev = this.head;
  }

  // Add node right after head (most recent position)
  #addToFront(node) {
    node.prev = this.head;
    node.next = this.head.next;
    this.head.next.prev = node;
    this.head.next = node;
  }

  #remove(node) {
    node.prev.next = node.next;
    node.next.prev = node.prev;
  }

  #moveToFront(node) {
    this.#remove(node);
    this.#addToFront(node);
  }

  #removeLeastRecent() {
    const lru = this.tail.prev;
    this.#remove(lru);
    return lru;
  }

  get(key) {
    const node = this.map.get(key);
    if (!node) return -1;
    this.#moveToFront(node);
    return node.value;
  }

  put(key, value) {
    const existing = this.map.get(key);
    if (existing) {
      existing.value = value;
      this.#moveToFront(existing);
      return;
    }

    if (this.map.size >= this.capacity) {
      const evicted = this.#removeLeastRecent();
      this.map.delete(evicted.key);
    }

    const node = new Node(key, value);
    this.#addToFront(node);
    this.map.set(key, node);
  }
}
\\\`\\\`\\\`

Each operation O(1): map lookup + constant list pointer updates.

**JS shortcut — Map preserves insertion order:**

JS native Map iterates in insertion order. Delete + re-set moves to end (most recent).

\\\`\\\`\\\`js
class LRUCache {
  constructor(capacity) {
    this.capacity = capacity;
    this.cache = new Map();
  }

  get(key) {
    if (!this.cache.has(key)) return -1;
    const value = this.cache.get(key);
    this.cache.delete(key);
    this.cache.set(key, value);  // re-insert → moves to end (most recent)
    return value;
  }

  put(key, value) {
    if (this.cache.has(key)) {
      this.cache.delete(key);
    } else if (this.cache.size >= this.capacity) {
      const lru = this.cache.keys().next().value;  // first inserted = LRU
      this.cache.delete(lru);
    }
    this.cache.set(key, value);
  }
}
\\\`\\\`\\\`

Tiny, idiomatic, uses JS specifics.

**Testing:**

\\\`\\\`\\\`js
const cache = new LRUCache(2);
cache.put(1, 1);
cache.put(2, 2);
cache.get(1);        // 1 (1 now most recent)
cache.put(3, 3);     // evicts 2 (least recent)
cache.get(2);        // -1
cache.put(4, 4);     // evicts 1
cache.get(1);        // -1
cache.get(3);        // 3
cache.get(4);        // 4
\\\`\\\`\\\`

**Variants:**

**LFU (Least Frequently Used):**
Evict item with lowest access count. Requires count per item + heap/counter map. More complex.

**LRU with TTL:**
Each entry has expiration time. On get, check expiry; also background cleanup.

\\\`\\\`\\\`js
class TTLCache {
  constructor(capacity) {
    this.capacity = capacity;
    this.cache = new Map();
  }

  put(key, value, ttlMs = 60000) {
    if (this.cache.size >= this.capacity && !this.cache.has(key)) {
      const first = this.cache.keys().next().value;
      this.cache.delete(first);
    }
    this.cache.set(key, { value, expiry: Date.now() + ttlMs });
  }

  get(key) {
    const entry = this.cache.get(key);
    if (!entry) return -1;
    if (entry.expiry < Date.now()) {
      this.cache.delete(key);
      return -1;
    }
    this.cache.delete(key);
    this.cache.set(key, entry);
    return entry.value;
  }
}
\\\`\\\`\\\`

**Production LRU libraries:**

- JS: lru-cache, quick-lru, memoize-one.
- Java: Caffeine, Guava Cache.
- Python: functools.lru_cache.

All handle: capacity, TTL, stats (hit/miss rate), optional size-weighted.

**Real-world usage:**

- Function memoization.
- Database query cache.
- Session cache.
- CDN content cache.
- Browser cache.

**Trade-offs:**

| Concern | Choice |
|---------|--------|
| Capacity too small | High miss rate — tune |
| Capacity too large | Memory waste |
| LRU vs LFU | LRU simpler, LFU better for Zipfian access |
| TTL | Prevents stale data at cost of cache misses |

**Interview answer:**
"LRU cache evicts least recently used when full. Required O(1) get + put. Design: hash map (key → node) for O(1) lookup, doubly linked list for order tracking (head = most recent, tail = LRU for eviction). On get: find in map, move node to head. On put: if exists update + move to head; if new + at capacity remove tail + delete from map, then add to head. Doubly linked list ne hum O(1) me any node remove kar sakte — map se direct reference. JS shortcut: native Map preserves insertion order — delete + re-set moves to end, cache.keys().next().value is LRU. Code chhota hoke idiomatic. Variants: LFU (least frequently used, count-based, heap), TTL expiration. Real world: memoization, DB query cache, CDN, browser cache. Production libraries: lru-cache (JS), Caffeine (Java), functools.lru_cache (Python)."`,
    example: `// Complete LRU — vanilla Node + list
class LRUCacheFull {
  #capacity;
  #map = new Map();
  #head = { key: null, value: null, prev: null, next: null };
  #tail = { key: null, value: null, prev: null, next: null };

  constructor(capacity) {
    this.#capacity = capacity;
    this.#head.next = this.#tail;
    this.#tail.prev = this.#head;
  }

  #unlink(node) {
    node.prev.next = node.next;
    node.next.prev = node.prev;
  }

  #linkFront(node) {
    node.next = this.#head.next;
    node.prev = this.#head;
    this.#head.next.prev = node;
    this.#head.next = node;
  }

  #moveFront(node) {
    this.#unlink(node);
    this.#linkFront(node);
  }

  get(key) {
    const node = this.#map.get(key);
    if (!node) return undefined;
    this.#moveFront(node);
    return node.value;
  }

  put(key, value) {
    if (this.#map.has(key)) {
      const node = this.#map.get(key);
      node.value = value;
      this.#moveFront(node);
      return;
    }
    if (this.#map.size >= this.#capacity) {
      const lru = this.#tail.prev;
      this.#unlink(lru);
      this.#map.delete(lru.key);
    }
    const node = { key, value, prev: null, next: null };
    this.#linkFront(node);
    this.#map.set(key, node);
  }

  get size() { return this.#map.size; }
}

// JS idiomatic — shorter
class LRUShort {
  constructor(cap) { this.cap = cap; this.m = new Map(); }
  get(k) {
    if (!this.m.has(k)) return undefined;
    const v = this.m.get(k);
    this.m.delete(k); this.m.set(k, v);
    return v;
  }
  put(k, v) {
    if (this.m.has(k)) this.m.delete(k);
    else if (this.m.size >= this.cap) this.m.delete(this.m.keys().next().value);
    this.m.set(k, v);
  }
}`,
  },
  {
    question: "Design a parking lot system (classes, relationships, extensibility)",
    difficulty: 'Hard',
    answer: `Core classes: **ParkingLot** (top entity, holds Levels, PricingStrategy, entry/exit API), **Level** (holds Spots, finds available), **ParkingSpot** (type: compact/regular/large/handicapped/EV, occupied flag, vehicle ref), **Vehicle** (abstract with Car, Motorcycle, Truck subclasses or type enum), **Ticket** (vehicle, spot, entryTime, status), **PricingStrategy** (calculates fee based on duration + spot type). ParkingLot has Levels (composition — levels die with lot); Levels have Spots (composition); Spot occupied by a Vehicle (association, nullable); Ticket associates Vehicle + Spot. Extensibility via strategies: AllocationStrategy (find spot: first-fit, best-fit, nearest), PricingStrategy (hourly, daily, VIP); new vehicle type adds Vehicle subclass + possibly new SpotType. Follow OCP: don't modify ParkingLot core when adding new vehicle/pricing types.`,
    hinglish: `Parking lot — LLD classic interview question. OOP design pure approach.

**Requirements:**

**Functional:**
- Park vehicles (car, motorcycle, truck, EV).
- Different spot types (compact, regular, large, handicap, EV charging).
- Issue ticket on entry.
- Calculate fee on exit (duration + vehicle type).
- Multi-level.
- Occupancy stats.

**Non-functional:**
- Thread-safe (concurrent entries/exits).
- Extensible (new vehicle types, pricing rules).

**Core classes — diagram:**

\\\`\\\`\\\`
ParkingLot
  ├─ Level[]  (composition)
  │    └─ ParkingSpot[]
  │          └─ Vehicle?  (occupied by)
  ├─ AllocationStrategy
  ├─ PricingStrategy
  └─ TicketService
\\\`\\\`\\\`

**Enums:**

\\\`\\\`\\\`js
const VehicleType = Object.freeze({
  MOTORCYCLE: 'motorcycle',
  CAR: 'car',
  TRUCK: 'truck',
  EV: 'ev',
});

const SpotType = Object.freeze({
  COMPACT: 'compact',
  REGULAR: 'regular',
  LARGE: 'large',
  HANDICAP: 'handicap',
  EV_CHARGING: 'ev_charging',
});

const TicketStatus = Object.freeze({
  ACTIVE: 'active',
  PAID: 'paid',
  LOST: 'lost',
});
\\\`\\\`\\\`

**Vehicle:**

\\\`\\\`\\\`js
class Vehicle {
  constructor(plate, type) {
    this.plate = plate;
    this.type = type;
  }
  canFitIn(spotType) {
    const fitRules = {
      [VehicleType.MOTORCYCLE]: [SpotType.COMPACT, SpotType.REGULAR, SpotType.LARGE],
      [VehicleType.CAR]: [SpotType.COMPACT, SpotType.REGULAR, SpotType.LARGE],
      [VehicleType.TRUCK]: [SpotType.LARGE],
      [VehicleType.EV]: [SpotType.EV_CHARGING, SpotType.REGULAR, SpotType.LARGE],
    };
    return fitRules[this.type].includes(spotType);
  }
}

class Motorcycle extends Vehicle {
  constructor(plate) { super(plate, VehicleType.MOTORCYCLE); }
}
class Car extends Vehicle {
  constructor(plate) { super(plate, VehicleType.CAR); }
}
class Truck extends Vehicle {
  constructor(plate) { super(plate, VehicleType.TRUCK); }
}
class ElectricVehicle extends Vehicle {
  constructor(plate) { super(plate, VehicleType.EV); }
}
\\\`\\\`\\\`

**ParkingSpot:**

\\\`\\\`\\\`js
class ParkingSpot {
  #occupied = false;
  #vehicle = null;

  constructor(id, type, level) {
    this.id = id;
    this.type = type;
    this.level = level;
  }

  canPark(vehicle) {
    return !this.#occupied && vehicle.canFitIn(this.type);
  }

  assign(vehicle) {
    if (this.#occupied) throw new Error('already occupied');
    if (!vehicle.canFitIn(this.type)) throw new Error('vehicle doesnt fit');
    this.#occupied = true;
    this.#vehicle = vehicle;
  }

  release() {
    if (!this.#occupied) throw new Error('already empty');
    this.#vehicle = null;
    this.#occupied = false;
  }

  get occupied() { return this.#occupied; }
  get vehicle() { return this.#vehicle; }
}
\\\`\\\`\\\`

**Level:**

\\\`\\\`\\\`js
class Level {
  constructor(number, spots) {
    this.number = number;
    this.spots = spots;  // array of ParkingSpot
  }

  findSpot(vehicle, strategy) {
    return strategy.find(this.spots, vehicle);
  }

  availableCount() {
    return this.spots.filter(s => !s.occupied).length;
  }

  availableByType() {
    const counts = {};
    for (const spot of this.spots) {
      if (!spot.occupied) counts[spot.type] = (counts[spot.type] || 0) + 1;
    }
    return counts;
  }
}
\\\`\\\`\\\`

**AllocationStrategy (Strategy pattern):**

\\\`\\\`\\\`js
class AllocationStrategy {
  find(spots, vehicle) { throw new Error('abstract'); }
}

class FirstFit extends AllocationStrategy {
  find(spots, vehicle) {
    return spots.find(s => s.canPark(vehicle)) || null;
  }
}

class BestFit extends AllocationStrategy {
  // smallest spot that fits (don't waste large spot on motorcycle)
  find(spots, vehicle) {
    const priority = [SpotType.COMPACT, SpotType.REGULAR, SpotType.LARGE];
    for (const type of priority) {
      const spot = spots.find(s => s.type === type && s.canPark(vehicle));
      if (spot) return spot;
    }
    return null;
  }
}

class EVChargingPreferred extends AllocationStrategy {
  // EVs prefer charging spots
  find(spots, vehicle) {
    if (vehicle.type === VehicleType.EV) {
      const charging = spots.find(s => s.type === SpotType.EV_CHARGING && s.canPark(vehicle));
      if (charging) return charging;
    }
    return new BestFit().find(spots, vehicle);
  }
}
\\\`\\\`\\\`

**Ticket:**

\\\`\\\`\\\`js
class Ticket {
  constructor(id, vehicle, spot) {
    this.id = id;
    this.vehicle = vehicle;
    this.spot = spot;
    this.entryTime = Date.now();
    this.exitTime = null;
    this.status = TicketStatus.ACTIVE;
    this.fee = null;
  }

  markPaid(fee) {
    this.exitTime = Date.now();
    this.fee = fee;
    this.status = TicketStatus.PAID;
  }

  duration() {
    return (this.exitTime || Date.now()) - this.entryTime;
  }
}
\\\`\\\`\\\`

**PricingStrategy:**

\\\`\\\`\\\`js
class PricingStrategy {
  calculate(ticket) { throw new Error('abstract'); }
}

class HourlyPricing extends PricingStrategy {
  constructor(rates) {
    super();
    this.rates = rates;  // { car: 20, motorcycle: 10, truck: 30, ev: 25 }
  }
  calculate(ticket) {
    const hours = Math.ceil(ticket.duration() / 3600000);
    const rate = this.rates[ticket.vehicle.type];
    return hours * rate;
  }
}

class TieredPricing extends PricingStrategy {
  // First hour cheap, next hours expensive
  calculate(ticket) {
    const hours = Math.ceil(ticket.duration() / 3600000);
    if (hours <= 1) return 20;
    return 20 + (hours - 1) * 40;
  }
}
\\\`\\\`\\\`

**ParkingLot — orchestrator:**

\\\`\\\`\\\`js
class ParkingLot {
  constructor(levels, allocation, pricing) {
    this.levels = levels;
    this.allocation = allocation;
    this.pricing = pricing;
    this.activeTickets = new Map();
  }

  park(vehicle) {
    for (const level of this.levels) {
      const spot = level.findSpot(vehicle, this.allocation);
      if (spot) {
        spot.assign(vehicle);
        const ticket = new Ticket(uuid(), vehicle, spot);
        this.activeTickets.set(ticket.id, ticket);
        return ticket;
      }
    }
    throw new Error('lot full');
  }

  unpark(ticketId) {
    const ticket = this.activeTickets.get(ticketId);
    if (!ticket) throw new Error('ticket not found');
    if (ticket.status !== TicketStatus.ACTIVE) throw new Error('already processed');

    const fee = this.pricing.calculate({ ...ticket, exitTime: Date.now() });
    ticket.markPaid(fee);
    ticket.spot.release();
    this.activeTickets.delete(ticketId);
    return { fee, duration: ticket.duration() };
  }

  stats() {
    return this.levels.map(l => ({
      level: l.number,
      total: l.spots.length,
      available: l.availableCount(),
      byType: l.availableByType(),
    }));
  }
}
\\\`\\\`\\\`

**Usage:**

\\\`\\\`\\\`js
const lot = new ParkingLot(
  [
    new Level(1, [
      new ParkingSpot('L1-01', SpotType.COMPACT, 1),
      new ParkingSpot('L1-02', SpotType.COMPACT, 1),
      new ParkingSpot('L1-03', SpotType.EV_CHARGING, 1),
    ]),
  ],
  new EVChargingPreferred(),
  new HourlyPricing({ car: 20, motorcycle: 10, truck: 30, ev: 25 })
);

const ticket = lot.park(new Car('KA01AB1234'));
// ...3 hours later
const result = lot.unpark(ticket.id);
console.log(result.fee);  // 60
\\\`\\\`\\\`

**Extensibility (OCP):**

- **New vehicle type:** add class extends Vehicle; update canFitIn rules.
- **New pricing rule:** new strategy class, no core edit.
- **New allocation algorithm:** new strategy class.
- **New spot type:** add SpotType enum; update canFitIn rules per vehicle.

**Thread safety:**

Concurrent entries → two cars same spot. Solutions:
- Mutex per level.
- Atomic compareAndSwap on \\\`occupied\\\` flag.
- DB-backed with row-level locks.

**Interview answer:**
"Parking lot design classes: ParkingLot top entity (holds Levels, strategies, ticket service), Level (holds Spots, finds available), ParkingSpot (type + occupied flag + vehicle ref), Vehicle (abstract + Car/Motorcycle/Truck/EV subclasses with canFitIn rules), Ticket (vehicle + spot + entryTime + status), AllocationStrategy (FirstFit, BestFit, EVChargingPreferred), PricingStrategy (Hourly, Tiered). Relationships: ParkingLot composition Levels (die together), Levels composition Spots, Spot occupied by Vehicle (association, nullable), Ticket associates Vehicle + Spot. park() iterates levels, finds spot via strategy, assigns, creates ticket. unpark() calculates fee via pricing strategy, releases spot. Extensibility OCP: new vehicle type → new subclass + rule update, new pricing → new strategy class — core ParkingLot untouched. Thread safety via mutex per level or DB row locks for concurrent entries."`,
    example: `// Full code shown above — key relationships:
/*
ParkingLot ───1..*──> Level ───1..*──> ParkingSpot ───0..1──> Vehicle
    │
    ├──> AllocationStrategy (Strategy)
    └──> PricingStrategy (Strategy)

Ticket ──────> Vehicle (assoc)
       ──────> ParkingSpot (assoc)
*/

// Quick usage:
const lot = new ParkingLot(
  [new Level(1, Array.from({ length: 50 }, (_, i) => {
    const type = i < 10 ? SpotType.COMPACT
               : i < 40 ? SpotType.REGULAR
               : i < 45 ? SpotType.LARGE
               : i < 48 ? SpotType.EV_CHARGING
               : SpotType.HANDICAP;
    return new ParkingSpot(\`L1-\${i}\`, type, 1);
  }))],
  new BestFit(),
  new HourlyPricing({ car: 20, motorcycle: 10, truck: 30, ev: 25 })
);

const car = new Car('MH01AB1234');
const ticket = lot.park(car);
// ... later
const { fee } = lot.unpark(ticket.id);
console.log(\`Pay \${fee} INR\`);

// Stats
console.log(lot.stats());`,
  },
  {
    question: "Design a library management system (borrow, return, fines)",
    difficulty: 'Hard',
    answer: `Core classes: **Book** (title, author, ISBN — shared across copies), **BookCopy** (physical copy with barcode, status: available/loaned/lost), **Member** (name, membershipLevel, maxLoans, activeLoans), **Loan** (copy, member, dueDate, returnedAt), **FinePolicy** (strategy for calculating late fees), **LibraryService** (orchestrator for borrow/return). Relationships: Book has many BookCopies (composition); Member has many Loans; Loan has one BookCopy + one Member. Business rules in domain: Member can't exceed max loans; book must be available; fine calculated on late return. Strategy pattern for FinePolicy (flat, per-day, exponential, free for premium). Extend with Reservation (hold a book that's loaned), Category (tagging), Fine (separate entity if multiple fines per loan).`,
    hinglish: `Library management — classic OOP design problem. Main entities + rules clearly model karne hain.

**Requirements:**

**Functional:**
- Members can borrow books with limits.
- Due date enforced; late returns incur fine.
- Multiple physical copies per book.
- Reserve books when unavailable.
- Track loans + history.

**Non-functional:**
- Extensible fine policies.
- Different membership tiers.
- Thread-safe concurrent borrowing.

**Entities:**

**Book — logical record:**
\\\`\\\`\\\`js
class Book {
  constructor(isbn, title, author, category, publishedYear) {
    this.isbn = isbn;
    this.title = title;
    this.author = author;
    this.category = category;
    this.publishedYear = publishedYear;
  }
}
\\\`\\\`\\\`

**BookCopy — physical copy:**
\\\`\\\`\\\`js
const CopyStatus = Object.freeze({
  AVAILABLE: 'available',
  LOANED: 'loaned',
  LOST: 'lost',
  MAINTENANCE: 'maintenance',
});

class BookCopy {
  constructor(barcode, book, location) {
    this.barcode = barcode;  // unique physical id
    this.book = book;
    this.location = location;
    this.status = CopyStatus.AVAILABLE;
    this.acquisitionDate = Date.now();
  }

  markLoaned() {
    if (this.status !== CopyStatus.AVAILABLE) {
      throw new Error(\\\`cannot loan — \\\${this.status}\\\`);
    }
    this.status = CopyStatus.LOANED;
  }

  markAvailable() {
    this.status = CopyStatus.AVAILABLE;
  }

  markLost() { this.status = CopyStatus.LOST; }
}
\\\`\\\`\\\`

Multiple BookCopies per Book — "Harry Potter" has 10 copies.

**Member:**
\\\`\\\`\\\`js
const MembershipLevel = Object.freeze({
  STANDARD: 'standard',
  PREMIUM: 'premium',
  STUDENT: 'student',
});

class Member {
  #activeLoans = new Set();

  constructor(id, name, email, level = MembershipLevel.STANDARD) {
    this.id = id;
    this.name = name;
    this.email = email;
    this.level = level;
    this.joinedAt = Date.now();
  }

  maxLoans() {
    const limits = {
      [MembershipLevel.STANDARD]: 3,
      [MembershipLevel.PREMIUM]: 10,
      [MembershipLevel.STUDENT]: 5,
    };
    return limits[this.level];
  }

  canBorrow() {
    return this.#activeLoans.size < this.maxLoans();
  }

  addLoan(loan) {
    if (!this.canBorrow()) throw new Error('loan limit reached');
    this.#activeLoans.add(loan);
  }

  removeLoan(loan) { this.#activeLoans.delete(loan); }

  get activeLoans() { return [...this.#activeLoans]; }
}
\\\`\\\`\\\`

**Loan:**
\\\`\\\`\\\`js
const LoanStatus = Object.freeze({
  ACTIVE: 'active',
  RETURNED: 'returned',
  OVERDUE: 'overdue',
});

class Loan {
  constructor(id, copy, member, loanPeriodDays = 14) {
    this.id = id;
    this.copy = copy;
    this.member = member;
    this.loanedAt = Date.now();
    this.dueDate = Date.now() + loanPeriodDays * 86400000;
    this.returnedAt = null;
    this.status = LoanStatus.ACTIVE;
    this.fine = 0;
  }

  isOverdue(now = Date.now()) {
    return !this.returnedAt && now > this.dueDate;
  }

  daysOverdue(now = Date.now()) {
    const ref = this.returnedAt || now;
    const over = ref - this.dueDate;
    return Math.max(0, Math.ceil(over / 86400000));
  }

  markReturned(now = Date.now()) {
    this.returnedAt = now;
    this.status = LoanStatus.RETURNED;
  }
}
\\\`\\\`\\\`

**FinePolicy — strategy:**
\\\`\\\`\\\`js
class FinePolicy {
  calculate(loan) { throw new Error('abstract'); }
}

class FlatFinePolicy extends FinePolicy {
  constructor(amount = 100) { super(); this.amount = amount; }
  calculate(loan) {
    return loan.isOverdue() ? this.amount : 0;
  }
}

class PerDayFinePolicy extends FinePolicy {
  constructor(perDay = 10) { super(); this.perDay = perDay; }
  calculate(loan) {
    return loan.daysOverdue() * this.perDay;
  }
}

class ExponentialFinePolicy extends FinePolicy {
  // 10, 20, 40, 80, 160... (double each day)
  calculate(loan) {
    const days = loan.daysOverdue();
    if (days === 0) return 0;
    return 10 * (2 ** (days - 1));
  }
}

class PremiumMemberFreePolicy extends FinePolicy {
  constructor(fallback) { super(); this.fallback = fallback; }
  calculate(loan) {
    if (loan.member.level === MembershipLevel.PREMIUM) return 0;
    return this.fallback.calculate(loan);
  }
}
\\\`\\\`\\\`

**Reservation (optional):**
\\\`\\\`\\\`js
class Reservation {
  constructor(id, member, book) {
    this.id = id;
    this.member = member;
    this.book = book;
    this.reservedAt = Date.now();
    this.notifiedAt = null;
    this.status = 'pending';  // pending → ready → fulfilled → expired
  }
}
\\\`\\\`\\\`

**LibraryService — facade:**
\\\`\\\`\\\`js
class LibraryService {
  constructor({ bookRepo, memberRepo, loanRepo, finePolicy, loanPeriodDays = 14 }) {
    this.bookRepo = bookRepo;
    this.memberRepo = memberRepo;
    this.loanRepo = loanRepo;
    this.finePolicy = finePolicy;
    this.loanPeriodDays = loanPeriodDays;
    this.reservations = new Map();
  }

  async borrow(memberId, isbn) {
    const member = await this.memberRepo.find(memberId);
    if (!member) throw new Error('member not found');

    // Enforce outstanding fines
    const unpaidFines = await this.loanRepo.outstandingFines(memberId);
    if (unpaidFines > 500) throw new Error('clear outstanding fines first');

    // Enforce max loans
    if (!member.canBorrow()) throw new Error(\\\`max loans (\\\${member.maxLoans()})\\\`);

    // Find available copy
    const copy = await this.bookRepo.findAvailableCopy(isbn);
    if (!copy) {
      // Offer reservation
      throw new Error('no copies available — reserve instead?');
    }

    copy.markLoaned();
    const loan = new Loan(uuid(), copy, member, this.loanPeriodDays);
    member.addLoan(loan);
    await this.loanRepo.save(loan);
    await this.bookRepo.saveCopy(copy);

    return loan;
  }

  async return(loanId) {
    const loan = await this.loanRepo.find(loanId);
    if (!loan) throw new Error('loan not found');
    if (loan.status === LoanStatus.RETURNED) throw new Error('already returned');

    loan.markReturned();
    const fine = this.finePolicy.calculate(loan);
    loan.fine = fine;
    loan.copy.markAvailable();
    loan.member.removeLoan(loan);

    await this.loanRepo.save(loan);
    await this.bookRepo.saveCopy(loan.copy);

    // Notify reservation queue
    if (this.reservations.has(loan.copy.book.isbn)) {
      const nextReserver = this.reservations.get(loan.copy.book.isbn)?.shift();
      if (nextReserver) await this.notifyAvailable(nextReserver, loan.copy);
    }

    return { fine, daysOverdue: loan.daysOverdue() };
  }

  async reserve(memberId, isbn) {
    const book = await this.bookRepo.findByIsbn(isbn);
    const reservation = new Reservation(uuid(), memberId, book);

    if (!this.reservations.has(isbn)) this.reservations.set(isbn, []);
    this.reservations.get(isbn).push(reservation);
    return reservation;
  }

  async notifyAvailable(reservation, copy) {
    reservation.status = 'ready';
    reservation.notifiedAt = Date.now();
    // Send notification (email/push)
    // Hold copy for 24h for this member
  }
}
\\\`\\\`\\\`

**Usage:**

\\\`\\\`\\\`js
const library = new LibraryService({
  bookRepo, memberRepo, loanRepo,
  finePolicy: new PremiumMemberFreePolicy(new PerDayFinePolicy(10)),
  loanPeriodDays: 14,
});

const loan = await library.borrow('M123', '978-0-14-312774-6');
console.log(\\\`due \\\${new Date(loan.dueDate)}\\\`);

// 20 days later (6 days overdue):
const result = await library.return(loan.id);
console.log(\\\`fine: \\\${result.fine}\\\`);  // 60 (6 days × 10)
\\\`\\\`\\\`

**Class diagram:**

\\\`\\\`\\\`
Book ────1────> *─── BookCopy
                       │
                       │ 0..1
                       ▼
Member ───1────> *─── Loan ──> BookCopy
                       │
                       │
                       ▼
                  FinePolicy (Strategy)

Member ───1────> *─── Reservation ──> Book
\\\`\\\`\\\`

**Extensibility (OCP):**

- New membership tier → add to enum + maxLoans logic.
- New fine policy → new class extending FinePolicy.
- Reservation → add to service.
- Categories/tags → add to Book.
- Multiple branches → add Branch entity.

**Edge cases:**

- Lost books: markLost() + fine replacement cost.
- Renewals: extend dueDate if no reservations pending.
- Member deactivation: can't borrow but can return.
- Book removed from catalog: existing loans unaffected.

**Interview answer:**
"Library system entities: Book (logical — isbn, title, author), BookCopy (physical — barcode, status), Member (level, maxLoans), Loan (copy, member, dueDate, returnedAt), FinePolicy strategy, Reservation (for unavailable books). Relationships: Book composition BookCopies (10 copies per book), Member has many Loans, Loan associates BookCopy + Member. Business rules in domain: member maxLoans check, outstanding fines block borrow, copy availability check. FinePolicy strategy: FlatFinePolicy, PerDayFinePolicy (10 × days), ExponentialFinePolicy, PremiumMemberFreePolicy (decorator wraps another). LibraryService facade: borrow validates + locks copy + creates loan, return releases copy + calculates fine + notifies reservation queue. Extensibility OCP: new tier/fine policy/branch → new class, core untouched. Thread safety: lock copy during borrow to avoid double-loan — DB row lock or mutex."`,
    example: `// Full borrow-return flow
const library = new LibraryService({
  bookRepo: { findAvailableCopy, saveCopy, findByIsbn },
  memberRepo: { find },
  loanRepo: { save, find, outstandingFines },
  finePolicy: new PerDayFinePolicy(10),
  loanPeriodDays: 14,
});

// Add books
const hp = new Book('978-0-14-312774-6', 'Harry Potter', 'J.K. Rowling', 'Fantasy', 1997);
const copies = [
  new BookCopy('BC001', hp, 'Shelf A1'),
  new BookCopy('BC002', hp, 'Shelf A1'),
  new BookCopy('BC003', hp, 'Shelf A2'),
];

// Member
const rahul = new Member('M123', 'Rahul', 'rahul@x.com', MembershipLevel.STANDARD);

// Borrow
const loan = await library.borrow('M123', hp.isbn);
console.log(\`Loan \${loan.id}, due \${new Date(loan.dueDate).toDateString()}\`);

// Simulate late return (18 days later — 4 days overdue)
Date.now = () => loan.loanedAt + 18 * 86400000;
const result = await library.return(loan.id);
console.log(\`Fine: \${result.fine}\`);  // 40 (4 × 10)

// Reserve when no copies available
copies.forEach(c => c.markLoaned());  // all loaned out
try {
  await library.borrow('M456', hp.isbn);
} catch (e) {
  await library.reserve('M456', hp.isbn);
}

// When a copy returns, notify next reserver
copies[0].markAvailable();
// Service.return() auto-notifies reservation queue`,
  },
  {
    question: "Design a rate limiter + notification system interfaces (LLD)",
    difficulty: 'Hard',
    answer: `**Rate limiter (LLD)**: expose \`isAllowed(key, cost=1)\` returning boolean + \`remaining\`. Interface \`RateLimiter\` with implementations: TokenBucket (allows bursts, refill per sec), SlidingWindow (sum of recent events), FixedWindow (simplest, boundary spikes). Store state in-memory (Map keyed) for single-instance or Redis for distributed. Thread-safe via atomic ops. **Notification system (LLD)**: \`NotificationChannel\` interface with \`send(user, message)\`; concrete EmailChannel, SMSChannel, PushChannel. \`NotificationService\` orchestrates: fetch user prefs, select channels, render template, call channels in parallel, track delivery. Template engine renders variables; UserPreferences gate opt-in; delivery status stored for audit. Both use Strategy + Factory patterns for extensibility.`,
    hinglish: `LLD level pe rate limiter aur notification system — class design focus (not full infrastructure).

**Rate Limiter LLD:**

Interface + strategy:
\\\`\\\`\\\`js
class RateLimiter {
  // Returns { allowed: bool, remaining: number, retryAfter: number }
  isAllowed(key, cost = 1) { throw new Error('abstract'); }
  reset(key) { throw new Error('abstract'); }
}

// Token Bucket — allows bursts
class TokenBucketLimiter extends RateLimiter {
  #buckets = new Map();  // key → { tokens, lastRefill }

  constructor({ capacity = 10, refillRatePerSec = 1 }) {
    super();
    this.capacity = capacity;
    this.refillRate = refillRatePerSec;
  }

  isAllowed(key, cost = 1) {
    const now = Date.now();
    let bucket = this.#buckets.get(key);

    if (!bucket) {
      bucket = { tokens: this.capacity, lastRefill: now };
      this.#buckets.set(key, bucket);
    }

    // Refill tokens based on elapsed time
    const elapsed = (now - bucket.lastRefill) / 1000;
    bucket.tokens = Math.min(this.capacity, bucket.tokens + elapsed * this.refillRate);
    bucket.lastRefill = now;

    if (bucket.tokens >= cost) {
      bucket.tokens -= cost;
      return {
        allowed: true,
        remaining: Math.floor(bucket.tokens),
        retryAfter: 0,
      };
    }

    const deficit = cost - bucket.tokens;
    return {
      allowed: false,
      remaining: Math.floor(bucket.tokens),
      retryAfter: deficit / this.refillRate,
    };
  }

  reset(key) { this.#buckets.delete(key); }
}

// Sliding Window — smoother
class SlidingWindowLimiter extends RateLimiter {
  #windows = new Map();  // key → [timestamps]

  constructor({ limit = 100, windowMs = 60000 }) {
    super();
    this.limit = limit;
    this.windowMs = windowMs;
  }

  isAllowed(key, cost = 1) {
    const now = Date.now();
    const cutoff = now - this.windowMs;

    let window = this.#windows.get(key);
    if (!window) {
      window = [];
      this.#windows.set(key, window);
    }

    // Purge old timestamps
    while (window.length && window[0] < cutoff) window.shift();

    if (window.length + cost > this.limit) {
      return {
        allowed: false,
        remaining: Math.max(0, this.limit - window.length),
        retryAfter: (window[0] + this.windowMs - now) / 1000,
      };
    }

    for (let i = 0; i < cost; i++) window.push(now);
    return { allowed: true, remaining: this.limit - window.length, retryAfter: 0 };
  }
}

// Fixed Window — simplest
class FixedWindowLimiter extends RateLimiter {
  #counts = new Map();  // key → { count, windowStart }

  constructor({ limit = 100, windowMs = 60000 }) {
    super();
    this.limit = limit;
    this.windowMs = windowMs;
  }

  isAllowed(key, cost = 1) {
    const now = Date.now();
    const windowStart = Math.floor(now / this.windowMs) * this.windowMs;

    let entry = this.#counts.get(key);
    if (!entry || entry.windowStart !== windowStart) {
      entry = { count: 0, windowStart };
      this.#counts.set(key, entry);
    }

    if (entry.count + cost > this.limit) {
      return {
        allowed: false,
        remaining: 0,
        retryAfter: (windowStart + this.windowMs - now) / 1000,
      };
    }

    entry.count += cost;
    return { allowed: true, remaining: this.limit - entry.count, retryAfter: 0 };
  }
}
\\\`\\\`\\\`

**Composite limiter (tiered — IP + user + endpoint):**
\\\`\\\`\\\`js
class CompositeLimiter extends RateLimiter {
  constructor(limiters) {
    super();
    this.limiters = limiters;  // [{ keyFn, limiter }]
  }

  isAllowed(req, cost = 1) {
    for (const { keyFn, limiter } of this.limiters) {
      const result = limiter.isAllowed(keyFn(req), cost);
      if (!result.allowed) return result;
    }
    return { allowed: true, remaining: Infinity, retryAfter: 0 };
  }
}

// Usage in Express middleware
const limiter = new CompositeLimiter([
  { keyFn: req => \\\`ip:\\\${req.ip}\\\`, limiter: new TokenBucketLimiter({ capacity: 100, refillRatePerSec: 10 }) },
  { keyFn: req => \\\`user:\\\${req.user?.id || 'anon'}\\\`, limiter: new SlidingWindowLimiter({ limit: 1000, windowMs: 3600000 }) },
]);

app.use((req, res, next) => {
  const result = limiter.isAllowed(req);
  if (!result.allowed) {
    res.set('Retry-After', Math.ceil(result.retryAfter));
    return res.status(429).json({ error: 'rate_limited' });
  }
  res.set('X-RateLimit-Remaining', result.remaining);
  next();
});
\\\`\\\`\\\`

---

**Notification System LLD:**

\\\`\\\`\\\`js
// Channel interface
class NotificationChannel {
  async send(recipient, message) { throw new Error('abstract'); }
  get channelType() { throw new Error('abstract'); }
}

// Concrete channels
class EmailChannel extends NotificationChannel {
  constructor(sender) { super(); this.sender = sender; }
  async send(recipient, message) {
    if (!recipient.email) throw new Error('no email');
    return await this.sender.sendEmail({
      to: recipient.email,
      subject: message.subject,
      html: message.body,
    });
  }
  get channelType() { return 'email'; }
}

class SMSChannel extends NotificationChannel {
  constructor(twilio) { super(); this.twilio = twilio; }
  async send(recipient, message) {
    if (!recipient.phone) throw new Error('no phone');
    return await this.twilio.messages.create({
      to: recipient.phone,
      body: message.body.substring(0, 160),  // SMS char limit
    });
  }
  get channelType() { return 'sms'; }
}

class PushChannel extends NotificationChannel {
  constructor(fcm) { super(); this.fcm = fcm; }
  async send(recipient, message) {
    if (!recipient.deviceTokens?.length) throw new Error('no device');
    const results = await Promise.all(
      recipient.deviceTokens.map(token =>
        this.fcm.send({ token, notification: { title: message.subject, body: message.body } })
      )
    );
    return results;
  }
  get channelType() { return 'push'; }
}

// Template engine
class TemplateEngine {
  render(template, variables) {
    return template.replace(/\\\\\\\${(\\\w+)}/g, (_, key) => variables[key] ?? '');
  }
}

// User preferences
class UserPreferences {
  constructor(prefs = {}) {
    // { email: { order_updates: true, marketing: false }, sms: { ... } }
    this.prefs = prefs;
  }
  isEnabled(channel, notificationType) {
    return this.prefs[channel]?.[notificationType] ?? true;
  }
  isQuietHours() {
    const hour = new Date().getHours();
    return hour < 8 || hour > 22;  // 10pm - 8am
  }
}

// Delivery tracking
class Delivery {
  constructor(id, user, channel, template, data) {
    this.id = id;
    this.userId = user.id;
    this.channel = channel;
    this.template = template;
    this.data = data;
    this.status = 'queued';
    this.sentAt = null;
    this.error = null;
  }
}

// Notification service — facade
class NotificationService {
  constructor({ channels, templateEngine, userRepo, templateRepo, deliveryRepo }) {
    this.channelsByType = new Map(channels.map(c => [c.channelType, c]));
    this.templateEngine = templateEngine;
    this.userRepo = userRepo;
    this.templateRepo = templateRepo;
    this.deliveryRepo = deliveryRepo;
  }

  async notify({ userId, templateId, channels = null, data = {} }) {
    const user = await this.userRepo.find(userId);
    const template = await this.templateRepo.find(templateId);
    const prefs = new UserPreferences(user.notificationPrefs);

    const useChannels = channels || template.defaultChannels;

    const results = [];
    for (const channelType of useChannels) {
      // Pref gate
      if (!prefs.isEnabled(channelType, template.type)) {
        results.push({ channel: channelType, skipped: 'opted out' });
        continue;
      }

      // Quiet hours for non-critical
      if (template.type === 'marketing' && prefs.isQuietHours()) {
        results.push({ channel: channelType, skipped: 'quiet hours' });
        continue;
      }

      const channel = this.channelsByType.get(channelType);
      if (!channel) continue;

      const message = {
        subject: this.templateEngine.render(template.subject, data),
        body: this.templateEngine.render(template.body, data),
      };

      const delivery = new Delivery(uuid(), user, channelType, templateId, data);
      await this.deliveryRepo.save(delivery);

      try {
        await channel.send(user, message);
        delivery.status = 'sent';
        delivery.sentAt = Date.now();
      } catch (e) {
        delivery.status = 'failed';
        delivery.error = e.message;
      }

      await this.deliveryRepo.save(delivery);
      results.push({ channel: channelType, status: delivery.status });
    }

    return results;
  }
}
\\\`\\\`\\\`

**Usage:**

\\\`\\\`\\\`js
const service = new NotificationService({
  channels: [new EmailChannel(sendgrid), new SMSChannel(twilio), new PushChannel(fcm)],
  templateEngine: new TemplateEngine(),
  userRepo, templateRepo, deliveryRepo,
});

await service.notify({
  userId: 'u123',
  templateId: 'order_confirmed',
  channels: ['email', 'push'],
  data: { orderId: 'O456', total: 500, name: 'Rahul' },
});
\\\`\\\`\\\`

**Class diagram:**

\\\`\\\`\\\`
NotificationService
  ├─ Map<ChannelType, NotificationChannel>   (Strategy)
  │    ├─ EmailChannel
  │    ├─ SMSChannel
  │    └─ PushChannel
  ├─ TemplateEngine
  ├─ UserPreferences
  └─ Delivery  (for tracking)
\\\`\\\`\\\`

**Extensibility:**

- New channel (Slack, WhatsApp) → new NotificationChannel class.
- New template type → add to template repo.
- Rate limiting per user → wrap channel with decorator (rate-limit decorator).
- Scheduled notifications → add Scheduler class.

**Interview answer:**
"LLD Rate Limiter: RateLimiter interface with isAllowed(key, cost) → {allowed, remaining, retryAfter}. Concrete strategies: TokenBucket (bursts allowed, refill-rate based), SlidingWindow (recent timestamps, smoother), FixedWindow (simplest, spike at boundaries). State in-memory Map (single instance) ya Redis (distributed). CompositeLimiter tiered rules (IP + user + endpoint) — short-circuit on first deny. Express middleware me Retry-After + X-RateLimit-Remaining headers. LLD Notification: NotificationChannel interface send(recipient, message) + channelType getter. Concrete: EmailChannel (SendGrid), SMSChannel (Twilio), PushChannel (FCM). TemplateEngine renders variables. UserPreferences gates opt-in per (channel, type) + quiet hours. NotificationService facade: fetch user+template → check prefs → render → call channels → store Delivery for audit + status. Extensibility: new channel (Slack) → new class implements interface, core service untouched. Can wrap channel with rate-limit decorator for per-user send quota."`,
    example: `// Token bucket with Lua-equivalent atomic (simulation)
class AtomicTokenBucket {
  #state = new Map();
  #lock = new Set();  // per-key async mutex

  constructor(capacity, refillRate) {
    this.capacity = capacity;
    this.refillRate = refillRate;
  }

  async check(key, cost = 1) {
    // Simple spin-wait lock (JS single-thread but promise microtasks can interleave)
    while (this.#lock.has(key)) await new Promise(r => setImmediate(r));
    this.#lock.add(key);

    try {
      const now = Date.now();
      let s = this.#state.get(key) || { tokens: this.capacity, ts: now };
      const elapsed = (now - s.ts) / 1000;
      s.tokens = Math.min(this.capacity, s.tokens + elapsed * this.refillRate);
      s.ts = now;

      if (s.tokens >= cost) {
        s.tokens -= cost;
        this.#state.set(key, s);
        return { allowed: true, remaining: Math.floor(s.tokens) };
      }
      this.#state.set(key, s);
      return { allowed: false, remaining: Math.floor(s.tokens) };
    } finally {
      this.#lock.delete(key);
    }
  }
}

// Notification with per-user rate limit decorator
class RateLimitedChannel extends NotificationChannel {
  constructor(inner, limiter, perUserCapacity = 10, refillPerHour = 10) {
    super();
    this.inner = inner;
    this.limiter = limiter;
  }

  get channelType() { return this.inner.channelType; }

  async send(recipient, message) {
    const key = \`\${this.inner.channelType}:\${recipient.id}\`;
    const result = await this.limiter.check(key);
    if (!result.allowed) throw new Error('user rate limit exceeded');
    return await this.inner.send(recipient, message);
  }
}

// Wrap email channel with rate limiting
const rateLimitedEmail = new RateLimitedChannel(
  new EmailChannel(sendgrid),
  new AtomicTokenBucket(10, 10 / 3600),  // 10/hr
);`,
  },

];
