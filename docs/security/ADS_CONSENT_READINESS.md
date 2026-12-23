# Advertising and consent readiness

## Current release state

- Advertising is deliberately disabled in code.
- The root layout does not load the AdSense JavaScript.
- The AdSlot component is a hard no-op; stale environment variables cannot activate ad requests.
- The Content Security Policy continues to block all frames and does not allow AdSense, Google Syndication or DoubleClick origins.
- Google Analytics remains separate from advertising and is loaded only after the visitor explicitly accepts analytics in the existing analytics privacy prompt. Rejecting analytics remains available.
- The publisher verification meta tag is not an ad request and does not enable ad serving.

## Before advertising can be enabled

1. Confirm AdSense publisher/site approval in the owner's account.
2. Select and configure an appropriate Google-certified CMP with IAB TCF integration for personalized ads in the EEA, UK and Switzerland; review the current Google certified CMP list and regional requirements.
3. Ensure consent is collected before any ad tag request where required, is withdrawable, and is reflected in ad requests.
4. Update privacy disclosures to describe actual advertising partners, purposes, cookies/local storage, retention and user controls.
5. Design a narrow, tested CSP policy for the chosen ad integration. Do not simply add broad wildcard origins or remove frame restrictions.
6. Obtain explicit owner authorization to enable ads.
7. Add automated tests proving that ad tags do not load before consent and that rejecting/withdrawing consent prevents applicable ad requests.
8. Validate the production deployment and consent journeys in supported browsers and relevant regions before enabling monetization.

## Important boundary

The existing analytics consent prompt is not an advertising CMP and must never be represented as one. This PR does not add a custom advertising consent banner, enable ad requests, change analytics choices, or claim legal compliance. Legal requirements depend on visitor jurisdictions and the actual data/ad technology providers; obtain qualified review where needed.

## Verification

The command 'npm run test:ads-safety' checks that the root layout does not load AdSense, ad slots remain disabled, CSP continues to block ad frames/origins, analytics remains consent-gated, and the privacy/terms statements match the current no-ad state.
