#!/usr/bin/env bash
# Production migration runner. Holds an advisory lock so concurrent deploys can't race.
set -euo pipefail

if [ -z "${DATABASE_URL:-}" ]; then
  echo "DATABASE_URL not set"; exit 1
fi

LOCK_KEY="$(printf 'prisma_migrate_deploy' | cksum | awk '{print $1}')"

cleanup() {
  psql "$DATABASE_URL" -c "SELECT pg_advisory_unlock($LOCK_KEY);" -At >/dev/null || true
}
trap cleanup EXIT INT TERM

echo "Acquiring advisory lock $LOCK_KEY"
psql "$DATABASE_URL" -c "SELECT pg_advisory_lock($LOCK_KEY);" -At >/dev/null

cd "$(dirname "$0")/../web"

echo "Running prisma migrate deploy"
npx prisma migrate deploy

echo "Migrations applied"
