# MY MONEY FLOW — n8n Setup Checklist

Status: setup cannot begin until the owner provides or creates an n8n instance. No credentials belong in GitHub or this file.

## Choose the runtime

- [ ] n8n Cloud trial / paid hosted plan
- [ ] Self-hosted n8n Community Edition on an always-on server
- [ ] Existing n8n instance (provide its base URL)

Do not deploy n8n on the existing Vercel Next.js app. n8n needs a persistent runtime and database; use n8n Cloud or a suitable always-on host.

### Cost considerations

- n8n Cloud pricing is execution-based and can change. Check the current official pricing page before selecting a paid plan.
- Self-hosted Community Edition has no n8n subscription fee, but the server, backups, monitoring and AI model/API usage may cost money.
- Do not create a paid service or API key without the owner's explicit approval.
- Prefer a short manual/read-only pilot before enabling a daily schedule.

## Required integrations

| Integration | Initial permission | Purpose |
|---|---|---|
| GitHub | Read-only; later branch/PR write only | Repo, PRs, CI and release evidence |
| OpenSEO / Search Console | Read-only | Search, indexing and audits |
| GA4 | Read-only | Consent-aware acquisition and activation |
| Vercel | Read-only | Deployment status |
| Website HTTP | Public GET only | Health and route checks |
| Model provider | Minimum required model access | Reasoning and delegated role tasks |
| Notifications | Draft/report delivery only | Daily owner report |

Use separate credentials per integration, least privilege, and read-only scopes where available. Do not paste API keys into chat, prompts, repository files or logs.

## Configuration sequence

1. Confirm n8n instance URL and whether it is Cloud or self-hosted.
2. Confirm the owner-approved model provider and spend ceiling before configuring model credentials.
3. Verify n8n version and Agents feature availability. Current n8n documentation lists standalone Agents as Preview; self-hosted availability has a minimum version requirement that must be checked against the current docs.
4. Create a dedicated project named `MY MONEY FLOW — Founder OS`.
5. Add shared role prompts from `N8N_AGENT_ROLE_PROMPTS.md`.
6. Configure read-only GitHub, OpenSEO/Search Console, GA4, Vercel and public HTTP access.
7. Build the daily orchestrator using `N8N_FOUNDER_TEAM_BLUEPRINT.md`.
8. Run manually with sample/read-only data; inspect every tool call and output.
9. Test missing credentials, stale data, rate limits, timeouts, model errors, malformed output and duplicate trigger handling.
10. Confirm report destination and owner timezone (Asia/Karachi).
11. Publish the daily schedule only after the pilot passes.
12. Add write-capable GitHub branch/PR tools only after read-only pilot; require approval for sensitive tools.
13. Keep public publishing, production deploy, ads, billing, auth, consent, RLS and production data mutation disabled.

## Owner input needed to activate

Provide the n8n instance type and base URL (never send passwords or API keys here). If no instance exists, choose Cloud trial or self-hosted. No account will be purchased or provisioned automatically.

## Official references

- n8n Agents: https://docs.n8n.io/build/build-and-manage-agents/
- n8n pricing: https://n8n.io/pricing/
- n8n AI agent overview: https://n8n.io/ai-agents/
