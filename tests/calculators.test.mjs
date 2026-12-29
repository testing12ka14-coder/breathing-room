import assert from "node:assert/strict";
import test from "node:test";
import {
  compoundInterest,
  loanPayoff,
  payoffPlan,
} from "../lib/calculators.mjs";

test("compound interest grows principal plus contributions", () => {
  const result = compoundInterest({
    principal: 1000,
    monthlyContribution: 100,
    annualRatePercent: 6,
    years: 10,
  });
  assert.equal(result.months, 120);
  assert.equal(result.totalContributed, 13000);
  assert.ok(result.futureValue > result.totalContributed);
  assert.ok(Math.abs(result.interestEarned - (result.futureValue - 13000)) < 0.01);
});

test("compound interest with zero rate equals contributions", () => {
  const result = compoundInterest({
    principal: 500,
    monthlyContribution: 50,
    annualRatePercent: 0,
    years: 2,
  });
  assert.equal(result.futureValue, 1700);
  assert.equal(result.interestEarned, 0);
});

test("payoff plan estimates months and interest", () => {
  const result = payoffPlan({ balance: 3000, aprPercent: 22, monthlyPayment: 150 });
  assert.equal(result.neverPaysOff, false);
  assert.ok(result.months > 20 && result.months < 30);
  assert.ok(result.totalInterest > 0);
  assert.ok(Math.abs(result.totalPaid - (3000 + result.totalInterest)) < 0.01);
});

test("payoff plan warns when payment does not cover interest", () => {
  const result = payoffPlan({ balance: 5000, aprPercent: 24, monthlyPayment: 50 });
  assert.equal(result.neverPaysOff, true);
  assert.equal(result.months, null);
});

test("loan payoff extra payment saves interest and time", () => {
  const result = loanPayoff({
    loanAmount: 20000,
    aprPercent: 8,
    termYears: 5,
    extraMonthlyPayment: 100,
  });
  assert.ok(result.scheduledPayment > 400 && result.scheduledPayment < 420);
  assert.ok(result.monthsSaved > 0);
  assert.ok(result.interestSaved > 0);
});

test("loan payoff with no extra matches the term", () => {
  const result = loanPayoff({
    loanAmount: 12000,
    aprPercent: 0,
    termYears: 2,
    extraMonthlyPayment: 0,
  });
  assert.equal(result.scheduledPayment, 500);
  assert.equal(result.monthsWithExtra, 24);
  assert.equal(result.interestSaved, 0);
});
