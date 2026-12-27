# MY MONEY FLOW metric dictionary

| Metric | Definition | Source | Guardrail |
|---|---|---|---|
| Search impressions | Google result appearances in selected window | Search Console | Segment branded/non-branded, page, country |
| Organic clicks | Search clicks in selected window | Search Console | Do not equate clicks with users |
| Indexed priority pages | Priority canonical URLs with indexed verdict | URL Inspection | Record inspection date and URL |
| Landing sessions | Sessions by landing page/channel | GA4 | Consent-gated; verify collection |
| Consent acceptance rate | Accepted analytics choices / all recorded choices | Consent events or privacy-safe aggregate | Do not infer from missing GA4 data |
| First-value activation | Consented visitor completes a defined core planner/tool action; v1 primary event is `budget_saved` | GA4 product events, only after explicit analytics consent | Consent-limited; never infer unmeasured visitors. See `FIRST_USE_MEASUREMENT_SPEC.md`. |
| Return usage | Returning consented users completing another meaningful action | GA4 product events, only after explicit analytics consent | Consent-limited; do not add User-ID or financial payloads in v1. |
| Ad revenue | Actual recorded AdSense earnings | AdSense | Never estimate as earned revenue |
| Revenue per 1,000 pageviews | Actual revenue / eligible pageviews × 1,000 | AdSense + analytics | Only when data definitions align |
| Contribution margin | Revenue less attributable variable costs | Verified finance data | Include API, hosting, payment and acquisition costs |

## Reporting rules
- Always state date range, timezone, source, filters and whether data is complete.
- Separate observed, estimated, inferred and missing values.
- Do not compare incompatible windows or attribute changes without evidence.
- Empty GA4 reports trigger instrumentation checks before a zero-traffic conclusion.
- Brand query data is not evidence of non-brand SEO visibility.
- A successful deployment is not evidence of user adoption or revenue.
