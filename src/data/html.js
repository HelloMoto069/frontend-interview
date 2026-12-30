export const html = [
  {
    question: "Semantic HTML and why it matters",
    difficulty: 'Easy',
    answer: `Semantic HTML means using elements that describe the meaning of the content, not just the look — header, nav, main, section, article, aside, footer, figure, time, and so on.

Three reasons this matters in real projects:

First, accessibility. Screen readers rely on semantic landmarks to help users jump through a page. A screen reader can announce "navigation" or "main content" and let users skip there directly. Using divs for everything strips this away.

Second, SEO. Search engines use semantics to understand the structure — what's the main content, what's the heading hierarchy, what's an aside versus an article. Clean semantics help ranking and rich snippets.

Third, maintainability. When another developer opens your markup, <article>, <nav> and <main> are self-documenting in a way <div class="section"> is not.

I default to semantic tags, use ARIA only when native semantics aren't enough, and keep heading levels (h1–h3) in a sensible hierarchy.`,
    hinglish: `Semantic HTML modern web development ki foundation hai. Interview me sabse pehla HTML question yahi hota hai — "semantic HTML kya hai aur matter kyun karti hai".

**Semantic HTML kya hai:**

Elements jo CONTENT ka MEANING describe karte hain, visual appearance nahi. Tag dekhte hi samajh aata hai andar kya hai.

Non-semantic (div-soup):
<div class="header">
  <div class="nav">
    <div class="link">Home</div>
  </div>
</div>
<div class="main">
  <div class="article">
    <div class="title">Hello</div>
    <div class="text">Lorem ipsum...</div>
  </div>
</div>

Yahan tags se kuch pata nahi chalta — class names se guess karni padegi.

Semantic:
<header>
  <nav>
    <a href="/">Home</a>
  </nav>
</header>
<main>
  <article>
    <h1>Hello</h1>
    <p>Lorem ipsum...</p>
  </article>
</main>

Tag dekhte hi structure clear hai.

**HTML5 semantic elements:**

**Structural:**
- <header> — top content (logo, nav, title).
- <nav> — navigation links.
- <main> — main content (one per page).
- <section> — thematic grouping.
- <article> — self-contained content (blog post, comment, product).
- <aside> — related or tangential content.
- <footer> — bottom content.

**Content:**
- <h1>-<h6> — headings (hierarchy).
- <p> — paragraphs.
- <ul>/<ol>/<li> — lists.
- <blockquote> — quotations.
- <figure>/<figcaption> — images with captions.
- <time> — date/time values.
- <mark> — highlighted text.
- <code>/<pre> — code.
- <address> — contact info.

**Interactive:**
- <button> — actions.
- <a> — links.
- <form> — data entry.
- <label>/<input>/<textarea>/<select> — form controls.
- <details>/<summary> — expandable content.
- <dialog> — modals.

**Why semantic HTML matters — 3 major benefits:**

**1. Accessibility — the biggest reason:**

Screen readers (NVDA, JAWS, VoiceOver) semantic tags ko landmarks treat karte hain. Users directly jump kar sakte hain.

Visually impaired user:
- "Landmarks" command — <header>, <nav>, <main>, <aside>, <footer> list dikhati hai.
- "Headings" command — h1, h2, h3 hierarchy.
- "Lists" command.

Example scenario:
Screen reader says "Main landmark, article, Heading level 1 'Blog Post Title'".

Divs ke saath:
"Div, div, div, Static Text 'Blog Post Title'".

Blind user ke liye div-soup navigation hell.

Native semantics automatic ARIA roles:
<nav> = aria role="navigation"
<main> = aria role="main"
<article> = aria role="article"
<header> = aria role="banner"

Manual ARIA add karne ki zaroorat nahi.

**2. SEO — search engines samajhte hain:**

Google, Bing structure parse karte hain:
- Main content kya hai (<main>, <article>).
- Navigation (<nav>) ignore kar sakte hain (menu noise).
- Heading hierarchy — topic structure.
- <time> — publication date.
- <address> — business info.

Google's spider likes:
- Clear hierarchy.
- Semantic structure.
- Rich snippets eligibility.
- Mobile-friendly indicators.

Properly semantic page = better rankings.

**3. Maintainability — developers ke liye:**

Doosra developer code dekhta hai:
<div class="container">
  <div class="header-bar">
    <div class="top-menu">...</div>
  </div>
</div>

Confusing. Class naming convention follow karna pada.

vs:
<header>
  <nav>
    <ul>...</ul>
  </nav>
</header>

Self-explanatory. No class naming needed.

**4. Framework support:**

React, Angular, Vue — sab semantic HTML ko priority dete hain. Component libraries (Material UI, Chakra) semantic elements use karte hain internally.

**5. Default styles:**

Browsers me semantic elements ke sensible defaults:
- <button> keyboard activatable.
- <a> focusable.
- <input> form validation.

Divs ko manually karna padta hai.

**Common mistakes:**

**1. Button vs div:**
<div onClick={handleClick}>Save</div>

Bad:
- Not keyboard activatable.
- No role="button".
- No focus ring.
- Screen reader "static text".

Correct:
<button type="button" onClick={handleClick}>Save</button>

**2. a vs button:**
Link navigates (<a href="...">).
Button does action (<button type="button">).

Wrong:
<a onClick={deleteItem}>Delete</a> /* no href, mimics button */

Correct:
<button type="button" onClick={deleteItem}>Delete</button>

**3. Multiple h1:**
Pehle rule — one h1 per page. HTML5 me section me bhi h1 OK (sectioning root).
Modern practice: one h1 per view for clarity, hierarchy with h2/h3/h4.

**4. Non-list items in div:**
<div>Item 1</div>
<div>Item 2</div>
<div>Item 3</div>

Should be:
<ul>
  <li>Item 1</li>
  <li>Item 2</li>
  <li>Item 3</li>
</ul>

Screen reader announces "List of 3 items".

**5. <p> for everything:**
Not everything is a paragraph. Use appropriate elements:
<h2> for headings.
<figcaption> for image captions.
<time> for dates.

**Advanced semantic patterns:**

**1. Article with time:**
<article>
  <header>
    <h2>Blog Post Title</h2>
    <time datetime="2026-01-15">January 15, 2026</time>
    <address>By <a href="/author">Author</a></address>
  </header>
  <p>Content...</p>
  <footer>
    <p>Tags: <a href="/tags/react">React</a></p>
  </footer>
</article>

**2. Multiple sections:**
<main>
  <section aria-labelledby="intro-heading">
    <h2 id="intro-heading">Introduction</h2>
    <p>...</p>
  </section>
  <section aria-labelledby="features-heading">
    <h2 id="features-heading">Features</h2>
    <p>...</p>
  </section>
</main>

**3. Dialog element:**
<dialog id="modal">
  <h2>Confirm</h2>
  <p>Are you sure?</p>
  <button onClick="close()">Cancel</button>
</dialog>

Native modal — keyboard trap, backdrop, focus management automatic.

**4. Details/Summary:**
<details>
  <summary>FAQ: What is React?</summary>
  <p>React is a UI library...</p>
</details>

Native collapse without JavaScript.

**5. Progress indicator:**
<progress value="70" max="100">70%</progress>

**ARIA — "No ARIA is better than bad ARIA":**

Golden rule from WAI (Web Accessibility Initiative):
- Native semantics pehle try karo.
- ARIA tabhi use karo jab native nahi.
- Wrong ARIA worse than no ARIA.

Examples:
- <button type="button"> — no ARIA needed.
- <div role="button"> — needs ARIA + tabindex + keyboard handling.

ARIA complementary, not replacement.

**Common ARIA patterns:**

aria-label — accessible name:
<button aria-label="Close dialog">×</button>

aria-labelledby — reference to other element:
<section aria-labelledby="hero-title">
  <h1 id="hero-title">Welcome</h1>
</section>

aria-describedby — additional info:
<input aria-describedby="password-hint">
<small id="password-hint">8+ chars, mixed case</small>

aria-live — screen reader announcements:
<div aria-live="polite">Loading complete</div>

aria-hidden — hide from screen reader:
<span aria-hidden="true">👁</span>
<span>View</span>

**Structure template:**

<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Page Title</title>
</head>
<body>
  <header>
    <h1>Site Name</h1>
    <nav aria-label="Primary">
      <ul>
        <li><a href="/">Home</a></li>
      </ul>
    </nav>
  </header>

  <main>
    <article>
      <h1>Article Title</h1>
      <p>Content...</p>
    </article>

    <aside aria-label="Related">
      <h2>Related Links</h2>
    </aside>
  </main>

  <footer>
    <small>© 2026</small>
  </footer>
</body>
</html>

**Interview answer:**
"Semantic HTML means tags describe content meaning, not just appearance — <header>, <nav>, <main>, <article>, <section>, <aside>, <footer>, <figure>, <time>. 3 reasons matter: (1) Accessibility — screen readers landmarks use karke jump kar sakte hain (main content pe, navigation pe); native semantics automatic ARIA roles deti hain. (2) SEO — search engines structure samajhte hain, main content identify karte hain, heading hierarchy parse karte hain. (3) Maintainability — <article> self-explanatory hai <div class='post'> se, doosra developer code open kare to dikhe. Rule: native tag pehle, ARIA last resort — 'No ARIA is better than bad ARIA' (WAI). Common mistakes: div onClick ki jagah button type='button', <a> navigation me, <button> actions me. Advanced: <article> inside <section>, <time datetime='2026-01-15'>, <details>/<summary> native collapse, <dialog> native modals. ARIA complementary — aria-label, aria-labelledby, aria-live for dynamic content, aria-hidden decorative ke liye."`,
    example: `<header>
  <nav aria-label="Primary">...</nav>
</header>
<main>
  <article>
    <h1>Title</h1>
    <section>
      <h2>Intro</h2>
      <p>...</p>
    </section>
  </article>
  <aside>Related</aside>
</main>
<footer>...</footer>`,
  },

  {
    question: "Block vs inline vs inline-block",
    difficulty: 'Easy',
    answer: `Block elements take the full width of their container, start on a new line, and respect width, height, margin and padding on all sides. Examples: div, p, h1, section.

Inline elements sit within the text flow, take only as much width as needed, and ignore width/height. Vertical margin and padding are respected visually but don't push surrounding block boxes. Examples: span, a, strong, em.

Inline-block flows inline like text but accepts width, height and margin on all sides like a block — it's the "best of both worlds" when you want a button or chip that sits next to text but has sizing.

In modern layouts, this concept is less day-to-day — Flexbox and Grid handle most sizing. But it still matters for form controls, inline links inside paragraphs, and lightweight decorations.`,
    hinglish: `HTML elements default rendering 3 main categories me hoti hai — block, inline, inline-block. CSS display property se change ho sakti hai. Interview me specifically difference puchte hain.

**Block elements:**

Behavior:
- **Full width** — parent ki puri width lete hain.
- **New line** — har block naye line pe start.
- **Width/height** — respect karte hain both.
- **Margin + Padding** — all sides respect.
- **Can contain** other block aur inline elements.

Examples:
- <div> — generic container.
- <p> — paragraph.
- <h1>-<h6> — headings.
- <header>, <footer>, <main>, <section>, <article>, <aside>, <nav>.
- <ul>, <ol>, <li>.
- <form>, <fieldset>.
- <blockquote>, <pre>.

**Example:**
<div>First block</div>
<div>Second block</div>

Visual:
┌──────────────────────┐
│ First block          │
└──────────────────────┘
┌──────────────────────┐
│ Second block         │
└──────────────────────┘

Each takes full width, stack vertically.

**Inline elements:**

Behavior:
- **Content width** — sirf content ki zaroori width.
- **No new line** — text flow me hi rehte hain.
- **Width/height IGNORED** — set karne pe effect nahi.
- **Horizontal margin/padding** — respected, pushes neighbors.
- **Vertical margin/padding** — visual me dikhte hain lekin surrounding block boxes ko push nahi karte (overlap possible).
- **Can contain** only other inline elements (mostly).

Examples:
- <span> — generic inline container.
- <a> — hyperlinks.
- <strong>, <em>, <b>, <i>, <u> — text emphasis.
- <code>, <kbd>, <samp> — code snippets.
- <img>, <input>, <button>, <select>, <textarea> — form/media (actually inline-level with replaced content).
- <abbr>, <cite>, <time>.

**Example:**
This is <span>inline</span> and <strong>strong</strong> text.

Visual (all on one line):
This is inline and strong text.

**Inline-block — hybrid:**

Behavior:
- **Content width** OR explicit width.
- **No new line** — text flow me, next to text.
- **Width/height RESPECTED** — like block.
- **All margins/padding** respected like block.
- **Best of both** — inline positioning with block sizing.

Example:
<p>
  Price: <span style="display: inline-block; width: 80px; text-align: right;">$99.99</span>
</p>

Span inline position me rehta hai but 80px width enforce karta hai.

**CSS display values — not just these 3:**

Main display values:
- block.
- inline.
- inline-block.
- flex / inline-flex.
- grid / inline-grid.
- table / table-row / table-cell.
- list-item.
- none (not rendered).

**Change behavior via CSS:**

div normally block:
div { display: inline; } /* now inline */

span normally inline:
span { display: block; } /* now block */

Any element can be any display type.

**Specific behaviors:**

**1. Margin collapse (block only):**

Adjacent block elements ki vertical margins collapse ho jati hain:

.a { margin-bottom: 20px; }
.b { margin-top: 30px; }

Expected gap: 50px.
Actual: 30px (larger wins).

Inline elements me margin collapse nahi hoti.
Flex/grid items me nahi hoti.

**2. Width/height on inline — ignored:**

<span style="width: 100px; height: 100px;">Hello</span>

Rendered: Hello (natural size, 100px ignored).

Solution: display: inline-block ya block.

**3. Vertical padding on inline — visual but no push:**

<p>
  <span style="padding: 10px; background: yellow;">tag</span>
  Text continues
</p>

Span ka vertical padding yellow dikhayi dega par surrounding text push nahi hoga — overlap possible.

**4. Button/input special:**

<button>, <input>, <select> are "inline-block by default" or "inline replaced elements". Width/height respect karte hain.

**5. Table display — grid before grid:**

Old-school layouts used display: table:
.row { display: table; }
.col { display: table-cell; }

Flexbox/Grid se obsolete but legacy me milta hai.

**Modern usage:**

Modern CSS me Flexbox aur Grid ka dominance:

.container {
  display: flex;
  /* ya */
  display: grid;
}

Items automatically arrange — block/inline concept flex/grid context me alag.

But basic understanding still matters for:
- Form controls.
- Inline icons.
- Text decorations.
- Legacy code.

**Common patterns:**

**1. Icon + text alignment:**
<button>
  <span class="icon"></span>
  <span>Click me</span>
</button>

Icon span inline — needs display: inline-block for size.

**2. Badges / chips:**
<p>
  Status: <span class="chip">Active</span>
</p>

Chip typically inline-block for padding/border.

**3. Form buttons on same line:**
<form>
  <button>Save</button>
  <button>Cancel</button>
</form>

Buttons inline-block by default — side by side.

**4. Converting block list to inline nav:**
<nav>
  <ul>
    <li><a href="/">Home</a></li>
    <li><a href="/about">About</a></li>
  </ul>
</nav>

CSS:
nav ul { display: flex; gap: 16px; }
nav li { list-style: none; }

Modern — flex handles layout.

**Inline-block tricks:**

**1. Centering text with specific width:**
.label {
  display: inline-block;
  min-width: 100px;
  text-align: center;
}

**2. Vertical alignment:**
.icon {
  display: inline-block;
  vertical-align: middle;
}

inline-block elements vertical-align respond karte hain (default: baseline).

**3. Whitespace between inline-blocks:**

<div class="btn">A</div>
<div class="btn">B</div>

.btn { display: inline-block; }

Browser me gap aati hai between A aur B (whitespace in HTML renders as space). Hacks:
- HTML me newlines remove karo.
- Comments me whitespace daalo.
- font-size: 0 on parent.
- Modern: use flex gap.

**Deprecated / changing:**

HTML5 me:
- <a> can wrap block elements now (not just inline). Common for cards:
  <a href="/post">
    <article>
      <h2>Title</h2>
      <p>...</p>
    </article>
  </a>

- <small>, <strong> can be semantic inline.

**Interview answer:**
"HTML elements default rendering 3 types me hota hai. Block elements (<div>, <p>, <h1>, <section>, <main>, <article>, <header>, <footer>) full width lete hain, naye line pe start, width/height/margin/padding all respect karte hain. Inline elements (<span>, <a>, <strong>, <em>, <code>) text flow me rehte hain, sirf content width, width/height ignored, vertical margin/padding visually dikhta hai but surrounding block boxes ko push nahi karta — overlap possible. Inline-block best of both — inline positioning (text flow me) with block-style sizing (width/height/margin respect) — buttons, chips, badges, icon+text combos ke liye perfect. CSS display property se any element ka behavior change kar sakte hain — div ko inline, span ko block. Modern layouts Flexbox aur Grid use karte hain jo apni rules provide karte hain, but basic understanding still matters forms, inline icons, text decorations, legacy maintenance ke liye. Important gotchas: block elements ke beech margin collapse (larger vertical margin wins); inline elements pe width/height ineffective; whitespace between inline-blocks visual gap deti hai (HTML comments ya flex gap se avoid)."`,
    example: `<p>
  Hello <span style="display:inline-block;width:80px;background:#ccc">chip</span> world
</p>`,
  },

  {
    question: "Forms, labels and accessibility",
    difficulty: 'Medium',
    answer: `Every form control should have a proper <label> associated with it. Two ways: wrap the input inside the label, or use label htmlFor matching the input's id. Without a real label, screen readers announce nothing useful and clicks on the label don't focus the input.

Use the right input types — email, tel, number, date, url — so browsers and mobile keyboards adjust automatically. Add autocomplete attributes so password managers and the browser can help users.

Group related fields with fieldset and legend. Use aria-describedby for hints and aria-invalid plus aria-live for error messages, so assistive technology announces them.

Buttons inside a form default to type="submit". Set type="button" when you don't want submission — a very common bug source.

Native form validation (required, minlength, pattern) is a good baseline; combine with JS validation when you need richer messages.`,
    hinglish: `Forms web ka backbone hain — login, signup, checkout, search sab forms hi hain. Accessibility yahan critical hai kyunki form ek user flow ka core part hoti hai. Interview me specifically "accessible form kaise banate ho" puchte hain.

**Labels — the foundation:**

Har form control ke saath proper label ZAROORI hai. 2 ways:

**Approach 1 — htmlFor + id (preferred):**
<label htmlFor="email">Email Address</label>
<input id="email" type="email" />

Click on label → input focus.
Screen reader "Email Address, edit text".

**Approach 2 — Wrapping:**
<label>
  Email Address
  <input type="email" />
</label>

Visually different but accessibility same.

**Why labels matter:**
- Screen readers announce label when input focused.
- Clicking label focuses input (bigger tap target).
- Mobile UX better.
- Legal requirement (accessibility laws).

**Without label — accessibility disaster:**
<input type="email" placeholder="Email" />

Screen reader: "Edit text". User has no idea what to type.

**Placeholder != label:**
Placeholders can supplement labels but NOT replace them:
- Disappear when typing.
- Low contrast.
- No click-focus.
- Not announced consistently.

**Input types — mobile keyboards + validation:**

Correct input type use karo:

<input type="email" /> — mobile keyboard me @ button.
<input type="tel" /> — phone keypad.
<input type="number" /> — numeric keyboard.
<input type="url" /> — URL-friendly keyboard.
<input type="date" /> — date picker.
<input type="time" /> — time picker.
<input type="password" /> — hidden text.
<input type="search" /> — clear button on mobile.

Browser automatic validation:
- type="email" — valid email format.
- type="url" — valid URL.
- type="number" — numbers only.

**Autocomplete — password managers enable:**

autocomplete attribute password managers aur browsers ko hint deta hai:

<input type="email" autoComplete="email" />
<input type="tel" autoComplete="tel" />
<input type="password" autoComplete="current-password" />
<input type="password" autoComplete="new-password" />

Common values:
- name, email, tel, username.
- new-password, current-password.
- street-address, postal-code, country.
- cc-number, cc-exp, cc-csc (credit card).

Autofill speed-up + accessibility (less typing for motor-impaired).

**Required and validation:**

Native HTML validation:
<input required />
<input type="email" required />
<input pattern="[0-9]{10}" title="10 digit phone number" />
<input minLength="8" maxLength="20" />
<input min="18" max="100" type="number" />

Styling invalid:
input:invalid { border-color: red; }
input:valid { border-color: green; }

Caveat: :invalid matches empty required fields by default. Use :placeholder-shown trick:
input:not(:placeholder-shown):invalid { border-color: red; }

**Fieldset + Legend — grouping:**

Related inputs group karna:

<fieldset>
  <legend>Shipping Address</legend>
  <label htmlFor="street">Street</label>
  <input id="street" />
  <label htmlFor="city">City</label>
  <input id="city" />
</fieldset>

Screen reader: "Group, Shipping Address, Street, edit text".

Radio groups me essential:
<fieldset>
  <legend>Preferred Contact</legend>
  <label><input type="radio" name="contact" value="email" /> Email</label>
  <label><input type="radio" name="contact" value="phone" /> Phone</label>
</fieldset>

**Error messages — accessible:**

Error handling:
<label htmlFor="email">Email</label>
<input
  id="email"
  type="email"
  aria-describedby="email-error"
  aria-invalid="true"
/>
<span id="email-error" role="alert">Please enter a valid email</span>

aria-describedby — links input to error message.
aria-invalid="true" — screen reader announces "invalid".
role="alert" — error announced immediately.

For live validation:
<div aria-live="polite" aria-atomic="true">
  {error && <span>{error}</span>}
</div>

**Button types — classic bug:**

Button in form defaults to type="submit":
<form>
  <button>Save</button> <!-- submits form -->
  <button onClick={cancel}>Cancel</button> <!-- also submits! Bug! -->
</form>

Fix:
<form>
  <button type="submit">Save</button>
  <button type="button" onClick={cancel}>Cancel</button>
</form>

Common React bug — Cancel button accidentally submits form.

**Hint text — accessible hints:**

<label htmlFor="password">Password</label>
<input
  id="password"
  type="password"
  aria-describedby="password-hint"
/>
<small id="password-hint">8+ characters, mix of letters and numbers</small>

**Required indicator:**

Visual:
<label>Email <span aria-hidden="true">*</span></label>
<input required aria-required="true" />

aria-required pointer for screen readers.
aria-hidden="true" on visual indicator — asterisk decorative, text announces requirement.

**Readonly vs Disabled:**

<input readOnly value="Can see, can't edit" />
<input disabled value="Can see, can't edit, skipped in tab, not submitted" />

readOnly: Value sends with form, keyboard accessible.
disabled: Not submitted, skipped in tab.

Use readOnly for display-only fields in editable forms.

**Complete accessible form example:**

<form onSubmit={handleSubmit} noValidate>
  <h2>Create Account</h2>

  <div>
    <label htmlFor="fullName">Full Name</label>
    <input
      id="fullName"
      name="fullName"
      type="text"
      autoComplete="name"
      required
      aria-describedby={errors.fullName ? "fullName-error" : undefined}
      aria-invalid={!!errors.fullName}
    />
    {errors.fullName && (
      <span id="fullName-error" role="alert">
        {errors.fullName}
      </span>
    )}
  </div>

  <div>
    <label htmlFor="email">Email</label>
    <input
      id="email"
      name="email"
      type="email"
      autoComplete="email"
      required
      aria-describedby="email-hint"
    />
    <small id="email-hint">We'll never share your email.</small>
  </div>

  <div>
    <label htmlFor="password">Password</label>
    <input
      id="password"
      name="password"
      type="password"
      autoComplete="new-password"
      required
      minLength="8"
      aria-describedby="password-hint"
    />
    <small id="password-hint">Minimum 8 characters</small>
  </div>

  <fieldset>
    <legend>Account Type</legend>
    <label>
      <input type="radio" name="type" value="personal" defaultChecked />
      Personal
    </label>
    <label>
      <input type="radio" name="type" value="business" />
      Business
    </label>
  </fieldset>

  <button type="submit">Create Account</button>
  <button type="button" onClick={cancel}>Cancel</button>
</form>

**React-specific patterns:**

Controlled inputs:
const [email, setEmail] = useState('');
<input
  value={email}
  onChange={(e) => setEmail(e.target.value)}
/>

Form libraries:
- React Hook Form — minimal re-renders, validation, best DX.
- Formik — older, feature-rich.
- Final Form — subscription-based.

With react-hook-form:
const { register, handleSubmit, formState: { errors } } = useForm();

<input
  {...register('email', { required: true, pattern: /^.+@.+$/ })}
  aria-invalid={!!errors.email}
/>

**Native vs JavaScript validation:**

Native pros:
- Zero code.
- Browser handles messages.
- Keyboard accessible by default.
- Mobile-optimized.

Native cons:
- Messages can't be styled.
- Localization limited.
- Inconsistent across browsers.
- novalidate attribute disables.

JS validation:
- Full control over messages.
- Custom logic (async validation).
- Better error UX.
- Localization.

Common pattern: novalidate + JS:
<form noValidate onSubmit={handleSubmit}>
  <!-- React handles validation -->
</form>

**Common mistakes:**

**1. Missing label:**
<input placeholder="Email" />
Should be:
<label htmlFor="email">Email</label>
<input id="email" placeholder="e.g., you@example.com" />

**2. Wrong button type:**
<button onClick={save}>Save</button>
In a form, submits too. Set type.

**3. No autocomplete:**
Common fields without autocomplete:
<input type="email" /> — no autofill help.

Should be:
<input type="email" autoComplete="email" />

**4. Error message not linked:**
Error below input but not accessible:
<input />
<div>Please enter valid email</div>

Should link:
<input aria-describedby="error" />
<div id="error" role="alert">Please enter valid email</div>

**5. Only visual errors:**
Red border without text — color-blind users lost.

**Interview answer:**
"Forms accessibility ke 5 core practices: (1) Har input ke liye proper <label> — htmlFor + id match ya label se wrap karo (placeholder label nahi hai, disappears pe typing). (2) Correct input types — type='email', type='tel', type='number', type='date' — mobile keyboards adjust karte hain aur browser native validation deti hai. (3) autocomplete attribute — password managers aur browsers autofill help karte hain; semantic values (email, tel, name, current-password, new-password). (4) Error messages aria-describedby se input se link karo, aria-invalid='true' set karo, role='alert' use karo immediate announcement ke liye, aria-live='polite' dynamic validation ke liye. (5) <button> inside form default type='submit' hai — common bug: Cancel button form submit kar deta hai, type='button' explicitly set karo. Grouping: <fieldset> + <legend> related inputs ke liye (radio groups me zaroori). Native HTML validation (required, pattern, minLength) good baseline — combine with JS validation for better UX. React me react-hook-form industry standard hai minimal re-renders ke liye, {...register('email', { required: true })} syntax clean. Common mistakes: label missing, button type na dena, error messages aria-describedby se link na karna, only color-based error indicators (color-blind unusable)."`,
    example: `<form>
  <label htmlFor="email">Email</label>
  <input id="email" type="email" name="email" autoComplete="email"
         aria-describedby="email-hint" required />
  <small id="email-hint">We'll never share your email.</small>

  <fieldset>
    <legend>Role</legend>
    <label><input type="radio" name="role" value="admin"/> Admin</label>
    <label><input type="radio" name="role" value="user"/> User</label>
  </fieldset>

  <button type="submit">Save</button>
  <button type="button" onClick={cancel}>Cancel</button>
</form>`,
  },

  {
    question: "Difference between id, class and data attributes",
    difficulty: 'Medium',
    answer: `id uniquely identifies a single element in a document. CSS selectors have higher specificity for id, JS can grab it with document.getElementById, and anchor links use # fragments.

class is a reusable grouping — many elements can share the same class. CSS and JS use class selectors for styling and querying.

data-* attributes let you store arbitrary custom data on an element, accessed via element.dataset. They are great for hooks that are not styling — for example, data-testid for tests, or data-analytics-id for tracking — keeping class names focused on styling.

Rule of thumb: id for uniqueness and anchors, class for styling, data-* for behavioural or non-styling metadata.`,
    hinglish: `HTML me element ko identify karne ke 3 common ways hain — id, class, aur data-* attributes. Interview me "kab kaun si use karte ho" scenario-based question aata hai.

**id — unique identifier:**

Purpose: Ek document me ek specific element ko identify karna.

<div id="main-nav">...</div>
<button id="submit-btn">Submit</button>

**Rules:**
1. **Ek document me unique** — do elements ka same id = HTML invalid.
2. Alphanumeric + hyphens + underscores (CSS selectors me escape otherwise).
3. Start with letter (preferred).

**Usage:**

**1. JavaScript access:**
document.getElementById('main-nav');
// Fast — browser-optimized lookup.

**2. CSS selector:**
#main-nav { color: blue; }

**3. URL fragment:**
<a href="#section-1">Jump</a>
<div id="section-1">...</div>

Browser scrolls to element.

**4. label-input association:**
<label htmlFor="email">Email</label>
<input id="email" />

**5. ARIA references:**
<button aria-controls="menu">Menu</button>
<div id="menu">...</div>

**6. Deep linking:**
https://example.com/page#top
Browser scrolls to id="top".

**id specificity — high:**

CSS specificity (0, 1, 0, 0) — classes se bahut higher.

#submit { color: red; }
button.submit { color: blue; } /* loses */

Isi wajah se styling me id avoid karte hain — override tough.

**Common mistakes with id:**

**1. Duplicate ids:**
<div id="main"></div>
<div id="main"></div>
Invalid HTML. getElementById first wala leta hai.

**2. id for styling:**
#card { ... }
Specificity high — hard to override later.

**3. Spaces in id:**
<div id="main nav">...
Invalid — id me space nahi.

**class — reusable grouping:**

Purpose: Multiple elements ko same group me categorize karna.

<div class="card">...</div>
<div class="card">...</div>
<div class="card">...</div>

**Multiple classes:**
<div class="card featured large">...</div>

Space-separated — div has 3 classes.

**Usage:**

**1. CSS styling (primary use):**
.card { background: white; padding: 16px; }

**2. JavaScript selector:**
document.querySelectorAll('.card');
// Returns NodeList of all elements with class="card".

**3. Multiple classes for variants:**
.card { ... }
.card.featured { border: 2px solid gold; }
.card.disabled { opacity: 0.5; }

**4. Behavioral indicators:**
<div class="modal is-open">...</div>
.modal { display: none; }
.modal.is-open { display: block; }

**5. BEM naming:**
<article class="card card--featured">
  <h2 class="card__title">Title</h2>
</article>

**class specificity — low:**

(0, 0, 1, 0) — much lower than id. Easier to override.

**classList API — modern:**
element.classList.add('active');
element.classList.remove('active');
element.classList.toggle('active');
element.classList.contains('active');

Better than className manipulation.

**data-* — custom data:**

Purpose: Element pe custom data store karna.

<button data-id="42" data-category="electronics">Buy</button>

**Rules:**
- Must start with "data-".
- Use lowercase, hyphens for multi-word.
- Value is always string.

**Access via dataset:**

<div data-user-id="123" data-role="admin">...</div>

JavaScript:
const div = document.querySelector('div');
console.log(div.dataset.userId);  // "123" (camelCased)
console.log(div.dataset.role);    // "admin"

Set:
div.dataset.status = 'active'; // becomes data-status="active"

**Usage patterns:**

**1. Testing (super common):**
<button data-testid="submit-button">Submit</button>

Test:
screen.getByTestId('submit-button');

Keeps class names focused on styling, not test hooks.

**2. Analytics tracking:**
<a href="/product/1" data-analytics-event="product_click" data-analytics-id="1">

Analytics tool reads data-* for events.

**3. State indicators (CSS selector):**
<div data-state="loading">...</div>

CSS:
[data-state="loading"] { opacity: 0.5; cursor: wait; }
[data-state="success"] { background: green; }

**4. Modal targets:**
<button data-target="#modal-1">Open</button>
<div id="modal-1" class="modal">...</div>

JS:
element.addEventListener('click', e => {
  const target = e.target.dataset.target;
  document.querySelector(target).show();
});

**5. React / Framework data binding:**
<li key={user.id} data-user-id={user.id}>

Click handler:
onClick={(e) => handleClick(e.target.dataset.userId)}

**6. CSS variables scope:**
<div style="--primary: #blue">

Though CSS variables preferred.

**Comparison:**

| Feature | id | class | data-* |
|---------|-----|-------|---------|
| Uniqueness | Single element | Multiple allowed | Multiple allowed |
| CSS specificity | High (0,1,0,0) | Low (0,0,1,0) | Attribute (0,0,1,0) |
| Primary use | Unique identification | Styling + grouping | Metadata/behavior |
| JavaScript | getElementById | querySelector(.class) | dataset |
| URL fragments | Yes | No | No |
| Form labels | Yes (htmlFor) | No | No |
| ARIA references | Yes | No | No |

**Best practices:**

**1. id for uniqueness:**
- Anchor targets.
- Form label associations.
- ARIA references.
- Single-element JS targets.

**2. class for styling:**
- Primary styling hook.
- Reusable patterns.
- State modifiers (is-active, has-error).

**3. data-* for metadata:**
- Testing hooks.
- Analytics IDs.
- Behavioral state.
- Framework bindings.

**Separation of concerns:**

<button
  id="save-btn"              // unique handle if needed
  class="btn btn--primary"   // styling
  data-testid="save"         // testing
  data-analytics="save_click" // analytics
>
  Save
</button>

Each attribute has distinct purpose.

**Anti-patterns:**

**1. Styling via id:**
#header { color: blue; }
Hard to override, no reusability.

Fix: Use class instead.

**2. Changing classes imperatively for data:**
el.classList.add('data-user-1');
Classes should be styling-related.

Fix: Use data attributes.

**3. Over-specific class:**
.card-at-top-right-of-sidebar { ... }
Position-dependent styles — brittle.

Fix: State-based or variant classes.

**4. Accessing data via getAttribute:**
el.getAttribute('data-user-id');
Works but verbose.

Fix: Use dataset:
el.dataset.userId;

**5. Sensitive data in data-*:**
<div data-password="secret123">
Visible in DOM, insecure.

Fix: Server-side only, never in markup.

**Modern alternatives:**

In React:
<button
  className="btn"
  data-testid="save"
  onClick={() => handleSave(userId)}
>

React handles state via props/state, less reliance on DOM data.

**Querying with data-*:**

CSS:
[data-user-type="admin"] { background: red; }

JS:
document.querySelectorAll('[data-user-type="admin"]');
document.querySelector('[data-id="42"]');

Flexible attribute selectors.

**Interview answer:**
"HTML me 3 common identifiers hain. id — document me unique hona chahiye, high CSS specificity (0,1,0,0), uses: URL fragments (#section), label-input association (htmlFor), ARIA references (aria-controls), single-element JavaScript targets (getElementById — browser-optimized). class — reusable grouping, multiple elements share kar sakte hain, low specificity, CSS styling ka primary tool, state modifiers (is-active, has-error), BEM naming (.card__title, .card--featured). data-* — custom metadata attributes, element.dataset se access (camelCase), primary uses: testing hooks (data-testid), analytics tracking (data-analytics), behavioral state (data-state='loading'), framework bindings, CSS attribute selectors ([data-state='success'] { ... }). Rule of thumb: styling ke liye class, uniqueness/anchors/ARIA ke liye id, non-styling metadata ke liye data-* — class names ko styling-focused rakho. Anti-patterns: styling via id (specificity war), sensitive data in data-* (DOM exposed, insecure). Modern React apps me data-testid aur data-analytics commonly used hain state management toh React handle karta hai."`,
    example: `<button id="save-btn" class="btn primary" data-testid="save" data-analytics="save_click">
  Save
</button>

// JS
document.getElementById('save-btn');
document.querySelectorAll('.btn.primary');
document.querySelector('[data-testid="save"]').dataset.analytics;`,
  },

  {
    question: "What is DOM vs BOM vs CSSOM",
    difficulty: 'Easy',
    answer: `DOM (Document Object Model) represents the page content as a tree of nodes — every element, attribute and text node. It's what you manipulate when you do document.querySelector or React updates the UI.

CSSOM (CSS Object Model) is a similar tree, but of CSS — stylesheets, rules and computed styles. The browser combines DOM and CSSOM to produce the render tree, which it then lays out and paints.

BOM (Browser Object Model) is everything outside the document — window, navigator, location, history, screen. These APIs let you interact with the browser itself, not the page content.

Understanding this split helps during performance debugging — a style change touches CSSOM and often triggers layout; a DOM change can trigger layout and paint; a window-level API call (like scrollTo) is a BOM operation.`,
    hinglish: `Browser me JavaScript ke 3 different "object models" hain — DOM, CSSOM, BOM. Interview me specifically "ye kya hain" aur "difference" puchte hain, aur performance debugging me yeh understanding kaam aati hai.

**DOM — Document Object Model:**

HTML page ka programmatic representation. Element, attribute, text — har node tree me.

HTML:
<html>
  <body>
    <h1>Hello</h1>
    <p>World</p>
  </body>
</html>

DOM tree:
document
├── html
    ├── head
    └── body
        ├── h1
        │   └── "Hello" (text node)
        └── p
            └── "World" (text node)

**DOM API — common operations:**

Read:
document.getElementById('x')
document.querySelector('.card')
document.querySelectorAll('button')

Create:
const div = document.createElement('div');

Modify:
element.textContent = 'New text';
element.setAttribute('class', 'active');
element.classList.add('highlight');

Insert / Remove:
parent.appendChild(child);
parent.removeChild(child);
element.remove();

Events:
button.addEventListener('click', handleClick);

**React and DOM:**

React Virtual DOM maintain karta hai — JS object tree jo browser DOM ko represent karta hai. React diff karke minimum updates browser DOM pe apply karta hai.

ReactDOM.render(<App />, document.getElementById('root'));
// React handles DOM updates.

**CSSOM — CSS Object Model:**

CSS styles ka programmatic representation. Similar tree structure to DOM but for styles.

CSS:
body { font-size: 16px; }
.card { background: white; padding: 20px; }

CSSOM maintains:
- Stylesheets (document.styleSheets).
- Rules per stylesheet.
- Computed styles per element.

**CSSOM API:**

Access stylesheets:
const sheets = document.styleSheets;

Computed styles:
const styles = getComputedStyle(element);
console.log(styles.color);     // "rgb(0, 0, 0)"
console.log(styles.fontSize);  // "16px"

Add rules:
sheet.insertRule('.new-class { color: red; }');

Modify inline styles:
element.style.color = 'red';
element.style.setProperty('--primary', 'blue');

**Render tree — combining DOM + CSSOM:**

Browser combines:
DOM (what elements) + CSSOM (how they look) = Render Tree

Render tree me:
- Visible elements only (display: none excluded).
- Computed styles attached.

This feeds into layout and paint.

**BOM — Browser Object Model:**

Browser itself ke related APIs. NOT about document content.

**Key BOM objects:**

**1. window:**
Global object in browser.

window.innerWidth;
window.innerHeight;
window.devicePixelRatio;
window.alert('hello');
window.setTimeout(...);
window.requestAnimationFrame(...);

**2. navigator:**
Browser info.

navigator.userAgent;
navigator.language;
navigator.geolocation.getCurrentPosition(...);
navigator.clipboard.writeText('copy me');
navigator.onLine;

**3. location:**
URL management.

location.href;      // full URL
location.pathname;  // /path
location.search;    // ?query=value
location.hash;      // #fragment
location.origin;    // https://example.com

location.href = '/new-page'; // navigate
location.reload();

**4. history:**
Browser history management.

history.length;
history.back();
history.forward();
history.go(-2);
history.pushState({ page: 1 }, '', '/page1'); // SPA routing
history.replaceState(...);

**5. screen:**
Physical screen info.

screen.width;
screen.height;
screen.availWidth;
screen.availHeight;
screen.colorDepth;
screen.orientation;

**6. localStorage / sessionStorage:**

localStorage.setItem('key', 'value');
localStorage.getItem('key');
localStorage.removeItem('key');

sessionStorage — same API but tab-scoped.

**7. document — DOM entry point:**
Technically bridge between DOM and BOM.

document.title = 'New Title';
document.cookie;
document.querySelector(...);

**Visual summary:**

┌─────────── Browser ────────────┐
│                                  │
│  ┌─────── BOM ────────┐          │
│  │ window              │          │
│  │ ├── navigator      │          │
│  │ ├── location       │          │
│  │ ├── history        │          │
│  │ ├── screen         │          │
│  │ └── localStorage   │          │
│  │                     │          │
│  │  ┌─ DOM ─┐  ┌ CSSOM ┐│        │
│  │  │document│  │stylesheets│      │
│  │  └───────┘  └──────────┘│      │
│  └─────────────────────┘          │
└──────────────────────────────┘

**Render pipeline:**

User visits page → browser process:

1. **Parse HTML** → DOM tree.
2. **Parse CSS** → CSSOM tree.
3. **Combine** → Render Tree (visible elements + computed styles).
4. **Layout** → calculate positions and sizes.
5. **Paint** → fill pixels.
6. **Composite** → combine layers.

**Performance implications:**

**1. Layout trigger (reflow):**

These operations trigger layout recalculation:
- Changing width, height, padding, margin.
- Changing position (top, left).
- Adding/removing elements.
- Reading offsetHeight, offsetWidth, getBoundingClientRect.
- Window resize.
- Font loading.

Layout is EXPENSIVE — propagates through tree.

**2. Paint trigger:**

Only paint (not layout):
- Changing background-color.
- Changing color.
- Changing visibility.

**3. Composite only — fastest:**

Only composite (GPU):
- transform (translate, scale, rotate).
- opacity.

Isi liye animations transform aur opacity pe karne chahiye — paint ya layout trigger nahi hoti.

**Debugging performance:**

Chrome DevTools Performance tab:
- Record page interactions.
- Flame graph me time breakdown.
- Layout thrashing visible (red bars).
- Forced synchronous layouts highlighted.

Common anti-pattern:
for (let i = 0; i < 100; i++) {
  element.style.left = element.offsetLeft + 10 + 'px';
  // offsetLeft forces layout, style.left changes it, next iteration reads again
}

Fix — batch reads then writes:
const positions = elements.map(el => el.offsetLeft);
elements.forEach((el, i) => {
  el.style.left = positions[i] + 10 + 'px';
});

Or use requestAnimationFrame for batching.

**API access patterns:**

**DOM access patterns:**
- document.getElementById('id') — fastest.
- document.querySelector('.selector') — CSS selectors.
- document.querySelectorAll('.selector') — all matching.

**CSSOM:**
- getComputedStyle(el) — expensive, forces layout.
- el.style.*  — inline styles.
- document.styleSheets — all stylesheets.

**BOM:**
- window.* — direct access.
- location, history, navigator — common usage.

**Modern APIs that bridge:**

**1. IntersectionObserver (BOM):**
Element visibility tracking — infinite scroll, lazy loading.

const observer = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) loadImage(e.target);
  });
});
observer.observe(image);

**2. MutationObserver (DOM):**
Detect DOM changes.

const observer = new MutationObserver(mutations => {
  mutations.forEach(m => console.log(m.type, m.target));
});
observer.observe(container, { childList: true, subtree: true });

**3. ResizeObserver (BOM):**
Element size changes.

**4. Web Animations API:**
Programmatic animations:
element.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300 });

**Common interview scenarios:**

**1. Reflow / Repaint:**
Q: Kaun si property change reflow karti hai?
A: Width, height, position, margin, padding, DOM changes.

**2. document.querySelector vs getElementById:**
A: getElementById fastest for IDs; querySelector flexible with CSS selectors but slower.

**3. innerHTML security risk:**
element.innerHTML = userInput; // XSS vulnerable.

Use textContent for text:
element.textContent = userInput;

**4. Virtual DOM vs real DOM:**
React Virtual DOM — JS objects.
Real DOM — browser's rendering tree.
React diffs Virtual DOM, batches minimal real DOM updates.

**5. Shadow DOM:**
Web Components me encapsulation. Styles don't leak out.

**Interview answer:**
"DOM (Document Object Model) HTML page ka programmatic representation hai — elements, attributes, text sab nodes ki tree, document.querySelector, element.textContent se manipulate karte hain. React me Virtual DOM JS object tree hai jo real DOM ko mirror karti hai, diff se minimal updates. CSSOM (CSS Object Model) CSS styles ka similar tree — getComputedStyle(element) se computed values read, element.style se inline styles manipulate, document.styleSheets saari stylesheets. Browser DOM aur CSSOM combine karke render tree banata hai — visible elements with computed styles. BOM (Browser Object Model) document ke bahar browser-level APIs hai — window (innerWidth, innerHeight), navigator (userAgent, geolocation, clipboard), location (href, pathname, pushState), history (back, forward, pushState SPA routing ke liye), screen, localStorage/sessionStorage. Performance debugging me yeh understanding critical hai — DOM/CSSOM changes layout (reflow) aur paint trigger karte hain, specifically width/height/position changes aur offsetHeight reads. Transform aur opacity GPU-accelerated composite only — animations ke liye ideal. Modern APIs bridge karte hain: IntersectionObserver (infinite scroll), MutationObserver (DOM changes), ResizeObserver (size changes)."`,
    example: `document.querySelector('h1').textContent = 'Hi';   // DOM
getComputedStyle(h1).fontSize;                          // CSSOM
window.innerWidth;                                      // BOM
history.pushState({}, '', '/new');                      // BOM`,
  },

  {
    question: "Doctype and HTML5 semantic tags",
    difficulty: 'Easy',
    answer: `The <!DOCTYPE html> declaration at the top of a page tells the browser to use standards mode. Without it, browsers fall back to quirks mode, which has inconsistent box models and quirky layout rules from older IE.

HTML5 introduced semantic tags — header, nav, main, article, section, aside, footer, figure, figcaption, time, mark — plus media tags like audio, video, canvas, and form types like date, email, number.

Together, these replaced div-soup markup with a vocabulary that describes intent, improves accessibility, and helps search engines and tooling.`,
    hinglish: `HTML5 modern web ka standard hai (W3C 2014). Pehle versions HTML 4.01, XHTML the. HTML5 me semantic tags, media elements, form improvements aaye. Interview me "doctype kya karta hai" classic question hai.

**<!DOCTYPE html> — the first line:**

Every modern HTML document starts:
<!DOCTYPE html>
<html lang="en">
<head>...</head>
<body>...</body>
</html>

**Purpose:**
Browser ko batata hai yeh HTML5 standards mode me render ho.

**History — doctypes:**

HTML 4.01 doctype:
<!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01//EN"
  "http://www.w3.org/TR/html4/strict.dtd">

XHTML 1.0:
<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Strict//EN"
  "http://www.w3.org/TR/xhtml1/DTD/xhtml1-strict.dtd">

HTML5 simplified:
<!DOCTYPE html>

Shortest valid doctype — modern default.

**Quirks mode vs standards mode:**

**Standards mode:**
- CSS specifications strictly follow.
- Modern box model.
- Predictable behavior across browsers.

**Quirks mode:**
- Internet Explorer old behaviors emulate.
- Different box model (content-box flawed).
- Inconsistent rendering.
- Deprecated features active.

**Triggered by:**
- No doctype.
- Wrong doctype.
- HTML before doctype (even whitespace).

Modern websites ALWAYS want standards mode. One line fix.

**Checking mode:**
console.log(document.compatMode);
// "CSS1Compat" = standards mode
// "BackCompat" = quirks mode

**HTML5 vs previous — key differences:**

**1. Simpler doctype:**
HTML5: <!DOCTYPE html>
XHTML: complex URL references.

**2. No lowercase enforcement (but recommended):**
HTML5 allows:
<DIV CLASS="card">...</DIV>

But convention lowercase:
<div class="card">...</div>

**3. Self-closing optional:**
HTML5:
<img src="x.jpg" />
<img src="x.jpg">

Both valid.

**4. Semantic elements:**

HTML4: Everything was <div class="header">, <div class="footer">.

HTML5 introduced:
<header>, <nav>, <main>, <article>, <section>, <aside>, <footer>, <figure>, <figcaption>, <time>, <mark>, <details>, <summary>, <dialog>.

**5. Form enhancements:**

New input types:
- email, tel, url, number, date, time, datetime-local, month, week, color, range, search.

New attributes:
- required, placeholder, pattern, autofocus, autocomplete, min, max, step, novalidate.

**6. Media elements:**

<audio>, <video>:
<video controls width="640" height="360">
  <source src="movie.mp4" type="video/mp4">
  <source src="movie.webm" type="video/webm">
  Your browser doesn't support video.
</video>

Native, no Flash needed. Before HTML5 videos needed <embed> or <object> with plugins.

**7. <canvas> for graphics:**
<canvas id="game" width="800" height="600"></canvas>

JavaScript draws on canvas:
const ctx = document.querySelector('#game').getContext('2d');
ctx.fillRect(10, 10, 100, 100);

**8. SVG inline:**
HTML5 allows SVG directly:
<svg width="100" height="100">
  <circle cx="50" cy="50" r="40" fill="red" />
</svg>

**9. Web APIs:**

HTML5 era brought:
- Local Storage (localStorage, sessionStorage).
- Geolocation API.
- Web Workers.
- WebSockets.
- Drag and Drop API.
- History API (pushState).
- IndexedDB.

**10. Character encoding simpler:**

HTML4:
<meta http-equiv="Content-Type" content="text/html; charset=UTF-8">

HTML5:
<meta charset="UTF-8">

**Complete HTML5 document template:**

<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Page Title</title>
  <meta name="description" content="Page description">
  <link rel="icon" type="image/svg+xml" href="/favicon.svg">
  <link rel="stylesheet" href="/style.css">
</head>
<body>
  <header>
    <h1>Site Name</h1>
    <nav>
      <ul>
        <li><a href="/">Home</a></li>
        <li><a href="/about">About</a></li>
      </ul>
    </nav>
  </header>

  <main>
    <article>
      <h2>Article Title</h2>
      <time datetime="2026-01-15">January 15, 2026</time>
      <p>Content...</p>
    </article>

    <aside>
      <h3>Related</h3>
      <ul>
        <li><a href="#">Link 1</a></li>
      </ul>
    </aside>
  </main>

  <footer>
    <small>© 2026 Site Name</small>
  </footer>

  <script src="/app.js"></script>
</body>
</html>

**Important <head> elements:**

**1. <meta charset="UTF-8">:**
Character encoding — support all languages/emojis. Should be FIRST meta.

**2. Viewport meta:**
<meta name="viewport" content="width=device-width, initial-scale=1.0">
Mobile responsive essential.

**3. Title:**
<title>Page Title</title>
Browser tab, SEO, bookmarks.

**4. Description:**
<meta name="description" content="Brief page description">
SEO snippet.

**5. Favicon:**
<link rel="icon" href="/favicon.ico">
Tab icon.

**6. Open Graph (social):**
<meta property="og:title" content="...">
<meta property="og:image" content="...">
Facebook, LinkedIn previews.

**7. Twitter Card:**
<meta name="twitter:card" content="summary_large_image">

**8. Canonical URL:**
<link rel="canonical" href="https://example.com/page">
SEO duplicate content handling.

**lang attribute:**

<html lang="en">
<html lang="hi"> <!-- Hindi -->
<html lang="es"> <!-- Spanish -->

Screen readers pronounce correctly.
Search engines regional targeting.
Browser translation prompts.

**Section tags detailed:**

**<header>:**
Introductory content. Logo, nav, headings. Can have multiple:
- Document level: <body><header>...</header>
- Section level: <article><header>...</header>

**<nav>:**
Navigation links. Major navigation blocks only — not every link group.
<nav aria-label="Primary">...</nav>

**<main>:**
Primary content. One per page. Not inside article/aside.

**<article>:**
Self-contained content. Could be syndicated — blog post, product, comment.

**<section>:**
Thematic group. Should have heading.

**<aside>:**
Tangentially related. Sidebars, pull quotes.

**<footer>:**
Footer of section/document. Author info, copyright, related links.

**<figure> + <figcaption>:**
<figure>
  <img src="chart.png" alt="Sales chart">
  <figcaption>Q4 2025 Sales Growth</figcaption>
</figure>

**<time>:**
<time datetime="2026-01-15T14:30">January 15, 2026 at 2:30 PM</time>
Machine-readable dates for structured data.

**<mark>:**
Highlighted text:
<p>Search result for "<mark>react</mark>".</p>

**<details>/<summary>:**
Native collapse:
<details>
  <summary>Click to expand</summary>
  <p>Hidden content</p>
</details>

No JavaScript needed.

**<dialog>:**
Native modal:
<dialog id="modal">
  <h2>Confirm</h2>
  <button onclick="this.closest('dialog').close()">Close</button>
</dialog>

JavaScript:
document.querySelector('#modal').showModal(); // backdrop + focus trap
document.querySelector('#modal').show();      // without backdrop

**Form improvements example:**

<form>
  <input type="email" required placeholder="Email">
  <input type="tel" pattern="[0-9]{10}" placeholder="Phone">
  <input type="date" min="2026-01-01" max="2026-12-31">
  <input type="number" min="18" max="100" step="1">
  <input type="url" placeholder="Website">
  <input type="color">
  <input type="range" min="0" max="100" value="50">
  <input type="file" accept="image/*" multiple>
  <button type="submit">Submit</button>
</form>

**Mobile keyboard adjusts based on type:**
- email → @ and .com buttons.
- tel → numeric keypad.
- url → URL-friendly.
- number → numbers.
- search → search button, clear.

**Interview answer:**
"<!DOCTYPE html> HTML5 ka simplified doctype hai — bina iske browser 'quirks mode' me render karta hai purane IE behaviors emulate karte hue (different box model, inconsistent rendering). Modern HTML5 me bas <!DOCTYPE html> ek line zaroori 'standards mode' ke liye. HTML5 pehle versions se key improvements: semantic tags (<header>, <nav>, <main>, <article>, <section>, <aside>, <footer>, <figure>, <time>, <mark>, <details>, <summary>, <dialog>) — div-soup khatam, meaning tags me shift. Native media: <audio>, <video> (Flash replace), <canvas> 2D graphics, inline <svg>. Form improvements: new input types (email, tel, url, number, date, color, range), new attributes (required, pattern, placeholder, autocomplete, min, max). Web APIs: localStorage, sessionStorage, geolocation, Web Workers, WebSockets, History API (pushState for SPA routing), IndexedDB. Simpler charset: <meta charset='UTF-8'>. Modern template requires: <!DOCTYPE html>, <html lang='en'>, viewport meta tag, title, description, favicon, structured head with Open Graph tags for social sharing. Essential: <html lang> attribute screen readers aur SEO ke liye."`,
    example: `<!DOCTYPE html>
<html lang="en">
  <head><meta charset="UTF-8" /></head>
  <body>
    <header><nav>...</nav></header>
    <main><article><h1>Title</h1><p>Body</p></article></main>
    <footer><small>&copy; 2026</small></footer>
  </body>
</html>`,
  },

  {
    question: "Meta viewport and responsive HTML",
    difficulty: 'Medium',
    answer: `The viewport meta tag tells the browser how to control the page's dimensions and scaling on different screen sizes. Without it, mobile browsers assume a desktop-width page and zoom it out, which breaks responsive design.

The standard snippet is: width=device-width sets the viewport width to the device width, and initial-scale=1.0 sets the initial zoom level.

Additional values like maximum-scale, user-scalable=no restrict zoom — generally avoid these because they hurt accessibility. For apps, viewport-fit=cover is useful on iOS to use the full screen behind notches, paired with safe-area-inset-* in CSS.

The viewport meta tag is a hard requirement for any mobile-friendly site — Google's mobile-friendly check and PWAs depend on it.`,
    hinglish: `Viewport meta tag mobile-responsive design ka foundation hai. Bina iske mobile browser me website unusable dikti hai. Interview me specifically "mobile-friendly kaise banate ho" me yeh aata hai.

**Viewport kya hai:**

Viewport = browser window ka visible area jahan content render hota hai.

Desktop: Browser window size = viewport.
Mobile: Screen size with complications (address bar, keyboards, safe areas).

**Without viewport meta tag — classic mobile problem:**

Default mobile browser behavior:
- Assume page is 980px wide (desktop assumption).
- Render page at 980px.
- Zoom out to fit mobile screen (320-414px).
- User sees tiny, unreadable page.
- Pinch-to-zoom needed everywhere.

Yeh "desktop site on mobile" problem hai.

**Viewport meta tag fix:**

<meta name="viewport" content="width=device-width, initial-scale=1.0">

Yeh batata hai:
- width=device-width — viewport width = device width (phone's actual width).
- initial-scale=1.0 — initial zoom level 1x.

Mobile browser ab natural device width use karta hai, responsive CSS trigger ho sakti hai media queries.

**Viewport values:**

**1. width:**
- device-width — recommended (CSS pixels of device).
- 320 — specific pixel count (avoid).
- 100vw — equivalent to device-width.

<meta name="viewport" content="width=device-width, ...">

**2. initial-scale:**
- 1.0 — 1:1 scale (recommended).
- 0.5 — zoomed out 50%.
- 2.0 — zoomed in 200%.

<meta name="viewport" content="..., initial-scale=1.0, ...">

**3. maximum-scale, minimum-scale:**
Zoom restrictions.
- maximum-scale=1 — prevents zoom in.
- minimum-scale=0.5 — prevents zoom out.

**Caution — accessibility impact:**
<meta name="viewport" content="..., maximum-scale=1.0">
Visually-impaired users ko zoom block karna BAD. Avoid.

**4. user-scalable:**
- yes — allow pinch zoom (default).
- no — disable zoom.

Avoid user-scalable=no — accessibility regression.

**5. viewport-fit (iOS specifically):**
- auto — default.
- contain — content within safe area.
- cover — use entire viewport including notch/corners.

<meta name="viewport" content="..., viewport-fit=cover">

iPhone X+ notched designs ke liye.

**Complete modern meta tag:**

<meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">

PWA, mobile web apps me standard.

**Safe area CSS — notch handling:**

With viewport-fit=cover, content notch ke piche jaa sakta hai. CSS env() variables for safe insets:

.app {
  padding-top: env(safe-area-inset-top);
  padding-bottom: env(safe-area-inset-bottom);
  padding-left: env(safe-area-inset-left);
  padding-right: env(safe-area-inset-right);
}

Non-iOS pe fallback zero.

**Fallback with padding:**
.app {
  padding-top: max(16px, env(safe-area-inset-top));
}

Minimum 16px, or safe area if more.

**Common mistake — fixed viewport:**

<meta name="viewport" content="width=1024">

Yeh desktop-width force karta hai. Bad on mobile.

**Responsive design dependency:**

Viewport meta tag + CSS media queries + flexible layouts = responsive design.

Without meta tag:
@media (max-width: 480px) { ... }
Won't trigger reliably — browser thinks page is 980px.

With meta tag:
Actual device width respected, media queries fire correctly.

**PWA consideration:**

PWAs me viewport meta tag critical:
- Full screen me run karna.
- Native app jaise feel.
- Safe areas handle karna.

**Testing responsive:**

**1. Chrome DevTools:**
Device Toolbar (Ctrl+Shift+M).
Preset devices:
- iPhone 14 — 390x844.
- iPhone SE — 375x667.
- iPad — 768x1024.
- Pixel 7 — 412x915.

**2. Real devices:**
Simulators perfect nahi — actual device pe test karo critical flows.

**3. Browser emulation:**
- Firefox Responsive Design Mode.
- Safari Responsive Design Mode.

**Other important meta tags:**

**1. charset (mandatory):**
<meta charset="UTF-8">
Should be first meta tag.

**2. Theme color:**
<meta name="theme-color" content="#3b82f6">

Browser UI color (address bar, task switcher color).

**3. Apple-specific:**
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="default">
<meta name="apple-mobile-web-app-title" content="App Name">

iOS Safari Add to Home Screen customization.

**4. Microsoft:**
<meta name="msapplication-tap-highlight" content="no">

Windows Mobile specific.

**5. Format detection:**
<meta name="format-detection" content="telephone=no">

Phone numbers ko auto-link mat karo (iOS Safari default).

**6. Prevent indexing:**
<meta name="robots" content="noindex, nofollow">

Development, staging pages me.

**7. Social media Open Graph:**
<meta property="og:title" content="...">
<meta property="og:description" content="...">
<meta property="og:image" content="...">
<meta property="og:url" content="...">
<meta property="og:type" content="website">

**8. Twitter Card:**
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:site" content="@username">

**9. Description for SEO:**
<meta name="description" content="Page summary for search results">

**10. Keywords (deprecated for SEO):**
<meta name="keywords" content="...">
Google ignore karta hai, optional.

**Responsive images — img srcset/sizes:**

Not meta tag but related — responsive design:

<img
  src="small.jpg"
  srcset="small.jpg 500w, medium.jpg 1000w, large.jpg 2000w"
  sizes="(max-width: 600px) 500px, (max-width: 1200px) 1000px, 2000px"
  alt="Photo"
>

Browser picks optimal image.

**picture element — art direction:**

<picture>
  <source media="(max-width: 500px)" srcset="mobile.jpg">
  <source media="(max-width: 1000px)" srcset="tablet.jpg">
  <img src="desktop.jpg" alt="Photo">
</picture>

Different images per breakpoint.

**Modern format:**

<picture>
  <source type="image/avif" srcset="photo.avif">
  <source type="image/webp" srcset="photo.webp">
  <img src="photo.jpg" alt="Photo">
</picture>

Browser picks supported format.

**Mobile dev tools essentials:**

**1. Network throttling:**
Chrome DevTools Network tab → Throttling → Slow 3G.

Mobile data simulation.

**2. CPU throttling:**
Performance tab → CPU throttling.

Low-end device performance.

**3. Touch emulation:**
DevTools automatic in mobile view.

**Common gotchas:**

**1. Flash of giant content:**
Viewport meta tag inside body:
<body>
  <meta name="viewport" ...>
</body>

Meta tags MUST be in <head>.

**2. Horizontal scroll on mobile:**
Element wider than viewport — causes horizontal scroll. Ensure max-width: 100%.

**3. Inputs auto-zoom on iOS:**
iOS zooms when input font-size < 16px:
input { font-size: 16px; } /* prevents zoom */

**4. 100vh issue on mobile:**
Address bar hide/show changes 100vh — content jumps.
Fix: use svh/lvh/dvh (modern) or JS-based solution.

**5. Fixed positioning + mobile keyboards:**
Fixed elements bounce when keyboard opens on mobile.
Use CSS visualViewport API or JS adjustments.

**Practical responsive template:**

<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
  <meta name="theme-color" content="#3b82f6">
  <title>Responsive Site</title>
  <link rel="stylesheet" href="/style.css">
</head>
<body>
  <!-- Content with responsive CSS -->
</body>
</html>

**Interview answer:**
"Viewport meta tag mobile-responsive design ka foundation hai: <meta name='viewport' content='width=device-width, initial-scale=1.0'>. Bina iske mobile browsers assume karte hain page 980px wide hai (desktop assumption), zoom out karke dikhate hain — unusable. Yeh meta tag batata hai: width=device-width (viewport width device ki actual width), initial-scale=1.0 (1x zoom). Modern viewport-fit=cover iPhone notch wale devices me full screen use karne ke liye, CSS env(safe-area-inset-top/bottom/left/right) se safe areas handle. Important: maximum-scale=1 ya user-scalable=no avoid karo — zoom block karna accessibility regression hai. Essential companion meta tags: charset=UTF-8 (first meta), theme-color (browser UI color), Apple PWA tags (apple-mobile-web-app-capable), Open Graph (og:title, og:image) social sharing ke liye, description SEO ke liye. Responsive images <picture> element ke saath srcset + sizes for resolution/dimension selection, source type=image/avif/webp for modern formats. Common gotchas: inputs font-size < 16px on iOS causes auto-zoom (fix: font-size: 16px minimum), 100vh on mobile jumps with address bar (use svh/dvh)."`,
    example: `<meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
<!-- CSS -->
<style>
  body { padding: env(safe-area-inset-top) env(safe-area-inset-right); }
</style>`,
  },

  {
    question: "Accessibility (a11y) basics",
    difficulty: 'Medium',
    answer: `Accessibility means building sites that everyone can use, including people with disabilities. A few core practices cover 80% of value.

Use semantic HTML as the first line of accessibility — real buttons, real links, real labels. ARIA is a fallback when native semantics aren't enough; "No ARIA is better than bad ARIA" is a well-known principle.

Maintain a logical heading hierarchy — one h1 per page/view, nested h2/h3.

Ensure good colour contrast — WCAG recommends 4.5:1 for normal text.

Make the site keyboard navigable — every interactive element must be reachable via Tab and operable via Enter/Space. Preserve the native focus ring; don't outline:none unless you replace it with something visible.

Use alt text for meaningful images; use alt="" for purely decorative ones.

Finally, test — run Lighthouse, axe-core, and navigate with keyboard-only for a few minutes.`,
    hinglish: `Accessibility (a11y, short for "accessibility" with 11 letters between a and y) mandatory professional practice hai. Legal requirement many countries me (ADA USA, EN 301 549 EU). Interview me senior roles me specifically "accessible UI kaise banate ho" puchte hain.

**Accessibility kyun matter karti hai:**

**1. Inclusivity:**
- 1 in 4 US adults ki koi disability hai.
- 300M+ people worldwide visually impaired.
- Many have motor, cognitive, hearing disabilities.
- Temporary disabilities too (broken arm, bright sun).

**2. Legal:**
- ADA (Americans with Disabilities Act) — accessibility lawsuits.
- EN 301 549 (Europe).
- AODA (Ontario, Canada).
- Many governments require WCAG AA compliance.

**3. Business:**
- Larger user base.
- Better SEO (semantic HTML helps).
- Better overall UX (keyboard shortcuts, clear labels).
- Avoid lawsuits.

**4. Ethical:**
Yeh basic human right hai — equal access.

**WCAG — Web Content Accessibility Guidelines:**

W3C ka standard:
- WCAG 2.0 (2008) — baseline.
- WCAG 2.1 (2018) — mobile additions.
- WCAG 2.2 (2023) — latest.

3 conformance levels:
- A — basic (minimum).
- AA — target for most sites.
- AAA — highest (rare full compliance).

**4 principles (POUR):**

**1. Perceivable:**
Users must perceive content — alternatives for non-text content, captions, contrast.

**2. Operable:**
Users must operate interface — keyboard accessible, time limits adjustable, no seizure triggers.

**3. Understandable:**
Content and UI predictable — clear language, consistent navigation, error identification.

**4. Robust:**
Content works with assistive technologies.

**5 core practices — 80% value:**

**1. Semantic HTML — foundation:**

Use real elements for their purpose:
- <button type="button"> for actions.
- <a href="..."> for navigation.
- <input type="email"> for emails.
- <label> for form fields.
- <h1>-<h6> for hierarchy.
- <nav>, <main>, <article> for landmarks.

Native semantics give:
- Keyboard accessibility.
- Screen reader announcements.
- Default focus.
- Form validation.

**Example mistakes:**
<div onClick={handleClick}>Save</div>  // Not keyboard accessible
<a onClick={handleClick}>Save</a>       // Link without href behaves wrong

Correct:
<button type="button" onClick={handleClick}>Save</button>

**2. Heading hierarchy:**

Logical outline:
- One <h1> per page (main topic).
- <h2> for major sections.
- <h3> for subsections.
- Don't skip levels (h1 → h3 jarring).

Screen reader users navigate by headings — hierarchy must make sense.

Correct:
<h1>Page Title</h1>
  <h2>Section 1</h2>
    <h3>Subsection 1.1</h3>
  <h2>Section 2</h2>

Incorrect:
<h1>Title</h1>
<h4>Subsection</h4>  // skipped h2, h3

**3. Color contrast — WCAG AA:**

Minimum ratios:
- Normal text (<18pt): 4.5:1 contrast.
- Large text (18pt+): 3:1.
- UI components, graphics: 3:1.

Testing:
- Chrome DevTools has contrast checker.
- axe DevTools extension.
- WebAIM Contrast Checker.
- Lighthouse audit.

Example:
#eee on #fff — 1.2:1 (fails).
#000 on #fff — 21:1 (passes AAA).
#3b82f6 on #fff — 4.7:1 (passes AA).

**Color alone not enough:**
Red error border + no error text — color blind can't see.
Fix: Red border + error icon + error text.

**4. Keyboard navigation:**

Every interactive element reachable with Tab, operable with Enter/Space.

**Test:**
Disconnect mouse. Can you use the entire site?

**Essentials:**
- Tab order logical (follows visual flow).
- Visible focus indicator (never outline: none without replacement).
- Skip links — "Skip to main content" at top.
- Keyboard shortcuts for common actions.
- No keyboard traps (can enter modal, can exit).

**Skip link:**
<a href="#main" class="skip-link">Skip to main content</a>
<main id="main">...</main>

CSS:
.skip-link {
  position: absolute;
  top: -40px;
  left: 0;
  background: blue;
  color: white;
  padding: 8px;
  z-index: 1000;
}
.skip-link:focus {
  top: 0; /* visible on focus */
}

**Focus ring:**
/* Bad — removes focus */
button:focus { outline: none; }

/* Good — custom focus */
button:focus-visible {
  outline: 2px solid #3b82f6;
  outline-offset: 2px;
}

:focus-visible only shows on keyboard focus — mouse clicks don't trigger.

**tab-index:**
- 0 — natural order.
- -1 — focusable programmatically, not in tab order.
- Positive values — avoid (breaks natural order).

<div tabIndex="0" role="button" onKeyPress={...}>Custom button</div>

**5. Images and alt text:**

**Meaningful images:**
<img src="/team.jpg" alt="Our team at the 2025 conference">

Describe content, context.

**Decorative images:**
<img src="/decoration.svg" alt="" aria-hidden="true">

Empty alt = skip for screen readers.

**Functional images (links/buttons):**
<a href="/home">
  <img src="/logo.png" alt="Home - Company Name">
</a>

Describe destination/action.

**Complex images:**
<figure>
  <img src="chart.png" alt="Sales chart">
  <figcaption>Q4 2025 sales up 30%. Full data in table below.</figcaption>
</figure>
<table>...</table>

Simple alt + detailed caption.

**Beyond 5 basics — additional practices:**

**6. Form accessibility:**
(Covered in forms question in detail)
- Labels for all inputs.
- Fieldsets + legends for groups.
- aria-describedby for hints/errors.
- Error messages announced.

**7. Dynamic content — ARIA live regions:**

<div aria-live="polite" aria-atomic="true">
  {status}
</div>

Screen reader announces changes.

aria-live values:
- off — no announcement.
- polite — wait until user idle.
- assertive — interrupt immediately.

**8. Media accessibility:**

Video captions:
<video controls>
  <source src="movie.mp4" type="video/mp4">
  <track kind="captions" src="captions.vtt" srclang="en" label="English" default>
</video>

**9. Language attribute:**

<html lang="en">

Screen readers pronounce correctly.
Language changes:
<span lang="hi">नमस्ते</span>

**10. Reduced motion:**

User preferences respect:
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}

**11. Touch targets:**

Minimum 44x44px (iOS).
Minimum 48x48 CSS pixels (Material).

**12. Timing:**

Avoid:
- Time-limited forms without extension.
- Auto-advancing carousels without pause.
- Session timeouts without warning.

**ARIA — "No ARIA is better than bad ARIA":**

ARIA (Accessible Rich Internet Applications) complementary — not replacement for semantic HTML.

Golden rule from WAI:
1. Native semantics pehle try karo.
2. ARIA tabhi use karo jab native nahi.
3. Wrong ARIA worse than no ARIA.

**Common ARIA attributes:**

**aria-label — accessible name:**
<button aria-label="Close dialog">×</button>

Without aria-label screen reader says "×" (useless).

**aria-labelledby — reference other element:**
<section aria-labelledby="hero-title">
  <h1 id="hero-title">Welcome</h1>
</section>

**aria-describedby — additional info:**
<input aria-describedby="password-hint">
<small id="password-hint">8+ chars</small>

**aria-live — dynamic announcements:**
Covered above.

**aria-hidden — hide from assistive tech:**
<span aria-hidden="true">👁</span>
<span class="sr-only">View</span>

Decorative icon visible, text for screen readers.

**role attribute — custom components:**
<div role="button" tabIndex="0" onKeyDown={...} onClick={...}>
Click me
</div>

Needed only when semantic element not possible.

**aria-expanded — expand/collapse state:**
<button aria-expanded="false" aria-controls="menu">Menu</button>
<ul id="menu" hidden>...</ul>

Update state:
button.setAttribute('aria-expanded', 'true');

**aria-current — current page/step:**
<a href="/" aria-current="page">Home</a>

**Common ARIA mistakes:**

**1. Role on semantic element:**
<button role="button">Click</button> /* redundant */

Button already has role.

**2. aria-label on nothing interactive:**
<div aria-label="Important">Text</div>
Not interactive, label purpose unclear.

**3. aria-hidden on focusable:**
<button aria-hidden="true">Click</button>
Hidden from screen readers but keyboard focusable — confusing.

**4. Wrong role:**
<div role="button">
Click me
</div>
No keyboard handler → not real button behavior.

**Testing accessibility:**

**1. Automated tools:**
- Lighthouse (Chrome DevTools).
- axe DevTools (browser extension).
- WAVE (WebAIM).
- Pa11y (CLI).

Catches ~50% issues automatically.

**2. Manual testing:**
- Keyboard-only navigation.
- Screen reader testing (NVDA free Windows, VoiceOver Mac).
- Browser zoom to 200%, 400%.
- Color blindness simulators.
- High contrast mode.

**3. User testing:**
Actual users with disabilities — invaluable.

**Common React a11y patterns:**

**1. Focus management:**
useRef + focus() on modal open.

const modalRef = useRef(null);
useEffect(() => {
  if (open) modalRef.current?.focus();
}, [open]);

**2. useId for IDs:**
const id = useId();
<label htmlFor={id}>Email</label>
<input id={id} />

**3. Visually hidden class:**
.sr-only {
  position: absolute;
  width: 1px; height: 1px;
  padding: 0; margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  border: 0;
}

<span className="sr-only">Opens in new window</span>

**4. Live announcements:**
const [announcement, setAnnouncement] = useState('');
<div aria-live="polite">{announcement}</div>

**Interview answer:**
"Accessibility ke 5 core practices 80% value cover karti hain: (1) Semantic HTML — real buttons (<button type='button'>), real links (<a href>), real labels, real headings, real landmarks (<nav>, <main>) — native semantics automatic keyboard access, focus, announcements provide karti hain. (2) Heading hierarchy — one <h1> per page, nested <h2>, <h3>, don't skip levels. (3) Color contrast — WCAG AA 4.5:1 normal text, 3:1 large text/UI components; color alone not enough (error indicated by red + icon + text). (4) Keyboard navigation — every interactive element Tab-reachable aur Enter/Space operable, visible focus indicator (never outline: none without replacement; use :focus-visible for keyboard-only ring), skip links at top. (5) Images — alt text meaningful images ke liye, alt='' + aria-hidden decorative ke liye, describe link/button destinations for functional images. Golden rule: 'No ARIA is better than bad ARIA' — native semantics pehle, ARIA last resort. Common ARIA: aria-label (accessible name), aria-labelledby (reference), aria-describedby (hints/errors), aria-live (dynamic announcements polite/assertive), aria-expanded (expand/collapse), aria-current (current page). Testing: Lighthouse, axe DevTools extension, keyboard-only navigation, screen reader (NVDA/VoiceOver), real user testing. Legal: ADA, WCAG AA target standard."`,
    example: `<!-- Good -->
<button type="button" aria-label="Close">×</button>
<img src="avatar.jpg" alt="Anuruddh's avatar" />
<img src="decor.svg" alt="" aria-hidden="true" />

<!-- Bad -->
<div onClick={close}>×</div>   <!-- not focusable, no role -->`,
  },

  {
    question: "Script loading: async vs defer",
    difficulty: 'Medium',
    answer: `A plain <script src=...></script> blocks HTML parsing while it downloads and executes. This is the slowest option and should be avoided for scripts not critical above the fold.

async downloads in parallel without blocking HTML parsing, then executes as soon as it's ready — which can be before DOMContentLoaded. Scripts run in whatever order they finish downloading. Use async for independent third-party scripts (analytics, ads) that don't depend on DOM or other scripts.

defer downloads in parallel without blocking, but executes after the HTML is fully parsed, in the order the scripts appear. Use defer for your own scripts that interact with the DOM or depend on each other.

Modern bundlers typically output a single bundle, so this mostly matters for third-party and vendor scripts.`,
    hinglish: `Script loading strategy performance ke liye crucial hai. Wrong strategy use karne pe page slow dikhti hai. Interview me specifically "async vs defer kya difference" puchte hain.

**Problem — plain script blocks:**

<script src="/app.js"></script>

Jab browser yeh encounter kare:
1. HTML parsing PAUSE karo.
2. app.js download karo.
3. app.js execute karo.
4. HTML parsing resume karo.

Yeh "render-blocking" hai. Bada script = slow page load. Yahi reason thi "put scripts at bottom of body" old practice ki.

**Modern solutions: async aur defer attributes.**

**async attribute:**

<script async src="/analytics.js"></script>

Behavior:
1. HTML parsing CONTINUE karo (parallel).
2. Script download in background.
3. Download complete → PAUSE parsing → execute script → resume.

Key properties:
- Parallel download.
- Execute AS SOON as ready (may be before DOM ready).
- Order NOT guaranteed — jo pehle download woh pehle execute.
- Pause for execution.

**When to use async:**
- Independent scripts (don't depend on DOM or other scripts).
- Analytics (Google Analytics, Mixpanel).
- Ads.
- Third-party widgets.

**Example — multiple async:**
<script async src="/analytics.js"></script>
<script async src="/ads.js"></script>

Analytics 200KB, ads 50KB — ads may download first, execute first. Order based on download completion.

**defer attribute:**

<script defer src="/app.js"></script>

Behavior:
1. HTML parsing CONTINUE karo (parallel download).
2. Script download in background.
3. Download complete → WAIT for HTML parsing to finish.
4. HTML fully parsed → execute script in document order.
5. DOMContentLoaded event fires after all defer scripts.

Key properties:
- Parallel download.
- Execute AFTER HTML fully parsed.
- Order PRESERVED (document order).
- Before DOMContentLoaded.

**When to use defer:**
- Your own app code.
- DOM-dependent scripts.
- Scripts that depend on each other.

**Example — defer with dependencies:**
<script defer src="/jquery.js"></script>
<script defer src="/plugin.js"></script>
<script defer src="/app.js"></script>

Runs in order: jquery → plugin → app. All after HTML parsed.

**Visual timeline:**

Plain script (blocking):
HTML Parse ─────┐
                ├─ Download ─ Execute ─┐
                                         └─ HTML Parse ────── DOM Ready

async:
HTML Parse ─────────────────────── DOM Ready
         ↓
         └─ Download (parallel) ──┐
                                     ├─ Execute (pause parsing)
                                     └─ Resume

defer:
HTML Parse ────────────────────── DOM Parse Done ─ Execute defer scripts ─ DOMContentLoaded
         ↓
         └─ Download (parallel, wait)

**Comparison table:**

| Feature | Plain | async | defer |
|---------|-------|-------|-------|
| Blocks parsing | Yes | Partial (during execute) | No |
| Parallel download | No | Yes | Yes |
| Execute timing | Immediately on download | ASAP | After parsing |
| Order preserved | Yes | No | Yes |
| Use case | Legacy only | Independent (analytics) | DOM-dependent, your app |

**Combined async + defer:**

<script async defer src="..."></script>

Legacy fallback — browsers that don't understand async use defer. Modern browsers use async.

**ES Modules — special case:**

<script type="module" src="/app.js"></script>

Modules are DEFERRED BY DEFAULT.
- Don't need defer attribute.
- Execute after HTML parsed.
- Order preserved.
- Strict mode automatic.

<script type="module" async src="/app.js"></script>
module + async = like async (early execute).

**Module imports:**
app.js:
import { helper } from './helper.js';
helper();

Module dependencies automatically resolved.

**Inline scripts:**

<script>console.log('hi')</script>

async/defer attributes nahi kaam karte inline me — browser executes immediately.

For inline deferral:
<script>
  document.addEventListener('DOMContentLoaded', () => {
    // runs after DOM ready
  });
</script>

**Browser support:**

- async — all modern browsers, IE 10+.
- defer — all modern browsers, IE 10+ (with caveats in IE 9 and below).
- type="module" — modern browsers only (no IE).

For IE fallback:
<script nomodule src="/app-legacy.js"></script>

Modern browsers skip nomodule, IE ignores module.

**Common patterns:**

**1. Modern SPA:**
<script type="module" src="/bundle.js"></script>

Module with deferred execution + modern features.

**2. Analytics + app:**
<script async src="https://www.googletagmanager.com/gtag/js?id=XX"></script>
<script defer src="/app.js"></script>

Analytics independent (async), app DOM-dependent (defer).

**3. Legacy + modern:**
<script type="module" src="/bundle.js"></script>
<script nomodule defer src="/bundle-legacy.js"></script>

**Dynamic loading:**

JavaScript se load:
const script = document.createElement('script');
script.src = '/analytics.js';
script.async = true;
document.head.appendChild(script);

Dynamic scripts are ASYNC by default. Can set:
script.async = false; // behave like defer-ish

Common for conditional loading.

**Preloading scripts:**

<link rel="preload" href="/critical.js" as="script">
<script src="/critical.js" defer></script>

Preload kicks off download early. defer ensures right execution timing.

**Modulepreload:**

<link rel="modulepreload" href="/module.js">
<script type="module" src="/module.js"></script>

Module-specific preload hint.

**Performance best practices:**

**1. Critical scripts inline:**
<script>
  // Critical path only — inline directly
  if (localStorage.theme === 'dark') {
    document.documentElement.dataset.theme = 'dark';
  }
</script>

Avoids additional request for critical path.

**2. Defer non-critical:**
Default for app code:
<script defer src="/app.js"></script>

**3. async third-party:**
<script async src="https://analytics.com/x.js"></script>

**4. Lazy load:**
Dynamic import:
button.addEventListener('click', async () => {
  const module = await import('./heavy.js');
  module.doWork();
});

Heavy code loads only when needed.

**5. Code splitting:**
Modern bundlers (Vite, webpack) automatic:
const LazyComponent = React.lazy(() => import('./LazyComponent'));

Smaller initial bundle.

**Common mistakes:**

**1. Plain script in head:**
<head>
  <script src="/app.js"></script> <!-- blocks rendering -->
</head>

Fix: add defer, move to bottom, or use module.

**2. async for dependent scripts:**
<script async src="/jquery.js"></script>
<script async src="/jquery-plugin.js"></script>

Plugin may execute before jQuery — breaks.

Fix: use defer.

**3. Inline script trying to use defer:**
<script defer>
  // doesn't work — defer ignored inline
</script>

Fix: wrap in DOMContentLoaded listener.

**4. Execution order confusion:**
async scripts execute in download order, not document order. Debugging confusing.

**5. Module in old browsers:**
<script type="module" src="/app.js"></script>

IE11 doesn't understand modules — no error, just doesn't run.

Fix: nomodule fallback.

**Framework-specific:**

**React with Vite:**
Dev: Native ES modules.
Production: Bundler outputs optimized.

Entry HTML:
<script type="module" src="/src/main.jsx"></script>

**Next.js:**
Framework handles loading. Script component:
import Script from 'next/script';

<Script src="https://x.com/analytics.js" strategy="afterInteractive" />

Strategies:
- beforeInteractive — before hydration.
- afterInteractive — after hydration (default).
- lazyOnload — during idle.

**Interview answer:**
"Plain <script src=...></script> HTML parsing ko block karta hai download aur execution ke dauran — slowest option, above-fold critical scripts ke liye avoid. async attribute parallel download karti hai bina parsing block kiye, phir jaise hi ready ho execute (DOMContentLoaded se pehle bhi possible), order guaranteed nahi hoti — download complete order pe execute hoti hai — independent third-party scripts (analytics, ads) ke liye perfect kyunki DOM ya dusre scripts pe depend nahi karte. defer attribute bhi parallel download karti hai lekin execute HTML fully parsed hone ke BAAD hoti hai aur document order PRESERVE hoti hai — apne DOM-dependent scripts aur jo scripts ek dusre pe depend karti hain unke liye. ES modules (<script type='module'>) are deferred by default — modern SPAs me standard. Combined async + defer legacy fallback hai. Inline scripts ke saath async/defer kaam nahi karte — DOMContentLoaded listener wrap karo. Performance best practices: critical scripts inline, non-critical defer, third-party async, heavy code dynamic import se lazy load, bundler code splitting (React.lazy). Common mistakes: plain script in head blocks rendering, async for dependent scripts breaks order, module type= IE11 fallback nomodule attribute se."`,
    example: `<!-- order independent 3rd party -->
<script async src="https://cdn.example.com/analytics.js"></script>

<!-- your app code, DOM-dependent -->
<script defer src="/main.js"></script>
<script defer src="/extra.js"></script>  <!-- runs after main.js -->`,
  },

  {
    question: "Preload, prefetch, preconnect, prerender",
    difficulty: 'Medium',
    answer: `These resource hints help the browser load things earlier or smarter.

preconnect opens a connection to a third-party origin ahead of time (DNS, TCP, TLS), so when you actually fetch from it, the round-trip has already happened. Great for fonts, API hosts and critical CDNs.

preload tells the browser to fetch a resource as soon as possible with a specific priority and type. Use it for above-the-fold critical resources — hero images, key fonts, main JS/CSS.

prefetch is lower priority — "the user might go here next, fetch it in idle time". Useful for next-page bundles or likely navigations.

prerender fully prepares a page in the background and is rarely used now because of its cost and because of modern alternatives like speculation rules.

Over-using these hurts more than it helps. Pick one or two critical ones and measure.`,
    hinglish: `Resource hints browser ko batate hain konsi resources advance me fetch/connect karna hai. Core Web Vitals improve karne ke liye zaroori tools hain. Interview me senior roles me specifically "page load fast kaise karte ho" me yeh aata hai.

**Resource hints overview:**

4 main types:
1. **preconnect** — origin se connection pehle se khol lo.
2. **preload** — specific resource ab zaroori hai.
3. **prefetch** — future navigation ke liye idle me fetch.
4. **prerender** — pura page background me (rarely used).

Plus:
- **dns-prefetch** — only DNS lookup (preconnect ka lightweight version).
- **modulepreload** — ES modules specific.

**preconnect — the warm-up:**

<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>

Browser ko batata hai: "iss origin se connection ki zaroorat padegi, ab DNS/TCP/TLS handshake kar lo."

When actual request happens → connection already ready → faster.

**3 steps saved:**
1. DNS resolution (~20-120ms).
2. TCP handshake (~50-100ms).
3. TLS negotiation (~100-200ms).

Total: 200-400ms saved per critical origin.

**Use cases:**
- Font CDNs (fonts.gstatic.com, fonts.googleapis.com).
- API hosts (api.example.com).
- Image CDN.
- Analytics endpoints.

**Example:**
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="preconnect" href="https://api.example.com">

Google Fonts standard pattern — both domains.

**crossorigin attribute:**
Required for CORS-enabled fetches like fonts, scripts with integrity:
<link rel="preconnect" href="..." crossorigin>

Without it — anonymous connection (fine for images).

**dns-prefetch — lightweight:**

<link rel="dns-prefetch" href="https://fonts.gstatic.com">

Only DNS lookup (not full connection). Much lighter than preconnect.

Use when:
- Many third-party origins (limit preconnects to critical).
- Supplementary to preconnect for same origin.

Order:
<link rel="preconnect" href="..." crossorigin>
<link rel="dns-prefetch" href="...">  <!-- fallback for browsers without preconnect -->

**preload — immediate priority:**

<link rel="preload" href="/fonts/Inter.woff2" as="font" type="font/woff2" crossorigin>

Browser ko batata hai: "ye resource immediately zaroori hai, high priority se fetch karo."

Kyun needed:
Browser normally resources discover karta hai parse ke time:
<link rel="stylesheet" href="/style.css"> → CSS loads → CSS me font-face → font loads.

Yeh chain slow hai. Preload break karta hai dependency:
<link rel="preload" href="/font.woff2" as="font" ...>
<link rel="stylesheet" href="/style.css">

Font loading parallelly starts.

**as attribute mandatory:**

<link rel="preload" href="/hero.jpg" as="image">
<link rel="preload" href="/app.js" as="script">
<link rel="preload" href="/style.css" as="style">
<link rel="preload" href="/font.woff2" as="font" crossorigin>
<link rel="preload" href="/video.mp4" as="video">
<link rel="preload" href="/data.json" as="fetch" crossorigin>

**Why as:**
- Browser knows priority.
- Correct Accept headers sent.
- Properly cached.
- Validated usage (warning if not used).

**Common uses:**

**1. Critical fonts:**
<link rel="preload" href="/Inter.woff2" as="font" type="font/woff2" crossorigin>

Fonts se text visible hoti hai — FOIT (flash of invisible text) avoid.

**2. Above-fold hero image:**
<link rel="preload" href="/hero.jpg" as="image">

LCP (Largest Contentful Paint) improve.

**3. Critical CSS/JS:**
<link rel="preload" href="/critical.js" as="script">

**4. API data (future):**
<link rel="preload" href="/api/user" as="fetch" crossorigin>

**Image specific — imagesrcset:**

<link rel="preload" as="image"
      href="/image-800.jpg"
      imagesrcset="/image-400.jpg 400w, /image-800.jpg 800w"
      imagesizes="100vw">

Responsive image preload.

**prefetch — future navigation:**

<link rel="prefetch" href="/next-page.html">

Low priority — idle time me fetch. User shayad yahan jaayega.

**Use cases:**
- Next page in multi-step flow.
- Linked page likely to visit.
- Chunks for routes user may navigate to.

**Example:**
On /login page:
<link rel="prefetch" href="/dashboard.js">

User successful login → dashboard already in cache.

**In SPAs:**
Route-based prefetching:
<Link to="/profile" prefetch>Profile</Link>

Next.js, Remix built-in prefetching.

**as attribute for prefetch (optional but recommended):**
<link rel="prefetch" href="/next.js" as="script">

**prerender — full page preparation:**

<link rel="prerender" href="/likely-next">

Browser full page background me render karta hai.

Problems:
- Expensive — network, CPU, memory.
- May prefetch something user doesn't visit.
- Analytics complications.
- Deprecated in many browsers.

**Modern alternative — Speculation Rules API:**

<script type="speculationrules">
{
  "prerender": [{
    "source": "list",
    "urls": ["/likely-next"]
  }]
}
</script>

More control, less abuse.

**modulepreload — ES modules:**

<link rel="modulepreload" href="/module.js">

Module-specific preload:
- Proper priority.
- Dependencies resolved.
- Module scope.

<link rel="modulepreload" href="/app.js">
<link rel="modulepreload" href="/helper.js">
<script type="module" src="/app.js"></script>

**Priority Hints — fetchpriority:**

<img src="/hero.jpg" fetchpriority="high">
<link rel="preload" href="/x.js" as="script" fetchpriority="high">

Browser ko batate hain relative priority.

Values: high, low, auto.

**Example optimizing LCP:**
<img src="/hero.jpg" fetchpriority="high" alt="Hero">

Critical images "high" priority.

**Full optimization example:**

<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">

  <!-- Preconnect to critical origins -->
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="preconnect" href="https://api.example.com">
  <link rel="dns-prefetch" href="https://cdn.example.com">

  <!-- Preload critical resources -->
  <link rel="preload" href="/fonts/Inter.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="/hero.jpg" as="image" fetchpriority="high">
  <link rel="preload" href="/critical.js" as="script">

  <!-- Prefetch future navigation -->
  <link rel="prefetch" href="/next-page">

  <!-- Stylesheets -->
  <link rel="stylesheet" href="/critical.css">

  <title>Page Title</title>
</head>

**Performance measurement:**

**1. Chrome DevTools Network tab:**
- Timing visible per resource.
- Priority shown.
- Waterfall chart.

**2. Lighthouse:**
- Suggests preload candidates.
- Reports on performance.
- Core Web Vitals.

**3. WebPageTest:**
Detailed waterfalls, real browsers.

**Common mistakes:**

**1. Preload everything:**
<link rel="preload" href="/a.js" ...>
<link rel="preload" href="/b.js" ...>
<link rel="preload" href="/c.js" ...>

10 preloads = contention. Priority lost. Pick 2-3 critical only.

**2. Preload without using:**
<link rel="preload" href="/unused.js" as="script">

Console warning: "preloaded but not used".

**3. Missing as attribute:**
<link rel="preload" href="/font.woff2">

Browser doesn't know priority — may waste resources.

**4. Missing crossorigin for fonts:**
<link rel="preload" href="/font.woff2" as="font">

Fonts need crossorigin even for same-origin.

**5. Prefetch too much:**
Prefetching 10 pages user won't visit — wastes data (especially mobile).

**6. Preload for 3rd-party fonts:**
<link rel="preload" href="https://fonts.googleapis.com/..." as="style">

May conflict with CSS import. Use preconnect instead.

**Build tool integration:**

**Vite:**
Automatic preload for imported modules.
Config in vite.config.js.

**Next.js:**
<Head>
  <link rel="preload" href="/hero.jpg" as="image" />
</Head>

Also automatic for route prefetching.

**Webpack:**
Magic comments:
import(/* webpackPreload: true */ './heavy.js');
import(/* webpackPrefetch: true */ './light.js');

**Modern Web Vitals optimization:**

**LCP (Largest Contentful Paint):**
- Preload hero image.
- Preconnect to image CDN.
- fetchpriority="high" on hero.

**FID/INP (interactivity):**
- Code split JS.
- Lazy load below-fold.
- Defer non-critical scripts.

**CLS (layout shift):**
- Image dimensions set.
- Font-display: optional for fonts.
- Reserve space for lazy content.

**Interview answer:**
"Resource hints 4 main types hain. preconnect origin se connection pehle se khol leta hai — DNS lookup, TCP handshake, TLS negotiation (200-400ms save per critical origin), font CDNs aur API hosts ke liye use karte hain; dns-prefetch iska lightweight version — only DNS. preload specific resource ko immediately high priority se fetch karta hai — critical fonts, above-fold hero image (LCP optimize), critical JS/CSS ke liye; as attribute mandatory (as='font', as='image', as='script') — browser correct priority aur caching set karta hai. prefetch low priority — idle me future navigation ke liye fetch (next likely page ka JS chunk). prerender full page background me render karta hai — rarely used ab (expensive, abusable); modern replacement Speculation Rules API. modulepreload ES modules specific. fetchpriority attribute (high/low/auto) critical images/scripts ko hint deti hai. Common pitfalls: preload everything (contention, priority lost — 2-3 critical only), preload without usage (console warning), missing as attribute, missing crossorigin for fonts (even same-origin). Modern web vitals optimization: LCP ke liye hero image preload + fetchpriority='high', preconnect to image CDN. Build tools integrate: Next.js <Head> me preload tags, webpack magic comments (webpackPreload: true)."`,
    example: `<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link rel="preload" href="/fonts/Inter.woff2" as="font" type="font/woff2" crossorigin />
<link rel="preload" href="/hero.jpg" as="image" />
<link rel="prefetch" href="/next-chunk.js" />`,
  },

  {
    question: "iframe, sandbox and security considerations",
    difficulty: 'Medium',
    answer: `An iframe embeds another HTML document. By default it inherits a lot of capabilities, which can be risky with third-party content.

The sandbox attribute restricts what the iframe can do. Adding sandbox with no value is the strictest — no scripts, no forms, no navigation. You then selectively re-enable with tokens like allow-scripts, allow-forms, allow-same-origin, allow-popups. Be careful combining allow-scripts and allow-same-origin — it effectively removes the sandbox for same-origin content.

Other hardening options: referrerpolicy to control the Referer header, allow attribute to permit specific features (camera, geolocation), and loading="lazy" for below-the-fold iframes.

For security against clickjacking of your own pages, set X-Frame-Options or a frame-ancestors Content-Security-Policy on the server.`,
    hinglish: `iframe doosra HTML document embed karne ka tag hai. Powerful but security-sensitive — especially third-party content. Interview me security considerations puche jaate hain.

**iframe kya hai:**

Inline frame — current document me doosra HTML document embed karo:

<iframe src="https://example.com" width="600" height="400"></iframe>

Separate document, separate JavaScript context, separate styling.

**Common use cases:**

1. Embedded videos (YouTube, Vimeo).
2. Payment gateways (Stripe Checkout).
3. Social media widgets (Twitter, Facebook).
4. Maps (Google Maps embed).
5. Advertisements.
6. Third-party forms.
7. CodePen / JSFiddle embeds.
8. Legacy app integration.
9. Sandbox for untrusted content.

**Example — YouTube embed:**
<iframe
  width="560"
  height="315"
  src="https://www.youtube.com/embed/VIDEO_ID"
  frameborder="0"
  allow="accelerometer; autoplay; encrypted-media; gyroscope"
  allowfullscreen>
</iframe>

**Security concerns:**

Third-party iframe:
- Can run scripts.
- Can access cookies (same-origin).
- Can prompt users.
- Can navigate parent page.
- Can execute dangerous actions.

Yeh risks ke liye sandbox attribute use karte hain.

**sandbox attribute:**

<iframe src="..." sandbox></iframe>

Bina value ke sandbox — maximum restriction:
- Scripts disabled.
- Forms disabled.
- Same-origin (treat as unique origin).
- Top-level navigation disabled.
- Popups disabled.
- Pointer lock disabled.
- Auto-play disabled.

Isse jo hona ho — step by step allow karo.

**Sandbox tokens — selective allow:**

<iframe src="..." sandbox="allow-scripts allow-forms"></iframe>

Available tokens:

**allow-scripts:**
Script execution enable.
Needed for most interactive content.

**allow-forms:**
Form submission enable.
Needed for sign-in forms, etc.

**allow-same-origin:**
Treat as same origin (if actually same origin).
Needed for cookies, localStorage.

**IMPORTANT — allow-scripts + allow-same-origin combo DANGEROUS:**

<iframe sandbox="allow-scripts allow-same-origin" src="/trusted.html">

Effectively removes sandbox — content has same access as parent.
Only use if iframe content FULLY trusted.

**allow-popups:**
window.open() enable.

**allow-top-navigation:**
Navigate parent.
Dangerous — don't give to untrusted content.

**allow-top-navigation-by-user-activation:**
User-initiated navigation only (safer).

**allow-modals:**
alert(), confirm(), prompt() enable.

**allow-orientation-lock:**
Screen orientation lock.

**allow-pointer-lock:**
Mouse pointer capture.

**allow-presentation:**
Presentation API.

**allow-popups-to-escape-sandbox:**
Opened popups not sandboxed (new window normal).

**allow-downloads:**
Enable downloads.

**Example — strict sandbox for untrusted:**

<iframe
  src="user-content.html"
  sandbox="allow-scripts"
  referrerpolicy="no-referrer"
>
</iframe>

Scripts allowed but no same-origin, no forms, no navigation — isolated.

**referrerpolicy attribute:**

Control what Referer header is sent:

<iframe src="..." referrerpolicy="no-referrer">
<iframe src="..." referrerpolicy="origin">
<iframe src="..." referrerpolicy="strict-origin-when-cross-origin">

Values:
- no-referrer — no Referer sent.
- origin — only origin.
- same-origin — only for same-origin requests.
- strict-origin-when-cross-origin — full URL same-origin, origin cross-origin.

**allow attribute (Feature Policy / Permissions Policy):**

Specific permissions for iframe:

<iframe
  src="..."
  allow="camera; microphone; geolocation"
>

Only these permissions available in iframe.

Common:
- camera
- microphone
- geolocation
- clipboard-read
- clipboard-write
- fullscreen
- payment
- notifications

Modern replacement for old "allow" attributes.

**loading attribute:**

<iframe src="..." loading="lazy"></iframe>

Values:
- eager (default) — load immediately.
- lazy — load when scrolled near viewport.

Below-the-fold iframes me use karo — initial page load fast.

**title attribute — accessibility:**

<iframe src="..." title="Video: Introduction to React"></iframe>

Screen readers announce title. MANDATORY for accessibility.

**Communicating with iframe — postMessage:**

Parent se iframe me message bhejo:
const iframe = document.getElementById('myIframe');
iframe.contentWindow.postMessage({ type: 'hello' }, 'https://example.com');

Iframe me listen karo:
window.addEventListener('message', (event) => {
  if (event.origin !== 'https://parent.com') return;
  if (event.data.type === 'hello') {
    // handle
  }
});

**Security — always check origin:**
if (event.origin !== 'https://trusted-domain.com') return;

Without check, any site can send malicious messages.

**Protecting YOUR pages — don't let others embed:**

Server-side headers prevent framing:

**X-Frame-Options (older):**
X-Frame-Options: DENY         // can't be framed
X-Frame-Options: SAMEORIGIN   // only same-origin frames
X-Frame-Options: ALLOW-FROM https://trusted.com  // deprecated

**Content-Security-Policy (modern):**
Content-Security-Policy: frame-ancestors 'none'
Content-Security-Policy: frame-ancestors 'self'
Content-Security-Policy: frame-ancestors https://trusted.com

More flexible, modern replacement.

**Why block framing:**
Clickjacking attack — malicious site embeds your page in iframe over fake UI. User thinks clicking fake but actually clicks your page.

**Full secure iframe example:**

<iframe
  src="https://trusted-partner.com/widget"
  title="Partner widget"
  sandbox="allow-scripts allow-forms allow-same-origin"
  referrerpolicy="strict-origin-when-cross-origin"
  allow="camera; geolocation"
  loading="lazy"
  width="400"
  height="300"
>
</iframe>

Common patterns:

**1. YouTube video:**
<iframe
  src="https://www.youtube-nocookie.com/embed/VIDEO_ID"
  title="Video title"
  frameborder="0"
  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
  allowfullscreen
  loading="lazy"
>
</iframe>

youtube-nocookie.com — privacy-enhanced mode.

**2. Google Maps:**
<iframe
  src="https://www.google.com/maps/embed?pb=..."
  width="600" height="450"
  style="border:0"
  allowfullscreen
  loading="lazy"
  referrerpolicy="no-referrer-when-downgrade"
>
</iframe>

**3. Payment gateway:**
<iframe
  src="https://checkout.stripe.com/pay/..."
  title="Secure payment"
  sandbox="allow-scripts allow-forms allow-same-origin allow-top-navigation"
>
</iframe>

**4. User-generated HTML preview:**
<iframe
  srcdoc="<h1>Preview</h1>"
  sandbox
  title="User content preview"
>
</iframe>

srcdoc — inline HTML content.

**5. CodeSandbox / stackblitz:**
<iframe
  src="https://codesandbox.io/embed/..."
  title="Code example"
  sandbox="allow-scripts allow-forms allow-same-origin"
>
</iframe>

**Alternative to iframe:**

**1. <object>:**
<object data="document.pdf" type="application/pdf">
  Fallback content
</object>

Better for PDFs, legacy.

**2. <embed>:**
<embed src="audio.mp3" type="audio/mpeg">

Simpler syntax, less control.

**3. Shadow DOM (Web Components):**
Component encapsulation without separate document.

**4. Micro-frontends with modules:**
Instead of iframes, load modules.

**5. Server-side rendering:**
Instead of embedding, render on server.

**Performance:**

iframes cost:
- Separate page load.
- Separate JS context (memory).
- Blocks parent if main thread shared.

Optimization:
- loading="lazy".
- srcdoc for inline content.
- Dynamic iframe creation (user interaction triggered).

**iframe vs portal (experimental):**

<portal src="..."></portal>

Preview + instant activation. Experimental browser feature.

**Common mistakes:**

**1. No sandbox on third-party:**
<iframe src="https://untrusted.com"></iframe>

Full capabilities — scripts can access parent context.

**2. allow-scripts + allow-same-origin combo:**
On NOT-same-origin content effectively removes sandbox.

**3. Missing title:**
<iframe></iframe>
Screen readers announce "frame" — useless.

**4. No referrer policy:**
Full Referer URL sent — may leak sensitive paths.

**5. Loading everything eager:**
10 iframes loading immediately — kills performance.

**6. No X-Frame-Options:**
Your site clickjack-able.

**7. postMessage without origin check:**
Attacker can spoof messages.

**Interview answer:**
"iframe HTML document embed karne ka tag hai — separate document context, separate JS environment. Common uses: YouTube/Vimeo videos, Google Maps, Stripe checkout, social widgets, ads. Security critical hai especially third-party content ke liye — isi liye sandbox attribute use karte hain. sandbox without value maximum restriction (scripts/forms/navigation/popups disabled, treated as unique origin), then selective allow tokens: allow-scripts, allow-forms, allow-same-origin, allow-popups, allow-top-navigation, allow-modals. CAUTION: allow-scripts + allow-same-origin combo on actually same-origin content effectively REMOVES sandbox — full access parent context pe. Additional attributes: referrerpolicy (control Referer header — 'no-referrer' sensitive pages), allow (permissions like camera, microphone, geolocation), loading='lazy' below-the-fold performance, title mandatory accessibility ke liye. Clickjacking prevention: server-side X-Frame-Options (DENY/SAMEORIGIN) ya modern Content-Security-Policy frame-ancestors — attacker apni site me aapki page iframe me nahi embed kar sake. Communication: postMessage API — contentWindow.postMessage() se bhejo, window.addEventListener('message') se receive, ALWAYS check event.origin for security. Lazy loading critical performance ke liye — 10 iframes eager = slow page load."`,
    example: `<iframe
  src="https://3p.example.com/widget"
  sandbox="allow-scripts allow-forms"
  referrerpolicy="no-referrer"
  loading="lazy"
  title="Partner widget"
></iframe>`,
  },

  {
    question: "SEO basics in HTML",
    difficulty: 'Medium',
    answer: `Three HTML pieces drive most on-page SEO.

The <title> tag is the biggest signal and shows up in tabs and search results. Keep it under ~60 characters, descriptive, with primary keyword near the front.

The meta description shows below the title in search results. It doesn't affect ranking directly but dramatically affects click-through rate. Aim for ~155 characters.

A clear heading hierarchy — one h1 that matches the page's intent, followed by h2/h3 that break it down — gives crawlers structure.

Beyond these, add canonical links on duplicate pages, Open Graph and Twitter Card meta tags for social previews, structured data (JSON-LD Schema.org) for rich results, and a sitemap plus robots.txt for crawl guidance.

Core Web Vitals (performance, CLS, LCP, INP) are also a ranking signal — HTML choices like lazy loading, image dimensions and critical CSS matter.`,
    hinglish: `SEO (Search Engine Optimization) web apps ke liye critical hai — Google rankings se organic traffic aata hai. HTML me kuch simple cheezein 80% impact deti hain. Interview me specifically "SEO ke basics kya karte ho" puchte hain.

**SEO landscape — 2024-2025:**

Google algorithm complex hai, but on-page SEO ka foundation HTML me hi hai. Major components:
1. Technical SEO (HTML structure).
2. Content SEO (quality, relevance).
3. Off-page SEO (backlinks).
4. Performance SEO (Core Web Vitals).

Frontend developer ka role mainly #1 and #4.

**Core HTML SEO elements:**

**1. <title> tag — biggest signal:**

<title>Interview QnA – Frontend Prep | React, JavaScript, TypeScript</title>

Rules:
- Under 60 characters (Google truncates after ~60).
- Primary keyword near FRONT.
- Unique per page.
- Brand at end usually.
- Descriptive, not spammy.

Example — good:
<title>React Interview Questions - Beginner to Advanced</title>

Example — bad:
<title>Home</title>  <!-- Too generic -->
<title>React React React Interview React Questions</title>  <!-- Keyword stuffing -->

Title shows in:
- Browser tab.
- Search results.
- Social shares.
- Bookmarks.

**Dynamic titles:**

React:
import { Helmet } from 'react-helmet-async';

function ArticlePage({ article }) {
  return (
    <>
      <Helmet>
        <title>{article.title} | Site Name</title>
      </Helmet>
      ...
    </>
  );
}

Next.js:
import Head from 'next/head';
<Head>
  <title>{article.title}</title>
</Head>

Or App Router:
export const metadata = {
  title: 'Page Title'
};

**2. Meta description — click-through driver:**

<meta name="description" content="Prepare for frontend interviews with questions on React, JavaScript, TypeScript, HTML, CSS. Beginner-friendly explanations with code examples.">

Rules:
- ~155 characters (Google truncates).
- Compelling, action-oriented.
- Include primary keyword.
- Unique per page.
- Not ranking signal directly but affects CTR → indirect ranking.

**3. Heading hierarchy:**

<h1>Main Page Title</h1>  <!-- One per page -->
<h2>Major Section</h2>
  <h3>Subsection</h3>
    <h4>Detail</h4>
<h2>Another Major Section</h2>

Rules:
- One <h1> per page (main topic).
- Don't skip levels (h2 → h4 jarring).
- Keywords in headings.
- Readable, not spammy.

**4. URL structure:**

Good:
https://example.com/react/hooks/useeffect

Bad:
https://example.com/page?id=123&cat=56

Rules:
- Descriptive, keyword-rich.
- Hyphens over underscores.
- Lowercase.
- Short (under 60 chars).
- Hierarchical.

**5. Semantic HTML — covered elsewhere:**
<main>, <article>, <nav>, <aside>, <section> — search engines understand structure.

**Technical SEO essentials:**

**1. Canonical URL:**

<link rel="canonical" href="https://example.com/page">

Problem: Same content multiple URLs:
- example.com/page
- example.com/page?utm_source=x
- example.com/page/
- www.example.com/page

Duplicate content penalty risk.

Fix: canonical declares "preferred version".

**2. Robots meta:**

<meta name="robots" content="index, follow">  <!-- default -->
<meta name="robots" content="noindex, nofollow">  <!-- don't index -->

Values:
- index/noindex — appear in results or not.
- follow/nofollow — follow links or not.
- noarchive — no cached version.
- nosnippet — no description shown.

Development/staging:
<meta name="robots" content="noindex, nofollow">

**3. robots.txt (not HTML):**

/robots.txt file me:
User-agent: *
Disallow: /admin/
Disallow: /api/
Sitemap: https://example.com/sitemap.xml

Crawler instructions.

**4. sitemap.xml:**

XML file listing all URLs:
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://example.com/</loc>
    <lastmod>2026-01-15</lastmod>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>https://example.com/about</loc>
    <lastmod>2026-01-10</lastmod>
    <priority>0.8</priority>
  </url>
</urlset>

Submit to Google Search Console.

**5. hreflang — international SEO:**

<link rel="alternate" hreflang="en" href="https://example.com/en/page">
<link rel="alternate" hreflang="hi" href="https://example.com/hi/page">
<link rel="alternate" hreflang="x-default" href="https://example.com/page">

Different language versions.

**6. Open Graph (Facebook, LinkedIn):**

<meta property="og:title" content="Page Title">
<meta property="og:description" content="Page description">
<meta property="og:image" content="https://example.com/og-image.jpg">
<meta property="og:url" content="https://example.com/page">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Site Name">

Image ideal size: 1200x630 px.

**7. Twitter Card:**

<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:site" content="@username">
<meta name="twitter:creator" content="@author">
<meta name="twitter:title" content="Page Title">
<meta name="twitter:description" content="Description">
<meta name="twitter:image" content="https://example.com/twitter-image.jpg">

Card types: summary, summary_large_image, player, app.

**8. Structured Data (JSON-LD):**

Rich snippets ke liye Schema.org vocabulary:

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": "React Interview Guide",
  "author": {
    "@type": "Person",
    "name": "Anuruddh"
  },
  "datePublished": "2026-01-15",
  "image": "https://example.com/image.jpg",
  "publisher": {
    "@type": "Organization",
    "name": "Site Name",
    "logo": {
      "@type": "ImageObject",
      "url": "https://example.com/logo.jpg"
    }
  }
}
</script>

Schema types:
- Article, BlogPosting, NewsArticle.
- Product, Offer, Review.
- Event.
- Recipe.
- FAQ.
- HowTo.
- BreadcrumbList.
- Organization.
- Person.
- WebSite.
- VideoObject.

Rich results in search:
- Star ratings.
- Prices.
- Event dates.
- FAQ dropdowns.
- Breadcrumb trails.

**9. FAQ Schema example:**

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [{
    "@type": "Question",
    "name": "What is React?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "React is a JavaScript library..."
    }
  }]
}
</script>

Appears as expandable FAQ in search results.

**10. BreadcrumbList:**

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [{
    "@type": "ListItem",
    "position": 1,
    "name": "Home",
    "item": "https://example.com/"
  }, {
    "@type": "ListItem",
    "position": 2,
    "name": "React",
    "item": "https://example.com/react"
  }]
}
</script>

**Performance SEO — Core Web Vitals:**

Google ranks based on performance:

**LCP (Largest Contentful Paint):**
Largest element visible — under 2.5s good.
Optimize:
- Preload hero image.
- Optimize images (WebP, AVIF).
- Reduce JS blocking.
- CDN.

**FID → INP (Interaction to Next Paint):**
Interactivity — under 200ms good.
Optimize:
- Code splitting.
- Defer non-critical JS.
- Debounce heavy handlers.

**CLS (Cumulative Layout Shift):**
Visual stability — under 0.1 good.
Optimize:
- Image dimensions set.
- Font-display: optional.
- Reserve space for ads/widgets.
- Avoid inserting above content.

**Image SEO:**

<img
  src="/react-hooks.jpg"
  alt="React Hooks Tutorial: Complete Guide"
  width="800"
  height="400"
  loading="lazy"
>

- Descriptive alt text (accessibility + SEO).
- Dimensions prevent CLS.
- Loading lazy for below-fold.
- Modern formats (WebP, AVIF).
- Appropriate sizes (srcset).

**Links SEO:**

Internal links:
<a href="/related-article">Related Article</a>

- Descriptive anchor text (not "click here").
- Natural distribution.
- Nofollow for untrusted:
  <a href="..." rel="nofollow">...</a>

External links:
<a href="..." target="_blank" rel="noopener noreferrer">...</a>

noopener — security (prevent tabnabbing).
noreferrer — don't leak referrer.

**Mobile-first indexing:**

Google indexes mobile version:
- Responsive design mandatory.
- Mobile usability perfect.
- Same content on mobile and desktop.
- Fast mobile performance.

**React/SPA SEO challenges:**

**Problem: Client-side rendering:**
<div id="root"></div>  <!-- Empty for crawlers -->

Google can crawl JS but:
- Slower indexing.
- Risk of missed content.
- Social sharing fails (empty preview).

**Solutions:**

**1. SSR (Server-Side Rendering):**
Next.js, Remix — HTML pre-rendered on server.
HTML complete for crawlers.

**2. SSG (Static Site Generation):**
Build time generate HTML.
Gatsby, Next.js SSG mode.

**3. SSR with hydration:**
Modern approach — SSR + client JS takes over.

**4. Prerendering:**
Prerender.io, react-snap — crawlers get pre-rendered.

**5. Meta tag updates in React:**
react-helmet-async:
import { Helmet } from 'react-helmet-async';

<Helmet>
  <title>Dynamic Title</title>
  <meta name="description" content="Dynamic description" />
</Helmet>

Updates document head.

**Complete SEO head example:**

<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">

  <!-- Basic SEO -->
  <title>React Interview Questions - Beginner to Advanced</title>
  <meta name="description" content="Comprehensive React interview questions with beginner-friendly answers and code examples.">
  <link rel="canonical" href="https://example.com/react-interview">

  <!-- Open Graph -->
  <meta property="og:title" content="React Interview Questions">
  <meta property="og:description" content="Prepare for React interviews...">
  <meta property="og:image" content="https://example.com/og.jpg">
  <meta property="og:url" content="https://example.com/react-interview">
  <meta property="og:type" content="website">

  <!-- Twitter Card -->
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="React Interview Questions">
  <meta name="twitter:description" content="Prepare for React interviews...">
  <meta name="twitter:image" content="https://example.com/twitter.jpg">

  <!-- Favicons -->
  <link rel="icon" href="/favicon.ico">
  <link rel="apple-touch-icon" href="/apple-touch-icon.png">

  <!-- Theme color -->
  <meta name="theme-color" content="#3b82f6">

  <!-- Structured data -->
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "Interview QnA",
    "url": "https://example.com"
  }
  </script>
</head>

**SEO testing tools:**

**1. Google Search Console:**
- Index status.
- Search queries bringing users.
- Mobile usability.
- Core Web Vitals report.
- Structured data validation.

**2. Lighthouse:**
- SEO audit.
- Performance.
- Accessibility.

**3. Rich Results Test:**
Google tool — validate structured data.

**4. PageSpeed Insights:**
- Core Web Vitals.
- Performance score.

**5. Screaming Frog:**
- Full site crawl.
- Technical SEO audit.

**6. Ahrefs, SEMrush:**
- Backlink analysis.
- Keyword research.
- Competitor analysis.

**Common SEO mistakes:**

**1. Missing/generic title:**
<title>Home</title>  <!-- useless -->

**2. Duplicate titles:**
Multiple pages same title — Google confused.

**3. Blocked by robots:**
Accidentally noindex on production.

**4. No sitemap:**
Google misses pages.

**5. Slow site:**
Core Web Vitals failing.

**6. Non-mobile friendly:**
Mobile-first indexing penalizes.

**7. Keyword stuffing:**
Spammy, penalized.

**8. Thin content:**
Low value, low ranking.

**9. Broken links:**
404s hurt UX + SEO.

**10. Missing alt text:**
Images unreadable by crawlers.

**Interview answer:**
"HTML me 3 core SEO cheezein 80% impact deti hain: (1) <title> tag — biggest signal, under 60 chars, primary keyword near front, unique per page, shows in browser tab aur search results. (2) <meta name='description'> — ~155 chars, click-through rate drive karti hai (indirect ranking signal). (3) Heading hierarchy — one <h1> per page, nested <h2>, <h3>, keywords in headings, don't skip levels. Technical extras: <link rel='canonical'> duplicate content avoid karne ke liye, Open Graph meta (og:title, og:description, og:image 1200x630px) aur Twitter Cards social previews ke liye, JSON-LD structured data (Schema.org vocabulary) rich search results ke liye (FAQ, Article, Product, BreadcrumbList, Recipe), sitemap.xml + robots.txt crawler guidance, hreflang multilingual sites. Performance bhi SEO hai — Core Web Vitals ranking signal: LCP (under 2.5s), INP (under 200ms, FID replaced), CLS (under 0.1); optimize karo: hero image preload, image dimensions set (CLS avoid), code splitting (INP), modern formats WebP/AVIF. React/SPA SEO challenges — client-side rendering me empty HTML crawlers ke liye problem, solutions: SSR (Next.js), SSG, react-helmet-async se dynamic meta tags. Mobile-first indexing mandatory — Google mobile version indexes."`,
    example: `<head>
  <title>Interview QnA – Frontend Prep</title>
  <meta name="description" content="Frontend interview prep with React, JS, TS and HR questions." />
  <link rel="canonical" href="https://example.com/" />
  <meta property="og:title" content="Interview QnA" />
  <meta property="og:image" content="/og.jpg" />
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "Interview QnA"
  }
  </script>
</head>`,
  },
];
