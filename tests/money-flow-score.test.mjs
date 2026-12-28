import assert from "node:assert/strict";
import test from "node:test";
import { calculateMoneyFlowScore } from "../lib/money-flow-score.mjs";

test("a healthy plan can still reach a high score", () => {
  const result = calculateMoneyFlowScore({
    income: 5000,
    left: 2000,
    savingsRate: 0.2,
    monthlyCushion: 3,
  });
  assert.equal(result.overspending, false);
  assert.equal(result.score, 100);
});

test("overspending cannot score 60 from savings and cushion alone", () => {
  // Regression: 20% savings rate + 3-month cushion used to give
  // 0 + 30 + 30 = 60 ("Building stability") even when the plan
  // spent more than the income.
  const result = calculateMoneyFlowScore({
    income: 5000,
    left: -500,
    savingsRate: 0.2,
    monthlyCushion: 3,
  });
  assert.equal(result.overspending, true);
  assert.ok(result.score < 40, `expected score below 40, got ${result.score}`);
  assert.equal(result.score, 29);
});

test("even a small deficit is capped below 40", () => {
  const result = calculateMoneyFlowScore({
    income: 5000,
    left: -1,
    savingsRate: 0.2,
    monthlyCushion: 3,
  });
  assert.equal(result.score, 39);
});

test("a deeper deficit scores lower, down to zero", () => {
  const moderate = calculateMoneyFlowScore({
    income: 5000,
    left: -1000,
    savingsRate: 0.2,
    monthlyCushion: 3,
  });
  const severe = calculateMoneyFlowScore({
    income: 5000,
    left: -2500,
    savingsRate: 0.2,
    monthlyCushion: 3,
  });
  assert.equal(moderate.score, 19);
  assert.equal(severe.score, 0);
});

test("breaking even is not treated as overspending", () => {
  const result = calculateMoneyFlowScore({
    income: 5000,
    left: 0,
    savingsRate: 0.2,
    monthlyCushion: 3,
  });
  assert.equal(result.overspending, false);
  assert.equal(result.score, 60);
});

test("non-finite and missing inputs fail safe to zero", () => {
  assert.equal(calculateMoneyFlowScore().score, 0);
  assert.equal(
    calculateMoneyFlowScore({
      income: Number.NaN,
      left: Number.POSITIVE_INFINITY,
      savingsRate: Number.NaN,
      monthlyCushion: undefined,
    }).score,
    0
  );
});
