# Runbook 02 — Hotfix Rollback

**Use when:** production is degraded and a recent deploy is the suspected cause.
**Owner:** primary on-call.
**Authority:** the on-call may rollback unilaterally for a clear regression. They do not need approval.

## Decision tree (60 seconds)

```
Is the regression in app code only?
  └── Yes  → Vercel rollback (Path A, fastest)
  └── No
       │
       Is a database migration involved?
       └── Yes (forward migration applied; old code can't read/write) → Path B
       └── No (infra config, secret, vendor change)                   → Path C
```

## Path A — Vercel rollback (typical, < 60 seconds)

1. Open Vercel project → Deployments.
2. Find the last known-good production deployment.
3. Click "..." → **Promote to Production**.
4. CDN flips within ~30s. Watch Better Stack go green.
5. Tag the broken deployment: `git tag v[broken-tag]-rolled-back`.
6. Open a hotfix branch: `git checkout -b hotfix/[short-summary]` from the **rolled-back** commit.
7. Fix forward, re-deploy via `runbooks/01-production-deploy.md`.

## Path B — Migration involved

This is the dangerous case. Rolling back app code while the DB has a forward migration usually breaks things differently.

**Default rule:** **fix forward**. Do not "rollback" a Prisma migration in a hot incident.

If the migration is purely additive (new column, new table, new index), the old code is usually compatible. Verify on staging first if there's any time at all.

If the migration is destructive (column dropped, type changed, constraint added that's now violated), call the migration owner *before* doing anything. If you cannot reach them within 5 minutes, escalate to the secondary on-call. Do not solo-decide on a destructive rollback.

Steps:

1. Confirm the failing query / shape from Sentry.
2. Roll **app** back via Path A. Test if the now-old code runs against the migrated DB.
3. If yes — done; fix forward at leisure.
4. If no — patch the schema with a *forward* migration that re-creates the missing column/type/etc. with default values, ship that, then re-roll app forward. Coordinate with two engineers minimum.

## Path C — Infra / config rollback

1. Identify what changed: Cloudflare WAF rule, env var, Razorpay key, vendor API endpoint.
2. Cloudflare: dashboard → recent changes → revert the rule.
3. Vercel env var: edit, redeploy (Vercel does not auto-trigger; trigger via "Redeploy with existing build cache").
4. Vendor change: roll their config back; if irreversible, contact vendor support.

## Communications during rollback

The on-call updates `#incidents` every 5 minutes minimum, even if the update is "still investigating".

Status-page entry within 5 minutes of incident detection if user-facing impact is real:
- `Investigating` (within 5 min)
- `Identified` (when root cause is known)
- `Monitoring` (when fix is live)
- `Resolved` (when stable for 30 min)

If a customer was charged but didn't get an order: see runbook 04 §Payment-incident.

## Post-incident

Within 24 hours: write a short post-mortem in `runbooks/incidents/{date}-{short-name}.md`. Format: timeline, impact, root cause, what we did, what we'll do. Blameless tone.
