export type MoneyFlowScoreInput = {
  income: number;
  left: number;
  savingsRate: number;
  monthlyCushion: number;
};

export type MoneyFlowScore = {
  cashFlowPoints: number;
  savingsPoints: number;
  cushionPoints: number;
  overspending: boolean;
  score: number;
};

export function calculateMoneyFlowScore(
  input: MoneyFlowScoreInput
): MoneyFlowScore;
