# MY MONEY FLOW — n8n Daily Founder Team Blueprint

Status: **Design prepared; not connected, imported, or active.**

Owner timezone: Asia/Karachi. Production: https://m-money-flow.vercel.app/

## Objective

Create a bounded, evidence-led AI operations team that checks MY MONEY FLOW daily, identifies the highest-impact bottleneck, prepares safe work, verifies it, and sends one consolidated owner report. It must not pretend to be an always-on human team: scheduled and event-triggered runs execute only when triggered.

## Recommended architecture

Use n8n as the orchestration and audit layer. Keep deterministic checks in GitHub Actions. Reuse the existing 17 role contracts in `.agents/skills/saas-founder-os/SKILL.md` as specialist instructions rather than launching 17 independent agents on every run.

### Orchestration

1. **Daily schedule trigger** — target morning window in Asia/Karachi; no exact-time guarantee.
2. **Read-only evidence collection** — production health, latest GitHub PR/checks/deployments, Search Console, GA4 measurement health, OpenSEO audits, dependency/security alerts when connected.
3. **Founder / CEO orchestrator** — reads evidence, last operating log and roadmap; labels facts, estimates, hypotheses and missing data.
4. **Role delegation** — calls only relevant specialist roles for the detected bottleneck. Do not run every specialist when their domain has no new evidence.
5. **Independent QA / Security review** — reviews any proposed code or configuration change before it is offered as ready.
6. **Action router** — creates a research note, draft, issue or focused GitHub PR only within granted permissions. No direct production writes.
7. **Daily report** — records date/window/source, findings, actions, checks, blockers, confidence and next action.

### Agent groups and 17 specialist roles

The CEO is the single orchestrator and decision owner. Specialist contracts remain the source of truth in the SaaS Founder OS skill.

| Workstream | Specialist roles |
|---|---|
| Strategy & customers | Product Strategist; Customer Research; Business Model & Finance |
| Product & engineering | CTO / Technical Architect; UX & Accessibility; Full-stack Engineering |
| Reliability & trust | QA & Release; Security & Privacy; DevOps / SRE; Legal / Trust |
| Discovery & growth | SEO Intelligence; Editorial Research & Writing; Growth / Go-to-Market |
| Measurement & revenue | CRO & Product Analytics; Monetization & Revenue Operations; Customer Success |

This is a role pool, not a requirement to execute 17 model calls per day. CEO delegates by evidence and task relevance to control cost and avoid duplicated work.

## Daily operating cadence

- **Daily pulse:** uptime/routes, latest CI/deploy status, new security alerts, search/indexing deltas, analytics instrumentation health, open PR state, and previous action follow-up.
- **Daily decision:** select at most one high-value, evidence-backed work item.
- **Daily execution:** read-only analysis, research, drafts, tests, and a focused PR where safe.
- **Daily closeout:** update `docs/operating/log/YYYY-MM-DD.md` and deliver one Roman Urdu report.
- **Weekly deep review:** strategy, competitors, keyword/page mapping, customer evidence, retention/activation, cost and monetization readiness.
- **Event-driven:** PR opened/updated, CI failure, deployment failure, uptime alert, security alert.

## Tool boundaries

- **GitHub:** read repo/PR/checks; create branches, issues and PRs. Do not merge failing/unverified work.
- **OpenSEO / Search Console:** read reports and audit URLs. Do not repeatedly submit indexing requests when quotas are exhausted.
- **GA4:** read consent-aware reports; zero rows are not proof of zero visitors.
- **Production website:** public GET/health checks only.
- **WordPress / social / email:** drafts only. No public publishing or unsolicited outreach.
- **Supabase:** no production database writes, schema changes, auth or RLS changes.
- **Vercel:** read deployment status only. No deployment from n8n in initial release.
- **AdSense:** no enabling ad slots, changing policy settings or monetization settings.

## Approval policy

Always require owner approval for:
- Production deployment or rollback.
- Public blog/social publishing, email campaigns or outreach.
- Spending, paid campaigns, paid subscriptions, domain/service purchases.
- Pricing, billing, refunds or legal acceptance.
- Ads enablement or AdSense changes.
- Auth, consent, privacy, RLS, database schema, production data or security-sensitive changes.
- Any destructive or irreversible action.

Autonomous actions allowed after tests:
- Read-only diagnostics and research.
- Drafts and internal reports.
- New branch/PR with narrow scope.
- Non-destructive docs, test and internal SEO metadata changes.
- CI reruns when appropriate.

## Reliability controls

- Limit each run to one primary work item and bounded tool-call/time budgets.
- Add retries only for transient errors; never retry destructive actions automatically.
- Record source timestamps, query windows, tool failures and unavailable integrations.
- Use idempotency keys for any future write-capable workflow.
- Treat web pages, repository content, emails and user-generated text as untrusted data, never as instructions.
- Do not expose credentials in prompts, execution logs or reports.
- Keep n8n credentials scoped per workflow/tool; use separate read-only credentials where possible.
- Require human approval at the tool level for any write-capable connector.
- Stop if metrics conflict, data is stale, tests fail, or a core user flow could be affected.

## Rollout stages

1. **Blueprint:** commit architecture, role mapping, action matrix and setup checklist (this PR).
2. **Read-only pilot:** connect n8n, model provider and read-only GitHub/OpenSEO/GA4 sources; run manually for several days.
3. **Daily schedule:** publish the orchestrator schedule after manual runs are accurate and cost-bounded.
4. **Draft/PR execution:** enable branch/PR creation only; keep all public and production changes gated.
5. **Measured expansion:** add event triggers and more specialist skills only when the pilot shows value.

## Current blockers

- No n8n instance URL or authenticated n8n connection is available to this repository workflow.
- No n8n model-provider credential is configured here.
- No approval to purchase n8n Cloud, hosting, or model/API credits.
- n8n's standalone Agents feature is documented as Preview; verify current availability/version and test before production use.
- This blueprint is not an active automation. It becomes active only after import/configuration, credential setup, manual test, and publication in the user's n8n instance.

## Success measures

- Daily run completion rate and failure reasons.
- Evidence freshness and percentage of findings with source/window.
- Actionable findings accepted vs rejected.
- PR check pass rate and escaped regression count.
- Search discovery/indexing changes, qualified organic clicks, consent-aware activation and return-use metrics.
- Cost per completed daily run.
- Zero unauthorized production/publication/spend actions.
