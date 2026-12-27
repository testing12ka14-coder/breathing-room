# MY MONEY FLOW — First-use measurement specification

**Status:** Owner-review draft; no runtime implementation in this change  
**Prepared:** 2026-12-27 (Asia/Karachi)  
**Budget:** $0  
**Accountable:** CRO & Product Analytics  
**Review:** Security & Privacy, QA/Release

## Outcome and success metric

Measure whether a consenting visitor completes a meaningful first action in MY MONEY FLOW, without transmitting financial values or identifying account data.

**Primary activation metric:** unique consented GA4 users with at least one `budget_saved` event divided by consented eligible users who viewed the planner during the same reporting window. This remains a directional, consent-limited metric; it is not all-visitor activation and must not be presented as representative of visitors who reject or do not choose analytics.

**Secondary first-use events:** `goal_added`, `bill_added`, `debt_added`, `expense_recorded`, and `subscription_added`.

Do not create an activation event from page views, opening a toolkit tab, typing in a field, validation errors, failed saves, or merely loading existing data.

## Current observed implementation

- `components/analytics-consent.tsx` loads the GA4 script only when the stored choice is `granted`; no-choice and denied states do not render the script.
- The privacy control can reopen the choices; choosing Reject after a previous acceptance stores `denied` and sends a Consent Mode denial update when `gtag` is available.
- The consent key is `mmf-analytics-consent-v1`; storage failure falls back to denied.
- GA4 measurement health currently reports one web stream and no Admin configuration issues. Existing key events (`close_convert_lead`, `qualify_lead`, `purchase`) are not MY MONEY FLOW first-use actions.
- PR #52 contains Playwright consent tests for no-choice/reject, accept, and later reject/withdrawal. At the time of this draft its Quality, Weekly Quality, CodeQL and Vercel checks were green; it remains a separate open PR and has not been merged.
- Toolkit handlers validate inputs before adding records. Budget Save writes the budget locally before showing the local-save confirmation; signed-in cloud sync is a separate asynchronous step.

These are source/connector observations, not proof that production event collection has been tested.

## Event contract

Send event name only for the initial version. Do not attach event parameters.

| Event | Fire only when | Must not fire when |
|---|---|---|
| `budget_saved` | The Save action successfully writes the budget to browser storage and confirms the local save. Cloud sync success is not required for this local-save event. | Save is rejected, browser storage throws, or no Save action occurs. |
| `goal_added` | A valid savings goal passes validation and is added to toolkit state. | Required fields fail validation or the action is cancelled. |
| `bill_added` | A valid bill passes validation and is added. | Validation fails. |
| `debt_added` | A valid debt passes validation and is added. | Validation fails. |
| `expense_recorded` | A valid spending record passes validation and is added. | Validation fails. |
| `subscription_added` | A valid subscription passes validation and is added. | Validation fails. |

### Strict data allowlist

- Allowed payload: the fixed GA4 event name only.
- No event parameters in v1.
- No user ID, account ID, email, names, free text, record IDs, dates, currency, locale, categories, labels, URLs containing user-entered values, or financial values.
- Never send income, savings, emergency-fund values, expense amounts, bill amounts, debt balances/APR/payments, goal targets/saved amounts, subscription amounts, budget totals, Money Flow Score, or any derived financial measure.
- Do not enable GA4 User-ID, custom dimensions or custom metrics for these events.
- Keep Google Analytics enhanced-measurement form interaction settings under review; do not add custom form instrumentation or capture field values.

## Consent and fail-closed requirements

The event helper must be inert unless both conditions hold at the instant of dispatch:
1. `localStorage["mmf-analytics-consent-v1"] === "granted"`;
2. `window.gtag` is a callable function from the consent-approved analytics loader.

If either condition is false, storage is unavailable, or any check throws, drop the event silently. Do not queue events for later replay.

- Before a choice: no Google tag script request and no analytics collection request.
- After Reject: no tag script or collection requests, including after reload.
- After Accept: the tag may load; only the allowlisted event names may be sent.
- After withdrawal/rejection from an accepted state: deny analytics immediately, dispatch no further product events, and preserve denied state after reload.
- If the user accepts again later, collection may resume only after that explicit new acceptance.
- No consent state, event payload or financial value may be sent to another analytics provider.

## Required automated acceptance tests before implementation can be approved

1. **No choice:** perform all six valid actions and assert zero Google tag and collection requests.
2. **Rejected:** perform all six valid actions, reload, repeat, and assert zero requests.
3. **Accepted:** perform each valid action; assert only the six exact event names are emitted and every event has no parameters.
4. **Data minimization:** seed distinctive sentinel values into every financial/name field, inspect all analytics requests and dataLayer event arguments, and assert none of the sentinels, field names, user IDs or emails appear.
5. **Invalid actions:** submit invalid goal/bill/debt/expense/subscription forms and assert no product event.
6. **Failed budget save:** simulate unavailable/throwing localStorage and assert no `budget_saved` event.
7. **Withdrawal:** accept, trigger a valid action, reject through Privacy settings, trigger all actions again, reload, and assert no further product events or collection requests after rejection.
8. **Storage failure:** make localStorage access throw and assert analytics remains disabled.
9. **Guest and signed-in UI paths:** verify the same event allowlist without sending account identity; authenticated tests must use a dedicated non-production Supabase project and disposable users, never production data.
10. **Regression:** existing planner arithmetic, guest persistence, display-only currency, backup/restore and malformed-backup tests remain green.

Use mocked network endpoints in CI. Never send real financial values or test-user identifiers to GA4 during tests.

## Implementation boundary and rollout

- This specification does not change consent, auth, RLS, Supabase, privacy copy, GA4 configuration, advertising, or production data.
- Implement the helper and event call sites only in a separate reviewed code change after the acceptance tests exist.
- Keep the helper centralized; do not call `gtag` directly from product components.
- Do not set GA4 User-ID or attach custom parameters.
- Do not alter existing consent UI or its stored-choice semantics as part of event instrumentation.
- Keep ads disabled. The analytics choice is not an advertising CMP.
- Release only after CI, privacy review, and a preview test of accept/reject/withdrawal. No production deployment is included here.

## Open questions / limitations

- GA4 may apply its own technical metadata and enhanced-measurement behaviour after consent; the application controls only the event payloads it emits.
- Users who reject or never choose analytics remain intentionally unmeasured. Report activation as consented-only.
- No baseline activation rate exists yet. First establish event correctness; do not set a numeric lift target before a valid baseline.
