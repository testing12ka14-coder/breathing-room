# MY MONEY FLOW QA & Product Reliability Audit

**Audit date:** 2026-12-24  
**Audited revision:** `772a4d2cd1188fda21b4dd3f6274809308097dc0`  
**Scope:** repository configuration, CI workflow, advertising/analytics consent guard, budget and toolkit source review, open dependency PRs.  
**Method:** read-only source inspection and review of GitHub Actions results. This is not a live browser, production database, or authenticated user-session test.

## Executive result

The release pipeline now has a reproducible install and a useful security smoke test, but product-level regression coverage is still thin. Treat the app as **build-verified, not end-to-end QA-verified** until the core money-planning journeys are exercised in a browser and against isolated test data.

## Verified controls

- Main branch points to the audited merge commit.
- CI installs with `npm ci`, runs `npm run test:ads-safety`, audits dependencies, runs TypeScript, builds production, starts the built app, and checks key security headers/CSP directives.
- The ads-safety suite has five Node tests covering: no AdSense loader in the root layout; AdSlot is a hard no-op; CSP blocks ad frames/ad hosts and omits `unsafe-eval`; analytics remains consent-gated; privacy/terms text matches the no-ad state.
- The quality/build check on the merge commit completed successfully. The separate CodeQL analysis was still in progress at the time of this audit.
- No ad serving was enabled by this audit.

## Findings and priority

### P1 — Core financial journeys lack automated browser regression tests

The CI workflow tests the homepage response and security headers, but does not currently prove that a visitor can:
1. enter income and expenses and get correct totals/remaining balance;
2. reload and retain guest budget data;
3. change currency without changing underlying numeric values;
4. export and restore a backup without losing valid records;
5. sign in/out and see only the correct account's synced budget/toolkit;
6. use the toolkit's goals, bills, debts, spending log and subscriptions on mobile.

**Risk:** a successful TypeScript/build check can coexist with broken user journeys or persistence regressions.

**Recommended next slice:** add Playwright browser tests using isolated guest browser contexts and a dedicated non-production Supabase test project. Do not run destructive tests against production user data. Cover the first four guest flows before authenticated sync.

### P1 — Supabase ownership/RLS is not proven by current CI

The workflow supplies placeholder Supabase environment values for build/typecheck; it does not connect to an isolated Supabase project or verify row-level ownership policies at runtime.

**Risk:** CI cannot currently prove that account A cannot read or mutate account B's budget/toolkit records.

**Recommended next slice:** create non-production integration tests with two disposable test users and assert select/insert/update isolation for each user-owned table. Never weaken production RLS to make tests pass.

### P2 — Analytics consent tests are source-pattern checks, not browser behaviour tests

The current suite checks for source strings such as granted/denied choices. It does not observe network requests, persisted consent across reloads, privacy-settings reopening, or whether rejection/withdrawal prevents further analytics collection in a real browser.

**Risk:** a source-level test may pass while runtime behaviour changes.

**Recommended next slice:** browser tests that intercept Google Tag Manager/Analytics requests; verify no request before consent, requests only after acceptance, rejection remains functional, and withdrawal updates consent. Keep advertising separate and disabled.

### P2 — Dependency upgrade PRs need compatibility review

Two open Dependabot PRs propose major framework/toolchain upgrades:
- PR #43: Next.js 15 to 16, plus Three.js/types updates.
- PR #42: TypeScript 5 to 7 and Node type definitions 22 to 26.

**Decision:** do not auto-merge these grouped major upgrades. Test them separately on dedicated branches, inspect official migration notes, run the complete app and browser suite, and compare preview behaviour before considering release. A green dependency bot preview alone is insufficient evidence for the existing Next.js/Three.js app.

### P2 — Security analysis completion needs confirmation

At audit time, the merge-commit CodeQL run was still in progress. Recheck its final conclusion before treating the security scan as complete.

### P2 — Production deployment and live journeys are not verified here

The repository CI build passed, but this audit did not have a confirmed production deployment record or a browser session against the live site. Do not report this audit as proof that production was updated or that all routes work live.

## Release acceptance checklist

- [ ] CodeQL on the current main commit completes successfully.
- [ ] Production deployment is Ready and tied to the current main commit.
- [ ] Homepage and every sitemap URL return the expected status and canonical/robots metadata.
- [ ] Browser test: guest budget calculation, reload persistence, currency display-only behaviour.
- [ ] Browser test: toolkit backup export/import and malformed backup rejection.
- [ ] Browser test: auth sign-in/out and account-scoped sync against isolated test users.
- [ ] Browser test: analytics consent accept/reject/withdraw network behaviour.
- [ ] Mobile viewport and keyboard-accessibility smoke tests for core planner and toolkit.
- [ ] No production user data used by automated destructive tests.

## Next recommended engineering task

Build a small Playwright E2E suite for the guest planner and toolkit backup/restore first. Keep it isolated from Supabase production, keep ads disabled, and do not change the approved dashboard design.
