# MY MONEY FLOW — 90-day organic growth and daily operating plan

**Plan window:** 2026-12-27 to 2027-03-26 (90 days, Asia/Karachi)  
**Budget:** $0  
**Primary market:** English-speaking users, first US and UK, then Ireland and other English-speaking markets.  
**Primary outcome:** qualified visitors discover a useful guide, open a relevant free tool, and complete a meaningful first action.

## Starting baseline

Search Console's latest complete 28-day window (2026-11-26 to 2026-12-23, Pacific Time) returned branded query rows only: `my money flow` had 3 clicks / 8 impressions and `mymoneyflow` had 0 clicks / 4 impressions. Page data showed 5 clicks / 16 impressions on the homepage and 1 click / 5 impressions on `/expense-tracker`. The USA had 1 impression and the UK did not appear in the returned country rows.

The homepage, blog hub, five blog posts, expense tracker, emergency-fund calculator and About page are indexed. Budget planner, debt payoff calculator and savings-goal calculator are discovered-not-indexed. The 50/30/20 calculator, Privacy and Terms were unknown to Google at the latest inspection.

GA4 is connected and configured without Admin setup errors, but page and event reports returned zero rows for the same period. Analytics is loaded only after explicit visitor consent. The property has default key events that do not represent a MY MONEY FLOW first-use action.

## North-star funnel

1. **Discovery:** non-brand Search Console impressions and clicks; qualified referrals.
2. **Visit quality:** landing page, country, device and engaged sessions where consent permits measurement.
3. **Activation:** a visitor saves a first monthly budget or completes a meaningful tool action.
4. **Retention:** a visitor returns and performs another meaningful action.
5. **Revenue readiness:** AdSense approval and full advertising consent/security readiness, with no premature ad serving.

Do not equate impressions with users, clicks with sessions, or sessions with active customers. Do not infer zero visitors from consent-gated GA4 reports.

## Workstreams

### 1. Technical reliability and measurement

- Complete local brand asset and dynamic sitemap changes through PR + CI + preview.
- Review PR #52's guest browser regression coverage and merge only after checks and preview review.
- Add consent-gated GA4 events that send no income, expense, balance, account ID, email or other financial details. Initial event names: `budget_saved`, `goal_added`, `bill_added`, `debt_added`, `expense_recorded`, and `subscription_added`.
- Verify no analytics requests before consent or after rejection/withdrawal; verify event collection only after acceptance.
- Define a simple activation funnel using consented events. Keep a note that visitors who reject analytics are intentionally unmeasured.
- Add mobile viewport, keyboard and accessibility regression checks.
- Set up authenticated sync/RLS browser tests only after a dedicated non-production Supabase project and disposable test users exist.

### 2. Search discovery and content

- Keep the Next.js `/blog` as the single active blog. WordPress is suspended and is not a publishing channel.
- Publish a small, high-quality library: target 1–2 source-backed articles per week, not one thin article every day.
- Map every article to one distinct search intent and one relevant tool. Avoid cannibalizing existing calculator pages.
- First content clusters: monthly budgeting, budget percentages, expense tracking, emergency funds, debt repayment and savings goals.
- Each article must use primary sources, show assumptions and country limitations, use the byline “Written by MY MONEY FLOW”, include relevant internal links, and pass the repository's editorial checklist.
- Refresh existing guides when data or sources change; do not add pages just to inflate the sitemap.

### 3. Free distribution and user acquisition

- Prepare one useful short-form tip and one helpful community answer from each strong guide.
- Participate only where a genuine question is being answered; no spam, fake engagement, bought backlinks, unsolicited bulk outreach or misleading claims.
- Use only official MY MONEY FLOW brand accounts after they are connected and confirmed. Never use personal Windsor.ai social accounts for brand campaigns.
- Ask for user feedback through appropriate, voluntary channels; do not invent testimonials or customer stories.
- Build distribution around the tool outcome, not generic “visit my website” promotion.

### 4. Product activation and trust

- Preserve the approved dashboard design and all current financial flows.
- Do not add features unless real user friction or measured drop-off proves a need.
- Keep bank-connection, payment and currency-conversion claims accurate: all financial entries are manual; currency selection changes display only.
- Keep privacy, terms, calculator assumptions and support information aligned with actual product behaviour.
- Keep advertising disabled until AdSense approval, appropriate certified CMP/TCF coverage where required, privacy disclosures, CSP, consent withdrawal tests and owner authorization are complete.

## 90-day phases

### Days 1–14 — Stabilize and measure

- Finish the audit PR and review PR #52.
- Verify all sitemap routes, canonical URLs, robots, social metadata and generated brand assets on preview.
- Define and test consent-gated activation events.
- Recheck the priority index set: budget planner, debt payoff, savings goal, 50/30/20 calculator, Privacy and Terms.
- Build the keyword-to-page map from existing Search Console data and previously saved research; do not spend OpenSEO credits or buy new keyword data.
- Publish at most two articles in this phase, only if research shows a distinct useful intent.

**Exit evidence:** all required CI checks pass; key pages are crawlable; activation events are tested; the first non-brand query/page opportunities are recorded.

### Days 15–30 — Build useful search coverage

- Publish 1–2 original articles per week with clear tool CTAs.
- Improve internal links from the blog hub and articles to the matching calculators.
- Distribute useful excerpts and answers in relevant communities without spam.
- Review query/page/country data weekly and prioritize pages with impressions or relevant near-ranking queries.

**Exit evidence:** editorial map has no duplicate primary intent; all new posts pass source and mobile QA; distribution actions are recorded.

### Days 31–60 — Improve discovery and activation

- Continue 1–2 quality articles per week only where a real topic gap remains.
- Refresh titles/descriptions and on-page explanations when Search Console shows impressions but weak click-through or poor intent match.
- Review landing pages, device/country mix and consented activation events.
- Test whether visitors move from guide to calculator and whether they complete the first meaningful action.
- Collect recurring user questions and friction points; do not redesign based on guesses.

**Exit evidence:** one documented acquisition experiment and one activation experiment have results, even if the result is “no measurable lift”.

### Days 61–90 — Concentrate on what works

- Stop low-performing or duplicative content topics.
- Improve the few pages and channels showing qualified demand.
- Update outdated facts and sources; strengthen internal links to the best-performing tools.
- Review repeat usage, support themes and monetization readiness.
- Produce a 90-day report with actual Search Console/GA4 data, limitations and the next priority.

**Exit evidence:** a ranked list of the pages, queries and channels that actually contributed to qualified usage, plus a realistic next-quarter plan.

## Daily operating cadence (Asia/Karachi)

- **08:00 — Daily growth email report:** production availability, CI/PR state, Search Console deltas, GA4 measurement/consent status, indexation and the single next action.
- **08:15 — GitHub production health check:** smoke-test every public page, discovery file and local brand asset for HTTP 200.
- **09:00 — Founder work session:** read the operating docs and latest evidence; choose one bounded, high-impact task; complete research or draft, tests and a PR where appropriate; record the outcome.
- Every day is not a publishing day. Editorial quality and review gates take priority over volume.

### Weekly rhythm

| Day | Main focus |
|---|---|
| Monday | Review Search Console, GA4 and indexing; choose the week's bottleneck. |
| Tuesday | Keyword/query map and source-backed article brief. |
| Wednesday | Write or improve one useful article/tool landing page. |
| Thursday | Free distribution: helpful community answers and social-ready excerpts. |
| Friday | Technical SEO, internal links, route checks and metadata QA. |
| Saturday | Activation, mobile, accessibility and browser regression QA. |
| Sunday | Review outcomes, update the log and choose next week's single priority. |

## Authority and guardrails

- $0 budget: no paid OpenHands runs, paid keyword research, paid ads, domains, subscriptions or external API purchases.
- Create branches and PRs for code/content changes. Do not merge or deploy failing/unverified changes; keep owner review before public release.
- Do not publish public articles, social posts or outreach without the required review/approval.
- Do not enable AdSense or change the consent system into an advertising CMP by assumption.
- Do not touch production financial data, weaken RLS, request secrets in chat or use personal social accounts for the brand.
- Keep the dashboard design and working product behaviour unchanged unless a verified defect requires a narrow fix.

## Scorecard

Report weekly with exact date windows and sources:

- Search Console: non-brand impressions, clicks, CTR, position, pages and countries.
- Indexation: indexed / discovered-not-indexed / unknown for priority URLs.
- GA4: sessions and engaged sessions where consented; event counts for first-value actions.
- Activation: `budget_saved` and other meaningful tool events / consented eligible sessions.
- Retention: returning visitors completing another meaningful action, with consent limitations.
- Content: articles published after QA, internal-link coverage and evidence of actual discovery.
- Revenue: actual AdSense status and earnings only; never forecast earnings as fact.

No traffic, ranking, AdSense approval or revenue outcome is guaranteed.
