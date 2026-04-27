# Infra (Terraform)

Cloudflare DNS, WAF, rate limits, bot management, zone TLS settings.

## Apply

```bash
cd infra
terraform init
terraform plan -var-file=prod.tfvars
terraform apply -var-file=prod.tfvars
```

State is stored in Terraform Cloud (workspace `brand/production`). Two admins have access.

## Required env / vars

- `CLOUDFLARE_API_TOKEN` — scoped to the brand zone, Zone:Edit + DNS:Edit + WAF:Edit + Page Rules:Edit
- `VERCEL_API_TOKEN` — Vercel API token
- `vercel_project_id`, `vercel_admin_project_id`, `r2_public_endpoint`, `ip_allowlist_admin` — see `variables.tf`

## What's NOT in Terraform

- Neon project (managed via Neon console + `neondatabase/create-branch-action`); state too dynamic for Terraform's flow
- Upstash Redis (managed via Upstash console; serverless)
- PostHog feature flags (deliberately UI-managed for fast rollout)
- Sentry projects (UI-managed; SSO controls access)
- Vercel project itself (created via UI; only env-var bindings codified)

If you change any of the above, document the change in the relevant runbook so it's reproducible.

## Drift detection

`terraform plan -refresh-only` runs nightly via GitHub Actions; PR is auto-opened if drift is detected. Drift on WAF rules is a security flag and must be triaged within 24 hours.
