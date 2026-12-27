# MY MONEY FLOW operating log — first-use measurement specification

## Run details
- Date: 2026-12-27 (Asia/Karachi); preparation for Monday's measurement work in the 90-day plan.
- Budget: $0. No paid APIs, paid keyword research, paid AI runs, campaigns, upgrades or purchases.
- Source plan: `docs/operating/90_DAY_GROWTH_PLAN.md` on PR #54 branch; this branch is based on current `main` to avoid duplicating PR #54.
- Roles: Founder/Orchestrator; CRO & Product Analytics; Security & Privacy; Engineering; QA/Release.

## Observed facts
- GA4 Admin measurement health: one web stream, measurement ID configured, zero Admin setup issues; existing key events are `close_convert_lead`, `qualify_lead`, and `purchase`, not first-use actions.
- Current consent component loads the Google tag only for a stored `granted` choice; Reject stores `denied`; storage errors fall back to denied.
- Budget Save stores a local copy before showing a local-save confirmation; cloud sync is a separate operation.
- Toolkit goal, bill, debt, expense and subscription handlers validate required fields before adding records.
- PR #52 already contains Playwright consent tests and guest planner tests. Its latest observed Quality, Weekly Quality, CodeQL and Vercel checks are green. PR #52 remains open/unmerged; its tests are not yet part of main.
- PR #54 contains the 90-day plan and prior audit/log updates; latest observed checks and Vercel status are green. It remains open/unmerged.
- No product activation events are currently implemented in the reviewed product components.

## Assumptions and hypotheses
- A successful local budget save and successful toolkit record additions are reasonable first-value proxies. This is a measurement hypothesis, not a validated user-value metric.
- Event-name-only payloads should be sufficient to establish basic first-use counts without collecting entered financial data.
- GA4 reporting will remain incomplete for visitors who reject or do not choose analytics.

## Action
- Created a focused draft specification defining six event names, exact trigger points, event-name-only payloads, strict exclusions, fail-closed consent rules, and ten automated acceptance tests.
- Updated the metric dictionary to label activation and retention as consent-limited.
- No runtime code, consent behaviour, GA4 configuration, auth/RLS, Supabase, production data, advertising or public content changed.

## Files / PR
- `docs/operating/FIRST_USE_MEASUREMENT_SPEC.md` (new)
- `docs/operating/METRICS.md` (updated)
- `docs/operating/log/2026-12-27-first-use-measurement.md` (new)
- Branch: `analytics/first-use-measurement-spec`
- PR: to be opened after documentation checks; no existing open PR specifically owns the measurement specification.

## Tests / release status
- Documentation-only change; no application tests were run locally.
- Existing PR #52 checks are green on its own head; they do not validate new product events.
- Existing PR #54 checks are green on its own head.
- No merge, deployment, analytics event collection, public publishing or production mutation.

## Blockers and next step
- The PR #52 consent tests should be reviewed/merged through their own owner review before being treated as main-branch coverage.
- Next: implement the centralized consent-aware event helper and the ten acceptance tests in a separate code PR; require mocked-network tests to prove no collection before acceptance, after rejection/withdrawal, or on storage failure, and no sensitive payloads.
