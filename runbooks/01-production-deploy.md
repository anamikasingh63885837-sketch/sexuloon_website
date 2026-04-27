# Runbook 01 — Production Deploy

**Use when:** shipping a tagged release to `brand.in`.
**Owner:** any engineer with `prod-deploy` GitHub team membership.
**SLA target:** ≤ 30 min from tag to fully healthy.

## Pre-flight (5 min)

1. Confirm staging is green:
   - [staging.brand.in](https://staging.brand.in) loads in < 2s
   - Sentry has no new high-severity errors in the last 24h
   - Better Stack uptime is 100% on staging for the last 24h
2. Confirm migrations on staging applied successfully (`scripts/migrate-status.sh staging`).
3. Skim the diff between `main` and the previous release tag — anything unexpected? Anything touching `prisma/schema.prisma`? See `runbooks/03-database-migration.md` if yes.
4. Notify `#engineering` and `#support` on Slack: `Deploying [tag] to prod in 10 min — last call`.

## Deploy

1. From `main`, with a clean working tree:
   ```bash
   git pull origin main
   git tag v$(date +%Y.%m.%d)-1   # bump suffix if same-day re-tag
   git push origin --tags
   ```
2. GitHub Actions `production.yml` will:
   - Run full test suite + Lighthouse + ZAP baseline
   - Build the Next.js production bundle
   - Run `prisma migrate deploy` inside an advisory lock (see runbook 03)
   - Promote the Vercel deployment to production alias
   - Post a Sentry release with the tag and commit list
   - Health-check `https://brand.in/api/healthz` for 60 seconds
3. Watch the Actions run. **Do not multi-task.** A failed deploy needs a present human.

## Verification (10 min, must complete)

1. Hit the public surfaces:
   - Home (en + hi): renders < 2s, hero image shows, CTAs click
   - PDP `/men/premature-ejaculation/sthir`: pack selector + add-to-cart + sticky bar
   - Quiz step 1: starts, advances, persists state on refresh
   - Cart → checkout flow: at least to address step (no need to complete payment)
2. Sentry: no new errors with > 5 events in the last 5 minutes.
3. Better Stack: green.
4. Grafana "Order funnel" dashboard: order rate is at expected level (compare to same hour last week).
5. Test a real OTP send to your own phone — confirm receipt within 10 seconds.

## Wrap-up (5 min)

1. Update `#engineering`: `Deploy [tag] live and healthy.`
2. Move any tickets in "In Review" → "Released" in the project board.
3. Schedule a post-deploy retro for any P1+ issues that came up.

## If something goes wrong

- The Actions workflow auto-rolls back if health-check fails. If it didn't:
  - Run `runbooks/02-hotfix-rollback.md`
- If migrations applied but app is broken:
  - **Do not** roll back the migration unless it's safe (additive migrations only). Most schema changes need a forward fix instead. See runbook 03.
- If anything looks like a security incident, switch to `runbooks/04-incident-response.md` immediately.

## Out-of-hours rule

No prod deploys after 18:00 IST or before 09:00 IST except for hotfixes. No prod deploys on Friday after 14:00 IST. The cost of a Saturday-morning fire-fight is not worth one extra ship per week.
