# MY MONEY FLOW operating roadmap

## Current stage
Live product; organic acquisition and monetization validation. The immediate bottleneck is qualified discovery/indexing and reliable measurement, not a dashboard redesign.

## Verified baseline (2026-12-24)
- Production URL: https://m-money-flow.vercel.app/
- Search Console latest available 28-day report (Nov 23–Dec 20, 2026): 3 clicks / 5 impressions for branded query `my money flow`; page report: homepage 5 clicks / 8 impressions, expense tracker 0 clicks / 2 impressions. Country report: Pakistan 5 clicks / 7 impressions; US 0 clicks / 1 impression.
- Google URL inspection: homepage indexed; expense tracker indexed; blog hub and five new blog posts unknown to Google; budget planner, debt payoff and savings-goal calculator discovered but not indexed.
- GA4 page report for Dec 1–22 returned no rows. The site's AnalyticsConsent component only loads GA4 after explicit visitor consent, so this is not proof of zero visits.
- Existing technical audit covered 10 core pages: HTTP 200, indexable, no detected crawl issues. It did not crawl the newly published blog routes.
- AdSense last owner-reported state: Getting ready — Not found; ads.txt is live. Recheck dashboard before any conclusion.
- Five articles are published under /blog; all need discovery, index monitoring and genuine audience distribution.

## Priority order
1. Ensure every important published page is linked from the indexed homepage and blog hub; verify sitemap includes canonical URLs and routes return 200.
2. Verify Google can fetch rendered article text, canonical, robots directives, structured data and internal links.
3. Improve measurement quality: test consent UI, GA4 tag firing after acceptance, consent-denied behaviour, and useful product events. Never bypass consent.
4. Earn relevant discovery through useful participation, partnerships and credible references; no spam or paid spend without owner approval.
5. Improve high-intent calculator pages using original, transparent methodology, examples and relevant internal links; avoid thin near-duplicate SEO pages.
6. Measure first-use success and return usage; prioritize product friction only when evidence supports it.
7. Recheck AdSense readiness and policy requirements; enable ad slots only after actual approval and consent readiness.

## Not current priorities
- Dashboard redesign.
- Buying a custom domain.
- Publishing large batches of generic AI articles.
- Paid ads before analytics and conversion measurement work.
- Claiming revenue or traffic without evidence.

## Success metrics
- Discovery: indexed priority pages, non-brand impressions, qualified country impressions.
- Acquisition: organic clicks, referral sessions, engaged sessions.
- Activation: visitor completes first budget/tool action (event definition must be implemented and tested).
- Retention: returning users and repeat tool usage, measured with consent-compliant analytics.
- Monetization: AdSense approval, eligible impressions, RPM/earnings, or validated alternative revenue — only after real data exists.
