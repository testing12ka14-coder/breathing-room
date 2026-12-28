const CONSENT_STORAGE_KEY = "mmf-analytics-consent-v1";

const ALLOWED_EVENTS = new Set([
  "budget_saved",
  "goal_added",
  "bill_added",
  "debt_added",
  "expense_recorded",
  "subscription_added",
]);

/**
 * Sends one fixed first-use event only after explicit analytics consent.
 * Event parameters are intentionally unsupported: never pass financial data,
 * record details, account identifiers, or user-entered text to this helper.
 */
export function trackFirstUseEvent(eventName) {
  if (!ALLOWED_EVENTS.has(eventName)) return;

  try {
    if (typeof globalThis.window === "undefined") return;

    const browserWindow = globalThis.window;
    if (browserWindow.localStorage.getItem(CONSENT_STORAGE_KEY) !== "granted") {
      return;
    }

    if (typeof browserWindow.gtag !== "function") return;

    // GA4 requires the "event" command; no parameters are ever sent.
    browserWindow.gtag("event", eventName);
  } catch {
    // Fail closed if storage or the analytics runtime is unavailable.
  }
}
