# Runbook 03 — Database Migration

**Use when:** any change to `web/prisma/schema.prisma`.
**Owner:** PR author + reviewer (two engineers required for production migration).

## Principles

1. **Migrations are forward-only in production.** Never rely on `prisma migrate reset` or any destructive rollback in prod.
2. **Every migration must be idempotent and survivable across 1 deploy.** Code currently in prod must continue to function during the window where the new migration has run but the new code hasn't shipped yet, AND code shipped earlier must continue to function after migration runs.
3. **Destructive changes happen in three deploys** (the "expand-and-contract" pattern):
   - **Expand:** add the new column/table; deploy code that writes to both old + new.
   - **Backfill:** migrate data; deploy code that reads from new.
   - **Contract:** drop the old; deploy code that writes only to new.
4. **Big indexes use `CREATE INDEX CONCURRENTLY`** to avoid table locks. Prisma doesn't generate this — write a custom migration with raw SQL.
5. **Long-running data migrations run as a worker job, not a Prisma migration.** Migrations should complete in seconds.

## PR workflow

1. Author runs `npm run db:migrate -- --name short_descriptive_name` locally.
2. Reviews the generated SQL in `prisma/migrations/{timestamp}_name/migration.sql`. **Required:** check the SQL by hand. Prisma sometimes generates surprising things (recreate-with-data-loss).
3. Push. CI runs the migration against an ephemeral Neon branch and the test suite.
4. Reviewer runs the same migration against staging in dry-run mode (`prisma migrate diff --from-schema-datasource ... --script`).
5. Merge to `develop`; staging deploy applies the migration automatically.
6. Watch staging for 24h.
7. Tag-and-ship to prod via `runbooks/01-production-deploy.md`.

## Production migration mechanics

The `production.yml` workflow runs `scripts/migrate-deploy.sh`:

```bash
#!/usr/bin/env bash
set -euo pipefail

# Acquire advisory lock so concurrent deploys don't race.
psql "$DATABASE_URL" -c "SELECT pg_advisory_lock(hashtext('prisma_migrate_deploy'));" -At

trap 'psql "$DATABASE_URL" -c "SELECT pg_advisory_unlock(hashtext(\"prisma_migrate_deploy\"));"' EXIT

cd web
npx prisma migrate deploy
```

Lock TTL is the lifetime of the psql session; if the script crashes, the lock releases on disconnect.

## Long-running migration (data backfill)

Data backfills do **not** belong in a Prisma migration. They belong in a BullMQ job or a one-shot script:

1. Write `web/scripts/backfill-{name}.ts` using `tsx`.
2. Process in batches of 1000–10000 with `LIMIT/OFFSET` or a cursor.
3. Idempotent — re-runnable to completion.
4. Log progress every 1k rows.
5. Run in a screen/tmux on the worker box (not Vercel — too long-running).

Example structure:

```ts
const batchSize = 5000;
let cursor = "";
while (true) {
  const rows = await db.user.findMany({
    where: { id: { gt: cursor }, /* eligible filter */ },
    take: batchSize,
    orderBy: { id: "asc" },
  });
  if (rows.length === 0) break;
  for (const row of rows) {
    await db.user.update({ where: { id: row.id }, data: { /* transform */ } });
  }
  cursor = rows[rows.length - 1].id;
  console.log(`processed ${cursor}`);
}
```

## PII encryption key rotation (special case)

Rotating `PII_ENCRYPTION_KEY` is a multi-step migration:

1. Add `PII_ENCRYPTION_KEY_NEW` to env. Deploy code that decrypts with old, encrypts new writes with new.
2. Run a backfill job that re-encrypts all `/// @encrypted` columns under the new key. Maintain a `keyVersion` column per row.
3. Once 100% migrated, swap: `PII_ENCRYPTION_KEY` ← new value; remove the dual-key code path.

Never rotate without this script. The `encryption.ts` service has a `decryptWithFallback` placeholder for the dual-key window.

## Restoring from a bad migration

If a migration applied in prod and broke something *that fix-forward cannot solve*:

1. **Stop writes** if user data is at risk: scale Vercel deployments to 0, set Cloudflare to maintenance page.
2. PITR-restore Postgres to 1 minute before the migration (Neon dashboard → Restore Branch).
3. Promote the restored branch to primary. Coordinate with on-call.
4. Replay any orders/consultations that came in during the impact window from BullMQ dead-letter queue (manual; expect data loss for unprotected paths).
5. Post-mortem.

This has not happened yet. The expand-and-contract pattern exists so it never has to.
