# Runbook 08 — Bug Triage

**Use:** the day-to-day procedure that supplements the severity matrix in [`QA.md §9`](../QA.md).
**Owner:** Engineering Manager.

## Working-day procedure

### Mon 11:00 IST — weekly bug review (45 min)

- Eng Manager opens the Linear "Bugs" board with everything from the last 7 days
- For each bug:
  - Severity confirmed / changed
  - Owner assigned
  - SLA timer started (per QA.md §9.2)
  - Tagged: `security` / `clinical` / `compliance` / `payment` / `frontend` / `backend` / `ops`
- Bugs older than their SLA escalate one severity (P3 → P2 → P1) automatically
- Any bug tagged `security` / `clinical` / `compliance` is reviewed by the relevant owner before close

### Daily during incident

- Primary on-call posts a 09:30 IST update to `#engineering` summarising overnight bug arrivals + closures
- P0/P1 bugs override standup planning

## Bug template (Linear)

```markdown
## Title
[short, action-oriented, no PII]

## Severity
P0 / P1 / P2 / P3

## Environment
- Build / commit: [from /api/healthz response]
- URL pattern: [e.g., /en/men/*]
- Browser + version
- Device + OS
- Network: [4G / 3G / WiFi]
- User: [hashed user id; never PII]

## Steps to reproduce
1.
2.
3.

## Expected
## Actual

## Evidence
- Screenshot / video (private link, scrubbed)
- Sentry event id
- Axiom log query link
- HAR file (if network-related)
- Linear "Customer impact" estimate

## Hypothesis (optional)
## Workaround for support (P1+)
```

## Severity decision tree

```
Is the site down for everyone?              ──▶ P0
                  │ no
                  ▼
Is a regulator-facing surface broken?       ──▶ P0
(DSAR endpoint, consent gate, audit log)
                  │ no
                  ▼
Is checkout, OTP, or consult booking broken
for ≥ 25% of users?                          ──▶ P1
                  │ no
                  ▼
Is data being captured/displayed wrong?      ──▶ P1
                  │ no
                  ▼
Does a feature work for some users but not
others, with a workaround?                   ──▶ P2
                  │ no
                  ▼
Cosmetic / non-blocking                       ──▶ P3
```

## Escalation chain

```
Reporter → primary on-call → secondary on-call → Eng Manager → CTO
                                                        │
                                                        ├─ DPO (if PII)
                                                        ├─ Medical Director (if clinical)
                                                        └─ Legal (if regulatory)
```

P0 pages all in the chain immediately.
P1 pages primary; secondary at +15 min if no ack.
P2/P3 follow standard ticketing — no paging.

## Bug-bash cadence

- **Pre-launch** (T-14, T-7): 2-hour bug bash with full team across browsers + devices.
- **Monthly thereafter**: 1-hour bug bash on a single feature area (rotating).
- All findings logged with severity decision.

## Closing a bug

A bug is closed only when:

- [ ] Root cause identified (added to ticket)
- [ ] Test added that would have caught it (unit, integration, or E2E)
- [ ] Customer impact noted; affected users contacted if relevant
- [ ] If P0/P1: post-mortem filed in `runbooks/incidents/{date}-{slug}.md`
- [ ] If `compliance` or `clinical` tag: relevant lead signs off

## Quality KPIs (mirrors QA.md §10.1)

- Open P0/P1 count: target 0 at end of every Mon review
- Median time-to-resolve P1: target < 24h
- Escaped defects (regressions found in prod after a deploy): target < 5%
- Test flake rate: target < 2%
- Accessibility serious/critical open: target 0
