/**
 * Money Flow Score (0-100).
 *
 * Points: up to 40 for monthly cash left after planned expenses and
 * savings, up to 30 for a savings rate of 20% of income, and up to 30
 * for three months of essential expenses held as an emergency cushion.
 *
 * Overspending guard: when planned outflow exceeds income (left < 0),
 * the total is capped below 40 no matter how strong the savings rate
 * or cushion look on paper, and the cap falls by one point for each
 * whole percent of income the plan is over. A plan that spends more
 * than it earns must never read as "building stability".
 */
const finiteOrZero = (value) =>
  typeof value === "number" && Number.isFinite(value) ? value : 0;

const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

export function calculateMoneyFlowScore({
  income,
  left,
  savingsRate,
  monthlyCushion,
} = {}) {
  const safeIncome = Math.max(0, finiteOrZero(income));
  const safeLeft = finiteOrZero(left);
  const safeSavingsRate = Math.max(0, finiteOrZero(savingsRate));
  const safeCushion = Math.max(0, finiteOrZero(monthlyCushion));

  const cashFlowPoints =
    safeIncome > 0 ? clamp((safeLeft / safeIncome) * 100, 0, 40) : 0;
  const savingsPoints = clamp((safeSavingsRate / 0.2) * 30, 0, 30);
  const cushionPoints = clamp((safeCushion / 3) * 30, 0, 30);

  const overspending = safeIncome > 0 && safeLeft < 0;
  const rawScore = cashFlowPoints + savingsPoints + cushionPoints;

  let score = rawScore;
  if (overspending) {
    const deficitPercent = Math.floor((-safeLeft / safeIncome) * 100);
    const cap = Math.max(0, 39 - deficitPercent);
    score = Math.min(rawScore, cap);
  }

  return {
    cashFlowPoints,
    savingsPoints,
    cushionPoints,
    overspending,
    score: Math.round(clamp(score, 0, 100)),
  };
}
