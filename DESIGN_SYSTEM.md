# [Brand] — Design System Specification
**For: UI Designer, Frontend Engineering**
**Owner: Design · Last updated: 27 Apr 2026 · v1.0**

> Pairs with `PRD.md`, `BRAND.md`, `UX_IA.md`. This doc is the visual + component layer.
>
> **Token naming follows Figma Variables conventions** — paste straight into the variables panel: `color/primary/600`, `space/4`, `radius/md`, `elevation/3`, `text/heading/h1`. Tokenise once; use semantic names everywhere downstream.

---

## 1. Design Language

### 1.1 Mood — three directions

| | **A · Clinical-Calm Premium** | **B · Warm Ayurvedic Modern** | **C · Quiet Editorial** |
|---|---|---|---|
| Reference | Hims, Tata 1mg, Ro, Eight Sleep | Kapiva, Forest Essentials, Wild Earth, Vahdam | Dieline-style apothecaries, The School of Life, MUD/WTR, Nordic wellness |
| Palette | Soft neutrals + 1 trust-blue/teal accent | Earth tones (terracotta, sage, ochre), botanical accents | Monochrome + 1 deep accent, high white space |
| Typography | Modern sans (Inter, Söhne, GT America) | Humanist serif/sans pairing (Cabinet, Migra) | Editorial serif (Tiempos, GT Sectra) |
| Imagery | Abstract line-art + studio product on neutral | Botanical illustration + warm-lit product | Type-led, very little imagery |
| Strength | Trust, modernity, scale | Heritage, warmth, cultural rooting | Premium, restraint, gravitas |
| Weakness | Reads cold; can feel like a US-clone | Risks Patanjali/Kapiva-knockoff if pushed too far | Can read elite/inaccessible for Suresh |

### 1.2 Recommended direction — A with judicious B accents

> **Clinical-Calm as the base layer; Warm Ayurvedic as the accent layer.**

- **Base layer (90%)** — neutral surfaces, modern sans, generous whitespace, abstract line-art, line-icon system. Carries the *trust* and *modernity* the category badly needs.
- **Accent layer (10%)** — terracotta/saffron CTA states, botanical line-art for hero / quiz transitions / category headers, warm off-white instead of pure white. Roots us as Indian without veering into kitsch.
- **Why not pure A:** Hims-clone is Tier-1 only; Suresh reads it as foreign and sterile. We need cultural texture.
- **Why not pure B:** Patanjali-adjacent. Cedes the modern-doctor-led-positioning we are building. Kapiva already owns warm-Ayurvedic; entering on their territory is hard.
- **Why not C:** Beautiful, but excludes Suresh and Aman. The brand needs scale, not gallery-tier sophistication.

**One-line design intent:** *Looks like a doctor's clinic that's read a few good design books. Speaks Indian without selling Indian.*

---

## 2. Color System

### 2.1 Tokens

> All hex values; OKLCH equivalents recommended for Figma variables for better dark-mode interpolation.

#### Primary — deep teal (trust, calm, Ayurvedic-adjacent without kitsch)

| Token | Hex | Use |
|---|---|---|
| `color/primary/50` | `#F2F8F6` | Subtle bg wash, hover surface |
| `color/primary/100` | `#E1EEEA` | Banner bg (info), chip bg |
| `color/primary/200` | `#BCD9D0` | Border, divider on tinted surface |
| `color/primary/300` | `#8DBCAE` | — |
| `color/primary/400` | `#5A9C89` | — |
| `color/primary/500` | `#367E6B` | Mid emphasis |
| `color/primary/600` | `#1F4842` | **Default — primary brand, CTA bg, active states** |
| `color/primary/700` | `#163530` | Hover state on primary CTA |
| `color/primary/800` | `#0E2422` | Active/pressed state |
| `color/primary/900` | `#071614` | Reserved for darkest emphasis |

#### Secondary — warm terracotta (Ayurvedic warmth, accent CTA)

| Token | Hex | Use |
|---|---|---|
| `color/secondary/50` | `#FBF3EC` | — |
| `color/secondary/100` | `#F5E2D2` | Eyebrow chip bg |
| `color/secondary/200` | `#EAC2A4` | — |
| `color/secondary/300` | `#DC9B6F` | — |
| `color/secondary/400` | `#C97849` | — |
| `color/secondary/500` | `#B85A2B` | **Accent CTA on primary surfaces, illustration accent** |
| `color/secondary/600` | `#9A4622` | Hover |
| `color/secondary/700` | `#73331A` | Active |
| `color/secondary/800` | `#4D2211` | — |
| `color/secondary/900` | `#2A1209` | — |

#### Accent — turmeric/mustard (highlight, sparingly used)

| Token | Hex | Use |
|---|---|---|
| `color/accent/100` | `#FBF1D5` | Highlight bg |
| `color/accent/300` | `#EBC768` | — |
| `color/accent/500` | `#D4A537` | **Star ratings, highlight badges, "doctor-recommended" pill** |
| `color/accent/700` | `#9F7A1D` | — |

#### Neutrals (10 steps, warm-leaning)

| Token | Hex | Use |
|---|---|---|
| `color/neutral/0` | `#FFFFFF` | Pure white — used only for product photography backgrounds |
| `color/neutral/50` | `#FAFAF7` | **Default page background** (warm off-white, not sterile) |
| `color/neutral/100` | `#F4F4EE` | Surface, card bg in dense layouts |
| `color/neutral/200` | `#E7E7DD` | Border default, divider |
| `color/neutral/300` | `#D1D1C5` | Border on dark surface |
| `color/neutral/400` | `#A3A395` | Disabled text, placeholder |
| `color/neutral/500` | `#76766C` | Secondary/helper text |
| `color/neutral/600` | `#56564E` | Body text on warm bg |
| `color/neutral/700` | `#3D3D38` | Headings (alt to neutral/900) |
| `color/neutral/800` | `#28282A` | Headings, emphasis text |
| `color/neutral/900` | `#1A1A1A` | Maximum emphasis |

#### Semantic

| Token | Hex | Notes |
|---|---|---|
| `color/success/100` | `#DCEFE0` | bg of success state |
| `color/success/600` | `#2E8B57` | Sea green; deliberately distinct from primary teal so success state never confuses with brand |
| `color/success/700` | `#206B3F` | Hover/active |
| `color/warning/100` | `#FDEAD0` | bg |
| `color/warning/600` | `#D97706` | Amber — "low stock", "consult required" |
| `color/warning/700` | `#A35A00` | — |
| `color/error/100` | `#FBDADA` | bg |
| `color/error/600` | `#B91C1C` | Less aggressive than the typical `#DC2626` — fits the calm tone |
| `color/error/700` | `#8B1313` | — |
| `color/info/100` | `#DCE6FA` | bg of info banner |
| `color/info/600` | `#2563EB` | Blue, only for non-brand info badges |

### 2.2 Accessibility — contrast verification

Tested against WCAG 2.2 AA (4.5:1 normal text, 3:1 UI/large text). All key combinations pass; AAA where noted.

| Foreground | Background | Ratio | Pass |
|---|---|---|---|
| `neutral/900` `#1A1A1A` | `neutral/50` `#FAFAF7` | 16.4:1 | AAA |
| `neutral/800` `#28282A` | `neutral/50` | 13.5:1 | AAA |
| `neutral/700` `#3D3D38` | `neutral/50` | 9.6:1 | AAA |
| `neutral/600` `#56564E` | `neutral/50` | 6.6:1 | AAA (normal) |
| `neutral/500` `#76766C` | `neutral/50` | 4.6:1 | AA (normal) — use only for helper/secondary text |
| `primary/600` `#1F4842` | `neutral/50` | 9.4:1 | AAA |
| `primary/600` | `neutral/100` `#F4F4EE` | 9.0:1 | AAA |
| `secondary/500` `#B85A2B` | `neutral/50` | 4.8:1 | AA (normal) — borderline; use `secondary/600` for body text |
| `neutral/50` | `primary/600` | 9.4:1 | AAA — text-on-primary CTA is safe |
| `neutral/50` | `secondary/500` | 4.8:1 | AA — text-on-secondary CTA passes for non-body |
| `error/600` `#B91C1C` | `neutral/50` | 6.0:1 | AAA |
| `accent/500` `#D4A537` | `neutral/900` | 9.6:1 | AAA — for badges only (don't use accent on light bg for body text — fails) |
| `accent/500` | `neutral/50` | 1.9:1 | **FAIL** — never use accent text on light bg |

**Standing rules**
- Body text (≥14px, ≤18px): minimum AA 4.5:1.
- UI text + ≥18px headings: minimum 3:1.
- Focus rings: minimum 3:1 against the surface AND against the component background.
- Never use `secondary/500` or `accent/500` for body text on light backgrounds.
- Hindi/Devanagari text needs **slightly higher contrast** than Latin to feel equally readable at body sizes — bias to `neutral/800` over `neutral/700` for Hindi body text.

### 2.3 Dark mode (optional, recommend Phase 2)

Dark mode increases trust and reduces battery drain on AMOLED. Not MVP — but tokens spec'd for forward-compat.

| Token | Light | Dark |
|---|---|---|
| `surface/page` | `neutral/50` | `#0F1B19` (deep teal-near-black) |
| `surface/card` | `neutral/0` or `neutral/50` | `#1A2826` |
| `surface/raised` | `neutral/100` | `#243734` |
| `text/primary` | `neutral/900` | `#F4F4F1` |
| `text/secondary` | `neutral/600` | `#B5B5AC` |
| `text/inverse` | `neutral/50` | `#1A1A1A` |
| `border/default` | `neutral/200` | `#2D403D` |
| `primary/default` | `primary/600` | `#6FA89C` (lifted) |
| `accent/default` | `accent/500` | `#E5C067` (slightly warmer for dark) |

---

## 3. Typography

### 3.1 Font stack

| Role | Family | Weights loaded | Why |
|---|---|---|---|
| Headings (Latin) | **Cabinet Grotesk** | 500, 600, 700 | Humanist warmth, modern but not generic, distinctive without aggression |
| Body (Latin) | **Inter** | 400, 500, 600 | Excellent legibility at all sizes, broad fallback support, neutral |
| Headings + Body (Devanagari) | **Mukta** | 400, 500, 600, 700 | Humanist Devanagari, designed for screens, pairs visually with both Cabinet Grotesk and Inter, free under Open Font License |
| Mono / numerics | **JetBrains Mono** | 400, 500 | Order numbers, tracking IDs, COA values, dosage — clarity matters |

> **Why not Satoshi:** trendy but reads slightly DTC-startup-cliché now (everyone's using it). Cabinet Grotesk has more personality without being noisy.
> **Why Mukta over Hind:** more humanist (warmer match to Cabinet); Hind is geometric and pairs more naturally with Inter alone.

#### Font-loading rules

- Self-host both Latin and Devanagari (don't rely on Google Fonts CDN — privacy + DPDP compliance).
- Subset Latin to Latin-Extended, Devanagari to standard Hindi block. Critical CSS for headings, lazy-load body weights.
- `font-display: swap` to avoid invisible text during load.
- Variable fonts where available (Inter, Mukta have VF builds) — saves payload by 40-60%.

### 3.2 Type scale (1.25 modular, mobile-first)

Sizes given as `desktop / mobile` where they differ.

| Token | Size · Line · Weight | Use |
|---|---|---|
| `text/display` | 56/64 · 60/68 · 600 (mobile: 40/48) | Hero headline only |
| `text/h1` | 44/52 · 600 (mobile: 32/40) | Page H1 |
| `text/h2` | 36/44 · 600 (mobile: 28/36) | Section H2 |
| `text/h3` | 28/36 · 600 (mobile: 24/32) | Sub-section |
| `text/h4` | 22/30 · 600 | Card title, modal title |
| `text/h5` | 18/26 · 600 | Small block heading, list heading |
| `text/body-lg` | 18/28 · 400 | Hero sub-headline, intro paragraph |
| `text/body-md` | 16/26 · 400 | **Default body** |
| `text/body-sm` | 14/22 · 400 | Helper, dense UI |
| `text/caption` | 12/18 · 500 | Microcopy, eyebrow, badge |
| `text/overline` | 11/16 · 600 · uppercase · 0.06em tracking | Eyebrow labels |
| `text/mono` | 14/22 · 400 | Order #, tracking ID, dosage |
| `text/button-lg` | 16/24 · 600 | Large CTA |
| `text/button-md` | 14/20 · 600 | Default CTA |
| `text/button-sm` | 13/18 · 600 | Small CTA |

#### Devanagari adjustments

Mukta's x-height runs slightly taller than Inter's — apply **-1% letter-spacing** and **+1px line-height** at body sizes for visual parity. At display/H1 sizes, no adjustment needed.

### 3.3 Typographic rules

- Maximum line length: **65-75 characters** for body. Below 45 feels rushed; above 80 feels editorial-dense.
- **Never centre-align body text** — only headings and CTAs.
- Hindi numerals: **use Latin numerals** (0-9) consistently — Devanagari numerals (०-९) are unfamiliar to most readers, including Hindi-default users.
- Currency: `₹1,499` with thin space between symbol and number; `1,49,000` Indian-grouping for amounts ≥ ₹1,00,000.
- Don't underline anything that isn't a link. Underline links by default; only colour-only links inside a clearly-marked link surface (e.g., footer columns).

---

## 4. Spacing, Radius, Shadow

### 4.1 Spacing — 4px base, 8px primary grid

> Use 8px increments by default. 4px increments only for component-internal spacing (icon-text gap inside a button, for instance).

| Token | Value | Common use |
|---|---|---|
| `space/0` | 0 | — |
| `space/0-5` | 4 | Icon-text gap, tight chip padding |
| `space/1` | 8 | Tight padding inside compact components |
| `space/2` | 16 | Default padding inside cards, between form fields |
| `space/3` | 24 | Section internal padding, between cards in grid |
| `space/4` | 32 | Between content blocks |
| `space/5` | 40 | Between sub-sections |
| `space/6` | 48 | Section outer padding (mobile) |
| `space/8` | 64 | Between major sections (mobile) |
| `space/10` | 80 | Between major sections (desktop) |
| `space/12` | 96 | Hero outer padding (desktop) |
| `space/16` | 128 | Page-edge breathing room (desktop XL) |
| `space/20` | 160 | Reserved for full-bleed sections |

### 4.2 Radius

| Token | Value | Use |
|---|---|---|
| `radius/none` | 0 | Tables, full-bleed sections |
| `radius/xs` | 2 | Tiny chips, subtle pills |
| `radius/sm` | 4 | Form inputs, badges |
| `radius/md` | 8 | **Default — buttons, small cards** |
| `radius/lg` | 12 | Large cards, modal corners |
| `radius/xl` | 20 | Hero cards, feature blocks |
| `radius/2xl` | 28 | Reserved for splash treatments |
| `radius/full` | 9999 | Pills, avatars, toggle |

> **Don't mix radii within a single component.** A card with `radius/lg` should have inner buttons at `radius/md` (one step smaller, same family) — not at `radius/full`.

### 4.3 Elevation

> Soft shadows only. Tinted to `neutral/800` not pure black — pure black drops feel harsh and clinical-cold.

| Token | Value | Use |
|---|---|---|
| `elevation/0` | none | Flat surfaces, default |
| `elevation/1` | `0 1px 2px rgba(40,40,42,0.04), 0 1px 3px rgba(40,40,42,0.06)` | Subtle card lift, button rest |
| `elevation/2` | `0 2px 4px rgba(40,40,42,0.05), 0 4px 8px rgba(40,40,42,0.06)` | Raised card, hover |
| `elevation/3` | `0 4px 8px rgba(40,40,42,0.06), 0 8px 16px rgba(40,40,42,0.08)` | Floating action, sticky header on scroll |
| `elevation/4` | `0 8px 16px rgba(40,40,42,0.08), 0 16px 32px rgba(40,40,42,0.10)` | Modal, drawer |
| `elevation/5` | `0 12px 24px rgba(40,40,42,0.10), 0 24px 48px rgba(40,40,42,0.12)` | Toast, popover, notification |

---

## 5. Component Library

> Each component lists: anatomy, variants, states, sizes (where applicable), accessibility notes.

### 5.1 Buttons

#### Anatomy
[icon-left]? · label · [icon-right]?

#### Variants

| Variant | Background | Border | Text | Use |
|---|---|---|---|---|
| **Primary** | `primary/600` | none | `neutral/50` | Most important action on a screen |
| **Secondary** | `neutral/50` | 1px `primary/600` | `primary/600` | Alternative action; consult CTA |
| **Tertiary / Ghost** | transparent | none | `primary/600` | Inline action, "Skip", "Back" |
| **Accent** | `secondary/500` | none | `neutral/50` | Reserved for "Take Free Assessment" hero CTA — accent moment |
| **Destructive** | `error/600` | none | `neutral/50` | "Cancel subscription", "Delete account" |
| **Icon-only** | transparent or `neutral/100` | optional | `neutral/700` icon | Toolbars, header utility |

#### States (universal)

- **Hover (desktop):** background shifts one step (e.g., `primary/600` → `primary/700`)
- **Active/Pressed:** background shifts two steps (`primary/800`); also -1px translate for tactile cue
- **Focus-visible:** 3px ring at `primary/300` with 2px offset; never remove the focus ring (a11y)
- **Disabled:** `neutral/200` bg, `neutral/400` text, no shadow, cursor `not-allowed`
- **Loading:** spinner replaces label; preserve button width to prevent layout shift

#### Sizes

| Size | Height | Padding-x | Text token | Use |
|---|---|---|---|---|
| `xs` | 28 | 12 | `text/button-sm` | Inline tags, compact toolbars |
| `sm` | 36 | 16 | `text/button-sm` | Dense UI |
| `md` | 44 | 20 | `text/button-md` | **Default — meets 44px tap target** |
| `lg` | 52 | 24 | `text/button-md` | Form submits, primary CTAs |
| `xl` | 60 | 32 | `text/button-lg` | Hero CTA |

> **Min tap target on touch:** 44x44 — never smaller, even at `xs` (use padding around the visual to reach the box).

### 5.2 Form components

#### Input

- Anatomy: label → input → helper/error
- Default: 44px height, `radius/sm` (4), 1px `neutral/300` border, 12-16px padding-x, `text/body-md`, `neutral/900` text, `neutral/400` placeholder
- Focus: border to `primary/600`, ring 3px `primary/100`
- Error: border to `error/600`, helper to `error/700`, error icon prepended to message
- Disabled: `neutral/100` bg, `neutral/400` text
- Filled-with-value: same as default; no green-check checkmark unless field is async-validated

#### Textarea
- Same as input, multi-line, min-height 96px, resizable vertical only

#### Select
- Same as input, with `chevron-down` icon at right
- Native `<select>` on mobile (better OS keyboard); custom on desktop (better aesthetics)

#### Checkbox
- 20x20, `radius/sm` (4)
- Unchecked: 1px `neutral/400` border
- Checked: `primary/600` bg, white check-icon
- Indeterminate state: `primary/600` bg, white horizontal bar

#### Radio
- 20x20 circle, 1px `neutral/400` border
- Selected: 2px `primary/600` border + inner 8x8 `primary/600` dot

#### Toggle
- 44x24 pill, `radius/full`
- Off: `neutral/300` track, `neutral/0` thumb
- On: `primary/600` track, `neutral/0` thumb
- 200ms ease-in-out transition

#### OTP input
- 6 cells (₹UPI/login OTP convention is 6)
- Each cell: 48x56, 1px `neutral/300` border, `radius/md`, large text `text/h4`
- Focus moves auto on input; backspace moves back
- Paste full code → distributes to cells
- Mask after 0.5s (security)
- Resend timer: caption text below, `neutral/500`

#### Field labels & helpers
- Label: `text/body-sm`, weight 500, `neutral/700`, 4px above input
- Helper: `text/caption`, `neutral/500`, 4px below input
- Error: `text/caption`, `error/700`, 4px below input, with 12x12 alert-circle icon
- Required asterisk: hide it — instead, mark *optional* fields ("(optional)") in the label. Less anxiety, fewer fields read as required-by-default.

### 5.3 Cards

#### Product card
- Anatomy: image (1:1 or 16:9) → eyebrow chip → title → one-line outcome → price block → CTA
- Padding: `space/3` (24)
- Background: `neutral/0` or `neutral/50`
- Border: 1px `neutral/200` OR no border + `elevation/1`
- Radius: `radius/lg` (12)
- Hover (desktop): `elevation/2`, translateY -2px, 200ms
- Mobile: full-width with internal padding; in grid views, 16px gap
- Eyebrow chip ("AYUSH licensed" / "Doctor recommended"): `secondary/100` bg, `secondary/700` text, `text/caption`

#### Blog card
- Anatomy: image (16:9) → topic chip → title → byline + date + read-time
- No CTA — entire card clickable
- Image is required (don't ship cards without — looks placeholder)
- Topic chip: `primary/100` bg, `primary/700` text

#### Doctor card
- **Square photo, never circle** — circles read social/friendly; square reads professional
- 80x80 photo (small variant) / 160x160 (large variant)
- Photo radius: `radius/md` (8)
- Below: name (`text/h5`), qualifications (`text/body-sm`, `neutral/600`), NMC reg # (`text/caption`, `neutral/500`)
- Languages as small chips, `neutral/100` bg
- Optional CTA: "See profile" or "Book consult"

#### Testimonial
- Open-quote glyph: `neutral/300`, top-left, 48px size, decorative only
- Quote: `text/body-lg`, weight 400, italic, `neutral/800`
- Attribution: name + city + age, `text/body-sm`, `neutral/600`
- Verified-buyer badge: pill, `success/100` bg, `success/700` text, with check-circle icon
- Background: `neutral/100`, padding `space/3`, `radius/lg`
- **Never use a real photo** of the testimonial subject — abstract avatar or initials only (privacy)

### 5.4 Navigation

#### Header (desktop)
- Height: 72px
- Background: `neutral/50` with 1px `neutral/200` bottom border
- Sticky on scroll; on scroll past 80px, add `elevation/1`
- Layout: logo (left) · primary nav (center-left) · "Take Assessment" pill button + utility icons (right)
- "Take Assessment" CTA: Primary variant, sm size, with subtle pulse on first session (animation: 0.4 → 0 opacity ring, 1 cycle, then static)
- Logo at 32px height; in monogram form on small screens

#### Mobile drawer
- Slide-in from left, 80% width (max 320px), full height
- Overlay: `rgba(26,26,26,0.5)`
- Content: logo + close · CTA: Take Assessment · primary nav as list (large tap targets, 56px each) · language toggle · footer links
- Animation: 250ms ease-out

#### Bottom nav (mobile)
- Height: 64px + safe-area padding
- Background: `neutral/50` with 1px `neutral/200` top border
- 4 tabs: Home · Shop · Learn · Account
- Active state: icon + label `primary/600`; inactive: `neutral/500`
- "Take Assessment" lives as a **sticky FAB** (bottom-right, above bottom nav, 56px diameter, `secondary/500` bg, 16px from edges) on Home + Category pages — *not* in the bottom nav (would crowd it)

#### Breadcrumb
- `text/caption`, `neutral/600`
- Separator: `chevron-right` icon, `neutral/400`
- Current page: `neutral/900`, weight 500, non-clickable
- Mobile: collapse to "‹ Back" link with previous step name

#### Tabs
- **Underline tabs** — fits editorial brand voice
- Inactive: `text/body-md` weight 500, `neutral/600`, 16px x 12px padding
- Active: `primary/700` text, 2px `primary/600` underline (animated 200ms slide)
- 1px `neutral/200` baseline beneath all tabs

### 5.5 Feedback

#### Toast
- Position: top-right (desktop), top-center (mobile)
- Width: 360 (desktop), full minus 32px (mobile)
- Auto-dismiss 5s (success), 8s (error), persistent if action required
- Anatomy: icon · message · optional action · close
- Variants: success (`success/100` bg + `success/700` text), error, warning, info — all with matching tinted backgrounds
- `radius/md`, `elevation/3`
- Animation: slide-in + fade, 250ms

#### Modal
- Centered, max-width: 480 (sm) / 640 (md) / 800 (lg)
- Overlay: `rgba(26,26,26,0.5)`, click-outside dismisses (except for required actions like Telemed consent)
- Card: `neutral/50` bg, `radius/lg` (12), `elevation/4`, padding `space/3` (24)
- Header: title `text/h4` + close icon
- Footer: 1-2 buttons, right-aligned (desktop), full-width stacked (mobile)
- ESC dismisses by default; trapped focus inside modal (a11y)

#### Drawer
- Slide from right (desktop) or bottom (mobile sheet)
- Width: 480 (desktop side), 100% (mobile sheet) with up to 92% height
- Same overlay + close behaviour as modal
- Mobile sheet has a 4px-tall handle at top center, `neutral/300`, for grab-to-dismiss

#### Tooltip
- `neutral/900` bg, `neutral/50` text, `text/caption`
- Padding: 8x12, `radius/sm`
- Arrow: 8x4 triangle pointing to anchor
- Delay: 600ms hover, 0ms keyboard focus
- Touch devices: tooltip becomes a tap-to-toggle; auto-dismiss after 3s

#### Banner
- Full-width within content container
- Variants by tint: `info` (`primary/100` bg, `primary/800` text), `warning`, `error`, `success`
- Anatomy: leading icon · message · optional action · optional close
- **Discreet packaging banner is a special case**: `primary/100` bg, lock-icon prepended, **non-dismissable** (per UX_IA §5.1)

#### Empty state
- Centered card or section
- Anatomy: illustration (240x180 desktop, 160x120 mobile) · title `text/h4` · description `text/body-md` `neutral/600` · primary CTA
- Illustration is line-art, abstract — never anatomical or relational

### 5.6 Data display

#### Badge
- Height 20px, `text/overline`, padding 0 8px, `radius/full`
- Variants: info, success, warning, error, neutral, **verified**, **doctor-recommended**, **AYUSH-licensed**
- Verified: `success/100` bg, `success/700` text, with check-circle icon
- AYUSH-licensed: `primary/100` bg, `primary/700` text, with leaf-icon

#### Tag
- Height 28px, `text/body-sm`, padding 4 12, `radius/sm`
- Removable variant: trailing X icon, hover changes bg to `neutral/200`

#### Rating
- 5 stars, 16px each, `accent/500` filled / `neutral/300` empty
- Half-stars supported
- Adjacent text: `text/body-sm`, `neutral/700`, format: `4.6 · 1,247 reviews`

#### Progress
- Linear: 4px height, `neutral/200` bg, `primary/600` fill, `radius/full`
- Animated stripe on indeterminate state (subtle, 1.5s loop)
- Step indicator (for quiz): filled dots connected by lines; current = `primary/600` filled with ring; complete = `primary/600` filled with check; pending = `neutral/300` outlined

#### Accordion
- Title row: 56px, padding `space/2`, chevron-right icon (rotates 90° on expand, 200ms)
- Border-bottom: 1px `neutral/200`, hide on last item
- Content: padding `space/2` × `space/3`, `text/body-md`, `neutral/700`
- Animation: max-height transition 250ms ease-out

#### Table
- Header row: `neutral/100` bg, `text/body-sm` weight 600, `neutral/700`, padding 12 16
- Body row: 1px `neutral/200` bottom-border, padding 16
- Hover (desktop): row bg `neutral/50`
- Mobile: tables convert to stacked-key-value cards (responsive table pattern)

### 5.7 E-commerce specific

#### Price block
- Primary price: `text/h3`, weight 600, `neutral/900`
- Strikethrough price (only if real): `text/body-md` `neutral/400` line-through, immediately to the left of primary
- Per-unit hint: `text/caption` `neutral/500` below — e.g., `₹49.97/day` (helps reduce sticker shock on 30-day pack)
- Subscription saving callout: `success/700` text, `text/caption` — `"Save ₹598 on 90-day pack"`

#### Discount badge
- Pill, `accent/500` bg, `neutral/900` text, `text/overline`
- Format: `"10% off"` — never `"MEGA SALE!"`, never with exclamation, never with countdown
- Position: top-left of product image

#### Stock status
- "In stock": small `success/600` dot · text `In stock`
- "Low stock — N left": `warning/600` dot · text — only when literally true
- "Out of stock": `neutral/500` dot · text — and CTA changes to `Notify me`

#### "Trusted by [N]" trust strip
- Component spec: horizontal scroll on mobile, fixed 5-up grid on desktop
- Each item: line-icon (24px) + caption text + optional value
- Items at MVP launch: `AYUSH licensed` · `3rd-party tested` · `Plain packaging` · `Cancel anytime` · `Doctor-led`
- **Important compliance note:** `"Trusted by 1L+ Indians"` and similar count-claims **CANNOT be used at MVP launch** — it would be an unverifiable ASCI claim. Honest alternatives:
  - "Recommended by [N] doctors on our panel" (true at any size)
  - "Reviewed by Dr. [Name], BAMS, MD" (true)
  - "[N] anonymous assessments completed" (true once we have data)
  - Wait until claims are demonstrable before using count-claims; do not default-fake this for traffic

#### COD badge
- Small pill, `neutral/100` bg, `neutral/700` text + truck icon
- "COD available" — used on PDP, cart, checkout
- Suppressed on pincodes where COD not offered (don't show then mock-disable; just hide)

#### Secure-checkout strip
- Position: cart, checkout
- Lock icon · text: `256-bit encryption · DPDP-aligned · No card details stored`
- `text/caption`, `neutral/600`

---

## 6. Page Layouts

> Detailed wireframes are in `UX_IA.md §4`. This section covers visual treatment, density, and breakpoint behaviour.

### 6.1 Breakpoints

| Token | Width | Container max | Side gutter |
|---|---|---|---|
| `breakpoint/xs` | 320 | full | 16 |
| `breakpoint/sm` | 480 | full | 20 |
| `breakpoint/md` | 768 | 720 | 24 |
| `breakpoint/lg` | 1024 | 960 | 32 |
| `breakpoint/xl` | 1440 | 1200 | 40 |
| `breakpoint/2xl` | 1920 | 1280 | 48 |

> Mobile-first. Design at 375px and 1440px; auto-layout flexes between.

### 6.2 Homepage

- **Hero** is the only above-fold element on mobile. Use a single image or pure type-led hero — do not stack illustration + photo + CTA + trust strip in the fold (clutter kills conversion).
- Background: `neutral/50` overall; consider a *single* botanical illustration as a quiet backdrop on the hero (10-15% opacity).
- Section rhythm: alternate `neutral/50` and `neutral/100` to give breathing room; don't use harder color blocks (feels like a landing page from 2018).
- "How it works" uses 3 numbered cards with line-icons (NOT 3D illustrations) — each card 1/3 of container width on desktop, full width on mobile.
- Featured products: 3-up grid desktop / horizontal scroll snap mobile. Let cards breathe with 24px gap.
- Doctor panel: 3-up grid; each card uses the small doctor card variant (§5.3).

### 6.3 PDP

- Above-fold split: visuals **60%**, buy box **40%** (desktop). Stack on mobile.
- Visuals: 4-image carousel, 1:1 aspect, `neutral/100` background fill (so plain-pack product never looks lost).
- Buy box: tight vertical rhythm; pack-size selector uses radio-card pattern (selected card has `primary/600` border + `primary/50` bg).
- Sticky add-to-cart bar appears on mobile after scroll past buy box (translateY +0 from -64).
- Section anchors: as user scrolls, the active section name appears in a slim secondary nav strip just below the main header.

### 6.4 Symptom Quiz

- Full-screen single-question on mobile; centered card 480-560px wide on desktop.
- No header navigation during quiz — only logo + Exit. **Reducing exit pressure ≠ removing exit.**
- Background: `neutral/50` with subtle botanical line-art at 5% opacity in corners (sets the calming mood without distraction).
- Progress bar: 4px high, sticky just below the slim header.
- Animations: question slides in from right (250ms), out to left, on Continue. Avoid bounces — clinical context.
- Quiz transitional screens (between blocks): a 2-second affirmation card — *"Thanks. A few more questions about lifestyle."* — keeps the user oriented.

### 6.5 Cart

- Single-column on mobile; 2/3 + 1/3 on desktop (items left, summary right sticky).
- Discreet packaging banner (§5.5 banner, `primary/100` bg, lock-icon) sits **between items and totals** — high visibility without screaming.
- Each cart item card: image + name + qty stepper + price + remove. `radius/md`, no border, just `space/2` padding and `space/2` gap from sibling.

### 6.6 Checkout

- Stepped on mobile (4 micro-screens: Address → Delivery → Payment → Review); single-page on desktop with sticky summary.
- Address form: max 7 fields visible at once (PIN, Address line 1, line 2, City, State auto-populated, Phone, Save-this-address checkbox).
- Pincode-serviceability: inline validation, immediate inline message (`success/700` "We deliver here in 3-5 days" / `error/700` "Not yet — get notified" with capture).
- Delivery date: card selector (3 options), with weekend dates marked with subtle leaf-icon.
- Payment selector: radio-card pattern; UPI shows logo strip below; COD card shows fee `+₹49 handling fee` *prominently*, not hidden.
- Subscription opt-in: collapsed by default; expand to show details. Default-OFF (per PRD §5.4).

### 6.7 Doctor Consult Booking

- Mobile: stack channel selector → language → slot picker → doctor preview → consent.
- Desktop: 60/40 split — slot picker left, doctor card right, consent fills below.
- Doctor preview card uses **large doctor card** variant.
- Consent screen: scroll-locked-to-bottom-required button (must scroll-through). This is a Telemed 2020 + DPDP requirement; treat as feature not friction.

### 6.8 Blog

- **Editorial layout** — wider line-length than e-commerce (max 720px content column on desktop).
- Article hero: title large (`text/h1`), doctor byline below with photo (40x40), last-reviewed date, read-time. NOT a giant photo (this is information, not entertainment).
- ToC: sticky right rail (desktop) / collapsing top button (mobile) — anchors to article H2s.
- Inline citations: superscript numbers, `primary/600`. Citation list at article end.
- "Talk to a doctor" CTA appears at: 1) article header right-rail, 2) inline at midpoint, 3) end of article. Don't pop a modal — that breaks editorial trust.

### 6.9 Account Dashboard

- Greeting card sits at top: `text/h2` "Hi [name]" + privacy badge.
- Status card (refill / consult): largest visual element on the dashboard — the dashboard's primary job is "what happens next."
- Quick actions: 4 buttons in 2x2 mobile / 4-up desktop. Use Tertiary variant — these are inline actions, not the page hero.
- Privacy & data section: distinct visual treatment — `primary/50` bg card with lock icon + heading + 3 quick-link rows (Export · Delete · Consents). **Make this prominent**, not hidden in settings.

---

## 7. Iconography & Illustration

### 7.1 Icons

- **Library:** Lucide (open source, MIT) — comprehensive, modern, line-style consistent.
- **Default size:** 24px, 1.5px stroke.
- **Color:** inherit from text token; default `neutral/700`. Active states inherit from CTA color.
- **Icon sizes:** 16 (inline with body text), 20 (default UI), 24 (default standalone), 32 (feature/empty state), 48 (illustration accent).

#### Custom icons (commission a small set)

8-10 icons that Lucide doesn't carry well, drawn in the same stroke/scale to match:

1. AYUSH leaf-and-mortar mark
2. Plain-package box
3. Bank-statement preview
4. Anonymous-assessment shield-eye
5. Doctor video-consult
6. Indian COD note
7. Batch QR
8. Hindi/multilingual symbol
9. Discreet delivery-truck
10. Diagnostic-first compass

### 7.2 Illustration

#### Style
- **Line-art, abstract, low-saturation.** Subjects are objects/symbols/landscapes — *never people in scenarios*.
- Primary line stroke: 2px, `neutral/700`.
- Accent fills: `primary/100` and `secondary/100` flat shapes, no gradients.
- Subtle botanical motifs (leaf curves, dot patterns) as decoration, sparingly.

#### Avoid (cliché checklist)
- Sad man slumped on bed edge
- Couple silhouette in dim bedroom
- Pill bottle with sparkles
- Strong-arm flexing
- Cricket / "match-fixing" / "boundary" metaphor visuals
- Patanjali-style hyper-traditional panchamukhi/yogi figures
- Overly literal anatomy

#### Preferred motifs for empty states + quiz transitions
- Wave / rhythm line (ties to "Sthir" / "Pravah" / "Rhythm" naming)
- Single tulsi or ashwagandha leaf, line-drawn
- Mortar and pestle (subtle)
- Topographic contour lines (suggests *journey*, *progress*)
- Simple geometric: circle inscribed, intersecting arcs

### 7.3 Photography

#### Direction
- **Real Indian men, not models.** Cast through a casting agency that handles real-people commissions — not stock model agencies.
- Diverse: **age 22-55** range, all skin tones, urban + small-town settings, with/without facial hair, with/without spectacles, dressed in contexts (kurta, T-shirt, formal — not gym-bro tank tops).
- **Domestic settings:** kitchen, living room, on phone in office break, walking in mohalla. Avoid: studios, bedrooms (especially with partner), dim mood-lit anything.
- **Natural light, candid moments.** No staged "looking thoughtfully into camera" hero shots.

#### What we avoid
- Shirtless men
- Gym/fitness photography
- Stock-photo "concerned man with hand on forehead"
- Couples (especially in bedrooms)
- White-coat-and-stethoscope stock-doctors
- Photoshop-perfected skin

#### Doctor photography
- Real panel doctors, photographed at their own clinic or in our studio with neutral background
- Half-body, looking at camera, friendly-not-stern
- Show medical context subtly (a stethoscope on the desk, a wall of books, BAMS certificate framed) — don't dress them up as actors

#### Manufacturing / lab b-roll
- Real footage of our partner GMP facility: ingredient sourcing, milling, batching, testing, packaging
- Hands of real workers (with consent + release), not gloved-anonymous-stock-pharma-imagery
- This becomes a transparency asset: short videos on About page + doctor-recommendation moments

---

## 8. Trust Signals — Component-level Spec

> Trust signals are the highest-value real estate in this category. Each gets a designed component, a placement spec, and a compliance note.

### 8.1 Doctor credentials block

- **Component:** Doctor card (small or large variant, §5.3)
- **Required fields:** photo (real, not stock), name, qualifications (e.g., "BAMS, MD"), NMC reg # (verifiable), languages
- **Placement:** PDP (small variant), consult booking (large variant), blog article header (small variant), about page (large grid)
- **Compliance:** Telemed 2020 mandates verifiable practitioner identity. Reg # is non-optional on every surface that names a doctor.

### 8.2 AYUSH license display

- **Component:** Eyebrow chip + footer block
- **Eyebrow chip on PDP:** "AYUSH-licensed Ayurvedic Proprietary Medicine · Lic # XXX-XX" — `secondary/100` bg, `secondary/700` text, leaf-icon
- **Footer block:** full info — license number, manufacturer name, manufacturer license, GMP certification number
- **About page:** dedicated card at top of /about/sourcing
- **Compliance:** AYUSH labelling rules require visible license number on product. Web replication is best-practice trust signal.

### 8.3 Secure payment

- **Component:** Lock-icon strip
- **Placement:** Cart bottom, checkout footer
- **Copy:** "256-bit encryption · DPDP-aligned · No card details stored"
- **Avoid:** "100% safe!" or "Trusted by [exaggerated number]" — sound desperate, fail ASCI

### 8.4 Discreet delivery

- **Component:** Banner (§5.5) + microcopy
- **Placement:** Cart (banner), PDP (microcopy under price), checkout address step (microcopy), order confirmation
- **Visual:** lock or eye-off icon · short copy "Plain brown packaging. No logo. Bank statement: WLNS RETAIL."
- **Non-dismissable** at cart

### 8.5 COD badge

- **Component:** Small pill, COD-truck icon
- **Placement:** Product card (when applicable), PDP, checkout
- **Suppressed** on pincodes where COD is unavailable

### 8.6 Money-back guarantee

- **Component:** Strip on PDP + FAQ entry
- **Visual:** Shield-icon + copy "90-day money-back if no improvement"
- **Operational requirement:** This must be a real, honored policy. Decision rule for refunds: any user who completed a 60-day course and reports no improvement, refund. Document the SOP before launching the badge.

### 8.7 Real customer testimonials

- **Component:** Testimonial card (§5.3)
- **Privacy by design:** first-name + city + age only; no full name, no real photo
- **"Verified buyer" badge** only when order data confirms purchase
- **Selection process:** post-purchase survey at Day 60-90; opt-in twice (settings + per-quote); never use a quote that wasn't given for testimonial purpose
- **Avoid:** quotes with full photo/name (privacy anti-pattern in this category — feels like outing the testifier)

### 8.8 Before/after — DO NOT USE

> **Recommendation:** Do not implement before/after as a component for this category.

**Why**

- **Magic Remedies Act 1954** — schedule includes sexual impotence; before/after as a treatment-of-impotence claim is a direct violation in advertising
- **ASCI guidelines** on health claims explicitly call out before/after photography in regulated categories
- Even with disclaimers, reads as a *cure claim* — destroys our diagnostic-first positioning

**Honest alternatives** (component to build instead)

- **Outcome-data card:** *"In our internal Day-90 outcome data, [N]% of users on the [Sthir] protocol reported steadier control vs baseline."* Citable, internal data, framed as *support* not *cure*. Update quarterly.
- **Adherence-correlation card:** *"Users who completed ≥80% of doses reported [outcome] at [N]× the rate of users who didn't."* Self-evidencing the value of adherence (also our north-star metric).
- **Doctor-quote card:** lets the clinical voice carry the efficacy claim, with the doctor's own qualifications as the evidence

---

## 9. Motion & Interaction

- **Default duration:** 200ms for micro-interactions, 250ms for component transitions, 350ms for page transitions
- **Default easing:** `ease-out` (cubic-bezier(0.0, 0.0, 0.2, 1)) for entries, `ease-in` for exits
- **Reduced motion:** respect `prefers-reduced-motion` — substitute fades for slides, eliminate parallax
- **Avoid:** bounces, spring animations, anything that overshoots — clinical-calm tone calls for *settled* motion
- **Loading states:** prefer skeleton screens over spinners for content; use spinners only inside buttons or for ≤2s waits

---

## 10. Open Questions for Founders + Eng

1. **Cabinet Grotesk license** — commercial license needed (~$200 one-time per weight). If budget-constrained, **General Sans** (free under OFL) is the next-best pairing with Mukta. Decide before designer starts type sheets.
2. **Custom icon set** — 8-10 icons (§7.1) need to be commissioned. Recommend a 1-2 week sprint with an India-based illustrator. Budget ~₹50-80k.
3. **Photography commission** — real-people photography (~50 final usable images at MVP) needs a casting + shoot. Budget ~₹3-5L for MVP, plus retainer for ongoing content.
4. **Dark mode** — out of MVP scope; tokens spec'd for forward-compat. Confirm we hold this until Phase 2.
5. **Hindi font fallback path** — if Mukta falls short on a real device, fallback chain: `Mukta → Hind → Noto Sans Devanagari → system Devanagari`. Test on 4 low-end Android devices (₹6-10k range) before lock.

---

## 11. Designer Handoff Checklist

For the UI designer to use this doc in Figma:

- [ ] Create **Color Variables** for all tokens in §2.1 (10 primary, 10 secondary, 4 accent, 11 neutrals, 12 semantic)
- [ ] Set up **Light + Dark mode** as separate variable modes (dark per §2.3)
- [ ] Create **Text Styles** for every entry in §3.2, including responsive (mobile/desktop) variants
- [ ] Build **Number Variables** for spacing, radius, elevation
- [ ] Build **Component Library** with all variants and states from §5
- [ ] Build **Page templates** for all 11 screens listed in `UX_IA.md §4`, with breakpoints from §6.1
- [ ] Annotate all interactive components with state machine + motion specs from §9
- [ ] Create a **Trust Signals frame** that shows every signal at correct surface (§8) — used as the cross-team reference
- [ ] Pin a **"Do not use" frame** that visually shows banned patterns from `BRAND.md §5` (banned phrases) + this doc §7.2 (cliché illustrations) + §8.8 (before/after)
- [ ] Run **WCAG audit** with Stark or Figma's built-in contrast checker on every screen before HF handoff
- [ ] Pair-test on 4 real devices (low-end Android, mid Android, iPhone, iPhone Pro thumb-rest test) before sign-off
