# MY MONEY FLOW metric dictionary

| Metric | Definition | Source | Guardrail |
|---|---|---|---|
| Search impressions | Google result appearances in selected window | Search Console | Segment branded/non-branded, page, country |
| Organic clicks | Search clicks in selected window | Search Console | Do not equate clicks with users |
| Indexed priority pages | Priority canonical URLs with indexed verdict | URL Inspection | Record inspection date and URL |
| Landing sessions | Sessions by landing page/channel | GA4 | Consent-gated; verify collection |
| Consent acceptance rate | Accepted analytics choices / all recorded choices | Consent events or privacy-safe aggregate | Do not infer from missing GA4 data |
| First-value activation | Visitor completes a defined core planner/tool action | Product event instrumentation | Define event and test it end-to-end first |
| Return usage | Returning users completing another meaningful action | Analytics/product events | State identity and consent limitations |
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
