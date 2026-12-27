# MY MONEY FLOW operating roadmap

## Current stage
Live product; organic acquisition and activation validation. The approved dashboard is final. The immediate bottleneck is non-brand discovery and measurable first use, not redesign or more features.

## Verified baseline (2026-12-26)

- Production URL: https://m-money-flow.vercel.app/
- Search Console complete 28-day window (2026-11-26 to 2026-12-23, Pacific Time): query rows were branded only — `my money flow` 3 clicks / 8 impressions / average position 5.3; `mymoneyflow` 0 / 4 / 7.8. No non-brand query rows returned.
- Page report: homepage 5 clicks / 16 impressions / position 5; `/expense-tracker` 1 click / 5 impressions / position 10.
- Country report: Pakistan 6 clicks / 11 impressions; USA 0 clicks / 1 impression; UK did not appear in returned rows. These very small counts are directional, not stable market estimates.
- Google URL inspection: homepage, blog hub, all five blog posts, expense tracker, emergency-fund calculator and About are indexed. Budget planner, debt payoff calculator and savings-goal calculator are discovered-not-indexed. 50/30/20 calculator, Privacy and Terms are currently unknown to Google. Indexed pages inspected have matching declared and Google-selected canonicals.
- GA4 page performance and event/conversion reports for the same 28-day period returned zero rows. The GA4 property/stream is connected and Admin reports no setup issues; analytics loads only after explicit visitor consent. Three configured key events (`close_convert_lead`, `qualify_lead`, `purchase`) do not represent MY MONEY FLOW first-value actions. This is not proof of zero visitors.
- Existing technical crawl recorded 16/16 pages HTTP 200 and zero page-level SEO issues. Lighthouse/Core Web Vitals and full mobile UX testing were not completed.
- Five source-backed articles are published under the Next.js `/blog` hub; the blog hub and all five articles are now indexed. The WordPress.com blog is suspended and is not an active distribution channel.
- Ads remain disabled. AdSense review, if still pending, is not approval; the analytics prompt is not an advertising CMP.
- PR #52 guest planner/analytics browser tests have passing Quality, CodeQL, weekly quality, browser and Vercel Preview checks, but remain open/unmerged.
- OpenHands scheduled workflow PR #53 remains draft and cost-gated. Owner budget is $0; do not enable paid runs.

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
