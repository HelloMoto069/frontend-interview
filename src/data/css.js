export const css = [
  {
    question: "Box model",
    difficulty: 'Easy',
    answer: `Every element on a page is a rectangular box with four layers, from inside out: content, padding, border and margin.

- Content is where text or child elements sit, controlled by width and height.
- Padding is the space between the content and the border.
- Border is the actual border around padding.
- Margin is the space outside the border, separating this element from its neighbours.

The default box-sizing is "content-box", where width/height apply only to content, and padding and border add to the total size. This causes unexpected overflow when you say width:300px and then add padding.

Setting box-sizing: border-box makes width and height include padding and border, so a 300px wide box stays 300px even with padding and border. This is such a common fix that most codebases set box-sizing: border-box globally via *.`,
    hinglish: `CSS Box Model fundamental concept hai — har element ek rectangular box hai. Interview me CSS ka pehla question yahi hota hai.

**4 layers (andar se bahar):**

**1. Content area:**
- Where text and child elements sit.
- width aur height se control.

**2. Padding:**
- Content aur border ke beech ki space.
- Transparent (background color yahan dikhe).

**3. Border:**
- Actual border — line around padding.
- Solid, dashed, dotted styles.

**4. Margin:**
- Border ke bahar space.
- Element ko neighbors se separate karta hai.

**Visual:**
┌─────────── margin ───────────┐
│  ┌──────── border ────────┐  │
│  │ ┌────── padding ─────┐ │  │
│  │ │     content        │ │  │
│  │ └────────────────────┘ │  │
│  └────────────────────────┘  │
└──────────────────────────────┘

**Default box-sizing: content-box — the problem:**

.box {
  width: 300px;
  padding: 20px;
  border: 2px solid;
}

Actual total width = width + padding (L+R) + border (L+R)
                   = 300 + 40 + 4
                   = 344px!

"300px wide" chahiye tha, but padding+border add hone pe 344px ho gaya. Yeh intuitive nahi hai.

**Example problem:**
Responsive grid me 3 columns of 33.33% width banaye, padding add kiya — overflow ho gaya. Debug karna painful.

**box-sizing: border-box — the fix:**

* { box-sizing: border-box; }

.box {
  width: 300px;
  padding: 20px;
  border: 2px solid;
}

Total width = 300px (padding aur border included).
Content area auto adjust = 300 - 40 - 4 = 256px.

Predictable sizing — "jo size likhi, woh total size".

**Universal border-box reset:**

*, *::before, *::after {
  box-sizing: border-box;
}

Modern CSS resets me yeh standard hai (Normalize, Tailwind reset, etc.).

**Margin collapsing — ek tricky behavior:**

Vertical margins adjacent elements ke beech "collapse" hoti hain:

.top { margin-bottom: 20px; }
.bottom { margin-top: 30px; }

Expected gap: 50px.
Actual gap: 30px (larger of two wins).

Horizontal margins me collapse NAHI hota.

**Margin collapsing cases:**
1. Adjacent siblings — top ki bottom margin + next ki top margin collapse.
2. Parent-child — agar parent me border/padding/content nahi, child ki margin parent se bahar aa jati hai.
3. Empty blocks — top aur bottom margins collapse ho jati hain.

**Prevention:**
- Padding add karo parent me.
- Overflow: hidden ya auto.
- Display: flex or grid (flex/grid items me margin collapse nahi hoti).

**Negative margins:**
.box { margin-top: -10px; }

Element upar move hoga, overlap possible. Overlapping layouts me use hota hai.

**auto margin — centering:**
.center {
  width: 300px;
  margin: 0 auto; /* horizontal center */
}

Block element ko horizontally center karne ka classic way.

Flex / grid me:
.flex { display: flex; justify-content: center; }

**Margin shorthand:**
margin: 10px;                /* all sides */
margin: 10px 20px;          /* top-bottom, left-right */
margin: 10px 20px 30px;     /* top, left-right, bottom */
margin: 10px 20px 30px 40px; /* top, right, bottom, left (clockwise) */

**Box-sizing options:**

1. **content-box (default):** width = content only.
2. **border-box:** width = content + padding + border.
3. **padding-box (deprecated):** width = content + padding.

border-box modern standard hai.

**display property impact:**

Different display values box model ko alag affect karte hain:

- **block:** Width/height respected. Takes full line.
- **inline:** Width/height ignored. Only horizontal padding/margin. Can't set height.
- **inline-block:** Width/height respected, stays inline.
- **flex/grid:** Container with own behavior.
- **none:** Not rendered, no box.

**Interview answer:**
"Box model ke 4 layers hain andar se bahar: content, padding, border, margin. Content area width aur height se control hoti hai. Padding content aur border ke beech ki transparent space hai (background color yahan dikhta hai). Border actual visible line hai. Margin element ko neighbors se separate karti hai. Default box-sizing content-box hai — width/height sirf content pe apply hoti hai, padding aur border alag add hoti hai total size me. Isliye width: 300px + padding: 20px + border: 2px = actual 344px wide — unpredictable. box-sizing: border-box fix karta hai — width me padding aur border included, content auto-adjust. Universal reset common hai: *, *::before, *::after { box-sizing: border-box; }. Important gotchas: vertical margins adjacent elements ke beech collapse ho jati hain (larger wins), flex/grid containers me yeh collapse nahi hoti. margin: 0 auto classic horizontal centering ka trick hai block elements ke liye."`,
    example: `* { box-sizing: border-box; }

.box {
  width: 300px;
  padding: 20px;
  border: 2px solid;
  margin: 10px;
}
/* With border-box: total width = 300px */
/* With content-box: total width = 300 + 40 + 4 = 344px */`,
  },

  {
    question: "Specificity and the cascade",
    difficulty: 'Medium',
    answer: `When multiple CSS rules match the same element, the one that wins is decided by specificity, source order and importance.

Specificity is calculated as (inline styles, IDs, classes/attributes/pseudo-classes, elements/pseudo-elements). A higher count beats a lower one. Inline style attribute beats most selectors (except !important). !important beats everything of the same source level but should be a last resort.

If two rules have the same specificity, the one defined later in the source order wins.

Universal selector (*), inherit and the :where() pseudo-class have zero specificity — :where is a modern tool to apply styles without inflating specificity.

Clean CSS avoids ID selectors and !important for styling, keeps specificity low and predictable, and uses utility classes or BEM for scoping.`,
    hinglish: `CSS specificity ek crucial concept hai — multiple rules same element ko target karti hain, kaun jeetega yeh specificity decide karti hai. Interview me scenarios ke saath puchte hain.

**Problem — competing rules:**

.btn { color: blue; }
button.btn { color: red; }
#submit { color: green; }

<button id="submit" class="btn">Save</button>

Kaun si color apply hogi? Specificity decide karegi.

**Specificity calculation:**

4 categories (left to right me priority):
1. **Inline styles** (style="...")
2. **IDs** (#header, #submit)
3. **Classes, attributes, pseudo-classes** (.btn, [type="text"], :hover, :first-child)
4. **Elements, pseudo-elements** (div, button, ::before, ::after)

Each selector ko count karo, compare karo digits left-to-right.

**Representation — (a, b, c, d):**
- a = inline count (0 or 1).
- b = ID count.
- c = class/attribute/pseudo-class count.
- d = element/pseudo-element count.

**Examples:**

Selector                       | a | b | c | d
-------------------------------|---|---|---|---
body                           | 0 | 0 | 0 | 1
.btn                           | 0 | 0 | 1 | 0
#submit                        | 0 | 1 | 0 | 0
button.btn                     | 0 | 0 | 1 | 1
button.btn.primary             | 0 | 0 | 2 | 1
#header .btn                   | 0 | 1 | 1 | 0
input[type="text"]             | 0 | 0 | 2 | 1
.btn:hover                     | 0 | 0 | 2 | 0
style="..."                    | 1 | 0 | 0 | 0

**Comparison — left to right:**

Compare (0,1,1,0) vs (0,0,3,0):
- a: 0 = 0.
- b: 1 > 0 → first wins.

Even 100 classes < 1 ID in specificity.

**Universal selector (*) — zero specificity:**
* { color: red; } /* (0,0,0,0) */

Specificity nahi hoti — anything beats it.

**Combinators (>, +, ~, space) — no contribution:**
.list > .item { ... } /* (0,0,2,0) */

Combinators specificity count nahi karte, sirf selectors.

**Universal (*), :not(), :where(), :is():**

- \`*\` → 0.
- \`:not(X)\` → X ki specificity use karta hai.
- \`:where(X)\` → always 0 specificity (even if X is #id).
- \`:is(X)\` → highest specificity from X.

Example:
:where(#header) .btn { ... } /* (0,0,1,0) — #header counts as 0 */
:is(#header) .btn { ... }    /* (0,1,1,0) — #header counts */
.card:not(.disabled) { ... } /* (0,0,2,0) */

**:where() ka use case:**
Modern CSS me specificity kam rakhne ke liye. Styles override karna easy.

**Source order tie-breaker:**

Same specificity hai to source me baad wala wins:

.btn { color: red; }
.btn { color: blue; } /* this wins */

<div class="btn">Hi</div> → blue

**Stylesheet order bhi matter karti hai:**
Multiple stylesheets me baad wala stylesheet (link order me) wins at same specificity.

**!important — the nuclear option:**

.btn { color: red !important; }
.btn.primary { color: blue; } /* loses */

!important specificity ignore karke win karta hai.

**!important ka hierarchy:**
1. User agent styles.
2. User styles.
3. Author (your CSS) normal.
4. Author !important.
5. User !important.
6. User agent !important.

Rarely use karo — "specificity war" start kar deta hai, maintenance nightmare.

**Inline style precedence:**

Inline styles (style="color: red") low ID specificity ke equivalent — exact (1,0,0,0).

But !important inline me use kiya to:
<div style="color: red !important;">

Isse override karne ke liye !important aur higher specificity dono chahiye.

**The cascade — complete order:**

1. **Origin and importance:**
   - User agent → User → Author normal.
   - Author !important → User !important → User agent !important.

2. **Specificity** — higher wins within same origin.

3. **Source order** — later wins at same specificity.

4. **Inheritance** — specific declaration beats inherited.

**Common pitfalls:**

**1. Nesting creates high specificity:**
.header .nav .item a:hover { ... } /* (0,0,4,1) */

Override karna tough.

Fix — flatter selectors:
.nav-link:hover { ... } /* (0,0,2,0) */

**2. IDs for styling — avoid:**
#submit { color: red; } /* (0,1,0,0) */

Specificity high, override awkward. Use classes.

**3. !important spiral:**
.btn { color: red !important; }
.btn.urgent { color: orange !important; }
button.btn.urgent { color: yellow !important; }

Kabhi end nahi — redesign CSS.

**4. Global * reset specificity:**
* { padding: 0; } /* 0 specificity */

Any class easily overrides.

**5. inline style conflict:**
<div class="card" style="color: red">...</div>

Inline wins over classes. Dev tool me dekho source.

**BEM and specificity:**

BEM naming (Block Element Modifier):
.card { ... }
.card__title { ... }
.card--featured { ... }

Flat classes, all specificity (0,0,1,0). No nesting conflicts.

**Utility-first (Tailwind) approach:**
<button class="bg-blue-500 text-white px-4 py-2">

Har class alag property set karti hai. Specificity (0,0,1,0). Last class wins in CSS source, so order matters.

**Modern :where() strategy:**

Component library me :where() use karte hain user override easy ke liye:

/* Library */
:where(.btn) { padding: 8px; }

/* User override — no !important needed */
.btn { padding: 12px; }

User ki simple class library ke :where() ko hara deti hai.

**Dev tools debugging:**

Browser DevTools me Styles panel:
- Overridden properties strikethrough me dikhti hain.
- Specificity visible (hover on selector).
- Computed styles tab me final values.

Specificity conflict debug karne ka best way.

**Specificity in Shadow DOM:**

Web Components me shadow DOM isolation deta hai — host page ki styles shadow me nahi aatin. Alag specificity scope.

**Interview answer:**
"CSS me multiple rules same element ko target karti hain to specificity decide karti hai kaun jeetega. Specificity 4 categories ki tuple (a, b, c, d) hai: inline styles (a), IDs (b), classes/attributes/pseudo-classes (c), elements/pseudo-elements (d). Left to right compare karte hain — pehle a dekha, phir b, etc. Important gotcha: koi number of classes IDs se chhoti hai (0,0,100,0 < 0,1,0,0). Universal selector (*) aur :where() ki specificity zero hoti hai — modern tools jahan bina specificity inflate kiye styles deni ho. !important specificity ignore karke win karta hai — avoid karo, maintenance nightmare. Same specificity hai to source order me baad wala wins. Clean CSS: ID selectors avoid for styling (use classes), low specificity rakho, BEM naming ya utility classes convention follow karo, !important nuclear option last resort. :where() modern libraries me user overrides easy karne ke liye use hota hai."`,
    example: `/* specificity numbers in comments */
#header .btn { color: red; }    /* 1,1,0 */
.btn.primary  { color: blue; }  /* 0,2,0 */
button        { color: green; } /* 0,0,1 */

/* red wins everywhere #header is ancestor */
/* :where() keeps specificity flat */
:where(#header) .btn { color: purple; }  /* still 0,1,0 */`,
  },

  {
    question: "Flexbox",
    difficulty: 'Medium',
    answer: `Flexbox is a one-dimensional layout system — items flow in either a row or a column. It solves alignment, spacing and ordering problems that were painful with floats.

Container properties control the layout: display: flex, flex-direction (row/column), justify-content (main axis alignment), align-items (cross axis alignment), flex-wrap (wrap vs single line) and gap (spacing between items).

Item properties control individual behaviour: flex (shorthand for flex-grow, flex-shrink, flex-basis), align-self, order.

Mental model: pick the direction, then align along the main axis and the cross axis. Use gap for spacing — it's cleaner than margins.

Flexbox is my go-to for navbars, button rows, card alignment, forms, and most 1-D layouts.`,
    hinglish: `Flexbox modern CSS ka essential layout tool hai. Ek dimension (row ya column) me items arrange karne ke liye perfect hai. Interview me CSS sections me flexbox properties ke scenarios puche jaate hain.

**Flexbox kya hai:**

1-dimensional layout — items ko main axis (row ya column) me arrange karta hai. Spacing, alignment, ordering sab easy.

**Basic setup:**

.container {
  display: flex;
}

Bas itna karne pe:
- Container becomes "flex container".
- Children become "flex items".
- Default direction: row (left to right).
- Default alignment: start.

**Two axes concept — CRUCIAL:**

- **Main axis:** flex-direction ke along.
  - row → horizontal (left to right).
  - column → vertical (top to bottom).
- **Cross axis:** main axis ke perpendicular.

Flex-direction change karte hi axes flip ho jaati hain.

**Container properties:**

**1. flex-direction:**
flex-direction: row;         /* default, left → right */
flex-direction: row-reverse; /* right → left */
flex-direction: column;      /* top → bottom */
flex-direction: column-reverse; /* bottom → top */

**2. justify-content — MAIN axis alignment:**

flex-start — items start pe (default).
flex-end — items end pe.
center — items center me.
space-between — first/last ends me, equal gaps between.
space-around — equal space around each item.
space-evenly — equal space including before first and after last.

Visual (row direction):
| A  B  C          | flex-start
|          A  B  C | flex-end
|      A  B  C     | center
|A       B       C | space-between
|  A    B    C     | space-around
|   A   B   C      | space-evenly

**3. align-items — CROSS axis alignment:**

stretch — fill cross axis (default).
flex-start — start (top for row direction).
flex-end — end.
center — middle.
baseline — text baselines align.

**4. flex-wrap:**

nowrap (default) — all items in single line, shrink if needed.
wrap — items wrap to next line.
wrap-reverse — wrap in reverse order.

**5. align-content — CROSS alignment of multiple lines:**

Only applies when wrapping aur multiple lines:
align-content: flex-start / flex-end / center / space-between / space-around / stretch.

**6. gap — spacing between items:**

gap: 16px;              /* both row and column gap */
gap: 10px 20px;        /* row gap, column gap */
row-gap: 10px;
column-gap: 20px;

Modern replacement for margins between items. Cleaner.

**Item properties:**

**1. flex-grow:**

flex-grow: 0; /* default, don't grow */
flex-grow: 1; /* grow proportionally */

Multiple items with flex-grow — remaining space divided proportionally.

Example:
.a { flex-grow: 1; } /* 25% of remaining */
.b { flex-grow: 3; } /* 75% of remaining */

**2. flex-shrink:**

flex-shrink: 1; /* default, can shrink */
flex-shrink: 0; /* don't shrink */

Prevent shrinking:
.sidebar { flex-shrink: 0; }

**3. flex-basis:**

Initial size before grow/shrink:
flex-basis: 200px;
flex-basis: auto; /* use width */
flex-basis: 0;    /* grow from zero */

**4. flex — SHORTHAND:**

flex: 1; /* 1 1 0% — grow, shrink, flex-basis 0 */
flex: auto; /* 1 1 auto */
flex: none; /* 0 0 auto */
flex: 0 0 200px; /* explicit — fixed 200px, no grow/shrink */

Common patterns:
flex: 1; /* take available space */
flex: 0 0 auto; /* natural size, no grow/shrink */
flex: 0 0 240px; /* fixed 240px wide */

**5. align-self — override container's align-items:**

.special { align-self: flex-end; }

Individual item ka cross-axis alignment.

**6. order:**

order: 0; /* default */
order: -1; /* appear first */
order: 2;  /* appear later */

Flex items ka visual order change — DOM order unchanged.

**Common patterns — daily use:**

**1. Center element perfectly:**
.center {
  display: flex;
  justify-content: center;
  align-items: center;
}

**2. Navbar with logo left, menu center, CTA right:**
.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
}

**3. Equal columns:**
.columns {
  display: flex;
  gap: 16px;
}
.col { flex: 1; }

**4. Sidebar + main:**
.layout {
  display: flex;
  gap: 20px;
}
.sidebar {
  flex: 0 0 240px; /* fixed */
}
.main {
  flex: 1; /* fills rest */
}

**5. Button row (right-aligned):**
.actions {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
}

**6. Vertical centering in parent:**
.parent {
  display: flex;
  align-items: center;
  min-height: 100vh;
}

**7. Media object (icon + text):**
.media {
  display: flex;
  align-items: center;
  gap: 12px;
}
.media__icon { flex-shrink: 0; }
.media__content { flex: 1; }

**8. Responsive wrap:**
.cards {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
}
.card {
  flex: 1 1 240px; /* min 240px, grow to fill */
}

**9. Push to end with margin auto:**
.navbar {
  display: flex;
  gap: 16px;
}
.cta {
  margin-left: auto; /* push to right */
}

**10. Equal height columns:**
Flex default behavior — all items same height (stretch).

**Advanced tips:**

**1. min-width: 0 for text overflow:**

Flex items default min-width: auto, so long text overflows container:

.flex-child {
  min-width: 0; /* allow shrink below content size */
  overflow: hidden;
}

**2. Nested flexboxes:**
.outer {
  display: flex;
}
.inner {
  display: flex;
  flex: 1;
}

Common for complex layouts.

**3. flex: 1 vs flex-grow: 1:**

flex: 1 = flex-grow: 1 + flex-shrink: 1 + flex-basis: 0.
flex-grow: 1 alone = flex-basis auto (size depends on content).

Subtle difference — first distributes equally, second considers content width.

**4. Gap polyfill:**

gap in flex supported from Safari 14.1, Chrome 84. Old browsers me margin workaround:
.item + .item { margin-left: 16px; }

**5. Reverse order me tab order unchanged:**

order: -1 visual flip karta hai, keyboard tab order DOM se decided. Accessibility me gotcha.

**Mental model for interviews:**

1. **Container banao** (display: flex).
2. **Direction choose karo** (row default, column for vertical).
3. **Main axis alignment** (justify-content — content vitthe arrange).
4. **Cross axis alignment** (align-items — perpendicular).
5. **Wrap decide karo** (single line default, flex-wrap: wrap for multi-line).
6. **Items ki behavior** (flex: 1 fills space, flex: 0 0 Xpx fixed, flex-shrink: 0 prevents shrink).
7. **Spacing** (gap for cleaner code).

**Common gotchas:**

**1. justify-content on vertical (column):**
flex-direction: column me justify-content vertical ho jata hai. Confusing initially.

**2. align-items: baseline tricky:**
Different font sizes me text aligned by baseline — visual me alag kahin.

**3. flex: auto vs flex: 1:**
auto respects content width, 1 ignores aur equal distributes.

**4. Overflowing content:**
Default min-width: auto. Add min-width: 0 for ellipsis to work in child.

**5. Absolute positioned child:**
position: absolute child flex layout me skip ho jati hai — outside flow.

**Interview answer:**
"Flexbox 1-dimensional layout system hai — row ya column me items arrange karta hai. Container pe display: flex, phir flex-direction (row/column — main axis set karta hai), justify-content (main axis alignment — flex-start, center, space-between etc.), align-items (cross axis alignment), flex-wrap (nowrap default, wrap karna ho multi-line ke liye), aur gap (modern spacing, margins se cleaner). Items pe: flex shorthand (grow shrink basis), common patterns flex: 1 (fill available), flex: 0 0 240px (fixed 240px), align-self (override container alignment), order (visual order change). Mental model: pehle direction choose karo (row ya column), phir main axis aur cross axis pe align karo. Flexbox navbars, button rows, card alignment, forms, media objects — most 1D layouts ke liye default. Grid 2D layouts aur page-level structure ke liye. Important gotcha: flex children me min-width: 0 add karna hota hai agar long text ellipsis chahiye — default min-width: auto overflow karta hai."`,
    example: `.navbar {
  display: flex;
  justify-content: space-between;   /* main axis */
  align-items: center;              /* cross axis */
  gap: 16px;
  padding: 12px 20px;
}
.navbar .links { display: flex; gap: 12px; flex: 1; justify-content: center; }
.navbar .cta   { flex: 0 0 auto; }`,
  },

  {
    question: "CSS Grid",
    difficulty: 'Medium',
    answer: `CSS Grid is a two-dimensional layout system — rows and columns at the same time. It's ideal for page layouts, image galleries and dashboards.

Container: display: grid, grid-template-columns and grid-template-rows (sizes), gap for spacing, grid-template-areas for named regions.

Items: grid-column and grid-row to span, or grid-area to place in a named region.

Powerful building blocks:
- repeat(auto-fit, minmax(240px, 1fr)) — a responsive card grid in a single line.
- fr unit — share remaining space.
- subgrid — children inherit the parent track definition.

Flexbox vs Grid: Flexbox for 1-D, Grid for 2-D or structured regions. Both are powerful and often used together.`,
    hinglish: `CSS Grid 2-dimensional layout ka king hai. Rows aur columns ek saath control kar sakte ho — page layouts, dashboards, galleries ke liye perfect. Flexbox 1D hai, Grid 2D hai.

**Grid kya hai:**

2-dimensional layout system — rows aur columns dono define karte ho, items grid cells me arrange hote hain.

**Basic setup:**

.grid {
  display: grid;
  grid-template-columns: 200px 1fr 200px; /* 3 columns */
  grid-template-rows: 60px 1fr 40px;      /* 3 rows */
  gap: 16px;
}

Container 3x3 grid ban jaata hai (9 cells).

**Fundamental concepts:**

**1. Grid Container:**
Parent element with display: grid. Children ban jaate hain "grid items".

**2. Grid Lines:**
Column aur row ke boundaries. Numbered from 1.

3 columns me 4 lines hoti hain (1, 2, 3, 4).

**3. Grid Tracks:**
Row ya column itself (space between adjacent lines).

**4. Grid Cells:**
Smallest unit — intersection of row aur column tracks.

**5. Grid Areas:**
Rectangle covering multiple cells.

**Container properties:**

**1. grid-template-columns / rows:**

grid-template-columns: 100px 200px 100px;
/* 3 columns: 100, 200, 100 */

grid-template-columns: 1fr 2fr 1fr;
/* Fractional units - 1:2:1 ratio of available space */

grid-template-columns: 100px 1fr;
/* Fixed + flexible */

grid-template-columns: repeat(3, 1fr);
/* 3 equal columns */

grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
/* Responsive — fit as many 240px+ columns as possible */

**2. fr unit — fractional unit:**

Available space ka share.

grid-template-columns: 1fr 1fr; /* Equal halves */
grid-template-columns: 2fr 1fr; /* 2/3 : 1/3 */
grid-template-columns: 200px 1fr 200px; /* Fixed sides, flexible middle */

fr % se behtar hai — gap aur padding ko account karti hai.

**3. repeat() function:**

Repetitive tracks ke liye:
repeat(3, 1fr) → 1fr 1fr 1fr
repeat(2, 100px 200px) → 100px 200px 100px 200px
repeat(auto-fit, 200px) → as many 200px as fits

**4. minmax() function:**

Min aur max size:
grid-template-columns: minmax(200px, 1fr);
/* Column at least 200px wide, can grow to fill */

Super common pattern:
repeat(auto-fit, minmax(240px, 1fr))
→ Responsive cards, minimum 240px, grow equally.

**5. auto-fit vs auto-fill:**

Both similar — but:
- auto-fill: creates empty tracks even if no items.
- auto-fit: collapses empty tracks.

For responsive card grid, auto-fit usually preferred.

**6. gap:**

gap: 16px;              /* row + column */
gap: 10px 20px;        /* row gap, column gap */
row-gap: 10px;
column-gap: 20px;

Flexbox ki tarah — margins ke bajaye cleaner.

**7. grid-template-areas:**

Named regions se layout:

.layout {
  display: grid;
  grid-template-columns: 240px 1fr;
  grid-template-rows: 60px 1fr 40px;
  grid-template-areas:
    "sidebar header"
    "sidebar main"
    "sidebar footer";
}

.sidebar { grid-area: sidebar; }
.header  { grid-area: header; }
.main    { grid-area: main; }
.footer  { grid-area: footer; }

Super readable — layout dikhti hai config me.

**Item properties:**

**1. grid-column / grid-row:**

Item kahan placed ho decide karo:

.item {
  grid-column: 1 / 3; /* from line 1 to 3, spans 2 columns */
  grid-row: 2 / 4;    /* from row line 2 to 4 */
}

Shorthand:
grid-column: 1 / span 2; /* start 1, span 2 columns */
grid-column: span 2;     /* auto-placed, span 2 */

**2. grid-area:**

grid-area: 1 / 1 / 3 / 3;
/* row-start / col-start / row-end / col-end */

Or named:
grid-area: header; /* from grid-template-areas */

**3. justify-self / align-self:**

Individual item alignment within its cell.

**Container alignment:**

**1. justify-items / align-items:**

Grid items ka cell ke andar alignment:
- justify-items — horizontal.
- align-items — vertical.

Values: start, end, center, stretch (default).

**2. justify-content / align-content:**

Entire grid ka container ke andar alignment:
- justify-content — horizontal.
- align-content — vertical.

Used when grid is smaller than container.

**3. place-items / place-content shorthand:**
place-items: center; /* align + justify items center */

**Common patterns:**

**1. Responsive card grid:**
.cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 16px;
}

One line me full responsive grid — no media queries needed.

**2. Holy grail layout:**
.layout {
  display: grid;
  min-height: 100vh;
  grid-template-columns: 200px 1fr 200px;
  grid-template-rows: 60px 1fr 40px;
  grid-template-areas:
    "header header header"
    "nav main aside"
    "footer footer footer";
}

**3. Magazine layout — mixed sizes:**
.magazine {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  grid-auto-rows: 200px;
  gap: 16px;
}
.feature {
  grid-column: span 2;
  grid-row: span 2;
}

**4. Overlap elements:**
.container { display: grid; }
.img, .text {
  grid-area: 1 / 1; /* same cell — overlap */
}

Hero sections me useful.

**5. Dashboard with regions:**
.dashboard {
  display: grid;
  grid-template:
    "nav nav nav" 60px
    "sidebar main widgets" 1fr
    / 240px 1fr 300px;
}

Shorthand — grid-template-areas + rows + columns.

**6. Center single item:**
.center {
  display: grid;
  place-items: center;
  min-height: 100vh;
}

**7. Form layout:**
.form {
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 10px;
  align-items: center;
}
label { justify-self: end; }
input { width: 100%; }

Labels right-aligned, inputs flexible.

**8. Image gallery with varying sizes:**
.gallery {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  grid-auto-rows: 150px;
  gap: 4px;
}
.photo.wide { grid-column: span 2; }
.photo.tall { grid-row: span 2; }

**Advanced features:**

**1. grid-auto-columns / grid-auto-rows:**

Implicit (auto-created) tracks ka size:
.grid {
  grid-template-rows: 100px; /* explicit */
  grid-auto-rows: 200px;     /* auto-rows beyond first */
}

**2. grid-auto-flow:**

Items ka placement direction:
grid-auto-flow: row;    /* default — fill rows */
grid-auto-flow: column; /* fill columns */
grid-auto-flow: dense;  /* fill holes */

**3. subgrid (CSS Grid Level 2):**

Child grid parent ka grid tracks inherit karti hai:
.parent {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
}
.child {
  display: grid;
  grid-template-columns: subgrid;
  /* uses parent's column tracks */
}

Nested layouts me alignment issues solve karta hai.

**4. Named lines:**
grid-template-columns: [full-start] 1fr [content-start] 600px [content-end] 1fr [full-end];

Semantic line names.

**Flexbox vs Grid — when to use:**

**Flexbox for:**
- 1-dimensional layouts.
- Navigation bars.
- Button rows.
- Alignment inside components.
- When total count of items unknown.

**Grid for:**
- 2-dimensional layouts.
- Page layouts.
- Image galleries.
- Dashboards.
- Form layouts.
- When you need precise placement.

**Both together — common:**
.page {
  display: grid;
  grid-template-columns: 240px 1fr;
}
.nav {
  display: flex;
  flex-direction: column;
}
.main {
  display: grid;
  gap: 16px;
}

**Common gotchas:**

**1. Line numbers 1-indexed:**
grid-column: 1 / 3; /* NOT 0-indexed */

**2. Negative line numbers from end:**
grid-column: 1 / -1; /* Full width */

**3. implicit rows/columns ki size:**
Items beyond defined grid me auto-created tracks ka size default auto (content). grid-auto-rows explicit karo.

**4. Item overflow:**
Items grid cell se bade ho sakte hain — overflow handle karo (overflow: hidden ya auto).

**5. grid-template-areas string count:**
Each string represents a row. Dots (.) empty cell ke liye:
grid-template-areas:
  "header header"
  "sidebar ."
  "sidebar main";

**6. max-width on items:**
Default stretch — item width fills column. max-width se cap kar sakte ho.

**Interview answer:**
"CSS Grid 2-dimensional layout system hai — rows aur columns ek saath. Container: display: grid, grid-template-columns aur grid-template-rows se tracks define, gap spacing ke liye, aur grid-template-areas se named regions se readable layouts. Items: grid-column aur grid-row se span, ya grid-area se named region me place. Killer features: repeat(auto-fit, minmax(240px, 1fr)) one-liner responsive card grid (no media queries), fr unit remaining space fractional share, aur subgrid (CSS Grid Level 2) jisse child grids parent ke tracks inherit kar sakte hain nested alignment issues solve karne ke liye. Common patterns: responsive card grid, holy grail layout (header/nav/main/aside/footer), dashboards, image galleries with varying sizes, forms. Flexbox 1D (navbars, button rows, alignment inside components), Grid 2D (page layouts, dashboards, galleries) — dono mix bhi karte hain often: grid outer, flex inner."`,
    example: `/* Responsive card grid */
.grid { display: grid; gap: 16px; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); }

/* Layout with named areas */
.layout {
  display: grid;
  grid-template-columns: 240px 1fr;
  grid-template-areas:
    "sidebar header"
    "sidebar main"
    "sidebar footer";
}
.layout .header  { grid-area: header; }
.layout .sidebar { grid-area: sidebar; }
.layout .main    { grid-area: main; }`,
  },

  {
    question: "Position: static, relative, absolute, fixed, sticky",
    difficulty: 'Medium',
    answer: `position controls how an element is placed in the flow.

static is the default — the element flows normally. top/right/bottom/left are ignored.

relative keeps the element in the normal flow but offsets it visually by top/left. It also becomes a "containing block" for absolutely positioned descendants.

absolute removes the element from the normal flow and positions it relative to the nearest positioned ancestor (not static). Ideal for tooltips, dropdowns, overlays inside a container.

fixed positions relative to the viewport; it stays put while the page scrolls. Good for sticky headers or back-to-top buttons.

sticky is a hybrid — it behaves like relative until its scroll threshold is reached, then it sticks like fixed within its container. Perfect for sticky section headers.`,
    hinglish: `position property element ko flow me kahan aur kaise place karna control karti hai. Overlays, modals, sticky headers, tooltips — sab me yeh use hota hai. Interview me scenarios ke saath puchte hain.

**5 position values:**

**1. static (default):**
position: static;

- Element normal document flow me.
- top/right/bottom/left ignored.
- z-index ignored.
- Browser default — har element yahi hai jab tak change nahi karte.

Jab normal flow chahiye, kuch mat likho.

**2. relative:**
position: relative;
top: 10px;
left: 20px;

- Element normal flow me RAHTA hai (space reserved).
- Visually offset hota hai top/left/bottom/right values se.
- Isse pehle wala space occupied hi rehta hai — gap NAHI aati.
- Becomes "positioned ancestor" for absolute children.

**Key use case — absolute children ka anchor:**

.parent { position: relative; }
.tooltip { position: absolute; top: 0; left: 0; } /* respects parent */

Without relative on parent, absolute child body/html pe fall back karti.

**3. absolute:**
position: absolute;
top: 10px;
right: 20px;

- Element flow se nikal jata hai (normal position empty nahi reserved).
- Position relative to nearest POSITIONED ancestor (not static).
- Agar koi positioned ancestor nahi mila → initial containing block (viewport basically).
- z-index applicable.

**Classic patterns:**
- Tooltips.
- Dropdowns.
- Modal close button (top-right corner).
- Overlay layers.
- Badges on items.

**Example — badge:**
.card { position: relative; }
.card .badge {
  position: absolute;
  top: 8px;
  right: 8px;
  background: red;
  color: white;
  border-radius: 50%;
}

**4. fixed:**
position: fixed;
top: 0;
right: 0;

- Flow se nikal jata hai.
- VIEWPORT relative — scroll pe fixed rehta hai.
- Nearest positioned ancestor nahi matter — viewport hi matters.
- Transform on ancestor break karta hai fixed behavior.

**Use cases:**
- Sticky navbar always visible.
- Floating action buttons (FAB).
- Back-to-top button.
- Chat bubble bottom-right.
- Full-screen modals.

**Example — FAB:**
.fab {
  position: fixed;
  right: 20px;
  bottom: 20px;
  width: 60px;
  height: 60px;
  border-radius: 50%;
}

**fixed gotcha — transform breaks:**
If any ancestor has transform, filter, or will-change on transform, fixed element behaves like absolute inside that ancestor.

body > div[transform]
  > .fixed-element { position: fixed; } /* becomes relative to transformed ancestor */

Debugging difficult. Keep fixed elements at root level.

**5. sticky:**
position: sticky;
top: 0;

- HYBRID of relative aur fixed.
- Normal flow me relative jaise behave karta hai.
- Scroll threshold (top: 0 means scroll offset 0) tak pahuchne pe fixed ho jata hai.
- Container se bahar nahi jaata — jab container scroll out, sticky bhi chalet hai.

**Use cases:**
- Section headers (scroll pe stick).
- Table of contents sidebar.
- Table column headers.
- Form section headers.

**Example — table header:**
thead th {
  position: sticky;
  top: 0;
  background: white;
  z-index: 1;
}

**sticky requirements:**
1. **Parent overflow not hidden.** Container me overflow: hidden/scroll/auto ho to sticky toot jaati hai (unexpected).
2. **Threshold value set** (top, bottom, left, right me se at least ek).
3. **Parent must have height** scrollable ho.

**Common bug — sticky not working:**
.container { overflow: hidden; } /* Breaks sticky inside */
.sticky-item { position: sticky; top: 0; }

Fix: remove overflow, or set on direct parent only.

**z-index with positioning:**

z-index sirf positioned elements pe kaam karta hai (not static).

.a { position: relative; z-index: 2; }
.b { position: relative; z-index: 1; }

A appears above B.

**top/right/bottom/left — offsets:**

Values can be:
- Length (px, rem, %).
- Negative (shift opposite direction).
- auto (default — no offset).

Shorthand:
inset: 10px;              /* all 4 */
inset: 10px 20px;        /* top-bottom, left-right */
inset: 10px 20px 30px 40px; /* individual */

Modern browsers support inset.

**Common real-world scenarios:**

**1. Modal overlay:**
.modal-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.5);
  z-index: 1000;
}
.modal {
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  z-index: 1001;
}

**2. Sticky section headers:**
.section-header {
  position: sticky;
  top: 0;
  background: white;
  padding: 16px;
  border-bottom: 1px solid;
}

**3. Tooltip positioning:**
.wrapper { position: relative; display: inline-block; }
.tooltip {
  position: absolute;
  bottom: calc(100% + 4px);
  left: 50%;
  transform: translateX(-50%);
  background: #000;
  color: white;
  padding: 4px 8px;
}

**4. Full-page overlay:**
.overlay {
  position: fixed;
  inset: 0;
  z-index: 9999;
}

**5. Image with caption overlay:**
.image-container { position: relative; }
.caption {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  background: rgba(0, 0, 0, 0.7);
  color: white;
  padding: 8px;
}

**6. Floating label input:**
.field { position: relative; }
.field label {
  position: absolute;
  top: 12px;
  left: 12px;
  transition: all 0.2s;
}
.field input:focus + label,
.field input:not(:placeholder-shown) + label {
  top: -8px;
  font-size: 12px;
}

**Common gotchas:**

**1. absolute vs fixed confusion:**
Always test on page scroll — fixed stays, absolute scrolls with page.

**2. transform containing block:**
transform creates new containing block for position: fixed children.

.card { transform: translate(0, 0); }
.card .fixed { /* behaves like absolute */ }

**3. sticky parent overflow:**
Sticky breaks if ancestor has overflow: hidden/auto/scroll.

**4. z-index stacking context:**
position + z-index creates new stacking context — covered in next question.

**5. Position with display: none:**
Element hide ho jata hai, position doesn't matter.

**6. Absolute positioned children of flex/grid parent:**
Flex/grid layout skip karte hain positioned absolute children.

**Performance:**

- position: fixed can trigger expensive repaints during scroll.
- Use will-change: transform on sticky/fixed elements for GPU acceleration.
- Avoid fixed elements inside long scrollable lists.

**Accessibility:**

- Modals: focus trap, aria-modal, close on Escape.
- Sticky headers: ensure content is still readable.
- Tooltips: aria-describedby, keyboard accessible.

**Interview answer:**
"Position property 5 values ki hai. static default hai — normal flow, top/left ignored. relative normal flow me rehte hue visually offset hota hai (space occupied rehti hai) aur absolute children ka positioned ancestor ban jata hai. absolute flow se nikal jata hai aur nearest positioned ancestor relative place hota hai — tooltips, dropdowns, overlays me ideal. fixed viewport ke relative — scroll pe stay karta hai — sticky navbars, FABs, back-to-top buttons ke liye (gotcha: transform on ancestor fixed ko break kar deta hai). sticky hybrid hai — scroll threshold tak relative jaise, phir fixed-like container ke andar — section headers, table headers ke liye perfect. sticky requirements: parent overflow hidden nahi, threshold value (top: 0 etc.) set, parent scrollable hona chahiye. z-index sirf positioned elements pe kaam karta hai. Common patterns: modal fixed inset: 0, sticky section headers, tooltip absolute inside relative parent, badge top-right corner on card."`,
    example: `.wrapper { position: relative; }               /* becomes anchor */
.tooltip { position: absolute; top: 100%; left: 0; }
.header-bar { position: sticky; top: 0; background: #fff; z-index: 10; }
.back-to-top { position: fixed; right: 20px; bottom: 20px; }`,
  },

  {
    question: "Responsive design and media queries",
    difficulty: 'Medium',
    answer: `Responsive design means the UI adapts to different screen sizes, devices and input methods. Three tools do most of the work.

First, flexible units — rem for typography, % and fr for widths, and min(), max(), clamp() for bounded fluid sizing.

Second, Flexbox and Grid, which are responsive by default thanks to wrap and auto-fit/auto-fill.

Third, media queries — @media (min-width: 768px) {...} lets you ship different styles for different breakpoints. Mobile-first is the modern approach: write base styles for mobile, then layer on min-width media queries for larger screens.

Modern CSS adds container queries — styles based on the size of the parent container, not the viewport — which is huge for component-driven design.

Beyond CSS, use the viewport meta tag, provide responsive images with srcset/sizes, and test on real devices or the browser's device toolbar.`,
    hinglish: `Responsive design modern web development me mandatory hai — mobile, tablet, desktop, large screens — har jagah UI usable hona chahiye. Interview me "kaise approach karte ho" puchte hain.

**Responsive design kya hai:**

UI design jo different screen sizes, devices, aur orientations ke saath adapt kare — content aur layout dono user ki device ke hisaab se adjust ho.

**Pehle — history:**

Pre-2010: Fixed-width desktop sites (960px). Mobile browse karna painful.

iPhone (2007), tablets (2010+) ke baad responsive design mandatory ban gaya. Ethan Marcotte ne "Responsive Web Design" term coin kiya 2010 me.

**3 foundations of responsive design:**

**1. Flexible Grid Layouts:**
Pixel-based nahi, percentages aur fr units use karo.

Before:
.content { width: 960px; }

After:
.content { width: 100%; max-width: 1200px; margin: 0 auto; }

Flexbox and Grid are responsive by default.

**2. Flexible Media:**
Images aur videos jo container ke saath scale hon:

img { max-width: 100%; height: auto; }

**3. Media Queries:**
Specific screen sizes pe styles customize karo.

**Mobile-First approach — modern standard:**

Pehle mobile ke liye styles likhte hain, phir larger screens ke liye layer karte hain:

/* Mobile styles (default) */
.card {
  padding: 12px;
  font-size: 14px;
}

/* Tablet and up */
@media (min-width: 768px) {
  .card {
    padding: 20px;
    font-size: 16px;
  }
}

/* Desktop and up */
@media (min-width: 1200px) {
  .card {
    padding: 24px;
    font-size: 18px;
  }
}

**Why mobile-first:**
- Mobile users 50%+ worldwide.
- Smaller devices = less feature set — simplicity pehle.
- Progressive enhancement — add complexity for larger screens.
- Better performance on mobile (base styles small).

**Media queries deep dive:**

**Basic syntax:**
@media (feature: value) {
  /* styles */
}

@media (min-width: 768px) {
  /* applied when viewport is 768px or wider */
}

**Common features:**

**1. min-width / max-width:**
@media (min-width: 768px) { ... } /* ≥ 768px */
@media (max-width: 767px) { ... } /* ≤ 767px */
@media (min-width: 768px) and (max-width: 1199px) { ... } /* between */

**2. orientation:**
@media (orientation: portrait) { ... }
@media (orientation: landscape) { ... }

**3. aspect-ratio:**
@media (aspect-ratio: 16/9) { ... }

**4. prefers-color-scheme (dark mode):**
@media (prefers-color-scheme: dark) { ... }

**5. prefers-reduced-motion (accessibility):**
@media (prefers-reduced-motion: reduce) {
  * { animation-duration: 0.01ms !important; }
}

**6. hover capability:**
@media (hover: hover) {
  .btn:hover { ... }
}
@media (hover: none) { /* touch device */ }

**7. resolution:**
@media (min-resolution: 2dppx) { /* retina */ }

**Common breakpoints:**

Ya to industry standards:
- Mobile: 320px, 375px, 414px.
- Tablet: 768px, 1024px.
- Desktop: 1200px, 1440px, 1920px.

Bootstrap breakpoints:
- xs: < 576px
- sm: ≥ 576px
- md: ≥ 768px
- lg: ≥ 992px
- xl: ≥ 1200px
- xxl: ≥ 1400px

Tailwind breakpoints:
- sm: 640px
- md: 768px
- lg: 1024px
- xl: 1280px
- 2xl: 1536px

**Pick based on content, not device:**

Best practice — content ke hisaab se breakpoints decide karo. Jab tak layout break na ho, breakpoint nahi.

Generic breakpoints:
- 480px — phone landscape / small tablet.
- 768px — tablet.
- 1024px — tablet landscape / small desktop.
- 1200px — desktop.
- 1440px — large desktop.

**Flexible units:**

**1. rem — root font-size relative:**
html { font-size: 16px; }
h1 { font-size: 2rem; } /* 32px */

User ki root font-size (accessibility) respect karti hai.

**2. em — parent font-size relative:**
.btn { font-size: 1em; padding: 0.5em 1em; }

Button text scale ke saath padding scale.

**3. % — parent relative:**
.sidebar { width: 30%; }

**4. vw, vh — viewport %:**
.hero { height: 50vh; }
.title { font-size: 5vw; }

Caveats:
- vw too aggressive — clamp use karo.
- vh mobile browsers me address bar hide/show pe jump karta hai.
- svh/lvh/dvh (new units) — small/large/dynamic viewport height.

**5. fr — grid fractional:**
grid-template-columns: 1fr 2fr 1fr;

**6. clamp() — fluid sizing:**
.title {
  font-size: clamp(1rem, 2.5vw, 2rem);
}

Minimum 1rem, ideal 2.5vw, max 2rem. Smooth scaling between breakpoints.

Powerful — media queries ki jagah fluid sizes.

**7. min() and max():**
width: min(90%, 600px); /* smaller of two */
width: max(300px, 50%); /* larger of two */

**Modern responsive patterns:**

**1. Container queries (CSS Container Query L1 2023):**

Styles based on parent container's width, not viewport:

.card-wrapper {
  container-type: inline-size;
}

@container (min-width: 500px) {
  .card {
    display: flex;
    flex-direction: row;
  }
}

Component-level responsive design. Game-changing for component libraries.

**2. CSS Grid auto-fit:**
grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));

Responsive without media queries.

**3. Flexbox wrap:**
.cards {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
}
.card {
  flex: 1 1 240px;
}

Auto-wrapping cards.

**Images — responsive:**

**1. Fluid images:**
img { max-width: 100%; height: auto; }

**2. srcset for different resolutions:**
<img src="small.jpg"
     srcset="medium.jpg 2x, large.jpg 3x"
     alt="Photo">

Browser picks based on device pixel ratio.

**3. sizes attribute:**
<img src="small.jpg"
     srcset="small.jpg 500w, medium.jpg 1000w, large.jpg 2000w"
     sizes="(max-width: 600px) 500px, (max-width: 1200px) 1000px, 2000px"
     alt="Photo">

Browser picks based on image size at current breakpoint.

**4. picture element — art direction:**
<picture>
  <source media="(max-width: 500px)" srcset="mobile.jpg">
  <source media="(max-width: 1000px)" srcset="tablet.jpg">
  <img src="desktop.jpg" alt="Photo">
</picture>

Different images per breakpoint.

**5. Modern formats:**
<picture>
  <source type="image/avif" srcset="photo.avif">
  <source type="image/webp" srcset="photo.webp">
  <img src="photo.jpg" alt="Photo">
</picture>

Browser picks supported format.

**Essential meta tag:**

<meta name="viewport" content="width=device-width, initial-scale=1.0">

Without this, mobile browsers ko lagta hai page 980px wide hai aur zoom karke dikhate hain — unreadable.

**Testing responsive design:**

**1. Browser DevTools:**
Chrome / Firefox Device Toolbar (Ctrl+Shift+M).
- Preset devices (iPhone, iPad, specific sizes).
- Custom dimensions.
- Device pixel ratio simulation.

**2. Real devices:**
Simulators perfect nahi — actual phone/tablet pe test karo for critical features.

**3. Browser tools:**
- Responsively.app — multiple devices simultaneously.
- BrowserStack — real device cloud testing.
- Figma — design side testing.

**Responsive typography — fluid scales:**

Static breakpoints boring. Use clamp for fluid:

body { font-size: clamp(1rem, 0.5rem + 1vw, 1.25rem); }
h1   { font-size: clamp(1.5rem, 1rem + 3vw, 3rem); }
h2   { font-size: clamp(1.25rem, 0.8rem + 2vw, 2rem); }

Utopia.fyi — fluid type scale generator.

**Common responsive patterns:**

**1. Mobile hamburger menu:**
.nav { display: none; }
.hamburger { display: block; }

@media (min-width: 768px) {
  .nav { display: flex; }
  .hamburger { display: none; }
}

**2. Stacked to side-by-side:**
.layout {
  display: grid;
  gap: 20px;
}

@media (min-width: 768px) {
  .layout {
    grid-template-columns: 1fr 2fr;
  }
}

**3. Hide on mobile:**
.sidebar { display: none; }

@media (min-width: 1024px) {
  .sidebar { display: block; }
}

**4. Change font-size for readability:**
body { font-size: 14px; }

@media (min-width: 768px) {
  body { font-size: 16px; }
}

**5. Different interactions:**
@media (hover: hover) {
  .card:hover { transform: translateY(-4px); }
}
@media (hover: none) {
  .card:active { transform: scale(0.98); }
}

**Common mistakes:**

**1. Fixed widths:**
.container { width: 1200px; } /* overflow on mobile */

Fix: max-width + responsive padding.

**2. Font-size too small on mobile:**
Minimum 14px readable, 16px preferred.

**3. Buttons too small:**
Touch targets minimum 44x44px (iOS guidelines).

**4. Horizontal scroll:**
Element overflow. Check with overflow-x: hidden on body (last resort) ya debug source.

**5. Not testing orientation:**
Landscape mode different needs.

**6. Over-using breakpoints:**
Pehle fluid banao, phir break points add.

**Interview answer:**
"Responsive design means UI different screen sizes, devices, aur orientations ke saath adapt kare. 3 foundations: flexible grids (percentages, fr, Flexbox/Grid default responsive), flexible media (img max-width: 100%, srcset for resolutions, picture for art direction), aur media queries. Mobile-first approach modern standard hai — base styles mobile ke liye, min-width media queries se larger screens ke liye layer karo. Flexible units: rem (root-relative, accessibility respect), em (parent-relative), %, vw/vh (viewport %), clamp(min, ideal, max) fluid sizing bina media queries ke. Modern game-changer container queries — parent width pe react karte hain, viewport pe nahi — component libraries ke liye revolutionary. CSS Grid repeat(auto-fit, minmax(240px, 1fr)) responsive without media queries. Essential: viewport meta tag (width=device-width, initial-scale=1.0), responsive images with srcset + sizes attributes, modern image formats (AVIF, WebP) with picture element fallback. Testing: browser DevTools device toolbar + real devices for critical features. Accessibility features bhi — prefers-reduced-motion, prefers-color-scheme (dark mode), hover: none (touch devices)."`,
    example: `/* Mobile-first */
.card { padding: 12px; font-size: 14px; }

@media (min-width: 768px) {
  .card { padding: 20px; font-size: 16px; }
}
@media (min-width: 1200px) {
  .card { padding: 24px; }
}

.title { font-size: clamp(18px, 2.5vw, 28px); }

/* Container query */
.card-wrapper { container-type: inline-size; }
@container (min-width: 500px) {
  .card { flex-direction: row; }
}`,
  },

  {
    question: "Pseudo-classes and pseudo-elements",
    difficulty: 'Medium',
    answer: `Pseudo-classes target an element in a particular state — :hover, :focus, :active, :checked, :disabled, :first-child, :nth-child(), :not(), :has().

Pseudo-elements target a specific part of an element — ::before and ::after insert generated content, ::first-letter, ::first-line, ::placeholder, ::selection.

Two important modern additions:
- :has() is a parent selector — select an element based on whether it contains a match. It unlocks patterns that previously needed JavaScript.
- :focus-visible applies the focus outline only when keyboard navigation triggers it, not on mouse clicks. Perfect for clean focus rings without hurting accessibility.`,
    hinglish: `Pseudo-classes aur pseudo-elements CSS ke powerful selectors hain — states aur parts ko target karne ke liye. Interview me modern additions (:has, :focus-visible) ke bare me specifically puchte hain.

**Pseudo-class vs Pseudo-element:**

**Pseudo-class (:single colon):**
Element ki specific STATE ya condition target.

:hover, :focus, :active, :disabled, :checked, :nth-child, :first-child.

**Pseudo-element (::double colon):**
Element ke specific PART ya virtual element.

::before, ::after, ::first-letter, ::first-line, ::placeholder.

Convention: pseudo-class me single colon, pseudo-element me double colon (older browsers single colon bhi accept karte hain).

**Common pseudo-classes:**

**1. State-based:**
:hover — mouse over.
:focus — keyboard/mouse focus.
:focus-within — contains focused element.
:focus-visible — focus via keyboard only.
:active — being clicked.
:disabled — disabled attribute.
:enabled — enabled.
:checked — checkbox/radio checked.
:indeterminate — checkbox indeterminate state.
:required — required attribute.
:optional — no required.
:valid — valid form input.
:invalid — invalid form input.
:placeholder-shown — input empty showing placeholder.

**Example:**
input:focus { border-color: blue; }
input:invalid { border-color: red; }
button:disabled { opacity: 0.5; cursor: not-allowed; }
.card:hover { transform: translateY(-2px); }

**2. Structural:**
:first-child — first child of parent.
:last-child — last child.
:only-child — only child.
:first-of-type — first of that element type.
:last-of-type — last of that type.
:nth-child(n) — nth child.
:nth-of-type(n) — nth of type.
:empty — no children/text.

**nth-child formulas:**
:nth-child(odd) — 1, 3, 5, 7...
:nth-child(even) — 2, 4, 6, 8...
:nth-child(3) — 3rd element.
:nth-child(3n) — every 3rd (3, 6, 9).
:nth-child(3n+1) — 1, 4, 7, 10.
:nth-child(-n+3) — first 3.
:nth-last-child(n) — counting from end.

**Example — zebra striping:**
tr:nth-child(even) { background: #f3f4f6; }

**Example — first 3 items:**
.item:nth-child(-n+3) { font-weight: bold; }

**3. Negation and matching:**

:not(selector) — exclude:
.item:not(.active) { opacity: 0.5; }

:is(a, b, c) — matches any of:
:is(h1, h2, h3) { color: blue; }

:where(a, b) — matches any, zero specificity:
:where(h1, h2, h3) { margin: 0; }

**4. :has() — THE PARENT SELECTOR (2023):**

Pehle JavaScript ke bina possible nahi tha. Ab CSS me:

/* Card that has an image */
.card:has(img) { padding: 0; }

/* Form with invalid input */
.form:has(input:invalid) { border-color: red; }

/* Parent that has a specific child */
article:has(h2) { padding-top: 20px; }

/* Combine with :not */
.list:not(:has(li)) { display: none; } /* hide empty lists */

Browser support: Chrome 105+, Safari 15.4+, Firefox 121+. Widely supported now.

**5. Link-related:**
:link — unvisited link.
:visited — visited link.
:any-link — both.

Note: :visited security-limited (can't check computed styles).

**Common pseudo-elements:**

**1. ::before and ::after:**

Content generate karte hain:

.quote::before {
  content: '"';
  font-size: 2em;
  color: gray;
}

.chip::after {
  content: '×';
  margin-left: 4px;
}

**Requirements:**
- content property mandatory (even empty: content: '').
- Default display inline.

**Common uses:**
- Decorative elements.
- Icons via content (or background-image).
- Clearfix hack.
- Tooltip arrows.

**Example — tooltip arrow:**
.tooltip::after {
  content: '';
  position: absolute;
  bottom: -5px;
  left: 50%;
  border: 5px solid transparent;
  border-top-color: black;
}

**2. ::first-letter:**

First letter styling:
p::first-letter {
  font-size: 2em;
  float: left;
  margin-right: 4px;
}

Drop cap style.

**3. ::first-line:**

First line of a paragraph:
p::first-line {
  font-weight: bold;
}

**4. ::placeholder:**

Input placeholder text:
input::placeholder {
  color: #9ca3af;
  font-style: italic;
}

**5. ::selection:**

Text selection style:
::selection {
  background: yellow;
  color: black;
}

**6. ::marker:**

List marker:
li::marker {
  color: red;
  font-size: 1.2em;
}

**7. ::backdrop:**

<dialog> ya fullscreen ke baad backdrop:
dialog::backdrop {
  background: rgba(0, 0, 0, 0.5);
}

**Modern patterns with pseudo-elements:**

**1. Clearfix:**
.clearfix::after {
  content: '';
  display: table;
  clear: both;
}

**2. Custom checkbox:**
input[type="checkbox"] { display: none; }

label::before {
  content: '';
  display: inline-block;
  width: 20px;
  height: 20px;
  border: 2px solid gray;
  border-radius: 4px;
}

input[type="checkbox"]:checked + label::before {
  background: blue;
  content: '✓';
  color: white;
  text-align: center;
}

**3. Required field indicator:**
label.required::after {
  content: ' *';
  color: red;
}

**4. External link indicator:**
a[href^="http"]:not([href*="mysite.com"])::after {
  content: ' ↗';
  font-size: 0.8em;
}

**5. Decorative lines:**
.title {
  display: flex;
  align-items: center;
  gap: 16px;
}
.title::before,
.title::after {
  content: '';
  flex: 1;
  height: 1px;
  background: #ccc;
}

**Modern killer features:**

**1. :focus-visible — accessibility gold:**

Problem: :focus pe outline hamesha dikhaye to mouse users ko distracting.
Solution: :focus-visible only shows for keyboard focus:

button:focus { outline: none; }
button:focus-visible { outline: 2px solid blue; }

Browser decides when visible focus "needed".

**2. :has() revolutionary:**

/* Container styling based on content */
.container:has(.ad) { padding-right: 100px; }

/* Tab system without JS */
.tab-input:checked ~ .tab-content { display: block; }

/* Form validation */
form:has(input:invalid) button[type=submit] { opacity: 0.5; pointer-events: none; }

Replaced many JavaScript solutions.

**3. @scope (new):**
CSS Nesting + scoping for component-like styles.

**Combining pseudo-classes and elements:**

/* Dark mode styling via pseudo-class */
:root { --bg: white; }
@media (prefers-color-scheme: dark) {
  :root { --bg: #1f2937; }
}

/* Link with external indicator */
a[href^="http"]::after { ... }
a[href^="http"]:hover::after { color: red; }

/* First child's first letter */
p:first-child::first-letter { font-size: 2em; }

**Pseudo-elements on form elements:**

Note: Some elements can't have pseudo-elements:
- input (no children).
- img.
- select (partial).

<br>, <hr> aur void elements bhi no pseudo-elements.

**Accessibility considerations:**

**1. Focus states mandatory:**
Never remove focus visible without replacement:
/* Bad */
:focus { outline: none; }

/* Good */
:focus-visible { outline: 2px solid; }

**2. content in ::before/::after not read by screen readers:**

Decorative content fine, but important content HTML me rakho.

<span aria-hidden="true">*</span> Required

**3. :hover only interactions:**
Touch devices pe hover nahi — provide click/tap alternatives.

**Browser support — modern selectors:**

- :has() — Chrome 105+, Safari 15.4+, Firefox 121+.
- :focus-visible — Modern browsers.
- :is() / :where() — Modern browsers.
- Container queries — Chrome 105+, Safari 16+, Firefox 110+.

Caniuse.com check karo production use ke liye.

**Common mistakes:**

**1. ::before/::after without content:**
.element::before { /* missing content */ }

Must have content property.

**2. Pseudo-elements not interactive:**
.element::after { cursor: pointer; } /* can't click ::after */

Use real element for interactions.

**3. :focus vs :focus-visible:**
Mouse clicks also trigger :focus. Use :focus-visible for keyboard-only.

**4. Single colon pseudo-elements:**
::before new, :before old syntax — new code me double colon prefer.

**Interview answer:**
"Pseudo-class element ki specific state ya condition target karti hai — :hover, :focus, :focus-visible (keyboard-only focus), :active, :checked, :disabled, :nth-child, :first-child, :not, :is, :where (zero specificity). Pseudo-element element ke specific part ko target karti hai — ::before aur ::after content generate karte hain (content property mandatory), ::first-letter, ::first-line, ::placeholder, ::selection, ::marker. Modern killer additions: :has() parent selector (2023) — pehle JS lagta tha, ab CSS me — 'aisa parent chuno jisme yeh child ho' (.card:has(img), form:has(input:invalid)); :focus-visible accessibility gold hai — outline keyboard focus pe, mouse clicks pe nahi; :is() aur :where() grouping with different specificity (where zero). Common patterns: zebra striping (tr:nth-child(even)), decorative content with ::before/::after, custom checkboxes/radio via input:checked + label::before, tooltip arrows via positioned ::after, required field indicators (label::after { content: '*' }). Important gotcha: pseudo-element content screen readers nahi padhte — decorative purpose only, important text HTML me."`,
    example: `/* Pseudo-class */
.btn:hover { background: var(--accent); }
.btn:focus-visible { outline: 2px solid; }
li:nth-child(odd) { background: #f3f4f6; }
.form:has(input:invalid) { border-color: red; }  /* parent based on child */

/* Pseudo-element */
.chip::before { content: '#'; margin-right: 4px; }
input::placeholder { color: var(--placeholder); }`,
  },

  {
    question: "CSS variables (custom properties)",
    difficulty: 'Medium',
    answer: `Custom properties, written as --name, are variables that live inside CSS. They are inherited down the DOM tree and can be overridden at any level, which makes them perfect for theming.

You define them on a scope (often :root for global defaults), and read them with var(--name, fallback).

Unlike SCSS variables, they are live — change the value at runtime via element.style.setProperty or a class toggle, and every usage updates. This makes them ideal for dark mode, user-preference themes, or runtime accents.

They also work great with the HSL/OKLCH color model to generate scales programmatically.`,
    hinglish: `CSS Custom Properties (CSS Variables) modern CSS ka game-changer feature hai. Theming, runtime customization, component systems — sab me use hote hain. Interview me specifically "SCSS variables se difference" puchte hain.

**Kya hain:**

CSS variables scoped values hain jo HTML me defined aur used hoti hain. Syntax:
- Define: --name: value.
- Use: var(--name, fallback).

**Example:**
:root {
  --primary-color: #3b82f6;
  --spacing-unit: 8px;
  --max-width: 1200px;
}

.btn {
  background: var(--primary-color);
  padding: var(--spacing-unit);
}

.container {
  max-width: var(--max-width);
}

**Why custom properties — not SCSS variables:**

SCSS/LESS variables compile-time hoti hain:
$primary: #3b82f6;
.btn { background: $primary; }
/* Compiled to: .btn { background: #3b82f6; } */

Once compiled, values fixed. Change karne ke liye recompile zaroori.

CSS custom properties RUNTIME hoti hain:
:root { --primary: #3b82f6; }
.btn { background: var(--primary); }

JavaScript se change kar sakte ho:
document.documentElement.style.setProperty('--primary', '#f59e0b');

Pure stylesheet reflection — all usages update live.

**Cascading and inheritance:**

Custom properties cascade follow karti hain — child element parent ki value inherit karta hai.

:root { --bg: white; }
body { background: var(--bg); } /* white */

.card { --bg: #f3f4f6; }
.card .inner { background: var(--bg); } /* #f3f4f6 — card ki */

Yeh scope-local overrides power deti hai.

**:root — global defaults:**

:root represents <html> element. Global scope ke liye best:

:root {
  --font-sans: system-ui, -apple-system, sans-serif;
  --color-primary: #3b82f6;
  --radius-sm: 4px;
  --spacing: 8px;
}

**var() with fallback:**

var(--name, fallback-value)

.text { color: var(--text-color, #000); }
/* Agar --text-color defined nahi, #000 use hogi */

Chained fallbacks:
color: var(--text, var(--default-text, #000));

**Theme switching — the killer use case:**

Light/Dark mode:

:root {
  --bg: #ffffff;
  --text: #0f172a;
  --accent: #3b82f6;
  --border: #e5e7eb;
}

[data-theme="dark"] {
  --bg: #0f172a;
  --text: #f8fafc;
  --accent: #60a5fa;
  --border: #334155;
}

body {
  background: var(--bg);
  color: var(--text);
}
.btn {
  background: var(--accent);
}
.card {
  border: 1px solid var(--border);
}

**Switch via JS:**
document.documentElement.setAttribute('data-theme', 'dark');
// Or
document.documentElement.setAttribute('data-theme', 'light');

Saari components turant update.

**Prefers-color-scheme integration:**

@media (prefers-color-scheme: dark) {
  :root {
    --bg: #0f172a;
    --text: #f8fafc;
  }
}

User ki OS preference auto detect.

**Combined approach:**

@media (prefers-color-scheme: dark) {
  :root:not([data-theme]) {
    /* Default to dark only if user hasn't explicitly chosen */
    --bg: #0f172a;
  }
}

Explicit user choice OS override karti hai.

**JavaScript interaction:**

**Read value:**
const style = getComputedStyle(document.documentElement);
const primary = style.getPropertyValue('--primary-color');

**Set value:**
document.documentElement.style.setProperty('--primary', '#f59e0b');

**Set on specific element:**
const card = document.querySelector('.card');
card.style.setProperty('--card-bg', '#f3f4f6');

**Remove override:**
card.style.removeProperty('--card-bg');

**Dynamic theming use cases:**

**1. Brand color picker:**
User apna brand color chuna sakta hai:
input.addEventListener('input', (e) => {
  document.documentElement.style.setProperty('--brand', e.target.value);
});

**2. Font size preferences:**
--font-base: 16px;

Buttons to increase/decrease:
root.style.setProperty('--font-base', '18px');

**3. Density settings:**
--spacing-unit: 8px; /* comfortable */
--spacing-unit: 4px; /* compact */

Entire UI reflows.

**4. Color accessibility:**
--contrast: 1;
High contrast mode: --contrast: 1.5;

**Component-scoped variables:**

Custom properties component boundaries follow karti hain:

.card {
  --card-padding: 16px;
  --card-bg: white;
  padding: var(--card-padding);
  background: var(--card-bg);
}

.card.compact {
  --card-padding: 8px; /* overrides only in compact variant */
}

Powerful for design systems.

**Design tokens pattern:**

Industry best practice — colors, spacing, typography sab tokens:

:root {
  /* Colors */
  --color-primary-50: #eff6ff;
  --color-primary-100: #dbeafe;
  --color-primary-500: #3b82f6;
  --color-primary-900: #1e3a8a;

  /* Spacing */
  --space-1: 4px;
  --space-2: 8px;
  --space-3: 12px;
  --space-4: 16px;
  --space-6: 24px;
  --space-8: 32px;

  /* Typography */
  --font-sans: system-ui, sans-serif;
  --font-mono: Menlo, monospace;
  --text-xs: 0.75rem;
  --text-sm: 0.875rem;
  --text-base: 1rem;
  --text-lg: 1.125rem;

  /* Radius */
  --radius-sm: 4px;
  --radius-md: 8px;
  --radius-lg: 12px;

  /* Shadows */
  --shadow-sm: 0 1px 2px rgba(0,0,0,0.05);
  --shadow-md: 0 4px 6px rgba(0,0,0,0.1);
}

Semantic tokens:
:root {
  --background: var(--color-primary-50);
  --text: var(--color-primary-900);
}

Bikul Tailwind jaisa consistency.

**Calc with variables:**

:root { --spacing: 8px; }

.card {
  padding: calc(var(--spacing) * 2); /* 16px */
  margin-bottom: calc(var(--spacing) * 3); /* 24px */
}

Powerful for consistent scales.

**Variables with CSS functions:**

:root {
  --hue: 220;
}

.primary { background: hsl(var(--hue), 80%, 50%); }
.primary-light { background: hsl(var(--hue), 80%, 70%); }
.primary-dark { background: hsl(var(--hue), 80%, 30%); }

Change --hue, saare colors harmoniously change.

**Modern OKLCH approach:**

:root {
  --primary: oklch(0.6 0.2 240);
}

Better perceptual color scaling.

**Advanced patterns:**

**1. Fluid typography:**
:root {
  --fluid-type-min: 1rem;
  --fluid-type-max: 1.25rem;
  --fluid-type-screen-min: 320;
  --fluid-type-screen-max: 1200;
}

body {
  font-size: clamp(
    var(--fluid-type-min),
    calc(var(--fluid-type-min) + (var(--fluid-type-max) - var(--fluid-type-min)) * ((100vw - var(--fluid-type-screen-min)*1px) / (var(--fluid-type-screen-max) - var(--fluid-type-screen-min)))),
    var(--fluid-type-max)
  );
}

**2. Pass values via custom properties:**

HTML:
<div class="progress" style="--value: 75%;"></div>

CSS:
.progress::before {
  width: var(--value);
  background: green;
}

React:
<div className="progress" style={{ '--value': \`\${percent}%\` }}>

**3. Component variants via properties:**

.btn {
  --btn-bg: #3b82f6;
  --btn-text: white;
  background: var(--btn-bg);
  color: var(--btn-text);
}

.btn.secondary {
  --btn-bg: transparent;
  --btn-text: #3b82f6;
}

**@property registration (modern):**

Define constraints aur animations for custom properties:

@property --angle {
  syntax: '<angle>';
  initial-value: 0deg;
  inherits: false;
}

.rotate {
  --angle: 0deg;
  transform: rotate(var(--angle));
  transition: --angle 0.3s;
}
.rotate:hover {
  --angle: 180deg;
}

Animation possible with registered properties.

**Browser support:**

- CSS variables — 94%+ global support (all modern browsers).
- @property — Chrome 85+, Safari 16.4+, Firefox 128+.

Legacy browsers (IE) ke liye fallback:
.btn {
  background: #3b82f6; /* fallback */
  background: var(--primary-color);
}

**Performance:**

Custom properties fast hai — DOM parse aur apply quick. However:
- Overuse se memory slight increase.
- Deep inheritance chains — recomputation.
- Animating custom properties via @property — overhead.

Generally production safe.

**SCSS + CSS variables hybrid:**

Both together use kar sakte ho:

SCSS mixins + CSS variables:
@mixin button($color) {
  background: $color;
  padding: var(--spacing-md);
}

.btn-primary { @include button(#3b82f6); }

SCSS: static logic (mixins, functions).
CSS variables: dynamic (theming, runtime).

**Common gotchas:**

**1. Invalid value — fallback to initial:**
:root { --color: notacolor; }
.el { color: var(--color, red); }
/* Not red! notacolor is invalid but defined, uses initial (black) */

**2. Default values not JS accessible:**
getComputedStyle me defined values hi dikhti hain, inline me kuch nahi set to empty return.

**3. Can't use in @media:**
@media (max-width: var(--mobile)) { } /* Doesn't work */

Media queries me CSS variables ka use not supported.

**4. Specificity rules apply:**
.card { --bg: white; }
.card.dark { --bg: black; }

Normal specificity battle.

**5. Scope boundaries:**
Variable sirf declaring element aur descendants me available.

.parent { --name: value; }
.sibling { color: var(--name); } /* undefined */

**Interview answer:**
"CSS Custom Properties (CSS Variables) scope-aware, inherited, runtime pe modifiable values hain. Syntax: --name: value declare karo, var(--name, fallback) use karo. SCSS variables se differ: SCSS compile-time pe resolve hoti hain, change ke liye recompile — CSS variables runtime pe live hain, JavaScript se document.documentElement.style.setProperty('--primary', '#f59e0b') karne pe saari usages instantly update. Theme switching (light/dark mode) ke liye best fit: :root me defaults, [data-theme='dark'] me override, body background: var(--bg) — switch karo attribute, sab update. Prefers-color-scheme media query ke saath OS preference auto respect. Design tokens pattern — colors, spacing, typography, radius, shadows sab tokens as variables, semantic layer upar. Advanced features: calc() ke saath scales (calc(var(--spacing) * 2)), HSL/OKLCH ke saath programmatic color scales, component-scoped overrides, HTML inline style se component variants (<div style='--value: 75%'>). @property registration animations ke liye enable karti hai. Supported 94%+ browsers me — production safe."`,
    example: `:root {
  --bg: #fff;
  --text: #0f172a;
  --accent: #2563eb;
}
[data-theme='dark'] {
  --bg: #0b1020;
  --text: #e6ebf5;
  --accent: #69a9ff;
}
body { background: var(--bg); color: var(--text); }
.btn { color: var(--accent); }`,
  },

  {
    question: "Transitions and animations",
    difficulty: 'Medium',
    answer: `A CSS transition animates a property from one value to another when the property changes — for example, a hover color shift or a size change. Four knobs: property, duration, timing function (ease, ease-in-out, cubic-bezier) and delay.

A CSS animation uses @keyframes and lets you define multi-step animations that can loop, pause and reverse without any trigger event. animation-name, duration, timing-function, delay, iteration-count, direction, fill-mode and play-state give you full control.

For performance, animate transform and opacity — they are GPU-accelerated and don't trigger layout. Animating width, height or top/left is expensive because it forces layout and paint. Add will-change sparingly to hint composition.

For complex JS-driven animation, Framer Motion or GSAP are great. I used Framer Motion in my current project for booking-flow transitions.`,
    hinglish: `CSS animations modern web ka essential part hain — subtle effects, loading indicators, UI feedback. Interview me "transitions vs animations" aur performance considerations puchte hain.

**Transitions kya hain:**

Property value change hone pe smoothly animate karta hai — trigger-based (hover, focus, class toggle).

**Simple example:**
.btn {
  background: blue;
  transition: background 0.3s;
}
.btn:hover {
  background: red;
}

Hover pe blue → red smooth transition 0.3s me.

**Transition ke 4 knobs:**

**1. transition-property:**
Konsi property animate kare.
transition-property: background;
transition-property: all; /* saari properties */
transition-property: background, transform;

**2. transition-duration:**
Kitna time lagega.
transition-duration: 0.3s;
transition-duration: 300ms;

**3. transition-timing-function:**
Speed curve — easing.

Common values:
- linear — constant speed.
- ease (default) — slow start, fast middle, slow end.
- ease-in — slow start.
- ease-out — slow end.
- ease-in-out — slow both ends.
- cubic-bezier(x1, y1, x2, y2) — custom curve.
- steps(n) — discrete steps.

**4. transition-delay:**
Kab start kare.
transition-delay: 0.2s;

**Shorthand:**
transition: property duration timing-function delay;

Example:
transition: background 0.3s ease 0.1s;

**Multiple transitions:**
transition:
  background 0.3s ease,
  transform 0.15s ease-out,
  box-shadow 0.2s;

**Transitions use cases:**

**1. Hover effects:**
.card {
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}
.card:hover {
  transform: translateY(-4px);
  box-shadow: 0 10px 20px rgba(0,0,0,0.1);
}

**2. Expanding details:**
.content {
  max-height: 0;
  overflow: hidden;
  transition: max-height 0.3s ease;
}
.expanded .content {
  max-height: 500px;
}

**3. Fade in/out:**
.modal {
  opacity: 0;
  visibility: hidden;
  transition: opacity 0.2s, visibility 0.2s;
}
.modal.open {
  opacity: 1;
  visibility: visible;
}

**4. Slide drawer:**
.drawer {
  transform: translateX(-100%);
  transition: transform 0.3s ease;
}
.drawer.open {
  transform: translateX(0);
}

**Animations — @keyframes:**

Multi-step, automatic animations. No trigger needed.

**Define keyframes:**
@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

Or percentages:
@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
}

**Apply:**
.element {
  animation: fadeIn 0.5s ease-in-out;
}

**Animation properties:**

**1. animation-name:**
animation-name: fadeIn;

**2. animation-duration:**
animation-duration: 1s;

**3. animation-timing-function:**
animation-timing-function: ease-in-out;

**4. animation-delay:**
animation-delay: 0.5s;

**5. animation-iteration-count:**
animation-iteration-count: 3;
animation-iteration-count: infinite;

**6. animation-direction:**
animation-direction: normal;     /* default */
animation-direction: reverse;
animation-direction: alternate;  /* ping-pong */
animation-direction: alternate-reverse;

**7. animation-fill-mode:**
animation-fill-mode: none;       /* default */
animation-fill-mode: forwards;   /* stay at end */
animation-fill-mode: backwards;  /* use start before animation */
animation-fill-mode: both;

**8. animation-play-state:**
animation-play-state: running;
animation-play-state: paused;

**Shorthand:**
animation: name duration timing delay iteration-count direction fill-mode;

Example:
animation: pulse 1.2s ease-in-out infinite;

**Common animation patterns:**

**1. Loading spinner:**
@keyframes spin {
  to { transform: rotate(360deg); }
}
.spinner {
  animation: spin 1s linear infinite;
}

**2. Pulse / breathing:**
@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.4; }
}
.badge-notification { animation: pulse 2s ease-in-out infinite; }

**3. Shake (error):**
@keyframes shake {
  0%, 100% { transform: translateX(0); }
  25% { transform: translateX(-8px); }
  75% { transform: translateX(8px); }
}
.input.error { animation: shake 0.4s ease-in-out; }

**4. Fade in up:**
@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
.card { animation: fadeInUp 0.5s ease-out; }

**5. Slide in from side:**
@keyframes slideInLeft {
  from { transform: translateX(-100%); }
  to { transform: translateX(0); }
}

**6. Bounce:**
@keyframes bounce {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-20px); }
}

**7. Skeleton loading:**
@keyframes shimmer {
  0% { background-position: -200px 0; }
  100% { background-position: calc(200px + 100%) 0; }
}
.skeleton {
  background: linear-gradient(90deg, #f0f0f0 0px, #e0e0e0 40px, #f0f0f0 80px);
  background-size: 200px 100%;
  animation: shimmer 1.5s linear infinite;
}

**8. Typewriter effect:**
@keyframes typing {
  from { width: 0; }
  to { width: 100%; }
}

**Transition vs Animation — key differences:**

| Feature | Transition | Animation |
|---------|-----------|-----------|
| Trigger | State change (hover, class) | Automatic |
| Steps | 2 states (from, to) | Multiple keyframes |
| Loop | No | Yes (iteration-count) |
| Direction control | No | Yes |
| Pause | No | Yes (play-state) |
| Fill mode | No | Yes |

**Performance — THE critical topic:**

Browsers me rendering 3 stages hoti hain:
1. **Layout (reflow)** — position/size calculate.
2. **Paint** — colors fill.
3. **Composite** — layers combine.

**Fast properties (composite only):**
- transform (translate, scale, rotate, skew)
- opacity
- filter (sometimes)

These GPU-accelerated hain, no layout trigger.

**Slow properties (layout trigger):**
- width, height
- top, left, right, bottom
- padding, margin
- font-size

Layout recalculation expensive.

**Paint-only properties:**
- color
- background-color
- border-color

Faster than layout, slower than composite.

**Rule — animate transform aur opacity:**

/* Good — GPU */
@keyframes slideUp {
  from { transform: translateY(100%); }
  to { transform: translateY(0); }
}

/* Bad — forces layout */
@keyframes slideUp {
  from { top: 100%; }
  to { top: 0; }
}

**will-change hint:**

Browser ko upfront batao ki property animate hone wali hai:

.element {
  will-change: transform;
}

Browser prepares layer in advance.

**Usage:**
- Sparingly use karo — memory cost hai.
- Add before animation, remove after.
- Don't add to many elements.

**Sometimes less is more:**
.card {
  will-change: transform; /* always on — BAD */
}

Better:
.card.animating {
  will-change: transform;
}

**transform: translateZ(0) hack:**

Force GPU layer (old technique):
.element { transform: translateZ(0); }

Modern alternatives better — will-change preferred.

**Timing function visualizations:**

Linear — straight line.
Ease — slow start, fast middle, slow end.
Ease-in — accelerate.
Ease-out — decelerate.
Ease-in-out — accelerate then decelerate.

Custom curves — cubic-bezier.com visualization tool.

**Accessibility — prefers-reduced-motion:**

User motion-sensitive ho sakta hai — respect preferences:

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
  }
}

iOS Settings → Accessibility → Motion → Reduce Motion enabled users ke liye.

**React + CSS animations:**

Simple animations CSS me cheap. Complex sequences, gestures, physics:
- **Framer Motion** — declarative, powerful.
- **React Spring** — physics-based.
- **GSAP** — industry standard, complex timelines.

CSS pehli choice — no JS cost.

**Advanced patterns:**

**1. Staggered animations:**
.item:nth-child(1) { animation-delay: 0.1s; }
.item:nth-child(2) { animation-delay: 0.2s; }
.item:nth-child(3) { animation-delay: 0.3s; }

Cards one after another appear.

**2. Keyframe + Transition combo:**
.element {
  animation: slideIn 0.5s ease-out;
  transition: transform 0.2s;
}
.element:hover {
  transform: scale(1.05);
}

Entry animation + hover interaction.

**3. Animation events in JS:**
element.addEventListener('animationend', () => {
  element.classList.remove('animate');
});

**4. Animation + custom properties:**
@property --angle {
  syntax: '<angle>';
  initial-value: 0deg;
  inherits: false;
}

.rotate {
  --angle: 0deg;
  transform: rotate(var(--angle));
  transition: --angle 1s;
}
.rotate.spin { --angle: 360deg; }

**Common gotchas:**

**1. Transition on display: none:**
Doesn't work. Visibility + opacity trick:
transition: opacity 0.3s, visibility 0.3s;
opacity: 0;
visibility: hidden;

**2. Transition from auto values:**
Height: auto → specific value — transition nahi hoti.

Workaround:
- max-height trick (approximate).
- JavaScript measure first.
- grid-template-rows: 0fr → 1fr (modern).

**3. Transform origin:**
Default center. Specific point:
transform-origin: top left;

**4. backface-visibility:**
3D transforms pe back face hide:
backface-visibility: hidden;

**5. Animations in display: none:**
display: none pe animation pause. Element visible kiya tabhi play.

**Interview answer:**
"CSS me 2 animation mechanisms hain: transitions aur animations. Transition property value change hone pe animate karta hai — hover, focus, class toggle trigger. 4 knobs: property (kya), duration (kitna time), timing-function (speed curve — ease, ease-in-out, cubic-bezier, steps), delay (kab start). Animation @keyframes se multi-step define karte hain — bina trigger ke automatic, loop ho sakti hai, pause-resume kar sakte ho (animation-play-state), direction control. Performance critical: transform (translate, scale, rotate) aur opacity GPU-accelerated hain — composite layer pe, no layout trigger. width/height/top/left animate karna mehnga hai (layout recalculation). will-change hint se browser prepare kar leta hai layer pehle se, lekin sparingly use karo (memory cost). Accessibility: @media (prefers-reduced-motion: reduce) se motion-sensitive users ke liye animations disable karo. Common patterns: loading spinner (rotate infinite), pulse, shake (error), fade-in-up, skeleton loading shimmer, slide drawers. React me simple animations CSS me, complex sequences/gestures Framer Motion ya GSAP. Transitions 2 states handle karti hain, animations multi-step aur loops."`,
    example: `.btn { transition: transform .15s ease, background .2s ease; }
.btn:hover { transform: translateY(-2px); background: var(--accent); }

@keyframes pulse {
  0%, 100% { opacity: 1 }
  50%      { opacity: .4 }
}
.spinner { animation: pulse 1.2s ease-in-out infinite; }`,
  },

  {
    question: "Z-index and stacking context",
    difficulty: 'Medium',
    answer: `z-index controls the stacking order of positioned elements, but only within the same stacking context. A new stacking context is created by properties like position with z-index, opacity less than 1, transform, filter, will-change and a few others.

Inside a stacking context, elements are stacked by z-index. Outside, the parent's z-index decides where the whole subtree sits — a child's z-index: 999 cannot escape its parent's lower context.

This is why "my modal with z-index 9999 is still hidden" happens — something above it created a new stacking context with a higher order.

Keep z-index values from a small palette (1, 10, 50, 100, 1000) and track them in design tokens so the stacking plan is explicit.`,
    hinglish: `Z-index ek deceptively simple property hai — CSS me stacking order control karta hai, lekin "stacking context" concept confusion create karta hai. Interview me specifically "my modal z-index 9999 but still hidden" scenario puchte hain.

**Z-index basics:**

z-index positioned elements (relative, absolute, fixed, sticky — not static) ka stacking order control karta hai. Higher z-index = topper.

.card { position: relative; z-index: 1; }
.modal { position: fixed; z-index: 1000; }

**Default behavior:**
- Static elements — document flow order (later in HTML = on top).
- Positioned without z-index — like z-index: 0.
- Positive values — stack above.
- Negative values — stack below.

**Example:**
<div style="position: relative; z-index: 1">Card A</div>
<div style="position: relative; z-index: 2">Card B</div>
<div style="position: relative; z-index: 1">Card C</div>

Order (bottom to top): A, C, B.

**Stacking context — THE key concept:**

Stacking context ek "painting group" hai — elements iske andar group me stack hote hain.

Child element ka z-index sirf APNI stacking context me kaam karta hai. Parent ke stacking context se bahar nahi ja sakta, bhale hi z-index 9999 ho.

**Visual analogy:**
Imagine Photoshop layers. Group ke andar layers ka order group ke bahar wali layers se independent hai.

**Classic problem:**

<div style="opacity: 0.99; position: relative; z-index: 1">
  <div style="z-index: 9999">I'm trapped inside!</div>
</div>
<div style="position: relative; z-index: 2">
  I'm on top.
</div>

Inner div z-index 9999 but still outer div (z-index 2) upar hai — kyunki parent opacity 0.99 ne new stacking context banayi.

**Stacking context kya trigger karti hai:**

**Automatic:**
- Root element (<html>) — har page me 1 default context.
- Positioned element (relative, absolute, fixed, sticky) with z-index.

**Properties that create new context:**
- position + z-index (not auto).
- opacity < 1.
- transform (any value except none).
- filter (any value).
- perspective.
- will-change (on properties that create context).
- isolation: isolate.
- mix-blend-mode (not normal).
- contain: layout/paint/strict.
- backdrop-filter.
- Flex item with z-index.
- Grid item with z-index.

**Stacking order within context (bottom to top):**

1. Stacking context root.
2. Negative z-index positioned descendants.
3. Non-positioned block boxes (in HTML order).
4. Floating elements.
5. Non-positioned inline boxes.
6. Positioned elements with z-index: auto or 0.
7. Positioned elements with positive z-index.

**Debugging — Chrome DevTools:**

Elements panel → right click element → "Scroll into view".
Styles panel → Layers tab.
Or directly: Enable "Rendering → Layer borders" to visualize stacking.

**Common scenarios:**

**1. Modal z-index not working:**

Problem:
.parent { transform: translate(0, 0); } /* Creates stacking context */
.parent .modal { position: fixed; z-index: 9999; }

Modal parent ke stacking context me trapped hai.

Fix 1 — Move modal outside:
<div class="parent">...</div>
<div class="modal">...</div>

React me — Portals:
ReactDOM.createPortal(<Modal />, document.body);

Fix 2 — Remove transform from ancestor (if possible).

Fix 3 — Increase ancestor z-index too.

**2. Sticky element behind other:**

.sticky { position: sticky; top: 0; z-index: 10; }
.adjacent { position: relative; z-index: 11; }

Adjacent appears above sticky. Fix: increase sticky z-index or adjust layout.

**3. Dropdown behind modal:**

.modal { z-index: 1000; }
.dropdown { position: absolute; z-index: 500; } /* inside form in modal */

If dropdown's parent has stacking context (opacity, transform), child z-index relative.

**Z-index best practices:**

**1. Use a scale:**
Define levels in design system:

:root {
  --z-base: 0;
  --z-dropdown: 10;
  --z-sticky: 50;
  --z-fixed: 100;
  --z-overlay: 500;
  --z-modal: 1000;
  --z-popover: 1500;
  --z-tooltip: 2000;
  --z-notification: 3000;
}

Usage:
.modal { z-index: var(--z-modal); }

Avoids arbitrary big numbers.

**2. Keep values small:**
Jumps: 10, 50, 100, 500, 1000 — not 100000.

**3. Document stacking plan:**
Team me clarity — which element goes above which.

**4. Avoid !important with z-index:**
Specificity war.

**5. Use Portals in React:**
Overlays always render outside app root:
ReactDOM.createPortal(<Modal />, document.body);

**6. Isolation property — modern tool:**

isolation: isolate;

Create new stacking context WITHOUT other side effects (no z-index needed, no opacity change).

.container {
  isolation: isolate; /* contains child z-indexes */
}

Super useful for component boundaries.

**React Portal — the common pattern:**

Modals, tooltips, dropdowns ko DOM tree me kahin aur render karo:

function Modal({ children }) {
  return ReactDOM.createPortal(
    <div className="modal">{children}</div>,
    document.body
  );
}

Benefits:
- Escapes parent's stacking context.
- Escapes overflow: hidden ancestors.
- Cleaner z-index management.

**Stacking context layers typical UI:**

1. Base content (z-index: auto).
2. Sticky header (z-index: 50).
3. Dropdowns (z-index: 100).
4. Overlays/backdrops (z-index: 500).
5. Modals (z-index: 1000).
6. Tooltips (z-index: 2000).
7. Error notifications (z-index: 3000).

**Flex and Grid z-index:**

Flex/grid items can have z-index (even without position!):

.flex-item {
  z-index: 10; /* works without position */
}

But — creates stacking context.

**Position: isolate (new):**

isolation: isolate; creates stacking context without positioning.

.badge-container {
  isolation: isolate;
}
.badge::before {
  content: '';
  z-index: -1; /* stays contained */
}

**Common gotchas:**

**1. z-index on static elements:**
.element { z-index: 100; } /* ignored */

Need position: relative (minimum).

**2. Negative z-index for background:**
.element::before {
  content: '';
  position: absolute;
  z-index: -1;
  background: /* decoration */;
}

Trick: parent should NOT be a stacking context (or child escapes to below parent context).

**3. Opacity trap:**
Setting opacity < 1 anywhere creates stacking context.

Even opacity: 0.99 me subtle context creation.

**4. Transform even translate(0):**
transform: none; (default) — no context.
transform: translate(0, 0); — creates context.

Common performance hack but z-index trap.

**5. Flex order:**
order property visual order change, DOM order unchanged. z-index applies normally.

**6. mix-blend-mode:**
mix-blend-mode: multiply creates context — tricky debug.

**Interview answer:**
"z-index sirf positioned elements (relative, absolute, fixed, sticky) pe kaam karta hai. Higher value = topper. Critical concept: stacking context — ek painting group jisme child elements group ho jate hain. Child ka z-index sirf APNI stacking context me compare hota hai; parent ke bahar nahi ja sakta chahe z-index 9999 ho. New stacking context trigger karti hain: position + z-index (not auto), opacity < 1 (even 0.99), transform (any value), filter, perspective, will-change, isolation: isolate, backdrop-filter. Classic problem: modal z-index 9999 but still hidden kyunki parent me transform ya opacity set hai. Solutions: React Portals (ReactDOM.createPortal(<Modal />, document.body)) se modal ko body me render karo — parent's stacking context escape. Modern: isolation: isolate se stacking context create karo bina side effects ke. Best practices: design tokens me small scale rakho (10, 50, 100, 500, 1000, 2000), magic numbers avoid, isolation: isolate for component boundaries use, !important avoid. Dev tools me stacking debug karne ke liye Layers tab aur rendering options useful hain."`,
    example: `.card { position: relative; z-index: 1; }
.card.featured { transform: scale(1); z-index: 100; } /* transform creates context */

.modal { position: fixed; inset: 0; z-index: 1000; }
.modal-overlay { z-index: 999; }`,
  },

  {
    question: "Floats, clearfix and modern alternatives",
    difficulty: 'Medium',
    answer: `Historically, float was the only way to make elements sit side by side. The common problem was that a container with only floated children collapsed to zero height — the "clearfix" hack (adding a ::after pseudo-element with content and clear:both) fixed it.

Today, Flexbox and Grid are the standard for layout. float is now limited to its original purpose — wrapping text around a figure.

If you inherit legacy code with floats, know the clearfix pattern, but write new layouts in Flexbox or Grid.`,
    hinglish: `Floats CSS ka purana layout tool hai. Modern code me use nahi hota, but legacy codebases maintain karne wale interviews me puche jate hain.

**Floats ka original purpose:**

Floats image wraparound ke liye bane the — jaise newspaper/magazine me image ke around text wrap hota hai:

.article img {
  float: left;
  margin-right: 10px;
}

Text image ke right side se wrap karta hai — natural reading flow.

**Floats layout me — history:**

2000-2010 era me floats se layouts bante the (Flexbox aur Grid pehle):

.sidebar { float: left; width: 30%; }
.main { float: left; width: 70%; }

Problems:
- Parent container collapse (zero height).
- Clear karna complex.
- Equal-height columns impossible.
- Responsive tricky.

**Parent collapse problem:**

<div class="container">
  <div class="sidebar"></div>
  <div class="main"></div>
</div>

.container {
  border: 1px solid; /* Expected to wrap children */
}
.sidebar, .main { float: left; }

Result: container 0 height ho jaata hai — floated children count nahi hote.

**Clearfix hack — THE famous workaround:**

Classic solution:
.clearfix::after {
  content: '';
  display: table; /* or block */
  clear: both;
}

<div class="container clearfix">
  <div class="sidebar"></div>
  <div class="main"></div>
</div>

::after pseudo-element after floats clear karta hai — container floats ko contain karti hai.

**Alternative clearfix techniques:**

**1. Overflow hidden:**
.container { overflow: hidden; }

Floats contain, lekin overflow ban jati hai baaki content ka — side effects.

**2. Display: flow-root (modern):**
.container { display: flow-root; }

Modern, clean solution — block formatting context creates, no side effects.

**3. Use the clearfix class:**

Most legacy codebases me CSS reset me defined:
.clearfix::before,
.clearfix::after {
  content: '';
  display: table;
}
.clearfix::after {
  clear: both;
}

Micro clearfix variant:
.cf::after { content: ''; clear: both; display: table; }

**Modern alternatives — Flexbox and Grid:**

**Same sidebar + main with Flexbox:**
.container {
  display: flex;
  gap: 20px;
}
.sidebar { flex: 0 0 30%; }
.main { flex: 1; }

Benefits:
- No float, no clear.
- Equal height automatically.
- Gap for spacing.
- Responsive with flex-wrap.

**With Grid:**
.container {
  display: grid;
  grid-template-columns: 30% 1fr;
  gap: 20px;
}

Clean, declarative.

**When floats are STILL useful:**

**1. Text wrap around image:**
.article img.float-left {
  float: left;
  margin: 0 15px 10px 0;
}

Flexbox/Grid can't do this — text wraps around is a float feature.

**2. CSS shape-outside with float:**
.circle-image {
  float: left;
  shape-outside: circle();
}

Text wraps around non-rectangular shape.

**3. Legacy browser support:**
If IE11 support mandatory, floats sometimes necessary for complex layouts.

**Reading legacy code — what to recognize:**

**1. Grid system (Bootstrap 3-style):**
.col-md-4 {
  float: left;
  width: 33.33%;
  padding: 0 15px;
}
.row {
  margin: 0 -15px;
}
.row::after {
  content: ''; clear: both; display: table;
}

**2. Classic three-column layout:**
.left { float: left; width: 200px; }
.right { float: right; width: 200px; }
.center { margin: 0 220px; } /* avoid overlap */

**3. Inline-block alternative abuse:**
Older code inline-block instead of float:
.col {
  display: inline-block;
  vertical-align: top;
  width: 33%;
  margin-right: -4px; /* hack to remove whitespace */
}

Also outdated.

**Clear property values:**

clear: none;    /* default */
clear: left;    /* clear left floats */
clear: right;   /* clear right floats */
clear: both;    /* clear all floats */

Element placed below cleared floats.

**Float values:**

float: none;    /* default */
float: left;    /* float left */
float: right;   /* float right */
float: inline-start; /* RTL/LTR aware */
float: inline-end;

**Interactions:**

**With position: absolute:**
Absolute positioning takes element out of flow — float irrelevant.

**With display: flex/grid:**
Flex/grid items don't float — property ignored.

**With position: fixed:**
Fixed removes from flow — float ignored.

**Migration strategy — legacy to modern:**

**Pattern 1: Simple columns:**
Old:
.col { float: left; width: 50%; }

New:
.container { display: flex; }
.col { flex: 1; }

**Pattern 2: Grid system:**
Old:
.row { ::after clearfix }
.col-6 { float: left; width: 50%; }

New:
.row { display: grid; grid-template-columns: repeat(12, 1fr); gap: 16px; }
.col-6 { grid-column: span 6; }

**Pattern 3: Sidebar:**
Old:
.sidebar { float: right; width: 30%; }
.main { margin-right: 32%; }

New:
.layout { display: grid; grid-template-columns: 1fr 30%; gap: 20px; }

**Interview answer:**
"Pehle floats se layouts bante the — ab Flexbox aur Grid se. Floats originally text wrap around images ke liye bane the (figure + caption pattern), layouts ke liye hijack ho gaye. Classic problem — parent container me only floated children ho to parent height 0 ho jaata hai (floats remove from normal flow, count nahi hote). Clearfix hack solve karta tha: .clearfix::after { content: ''; display: table; clear: both; } — pseudo element after floats clear karti hai. Modern cleaner alternative: .container { display: flow-root; } — block formatting context create karta hai bina side effects ke. Aaj naya code Flexbox (display: flex, gap, flex properties) ya Grid (display: grid, grid-template-columns, grid-area) me likhte hain — equal heights, cleaner markup, responsive easier. Legacy code maintain karne me clearfix pattern recognize karna aata hai (Bootstrap 3 grid system sab me tha). Float ab sirf text wrap around image, shape-outside use cases, aur IE11 legacy support ke liye use karte hain."`,
    example: `/* Modern (new code) */
.row { display: flex; gap: 12px; flex-wrap: wrap; }

/* Legacy clearfix (if you must) */
.clearfix::after { content: ''; display: block; clear: both; }
.left { float: left; }
.right { float: right; }`,
  },

  {
    question: "Units: px, em, rem, %, vw/vh, clamp",
    difficulty: 'Medium',
    answer: `px is absolute — fixed regardless of context. Good for borders and small fixed sizes.

em is relative to the element's own font-size — handy for padding on a button that should scale with its text.

rem is relative to the root font-size (html). Perfect for typography scales and spacing because changing the root affects everything consistently.

% is relative to the parent for width/height or to the font-size for some properties.

vw and vh are percentages of the viewport. Useful for full-screen heroes or clamp-based fluid typography.

clamp(min, preferred, max) is the modern fluid-sizing hero — set a floor, a ratio, and a ceiling. Great for responsive type and spacing without media queries.`,
    hinglish: `CSS me units ka sahi use responsive, accessible, aur maintainable design ke liye crucial hai. Interview me specifically "kab kaun si unit" puchte hain.

**Absolute units:**

**1. px (pixels):**
- Screen ka physical pixel (ya device pixel).
- Fixed size — zoom pe scale hoti hai.
- Predictable.

Use cases:
- Borders (1px, 2px).
- Fine positioning.
- Icon sizes jo exact chahiye.

.card { border: 1px solid; }

**Downside:**
- User font-size preferences respect nahi karti.
- Fixed me accessibility compromise.

**2. in, cm, mm, pt, pc:**
Print media ke liye — screen me rare use.

@media print {
  body { font-size: 12pt; }
}

**Relative units — scaling, inheritance:**

**3. em — current element's font-size:**

.btn {
  font-size: 16px;
  padding: 1em 2em; /* 16px top-bottom, 32px left-right */
}

Button ka text size badaoge, padding bhi proportional badhegi.

**Nesting issue — em compounding:**
<ul style="font-size: 1.2em">
  <li style="font-size: 1.2em"> <!-- 1.44x of parent -->
    <ul style="font-size: 1.2em"> <!-- 1.728x! -->

Deep nesting me em compounds — unpredictable.

**4. rem — root element font-size:**

<html> ka font-size (default 16px) ke relative:

html { font-size: 16px; }
h1 { font-size: 2rem; }    /* 32px */
p { font-size: 1rem; }     /* 16px */
.card { padding: 1.5rem; } /* 24px */

Benefits:
- No compounding issues.
- Consistent scaling.
- Accessibility — user root font-size change kar sakta hai.

**Common pattern — 1rem = 10px:**
html { font-size: 62.5%; } /* 10px */
body { font-size: 1.6rem; } /* 16px */

Simple calculations — 1.5rem = 15px, 2rem = 20px.

**5. % (percentage):**

Parent ka percentage:
.sidebar {
  width: 25%; /* 25% of parent */
}

Context varies:
- width/height — parent width/height.
- padding/margin top/bottom — parent WIDTH (not height — surprising).
- font-size — parent font-size.

**Viewport units:**

**6. vw (viewport width):**
1vw = 1% of viewport width.

.hero { width: 100vw; } /* full viewport width */

Caveat on mobile: scrollbar may be excluded (varies).

**7. vh (viewport height):**
1vh = 1% of viewport height.

.full-screen { height: 100vh; }

**Mobile gotcha:**
Mobile Safari aur Chrome me vh viewport height address bar hide/show pe jump karta hai. Content jumpy.

**Modern fixes (2023+):**
- svh (small viewport height) — minimum (toolbar visible).
- lvh (large viewport height) — maximum (toolbar hidden).
- dvh (dynamic viewport height) — changes real-time.

.hero { height: 100dvh; } /* smooth on mobile */

**8. vmin, vmax:**
- vmin — smaller of vw and vh.
- vmax — larger of vw and vh.

Useful for aspect-aware sizing.

**9. vi, vb (logical):**
- vi — inline-size (writing mode dependent).
- vb — block-size.

RTL/LTR aware.

**Grid-specific:**

**10. fr (fractional):**
grid-template-columns: 1fr 2fr 1fr;
/* 1:2:1 ratio of available space after gaps/padding */

fr fr % se behtar — accounts for gaps.

**Modern functions:**

**11. clamp(min, preferred, max):**

Fluid sizing bina media queries:

.title {
  font-size: clamp(1rem, 2.5vw, 2rem);
  /* minimum 1rem, ideal 2.5vw, max 2rem */
}

Smooth responsive scaling.

Use cases:
- Fluid typography.
- Fluid spacing.
- Flexible widths.

**12. min() and max():**

Smaller / larger of values:
width: min(90%, 1200px); /* smaller — fluid with cap */
width: max(300px, 50%);  /* larger — minimum guarantee */

Combine with other calculations:
padding: max(16px, 2vw);

**13. calc():**

Math on units:
width: calc(100% - 40px);
height: calc(100vh - 60px); /* viewport minus header */
font-size: calc(1rem + 0.5vw); /* fluid */
left: calc(50% - 150px); /* centering 300px wide */

Operators: +, -, *, /
Mixed units allowed.

**Spacing scale example:**

:root {
  --space-1: 0.25rem; /* 4px */
  --space-2: 0.5rem;  /* 8px */
  --space-3: 0.75rem; /* 12px */
  --space-4: 1rem;    /* 16px */
  --space-6: 1.5rem;  /* 24px */
  --space-8: 2rem;    /* 32px */
  --space-12: 3rem;   /* 48px */
  --space-16: 4rem;   /* 64px */
}

Design system consistency.

**Typography scale:**

:root {
  --text-xs: 0.75rem;  /* 12px */
  --text-sm: 0.875rem; /* 14px */
  --text-base: 1rem;   /* 16px */
  --text-lg: 1.125rem; /* 18px */
  --text-xl: 1.25rem;  /* 20px */
  --text-2xl: 1.5rem;  /* 24px */
  --text-3xl: 1.875rem; /* 30px */
  --text-4xl: 2.25rem; /* 36px */
}

**Mental model for choosing units:**

**1. Typography:** rem (accessibility, consistency).
**2. Spacing (padding, margin):** rem (scales with text).
**3. Borders:** px (constant 1-2px).
**4. Icons:** rem or px (choice).
**5. Widths/Heights of containers:** %, fr, flex-basis.
**6. Viewport-based:** vw, vh, dvh.
**7. Fluid:** clamp(), min(), max().
**8. Breakpoints:** em (survives zoom better) or px.

**Accessibility — rem matters:**

User root font-size change kar sakta hai browser settings me (accessibility). Blind users 24px/32px set karte hain.

If your site uses px everywhere:
- Text doesn't scale with user preferences.
- Zoom only option — may break layout.

If rem:
- User size preferences respected.
- Proportional scaling smooth.

**Example — accessible sizing:**

/* Bad — px everywhere */
.card {
  padding: 16px;
  font-size: 14px;
  border-radius: 8px;
}

/* Good — rem for scalable, px for constants */
.card {
  padding: 1rem;
  font-size: 0.875rem;
  border-radius: 8px; /* px — doesn't need to scale */
}

**Fluid design — modern approach:**

Pre-2020: Media query breakpoints with fixed sizes.
2020+: Fluid via clamp/calc.

/* Old */
.title { font-size: 1.5rem; }
@media (min-width: 768px) {
  .title { font-size: 2rem; }
}
@media (min-width: 1200px) {
  .title { font-size: 2.5rem; }
}

/* New — fluid */
.title { font-size: clamp(1.5rem, 1rem + 2vw, 2.5rem); }

Smoother, less code.

**Utopia.fyi tool:**
Fluid type scale generator — min viewport, max viewport, min size, max size → generates clamp() values.

**Browser support:**

- rem — universal.
- px — universal.
- vw/vh — universal.
- clamp/min/max — modern (95%+).
- dvh — modern (Chrome 108+, Safari 15.4+).
- fr — all grid-supporting browsers.

**Common gotchas:**

**1. em compound:**
Nested elements me em multiplies. Use rem for predictability.

**2. % in padding:**
Vertical padding % is based on WIDTH, not height. Unexpected.

**3. vh on mobile:**
Address bar jumps — use dvh for dynamic content.

**4. font-size 62.5% hack:**
1rem = 10px — breaks if user changes browser font-size base. Modern approach: keep default, use decimal rem (0.875rem).

**5. Mixing units in calc:**
calc(100% - 20px) — fine.
calc(100vh - 100%) — questionable if context mixes.

**6. clamp with em/rem:**
.title { font-size: clamp(16px, 2vw, 24px); }

Mix OK, but keep logic consistent.

**Interview answer:**
"CSS me unit choice crucial hai responsive aur accessible design ke liye. px absolute hai — borders aur fine constants me use. em own font-size relative (nesting pe compound hota hai — unpredictable). rem root (html) font-size relative — typography aur spacing ke liye best, accessibility ke liye zaroori (user root font-size change kar sakta hai preferences me). % parent relative (vertical padding % parent WIDTH pe based — surprising). vw/vh viewport percentage (mobile me vh address bar pe jump karta hai — modern dvh/svh/lvh use karo). fr Grid me remaining space fractional share. clamp(min, preferred, max) modern hero — fluid sizing bina media queries. calc() math on units — calc(100% - 40px) jaisa. Mental model: typography + spacing rem me, borders px me, container widths % ya flex/grid units, viewport-based vh/dvh, fluid sizes clamp(). Design system me rem-based spacing scale (--space-1 to --space-16) aur text scale (--text-xs to --text-4xl) consistency ke liye. Fluid design 2020+ approach — breakpoints kam, clamp() se smooth scaling."`,
    example: `html { font-size: 16px; }
h1 { font-size: 2rem; }                                    /* 32px */
.title { font-size: clamp(1.25rem, 2.5vw, 2rem); }         /* fluid */
.container { padding: 0 clamp(16px, 4vw, 48px); }
.hero { min-height: 60vh; }`,
  },

  {
    question: "Writing scalable CSS (BEM, utility, CSS Modules)",
    difficulty: 'Medium',
    answer: `Scalable CSS means CSS that stays maintainable as the project grows — no specificity wars, no accidental overrides, clear ownership.

Three popular approaches:

BEM (Block Element Modifier) — a naming convention like .card, .card__title, .card--featured. Flat, predictable, no nested selectors.

Utility-first (Tailwind) — composable atomic classes like p-4 flex gap-2. Little CSS written by hand, consistent spacing/colour from the design system, fast to build.

CSS Modules (and CSS-in-JS libraries like styled-components or emotion) — styles scoped to components automatically. In React/Next.js projects this is often the default because class name collisions disappear.

Whichever you pick, keep specificity low, avoid !important, use design tokens (CSS variables), and consistent spacing/colour scales.`,
    hinglish: `Scalable CSS matters karta hai jab projects grow karte hain — class naming conflicts, specificity wars, kahan kis file me kya hai confusion. Multiple methodologies/tools hain is problem ko solve karne ke liye.

**Problem — CSS at scale:**

Bada project me:
- 1000+ components, 10000+ class names.
- Global namespace — collisions easy.
- Who owns which class? — unclear.
- Changes break kahan — unpredictable.
- Dead code — hard to find and remove.
- Specificity wars — !important epidemic.

Yeh "CSS at scale" ka pain point hai.

**Scalable CSS ke 3 popular approaches:**

**1. BEM (Block, Element, Modifier):**

Naming convention — no tooling needed. CSS as-is.

Structure:
.block { ... }                   /* Standalone component */
.block__element { ... }          /* Part of block */
.block--modifier { ... }         /* Variant */
.block__element--modifier { ... }

Example:
.card { padding: 16px; background: white; }
.card__title { font-size: 1.5rem; }
.card__body { padding: 12px; }
.card__footer { border-top: 1px solid; }
.card--featured { border: 2px solid gold; }
.card--featured .card__title { color: gold; }

HTML:
<article class="card card--featured">
  <h2 class="card__title">Title</h2>
  <div class="card__body">...</div>
  <div class="card__footer">...</div>
</article>

**BEM benefits:**
- Flat selectors (always one class deep).
- Predictable — card__title always this component's title.
- No nesting / specificity wars.
- Self-documenting — class name tells you where used.
- Framework agnostic.

**BEM drawbacks:**
- Verbose class names.
- Long HTML attribute values.
- Discipline required — no shortcuts.

**Modifier approaches:**
- Two-dash: .card--featured.
- Namespace: .is-featured, .has-icon.
- Data attribute: [data-state="loading"].

**2. Utility-first (Tailwind CSS):**

Small atomic classes, composed in HTML:

<button class="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-4 rounded shadow">
  Click me
</button>

Each class does one thing:
- bg-blue-500 — background color.
- text-white — text color.
- py-2 — padding Y: 0.5rem.
- px-4 — padding X: 1rem.
- rounded — border-radius.

**Tailwind benefits:**
- No naming — just compose.
- Design tokens built-in (colors, spacing scales).
- Consistency — limited palette.
- Fast development.
- Dead code eliminated (JIT purges unused).
- No CSS files to maintain.

**Tailwind drawbacks:**
- Learning curve for class names.
- HTML looks verbose/busy.
- Over-reliance on classes.
- Harder to style without tools.

**Example of consistency:**
Can't accidentally use arbitrary values like margin: 7.3px — forced to pick from scale (mt-2 = 0.5rem).

**Component abstraction:**
Repeat patterns extract to components or @apply:

@layer components {
  .btn-primary {
    @apply bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded;
  }
}

Or React component:
function Button({ children }) {
  return (
    <button className="bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded">
      {children}
    </button>
  );
}

**3. CSS Modules:**

Component-scoped styles — class names auto-hashed.

Card.module.css:
.card { padding: 16px; }
.title { font-size: 1.5rem; }

Card.jsx:
import styles from './Card.module.css';

function Card({ title }) {
  return (
    <div className={styles.card}>
      <h2 className={styles.title}>{title}</h2>
    </div>
  );
}

Compiled output:
<div class="Card_card__a1b2c">
  <h2 class="Card_title__d3e4f">Title</h2>
</div>

Unique names per component — no collisions.

**Benefits:**
- Auto-scoped (no BEM naming needed).
- Standard CSS syntax.
- Collisions impossible.
- Easy to find usage (grep styles.cardTitle).
- Works with any framework.

**Drawbacks:**
- Build setup needed.
- composition syntax slightly different (composes:).
- Dynamic classes slightly harder.

**4. CSS-in-JS:**

Styles in JavaScript — styled-components, Emotion, etc.

Styled Components:
import styled from 'styled-components';

const Card = styled.div\`
  padding: 16px;
  background: white;

  &.featured {
    border: 2px solid gold;
  }
\`;

const Title = styled.h2\`
  font-size: 1.5rem;
  color: \${props => props.color || 'black'};
\`;

<Card>
  <Title color="blue">Hello</Title>
</Card>

**Benefits:**
- Dynamic styles via props.
- Component-scoped.
- Theme integration.
- Dead code elimination.

**Drawbacks:**
- Runtime cost (some libraries).
- Bundle size larger.
- Debug slightly harder.

**Modern zero-runtime CSS-in-JS:**
- Vanilla Extract — compile time.
- Linaria — compile time.
- Panda CSS — compile time.
- CSS modules + variants.

**5. Modern option — Tailwind + CSS Modules:**

Best of both:
- Utilities for most styles.
- CSS Modules for complex component-specific.

Many large teams use hybrid.

**Universal best practices:**

**1. Design tokens:**
CSS variables for design values:
:root {
  --color-primary: #3b82f6;
  --space-1: 0.25rem;
  --radius-sm: 4px;
}

Centralized, change-one-place.

**2. Spacing scale:**
No magic numbers:
--space-1, --space-2, --space-4, --space-6, --space-8

Not: padding: 13px, padding: 17px.

**3. Color scale:**
Full spectrum:
--primary-50, --primary-100, ..., --primary-900

Semantic layer:
--background: var(--primary-50);
--text: var(--primary-900);

**4. Low specificity:**
- Single class selectors.
- No IDs for styling.
- No !important.
- Avoid deep nesting.

**5. Mobile-first:**
Base mobile styles, min-width queries for larger.

**6. Component-first:**
Styles co-located with components.

**7. Dark mode as data-attribute:**
[data-theme="dark"] { --bg: dark; }

**8. Consistent naming:**
Pick one convention, stick to it.

**9. Linting:**
Stylelint for CSS, ESLint for Tailwind patterns.

**10. Documentation:**
Design system docs (Storybook, Chromatic).

**Project structure patterns:**

**Approach 1 — Co-located:**
components/
  Card/
    Card.jsx
    Card.module.css

**Approach 2 — Centralized:**
styles/
  components/
    card.css
  utilities/
  tokens/

**Approach 3 — Framework-driven:**
Tailwind + components (minimal CSS files).

**Migration from legacy:**

Phase 1: Add design tokens (CSS variables).
Phase 2: New components in modern approach (Modules/Tailwind).
Phase 3: Gradually migrate existing BEM/global CSS.
Phase 4: Deprecate old patterns.

**Comparison matrix:**

| Feature | BEM | Tailwind | CSS Modules | CSS-in-JS |
|---------|-----|----------|-------------|-----------|
| Setup | None | Build tool | Build tool | Package |
| Learning | Low | Medium | Low | Medium |
| HTML verbosity | Medium | High | Low | Low |
| Dynamic styles | Low | Medium | Medium | High |
| Bundle size | Depends | Small (purged) | Scoped | Varies |
| Debug | Easy | Easy | Easy | Harder |
| Framework | Any | Any | Any | React mostly |

**Interview answer:**
"Scalable CSS 3 main approaches hain. BEM (Block, Element, Modifier) naming convention hai — .card, .card__title, .card--featured flat classes, no nesting, predictable, framework agnostic (verbose but works everywhere). Utility-first (Tailwind) small atomic classes HTML me compose karte hain — bg-blue-500, py-2, px-4; design tokens built-in (colors, spacing scales forced consistency), JIT purges unused, no naming decisions. CSS Modules component-scoped — import styles from './Card.module.css', auto-hashed class names, no collisions possible, standard CSS syntax. CSS-in-JS (styled-components, Emotion) dynamic styles via props aur theme integration, modern zero-runtime options Vanilla Extract/Linaria/Panda. Universal rules jo bhi approach ho: design tokens as CSS variables (--color-primary, --space-1), spacing scale (no magic numbers), low specificity (no IDs, no !important, flat selectors), consistent naming, mobile-first media queries, co-located styles with components. Large teams often hybrid approach — Tailwind for utilities + CSS Modules for component-specific complex styles."`,
    example: `/* BEM */
.card { ... }
.card__title { ... }
.card--featured { ... }

/* Utility-first (Tailwind) */
<div className="p-4 flex gap-2 rounded-lg bg-white shadow">

/* CSS Modules */
import styles from './Card.module.css';
<div className={styles.card}>`,
  },

  {
    question: "Print styles and dark mode",
    difficulty: 'Medium',
    answer: `Two common "contextual style" requests.

For dark mode, prefer-color-scheme media query plus CSS variables is the modern pattern. Define tokens for background, text and accents; swap them in a @media (prefers-color-scheme: dark) block or a [data-theme='dark'] selector. Persist the user's choice in localStorage and set data-theme on <html>.

For print, @media print lets you strip navigation and interactive junk, flatten colors, and ensure content fits on paper. Common tweaks: body color black, hide sidebars, avoid page breaks inside headings or figures with break-inside: avoid.`,
    hinglish: `Modern web apps me dark mode essential feature ban gayi hai — Apple, Google, Twitter sabke paas hai. Print styles still matter — reports, invoices, articles me. Both media-query driven adjustments hain.

**Dark Mode — complete implementation:**

**Approach 1 — OS preference only:**

:root {
  --bg: #ffffff;
  --text: #0f172a;
  --accent: #3b82f6;
}

@media (prefers-color-scheme: dark) {
  :root {
    --bg: #0f172a;
    --text: #f8fafc;
    --accent: #60a5fa;
  }
}

body {
  background: var(--bg);
  color: var(--text);
}

User ki OS/browser setting me dark mode on hai to automatically apply. No JavaScript needed.

**Problem:** User override nahi kar sakta — "dark OS but prefer light here".

**Approach 2 — User choice only:**

:root {
  --bg: #ffffff;
  --text: #0f172a;
}

[data-theme="dark"] {
  --bg: #0f172a;
  --text: #f8fafc;
}

JavaScript:
document.documentElement.setAttribute('data-theme', 'dark');
localStorage.setItem('theme', 'dark');

On page load:
const savedTheme = localStorage.getItem('theme') || 'light';
document.documentElement.setAttribute('data-theme', savedTheme);

**Approach 3 — Hybrid (best practice):**

Default: Follow OS. User override: Use explicit choice.

HTML (before paint, inline script):
<script>
  const theme = localStorage.getItem('theme') ||
    (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  document.documentElement.setAttribute('data-theme', theme);
</script>

CSS:
:root {
  --bg: #ffffff;
  --text: #0f172a;
}

[data-theme="dark"] {
  --bg: #0f172a;
  --text: #f8fafc;
}

Toggle function:
function toggleTheme() {
  const current = document.documentElement.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  localStorage.setItem('theme', next);
}

**Flash of wrong theme — FOUC prevention:**

Problem: Page loads with default theme, then JS runs, theme switches — jarring flash.

Solution: Inline script in <head> before CSS loads:
<head>
  <script>
    (function() {
      const theme = localStorage.getItem('theme') || 'light';
      document.documentElement.setAttribute('data-theme', theme);
    })();
  </script>
  <link rel="stylesheet" href="style.css">
</head>

Set BEFORE styles apply.

**React implementation:**

Context Provider:
const ThemeContext = createContext();

function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('theme') || 'light';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggle = () => {
    setTheme(t => t === 'light' ? 'dark' : 'light');
  };

  return (
    <ThemeContext.Provider value={{ theme, toggle }}>
      {children}
    </ThemeContext.Provider>
  );
}

Usage:
const { theme, toggle } = useContext(ThemeContext);
<button onClick={toggle}>Toggle Theme</button>

**Complete dark mode CSS variables:**

:root {
  /* Backgrounds */
  --bg-primary: #ffffff;
  --bg-secondary: #f8fafc;
  --bg-tertiary: #e2e8f0;

  /* Text */
  --text-primary: #0f172a;
  --text-secondary: #475569;
  --text-tertiary: #94a3b8;

  /* Interactive */
  --color-primary: #3b82f6;
  --color-primary-hover: #2563eb;
  --color-success: #10b981;
  --color-error: #ef4444;
  --color-warning: #f59e0b;

  /* Borders */
  --border: #e2e8f0;
  --border-hover: #cbd5e1;

  /* Shadows */
  --shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.05);
  --shadow-md: 0 4px 6px rgba(0, 0, 0, 0.1);
}

[data-theme="dark"] {
  --bg-primary: #0f172a;
  --bg-secondary: #1e293b;
  --bg-tertiary: #334155;

  --text-primary: #f8fafc;
  --text-secondary: #cbd5e1;
  --text-tertiary: #94a3b8;

  --color-primary: #60a5fa;
  --color-primary-hover: #3b82f6;
  --color-success: #34d399;
  --color-error: #f87171;
  --color-warning: #fbbf24;

  --border: #334155;
  --border-hover: #475569;

  --shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.3);
  --shadow-md: 0 4px 6px rgba(0, 0, 0, 0.4);
}

Components use variables:
.card {
  background: var(--bg-primary);
  color: var(--text-primary);
  border: 1px solid var(--border);
  box-shadow: var(--shadow-sm);
}

Switch dark → saari components update automatically.

**Dark mode considerations:**

**1. Images:**
Dark mode me bright images jaring. Dimming:
[data-theme="dark"] img {
  filter: brightness(0.9);
}

Or art direction:
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="hero-dark.jpg">
  <img src="hero-light.jpg" alt="Hero">
</picture>

**2. SVG icons:**
Fill with currentColor:
<svg fill="currentColor">...</svg>

Icon color = parent's text color.

**3. Shadows:**
Light mode shadow dark hoti hai (black-ish).
Dark mode me invisible lagegi — shadow darker ya removed:
--shadow: 0 0 0 1px rgba(255, 255, 255, 0.1); /* light ring instead */

**4. Code syntax highlighting:**
Prism, Highlight.js — alag dark themes.

**5. Form elements:**
Browser's default form controls dark mode support:
input { color-scheme: light dark; }

Or scope:
:root { color-scheme: light; }
[data-theme="dark"] { color-scheme: dark; }

Scrollbars, inputs automatically styled.

**6. Testing:**
Both modes thoroughly test — contrast ratios, image visibility.

**Accessibility — contrast:**

WCAG AA standards:
- Normal text: contrast ratio 4.5:1.
- Large text (18pt+): 3:1.
- UI components: 3:1.

Dark mode me white on black bahut high contrast — fatigue. Use off-white (#f8fafc) on off-black (#0f172a).

Tools:
- Chrome DevTools has contrast ratio check.
- Lighthouse audit.
- axe DevTools extension.

**Print Styles:**

**@media print:**
Optimize content for printed page:

@media print {
  /* Hide interactive elements */
  nav, .sidebar, .no-print, button {
    display: none !important;
  }

  /* Flatten colors */
  body {
    color: #000;
    background: #fff;
  }

  /* Links visibility */
  a {
    color: #000;
    text-decoration: underline;
  }

  /* Show URL after link */
  a[href]::after {
    content: ' (' attr(href) ')';
    font-size: 0.8em;
  }

  /* Don't split headings */
  h1, h2, h3, h4 {
    break-after: avoid;
    page-break-after: avoid;
  }

  /* Don't split figures */
  figure, img, table {
    break-inside: avoid;
    page-break-inside: avoid;
  }

  /* Page break control */
  .page-break {
    break-after: page;
    page-break-after: always;
  }

  /* Point-size typography for print */
  body {
    font-size: 11pt;
    line-height: 1.5;
  }

  h1 { font-size: 20pt; }
  h2 { font-size: 16pt; }
  h3 { font-size: 13pt; }
}

**Print considerations:**

**1. Point sizes (pt) vs pixels:**
Print me pt more semantic. 11pt-12pt body text standard.

**2. Page margins:**
@page {
  margin: 1in;
  size: letter; /* or A4 */
}

**3. Page breaks:**
- break-before, break-after, break-inside.
- Values: auto, always, avoid, page, column.

**4. Orphans and widows:**
orphans: 3; /* min lines at bottom of page */
widows: 3;  /* min lines at top of page */

**5. Running headers/footers:**
@page {
  margin: 1in;
  @top-center {
    content: "Chapter 1";
  }
  @bottom-right {
    content: "Page " counter(page);
  }
}

**6. Element-specific tweaks:**
- Print links as underlined text.
- Expand abbreviations: a::after { content: ' (' attr(title) ')'; }
- Remove shadows, gradients.

**Testing print styles:**

- File → Print Preview (Ctrl+P).
- Chrome DevTools → Rendering → Emulate CSS media type → print.
- Save as PDF.

**Combining both — full implementation:**

:root {
  --bg: #fff;
  --text: #0f172a;
}

[data-theme="dark"] {
  --bg: #0f172a;
  --text: #f8fafc;
}

@media (prefers-color-scheme: dark) {
  :root:not([data-theme]) {
    --bg: #0f172a;
    --text: #f8fafc;
  }
}

@media print {
  :root, [data-theme="dark"] {
    --bg: #fff !important;
    --text: #000 !important;
  }
  nav, .sidebar, button {
    display: none !important;
  }
}

body {
  background: var(--bg);
  color: var(--text);
}

User ki OS preference, choice, aur print — sab ek file me.

**Common gotchas:**

**1. Dark mode flash:**
JS runs after HTML — flash of wrong theme. Inline script in head.

**2. prefers-color-scheme not responding:**
User ke OS me "Light" explicitly selected — media query won't fire. Test on both setting states.

**3. Print preview differences:**
Browsers slightly differ. Test Chrome, Safari, Firefox.

**4. Media queries not stacking:**
@media (prefers-color-scheme: dark) and (prefers-reduced-motion: no-preference) { ... }

**5. SVG images not adapting:**
CSS filter workarounds, or use icon fonts/currentColor.

**Interview answer:**
"Dark mode modern pattern: CSS variables + :root defaults + [data-theme='dark'] override — body background: var(--bg) etc. 3 approaches: OS preference only (@media (prefers-color-scheme: dark)), user choice only (data-theme attribute + localStorage), hybrid (default follows OS, user choice overrides — stored in localStorage). Flash prevention critical: inline script in <head> BEFORE styles load — document.documentElement.setAttribute('data-theme', theme). Complete theme variables cover backgrounds, text (primary/secondary/tertiary), interactive colors, borders, shadows. Considerations: SVG currentColor for icons, dim images filter in dark mode, color-scheme CSS property for browser form controls, contrast ratios WCAG AA (4.5:1 text, 3:1 UI). Print styles: @media print — hide nav/sidebars/buttons, flatten colors to black/white, pt-based typography (11-12pt body), break-after: avoid on headings, break-inside: avoid on figures/tables, show link URLs via a::after { content: attr(href) }. Testing: Chrome DevTools Print preview, Rendering panel emulate CSS media type."`,
    example: `@media (prefers-color-scheme: dark) {
  :root {
    --bg: #0b1020;
    --text: #e6ebf5;
  }
}

@media print {
  nav, .no-print { display: none !important; }
  body { color: #000; background: #fff; font-size: 12pt; }
  h1, h2, h3 { break-after: avoid; }
  img { max-width: 100% !important; }
}`,
  },
];
