# MY MONEY FLOW operating roadmap

## Current stage
Live product; organic acquisition and activation validation. The approved dashboard is final. The immediate bottleneck is non-brand discovery and measurable first use, not redesign or more features.

## Verified baseline (2026-12-27)

- Production URL: https://m-money-flow.vercel.app/
- Search Console complete 28-day window (2026-11-27 to 2026-12-24, Pacific Time): query/page report returned four rows, all branded. `my money flow` on the homepage: 3 clicks / 8 impressions / position 5.3. `mymoneyflow`: homepage 0 / 3 / 8.0, About 0 / 3 / 7.0, Expense Tracker 0 / 4 / 7.8. No non-brand query rows returned.
- Page report for the same window: homepage 5 clicks / 16 impressions / position 5.0; `/expense-tracker` 1 / 8 / 9.3; `/about` 0 / 3 / 7.0. Counts are small and directional.
- Google URL inspection: homepage, blog hub, all five blog articles, About, emergency-fund calculator and expense tracker are indexed. Budget planner, 50/30/20 calculator, debt payoff calculator, savings-goal calculator, Privacy and Terms are discovered but not indexed. Indexed pages inspected have matching Google-selected and declared canonicals. Google decides whether discovered pages are indexed.
- Latest site crawl: 16 pages returned HTTP 200, each with one H1, and zero reported page-level SEO issues. Word counts ranged from 382 on the blog hub to 2,318 on the homepage. A clean crawl does not establish rankings or Core Web Vitals.
- Mobile QA: PR #59 added automated checks for 11 public routes at a 390px viewport, horizontal overflow, visible form-control labels and keyboard focus. It merged to main as `a06e0db7` and its production CI checks passed. This is automated regression coverage, not a manual visual review or Lighthouse report.
- GA4 is connected and analytics remains consent-gated. PR #57's fixed-name, no-parameter product events are deployed, but a real consented production session has not yet verified event delivery. Empty GA4 reports are not proof of zero visitors.
- Saved US keyword research from 2026-12-21 contains 11 terms. Highest relevant saved estimates include budget planner 18,100/month (KD 27), debt payoff calculator 18,100 (KD 27), emergency fund calculator 5,400 (KD 14), savings goal calculator 4,400 (KD 44), expense tracker 6,600 (KD 33), and 50/30/20 rule 1,000 (KD 21). These are cached estimates, not current first-party demand. OpenSEO has 3 credits remaining, so no new paid keyword research was run.
- PRs #54, #55, #57 and #59 are merged. Main production revision is `a06e0db7a6072b45152a0693dd437a8263f5703f`. PR #60 adds reciprocal links between the six core tool pages and their matching existing guides, with regression tests. It is open and must pass CI before merge.
- Ads remain disabled. Custom-domain purchase, paid promotion, paid research and paid automation remain out of scope. Owner budget is $0.

## Priority order

1. Complete local app brand assets and make the sitemap derive article URLs from the actual blog data.
2. Review and land browser regression coverage for guest budget calculation, persistence, currency display-only behaviour, backup/restore and consent behaviour.
3. Add and verify consent-gated product activation events without sending personal financial values or identifiers.
4. Improve crawl discovery for budget planner, debt payoff, savings goal, 50/30/20, Privacy and Terms; Google decides indexing.
5. Grow non-brand impressions with a small number of genuinely useful, source-backed articles mapped to distinct search intent and relevant tools.
6. Distribute useful excerpts and answers through relevant free channels without spam; use only official MY MONEY FLOW brand accounts when connected and confirmed.
7. Review mobile accessibility, authenticated sync/RLS against isolated non-production data, and AdSense readiness only when evidence and safe test infrastructure are available.

## 90-day execution

Follow [90_DAY_GROWTH_PLAN.md](./90_DAY_GROWTH_PLAN.md) for the daily operating cadence, weekly rhythm, phases, metrics and $0 budget guardrails (2026-12-27 to 2027-03-26).

## Not current priorities

- Dashboard redesign or speculative feature additions.
- Buying a custom domain.
- Paid ads, paid AI runs, paid keyword research or paid API usage.
- Daily low-quality article publishing or mass-generated pages.
- Using the suspended WordPress site as the main blog.
- Claiming traffic, rankings, indexing, AdSense approval or earnings without evidence.

## Success metrics

- Discovery: indexed priority pages, non-brand impressions/clicks, qualified country impressions.
- Acquisition: organic clicks, referral sessions and engaged sessions where analytics consent is granted.
- Activation: a visitor completes a meaningful first planner/tool action, measured by consent-gated events.
- Retention: returning visitors complete another meaningful action, with consent and identity limitations stated.
- Monetization: actual AdSense approval, eligible impressions and earnings only after policy/consent gates and real data.
