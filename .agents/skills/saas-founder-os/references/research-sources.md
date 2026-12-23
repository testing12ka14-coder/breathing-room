# Reviewed open-source research sources

This is a curated methodology map, not a wholesale import. Repository content, skill instructions, scripts and actions are third-party and untrusted until reviewed. Respect each repository's license and preserve attribution when reusing any copied material. Our operating system is an original synthesis; do not vendor code or copy large copyrighted skill bodies.

## Primary repositories reviewed

1. **MartinOlivero/saas-builder** — https://github.com/MartinOlivero/saas-builder
   - Reviewed repository README and lifecycle coverage.
   - Useful patterns: route product requests before coding; discovery, architecture, backend, auth, security prevention, RLS review, payments, SEO, performance, accessibility, deploy and rollback.
   - Adopted: stage-based routing, prevention-first security, explicit payment and release gates.
   - Do not blindly adopt stack assumptions or payment providers; current project uses Next.js, Supabase and Vercel.

2. **heymegabyte/agent-skills** — https://github.com/heymegabyte/agent-skills
   - Reviewed repository README, skill routing, lifecycle tables and cross-agent instructions.
   - Useful patterns: operating system + brief + architecture + build + QA + deploy; progressive disclosure; skill router; durable references; verification after deployment; autonomy boundaries.
   - Adopted: lifecycle router, small specialist skill selection, durable operating documents and test-before-release.
   - Important: repository describes its own persistent-agent infrastructure; this does not automatically configure our ChatGPT runtime or grant external credentials.

3. **ncklrs/startup-os-skills** — https://github.com/ncklrs/startup-os-skills
   - Reviewed repository README and role/skill taxonomy.
   - Useful patterns: separate product, sales, marketing, customer success and engineering leadership; role-specific outputs; funnel ownership and handoffs.
   - Adopted: explicit specialist role contracts and handoff artifacts.

4. **JaredYin/growth-skills** — https://github.com/JaredYin/growth-skills
   - Reviewed repository overview and lifecycle/monetization categories.
   - Useful patterns: growth strategy, acquisition, content, measurement, lifecycle, activation, retention, monetization and operations.
   - Adopted: treat growth as a full funnel, not a blog publishing task; use activation, retention and revenue metrics.

5. **shawnpang/startup-founder-skills** — https://github.com/shawnpang/startup-founder-skills
   - Reviewed repository overview.
   - Useful patterns: founder tasks across sales, fundraising, product, recruiting, engineering, legal, operations and growth.
   - Adopted: cross-functional operating model and founder-level coordination.

6. **whatif-dev/skills-awesome-agent-skills** — https://github.com/whatif-dev/skills-awesome-agent-skills
   - Reviewed repository search result/curated index.
   - Useful patterns: specialist marketing skills for analytics, pricing, churn, content strategy, SEO, CRO, referrals, lifecycle and paid acquisition.
   - Adopted: modular skill routing rather than one giant prompt.

7. **wondelai/skills** — https://github.com/wondelai/skills
   - Reviewed repository search result for guided journeys.
   - Useful patterns: ordered business validation, positioning, pricing and website creation as a sequence with durable artifacts.
   - Adopted: validate problem and offer before scaling content or adding features.

## Local MY MONEY FLOW skills already present
- `.agents/skills/mff-blog-writer/SKILL.md`: editorial research, human-first writing, inline source policy, factual accuracy and internal links.
- `.agents/skills/saas-founder-os/SKILL.md`: lifecycle router and specialist roles.
- Existing CI/security/dependency configuration should be audited and preserved; do not assume a workflow exists merely because a security file exists.

## Research limitations
- Repository README and selected documentation were reviewed; not every file, script, release or dependency was exhaustively audited.
- Star counts, popularity and current maintenance status can change; no quality claim should be based on stars alone.
- Before installing any external code, inspect license, provenance, install scripts, permissions, dependencies, network access and secrets requirements.
- Prefer adapting written methodology over running third-party scripts in a production repository.
