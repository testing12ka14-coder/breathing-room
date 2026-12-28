import assert from "node:assert/strict";
import test from "node:test";
import { trackFirstUseEvent } from "../lib/analytics-events.mjs";

const CONSENT_KEY = "mmf-analytics-consent-v1";
const EVENTS = [
  "budget_saved",
  "goal_added",
  "bill_added",
  "debt_added",
  "expense_recorded",
  "subscription_added",
];

function installBrowser({ consent = null, storageThrows = false, withGtag = true } = {}) {
  const calls = [];
  const localStorage = {
    getItem(key) {
      if (storageThrows) throw new Error("storage blocked");
      assert.equal(key, CONSENT_KEY);
      return consent;
    },
  };
  globalThis.window = {
    localStorage,
    ...(withGtag ? { gtag: (...args) => calls.push(args) } : {}),
  };
  return calls;
}

test("no choice sends no analytics events", () => {
  const calls = installBrowser();
  for (const event of EVENTS) trackFirstUseEvent(event);
  assert.deepEqual(calls, []);
});

test("rejected consent sends no analytics events", () => {
  const calls = installBrowser({ consent: "denied" });
  for (const event of EVENTS) trackFirstUseEvent(event);
  assert.deepEqual(calls, []);
});

test("granted consent sends only the six allowlisted names without parameters", () => {
  const calls = installBrowser({ consent: "granted" });
  for (const event of EVENTS) trackFirstUseEvent(event);
  assert.deepEqual(calls, EVENTS.map((event) => ["event", event]));
  assert.ok(calls.every((args) => args.length === 2));
});

test("event helper rejects unknown names and cannot accept extra payload data", () => {
  const calls = installBrowser({ consent: "granted" });
  trackFirstUseEvent("purchase");
  trackFirstUseEvent("budget_saved", { income: 987654, email: "sentinel@example.test" });
  assert.deepEqual(calls, [["event", "budget_saved"]]);
});

test("storage failures and a missing gtag runtime fail closed", () => {
  const storageCalls = installBrowser({ consent: "granted", storageThrows: true });
  trackFirstUseEvent("budget_saved");
  assert.deepEqual(storageCalls, []);

  const missingGtagCalls = installBrowser({ consent: "granted", withGtag: false });
  trackFirstUseEvent("budget_saved");
  assert.deepEqual(missingGtagCalls, []);
});

test("server-side execution is a safe no-op", () => {
  const previous = globalThis.window;
  try {
    delete globalThis.window;
    assert.doesNotThrow(() => trackFirstUseEvent("budget_saved"));
  } finally {
    if (previous === undefined) delete globalThis.window;
    else globalThis.window = previous;
  }
});

test("withdrawing consent stops subsequent first-use events immediately", () => {
  let consent = "granted";
  const calls = [];
  globalThis.window = {
    localStorage: { getItem: () => consent },
    gtag: (...args) => calls.push(args),
  };

  trackFirstUseEvent("budget_saved");
  consent = "denied";
  trackFirstUseEvent("goal_added");

  assert.deepEqual(calls, [["event", "budget_saved"]]);
});
