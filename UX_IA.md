# [Brand] — UX Research, IA, Flows & Wireframes
**For: UI Designer, Frontend Engineering, Research Ops**
**Owner: UX Research + Information Architecture · Last updated: 27 Apr 2026 · v1.0**

> Pairs with `PRD.md` (what we build) and `BRAND.md` (how we sound). This doc is *how it's structured and what it looks like, zone by zone.*

---

## 1. User Research Plan

### 1.1 Five Pre-Launch Research Questions

Each question is decision-shaped: it should change a real bet in the PRD if the answer comes back differently than we hypothesise.

| # | Research question | Our hypothesis | What changes if we're wrong |
|---|---|---|---|
| **RQ1** | How does each persona currently *discover* information when they first notice a symptom — what triggers, what channels, in what order? | Rohan starts at Google + YouTube doctor channels; Suresh starts at YouTube Hindi vaidyas + WhatsApp forwards; Aman starts at IG/Reddit. | Acquisition channel mix (which means MVP marketing spend allocation). |
| **RQ2** | What does each persona actually believe about Ayurveda's credibility — and what evidence would shift that belief? | "AYUSH license + per-batch COA + named doctor on PDP" is the threshold for Rohan; for Suresh it's "Hindi-speaking doctor + chemist-grade pack". | The transparency stack (PRD §1.2 differentiator #2) — could be over-built or under-built. |
| **RQ3** | At what point in the journey does a free doctor consult *unblock* a hesitant user vs *intimidate* them? | Mid-funnel (post-quiz, pre-purchase) unblocks Rohan and Aman; bottom-funnel (post-purchase, refill) is what works for Suresh because consult-first feels like work. | Where we surface the "free consult" CTA — and whether we even offer it pre-purchase for the Hindi-default flow. |
| **RQ4** | What specific privacy fears stop a user from completing a purchase, and which interventions defuse each? | Rank order: bank statement > delivery person at door > family member opening package > browser/search history > friend seeing. Plain packaging + bank-statement preview removes top-2. | The discreet packaging spec (PRD §3.3) — and where we surface reassurance copy. |
| **RQ5** | What does "results" mean to each persona — and how do they self-judge whether a 90-day course "worked"? | Rohan tracks subjective improvement vs baseline; Suresh wants spouse-perceived change; Aman wants single-encounter validation (a high-bar trap). | Onboarding expectation-setting copy + Day-7/21/45 follow-up content + the success-metrics framework. |

### 1.2 Recruiting Criteria — 8 to 10 In-Depth Interviews

**Sample mix (10 total, recommended):**

| Slot | Persona | Tier | Specifics |
|---|---|---|---|
| 1, 2, 3 | Rohan | T1 metro | 25-32, married/partnered, English-first, household income ₹12L+ |
| 4, 5, 6 | Suresh | T2 city | 38-48, married 10y+, Hindi-first, household income ₹6-12L, 1+ kid |
| 7, 8 | Aman | T2/T3 | 22-26, single, Hinglish, modest income |
| 9 | Wildcard | Any | Recently used a competitor (Bold Care, ManMatters, Misters, Kapiva-male) — finished or churned |
| 10 | Stakeholder | — | A practising urologist or BAMS-MD treating sexual-health patients (clinical-truth check) |

**Screener filters (must pass)**

- 18+, self-identifying as having experienced (or actively concerned about) PE / ED / low libido / low stamina in the last 12 months
- Has searched online about it OR considered an online purchase OR seen a doctor about it
- Comfortable doing a 60-minute remote interview about sensitive topics (explicit consent, with right-to-skip-any-question and right-to-withdraw)
- Not employed by a competitor or in a regulator-adjacent role

**Recruiting channel (with bias awareness)**

- A specialist research-ops vendor with India experience (e.g. Borderless Access, Convo Plus, dscout-India). Avoid Reddit/forum recruitment — over-indexes on highly-online, often-jaded users; we will end up with 8 Amans.
- For Suresh specifically: vendor must have CATI capability (computer-assisted telephone interviewing) — sample falls off without phone-first recruiting.
- For the doctor: outreach via professional networks (BAMS associations, urology groups), not panels.

**Compensation:** ₹2,500 per 60-min interview for users; ₹5,000 per 30-min for the doctor (consult fee equivalent).

**Consent and privacy:**
- Two-stage consent: screener consent (low-stakes) + interview consent (full).
- All sessions recorded only with explicit consent; transcripts anonymised within 7 days; raw audio destroyed within 30.
- Participant ID is a code, not a name; demographic and quote attribution always anonymised.
- Interview consent must call out: this is a research conversation, not a medical consult; we will not give clinical advice.

### 1.3 Interview Script — 15 Questions (60-min session)

> Designed to open broad and narrow into purchase-intent and privacy. **Do not lead with sexual-health questions** — build rapport for ~10 minutes before any sensitive prompt. The first symptom-related question is Q4.

**Block A — Warmup & context (Q1-Q3, ~10 min)**

1. Tell me about your typical day — work, home, when you're on your phone, when you're not. *(Establish rapport, voice patterns, lifestyle context.)*
2. When you've had any kind of health concern in the past — not just sexual health — what's your first instinct? Where do you go, and in what order? *(Map general health-seeking behaviour before narrowing.)*
3. Walk me through the last time you searched online for something health-related. Don't tell me what it was — just: what device, what time of day, what did you do with the answer? *(Captures search modality without forcing disclosure.)*

**Block B — Triggers & current journey (Q4-Q7, ~15 min)**

4. When did you first realise [the area we're researching — let them name it] might be worth doing something about? Was there a moment, or was it gradual? *(Trigger event without naming the condition for them.)*
5. After that moment, what did you do next? In order? *(Map current funnel — Google, friend, chemist, YouTube, doctor, WhatsApp, nothing.)*
6. Have you ever talked to a doctor about it? If yes, walk me through that interaction. If no, what stopped you? *(Doctor barrier surfacing — privacy, distance, embarrassment, cost, scepticism.)*
7. Have you tried anything for it — a supplement, an Ayurvedic product, generic Viagra/Cialis from a friend or chemist, lifestyle changes, anything? Tell me about that experience. *(Past attempts; competitor experience emerges naturally.)*

**Block C — Trust & beliefs (Q8-Q10, ~10 min)**

8. *(If they've used a brand)* What did you like or not like about it? Did you finish the course? *(Churn drivers, satisfaction, repeat behaviour.)*
9. What would make you trust a new sexual wellness brand? What would immediately turn you off? *(Open-ended trust signals.)*
10. When you read "AYUSH-licensed" or "Ayurvedic supplement" — what comes to mind? Be honest, even if it's negative. *(Heritage credibility check; calibrates RQ2.)*

**Block D — Privacy specifics (Q11-Q13, ~12 min)**

11. Walk me through ordering anything online recently — anything, doesn't have to be health. Was there ever a moment you worried about who'd see what? *(Establishes baseline privacy concern before category-specific.)*
12. If a sexual wellness package showed up at your door, who else could see it? What would make you panic? What would make you fine? *(Surfaces specific privacy fears; calibrates RQ4.)*
13. Bank statement, courier message, browser history, search history, package on the table — rank these from most to least worrying. *(Forced rank; quantitative input to RQ4.)*

**Block E — Concept evaluation (Q14-Q15, ~12 min)**

14. *(Show concept landing page silently for 60 seconds; then close it.)* Tell me what you saw — what do you remember, what stood out, what confused you? Don't try to remember everything — just what's stuck. *(Tests memory and salience, not feature comprehension.)*
15. If everything we've discussed were real — anonymous quiz, free doctor consult, plain packaging, AYUSH license, batch test reports on every page — what would *still* stop you from buying today? *(Surfaces residual objections; calibrates pre-launch fixes.)*

**Closing (~3 min):**
- "Anything I didn't ask that you wish I had?"
- Thank, confirm consent retention preferences, send compensation.

### 1.4 Quantitative Survey — n = 200

> **Sampling:** 70 Tier-1, 90 Tier-2, 40 Tier-3. 60% Hindi-default, 40% English-default. Age 22-55. Recruited via panel + Meta lookalike (with caution: Meta over-indexes on a specific psychographic).
>
> **Length cap:** 8 minutes. Drop-off after Q15 in this category is steep; keep ranks/Likerts in the early third.

| # | Question | Type |
|---|---|---|
| S1 | Age | MCQ (22-25, 26-30, 31-35, 36-45, 46-55) |
| S2 | City type | MCQ (Metro, Tier-1, Tier-2, Tier-3, Rural town) |
| S3 | Marital status | MCQ |
| S4 | Annual household income | MCQ (under ₹5L, 5-10, 10-20, 20-40, 40+) |
| S5 | Primary language for online search | MCQ (English, Hindi, regional) |
| S6 | In the last 12 months, have you experienced any of: PE, ED, low libido, low stamina, performance anxiety, none | Multi-select |
| S7 | (If any in S6) How often? | Likert (rarely / sometimes / often / very often) |
| S8 | (If any in S6) Did you do anything about it? | Multi-select (chemist, online search, doctor, friend, lifestyle change, nothing) |
| S9 | Where do you typically search for health info? | Multi-select (Google, YouTube, Reddit, Quora, IG/Reels, WhatsApp friend, doctor) |
| S10 | (If S9 includes any) Did you find what you were looking for? | Likert (yes / somewhat / no) |
| S11 | Have you ever bought a sexual wellness product? Where? | MCQ (chemist, online retailer, classified ad, friend, never) |
| S12 | "I would feel comfortable consulting a doctor online about a sexual health issue." | Likert 1-5 |
| S13 | "I would feel comfortable doing this anonymously, without giving my name." | Likert 1-5 |
| S14 | "I trust Ayurvedic supplements for sexual wellness." | Likert 1-5 |
| S15 | Rank these privacy concerns from most to least worrying: bank statement reveals brand, courier label visible, package opened by family, browser/search history, friend seeing courier, partner seeing order. | Forced rank |
| S16 | "Plain unbranded packaging would make me more likely to buy." | Likert 1-5 |
| S17 | "I would prefer to pay COD for a sexual wellness product." | Likert 1-5 |
| S18 | Maximum I'd pay for a 30-day pack of an Ayurvedic supplement that helped with [their condition from S6]: | MCQ (under ₹500, ₹500-1k, 1-2k, 2-3k, 3k+) |
| S19 | (If purchased a competitor) Which? Did you continue past first pack? Why/why not? | MCQ + open-text |
| S20 | What's the one thing that would make you trust a new sexual wellness brand? | Open-text |

**Analysis cuts:** by persona (derived from S1+S2+S4+S5), by symptom severity (S6+S7), by privacy-fear cluster (S15 rank pattern). Cross-tabulate S12 against S2 — we expect Hindi-default + Tier-2/3 to score *lower* on telemed comfort despite *higher* category need. That gap is where the IVR-callback feature earns its place.

---

## 2. Information Architecture

### 2.1 Sitemap

```
HOME (/)
│
├── ASSESSMENT (/quiz)
│   ├── Quiz step 1..N
│   ├── Result page (/quiz/result/[id])
│   └── PDF / WhatsApp share
│
├── DOCTOR CONSULT (/consult)
│   ├── How it works (/consult/how-it-works)
│   ├── Book a slot (/consult/book)
│   ├── Doctor profiles (/doctors, /doctors/[name])
│   └── Pricing (/consult/pricing)
│
├── SHOP (/men)                          ← /men prefix preserved for /women in Phase 3
│   ├── Premature ejaculation (/men/premature-ejaculation)
│   ├── Erectile dysfunction (/men/erectile-dysfunction)
│   ├── Low stamina / libido (/men/low-stamina)
│   ├── Testosterone support (/men/testosterone)
│   ├── (View all)
│   └── PDPs (/men/[category]/[product])
│
├── LEARN (/learn)                       ← "Learn", not "Blog" — frames as education
│   ├── Premature ejaculation (/learn/premature-ejaculation)
│   ├── Erections (/learn/erections)
│   ├── Stamina & libido (/learn/stamina-libido)
│   ├── Testosterone (/learn/testosterone)
│   ├── Mental health & sex (/learn/mind-and-sex)
│   ├── Lifestyle & diet (/learn/lifestyle)
│   ├── Couples & relationships (/learn/couples)
│   └── Myths & facts (/learn/myths-facts)
│
├── ABOUT (/about)
│   ├── Our approach (/about/approach)
│   ├── Sourcing & testing (/about/sourcing)
│   ├── Our doctors (/about/doctors)
│   ├── Press (/about/press)
│   └── Careers (/about/careers)
│
├── ACCOUNT (/account)                   ← authed
│   ├── Dashboard (/account)
│   ├── My assessment (/account/assessment)
│   ├── My consults (/account/consults)
│   ├── My orders (/account/orders, /account/orders/[id])
│   ├── My subscription (/account/subscription)
│   ├── Addresses (/account/addresses)
│   ├── Payment methods (/account/payments)
│   └── Privacy & data (/account/privacy)   ← DPDP self-serve: export, delete
│
├── HELP (/help)
│   ├── FAQ (/help/faq)
│   ├── Shipping & delivery (/help/shipping)
│   ├── Returns & refunds (/help/returns)
│   └── Contact (/help/contact)
│
├── LEGAL (/legal)
│   ├── Terms of use (/legal/terms)
│   ├── Privacy policy (/legal/privacy)
│   ├── DPDP notice (/legal/dpdp)
│   ├── Telemedicine consent (/legal/telemed)
│   ├── Disclaimers (/legal/disclaimers)
│   └── Grievance officer (/legal/grievance)
│
└── PUBLIC TRACKING (/order/[token]/track)   ← token-auth, no login
```

### 2.2 URL Conventions

- **/men/ prefix preserved** to leave room for /women/ in Phase 3 without redirects.
- **Category slugs are condition-named for SEO** (`/men/premature-ejaculation`) — but PDPs use the renamed product (`/men/premature-ejaculation/sthir/`). The category slug carries the search intent; the product slug carries the brand discretion.
- **/learn instead of /blog** — frames as patient education, lifts trust.
- **Hyphens in slugs** (SEO standard); no underscores.
- **Trailing slash** consistent across the site (helps caching + canonical).
- **Deep-linkable saved-quiz URLs** are token-based and 30-day-expiring (`/quiz/result/r-x9fA…`); cannot be guessed and do not leak PII.
- **Public tracking URL** is also token-auth — never `/order/12345/track` (sequential, guessable).

### 2.3 Navigation

#### Primary (top nav, desktop)

```
[LOGO]   Take Assessment   Shop ▾   Doctors   Learn         [🔍] [Cart] [Account]
```

- "Take Assessment" gets the **highlighted/pill** treatment — it's the diagnostic-first wedge.
- "Shop" is a mega-menu (categories + featured product).
- Cart icon pulses subtly only when items present.

#### Mobile bottom nav (4 items)

```
[Home]   [Shop]   [Learn]   [Account]
```

- "Take Assessment" appears as a sticky FAB (floating action button) on home + category pages, *not* in the bottom nav (would crowd it).

#### Secondary nav (varies by page)

- **Category page:** sub-conditions strip + filter/sort
- **PDP:** breadcrumb only
- **Account:** left rail (desktop) / horizontal scroll (mobile)
- **Learn topic:** related-articles strip, related-product (only if doctor-validated map exists)

#### Footer

Five-column on desktop, accordion on mobile.

| Col 1 — Shop | Col 2 — Learn | Col 3 — Help | Col 4 — Company | Col 5 — Legal |
|---|---|---|---|---|
| Premature Ejaculation | PE | FAQ | About | Terms |
| Erectile Dysfunction | Erections | Shipping | Sourcing | Privacy |
| Low Stamina | Stamina | Returns | Doctors | DPDP Notice |
| Testosterone | Testosterone | Contact | Press | Telemed Consent |
| (View all) | Lifestyle | | Careers | Disclaimers |

**Below the columns (mandatory):**

- Grievance Officer name + email + phone (IT Rules 2021 + DPDP)
- Data Protection Officer email
- AYUSH license summary line + manufacturer block
- Compliance microcopy: *"Educational purposes; not a substitute for medical advice."*
- Language toggle (Hindi / English / Tamil-Telugu-Bengali-Marathi when Phase 2 ships)
- Social links (last; not a hierarchy signal)
- Copyright + entity name

### 2.4 Search & Filter Taxonomy

#### Search behaviour

- **Predictive suggestions** seeded with: condition names, ingredient names, doctor names, learn-topic slugs, product names.
- **Sensitive-search policy:** search queries are not logged against user IDs in analytics. Only aggregate, untied search-term frequency.
- **Empty result state** routes to assessment, not "no results found" — *"We couldn't find that. Want a doctor-built recommendation? Take the 4-min assessment."*

#### Filter taxonomy (catalog + category pages)

| Facet | Values | Notes |
|---|---|---|
| Concern | PE, ED, Low stamina/libido, Testosterone, Sleep & stress, Performance anxiety | Multi-select |
| Format | Capsules, Tablets, Syrup, Topical, Kit | Single-select expected |
| Dosing | Once-daily, Twice-daily, On-demand | |
| Price band | Under ₹500, ₹500-1500, ₹1500-3000, ₹3000+ | |
| Doctor recommendation | "Most-recommended for [condition]" | Surfaces panel-doctor preference, transparently |
| Pack size | 7-day, 30-day, 90-day | |

**Sort options:** Most popular · Price low-high · Price high-low · Doctor-recommended (default for first-time visitors).

---

## 3. User Flow Diagrams

### 3.1 Flow A — First-time visitor → quiz → recommendation → buy

```
     ┌──────────────────────────────┐
     │  Entry: ad / SEO / direct    │
     └──────────────┬───────────────┘
                    ▼
            ┌───────────────┐
            │   HOMEPAGE    │
            │   (or LP)     │
            └───────┬───────┘
                    │  primary CTA
                    ▼
            ┌───────────────┐
            │  QUIZ STEP 1  │  "What brings you here?"
            │  Intent split │  PE | ED | Low stamina | Just exploring
            └───────┬───────┘
                    ▼
            ┌───────────────┐
            │ QUIZ STEPS 2-N │  Branching: PEDT / IIEF-5 / lifestyle / red-flag
            └───────┬───────┘
                    │
       ┌────────────┴────────────┐
       │                         │
       ▼ (red flag triggered)    ▼ (no red flag)
┌──────────────┐          ┌──────────────────┐
│  Doctor-only │          │ Soft contact ask │
│  path        │          │ "Save to phone?" │
└──────┬───────┘          └────────┬─────────┘
       │                           │  (skip OK)
       ▼                           ▼
┌──────────────────┐       ┌────────────────────┐
│ Free consult     │       │ RESULT PAGE        │
│ booking          │       │ - Interpretation   │
│ (no product yet) │       │ - Recommended pkg  │
└──────┬───────────┘       │ - Doctor follow-up │
       │                   └────────┬───────────┘
       ▼                            │
   (consult)                        │
                  ┌─────────────────┼─────────────────┐
                  │                 │                 │
                  ▼                 ▼                 ▼
          ┌─────────────┐   ┌─────────────┐   ┌─────────────┐
          │ Talk to Doc │   │ Add to Cart │   │ Save / Share│
          │  (free)     │   │             │   │  / PDF      │
          └──────┬──────┘   └──────┬──────┘   └─────────────┘
                 │                 │
                 ▼                 ▼
         (doctor flow,        ┌─────────┐
          §3.4 below)         │  CART   │
                              └────┬────┘
                                   ▼
                       ┌──────────────────────┐
                       │  Discreet packaging  │
                       │  banner + bank-stmt  │
                       │  preview             │
                       └──────────┬───────────┘
                                  ▼
                            ┌───────────┐
                            │ CHECKOUT  │
                            └─────┬─────┘
                                  ▼
                       UPI / Card / COD / Pay-later
                                  ▼
                           ┌─────────────┐
                           │  CONFIRMED  │
                           └──────┬──────┘
                                  ▼
                       ──── post-purchase arc ────
                       Day 0 · 2 · 7 · 14 · 21 · 45 · 60 · 90
```

**Critical micro-decisions in this flow**

- **Soft contact ask before result page**: *optional, value-framed, skippable in one tap*. Gating it would crater quiz-completion rate (the PRD's #1 acquisition KPI).
- **Red-flag screen routes to doctor only — no product** is a compliance imperative (Telemed 2020 + Magic Remedies Act + duty of care). It is also a brand-trust moment: a brand that *won't* sell you something is more trustworthy than one that always does.
- **Cart shows the discreet packaging banner before the address step**: privacy reassurance lands *before* the user fills in personal data, not after.

### 3.2 Flow B — Returning user → reorder

```
[WhatsApp refill nudge]   OR   [Email refill reminder]   OR   [App push]
              │                          │                         │
              └──────────────┬───────────┴─────────────────────────┘
                             ▼
                  ┌─────────────────────┐
                  │  Token auth (one    │  No password needed if from WhatsApp link
                  │  tap from message)  │
                  └──────────┬──────────┘
                             ▼
                  ┌─────────────────────┐
                  │  ACCOUNT DASHBOARD  │
                  │  "Sthir runs out    │
                  │   in 9 days"        │
                  └──┬───────┬───────┬──┘
                     │       │       │
                     ▼       ▼       ▼
                 [Refill]  [Pause] [Adjust]
                     │       │       │
        ┌────────────┘       │       └─────────────┐
        ▼                    ▼                     ▼
┌──────────────┐    ┌────────────────┐    ┌────────────────┐
│ Confirm addr │    │ Pause confirm  │    │ Sub manager    │
│ + payment    │    │ "Resume any-   │    │ - Cadence      │
│ (one-tap if  │    │  time. We'll   │    │ - Pack         │
│  saved)      │    │  WhatsApp in   │    │ - Add/remove   │
└──────┬───────┘    │  30 days."     │    │ - Cancel       │
       ▼            └────────────────┘    └────────┬───────┘
┌──────────────┐                                   ▼
│ Order placed │                              [Save changes]
└──────┬───────┘
       ▼
[Day-0 confirmation; no need for "what to expect" series]
```

**Critical micro-decisions**

- Token-auth from a WhatsApp/SMS link bypasses password — this is a Suresh-unblock; password fatigue otherwise kills the refill loop.
- Pause is given equal billing with Refill on the dashboard. Hiding pause behind sub-management triggers DPDP-style "dark pattern" risk and erodes trust.
- Refill skips the new-user onboarding emails (we don't re-explain "what to expect").

### 3.3 Flow C — Skeptical user → blog → consult → buy

```
[Google search: "is ashwagandha safe for PE"]
              │
              ▼
┌────────────────────────────────────────┐
│  BLOG ARTICLE                          │
│  /learn/premature-ejaculation/         │
│   ashwagandha-evidence/                │
│  - Doctor byline (NMC #)               │
│  - Citations                           │
│  - Last reviewed date                  │
│  - Side-rail: free consult CTA         │
└──────────────────┬─────────────────────┘
                   │  (reads, leaves)
                   ▼
       [Email capture / retargeting tag]
                   │
                   ▼ (3-5 days later)
┌────────────────────────────────────────┐
│  Returns via retargeting / newsletter  │
│  → reads 1-2 more articles             │
└──────────────────┬─────────────────────┘
                   ▼
┌────────────────────────────────────────┐
│  CTA at end of 2nd article:            │
│  "Free 15-min consult.                 │
│   No purchase required."               │
└──────────────────┬─────────────────────┘
                   ▼
            [Consult booking]
                   ▼
            [Pre-consult intake]
                   ▼
            [Consent screen]
                   ▼
            [Doctor profile preview]
                   ▼
              [CONSULT CALL]
                   ▼
        Doctor → care plan + reorder link
                   ▼
┌────────────────────────────────────────┐
│  Post-consult message (email + WA):    │
│  - Care plan PDF                       │
│  - Recommended product (with 7-day     │
│    trial pack option)                  │
│  - "Questions? WhatsApp the doctor"    │
└──────────────────┬─────────────────────┘
                   ▼
              [PDP — pre-loaded with the doctor's pick]
                   ▼
              [Cart → Checkout → Order]
```

**Critical micro-decisions**

- **First conversion CTA is a free consult, not a purchase.** Skeptical users (especially Rohan) need a human to validate before they give us money. Trying to convert this segment with a discount kills trust.
- Doctor's care plan is the *bridge* — the reorder link comes from a clinical artifact, not a marketing message.
- Retargeting copy never names the condition; uses topic-cluster framing ("more on what causes [topic-area]").

### 3.4 Flow D — Doctor consult flow (booking → call → Rx → fulfilment)

```
                  [Entry: from quiz / blog / direct / refill]
                                    │
                                    ▼
                       ┌────────────────────────┐
                       │   SLOT PICKER          │
                       │   - Channel: video/    │
                       │     voice/text         │
                       │   - Language pref      │
                       │   - Next 4h or sched   │
                       └────────────┬───────────┘
                                    ▼
                       ┌────────────────────────┐
                       │   CONSENT SCREEN        │
                       │   (Telemed 2020 + DPDP) │
                       │   - Identity (OTP)      │
                       │   - Doctor relationship │
                       │   - Recording disclosed │
                       └────────────┬───────────┘
                                    ▼
                       ┌────────────────────────┐
                       │   PRE-CONSULT INTAKE    │
                       │   - Reuse quiz data     │
                       │   - Current meds        │
                       │   - Allergies           │
                       │   - Photo of any prior  │
                       │     Rx (optional)       │
                       └────────────┬───────────┘
                                    ▼
                       ┌────────────────────────┐
                       │   DOCTOR PROFILE        │
                       │   PREVIEW (pre-join)    │
                       │   - Photo, name, NMC #  │
                       │   - Languages           │
                       └────────────┬───────────┘
                                    ▼
                       ┌────────────────────────┐
                       │      CONSULT CALL       │
                       │   - 8-15 min            │
                       │   - Doctor takes notes  │
                       │     in clinical record  │
                       └────────────┬───────────┘
                                    ▼
                       ┌────────────────────────┐
                       │  POST-CONSULT (doctor   │
                       │  side):                 │
                       │  - Diagnosis / impr.    │
                       │  - Care plan            │
                       │  - Rx (if applicable —  │
                       │    digitally signed,    │
                       │    timestamped, NMC #)  │
                       └────────────┬───────────┘
                                    ▼
                       ┌────────────────────────┐
                       │  USER RECEIVES:         │
                       │  - Care plan PDF (WA +  │
                       │    email)               │
                       │  - Rx (if applicable)   │
                       │  - Reorder link         │
                       │  - Day-14 + Day-45      │
                       │    follow-ups auto-     │
                       │    booked               │
                       └────────────┬───────────┘
                                    ▼
                       ┌────────────────────────┐
                       │  IF PRODUCT PURCHASED:  │
                       │  → standard fulfilment  │
                       │    (discreet packaging, │
                       │    COD/UPI, post-       │
                       │    purchase emails)     │
                       └────────────────────────┘
```

**Critical micro-decisions**

- **Doctor profile is shown *before* the user joins the call** — a regulator-mandated consent point under Telemed 2020, and a trust moment for the user.
- **Auto-booked follow-ups** (Day 14, Day 45) are part of the post-consult artifact, not an upsell. They are also the lever for Day-90 adherence — see PRD §6.1 (north-star metric).
- **Rx generation must be a clinical artifact** — digital sign, timestamp, NMC # — not just a PDF. A registered online pharmacy partner can fulfil; a chemist cannot.

---

## 4. Wireframe Specifications

> Low-fidelity, written. For each screen: **Layout zones · Components · Hierarchy · Mobile vs Desktop differences**. Designer should treat each as a prose wireframe brief.

### 4.1 Home

**Layout zones (top → bottom)**
1. Top nav
2. Hero
3. How-it-works (3 steps)
4. Featured products
5. Doctor panel preview
6. Trust strip (AYUSH lic, COA, certifications, press)
7. Learn highlights (3 articles)
8. Footer

**ASCII (desktop)**
```
+------------------------------------------------------------------+
| [LOGO]   Take Assessment    Shop ▾   Doctors   Learn      [🔍][🛒][👤] |
+------------------------------------------------------------------+
|                                                                  |
|                       [Hero V1 / V2 / V3]                        |
|                                                                  |
|       [Take Free Assessment]   [Talk to a Doctor]                |
|                                                                  |
|       AYUSH licensed · 3rd-party tested · Plain packaging        |
+------------------------------------------------------------------+
|  HOW IT WORKS                                                    |
|  [1] Assess (4 min)   [2] Talk to a doctor   [3] Discreet ship   |
+------------------------------------------------------------------+
|  FEATURED FOR INDIAN MEN                                         |
|   ┌───────┐  ┌───────┐  ┌───────┐                                |
|   │ Sthir │  │  Tej  │  │Pravah │                                |
|   │  PE   │  │ T-sup │  │ ED    │                                |
|   └───────┘  └───────┘  └───────┘                                |
+------------------------------------------------------------------+
|  MEET A DOCTOR                                                   |
|   ┌──────┐  ┌──────┐  ┌──────┐  [See full panel →]               |
|   │ Dr X │  │ Dr Y │  │ Dr Z │                                   |
|   └──────┘  └──────┘  └──────┘                                   |
+------------------------------------------------------------------+
|  WHAT WE PUBLISH (3 latest articles)                             |
+------------------------------------------------------------------+
|  TRUST STRIP: AYUSH lic · COA · GMP · Press logos                |
+------------------------------------------------------------------+
|  FOOTER (5-col)                                                  |
+------------------------------------------------------------------+
```

**Components**
- Hero: eyebrow chip, H1, sub-head, two CTAs (primary + secondary), trust microline.
- How-it-works: 3 cards with icons (line-art, not realistic — clinical feel).
- Featured products: card = product image, name, one-line, "From ₹X", CTA (View, not Buy — over-stepping).
- Doctor panel: card = headshot, name, qualifications, NMC #, languages.
- Trust strip: line-art icons + small text. No emojis.
- Learn: 3 cards with article hero image + title + read-time + doctor byline.

**Hierarchy & priority** Hero > Featured products > How-it-works > Doctor panel > Learn > Trust strip > Footer. Hero is the only above-the-fold element on mobile.

**Mobile vs Desktop**
- Mobile: hero CTAs stack vertically; featured products → horizontal scroll snap; doctor panel → 1-up carousel; how-it-works → 1-up carousel; bottom nav fixed; assessment FAB sticky.
- Desktop: hero CTAs side-by-side; products in 3-up grid; doctor panel in 3-up grid; how-it-works in 3-up grid.

### 4.2 Category page (e.g., `/men/premature-ejaculation/`)

**Layout zones**
1. Top nav
2. Category hero (one-liner + condition explainer + free assessment CTA)
3. Filter rail (left desktop, drawer mobile)
4. Product grid
5. Doctor recommendation banner ("Most-recommended for PE: [Sthir]")
6. Education block (3 most-read learn articles for this condition)
7. FAQ accordion
8. Footer

**Components**
- Category hero: H1 ("Premature Ejaculation"), 2-3 sentence explainer in plain language (not clinical), AYUSH compliance microcopy.
- Filter rail: facets from §2.4. Each facet collapsible.
- Product card: image, name, one-line outcome, doctor-recommend badge if applicable, price-band label, CTA.
- Doctor recommendation banner: photo + quote + "see why" expander.
- Education block: card = title, doctor byline, last-reviewed date.
- FAQ: 6-8 entries, accordion.

**Hierarchy & priority** Category hero (with assessment CTA) > Doctor recommendation > Product grid > Education > FAQ.

**Mobile vs Desktop**
- Mobile: filter rail collapses to a top "Filters" button → drawer; products in 1-2 up grid.
- Desktop: filter rail visible left; products 3-4 up.

### 4.3 PDP (`/men/premature-ejaculation/sthir/`)

**Layout zones**
1. Top nav + breadcrumb
2. Above-fold (visuals + buy box)
3. Benefits
4. Ingredients with COA link
5. How it works (mechanism)
6. Timeline (week-by-week)
7. FAQs
8. Reviews (anonymised)
9. Doctor quote
10. Cross-sell (very limited, doctor-validated only)
11. Compliance footer

**ASCII (desktop above-fold)**
```
+------------------------------------------------------------------+
|  Home › PE › Sthir                                               |
+------------------------------------------------------------------+
|  ┌──────────────────┐    EYEBROW: AYUSH-licensed APM · Lic # XXX |
|  │                  │                                            |
|  │   [Plain box     │    ## Sthir                                |
|  │    product       │    Daily Ayurvedic support for steadier    |
|  │    photo]        │    stamina.                                |
|  │                  │                                            |
|  └──────────────────┘    ★★★★☆ 4.6 · 1,247 anon reviews           |
|                                                                  |
|  [Image carousel:        Recommended by 4 of 5 panel doctors     |
|   pack, ingredients,     for mild-to-moderate PE.                |
|   COA snapshot,                                                  |
|   batch QR]              Pack:                                   |
|                          ( ) 7-day trial — ₹399                  |
|                          (●) 30-day pack — ₹1,499                |
|                          ( ) 90-day pack — ₹3,899 (save ₹598)    |
|                                                                  |
|                          [   Add to cart   ]                     |
|                          [   Talk to a doctor first (free)   ]   |
|                                                                  |
|                          ▢ Plain packaging · WLNS RETAIL on bill |
+------------------------------------------------------------------+
```

**Components**
- Buy box: pack-size selector (radio), price, primary CTA, secondary CTA (consult), discreet-packaging confirmation strip.
- Visual block: 4-image carousel (pack, ingredients close-up, COA snapshot, batch QR). No "lifestyle" stock photos.
- Benefits: 3-4 outcome bullets with line-icons.
- Ingredients: full table (name, mg, source, tested for) + COA link.
- How it works: 2-3 paragraphs, plain language, doctor-bylined.
- Timeline: 4-row table (Week 1 / 2-3 / 4-6 / 8-12).
- FAQs: 8 entries, accordion.
- Reviews: anonymised first-name + city + age, with verified-buyer badge.
- Doctor quote: photo + quote + reg #.
- Cross-sell: max 1, only when doctor-validated map exists. Never algorithmic in this category.
- Compliance footer: AYUSH lic, manufacturer, disclaimer.

**Hierarchy & priority** Above-fold (buy box + visuals) > Benefits > Ingredients/COA > How it works > Timeline > FAQs > Reviews > Doctor quote > Cross-sell > Compliance.

**Mobile vs Desktop**
- Mobile: visuals stack above buy box; sticky "Add to cart" bar appears after scrolling past the buy box; FAQs collapse to accordion.
- Desktop: visuals left, buy box right (60/40 split).

### 4.4 Symptom Quiz (multi-step)

**Layout zones (per step)**
1. Slim top bar (logo only — no nav, reduces distraction)
2. Progress indicator + step count
3. Question + answer options
4. Skip / Back
5. Save progress (subtle)
6. Privacy reassurance footer ("Your answers are never shown to anyone but you and your doctor.")

**ASCII (single quiz step, mobile)**
```
+----------------------------------+
|  [LOGO]                  [✕ Exit]|
+----------------------------------+
|  ████████░░░░░░░░  Step 5 of 14  |
+----------------------------------+
|                                  |
|  How often do you finish before  |
|  you (or your partner) would     |
|  prefer?                         |
|                                  |
|  ( ) Almost never                |
|  ( ) Sometimes                   |
|  ( ) Often                       |
|  ( ) Almost always               |
|                                  |
|  [   Continue   ]                |
|                                  |
|  ‹ Back   ·   Save progress      |
+----------------------------------+
|  🛡 Anonymous · No login needed   |
+----------------------------------+
```

**Components**
- Progress: animated bar + "Step N of M".
- Question: H2-sized, max 18 words, plain language; clinical term + Hindi gloss when first introduced.
- Options: radio (single-select) or multi-select chips. Inputs are large (44px+) for thumb-tap.
- Skip / Back: text-link only, never primary visual.
- Save progress: text-link with tooltip — opens a soft-capture modal (phone OR email, optional).
- Privacy reassurance: small, persistent, never alarmist.

**Hierarchy & priority** Question > Options > Continue > Progress > Privacy reassurance > Skip/Back > Exit.

**Mobile vs Desktop**
- Mobile: full-screen single-question; thumb-zone CTA at bottom.
- Desktop: centered card, 480-560px wide; same single-question paradigm — *do not* show 5 questions per page (drop-off doubles).

**Sensitive-topic safeguards (every step)**
- "Exit" (top right) confirms with one tap; no dark-pattern friction.
- Quiz state held in localStorage + tokenized resume URL (sent via SMS/WhatsApp on save).
- Browser tab title is generic: *"Health Assessment"*, never *"PE Quiz"*.

### 4.5 Cart

**Layout zones**
1. Top nav
2. Cart items
3. **Discreet packaging banner** (between items and totals)
4. Bank-statement preview
5. Promo / coupon (collapsible)
6. Subtotal
7. Primary CTA (Checkout)
8. Trust strip
9. Footer

**ASCII (mobile)**
```
+----------------------------------+
|  [Back]    Your cart       [✕]  |
+----------------------------------+
|  ┌──────────────────────────┐    |
|  │ Sthir · 30-day pack      │    |
|  │ Qty 1                    │    |
|  │ ₹1,499        [Edit][🗑]  |    |
|  └──────────────────────────┘    |
+----------------------------------+
| 🛡 Plain brown packaging.        |
|    No logo. No brand on bill.    |
|    Bank statement: WLNS RETAIL.  |
+----------------------------------+
|  Subtotal           ₹1,499       |
|  Shipping           Free          |
|  Total              ₹1,499       |
+----------------------------------+
|  [   Proceed to Checkout   ]     |
+----------------------------------+
|  Promo code? [add]               |
+----------------------------------+
|  Refunds · 90-day money-back     |
|  AYUSH licensed · COA on PDP     |
+----------------------------------+
```

**Components** as above. Discreet packaging banner is **not dismissable** — every cart view shows it.

**Hierarchy & priority** Items > Discreet packaging banner > Subtotal > Checkout CTA > Promo > Trust > Footer.

**Mobile vs Desktop**
- Mobile: full-width single column.
- Desktop: cart items left, summary + CTA right (sticky on scroll).

### 4.6 Checkout (with COD)

**Layout zones**
1. Slim top bar (logo + secure-checkout indicator)
2. Steps indicator (Address → Delivery → Payment → Review)
3. Address form
4. Pincode serviceability check (inline)
5. Delivery date selector (with weekend highlighted for joint-household discretion)
6. Payment selector
7. Subscription opt-in (default OFF, see PRD §5.4)
8. Order summary (sticky)
9. Place order CTA + compliance microcopy

**Components — Payment selector**
```
Pay with:
( ) UPI         [Most popular]
( ) Card (Credit / Debit)
(●) Cash on Delivery
( ) Pay Later (Simpl / LazyPay)
```

**COD-specific micro-design**
- ₹49 COD handling fee surfaced *upfront*, never hidden until final step.
- COD slip will be unmarked: explicit microcopy *"Your COD slip won't show product details."*
- Pincode-serviceability check disables COD if region has been flagged for high-RTO; explains why ("COD currently unavailable in this pincode — try UPI for ₹49 off").

**Subscription opt-in**
- Default unchecked.
- Copy: *"Refill every 30 days, cancel anytime, 48-hour pre-charge alert."*
- DPDP-aligned: separate consent line.

**Compliance microcopy below CTA**
- "Ayurvedic proprietary medicine — see disclaimer."
- "By placing this order you agree to the Telemedicine consent and Privacy notice."

**Mobile vs Desktop**
- Mobile: stepped/single-screen-per-step (4 micro-screens) — fewer fields per screen, far better completion.
- Desktop: single-page, 60/40 split (form left, summary right sticky).

### 4.7 Account Dashboard

**Layout zones**
1. Top nav
2. Greeting + privacy badge ("Anonymous-friendly account")
3. Quick-status card (active subscription, days to refill OR last order)
4. Upcoming consult card (if any)
5. Quick actions (Refill · Pause · Book consult · Manage subscription)
6. Recent orders (collapsed)
7. Privacy & data center entry (DPDP self-serve)
8. Help shortcut

**Components**
- Status card: prominent — the dashboard's primary job is to show "what's the next thing".
- Quick actions: 4 large buttons; mobile = 2x2 grid; desktop = 4-up row.
- Privacy & data center: separate card with a subtle lock icon, links to export-data, delete-account, consent management.

**Hierarchy & priority** Status card > Upcoming consult > Quick actions > Recent orders > Privacy center > Help.

### 4.8 Consult Booking

**Layout zones**
1. Top nav
2. Brief explainer ("Free 15-min consult. Anonymous. Doctor-led.")
3. Channel selector (video / voice / text)
4. Language selector
5. Slot picker (next 4h + scheduled)
6. Doctor selection (or auto-assign)
7. Pre-consult intake summary (reused quiz data)
8. Consent screen (gated CTA)
9. Confirmation

**Components**
- Channel selector: 3-tile choose-one. Includes a microcopy line under "Voice" — *"Best on weak network"* (Tier-2/3 nudge).
- Slot picker: today + 7-day rolling. Time-slot density shown.
- Doctor selection: cards with photo, name, qualifications, NMC #, languages, "next available". Default = "Pick best for me" (auto-assign).
- Consent: must scroll-to-bottom + tap "I agree" — Telemed 2020 + DPDP requirement, also a trust moment.

**Mobile vs Desktop**
- Mobile: full-width vertical stack; slot picker scrolls horizontally.
- Desktop: 60/40 (slot picker left, doctor card right).

### 4.9 Order Tracking

**Layout zones**
1. Order header (ID, neutral wording: "Your package")
2. Status timeline (Placed → Packed → Shipped → Out for delivery → Delivered)
3. Courier name + tracking ID — **never the product name on this screen**
4. Estimated delivery (with weekend redirect option)
5. Reschedule / address change (if pre-shipment)
6. Help (link to WhatsApp + grievance)

**Critical privacy detail** This is one of the few screens that may be visible over a user's shoulder in a shared device context. Every label uses neutral words. No SKU name, no brand-product-name, no condition reference. The product name only appears under "Order details" which is collapsed by default.

**Mobile vs Desktop**
- Mobile: full timeline visible without scroll; collapse "Order details" by default.
- Desktop: timeline horizontal; details panel right-aligned.

### 4.10 Blog Index (`/learn`)

**Layout zones**
1. Top nav
2. Hero: "Honest, doctor-reviewed answers to questions about men's sexual health. In English & Hindi."
3. Topic cluster grid (8 topics)
4. Featured / latest article rail
5. Doctor-bylined section ("New from our doctors")
6. Newsletter sign-up (privacy-respectful — explicit about *what* we'll send and *how often*)
7. Search
8. Footer

**Components**
- Topic cluster: 8 cards, each topic title + 1-line description + article count.
- Article card: hero image (abstract or anatomical line-art, never stock-bedroom), title, doctor byline, last-reviewed date, read-time.
- Newsletter: explicit copy — *"One email a week. No discount spam. Unsubscribe in one tap."*

### 4.11 Blog Article (`/learn/premature-ejaculation/[slug]/`)

**Layout zones**
1. Top nav
2. Article header: title, doctor byline (photo, name, qualifications, NMC #), last-reviewed date, read-time
3. Table of contents (sticky on desktop)
4. Article body
5. Citations (numbered, expandable)
6. Disclaimer block (educational only, not medical advice)
7. Related products (if and only if doctor-validated map exists)
8. Related articles (3 cards)
9. Consult CTA (sticky bottom-right desktop, inline at end of article mobile)
10. Footer

**Editorial rules in article body**
- Plain anatomical language, never euphemistic
- Citations for any prevalence, dosage, or efficacy claim
- "Last medically reviewed by Dr. X on [date]" prominent
- No celebrity/founder content here — this is the doctor's voice, not the brand's marketer

**Mobile vs Desktop**
- Mobile: article body full-width; ToC accessible via sticky button "On this page".
- Desktop: 3-column (ToC left, article center, related-content/CTA right).

---

## 5. Privacy & Discretion Patterns

> The brand promises *"private, not secret"*. Patterns must make privacy feel like dignity, not concealment. Each pattern has a screen, a default, and an override.

### 5.1 Discreet Packaging Explainer — Placement Map

| Surface | Treatment | Required? |
|---|---|---|
| **Cart** | Banner above totals, non-dismissable: *"Plain brown packaging. No logo. Bank statement: WLNS RETAIL."* | Yes |
| **PDP** | Below price, microcopy line + small icon | Yes |
| **Checkout — Address step** | Microcopy under "Address" field: *"Courier label sender will read 'WLNS Retail Pvt Ltd'."* | Yes |
| **Order confirmation page + email** | Confirmation card: *"Plain packaging on the way."* | Yes |
| **WhatsApp delivery message** | *"Your order is out for delivery. Courier will message from a regular number — no brand mention."* | Yes |
| **Footer trust strip** | Icon + line *"Plain packaging on every order."* | Yes |
| **Account dashboard** | Subtle line in privacy center | Optional |
| **First-time onboarding** | Mention as one of three differentiators in the welcome email | Yes |

### 5.2 Screen-Privacy Patterns ("Incognito Mode")

- **Quick-exit on every quiz step.** "Exit" button in top-right closes immediately and routes to a neutral page (e.g., wikipedia.org or about:blank). One tap, no friction.
- **Browser tab titles are generic.** Quiz: *"Health Assessment"*. PDP: *"Wellness · [Brand]"* — never *"Sthir for Premature Ejaculation"*. Search: *"Search · [Brand]"*. Article: *"[Article topic] · [Brand] Learn"* (the topic is benign at the cluster level, e.g., "Stamina · Learn").
- **Favicon is brand-only.** No emoji, no symbol that telegraphs the category.
- **Auto-logout after 5 minutes idle** on shared devices. Detect by canvas-fingerprint hint of multi-user device (if non-invasive) or by user-set toggle in privacy center: *"This is a shared device."*
- **"Forgot to logout?" notification** at the start of next session if the previous session never explicitly ended.
- **No autocomplete on email/phone fields by default** in checkout (use `autocomplete="off"` where the user has flagged shared-device).
- **Browser history opt-out** prompt at first quiz completion: *"Hide [Brand] from your browser history? Tap to learn how."* (Walkthrough for Brave/Chrome/Safari Incognito.)

### 5.3 Anonymous Quiz — Sign-up Deferral Pattern

- **Quiz starts with zero gating.** No email, phone, or login required to begin or complete.
- **Soft contact ask is *value-framed*** — *"Save your assessment to your phone"* — placed *after* the user has clicked through 8+ questions (sunk-cost reduces drop-off, but the ask is still skippable).
- **Saved-quiz resume URL** is token-based (random 12-char string), 30-day-expiring, one-time-replaceable. Never sequential, never PII-derived.
- **Account creation is deferred to first purchase.** A user can take a quiz, see results, book a free consult, *and complete the consult* without creating a password-protected account. Token-auth via WhatsApp/SMS is sufficient.
- **Even after account creation, anonymous browsing remains the default** — toggling "browsing history" off is in the privacy center, on by default = OFF.

### 5.4 SMS / Email / Push — Category-Concealing Content Rules

**Sender identity**
- Email sender: `[Brand] Care <care@[brand].in>` — never `<pe-support@>` or `<urology@>`.
- WhatsApp Business display name: `[Brand] Wellness` (Meta Business approval submitted under "Health & Wellness", never under "Sexual Health" — affects template approvals).
- SMS sender ID: `[Brand]` 6-character DLT (TRAI Telecom Commercial Communications Customer Preference Regulations) — generic.

**Subject lines & preview text**
- Order updates: *"Your order is out for delivery"*, *"Your order is on the way"*, *"Order confirmed"*. Never include SKU name in the subject.
- Refill reminders: *"Your pack runs out next week"*, *"Last 24 hours to confirm refill"*. SKU only in the body, after open.
- Adherence nudges: *"One question, one tap"*. No condition mention.
- Welcome series: *"You took the first step. Here's what's next."* No condition mention.

**Body copy — neutral wording rules**
- "Your package" / "Your order" — never "Your supplement" or "Your medicine".
- Product name (Sthir / Tej / Pravah) is allowed in body because the renamed SKUs are condition-agnostic.
- Tracking link in WhatsApp — preview only shows "Track" + URL, never product name.
- Doctor follow-up reminders use neutral framing: *"Your free Day-21 follow-up with Dr. X is ready to book"* — never *"Your PE check-in"*.

**Push notifications**
- Locked-screen text always benign: *"You have a new message from [Brand] Care"* — never the message body.
- App icon badge only; no condition-specific copy on the lock screen.

### 5.5 Other High-Trust Patterns

- **Bank statement preview at checkout.** Render the actual descriptor as a graphic on the checkout review step: *"This will appear on your bank statement: WLNS RETAIL"*. Removes a top-3 abandonment driver.
- **Saturday/Sunday delivery default-suggested for joint-household pincodes.** Detect probabilistically (pincode density + survey data) and surface weekend dates first in the picker — without forcing.
- **"Discreet delivery instructions" optional field** at checkout (e.g., "Leave at door, don't ring bell").
- **Doctor video — neutral background option.** When a doctor records video for site/marketing, offer a "no clinical signage" set — protects against on-call awkwardness if the user shares their screen.
- **DPDP self-serve.** Privacy center supports: data export (full transcript, quiz, consult notes), account delete (cascading), consent history (what we have asked, when, what user said, ability to withdraw). 30-day SLA is the legal max — target 7.
- **Anonymous reviews are the default.** Verified-buyer reviews show first-name + city + age — never full name or photo. Users who want to share their full name must opt-in twice (settings + per-review).
- **Anonymous community Q&A (Phase 2)** uses pseudonymous handles only, with strong moderation; never tied to purchase/order data; never linkable across threads to the same user externally.
- **Doctor-call recording disclosure.** If consult is recorded for quality/compliance, *"This call may be recorded for quality and clinical record purposes. You can request the recording or its deletion at any time."* — said at start of call AND in the consent screen. Never auto-record without disclosure.

---

## 6. Open Questions for Design + Engineering

1. **Quiz state persistence model:** localStorage + tokenized URL, OR server-side tokenized record? *(Trade-off: localStorage is more private but risks loss on device clear; server-side is recoverable but requires DPDP-grade encryption + retention policy.)* Recommend: server-side with 30-day expiry + clear delete-on-completion path.
2. **Token-auth via WhatsApp:** legal review needed on whether one-tap WA-link login meets the "reasonable security safeguards" bar under DPDP §8(5). May need OTP fallback as second factor for any consult/Rx access.
3. **Bottom-nav assessment FAB conflict on mobile:** if users have low-bottom-bezel phones (iPhone Pro models), thumb-rest hits FAB. Test with min 8 devices.
4. **Hindi + Devanagari render quality** at small sizes (mobile body text < 14px). Pick a Hindi typeface that ships before launch with confirmed legibility on 1x density screens (low-end Android still common in Tier-2/3).
5. **COD pincode model:** real-time RTO-risk score per pincode is a Phase-2 ambition; for MVP, use static pincode allowlist + carrier feasibility table. Engineering should design with the upgrade path in mind.

---

## 7. Designer Handoff Checklist

For the UI designer to use this doc:

- [ ] Lift sitemap (§2.1) into the navigation system in Figma
- [ ] Implement primary nav (§2.3) at desktop + mobile bottom nav at mobile
- [ ] Wireframe each of the 11 key screens (§4) at LF first → MF → HF
- [ ] Design quiz step component as a reusable variant (§4.4)
- [ ] Design discreet-packaging banner as a reusable component (§5.1)
- [ ] Design empty/error/404 states using copy from BRAND.md §4.5
- [ ] Build a "neutral-tab-title" prototype to demo §5.2 to founders
- [ ] Specify 5-min idle-logout behaviour with engineering
- [ ] Spec the public order-tracking screen *without* product name in the URL (§5.4)
- [ ] Build component-level Hindi parity from day 1; do not retrofit
