# Automation, schedules and authority

## Operating principle
Automate observation, preparation, testing, reporting and reversible work first. Do not equate automation with unrestricted production authority. A safe agent is autonomous inside explicit boundaries and escalates high-impact decisions.

## Automation matrix

| Frequency / trigger | Automated work | Output | Gate |
|---|---|---|---|
| Every PR | Install from lockfile, lint/type-check/build, tests, secret/dependency checks where configured | CI status and actionable failure log | Required checks must pass |
| Every merge/deploy | Verify production HTTP status, canonical/sitemap/robots/ads.txt, key routes, deployment SHA and smoke-test core flows where safe | Release record | Roll back or stop if critical route/core flow fails |
| Daily | Read deployment/CI alerts, uptime/errors, Search Console deltas and analytics health if connectors work | Short health delta, not vanity dashboard | No data? label unavailable |
| Weekly | Review queries/pages/countries, index coverage, content decay, competitor changes, support themes, dependency/security alerts and costs | One ranked bottleneck + one experiment | Evidence and confidence stated |
| Before content publish | Intent/cannibalization check, primary-source verification, editorial review, internal links, metadata/schema and factual review | Content QA checklist | No fabricated references or thin pages |
| Before product release | Acceptance tests, security/privacy/RLS review, accessibility/mobile, rollback, monitoring and release notes | Go/no-go evidence packet | Critical failures block |
| Monthly | Review activation, retention, revenue, costs, consent coverage, monetization eligibility and assumptions | Monthly founder review | No spend or policy changes without owner |

## What can be automated safely
- Read-only audits and data collection from authorized sources.
- Build, lint, type-check, unit/integration/E2E checks.
- Dependabot and CodeQL alerts; dependency PR review.
- Drafting and creating branches/PRs for bounded improvements.
- Sitemaps, metadata, internal-link and broken-link checks.
- Editorial source validation and pre-publication checklists.
- Report generation and decision-log updates.

## What must remain gated
- Production deployment when any required check fails.
- Database schema or RLS changes, production data mutation/deletion.
- Auth, consent, privacy, payments, ad placement and billing changes.
- Public posting, outreach, paid campaigns, domain/service purchases.
- Pricing changes, refunds, legal acceptance and financial commitments.

## Schedule design
- Daily: a low-cost read-only health and growth pulse.
- Weekly: a single consolidated founder review with a ranked next action.
- Monthly: economics, retention and monetization readiness review.
- Event-driven: PR checks, release verification, security/dependency alerts.

All schedules use Asia/Karachi time for owner-facing reports. Avoid duplicate automations. A schedule is only active after the corresponding GitHub Actions secret, connector or agent runtime is actually configured and a successful run is observed.

## Required run log
Each run records:
- timestamp and trigger
- sources/connectors actually queried
- metric window and timezone
- observed facts vs estimates vs hypotheses
- action proposed and expected metric
- files/PR/deployment identifiers
- tests and results
- blockers and owner decisions required
- next run focus

## Failure handling
- Retry transient read-only failures with bounded attempts.
- Never retry a destructive or externally visible action blindly.
- Open/update one issue for recurring failures rather than creating duplicates.
- On failed deployment, stop promotion and preserve last known-good production.
- On analytics zero rows, check property, date range, consent, tag firing and event collection before concluding no traffic.
