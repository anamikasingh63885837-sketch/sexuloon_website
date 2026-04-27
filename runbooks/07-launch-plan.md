# Runbook 07 — Launch Plan (T-30 → T+7)

**Use:** master timeline for the first public launch.
**Owner:** Launch Manager.
**Pairs with:** [`runbooks/06-pre-launch-checklist.md`](06-pre-launch-checklist.md), [`OPS.md`](../OPS.md), [`GROWTH.md`](../GROWTH.md).

> Two-phase launch: **closed-beta soft launch** at T-7 with 100 invited users → **public launch** at T+0. Public launch coincides with branded-search ads turning on; Meta paid follows at T+7 once we have enough quiz data to retarget.

---

## T-30 (D-30) — Foundations frozen

**Goal:** all infrastructure and content frozen except minor fixes; no new features after this date.

**Engineering**
- Production infra finalised (web/db/redis/r2/worker), `OPS.md` accurate
- Pen-test scheduled with CERT-In empanelled firm to start at T-21
- Restore drill performed once; sign-off filed
- All P0/P1 bugs from QA cycle closed

**Product / content**
- All MVP SKU pages finalised (copy + photography + ingredients + COA links)
- 8 launch articles live (W1–W4 of [GROWTH.md content calendar](../GROWTH.md))
- All legal pages drafted, reviewed by counsel, signed off

**People**
- 4 doctors onboarded, NMC verified, signed
- Support team hired and trained on category-specific phrasing + red-flag SOP

**Vendor**
- Razorpay live keys obtained; PA status confirmed for category
- MSG91 DLT registration complete
- Gupshup WhatsApp Business "Health & Wellness" approval received

---

## T-21 — Pen-test starts

- External team given staging access + scope document
- Daily check-ins with security lead
- Severity SLA agreed: P0 fixed within 48h, P1 within 7 days, P2/P3 acknowledged

---

## T-14 — Closed-beta build

**Engineering**
- Final E2E suite green on staging (`web/tests/e2e/*`)
- Lighthouse CI gates met on all key pages
- Load tests passed (k6 — 1k RPS home, 200 conc checkout, 500 conc quiz) on staging
- Sentry rules tuned; PII redaction confirmed via grep

**Operations**
- War-room Slack channel created (`#launch-day`)
- On-call rotation finalised in PagerDuty
- Status page populated with first scheduled-maintenance windows

**Marketing**
- Beta-invite copy ready (founder network, Reddit, small Hindi YouTube partnerships)
- Doctor-led IG / YouTube reels — 4 ready to ship
- Branded-search Google ads in `Eligible` state (paused until T+0)

**Compliance**
- Pen-test interim report received; P0/P1 burndown plan agreed
- Banned-phrases audit run on every shipped piece of copy; zero violations

---

## T-7 — Closed beta opens

**Day-of (T-7)**
- Promote staging build to production with `feature.public_signup = false`
- Invite 100 beta users via private email (founder network) and 1 controlled Reddit post
- Beta users get free product + free consult; tight feedback channel
- Engineering and Medical Director on standby; no other releases that day

**During T-7 → T-1**
- Daily 09:30 IST stand-up with eng / ops / medical / support
- Bug burndown — P0 fixed same day; P1 within 24h
- Adherence + consult experience feedback captured (voice notes from doctors after each consult)
- 5 in-depth user interviews completed by Product

**Decision point at T-3**
- Are P0/P1 bugs closed?
- Is doctor utilisation healthy (not stretched, not idle)?
- Is the quiz → consult → first-order funnel converting at ≥ 20% (consult booking) and ≥ 30% (consult → paid)?
- If any answer is NO → slip the public launch by 7 days. The cost of a bad public launch in this category is reputational.

---

## T-3 — Final dry run

- Production deploy of any T-7 fixes via [`runbooks/01-production-deploy.md`](01-production-deploy.md)
- War-room run-through; on-call confirms pager works
- Status page draft post for "We are live" prepared
- PR pitches sent under embargo to YourStory / The Ken / Inc42 for T+0 publish
- Press kit available at `https://brand.in/press`

## T-1 — Soft public on

- Flip `feature.public_signup = true` for non-incognito traffic; canary 10%
- Monitor Sentry + Better Stack for 4 hours; if green, scale to 100%
- Branded-search Google ads turned on (₹1L/month cap)
- Doctor schedules expanded for the next 14 days
- WhatsApp Business front desk live; first auto-reply tested

## T-0 — Public launch day

### 0900 IST — War room opens

- IC: Launch Manager · Ops: Primary on-call · Medical: Medical Director · Support: CS lead
- Status page: "All systems operational"
- War-room channel `#launch-day` set as non-mute; notifications on for everyone

### 0930 — Public switch

- DNS already on; nothing to flip there
- Tweet thread + LinkedIn announcement from founder
- Email to the 100 beta users + their +1s ("we're public; here's a referral code")
- IG + YouTube reels go live
- HARO replies sent to any matching queries that day

### Cadence (every 30 min for first 4 hours)

- Sentry triage; any new error type → diagnose immediately
- Order-funnel snapshot in war-room: quiz starts / consults / paid orders / refunds
- Razorpay payment success rate; if < 95%, escalate
- WhatsApp inbox response time (target < 30 min)

### Auto-rollback criteria

If any of the following hold for ≥ 5 minutes, the on-call **rolls back without asking**:

- `/api/healthz` 5xx rate > 5%
- p95 home latency > 4s
- Razorpay capture success rate < 80%
- Sentry error rate > 10× baseline
- DSAR queue depth (signal of confused users) spikes > 50

Rollback procedure: [`runbooks/02-hotfix-rollback.md`](02-hotfix-rollback.md).

### 1800 IST — End of launch-day window

- War-room transitions to standard on-call rotation
- Day-1 metrics snapshot: traffic, leads, paid orders, errors, NPS pulse from beta users
- Slack post: "Launch-day complete. [Numbers]. Tomorrow's plan."

---

## T+1 — Stabilisation

- Bug review at 11:00 IST: triage everything new
- Customer-support backlog reviewed; SLAs being met?
- Any consult feedback that hints at clinical issues → flagged to Medical Director
- Compliance: any ASCI complaint? DPDP issue? Track any vendor incident.

## T+3 — Paid social ramp gate

- 1,500 quiz starts collected? 250 consults? 100 paid orders?
- If yes: turn Meta lookalike on (off `quiz_complete` audience)
- If no: hold; investigate funnel; re-engage CRO tests

## T+7 — Public launch retro

A 90-minute structured retrospective with full team:

- What went well (real things, not performative)
- What broke + why (blameless)
- What surprised us (positively and negatively)
- 5 action items with owners + due dates

Output filed at `runbooks/launch-retros/2026-XX.md`.

---

## Communication tree

| Audience | Channel | Owner | Frequency |
|---|---|---|---|
| Engineering team | `#launch-day` Slack | IC | every 30 min Day 0 |
| Customer support | Slack DM | CS Lead | every 60 min Day 0 |
| Founders / exec | Slack DM | Launch Manager | every 60 min Day 0 |
| Investors / advisors | Email | Founder | end of Day 0 + weekly |
| Status page | statuspage.io | IC | event-driven |
| Press | Email | Founder + Comms | T+0 morning |

## Off-limits during launch window (T-1 to T+3)

- No new feature deploys
- No new doctor onboarded that hasn't done test consults
- No new SKUs added
- No copy changes outside compliance fixes
- No marketing creative shipped that hasn't been compliance-reviewed
- No DB migrations (schema frozen at T-3)

The post-launch retro is when these reopen.

---

## Rollback criteria (full launch)

Auto-rollback per [02-hotfix-rollback.md](02-hotfix-rollback.md). **Manual full rollback** (i.e., dropping back to the closed-beta posture and pulling public ads) requires:

- IC + CTO + Medical Director consent
- Public statement on status page within 30 min
- Customer-support macro deployed
- ASCI / DPB notification if the cause is regulatory

We have not modeled a full rollback as the default; the auto-rollback per deploy + hotfix-forward pattern is the preferred path.
