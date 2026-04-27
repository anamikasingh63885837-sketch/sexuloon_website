# Runbook 04 — Incident Response

**Use when:** anything user-facing is broken, OR there's a credible signal of a data breach, OR a vendor outage is affecting us.
**Owner:** primary on-call (until handoff).

## Severity matrix

| Sev | Definition | Response |
|---|---|---|
| **P0** | Site down, data breach in progress, payment captured-but-not-recorded, regulator-impacting | All-hands; status page within 5 min; CERT-In clock starts |
| **P1** | Significant degradation: > 25% of users affected, OR critical flow broken (checkout, consult, OTP) | Primary + secondary on-call; status page within 15 min |
| **P2** | Localised: a feature works for some users; non-critical flow degraded | Ticket; primary on-call investigates next business day |
| **P3** | Cosmetic / non-blocking | Backlog |

## Roles during a P0/P1

- **Incident Commander (IC)** — primary on-call. Owns sequencing, decisions, comms cadence. Does **not** also write code during the incident.
- **Operations Lead** — second engineer. Runs the diagnostic + fix work. Reports up to IC.
- **Communications Lead** — manager-on-call or whoever is awake. Owns status page, customer support comms, executive ping, regulator clock.
- **Scribe** — anyone, can be IC if solo. Posts every action to `#incidents` with timestamps.

When solo: IC + Ops + Scribe collapse into one person. Comms is still separate — page someone.

## P0 / P1 — first 30 minutes

```
T+0    Detect (alert fires OR human reports)
T+2    IC declares incident in #incidents: "P0/P1: [one-line]"
T+5    Status page updated: "Investigating"
T+10   First diagnostic update in #incidents
T+15   Status page updated with current understanding
T+20   Initial mitigation in flight (rollback / disable feature flag)
T+30   Mitigation verified OR escalation decision
```

## Diagnostic checklist

Run in this order. Stop when you find the cause.

1. **Sentry frontend errors** — sudden spike?
2. **Sentry backend errors** — same?
3. **Better Stack uptime** — which checks failed?
4. **Vercel deployments** — did anything ship in the last 60 min?
5. **Cloudflare analytics** — traffic spike? Bot wave?
6. **Neon dashboard** — CPU pegged? Slow queries?
7. **Upstash dashboard** — memory pressure? Eviction?
8. **Razorpay status** — `status.razorpay.com`. Is it them?
9. **MSG91 / Resend / Gupshup status** — same.
10. **Recent migration?** — see runbook 03.

## Mitigation playbook

| Symptom | Fast mitigation |
|---|---|
| Recent deploy is the cause | Rollback (runbook 02 path A) |
| One feature flag is misbehaving | Disable in PostHog |
| Razorpay outage | Switch checkout to "COD only — UPI/cards back online soon" via feature flag |
| MSG91 outage | OTP fallback (TODO: build secondary provider — currently single point of failure) |
| DDoS / bot flood | Cloudflare → Under Attack Mode |
| DB slow query | `pg_terminate_backend(pid)` the offender; identify in Neon's slow-query log |
| Worker queue stuck | Restart worker process; flush dead-letter queue manually |

## Payment-incident SOP

If a customer was charged but didn't get an order:

1. Identify the `Payment` row(s) by `razorpayPaymentId`.
2. Check `Order` exists and is in `PLACED` (rare; usually the issue is *no* `Order` at all).
3. If no `Order`:
   - Run idempotent retry: webhook handler is idempotent; trigger via Razorpay dashboard "Resend webhook".
   - If still no order, manually create one with the payment attached; mark `paymentStatus: CAPTURED`; send WhatsApp "Order confirmed" to customer.
   - Audit log every step under `AuditAction.PII_WRITE` with `metadata.kind = "manual_recovery"`.
4. If the customer reported the issue: WhatsApp them within 30 min with status.
5. Post-mortem entry tagged `payment_recovery`.

## Data-breach SOP — DPDP §8(6) + CERT-In Directions

If you have **credible signal** of unauthorised access to user data:

1. **T+0** — IC declares P0. **Do not** post to status page yet (we don't share unverified breach claims publicly).
2. **T+5** — Page DPO and legal counsel. Page CEO.
3. **T+10** — Snapshot affected systems for forensics: Postgres logical export, Cloudflare logs export, Vercel deployment audit log, Sentry export.
4. **T+30** — Triage call. Confirm or deny. If confirmed:
   - **Within 6 hours of detection:** report to **CERT-In** via the form at [cert-in.org.in](https://www.cert-in.org.in) per the April 2022 Directions. Use the template in `runbooks/cert-in-template.md`.
   - **Within 72 hours of awareness:** notify the **Data Protection Board of India** per DPDP §8(6). Template in `runbooks/dpb-breach-template.md`.
   - **Within 72 hours of awareness:** notify affected data principals (users) if there's risk of significant harm. Email + WhatsApp + in-app banner. Plain language, no PR-speak.
5. Engage external incident-response firm (CERT-In empanelled) if the breach is non-trivial.
6. Containment: revoke all sessions for affected users (`db.session.updateMany({ revokedAt: now })`); rotate `PII_ENCRYPTION_KEY` if any indication of key compromise; rotate all third-party API keys.
7. Post-incident: full RCA published internally within 7 days. External communication crafted with legal review.

**Do not delete logs during a suspected breach** — preserve forensic chain of custody.

## Tooling for incidents

- `#incidents` Slack channel (always-monitored; bots post alerts here)
- Better Stack on-call schedule
- `status.brand.in` (statuspage.io)
- Sentry project per environment
- Neon dashboard (PITR + slow query)
- Cloudflare dashboard (logs + analytics + WAF)

## Post-mortem template

```markdown
# Incident: [short name] · [date]

## Severity & duration
P0/P1/P2 · detected [time] · resolved [time] · impact window [n] minutes

## Impact
[what users saw / how many / which surfaces]

## Timeline
- HH:MM — alert fired
- HH:MM — IC declared
- HH:MM — root cause identified
- HH:MM — mitigation in place
- HH:MM — declared resolved

## Root cause
[plain-language; "5 whys" if helpful]

## What went well
[real things; not performative]

## What went badly
[real things; blameless]

## Action items
| # | Action | Owner | Due |
|---|---|---|---|
| 1 | … | … | … |

## Regulator status
[CERT-In notified Y/N · DPB notified Y/N · users notified Y/N]
```
