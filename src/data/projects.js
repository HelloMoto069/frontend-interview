export const projects = [
  {
    question: "Walk me through your current project (Ganit Softech — Travel-tech)",
    difficulty: 'Medium',
    answer: `At Ganit Softech I'm a Senior Software Engineer on a travel-tech platform. The product lets users search and book flights, stays and activities, so the frontend is a React + TypeScript app with multiple complex booking funnels.

My main scope is the end-to-end activity booking flow, built on top of the Viator API. I've built:

Search results and availability — displaying activity cards, filters, and date-based availability lookups.

Time-slot selection — per-activity time slots fetched from Viator and rendered in a responsive stepper.

Traveller forms and traveller-to-activity mapping — each activity has its own traveller rules; the UI collects per-traveller info and binds travellers to activities correctly.

Payment stepper — orchestrates the booking steps and payment integration with validation.

Alongside the booking flow I designed and shipped the A/B testing infrastructure: deterministic FNV-1a hash bucketing so users land in consistent variants, an ExperimentProvider at the app level, and a useExperiment hook that returns the variant plus a tracked exposure event. I also wrote internal docs so other engineers can run experiments without my involvement.

Other work: Google Analytics event tracking across Stays, Flights and Activities funnels; the flight and hotel filter UI with a mobile bottom-sheet filter; Facebook login; a Trustpilot reviews widget; Framer Motion transitions on booking pages; an LLM prompt test framework for Zoya (the in-app assistant); a service-worker version cleanup helper that drops stale builds after deployment; Sentry patches for Brave browser quirks.

The biggest lesson from this project was investing in state design first — once the booking state model was clean, UI edge cases became much easier.`,
    hinglish: `"Walk me through your current project" interview me opening question hota hai. Aapke actual work experience, ownership aur technical depth check karta hai. Interview me specifically "Apna current project batao" aata hai.

**Interviewer kya check kar raha hai:**

1. **Real ownership** — kya actually aapne kiya?
2. **Technical depth** — decisions samjhte ho?
3. **Business context** — product aur user samjhte ho?
4. **Communication** — structured explain kar sakte ho?
5. **Impact awareness** — business value samjhte ho?
6. **Learning** — reflection kar sakte ho?

**Company & role context:**

**Company**: Ganit Softech — travel-tech platform.

**Role**: Senior Software Engineer.

**Product**: Users search aur book kar sakte hain — flights, stays (hotels), aur activities. Platform ka main differentiator complex booking flows hain.

**Stack**: React + TypeScript, with complex booking funnels.

**Mera scope (end-to-end ownership areas):**

**1. Activity Booking Flow (Viator API) — primary ownership:**

Yeh mera biggest piece hai. Viator API ke upar built hai (Viator ek major third-party activity booking service hai).

Sub-pieces:

**a) Search Results + Availability:**
- Activity cards display karna.
- Filters (price, duration, rating, categories) implement karna.
- Date-based availability lookups — "is activity available on selected date?"
- Loading states + error handling.

**b) Time-Slot Selection:**
- Per-activity time slots fetched from Viator API.
- Responsive stepper UI — desktop pe horizontal, mobile pe vertical.
- Edge case — if slot becomes unavailable after selection but before booking.

**c) Traveller Forms + Traveller-to-Activity Mapping:**
- Multi-step form collecting per-traveller info (name, age, special requirements).
- Each activity has unique traveller rules — some need kids ages, some have minimum age requirements.
- UI binds travellers to activities correctly — "Adult 1 attends Activity A + B, Child 1 only Activity A."

**d) Payment Stepper:**
- Orchestrates all booking steps.
- Payment integration with validation.
- Handles redirect flows for 3DS authentication.
- Confirmation + receipt.

**2. A/B Testing Infrastructure — ownership:**

Built from scratch since company had none:

- **FNV-1a Hash Bucketing** — deterministic algorithm to put users in consistent variants.
- **ExperimentProvider** — top-level React Context holding user ID, variant assignments.
- **useExperiment hook** — public API, returns variant + fires exposure event.
- **Config-driven** — JSON config defines experiments and splits.
- **Internal docs** — PMs khud experiments configure kar sakte hain mere bina.

**3. Google Analytics Tracking:**

Events across all 3 funnels — Stays, Flights, Activities:
- Page views.
- Search events.
- Filter applications.
- Booking funnel progress.
- Conversion events.

Data drives product decisions.

**4. Flight/Hotel Filter UI:**

Reusable filter component:
- Price range slider.
- Duration filter.
- Airline/chain selector.
- Star rating filter.

**Mobile bottom-sheet pattern** — swipe-up filter panel for mobile (iOS-style).

**5. Facebook Login:**

OAuth integration — users can sign in with FB credentials, shortens signup friction.

**6. Trustpilot Reviews Widget:**

Third-party integration:
- Displays Trustpilot reviews on product pages.
- Custom styling to match brand.
- Async loading to not block page.

**7. Framer Motion Transitions:**

Page transitions in booking flow:
- Opacity + slight translate.
- Not motion-sickness inducing.
- Signals step changes clearly on mobile.

**8. LLM Prompt Test Framework for Zoya:**

Zoya is the in-app AI assistant (travel advisor).

Framework to:
- Test prompts against expected outputs.
- Catch regressions when prompts change.
- Compare model performance across versions.

**9. Service-Worker Version Cleanup:**

Helper that:
- Detects stale builds after deployment.
- Prompts user to refresh.
- Clears old service worker cache.

**10. Sentry Patches for Brave Browser:**

Brave browser has unique console behavior that caused Sentry error reporting issues.

Patched by:
- Detecting Brave-specific console quirks.
- Adjusting error capture logic.

**Biggest lesson:**

"State model pehle, UI baad me":

Complex booking flow had 5-6 interdependent steps. If I'd started with UI first, bugs would have spread across components. By investing a day in clean BookingState model (discriminated union step status), each step became pure UI over that state — jumping between steps, editing values, resetting all became easy.

**Why this works as walkthrough:**

- Specific scope defined.
- Technical depth shown.
- Multiple sub-areas.
- Business context understood.
- Learning stated.

**Common follow-ups:**

**"What's the hardest part?"**

"State management. 5+ steps with dynamic Viator responses — getting the state model right upfront saved weeks of debugging later."

**"What's your biggest achievement?"**

"A/B testing infrastructure. Took it from zero to PMs running experiments independently. Framework drove 15% conversion improvement in 3 months."

**"What would you do differently?"**

"Invest in integration testing earlier. We had unit tests but end-to-end scenarios (full booking flow) came later."

**"Team structure?"**

"Small team — 3 frontend, 2 backend, 1 PM, 1 designer. Direct access to everyone. Fast decision-making."

**"Deployment process?"**

"GitHub Actions CI/CD. PR merge triggers build + staging deploy. Manual production trigger. Rollback via re-deploy of previous commit."

**"Tech stack choices?"**

"React + TypeScript — standard for complex frontend. React Query for API state. Framer Motion for transitions. Tailwind for styling."

**"Scale?"**

"Thousands of monthly active users, growing. Peak booking traffic on weekends. Not FAANG-scale, but real production traffic with real customer money involved."

**"How do you prioritize?"**

"PM owns roadmap. I flag technical debt. We balance new features with debt paydown in each sprint."

**For different interview angles:**

**Technical interviewer:**
- Emphasize state management approach.
- A/B testing algorithm (FNV-1a).
- React Query patterns.
- Error handling.

**Product interviewer:**
- Emphasize user flow understanding.
- Booking funnel metrics.
- A/B test results.
- UX decisions.

**Managerial interviewer:**
- Emphasize ownership.
- Cross-functional work.
- Impact metrics.
- Team collaboration.

**Hindi/Hinglish sample:**

"Mera current role Ganit Softech me Senior Software Engineer ka hai. Product ek travel-tech platform hai — users flights, stays, aur activities search aur book kar sakte hain. Main primarily React + TypeScript app ke upar kaam karta hoon.

Mera main scope end-to-end activity booking flow hai Viator API ke upar. 4 bade pieces banaye hain:
- Search results + availability (activity cards, filters, date-based lookups)
- Time-slot selection (responsive stepper, per-activity slots)
- Traveller forms + mapping (dynamic per-activity rules, traveller-to-activity binding)
- Payment stepper (orchestration, payment integration, 3DS handling)

Saath me A/B testing infrastructure banayi hai scratch se — FNV-1a hash bucketing, ExperimentProvider, useExperiment hook, aur docs taki PMs khud experiments configure kar saken.

Doosre pieces include karte hain Google Analytics event tracking (Stays, Flights, Activities funnels), flight/hotel filter UI with mobile bottom-sheet, Facebook login, Trustpilot reviews widget, Framer Motion transitions, LLM prompt test framework Zoya assistant ke liye, service-worker version cleanup, aur Brave browser Sentry patches.

Biggest lesson — state design me pehle invest karo. Complex booking flow me jaise hi state model clean kiya, UI edge cases bahut easier ho gaye handle karne me."

**Preparation checklist before interview:**

1. Rehearse 2-min version aur 5-min version.
2. Specific metrics ready rakho (conversion %, user counts).
3. Technical deep-dive examples prepare karo.
4. "If asked more about X" ke liye 2-3 sentences ready.
5. Visuals me soch — jaise flow chart, you can draw if whiteboard interview.

**Interview tip summary:**
Current project walkthrough me structure maintain karo: (1) Company + role + product briefly intro karo ("Ganit Softech me Sr. SE, travel-tech platform - flights/stays/activities, React + TypeScript app"); (2) Main scope end-to-end areas me break karo numbered list ki tarah — most important/owned area first (Activity Booking Flow Viator API ke upar: search/availability, time-slot selection, traveller forms, payment stepper); (3) Secondary ownership areas mention karo (A/B testing infrastructure - FNV-1a bucketing, ExperimentProvider, useExperiment hook, docs; GA tracking; filter UI; FB login; Trustpilot; Framer Motion; LLM test framework Zoya; service-worker cleanup; Brave Sentry patches); (4) Biggest lesson/takeaway with transferable principle ("State model pehle, UI baad me — complex booking me yahi saves time"). Specific metrics prepare karo (15% conversion improvement, thousands of MAU, 3 clients onboarded, etc.). Tailor to interviewer angle: technical deep-dive (state management, algorithms, patterns), product (user flows, funnel metrics, UX decisions), managerial (ownership, cross-functional, impact). Follow-ups ready: hardest part (state management), biggest achievement (A/B infra with metrics), what you'd do differently (integration testing earlier), team structure, deployment process, tech stack reasoning. 2-min version + 5-min version dono rehearse karo — interviewer time constraint ke hisaab se.`,
  },

  {
    question: "Explain the A/B testing infrastructure you built",
    difficulty: 'Medium',
    answer: `I built the A/B testing infrastructure from scratch in React + TypeScript. The goal was to run multiple experiments concurrently with consistent user bucketing, zero flicker on page load, and a simple API for other developers.

Key pieces:

Deterministic bucketing with FNV-1a hash — hashing (userId + experimentKey) through the FNV-1a algorithm gives a stable 32-bit number that we map into percentile buckets. The same user always lands in the same variant for the same experiment, which is essential for consistency across sessions and devices.

ExperimentProvider — a top-level React context that holds the current user id, variant assignments and exposure tracking function. It's hydrated once on app bootstrap.

useExperiment hook — the public API. A component calls useExperiment('experimentKey') and receives the variant. On first evaluation, the hook fires an exposure event to analytics so we can measure impact.

Config-driven experiments — JSON config defines experiments and their variant splits (control 50%, variant 50%) and feature gates.

No flicker — bucketing happens synchronously during render, so there's no "flash of control" before the variant mounts.

Docs — a short runbook so PMs and devs can create experiments without needing me as a bottleneck.

Follow-up work would include server-side bucketing for SSR pages, mutual exclusion between overlapping experiments, and automatic lifetime limits with stat power checks.`,
    hinglish: `A/B testing infrastructure build karna real production experience hai jo interview me unique differentiator banta hai. Yeh question technical depth aur system design check karta hai. Interview me specifically "A/B testing kaise implement kiya" aata hai.

**Background — A/B testing kya hai:**

A/B testing (ya split testing) — ek technique jahan same product ke 2 (ya more) versions different user groups ko dikhate hain, aur measure karte hain konsa version better perform karta hai.

**Classic example:**
- 50% users ko purple "Buy Now" button dikhao (control).
- 50% users ko green "Buy Now" button dikhao (variant).
- 2 weeks baad dekho — kis button ne zyada conversions diye?

**Real impact:**
- Netflix thumbnails A/B test karta hai.
- Amazon product pages A/B test karta hai.
- Google search layouts A/B test karta hai.

Business decisions data pe based hoti hain, intuition pe nahi.

**Goals of this A/B testing infrastructure:**

**Goal 1 — Consistent user bucketing:**

Same user hamesha same variant dekhe:
- Different sessions me.
- Different devices me (if logged in).
- Different days me.

Agar user purple button dekhta hai Monday, Tuesday green button dekhta hai — confusing + inconsistent data.

**Goal 2 — Zero flicker:**

User ko kabhi control variant flash nahi dikhna chahiye before showing actual variant.

**Problem (without this goal):**
- Page load → shows control (default).
- JavaScript runs → calculates variant.
- Re-renders with variant.
- User sees "flash of control" momentarily.

**Solution** — synchronous evaluation during render.

**Goal 3 — Simple dev API:**

Developers should be able to add experiments without complex setup:

\`\`\`jsx
const variant = useExperiment('button_color');
return variant === 'green' ? <GreenButton /> : <PurpleButton />;
\`\`\`

Clean, simple.

**Key pieces built:**

**Piece 1 — Deterministic bucketing with FNV-1a Hash:**

**What is FNV-1a?**

FNV (Fowler–Noll–Vo) hash function family. FNV-1a is a variant.

Properties:
- Fast.
- Good distribution (uniform).
- Deterministic (same input = same output always).
- 32-bit output.

**Why FNV-1a over others?**

- SHA-256: Secure but overkill + slow for bucketing.
- Simple modulo: Not uniform distribution.
- MD5: Overkill.
- FNV-1a: Perfect balance — fast + uniform + simple.

**Bucketing logic:**

\`\`\`js
function bucket(userId, experimentKey) {
  const hash = fnv1a(userId + ':' + experimentKey);
  return hash % 100; // Returns 0-99
}
\`\`\`

Then map 0-99 to variants based on weights:
- 0-49: Control (50%).
- 50-99: Variant (50%).

**Why hash userId + experimentKey:**

User 123:
- Experiment "button_color": hash gives bucket 23 → Control.
- Experiment "pricing_test": hash gives bucket 78 → Variant.

Different experiments → different buckets for same user. Independent experiments.

**Piece 2 — ExperimentProvider:**

Top-level React Context:

\`\`\`jsx
<ExperimentProvider userId={currentUser.id}>
  <App />
</ExperimentProvider>
\`\`\`

What it holds:
- Current user ID.
- Variant assignments for all active experiments.
- Exposure tracking function (fires analytics event when variant used).

Hydrated once on app bootstrap — no re-computation on every render.

**Piece 3 — useExperiment hook (public API):**

The developer-facing API:

\`\`\`jsx
function ProductPage() {
  const variant = useExperiment('button_color');

  return variant === 'green'
    ? <GreenBuyButton />
    : <PurpleBuyButton />;
}
\`\`\`

What happens internally:
1. Reads variant from context.
2. On first evaluation, fires exposure event to analytics ("User X was shown variant Y for experiment Z").
3. Returns variant to component.

**Piece 4 — Config-driven experiments:**

JSON configuration (easier to edit than hard-coding):

\`\`\`json
{
  "experiments": {
    "button_color": {
      "variants": [
        { "name": "control", "weight": 50 },
        { "name": "green", "weight": 50 }
      ],
      "active": true,
      "startDate": "2025-01-01",
      "endDate": "2025-02-01"
    }
  }
}
\`\`\`

Benefits:
- Non-technical people can modify.
- Version controlled.
- Easy to audit.

**Piece 5 — No flicker (synchronous bucketing):**

Problem solved:
- Bucketing happens synchronously during render.
- No async waiting.
- Variant known before UI mounts.

Implementation:
- Variants calculated on provider mount (single pass).
- Cached in context.
- Component reads from cache, no async.

**Piece 6 — Documentation (runbook):**

Developer docs:
- How to add new experiment.
- How to interpret results.
- Common patterns.

PMs can create experiments without engineering bottleneck:
1. Edit JSON config.
2. Deploy.
3. Experiment live.

**Impact:**

- Experiments launched faster.
- Non-engineering-dependent experiment creation.
- Consistent bucketing across sessions.
- No "flash of control" bugs.

**Code walkthrough — complete:**

**fnv1a function:**
\`\`\`js
function fnv1a(input) {
  let hash = 0x811c9dc5; // FNV offset basis
  for (let i = 0; i < input.length; i++) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193); // FNV prime
  }
  return hash >>> 0; // Unsigned 32-bit
}
\`\`\`

**bucket function:**
\`\`\`js
function bucket(userId, experimentKey) {
  return fnv1a(userId + ':' + experimentKey) % 100;
}
\`\`\`

**pickVariant function:**
\`\`\`js
function pickVariant(userId, experiment) {
  const b = bucket(userId, experiment.key);
  let acc = 0;
  for (const variant of experiment.variants) {
    acc += variant.weight;
    if (b < acc) return variant.name;
  }
  return experiment.variants[0].name;
}
\`\`\`

**useExperiment hook:**
\`\`\`jsx
function useExperiment(key) {
  const { variants, trackExposure } = useContext(ExperimentContext);
  const variant = variants[key];

  useEffect(() => {
    if (variant) trackExposure(key, variant);
  }, [key, variant]);

  return variant;
}
\`\`\`

**Future work (what's next):**

**1. Server-side bucketing for SSR:**

Current issue:
- SSR renders control on server.
- Client hydrates with variant.
- Hydration mismatch.

Solution:
- Compute variant on server using cookie-stored userId.
- Render correct variant immediately.

**2. Mutual exclusion between experiments:**

Problem:
- User in Experiment A (variant X).
- Also in Experiment B (variant Y).
- X + Y interaction may skew results.

Solution:
- Define mutually exclusive groups.
- User in Experiment A can't be in Experiment B.

**3. Automatic lifetime limits + statistical power checks:**

- Experiments auto-end after X days.
- Alert when sample size insufficient.
- Statistical significance checks before declaring winner.

**Common follow-up questions:**

**"Why not use existing tools like LaunchDarkly, Optimizely?"**

"Trade-offs:
- Cost — these tools are expensive.
- Simplicity — we needed basic A/B, not full feature management.
- Vendor lock-in — in-house gives us flexibility.
- Learning — building it taught the team fundamentals."

**"How do you ensure statistical significance?"**

"Currently manual — PM evaluates results after sufficient sample. Future: automated significance checks using Z-test or Chi-square."

**"What if user clears cookies?"**

"If anonymous user — they get new userId → new bucket → potentially different variant. Logged-in users maintain consistency."

**"How do you handle experiment cleanup?"**

"Experiments have endDate in config. After endDate, winning variant promoted to default, losing code removed in next sprint."

**Technical interview deep dive:**

Expect questions on:
- Hash function choice.
- Distribution uniformity.
- Why 32-bit?
- Bucket collision handling.

**Hindi/Hinglish sample:**

"A/B testing infrastructure maine scratch se banaya React + TypeScript me. 3 goals the: consistent bucketing, zero flicker, simple dev API.

Parts:

Pehla, FNV-1a hash bucketing. FNV-1a algorithm userId aur experiment key dono ko combine karke hash karta hai. 32-bit stable number deta hai jisse 0-99 bucket milta hai. Same user hamesha same variant me jaata hai — yeh essential hai consistency ke liye.

Dusra, ExperimentProvider — top-level React context jo userId, variant assignments, aur exposure tracking function hold karta hai. Once hydrated on bootstrap.

Tisra, useExperiment hook — public API. Developer bas useExperiment('key') call karta hai aur variant milta hai. First evaluation pe exposure event analytics ko jaata hai.

Chautha, config-driven JSON — experiments aur variant splits yahaan define hoti hain. PMs khud edit kar sakte hain.

Paanchwa, flicker-free — bucketing synchronously render me hoti hai, 'flash of control' nahi hoti.

Chhata, runbook documentation — PMs aur devs khud experiments configure kar sakte hain bina mujhse puche.

Future work: SSR server-side bucketing, mutual exclusion between overlapping experiments, automatic lifetime limits with statistical power checks."

**Interview tip summary:**
A/B testing infrastructure explanation me 3 goals clearly state karo: (1) Consistent bucketing (same user hamesha same variant different sessions/devices me), (2) Zero flicker (no "flash of control" before variant shows), (3) Simple dev API (developers bina complex setup experiment add kar saken). 6 parts explain karo: (1) FNV-1a hash bucketing — hash(userId + experimentKey) → 0..99 bucket → variant pick (fast + uniform distribution + deterministic, better than SHA-256 overkill ya simple modulo non-uniform); (2) ExperimentProvider — top-level React Context, userId + variants + exposure tracker, bootstrap pe hydrated once; (3) useExperiment hook — public API, variant return + first-eval pe exposure event analytics ko; (4) Config-driven JSON — experiments + variant splits + feature gates define, PMs khud edit kar sakte; (5) Flicker-free — synchronous bucketing in render pass; (6) Runbook docs — PMs/devs khud configure kar sakte without me as bottleneck. Future improvements ready: SSR server-side bucketing (hydration mismatch fix), mutual exclusion between overlapping experiments (interaction effects avoid), automatic lifetime limits + statistical power checks (significance validation). Follow-ups ready: why not LaunchDarkly/Optimizely (cost, simplicity needs, learning, flexibility), statistical significance (currently manual, future Z-test/Chi-square), cookie clearing (anonymous = new bucket, logged-in consistent), experiment cleanup (endDate → winner promoted → loser removed). Technical deep-dive expect: hash function choice reasoning, distribution uniformity, 32-bit reasoning, collision handling.`,
    example: `// FNV-1a hash → variant
function fnv1a(input) {
  let hash = 0x811c9dc5;
  for (let i = 0; i < input.length; i++) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  return hash >>> 0;
}

function bucket(userId, experimentKey) {
  return fnv1a(userId + ':' + experimentKey) % 100;
}

function pickVariant(userId, exp) {
  const b = bucket(userId, exp.key);
  let acc = 0;
  for (const v of exp.variants) {
    acc += v.weight;
    if (b < acc) return v.name;
  }
  return exp.variants[0].name;
}`,
  },

  {
    question: "EasyRewardz — Bata Club loyalty app and Zence SDK",
    difficulty: 'Medium',
    answer: `At EasyRewardz I was a React Native Developer working primarily on two things.

Bata Club loyalty web app — I built the complete web application for the Bata Club customer-facing loyalty programme. This included membership flows, offers listing, redemption, LINE messaging integration, and a set of reusable UI components for consistency across the app. API wiring and error handling were part of my scope.

Zence SDK on React Native — I enhanced the Zence event-tracking SDK to capture the end-to-end customer event journey in a React Native shopping app. This covered product view events, add-to-cart, checkout funnel events and loyalty-related events. Firebase Cloud Messaging was used for push notification campaigns triggered by the event pipeline.

Other work:
Developed Social Media Influence and Workflow Automation AI modules for the HomeShop web application.
Supported other teams in production debugging and bug fixes.

Biggest takeaway: for SDKs, the developer experience matters as much as the feature set. I spent effort on clean APIs, sensible defaults and good error messages so adopting teams could integrate quickly without opening tickets for every edge case.`,
    hinglish: `EasyRewardz ka project interview me "previous experience" demonstrate karne ke liye important hai. Loyalty programs aur SDK development dono unique experience hai. Interview me specifically "EasyRewardz me kya kaam kiya" aata hai.

**Company context:**

**EasyRewardz:**
- Loyalty rewards company (Indian).
- Clients hain big retail brands — Bata, HomeShop, etc.
- Products: loyalty web apps, SDKs for mobile integrations, analytics.

**My role**: React Native Developer.

**Two main projects:**

**Project 1 — Bata Club Loyalty Web App:**

**What is it?**
Bata Club is Bata (shoe brand) ka customer loyalty program:
- Customers join membership.
- Every purchase me points earn karte hain.
- Points redeem karke discounts/freebies milte hain.

**My scope — complete web application:**

Built the entire customer-facing web app:

**a) Membership flows:**
- Sign-up with mobile number + OTP.
- Existing member login.
- Profile management.
- Membership tier info (Silver, Gold, Platinum).

**b) Offers listing:**
- Browse available offers.
- Filter by category.
- Terms & conditions display.

**c) Redemption flow:**
- Select offer.
- Redeem with points.
- Get redemption code.
- Expiry tracking.

**d) LINE Messaging Integration:**

LINE is a popular messaging app (especially in Asia).

Integration:
- Send redemption codes via LINE.
- Customer support via LINE.
- Campaign notifications.

**e) Reusable UI Components:**

Built consistent design system:
- Buttons (primary, secondary, danger).
- Cards (offer card, membership card).
- Forms (input, select, date picker).
- Modals (confirmation, info).

**f) API wiring + error handling:**
- Axios for HTTP calls.
- Interceptors for auth tokens.
- Retry logic for failed requests.
- User-friendly error messages.

**Project 2 — Zence SDK on React Native:**

**What is Zence?**
EasyRewardz's event-tracking SDK. Shopping apps integrate it to track customer behavior.

**My scope — SDK enhancement:**

Enhanced existing SDK to capture end-to-end customer event journey in a React Native shopping app.

**Events tracked:**

**a) Product events:**
- Product view.
- Product details interaction.
- Image zoom.

**b) Cart events:**
- Add to cart.
- Remove from cart.
- Quantity update.

**c) Checkout funnel events:**
- Checkout initiated.
- Shipping address entered.
- Payment method selected.
- Order confirmed.

**d) Loyalty-related events:**
- Points earned.
- Points redeemed.
- Tier upgraded.
- Referral completed.

**e) Firebase Cloud Messaging:**

Push notifications triggered by event pipeline:
- "You left items in your cart!"
- "You've earned 100 points!"
- "Flash sale — 2 hours left!"

Campaign automation based on user behavior.

**Technical challenges solved:**

**Challenge 1 — SDK size optimization:**

Problem: SDK adds to app bundle. Client apps don't want 5MB SDK.

Solution:
- Tree-shaking.
- Lazy loading of features.
- Optional dependencies.

Final size: <500KB.

**Challenge 2 — Event batching:**

Problem: Each event = network call. 100 events = 100 calls = user data wasted + server overload.

Solution:
- Local event queue.
- Batch events every 30 seconds.
- Flush on app background.
- Retry on failure with exponential backoff.

**Challenge 3 — Clean API:**

Developer experience matters:

\`\`\`jsx
// Bad SDK:
Zence.getInstance().getTracker().trackEvent({
  eventName: 'product_view',
  eventCategory: 'ecommerce',
  eventProperties: { productId: '123', ...}
});

// Good SDK:
Zence.track('product_view', { productId: '123' });
\`\`\`

Simple, clean, intuitive.

**Challenge 4 — Error handling:**

Instead of throwing errors to client apps:

\`\`\`jsx
// Silent failure with log:
Zence.track('event', {});
// Logs warning, continues gracefully
\`\`\`

Shouldn't crash client apps.

**Project 3 — HomeShop AI Modules:**

HomeShop is another retail client.

**a) Social Media Influence Module:**

Analyzes social media data to:
- Identify influencers for brand.
- Track engagement metrics.
- Recommend collaboration opportunities.

**b) Workflow Automation AI:**

Automates repetitive tasks:
- Customer segmentation.
- Campaign suggestions.
- A/B test recommendations.

**Project 4 — Production support:**

Regular responsibility:
- Bug triage.
- Production hotfixes.
- Cross-team debugging.
- Monitoring dashboards.

**Biggest takeaway:**

"For SDKs, developer experience matters as much as feature set."

Clean APIs + sensible defaults + good error messages = fewer integration tickets.

Explanation:

Bad DX:
- Confusing method names.
- Required configuration for simple cases.
- Silent failures or cryptic errors.
- Verbose boilerplate.

Result: Adopting teams open tickets for every edge case. SDK team becomes bottleneck.

Good DX:
- Intuitive method names.
- Sensible defaults.
- Actionable error messages.
- One-line integration for common cases.

Result: Teams integrate quickly without support.

**Impact:**

- Zence SDK deployed in 5+ client apps.
- Integration time reduced from weeks to hours.
- Support tickets reduced significantly.
- Bata Club loyalty program users grew X%.

**Common follow-up questions:**

**"Why React Native?"**

"Cross-platform efficiency. One codebase for iOS + Android. For shopping apps where feature parity matters, this was cost-effective."

**"What was challenging about SDK development?"**

"Thinking like a consumer, not just author. What's intuitive for me isn't for integrating team. I had to write docs, think about naming, provide examples."

**"Event tracking scale?"**

"Thousands of events per minute across all apps. Batching + async processing kept it manageable."

**"How did you ensure data accuracy?"**

"Event schema validation at SDK level. Dropped malformed events. Server-side deduplication. Monitoring for anomalies."

**"Testing approach?"**

"Unit tests for pure functions. Integration tests with mocked network. Manual testing in sample consumer app before releases."

**Hindi/Hinglish sample:**

"EasyRewardz me main React Native Developer tha. Primarily do things pe kaam kiya:

Pehla, Bata Club loyalty web app. Complete web application banayi Bata ke customer-facing loyalty programme ke liye. Features:
- Membership flows (OTP signup, login, profile).
- Offers listing with filters.
- Redemption flow with points.
- LINE messaging integration campaigns ke liye.
- Reusable UI components for consistency.
- API wiring + error handling.

Dusra, Zence SDK React Native pe enhance kiya. Zence event-tracking SDK hai jo shopping apps me integrate hota hai. Scope:
- Product view events.
- Add-to-cart events.
- Checkout funnel events.
- Loyalty-related events (points, tier upgrades).
- Firebase Cloud Messaging for push campaigns.

Technical challenges solved:
- SDK size <500KB (tree-shaking, lazy loading).
- Event batching every 30 seconds.
- Clean API (Zence.track vs complex builder pattern).
- Silent error handling to not crash client apps.

Side projects: HomeShop web app me Social Media Influence + Workflow Automation AI modules, aur production debugging support.

Biggest takeaway: SDKs me developer experience utni hi important hai jitni feature set. Clean APIs + sensible defaults + good error messages mean adopting teams quickly integrate kar sakte without opening tickets for every edge case."

**Interview tip summary:**
EasyRewardz project explain karo 2-4 main pieces me: (1) Bata Club loyalty web app — complete customer-facing app (membership OTP flows, offers listing + filters, redemption flow with points + expiry, LINE messaging integration campaigns, reusable UI components, API wiring with Axios + interceptors + retry logic + user-friendly errors); (2) Zence SDK React Native enhance — event tracking (product view/add-to-cart/checkout funnel/loyalty events), Firebase Cloud Messaging push notifications based on event pipeline; (3) HomeShop AI modules (Social Media Influence + Workflow Automation); (4) Production support (bug triage, hotfixes, cross-team debugging). Technical challenges solved ready: SDK size optimization (<500KB via tree-shaking + lazy loading), event batching (every 30 sec + flush on background + exponential backoff retry), clean API (Zence.track vs complex builder pattern), silent error handling (don't crash client apps). Biggest takeaway: "SDK me developer experience jitni important hai utni hi feature. Clean API + defaults + good errors = less tickets" — transferable principle. Follow-ups ready: why RN (cross-platform cost-effective), SDK challenges (think like consumer not author — docs, naming, examples), event tracking scale (thousands/min + batching), data accuracy (schema validation + dedup + anomaly monitoring), testing approach (unit for pure, integration mocked network, manual in sample consumer app).`,
  },

  {
    question: "One21 Connection — Caregem healthcare app",
    difficulty: 'Medium',
    answer: `At One21 Connection I was a Senior Software Developer (Frontend) on contract, working on Caregem — a healthcare application for care coordination across patients, caregivers and providers. The stack was React on the web and React Native on mobile.

My main deliverables:

Developed the new Welcome / onboarding flow for the Caregem web app — a multi-step flow that collects user information, consent and preferences.

Built the Device Orders page for the Organization Portal, which lets organisations manage ordering of connected health devices.

Developed and integrated a video-call feature in Caregem across both web (React) and mobile (React Native). This involved integrating a WebRTC-based SDK, handling permissions (camera/mic), connection states, mute/video controls and basic in-call UI.

Supported cross-team debugging and production bug fixes.

Healthcare apps have stricter requirements around privacy and reliability — I worked with careful null handling in forms, graceful fallbacks on flaky networks, and thorough QA before releases. That discipline carried over to my later projects.`,
    hinglish: `One21 Connection ka project healthcare domain expertise aur contract work experience dikhata hai. Unique differentiator — WebRTC + healthcare compliance work. Interview me specifically "One21 Connection me kya kaam kiya" aata hai.

**Company context:**

**One21 Connection:**
- Healthcare technology company.
- B2B2C model — serves healthcare organizations which serve patients.
- Caregem — flagship product.

**My role**: Senior Software Developer (Frontend) — contract role.

**Product context — Caregem:**

**Caregem**: healthcare application for care coordination.

Three stakeholder types:
1. **Patients** — people receiving care.
2. **Caregivers** — family members, nurses helping patients.
3. **Providers** — doctors, hospitals.

**Stack**:
- React for web application.
- React Native for mobile application.

**Main deliverables:**

**Deliverable 1 — Welcome / Onboarding Flow:**

Multi-step flow collecting:

**Step 1 — Basic info:**
- Name.
- Date of birth.
- Contact info.
- Address.

**Step 2 — Medical history:**
- Current conditions.
- Allergies.
- Medications.
- Previous surgeries.

**Step 3 — Consent:**
- HIPAA consent.
- Data sharing permissions.
- Communication preferences.

**Step 4 — Preferences:**
- Language.
- Notification preferences.
- Preferred appointment times.

**Technical implementation:**
- React Hook Form for complex validation.
- Yup schema for field rules.
- Multi-step wizard pattern with progress indicator.
- Save progress to resume later.
- Null-safe handling (healthcare data often has gaps).

**Deliverable 2 — Device Orders Page:**

Organization Portal is the admin interface for healthcare organizations.

**Device Orders page** lets organizations:
- View all connected device orders.
- Filter by status (pending, shipped, delivered).
- Approve/reject requests.
- Track order lifecycle.
- Export reports.

**Connected health devices** include:
- Blood pressure monitors.
- Glucose meters.
- Pulse oximeters.
- Weight scales.

Data from these devices flows into Caregem for continuous monitoring.

**Deliverable 3 — Video Call Feature (BIGGEST):**

Built on both:
- Caregem Web (React).
- Caregem Mobile (React Native).

**Why video calling in healthcare?**
Telehealth — remote consultations between patients and providers.

**Technical details:**

**WebRTC integration:**
- WebRTC-based SDK integrated.
- Handles peer-to-peer video streams.
- Signaling server for connection establishment.

**Permissions handling:**
- Camera access request.
- Microphone access request.
- Different flows per platform (web vs mobile).
- Fallback if permissions denied.

**Connection states:**
- Connecting.
- Connected.
- Reconnecting.
- Disconnected.
- Each state has distinct UI feedback.

**Call controls:**
- Mute/unmute mic.
- Camera on/off.
- Switch camera (front/back on mobile).
- End call.
- Full-screen toggle.

**In-call UI:**
- Local video preview (picture-in-picture).
- Remote video main view.
- Participant name display.
- Call duration timer.
- Connection quality indicator.

**Challenges:**

**Challenge 1 — Cross-platform consistency:**

Same feature on web + mobile. Different APIs:
- Web: getUserMedia() + RTCPeerConnection.
- RN: react-native-webrtc library.

Solution: Abstracted business logic, platform-specific implementation layers.

**Challenge 2 — Network issues:**

Healthcare appointments can't drop:
- Auto-reconnect on network loss.
- Lower bitrate fallback.
- Audio-only mode for very poor networks.

**Challenge 3 — Privacy:**

Video streams are PHI (Protected Health Information):
- Encryption in transit.
- No recording without explicit consent.
- Audit logs for all calls.

**Deliverable 4 — Cross-team production support:**

Regular work:
- Debugging across React + React Native teams.
- Production bug fixes.
- Deploy support.

**Healthcare context — unique considerations:**

**1. Privacy (HIPAA compliance):**
- Patient data handling.
- Audit trails.
- Access controls.
- Consent flows.

**2. Reliability:**
- Healthcare apps can't fail silently.
- Errors must be clear and actionable.
- Graceful degradation on network issues.
- Offline-first where possible.

**3. Null handling:**
- Medical data often incomplete.
- Forms must handle missing fields gracefully.
- Default values can be dangerous (don't auto-populate blood type).

**4. Testing:**
- Thorough QA before releases.
- Edge cases critical (incorrect dose could harm).
- Multiple device testing.

**Transferable discipline:**

The strict discipline from healthcare carried forward:
- Null-safe forms (habit now in all projects).
- Poor-network fallbacks (default thinking).
- Strong QA (standard expectation).

**Common follow-up questions:**

**"Why contract role?"**

"At that stage of career, I wanted exposure to healthcare domain. Contract role gave me deep involvement without long commitment. Also allowed me to work on multiple projects in parallel."

**"WebRTC challenges?"**

"Biggest challenge was debugging — when calls fail, there are 10 possible reasons (network, firewall, codec, permissions, browser version). I built detailed logging to narrow down issues quickly."

**"HIPAA compliance?"**

"I wasn't the compliance owner, but followed guidelines:
- No console.log of PHI.
- Secure transport (HTTPS, WSS).
- Session timeouts.
- Audit logs for sensitive actions."

**"Scale of video calls?"**

"Point-to-point calls — not multi-party conferencing. Hundreds of calls daily across the platform."

**"How did you handle bugs in production?"**

"Sentry for error tracking. For video calls, specific metrics (connection time, drop rate). Weekly bug review with product team."

**"What would you do differently?"**

"Automated testing for video flows. Manual QA caught most issues but automated end-to-end would have been better."

**Hindi/Hinglish sample:**

"One21 Connection me main Senior Software Developer (Frontend) tha, contract pe. Caregem pe kaam kiya — healthcare coordination app jo patients, caregivers, aur providers ko connect karta hai. Stack React web + React Native mobile.

Mere main deliverables:

Pehla, Welcome / onboarding flow web app ke liye — multi-step flow jo user info, medical history, HIPAA consent, aur preferences collect karta hai. React Hook Form + Yup validation use kiya, save progress feature, null-safe handling healthcare data gaps ke liye.

Dusra, Organization Portal ka Device Orders page banaya. Organizations connected health devices (BP monitors, glucose meters) ka ordering manage kar sakte hain — view, filter, approve, track lifecycle, export reports.

Tisra, aur biggest — video-call feature Caregem me both platforms pe (web React + mobile React Native). WebRTC-based SDK integrate kiya. Scope me tha:
- Camera/mic permissions handling.
- Connection states (connecting/connected/reconnecting/disconnected).
- Call controls (mute/video toggle/switch camera/end call).
- In-call UI (local PiP, remote main, duration timer, quality indicator).
- Cross-platform consistency.
- Network fallbacks (lower bitrate, audio-only).

Chautha, cross-team production debugging support.

Healthcare context: privacy + reliability high priority. Null-safe forms, poor-network fallbacks, strong QA before releases — yeh discipline mere later projects me bahut kaam aayi."

**Interview tip summary:**
One21 Connection project explain karo 4 deliverables me: (1) Welcome/onboarding flow web app — multi-step info + medical history + HIPAA consent + preferences (React Hook Form + Yup + save progress + null-safe handling); (2) Organization Portal Device Orders page — healthcare device ordering management (view/filter/approve/track/export); (3) Video-call feature web + mobile BOTH — WebRTC SDK integration (camera/mic permissions, connection states, mute/video controls, basic in-call UI, cross-platform consistency challenges); (4) Cross-team production debugging support. Healthcare context emphasize karo: HIPAA compliance (no PHI console logs, secure transport, audit logs), reliability (no silent failures, clear errors, graceful degradation), null handling (medical data gaps, no dangerous defaults like auto-populated blood type), strong QA (dose errors could harm). Transferable discipline: null-safe forms, poor-network fallbacks, strong QA culture — yeh habits later projects me kaam aaye. Contract role reasoning: exposure to healthcare domain + flexibility + multiple projects parallel. Follow-ups ready: WebRTC challenges (debugging — 10 possible failure reasons, detailed logging), HIPAA compliance scope (followed guidelines not owner), scale (point-to-point hundreds daily not multi-party), what you'd do differently (automated video flow testing).`,
  },

  {
    question: "Clayfin — Overseas banking (Arab National Bank, Nayifat, Burgan Bank)",
    difficulty: 'Medium',
    answer: `At Clayfin Technologies I worked on international banking applications for three overseas clients. The work was spread across web (React) and React Native mobile apps for each client.

Arab National Bank (web banking):
Developed Manage Templates and Advertisement modules.

Nayifat Finance (React Native app):
Built Loan Calculator, Loan Repayment, Apply for Deposit (FD), Account Details and Account Statement modules.

Burgan Bank (web + mobile):
Delivered Language Switch, Transaction Category, Transaction Limit, Currency Converter and FX Rates modules.

Across projects I also built a reusable component library — dynamic forms, cards, accordions, progress bars, filters and charts — that was adopted across all three banking products. This cut down development time dramatically for the whole team and became a template for new client onboarding.

I also owned a lot of production bug fixes and cross-team debugging on live overseas products — which taught me how to debug across timezones with limited reproduction info.

Key lessons:
Banking apps are very "schema-driven" — a strong reusable form system paid off.
Internationalisation (Arabic RTL, language switching, currency formatting) adds many edge cases; we solved them at the design-system level, not per-screen.
Very high bar on reliability and precise number formatting — dates, amounts, locales, FX rates must be exact.`,
    hinglish: `Clayfin Technologies project interview me multi-client enterprise work experience + banking domain expertise dikhata hai. Banking apps high reliability aur complex features ke liye famous hain. Interview me specifically "Clayfin me kya kaam kiya" aata hai.

**Company context:**

**Clayfin Technologies:**
- Indian tech company.
- Specializes in financial services software.
- Clients worldwide — especially Middle East.
- Internal reusable banking platform.

**My role**: Software Developer (Frontend) — permanent.

**Why Clayfin was unique experience:**

Three different international clients, each with:
- Their own regulations.
- Their own languages (Arabic RTL).
- Their own currency (SAR, KWD, AED).
- Their own banking norms.

**Client 1 — Arab National Bank (Saudi Arabia):**

**Context**: Major Saudi bank, web banking portal.

**My modules:**

**a) Manage Templates module:**

Users create templates for recurring transactions:
- Pay utility bill template.
- Transfer to family template.
- Save as draft.

Features:
- Create/edit/delete templates.
- Template categorization.
- Share templates across accounts.

**b) Advertisement module:**

Internal banking promotional content:
- Admin creates ads.
- Ads shown to customers based on segments.
- Schedule ads (start/end dates).
- Track impressions.

**Client 2 — Nayifat Finance (Saudi Arabia):**

**Context**: Finance company, React Native mobile app.

**My modules:**

**a) Loan Calculator:**

- EMI calculation based on amount, tenure, interest rate.
- Live update as user changes inputs.
- Amortization schedule display.
- Compare different loan terms.

**b) Loan Repayment:**

- View outstanding loans.
- Make payments (full/partial).
- View repayment schedule.
- Download statements.

**c) Apply for Fixed Deposit (FD):**

- Multi-step form.
- Tenure selection.
- Interest rate display.
- Auto-renewal option.
- Receipt generation.

**d) Account Details:**

- Account overview.
- Balance.
- Account type details.
- Linked services.

**e) Account Statement:**

- Date range selection.
- Transaction list.
- Filter by type.
- Export PDF/Excel.

**Client 3 — Burgan Bank (Kuwait):**

**Context**: Kuwait-based bank, both web AND mobile.

**My modules:**

**a) Language Switch:**

- English + Arabic support.
- Full RTL (right-to-left) layout for Arabic.
- Persistent user preference.
- All text translated.

**b) Transaction Category:**

- Categorize transactions (food, entertainment, bills).
- Auto-categorization with ML suggestions.
- Custom category creation.

**c) Transaction Limit:**

- Set daily/monthly limits.
- Alert when near limit.
- Different limits per transaction type.

**d) Currency Converter:**

- Real-time conversion between currencies.
- Favorites.
- Historical rates.

**e) FX Rates:**

- Live foreign exchange rates.
- Multiple currencies.
- Trend charts.
- Rate alerts.

**Reusable component library (BIGGEST contribution):**

Built a shared design system adopted across ALL three projects.

**Components built:**

**1. Dynamic forms:**
Schema-driven forms:
- JSON schema → auto-generated form.
- Common inputs (text, number, select, date).
- Validation built-in.
- i18n support.

**2. Cards:**
Reusable card component:
- Account cards.
- Product cards.
- Info cards.
- Various styles.

**3. Accordions:**
Collapsible sections:
- FAQ.
- Detail sections.
- Navigation.

**4. Progress bars:**
- Loan progress.
- Savings goals.
- Multi-step forms.
- Linear + circular.

**5. Filters:**
Reusable filter UI:
- Date range.
- Amount range.
- Category multi-select.
- Mobile-friendly bottom-sheet pattern.

**6. Charts:**
Financial data visualization:
- Line charts (trends).
- Bar charts (categories).
- Pie charts (distribution).
- RTL-aware.

**Impact:**

- Development time dramatically reduced for new client onboarding.
- Consistent UI across products.
- Template for future banking clients.
- Fewer bugs (tested components reused).

**Production bug fixes + cross-team debugging:**

Regular responsibility:
- Fix bugs on LIVE international products.
- Debug across timezones (limited reproduction info).
- Handle customer complaints via support tickets.

**Learning from timezone challenges:**

Saudi/Kuwait is ahead of India time:
- Issue logged morning (there) = my evening (India).
- My response = their night = next day for them.
- 24-48 hour feedback cycle.

Mitigation:
- Detailed written responses.
- Asynchronous video walkthroughs.
- Comprehensive logs upfront.

**Key lessons:**

**Lesson 1 — Banking apps are schema-driven:**

Every form, every table, every detail — defined by schema.

Strong reusable form system is HUGE payback.

Example: New loan product launch requires:
- Without framework: 2 weeks (build form, validate, save, display).
- With framework: 2 days (define schema, deploy).

**Lesson 2 — Internationalization at design-system level:**

NOT per-screen:

Per-screen i18n:
- Every component has to handle RTL.
- Every chart has to flip.
- Every number has to format.

Design-system i18n:
- Components auto-handle RTL.
- Number formatting utility.
- Currency formatting utility.
- Date formatting utility.
- Just use them, forget the details.

**Lesson 3 — Numbers + locales + FX precision:**

Banking requires EXACT numbers:
- Floating point errors? Lost money.
- Currency rounding? Reconciliation nightmares.
- FX rate display? Trust lost.

Discipline:
- Use decimal.js for amounts (not JavaScript Number).
- Specific currency format per locale.
- FX rates to 4+ decimal places.
- Timezone-aware date display.

**Common follow-up questions:**

**"Why banking?"**

"High bar on reliability. Real money involved. Every edge case matters. Great engineering discipline training ground."

**"Challenges with RTL?"**

"RTL isn't just text direction. Icons flip, charts flip, animations flip, scroll direction changes. Design system handles this, but took time to perfect."

**"Multi-client codebase?"**

"Shared library + client-specific apps. Config-driven to accommodate different branding/features. Code reuse maximized without compromising client needs."

**"Testing banking apps?"**

"Critical. Unit tests for all financial calculations. Integration tests for flows. Manual QA with specific scenarios (edge amounts, boundary conditions). Final sign-off before release."

**"Compliance?"**

"Followed compliance guidelines but wasn't primary owner. Specific areas like PCI-DSS, local banking regulations were handled by security team."

**"Scale?"**

"Thousands of concurrent users per client. Our apps were customer-facing banking portals — real production traffic."

**Hindi/Hinglish sample:**

"Clayfin Technologies me main Software Developer (Frontend) tha. Mera scope tha overseas banking applications 3 international clients ke liye. React web + React Native mobile dono pe kaam kiya.

Clients aur mere modules:

Pehla, Arab National Bank (web banking): Manage Templates aur Advertisement modules develop kiye.

Dusra, Nayifat Finance (React Native app): Loan Calculator, Loan Repayment, Apply for Deposit (FD), Account Details aur Account Statement modules banaye.

Tisra, Burgan Bank (web + mobile dono): Language Switch, Transaction Category, Transaction Limit, Currency Converter, FX Rates modules deliver kiye.

Saath me, maine reusable component library banayi — dynamic forms, cards, accordions, progress bars, filters, aur charts. Teeno projects me adopt hui. Dev time dramatically kam ho gaya aur new client onboarding ka template ban gayi.

Production bug fixes + cross-team debugging bhi owned kiye. International products pe live tha — isse main debug karna seekha across timezones with limited reproduction info.

Key lessons:
- Banking apps schema-driven hote hain — reusable form system payback big.
- Internationalisation (Arabic RTL, language switching, currency formatting) design-system level pe fix karna better than per-screen.
- Reliability + precise number formatting ka high bar — dates, amounts, locales, FX rates exact hone chahiye. Yeh discipline yahin seekhi."

**Interview tip summary:**
Clayfin project explain karo structured way me: (1) Company context — overseas banking, 3 international clients Middle East ka, React web + React Native mobile dono stack; (2) Client 1 Arab National Bank (web): Manage Templates + Advertisement modules; (3) Client 2 Nayifat Finance (RN app): Loan Calculator + Loan Repayment + Fixed Deposit + Account Details + Account Statement modules; (4) Client 3 Burgan Bank (web + mobile): Language Switch + Transaction Category + Transaction Limit + Currency Converter + FX Rates modules; (5) Reusable component library BIGGEST contribution — dynamic forms + cards + accordions + progress bars + filters + charts (schema-driven forms, RTL-aware charts, i18n-ready), teeno projects me adopted, dev time dramatically reduced; (6) Production bug fixes + cross-timezone debugging. Key lessons extract karo: (a) Banking apps schema-driven — reusable form system = huge payback (new product 2 weeks → 2 days); (b) i18n at design-system level — not per-screen (components auto-handle RTL, utilities for number/currency/date formatting); (c) Numbers + locales + FX precision — decimal.js for amounts (not JS Number), specific currency formatting per locale, FX rates to 4+ decimals, timezone-aware dates. Follow-ups ready: why banking (high reliability bar, great discipline), RTL challenges (icons/charts/animations/scroll all flip, design-system handles), multi-client codebase (shared library + client-specific apps + config-driven), testing (unit for calculations, integration for flows, manual QA edge cases, final signoff), compliance (followed guidelines, specific areas handled by security team).`,
  },

  {
    question: "FabAlley Clone — Masai School project",
    difficulty: 'Medium',
    answer: `FabAlley Clone was one of my team projects during the Masai School full-stack program. It's a women's clothing e-commerce clone built in React with a Node + Express + MongoDB backend.

Features we built:
Sign-in / sign-up with authentication.
Product listing with filters (category, size, price, brand) and search.
Wishlist and cart.
Dynamic checkout flow.

My specific contributions:
Built the authentication integration and the overall navigation bar.
Implemented filter and search features for the product listing.
Integrated the REST APIs for product data.

It was my first real team project with Git-based collaboration and a classic MERN stack, so I learned how to split work across a team, handle merge conflicts, and align on API contracts. We got the project done within the deadline and received good feedback from the mentors.

Looking back, if I did it today I'd use React Query for server state, TypeScript throughout, and a design-system approach for the components — none of which I had exposure to as a beginner then.`,
    hinglish: `FabAlley Clone project aapke learning journey aur team collaboration skills dikhata hai. Fresher ya early career candidates ke liye specially relevant. Interview me specifically "Apna academic project batao" ya "Team project ka example" aata hai.

**Context — Masai School:**

**Masai School:**
- Indian full-stack coding bootcamp.
- Free, income-share agreement model.
- Intensive 6-month program.
- Hands-on projects.

**Project constraints:**
- 5-6 day sprint typical.
- Team of 4-5 people.
- Real-world style collaboration.
- Zero-to-deployed goal.

**Project — FabAlley Clone:**

**FabAlley** = Indian online women's clothing retailer.

Our clone replicated:
- Browsing experience.
- Shopping cart.
- Authentication.
- Checkout flow.

**Stack chosen:**

- **Frontend**: React.
- **Backend**: Node.js + Express.
- **Database**: MongoDB.

Classic MERN stack — standard beginner-friendly.

**Features we built (team scope):**

**1. Authentication:**
- Sign-up with email + password.
- Sign-in with JWT tokens.
- Protected routes for logged-in users.

**2. Product listing:**
- Grid display of products.
- Infinite scroll / pagination.
- Product thumbnails.
- Price display.

**3. Filters:**
- Category (dresses, tops, bottoms).
- Size (S, M, L, XL).
- Price range.
- Brand.

**4. Search:**
- Text search across product names.
- Debounced input.

**5. Wishlist:**
- Save favorites.
- Persist across sessions.
- Quick "add to cart" from wishlist.

**6. Cart:**
- Add/remove items.
- Quantity adjustment.
- Price calculation.

**7. Dynamic checkout flow:**
- Shipping address form.
- Payment method selection (dummy).
- Order confirmation.

**My specific contributions:**

**a) Authentication integration:**

Built:
- Sign-up form with validation.
- Sign-in form.
- JWT token storage (localStorage).
- Protected route component.
- Logout functionality.

Challenge: Token expiration handling.

Solution: Refresh token logic (simplified).

**b) Overall navigation bar:**

Built:
- Logo + brand name.
- Category links.
- Search bar.
- User menu (login/signup or profile).
- Cart icon with count badge.
- Mobile hamburger menu.

Responsive design across screen sizes.

**c) Filter and search features:**

Product listing enhancements:
- Filter UI (sidebar on desktop, modal on mobile).
- Multi-select filters.
- Search bar with debounce.
- "No results" empty state.
- Clear filters button.

**d) REST API integration:**

Product data flow:
- Fetch products from backend.
- Pass filters/search as query params.
- Handle loading states.
- Error handling with retry.

**Team collaboration experience:**

**Git workflow:**
- Feature branches per task.
- Pull requests for review.
- Merge conflicts resolution.

**First time learning:**
- Rebase vs merge.
- Resolving merge conflicts.
- Code review process.
- Pair programming.

**API contracts alignment:**
- Agreed on request/response shapes upfront.
- Updated README when changes.
- Postman collection shared.

**Challenges:**

**Challenge 1 — Merge conflicts:**

Multiple people editing same file (navbar, routing).

Solution:
- Smaller PRs.
- Frequent syncing with main branch.
- Clear ownership per feature.

**Challenge 2 — API contract changes:**

Backend changed payload structure without telling frontend. Our app broke.

Learning: Always communicate schema changes. Use documentation.

**Challenge 3 — Design decisions:**

5 people, 5 opinions.

Solution:
- Team lead made final calls.
- Document decisions.
- Move on quickly.

**Impact:**

- Shipped within deadline.
- Good feedback from mentors.
- Portfolio project.
- First real teamwork experience.

**Retrospective — if I did this today:**

**1. React Query for server state:**

Then: Used useState + useEffect for every API call. Lots of boilerplate.

Now: React Query would handle:
- Caching (no re-fetch on every mount).
- Loading states automatically.
- Error states automatically.
- Background refetching.
- Deduplication.

Dramatically less code.

**2. TypeScript throughout:**

Then: JavaScript, lots of runtime bugs.

Now: TypeScript would catch:
- Missing props.
- Wrong types.
- API response mismatches at build time.

**3. Design-system approach:**

Then: Each component styled individually. Inconsistency across pages.

Now: Shared design tokens + component library:
- Buttons consistent.
- Spacing consistent.
- Colors consistent.
- Faster development.

**4. Modern state management:**

Then: Redux with boilerplate everywhere.

Now: Zustand for simpler state, Context for simple cases.

**5. Better testing:**

Then: Zero tests.

Now: Unit tests for utilities, component tests for UI, E2E for critical flows.

**6. Proper backend separation:**

Then: Tight coupling between frontend and backend.

Now: Clear API contracts, OpenAPI spec, mocking for development.

**Common follow-up questions:**

**"Why MERN stack?"**

"Standard choice for bootcamp. Full-stack JS keeps context-switching minimal. Good ecosystem for beginners."

**"Team dynamics?"**

"5 people — 2 frontend, 2 backend, 1 full-stack. Daily standups. Smooth collaboration after initial friction."

**"Hardest part?"**

"Integration day. Frontend + backend finally connected. Many small issues surfaced. Spent entire day debugging."

**"What did you learn about yourself?"**

"That I prefer frontend work. Also that I enjoy code review — explaining decisions to others clarifies my own thinking."

**"How was deployment?"**

"Netlify for frontend, Heroku for backend. Simple setup. Learned about environment variables, build processes."

**"Did the project continue?"**

"No — it was a learning project. But I kept the repo for portfolio. Later interviewers asked about it."

**Impact on career:**

- First portfolio project.
- Demonstrated MERN capability.
- Showed team collaboration.
- Got interviews for junior roles.

**Hindi/Hinglish sample:**

"FabAlley Clone mera team project tha Masai School me. Women's clothing e-commerce clone banaya React + Node.js + Express + MongoDB se.

Features we built:
- Sign-in / sign-up with authentication.
- Product listing with filters (category, size, price, brand) aur search.
- Wishlist aur cart.
- Dynamic checkout flow.

Mere specific contributions:
- Authentication integration + overall navigation bar.
- Filter aur search features product listing ke liye.
- REST API integration for product data.

Yeh mera pehla real team project tha Git-based collaboration ke saath aur classic MERN stack. Maine seekha:
- Team me work split karna.
- Merge conflicts handle karna.
- API contracts align karna.
- Code review process.

Project deadline me complete hua, mentors se good feedback mila.

Agar aaj same project banaata to:
- React Query use karta server state ke liye.
- TypeScript throughout.
- Design-system approach for components.
- Proper testing.
- Zustand/Context modern state management.

Yeh sab exposure mujhe beginner stage pe nahi tha."

**Interview tip summary:**
Academic/team project explain karo honestly without overselling: (1) Context — bootcamp/academic project (Masai School), team size (5 people), timeline (5-6 day sprint), classic MERN stack (React + Node + Express + MongoDB); (2) Features built as team — authentication, product listing + filters + search, wishlist + cart, checkout flow; (3) Specific YOUR contributions clearly separated — "my scope was auth integration + navbar + filters + search + REST API integration for products"; (4) Team collaboration learnings — Git workflow (branches + PRs + merge conflicts), API contracts alignment, code review process, pair programming; (5) Challenges faced — merge conflicts (smaller PRs + frequent sync solve), API contract changes (communication + docs), design disagreements (team lead decides + document + move on); (6) Honest retrospective "if I did this today" — shows growth awareness: React Query for server state (less boilerplate vs useState+useEffect), TypeScript throughout (catch runtime bugs at build time), design-system approach (consistency), modern state management (Zustand/Context vs Redux boilerplate), proper testing (unit + component + E2E), clear API contracts with OpenAPI. Impact: portfolio project, demonstrated MERN capability, team collaboration proof, first real teamwork experience. Follow-ups ready: why MERN (bootcamp standard, full-stack JS minimizes context-switching), team dynamics (frontend/backend split), hardest part (integration day), what learned about self (frontend preference, enjoy code review).`,
  },

  {
    question: "MonkeyBaat — React Native chat app (Firebase)",
    difficulty: 'Medium',
    answer: `MonkeyBaat was a WhatsApp-style chat application I built with React Native and Firebase. It was a learning project but exercised a complete real-time stack.

Features:
Sign-in / sign-up using Firebase Authentication.
Universal and personal (1-1) chat rooms with real-time messaging.
Image sharing — pick from device, upload to Firebase Storage, display in chat.
User profiles with avatars and basic info.

Key implementation points:
Real-time messaging via Firebase Realtime Database — messages are a child of chat room id, ordered by server timestamp.
Image upload path — pick with ImagePicker, upload to Firebase Storage, and persist only the URL in the database.
Keyboard handling and chat list auto-scroll on new messages.
Graceful offline behaviour so UI didn't lock up on flaky networks.

Challenges:
Authentication setup on Firebase for both email/password and persistence took time to get right.
Managing universal vs personal chat rooms with proper permissions.
Designing a responsive, intuitive chat UI that works across Android screen sizes.

Looking back, the two things I'd change today: switch to Firestore for better pagination semantics than Realtime Database, and use a chat UI library like react-native-gifted-chat to avoid reinventing the message bubble.`,
    hinglish: `MonkeyBaat project React Native experience + Firebase real-time systems knowledge dikhata hai. Learning project ko bhi interview me professionally present karna important hai. Interview me specifically "React Native me kuch banaya hai?" ya "Real-time features kaise implement karte ho" aata hai.

**Project type:**

- Personal learning project.
- WhatsApp-style chat application.
- React Native + Firebase.
- Real-time messaging exercise.

**Why this project:**

To exercise:
- Real-time data sync.
- Media uploads.
- Authentication.
- Complex UI states (keyboard, scroll).

Chat apps = microcosm of modern app development.

**Features built:**

**1. Authentication (Firebase Auth):**

- Sign-up with email + password.
- Sign-in with persistence (stay logged in across app restarts).
- Logout.
- Password reset (via email link).

Firebase Auth benefits:
- No backend setup needed.
- Security handled.
- Multi-provider support.

**2. Universal chat rooms:**

- Public rooms for everyone.
- Join without invitation.
- Topic-based rooms.

**3. Personal (1-1) chat rooms:**

- Direct messaging between two users.
- Unique room ID generated.
- Only two participants see messages.

**4. Real-time messaging:**

Firebase Realtime Database:
- Messages sync across devices instantly.
- WebSocket-based under the hood.
- Automatic reconnection.

**5. Image sharing:**

- Pick image from device gallery.
- Upload to Firebase Storage.
- Display in chat.

**6. User profiles:**

- Avatar (optional).
- Display name.
- Status message.
- Last seen.

**Key implementation points:**

**Real-time messaging via Firebase Realtime Database:**

**Data structure:**

\`\`\`
{
  "chatRooms": {
    "room123": {
      "name": "General Chat",
      "messages": {
        "msg1": {
          "senderId": "user456",
          "text": "Hello!",
          "timestamp": 1699900000000
        }
      }
    }
  }
}
\`\`\`

Messages stored as children of chat room ID.

**Listening to messages:**

\`\`\`jsx
useEffect(() => {
  const ref = database().ref(\`/chatRooms/\${roomId}/messages\`);
  const listener = ref.orderByChild('timestamp').on('value', (snapshot) => {
    setMessages(snapshotToArray(snapshot));
  });
  return () => ref.off('value', listener);
}, [roomId]);
\`\`\`

- Real-time listener.
- Ordered by server timestamp.
- Cleanup on unmount.

**Sending message:**

\`\`\`jsx
async function sendMessage(text) {
  await database().ref(\`/chatRooms/\${roomId}/messages\`).push({
    senderId: currentUser.uid,
    text,
    timestamp: database.ServerValue.TIMESTAMP
  });
}
\`\`\`

Server timestamp ensures consistent ordering across devices.

**Image upload flow:**

**Step 1 — Pick image:**

Use ImagePicker library:

\`\`\`jsx
const result = await launchImageLibrary({
  mediaType: 'photo',
  quality: 0.7
});
\`\`\`

Quality 0.7 = compressed but visually fine, reduces upload size.

**Step 2 — Upload to Firebase Storage:**

\`\`\`jsx
async function uploadImage(uri) {
  const filename = \`\${Date.now()}.jpg\`;
  const ref = storage().ref(\`/chat-images/\${filename}\`);
  await ref.putFile(uri);
  return await ref.getDownloadURL();
}
\`\`\`

**Step 3 — Persist URL in database:**

Only URL stored in Realtime Database (not image data):
- Database stays light.
- Fast message loading.
- Image loaded on-demand.

**Message with image:**

\`\`\`json
{
  "senderId": "user456",
  "text": "",
  "imageUrl": "https://firebasestorage.googleapis.com/.../image.jpg",
  "timestamp": 1699900000000
}
\`\`\`

**UI challenges solved:**

**1. Keyboard handling:**

iOS keyboard pushes content up. Android overlays.

Solution:
- KeyboardAvoidingView.
- Different behavior per platform.
- Scroll to bottom when keyboard shows.

**2. Chat auto-scroll on new message:**

ScrollView/FlatList needs manual scroll:

\`\`\`jsx
const listRef = useRef();

useEffect(() => {
  if (messages.length > 0) {
    listRef.current?.scrollToEnd({ animated: true });
  }
}, [messages.length]);
\`\`\`

**3. Graceful offline behavior:**

Firebase Realtime DB has offline support:
- Writes queued when offline.
- Synced when back online.
- UI doesn't lock up.

**Challenges faced:**

**Challenge 1 — Authentication setup:**

First time with Firebase Auth. Took time to understand:
- Project setup in Firebase Console.
- SHA-1 fingerprint for Android.
- GoogleService-Info.plist for iOS.
- Persistence configuration.

**Challenge 2 — Chat room permissions:**

Universal room: everyone reads/writes.

Personal room: only 2 users.

Solution — Firebase Security Rules:

\`\`\`
{
  "rules": {
    "chatRooms": {
      "$roomId": {
        ".read": "auth != null && (root.child('rooms/'+$roomId+'/type').val() == 'universal' || root.child('rooms/'+$roomId+'/participants/'+auth.uid).exists())",
        ".write": "auth != null && (root.child('rooms/'+$roomId+'/type').val() == 'universal' || root.child('rooms/'+$roomId+'/participants/'+auth.uid).exists())"
      }
    }
  }
}
\`\`\`

Secure at database level, not just UI level.

**Challenge 3 — Responsive chat UI:**

Different Android screen sizes:
- Small phones (5 inch).
- Large phones (6.7 inch).
- Tablets.

Message bubbles must look good on all.

Solution:
- Flexbox for responsive layout.
- Max width constraints.
- Proper padding scaling.

**Retrospective — if built today:**

**1. Firestore vs Realtime Database:**

Realtime DB:
- Flat data structure (queries get complex).
- Simple pagination (loading older messages hard).

Firestore:
- Document-based (better for messages).
- Built-in pagination with cursors.
- Better complex queries.
- More scalable.

**2. react-native-gifted-chat:**

I built message bubbles from scratch. Complex UI.

Library handles:
- Message bubbles (sent/received styles).
- Avatar display.
- Timestamps grouping.
- System messages.
- Input bar.
- Typing indicators.

Would save weeks.

**3. Message features to add:**

- Typing indicators.
- Read receipts.
- Reply to specific message.
- Delete/edit messages.
- Reactions (emojis).
- Voice notes.
- Video sharing.

**Common follow-up questions:**

**"Why Firebase?"**

"Fastest way to real-time app without backend setup. Handles auth, DB, storage, push — all integrated. Perfect for learning projects."

**"Scale considerations?"**

"For this project, no scale needs. For production app:
- Firestore for better scale.
- Paginated message loading.
- Image CDN.
- Message archival strategy."

**"Security concerns?"**

"Firebase Security Rules at database level. Never rely on client-side filtering. Validated user permissions before any read/write."

**"Testing?"**

"Minimal testing for this project. For production:
- Unit tests for utilities.
- Integration tests with Firebase emulator.
- Manual testing on multiple devices."

**"What did you learn?"**

"Real-time systems require different thinking:
- Event-driven, not request-response.
- Offline-first mindset.
- Consistent server-side timestamps.
- Efficient data structure for queries."

**Hindi/Hinglish sample:**

"MonkeyBaat mera personal learning project tha — WhatsApp-style chat app React Native + Firebase se.

Features:
- Firebase Authentication (sign-in / sign-up).
- Universal + personal 1-1 chat rooms real-time messaging ke saath.
- Image sharing via Firebase Storage.
- User profiles.

Implementation:
- Messages Firebase Realtime Database me store hoti hain chat room ID ke child ki tarah, server timestamp se ordered.
- Image flow: ImagePicker → Firebase Storage → sirf URL database me store.
- Keyboard handling + auto-scroll on new messages.
- Flaky network ke liye graceful offline behavior (Firebase offline support se).

Challenges:
- Firebase Auth setup pehli baar — SHA-1, GoogleService configs.
- Chat room permissions — Firebase Security Rules use kiye database level pe.
- Responsive chat UI across Android screen sizes.

Agar aaj same banaata to:
- Firestore use karta instead of Realtime DB (better pagination, document-based for messages).
- react-native-gifted-chat library use karta ready-made message bubbles ke liye.
- Features add karta — typing indicators, read receipts, reactions."

**Interview tip summary:**
MonkeyBaat chat project explain karo structure me: (1) Project type (learning project — WhatsApp-style, React Native + Firebase); (2) Features built — Firebase Auth (sign-in/sign-up with persistence), universal + personal 1-1 chat rooms, real-time messaging Firebase Realtime DB se, image sharing Firebase Storage se, user profiles with avatars; (3) Implementation points — messages store as children of chat room ID with server timestamp ordering, image flow (ImagePicker → Storage → sirf URL in DB), keyboard handling KeyboardAvoidingView platform-specific, chat auto-scroll on new messages with useRef + scrollToEnd, graceful offline behavior Firebase ke built-in offline support se; (4) Challenges faced — Firebase Auth first-time setup (SHA-1 fingerprint, GoogleService configs, persistence), chat room permissions (Firebase Security Rules at database level not UI level), responsive chat UI across Android screen sizes (Flexbox + max width constraints); (5) Honest retrospective — Firestore vs Realtime DB (document-based, better pagination with cursors, more scalable), react-native-gifted-chat library (saves weeks on message bubbles/avatars/timestamps/input bar/typing indicators), features to add (typing indicators, read receipts, replies, reactions, voice notes). Learnings: real-time systems different thinking (event-driven not request-response, offline-first mindset, server-side timestamps, efficient data structure for queries). Why Firebase explanation: fastest way to real-time app without backend setup, integrated auth/DB/storage/push, perfect for learning. Follow-ups ready: scale considerations (Firestore, pagination, CDN, archival), security (Firebase Rules at DB level, never client-side filtering), testing (minimal for learning, production needs emulator integration tests).`,
  },

  {
    question: "Nordstrom Clone — Shopping web app (vanilla stack)",
    difficulty: 'Medium',
    answer: `Nordstrom Clone was a shopping web app I built using vanilla HTML, CSS, JavaScript and LocalStorage during the Masai program — before I had React in my toolkit.

My contributions:
Built the Add-to-Cart, checkout and payment pages.
Designed the data schema and the REST API behind those pages.
Managed persistent cart data via LocalStorage so items survived reloads.

The project taught me a lot of fundamentals: event delegation for dynamic cart rows, DOM manipulation, debouncing search input, and basic UX concerns like disabled states and loading indicators — all without a framework.

In retrospect, doing this in vanilla JS first made me appreciate what React abstracts away. Managing manual DOM updates, class toggles and state sync between unrelated DOM pieces was error-prone, and that's exactly the problem React's reactivity model solves.`,
    hinglish: `Nordstrom Clone vanilla JS project aapke JavaScript fundamentals aur React ke andar ka understanding dikhata hai. Interview me specifically "Framework ke bina kya banaya" ya "Vanilla JS experience" aata hai.

**Context — Masai School pre-React:**

Masai School ke curriculum me pehla project vanilla JS pe tha React introduce hone se pehle.

**Rationale**:
- Fundamentals strong banane ke liye.
- DOM manipulation samajhne ke liye.
- Framework ki magic appreciate karne ke liye.

**Project — Nordstrom Clone:**

Nordstrom = American luxury retailer.

Our clone replicated:
- Product listing.
- Shopping cart.
- Checkout.

**Stack:**

- **HTML** — structure.
- **CSS** — styling.
- **JavaScript** — logic.
- **LocalStorage** — persistence.
- **REST API** — product data.

**No framework. No library. Pure vanilla.**

**My specific contributions:**

**a) Add-to-Cart page:**

Logic:
- Product details display.
- Variant selection (size, color).
- Add to cart button.
- Quantity selector.

DOM manipulation:
- Event listeners for buttons.
- Dynamic UI updates.
- Cart count badge in header.

**b) Checkout page:**

Steps:
- Review cart items.
- Shipping address form.
- Payment method selection.
- Order summary.

Form validation:
- Required fields check.
- Email format validation.
- Card number format (Luhn algorithm basics).

**c) Payment page:**

- Payment method selection.
- Card details form (dummy).
- Billing address.
- Order confirmation.

**d) Data schema + REST API design:**

Designed backend endpoints:
- GET /products (list with filters).
- GET /products/:id (details).
- POST /orders (create order).
- GET /orders/:id (order details).

JSON Server used for mock backend.

**e) LocalStorage for persistent cart:**

Cart data persisted:
- User adds item → saved to LocalStorage.
- User closes tab → data preserved.
- User reopens → cart still there.

Logic:
\`\`\`js
function addToCart(product) {
  const cart = JSON.parse(localStorage.getItem('cart') || '[]');
  cart.push(product);
  localStorage.setItem('cart', JSON.stringify(cart));
  updateCartUI();
}
\`\`\`

**Key techniques learned:**

**1. Event delegation:**

Problem: Dynamically added items need event listeners.

Bad approach:
\`\`\`js
cart.forEach(item => {
  item.element.addEventListener('click', handleClick);
});
// Memory leak if items removed/re-rendered
\`\`\`

Good approach — delegation:
\`\`\`js
cartContainer.addEventListener('click', (e) => {
  if (e.target.matches('.remove-btn')) {
    handleRemove(e.target.dataset.id);
  }
});
// One listener, handles all dynamic items
\`\`\`

**2. Manual DOM manipulation:**

Without framework:
\`\`\`js
function renderCart() {
  const cartHTML = cart.map(item => \`
    <div class="cart-item" data-id="\${item.id}">
      <img src="\${item.image}" />
      <h3>\${item.name}</h3>
      <p>\${item.price}</p>
      <button class="remove-btn">Remove</button>
    </div>
  \`).join('');
  cartContainer.innerHTML = cartHTML;
}
\`\`\`

Issues:
- XSS risk if not escaped.
- Loses input focus on re-render.
- Scroll position lost.
- Event listeners re-bound.

**3. Debouncing search input:**

Without library:
\`\`\`js
function debounce(fn, delay) {
  let timer;
  return function(...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), delay);
  };
}

searchInput.addEventListener('input', debounce((e) => {
  fetchResults(e.target.value);
}, 300));
\`\`\`

300ms delay prevents hammering API.

**4. Basic UX concerns:**

- **Disabled states**: Button disabled during API call.
- **Loading indicators**: Spinner shown during load.
- **Error states**: User-friendly error messages.
- **Empty states**: "No items in cart" with CTA.

**Challenges:**

**Challenge 1 — State synchronization:**

Cart state exists in multiple places:
- LocalStorage.
- UI (count badge).
- Cart page.
- Checkout page.

Updating cart needs ALL to sync.

Solution:
- Centralized \`updateCart()\` function.
- All mutations go through it.
- Function updates LocalStorage + triggers UI update.

But still error-prone — easy to forget calling it.

**Challenge 2 — Dynamic forms:**

Shipping address has conditional fields (different per country).

Without framework:
\`\`\`js
countrySelect.addEventListener('change', (e) => {
  if (e.target.value === 'US') {
    showElement('state-dropdown');
    hideElement('province-input');
  } else {
    hideElement('state-dropdown');
    showElement('province-input');
  }
});
\`\`\`

Verbose. Multiple conditions = more verbose.

**Challenge 3 — Performance:**

Entire cart re-rendered on every change. For large carts, slow.

Optimization:
- Diff and update only changed items.

But that's basically reinventing React's reconciliation.

**Biggest learning — React's value:**

After vanilla, React's value became clear:

**Vanilla pain → React solution:**

1. **Manual DOM sync** → React's reactivity model.
2. **Event rebinding** → Declarative JSX.
3. **State in multiple places** → Single source of truth.
4. **Lost focus on re-render** → React preserves focus intelligently.
5. **Verbose DOM manipulation** → JSX is HTML-like.
6. **Reinventing reconciliation** → React does it efficiently.

**Transferable principle:**

"Understand what frameworks abstract. Only then you appreciate when to use them vs not."

**Vanilla JS still useful for:**
- Small widgets.
- Landing pages.
- Simple interactions.
- Performance-critical code.
- Understanding fundamentals.

**Common follow-up questions:**

**"Why vanilla first?"**

"Bootcamp curriculum. In retrospect, great decision. Built strong fundamentals. Frameworks easier to learn after understanding what they abstract."

**"Hardest part?"**

"State synchronization. Keeping cart badge, cart page, and LocalStorage in sync was error-prone without a framework."

**"Did you use any libraries?"**

"Minimal. jQuery not used — practiced vanilla DOM APIs. Maybe moment.js for dates."

**"How did you handle CSS?"**

"Vanilla CSS with BEM naming convention. No Sass or framework."

**"Compare vanilla vs React?"**

"Vanilla for simple, static or mostly-server-rendered pages. React for dynamic, stateful, interactive apps. Each has its place."

**"Would you use vanilla today?"**

"For small components or landing pages — yes. For complex apps — no, React saves massive time."

**Impact on career:**

- Strong JS fundamentals.
- Appreciation for React's design.
- Debugging ability (can read any JS code).
- Performance awareness.

**Hindi/Hinglish sample:**

"Nordstrom Clone mera Masai School me pehla project tha — React se pehle banaya, vanilla HTML/CSS/JavaScript + LocalStorage se.

Mere contributions:
- Add-to-cart page, checkout, aur payment pages banaye.
- Data schema aur REST API design kiya (JSON Server se mock backend).
- LocalStorage se persistent cart implement kiya — items survive across reloads.

Vanilla me implementation techniques jo seekhe:
- Event delegation dynamic items ke liye.
- Manual DOM manipulation with innerHTML.
- Debouncing search input (custom debounce function).
- Basic UX — disabled states, loading indicators, error handling.
- Form validation manual.

Yeh project framework ke bina banane se fundamentals strong hue:
- DOM APIs, event handling, state management manually.
- Browser behavior deeply samjhi.

Retrospect me: Vanilla me pehle banane se React ka value samajh aaya. Manual DOM sync kitna error-prone hota hai — state updates, event rebinding, focus loss on re-render, verbose UI updates — React ka reactivity model exactly yahi problems solve karta hai. React use karne ke baad appreciation badhi."

**Interview tip summary:**
Nordstrom Clone project explain karo pre-React/vanilla JS fundamentals demonstrate karne ke liye: (1) Context — Masai School me React se pehle banaya, pure vanilla HTML/CSS/JS + LocalStorage; (2) Mera scope — add-to-cart + checkout + payment pages, data schema + REST API design (JSON Server mock backend), LocalStorage se persistent cart (items survive reloads); (3) Techniques learned — event delegation (one listener handles dynamic items, memory-leak-free), manual DOM manipulation (innerHTML with escaped content), debouncing search input (custom debounce 300ms), basic UX (disabled states, loading indicators, error states, empty states); (4) Challenges — state synchronization (cart in LocalStorage + badge + page + checkout all sync needed, centralized updateCart function), dynamic forms (conditional fields per country, verbose event listeners), performance (full cart re-render on change = slow, optimization = reinventing React reconciliation); (5) BIGGEST takeaway — "Vanilla me pehle banane se React ka value samajh aaya. Manual DOM sync kitna error-prone hota hai, aur React ka reactivity model exactly yahi problem solve karta hai." Vanilla pain → React solution comparison: manual DOM sync → reactivity model, event rebinding → declarative JSX, state in multiple places → single source of truth, verbose updates → JSX HTML-like, reinventing reconciliation → React does it efficiently. Vanilla JS still useful for: small widgets, landing pages, simple interactions, performance-critical code, understanding fundamentals. Follow-ups ready: why vanilla first (bootcamp curriculum, great decision for fundamentals), hardest part (state synchronization across UI + storage), libraries used (minimal — no jQuery, practiced vanilla DOM APIs), CSS (vanilla with BEM), vanilla vs React (vanilla for simple/static, React for dynamic/interactive), would use today (small components yes, complex apps no).`,
  },

  {
    question: "How do you approach starting a new project / feature?",
    difficulty: 'Medium',
    answer: `A pattern I follow, regardless of the project size:

1. Understand the user outcome first. What should the user be able to do? What problem are we solving? If the ask is unclear, I prefer a 15-minute sync with product / design before writing code.

2. Sketch the data model. For any non-trivial feature, the first artefact is the shape of the data — props, state, API payloads. Clean state models make UI edge cases much easier.

3. Break down into small components. I'd rather have five small, named components than one monolith. Names like TodoItem, TravellerForm are more readable than divs with comments.

4. Build happy path first. Minimum viable version end-to-end, including the API wiring if any. Then layer loading, error, empty states.

5. Think about edges early — invalid data, slow networks, interrupted users. In booking flows, "what happens if the user closes the tab mid-way?" is as important as the happy path.

6. Write a small README / design note in the PR describing decisions, tradeoffs and open questions. This saves the team weeks later.

7. Add instrumentation — analytics events, Sentry context — before shipping. "What are our users doing?" is a question that needs data.

This flow is what I used on the activity booking flow at Ganit, and it kept the feature from drifting into complexity.`,
    hinglish: `"How do you start a new project?" question process + discipline check karta hai. Chaotic engineer vs disciplined engineer — difference yahaan dikhta hai. Interview me specifically "Naya project kaise start karte ho" ya "Naya feature kaise approach karte ho" aata hai.

**Interviewer kya check kar raha hai:**

1. **Process** — chaotic ho ya methodical?
2. **Priorities** — user outcome first?
3. **Thinking before coding** — data model, edge cases?
4. **Communication** — team ke saath align?
5. **Discipline** — testing, documentation, monitoring?

**Common mistakes — AVOID:**

**❌ "I just start coding":**
Red flag. Shows no process.

**❌ Over-planning:**
"3 weeks of design docs before coding."
Analysis paralysis.

**❌ Only technical:**
"I start with components."
Missing user, data, business context.

**❌ No testing mention:**
Not production-ready thinking.

**Winning formula — 7-step pattern:**

**Step 1 — Understand user outcome FIRST (20s):**

"Understand the user outcome first. What should the user be able to do? What problem are we solving?"

Questions to ask:
- Who is the user?
- What are they trying to achieve?
- What are the success criteria?
- Are there constraints (performance, accessibility)?

If ambiguous:
"If the ask is unclear, I prefer a 15-minute sync with product / design before writing code."

**Why this matters:**

Starting without clarity = building wrong thing = waste time + demotivated team.

**Step 2 — Sketch the data model (20s):**

"For any non-trivial feature, the first artifact is the shape of the data — props, state, API payloads."

Example — Booking flow:
\`\`\`ts
interface BookingState {
  step: 'search' | 'availability' | 'travelers' | 'payment';
  searchParams: SearchParams;
  selectedActivity?: Activity;
  selectedSlot?: TimeSlot;
  travelers: Traveler[];
  paymentInfo?: PaymentInfo;
}
\`\`\`

Shows thinking:
- Discriminated union for step.
- Optional fields for not-yet-filled.
- Typed objects.

**Core principle**: "Clean state models make UI edge cases much easier."

**Step 3 — Break into small named components (20s):**

"I'd rather have five small, named components than one monolith. Names like TodoItem, TravellerForm are more readable than divs with comments."

Benefits of small components:
- Readable (name = purpose).
- Reusable.
- Testable in isolation.
- Easier to maintain.

**Anti-pattern:**
\`\`\`jsx
// One big component with comments
function BookingPage() {
  return (
    <div>
      {/* Search section */}
      <div>...</div>
      {/* Availability section */}
      <div>...</div>
      ...
    </div>
  );
}
\`\`\`

**Good pattern:**
\`\`\`jsx
function BookingPage() {
  return (
    <>
      <SearchSection />
      <AvailabilitySection />
      <TravelerForm />
      <PaymentSection />
    </>
  );
}
\`\`\`

**Step 4 — Happy path first (20s):**

"Minimum viable version end-to-end, including the API wiring if any. Then layer loading, error, empty states."

Order:
1. Core functionality working (happy path).
2. Loading states.
3. Error states.
4. Empty states.
5. Edge cases.

**Why this order:**
- Happy path = foundation.
- Users can start using even if edge cases incomplete.
- Fast feedback loop.

**Anti-pattern**: Perfecting empty state before happy path works.

**Step 5 — Think about edges early (20s):**

"Think about edges early — invalid data, slow networks, interrupted users."

Example edge cases:
- API returns 500.
- User's internet drops mid-booking.
- User refreshes during payment.
- Invalid credit card.
- Session expires.

"In booking flows, 'what happens if the user closes the tab mid-way?' is as important as the happy path."

**Why early:**
- Edge cases influence state design.
- Catching late = refactoring.

**Step 6 — Write README/design note in PR (15s):**

"Write a small README / design note in the PR describing decisions, tradeoffs and open questions."

What to include:
- Problem being solved.
- Chosen approach.
- Alternatives considered.
- Known limitations.
- Open questions.

"This saves the team weeks later."

Why:
- Reviewers understand context.
- Future-you understands why.
- New team members learn.
- Decisions documented.

**Step 7 — Instrumentation before shipping (15s):**

"Add instrumentation — analytics events, Sentry context — before shipping."

Specifics:
- Analytics events for key user actions.
- Sentry breadcrumbs for debugging.
- Performance metrics (Web Vitals).
- User identification in error reports.

"'What are our users doing?' is a question that needs data."

**Real example — activity booking flow:**

Applied to actual work:

1. User outcome: Book activities during trip planning.
2. Data model: BookingState with discriminated union.
3. Components: SearchSection, AvailabilityView, TravelerForm, PaymentStepper.
4. Happy path: End-to-end booking working first.
5. Edge cases: Slot unavailable, network issues, session expiry.
6. PR description: Full design decisions documented.
7. Instrumentation: GA events per step, Sentry context.

"This flow is what I used on the activity booking flow at Ganit, and it kept the feature from drifting into complexity."

**Additional considerations:**

**Timeline estimation:**

Before starting:
- Break into tasks.
- Estimate each (hours/days).
- Add buffer (40% for integrations).
- Communicate to PM.

**Dependencies:**

- Backend APIs ready?
- Design mockups final?
- Third-party integrations?
- Security review needed?

Clear dependencies before coding.

**Testing strategy:**

- Unit tests for utilities.
- Component tests for UI.
- Integration tests for flows.
- Manual QA before release.

**Deployment plan:**

- Feature flag for gradual rollout?
- A/B test or full launch?
- Monitoring during rollout?
- Rollback plan if issues?

**Common follow-up questions:**

**"What if requirements change mid-project?"**

"Expected. My approach:
1. Pause current work.
2. Understand new requirement.
3. Assess impact on data model.
4. Communicate trade-offs to PM.
5. Resume with new plan.

Flexible data model = easier to adapt."

**"How do you estimate?"**

"Break into tasks → estimate each → add buffer. Review estimates with PM. Communicate risks (integration unknowns, dependencies)."

**"What if you underestimate?"**

"Flag early. Share revised timeline with explanation. Don't surprise team."

**"How do you handle reviews?"**

"PR description comprehensive. Address all feedback. Ask for clarification if unclear. Don't take reviews personally."

**"What's your testing approach?"**

"Unit tests for logic. Component tests for UI behavior. Integration tests for user flows. Prioritize tests for complex logic + critical paths."

**"How do you ensure quality?"**

"Combination: code review discipline, automated tests, manual QA, monitoring post-release."

**Variation — small feature:**

Not every feature needs full process:

**Quick feature (< 1 day):**
- Understand ask (5 min).
- Quick implementation.
- Test manually.
- PR with brief description.

**Medium feature (1-5 days):**
- All 7 steps but compressed.
- Light design doc.

**Large feature (> 1 week):**
- Full design doc.
- Formal review.
- Phased implementation.
- Progress updates.

**Hindi/Hinglish sample:**

"Mera starting pattern hai — chahe project ho ya feature, size matter nahi karti:

Pehle, user outcome samjho — ambiguous ho to 15 min sync pehle product/design ke saath before writing code. Kya user kar paayega? Kis problem ko solve kar rahe hain?

Dusre, data model sketch karo — props, state, API payloads. 'State model pehle, UI baad me' — clean state models make UI edge cases much easier.

Tisre, chhote named components me break — 5 chhote > 1 monolith. TodoItem, TravellerForm names zyada readable hain divs with comments se.

Chauthe, happy path end-to-end banao with API wiring. Phir loading, error, empty states layer karo.

Paanchve, edges early soch — invalid data, slow networks, interrupted users. Booking flow me 'user closes tab mid-way' happy path jitna important hai.

Chhathe, PR description me decisions + tradeoffs + open questions likho — saves team weeks later.

Saatve, shipping se pehle analytics events + Sentry context daalo. 'What are users doing?' data needs.

Same flow activity booking flow pe use kiya tha Ganit me — feature complexity me nahi badhi."

**Interview tip summary:**
"How do you start a new project/feature?" ka 7-step structured pattern (size matter nahi): (1) User outcome samjho FIRST — ambiguous ho to 15 min sync product/design ke saath before code (who is user? what problem? success criteria? constraints?); (2) Data model sketch karo — props, state, API payloads shape pehle define — "State model pehle, UI baad me" (discriminated union for steps, optional fields, typed objects); (3) Chhote named components me break — 5 chhote > 1 monolith (TodoItem/TravellerForm readable, reusable, testable, maintainable); (4) Happy path first end-to-end including API wiring, FIR loading/error/empty/edge states layer karo; (5) Edges early soch — invalid data, slow networks, interrupted users ("user closes tab mid-way" happy path jitna important); (6) PR description me decisions + tradeoffs + open questions likho — saves team weeks later (problem, chosen approach, alternatives considered, known limitations, open questions); (7) Shipping se pehle analytics events + Sentry context daalo — "What are users doing?" data needs. Real example apne project se: activity booking flow pe same flow use kiya — feature complexity me nahi badhi. Additional: timeline estimation (break tasks + estimate each + 40% buffer for integrations), dependencies clear (backend APIs, design mockups, third-party, security review), testing strategy (unit + component + integration + manual QA), deployment plan (feature flag, A/B, monitoring, rollback). Follow-ups ready: requirements change mid-project (pause + assess impact on data model + trade-offs + resume), estimation (break + buffer + communicate risks), underestimation (flag early, no surprises), reviews (PR comprehensive + address feedback + ask clarification + not personal). Variation by size: small feature < 1 day (compressed steps + brief PR), medium 1-5 days (all steps + light design doc), large > 1 week (full design doc + formal review + phased + progress updates). AVOID: "I just start coding" (red flag, no process), over-planning (analysis paralysis), only technical ("start with components" — missing user/data context), no testing mention (not production-ready thinking).`,
  },

  {
    question: "How do you debug production bugs?",
    difficulty: 'Medium',
    answer: `Production bugs are a different animal than dev bugs — you often can't reproduce them locally. My workflow has six steps.

1. Confirm the scope — does the bug affect all users or a segment (browser, OS, region, specific accounts)? Sentry filters and session replay are invaluable here.

2. Pin down the symptom precisely — error message, HTTP code, user action sequence. "It's broken" is not a bug report.

3. Reproduce — try to match the user's path exactly. If I still can't, I add targeted logging or Sentry breadcrumbs around the suspected area and wait for the next occurrence.

4. Form a hypothesis — read the stack trace, check the diff of recent releases, and look for correlations with a feature flag or A/B variant.

5. Fix minimally and with a test — cover the specific scenario with a unit or integration test so the bug can't come back silently.

6. Postmortem — if it was a severe bug, write what went wrong and what we'll do to prevent similar issues. These short notes build up into real improvements over time.

A couple of concrete examples from my current project: a Brave browser Sentry patch for console behaviour, and a service-worker cleanup for stale builds — both discovered via production debugging rather than dev.`,
    hinglish: `"How do you debug production bugs?" production experience + methodical approach check karta hai. Production bugs dev bugs se different hain — can't reproduce easily. Interview me specifically "Production bug kaise debug karte ho" aata hai.

**Interviewer kya check kar raha hai:**

1. **Production experience** — real production debugging kiya hai?
2. **Methodical approach** — random guessing vs systematic?
3. **Tools knowledge** — Sentry, logs, monitoring?
4. **Communication** — stakeholders ko update karte ho?
5. **Prevention mindset** — fix + prevent, not just fix?

**Production bugs vs dev bugs — key differences:**

**Dev bugs:**
- Reproducible on your machine.
- Debugger available.
- Full context.
- Low urgency.
- Fix freely.

**Production bugs:**
- Often not reproducible locally.
- No debugger.
- Limited context (user info redacted).
- High urgency (users affected).
- Careful fixes (don't break more).

**Common mistakes — AVOID:**

**❌ "I just look at the code":**
No systematic approach.

**❌ Immediate hot fix:**
Fix without understanding = another bug later.

**❌ No communication:**
Fixing in silence = team unaware.

**❌ No prevention:**
Same bug returns.

**❌ Blaming:**
"Backend broken" without investigation.

**Winning formula — 6-Step Workflow:**

**Step 1 — Confirm scope (20s):**

"Confirm the scope — does the bug affect all users or a segment (browser, OS, region, specific accounts)? Sentry filters and session replay are invaluable here."

Questions to answer:
- How many users affected?
- Which browsers?
- Which OS?
- Which region?
- Specific accounts or all?

**Tools:**
- Sentry filters (filter by browser, OS, release).
- Session Replay (watch user's actual session).
- Analytics (volume check).

**Why scope matters:**
- Segment bug → likely config/environment.
- All-user bug → likely recent deploy.
- Specific account → likely data issue.

**Step 2 — Pin down symptom precisely (20s):**

"Pin down the symptom precisely — error message, HTTP code, user action sequence. 'It's broken' is not a bug report."

Specific:
- Exact error message.
- HTTP response code.
- User's action sequence.
- What was expected?
- What happened instead?

**Example — bad bug report:**
"Checkout broken."

**Good bug report:**
"User tries to checkout. Clicks 'Pay Now'. Receives 500 error. Error message in network: 'INVALID_CARD'. Affects only users with saved cards, iOS Safari, since release 2.3.4."

**Step 3 — Reproduce (20s):**

"Try to match the user's path exactly. If I still can't, I add targeted logging or Sentry breadcrumbs around the suspected area and wait for the next occurrence."

**Options:**

**a) Direct reproduction:**
- Replay user actions.
- Try specific browser/OS.
- Same account (with permission).

**b) Can't reproduce:**
- Add targeted logs.
- Enhance Sentry breadcrumbs.
- Wait for next occurrence.

**c) Session replay:**
- Watch actual user session.
- See exact interactions.

**Step 4 — Form hypothesis (20s):**

"Form a hypothesis — read the stack trace, check the diff of recent releases, and look for correlations with a feature flag or A/B variant."

Hypothesis sources:
- **Stack trace** — points to code location.
- **Recent deploys** — last change that could cause this.
- **Feature flags** — new flag enabled?
- **A/B variant** — specific variant broken?
- **Correlated user properties** — all affected users share attribute?

**Hypothesis template:**
"I believe the bug is caused by X, because Y. To verify, I'll check Z."

**Step 5 — Fix minimally + test (20s):**

"Fix minimally and with a test — cover the specific scenario with a unit or integration test so the bug can't come back silently."

Principles:
- **Minimal change** — smaller fix, less risk.
- **Specific fix** — address root cause, not symptom.
- **Test added** — regression protection.
- **Reviewed** — second pair of eyes.

**Example:**

Bug: Null pointer in user.name.

**Bad fix (symptom):**
\`\`\`js
user.name = user.name || '';
\`\`\`

**Good fix (root cause):**
\`\`\`js
// Fix: user object sometimes incomplete from API
function parseUser(data) {
  if (!data?.name) {
    Sentry.captureMessage('User without name', { user: data });
    return null;
  }
  return data;
}
\`\`\`

Then add test:
\`\`\`js
test('parseUser handles missing name', () => {
  expect(parseUser({})).toBe(null);
});
\`\`\`

**Step 6 — Postmortem for severe bugs (15s):**

"If it was a severe bug, write what went wrong and what we'll do to prevent similar issues. These short notes build up into real improvements over time."

**Postmortem structure:**
- What happened?
- Root cause?
- Impact (users affected, duration)?
- What went well?
- What could be better?
- Action items (preventive measures).

**Blameless postmortem culture:**
Focus on systems, not individuals.

**Real examples from Ganit Softech:**

**Example 1 — Brave browser Sentry patch:**

**Issue:**
Sentry stopped reporting errors for Brave browser users.

**Investigation:**
- Scope: Only Brave users.
- Symptom: Errors not appearing in Sentry.
- Reproduce: Could reproduce on Brave.
- Hypothesis: Brave's console blocking/filtering mechanism.
- Verification: Found Brave's unique console behavior interfered with Sentry's error hook.

**Fix:**
Detected Brave specifically, adjusted error capture logic.

**Prevention:**
Added browser-specific tests.

**Example 2 — Service worker stale build cleanup:**

**Issue:**
Users saw outdated UI after deployment.

**Investigation:**
- Scope: All users on return visits.
- Symptom: Old UI showing despite new deploy.
- Hypothesis: Service worker caching old build.

**Fix:**
Version-aware service worker that clears old cache on new deploy.

**Prevention:**
Automated version check in CI/CD.

**Additional tools for debugging:**

**1. Sentry:**
- Error tracking.
- Session replay.
- Performance monitoring.
- Release tracking.

**2. Logging:**
- Structured logs.
- Correlation IDs.
- User-specific debug sessions.

**3. Feature flags:**
- A/B testing data.
- Quick disable without deploy.

**4. Analytics:**
- Trend analysis.
- Funnel drop-offs.
- Conversion metrics.

**5. Browser DevTools (if can reproduce):**
- Network tab.
- Console.
- Performance profiler.
- Memory snapshot.

**6. Monitoring dashboards:**
- Error rates.
- Latency.
- Traffic patterns.

**Severity classification:**

**P0 (Critical):**
- Site down.
- Data loss.
- Security breach.
→ Immediate fix, rollback if faster.

**P1 (High):**
- Core feature broken.
- Checkout blocked.
- Significant user impact.
→ Fix same day.

**P2 (Medium):**
- Non-core feature broken.
- Workaround exists.
→ Fix within sprint.

**P3 (Low):**
- Cosmetic.
- Rare edge case.
→ Fix when prioritized.

**Communication during incidents:**

**Keep stakeholders updated:**
- Incident identified.
- Investigating.
- Root cause found.
- Fix deployed.
- Monitoring.
- All clear.

Updates every 30 min minimum.

**Common follow-up questions:**

**"Tell me about a tough production bug."**

Have specific example ready (Brave Sentry, service worker).

**"How do you prevent production bugs?"**

"Testing discipline, code review rigor, staged rollouts (feature flags), monitoring, canary deployments."

**"What if you can't reproduce?"**

"Add targeted logging. Wait for next occurrence. Session replay invaluable."

**"How do you handle on-call?"**

"Rotating on-call. Clear escalation path. Runbooks for common issues."

**"Monitoring tools used?"**

"Sentry for errors, DataDog for metrics, LogRocket for session replay, Google Analytics for user behavior."

**"How do you balance quick fix vs proper fix?"**

"Depends on severity. P0 = quick fix + follow-up proper fix. P2+ = proper fix first time."

**Hindi/Hinglish sample:**

"Production bugs ka workflow 6 steps me hai:

Pehle, scope confirm — sab users ya segment (browser, OS, region, specific accounts)? Sentry filters aur session replay yahan invaluable hain.

Dusre, symptom precisely likho — error message, HTTP code, user action sequence. 'It's broken' bug report nahi hai.

Tisre, reproduce — user's path exactly match karne ki koshish. Agar nahi hota, targeted logging ya Sentry breadcrumbs add karo aur next occurrence wait karo.

Chauthe, hypothesis banao — stack trace padho, recent releases ka diff check karo, feature flag ya A/B variant correlation dekho.

Paanchve, minimal fix + test coverage — specific scenario ko unit ya integration test se cover karo so bug silently wapas na aaye.

Chhathe, severe bug ke baad short postmortem — what went wrong + prevention action items. Chhoti notes time ke saath real improvements ban jaati hain.

Real examples mere project se:
- Brave browser Sentry patch — console behavior ka quirk.
- Service-worker stale build cleanup — old cache clear karne ke liye version-aware SW.

Dono production debugging se discovered hue, dev me nahi mile."

**Interview tip summary:**
Production bugs ka 6-step workflow: (1) Scope confirm — sab users? segment? (browser, OS, region, specific accounts) — Sentry filters + session replay use karo (segment bug = config/env issue, all-user = recent deploy, specific account = data issue); (2) Symptom precisely likho — error message + HTTP code + user action sequence ("'It's broken' is not a bug report"); (3) Reproduce — user's path exactly try karo, nahi hota to targeted logging/Sentry breadcrumbs around suspected area + wait for next occurrence (session replay invaluable); (4) Hypothesis form karo — stack trace padho, recent releases diff, feature flag/A/B variant correlation ("I believe bug caused by X because Y, verify by Z"); (5) Minimal fix + test coverage — specific scenario unit/integration test se cover (root cause fix not symptom, add regression test); (6) Severe bug ke baad short postmortem — what happened + root cause + impact + what went well + what could be better + action items (blameless culture — systems not individuals). Real examples apne project se ready rakho: Brave Sentry patch (console quirk) aur service-worker stale build cleanup (version-aware SW) — dono production debugging se mile not dev. Tools knowledge: Sentry (errors + session replay + perf + releases), structured logging with correlation IDs, feature flags (quick disable + A/B data), analytics (trends + funnels), browser DevTools when can reproduce. Severity classification: P0 critical (immediate/rollback), P1 high (same day), P2 medium (within sprint), P3 low (when prioritized). Communication during incidents: regular 30-min updates to stakeholders. Follow-ups: tough production bug example (have specific), prevention (testing + code review + staged rollouts + monitoring + canary), can't reproduce (targeted logs + wait + session replay), on-call (rotation + escalation + runbooks), quick vs proper fix (severity-based).`,
  },

  {
    question: "Pick one project and explain the technical decisions you made",
    difficulty: 'Medium',
    answer: `I'll pick the activity booking flow at Ganit Softech because it had the most interesting decisions.

Decision 1: State model before UI. The booking flow has 5–6 steps with interdependencies (slot → traveller → mapping → payment). I spent a day modelling a single BookingState object with discriminated union step status, instead of scattering state across step components. Result: steps became pure UI over that state, easy to jump between.

Decision 2: Reusable step components with declarative transitions. Each step was its own component, with onNext and onBack callbacks. A small state-machine-like helper enforced valid transitions. This kept bugs from flowing in weird directions.

Decision 3: React Query (TanStack Query) for Viator API. Viator endpoints are read-heavy and prone to transient failures. React Query gave me caching, deduping, retries and stale-while-revalidate without extra plumbing.

Decision 4: Framer Motion for transitions — not just looks but to signal step changes clearly on mobile. Kept animations simple (opacity + slight translate) to avoid motion sickness.

Decision 5: A/B testing infrastructure as a separate module. Instead of inlining experiments in components, I built an ExperimentProvider and useExperiment hook so experiments were explicit, consistent and trackable.

Decision 6: Error boundaries at step boundaries. A broken step shows its own fallback instead of nuking the whole booking.

Decision 7: Measure, then optimise. I didn't memoise up-front; I used the Profiler to find hotspots and memoized just those.

Each decision came with a tradeoff and I'm happy to discuss any of them in detail.`,
    hinglish: `"Pick one project and explain the technical decisions" question senior engineering judgement check karta hai. Trade-offs aur reasoning dikhana important hai, just technology name-drop nahi. Interview me specifically "Project ke technical decisions explain karo" aata hai.

**Interviewer kya check kar raha hai:**

1. **Judgement** — alternatives consider kiye?
2. **Trade-offs** — pros/cons samjhte ho?
3. **Context-driven** — "right tool for job" ya "latest cool thing"?
4. **Depth** — actually implement kiya ya just read about?
5. **Reflection** — kya galat hua sabse?

**Chosen project — Activity Booking Flow at Ganit Softech:**

**Why this project:**
- Most interesting decisions.
- Multiple technical choices.
- Real trade-offs.
- Measurable impact.

**Decision 1 — State model before UI:**

**Context:**
Booking flow has 5-6 steps with interdependencies:
- Search → Availability → Slot → Traveler → Mapping → Payment.

**Options considered:**

**Option A: Scatter state across step components.**
Each step owns its state.
- ✅ Encapsulated.
- ❌ Hard to jump between steps.
- ❌ Hard to maintain consistency.

**Option B: Single BookingState with discriminated union.**
Central state object, step status discriminated union.
- ✅ Jump between steps easily.
- ✅ Consistent data.
- ❌ More upfront design time.

**Decision**: Option B.

**Implementation:**
\`\`\`ts
type BookingState = {
  step: 'search' | 'availability' | 'travelers' | 'payment' | 'confirm';
  searchParams: SearchParams;
  selectedActivity?: Activity;
  selectedSlot?: TimeSlot;
  travelers: Traveler[];
  paymentInfo?: PaymentInfo;
};
\`\`\`

**Result:**
Steps became pure UI over state. Easy to jump between.

**Day invested** in modeling saved **weeks** of debugging.

**Decision 2 — Reusable step components + state-machine helper:**

**Context:**
Need step transitions (next, back, jump).

**Options considered:**

**Option A: Boolean flags per step.**
\`\`\`js
const [isSearchDone, setSearchDone] = useState(false);
const [isAvailabilityDone, setAvailabilityDone] = useState(false);
// ...
\`\`\`
- ❌ Unmanageable with 5+ states.
- ❌ Invalid combinations possible.

**Option B: State machine.**
Explicit states + allowed transitions.
- ✅ Impossible states eliminated.
- ✅ Clear logic.
- ❌ More initial setup.

**Decision**: Option B.

**Implementation:**
Small state-machine-like helper. Not full XState — just transitions.

**Result:**
Bugs prevented. Code clear.

**Decision 3 — React Query for Viator API:**

**Context:**
Viator API is read-heavy + prone to transient failures.

**Options considered:**

**Option A: Plain fetch with useState/useEffect.**
- ❌ Boilerplate.
- ❌ No caching.
- ❌ Manual retry logic.

**Option B: SWR.**
- ✅ Simple API.
- ✅ Stale-while-revalidate.

**Option C: React Query (TanStack Query).**
- ✅ Caching.
- ✅ Deduplication.
- ✅ Retries.
- ✅ Stale-while-revalidate.
- ✅ More features than SWR.
- ✅ TypeScript support.

**Decision**: Option C.

**Result:**
Zero plumbing needed for common patterns. Transient failures auto-handled.

**Decision 4 — Framer Motion for transitions:**

**Context:**
Step transitions should feel smooth.

**Options considered:**

**Option A: CSS transitions.**
- ✅ Simple.
- ❌ Limited control.
- ❌ Hard to orchestrate.

**Option B: React Spring.**
- ✅ Physics-based.
- ❌ Steeper learning curve.

**Option C: Framer Motion.**
- ✅ Declarative API.
- ✅ Great for layout animations.
- ✅ Easy orchestration.

**Decision**: Option C.

**Implementation:**
Kept simple:
- Opacity fade.
- Slight translate.

**Why simple:**
Complex animations cause motion sickness on mobile.

**Result:**
Clear step change signal. Users don't feel disoriented.

**Decision 5 — A/B testing as separate module:**

**Context:**
Need to run experiments on booking flow.

**Options considered:**

**Option A: Inline experiments in components.**
\`\`\`jsx
{Math.random() > 0.5 ? <VariantA /> : <VariantB />}
\`\`\`
- ❌ No consistency.
- ❌ Hard to track.

**Option B: Vendor solution (LaunchDarkly, Optimizely).**
- ✅ Full features.
- ❌ Cost.
- ❌ Vendor lock-in.

**Option C: Build own infrastructure.**
- ✅ Our needs specific.
- ✅ Learning value.
- ✅ Cost savings.

**Decision**: Option C.

**Implementation:**
- ExperimentProvider (context).
- useExperiment hook.
- FNV-1a deterministic bucketing.

**Result:**
PMs can run experiments independently.

**Decision 6 — Error boundaries at step boundaries:**

**Context:**
A broken step shouldn't nuke entire flow.

**Options considered:**

**Option A: Single error boundary at root.**
- ❌ Any error = whole app fallback.

**Option B: Error boundary per step.**
- ✅ Isolated failures.
- ✅ User can recover.
- ❌ More boundary setup.

**Decision**: Option B.

**Implementation:**
Each major step wrapped in ErrorBoundary. Error shows localized fallback. Rest of flow intact.

**Result:**
Resilience. Better user experience.

**Decision 7 — Measure before optimize:**

**Context:**
Tempting to premature-optimize (memoize everything).

**Options considered:**

**Option A: Premature memoization.**
useMemo, useCallback everywhere.
- ❌ Added complexity.
- ❌ Often unnecessary.
- ❌ Can hurt perf if wrong deps.

**Option B: Profile first.**
- ✅ Data-driven.
- ✅ Only optimize real bottlenecks.

**Decision**: Option B.

**Implementation:**
Used React DevTools Profiler. Identified actual slow renders. Memoized only those.

**Result:**
Code clean. Performance good where it matters.

**Trade-offs honestly:**

Each decision had cost:
- State model: Upfront design time.
- State machine: Initial setup.
- React Query: Dependency added.
- Framer Motion: Bundle size.
- A/B testing: Build time investment.
- Error boundaries: Code duplication.
- Profile-first: Initial perf not optimal.

**Why decisions worked:**
Costs < benefits in context.

**What I'd do differently:**

**1. Even earlier state design:**
Still did it after some coding. Could do it before any coding.

**2. Integration tests from start:**
Added later. Earlier = less bugs.

**3. More granular feature flags:**
Rolled out as full launches. Gradual with flags would be safer.

**Common follow-up questions:**

**"Why discriminated union?"**

"TypeScript narrows types based on discriminator. 'step: payment' automatically means paymentInfo required. Compiler enforces correctness."

**"Why not XState?"**

"Our state machine was simple. XState overkill for 5 states. Rolled our own minimal helper."

**"Why not SWR?"**

"React Query has:
- Better DevTools.
- More mature ecosystem.
- More features for complex cases.

Both good, React Query edged out."

**"Any animation libraries you avoided?"**

"GSAP — great but heavy. Framer Motion lighter + React-native."

**"When would you NOT use these decisions?"**

"Simple forms (not 5-step flow): Local state fine.
Simple fetches: useState/useEffect fine.
Prototypes: Skip these for speed."

**"Performance after optimizations?"**

"Specific hot paths were:
- Large list rendering (memoized).
- Expensive form validations (debounced).
- Image rendering (lazy loading).

Each had measurable improvement."

**Hindi/Hinglish sample:**

"Main activity booking flow pick karoonga Ganit Softech me — ismein sabse interesting decisions the:

Decision 1 — State model before UI: Booking flow me 5-6 steps with interdependencies. Scattering state across components ki jagah ek BookingState object banaya discriminated union step status ke saath. Steps pure UI over state ban gaye, easy to jump between.

Decision 2 — Reusable step components + state-machine helper: Boolean flags unmanageable with 5+ states. Small state-machine helper enforced valid transitions. Bugs prevented.

Decision 3 — React Query for Viator API: Read-heavy + transient failures. React Query ne caching, dedup, retries, stale-while-revalidate — sab extra plumbing ke bina diya.

Decision 4 — Framer Motion for transitions: Not just looks — step changes signal karna mobile pe. Simple rakha (opacity + slight translate) — complex animations motion sickness karte hain.

Decision 5 — A/B testing as separate module: Inline experiments messy. ExperimentProvider + useExperiment hook explicit, consistent, trackable.

Decision 6 — Error boundaries at step boundaries: Broken step poora flow nahi todega — localized fallback.

Decision 7 — Measure-then-optimize: Premature memoization avoided. Profiler se hotspots identify kiye, tabhi memoize kiya.

Har decision ka trade-off tha — jo context ke hisaab se cost-benefit check kiya. Interviewer koi specific puche to deeper explain kar sakte hain."

**Interview tip summary:**
"Technical decisions" question ka structured answer: Ek concrete project pick karo (sabse interesting decisions wala — mera Ganit Softech activity booking flow). Har decision me structure follow karo: context + options considered + decision + result. 7 decisions explain karo: (1) State model pehle UI baad me — scattered state vs single BookingState with discriminated union (TypeScript narrowing); (2) Reusable step components + small state-machine helper — boolean flags unmanageable vs explicit states + valid transitions; (3) React Query for Viator API — plain fetch vs SWR vs React Query (caching, dedup, retries, stale-while-revalidate); (4) Framer Motion transitions — CSS vs React Spring vs Framer Motion, simple kept (opacity + translate) to avoid motion sickness; (5) A/B testing as separate module — inline vs vendor (LaunchDarkly/Optimizely) vs build own (chose own for specificity + learning + cost); (6) Error boundaries at step boundaries — single root vs per-step (localized fallback, resilience); (7) Measure-then-optimize — premature memoization vs Profile-first (data-driven optimization). Trade-offs honestly admit karo: upfront design time, setup overhead, dependency additions, bundle size — costs < benefits context me. What you'd do differently (reflection): earlier state design before any coding, integration tests from start, more granular feature flags for gradual rollout. Follow-ups ready: why discriminated union (TS narrowing — "step: payment" means paymentInfo required), why not XState (overkill for simple), why React Query over SWR (DevTools + mature + features), when NOT to use (simple forms, prototypes, simple fetches), performance measurements (specific hot paths with measurable improvement). Interviewer ko deeper dive karne do — each decision pe follow-up ready rakho.`,
  },
];
