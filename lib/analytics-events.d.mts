export type FirstUseEvent =
  | "budget_saved"
  | "goal_added"
  | "bill_added"
  | "debt_added"
  | "expense_recorded"
  | "subscription_added";

export function trackFirstUseEvent(eventName: FirstUseEvent): void;
