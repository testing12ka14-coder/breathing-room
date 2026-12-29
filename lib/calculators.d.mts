export interface CompoundInterestResult {
  futureValue: number;
  totalContributed: number;
  interestEarned: number;
  months: number;
}
export interface PayoffPlanResult {
  months: number | null;
  totalInterest: number | null;
  totalPaid: number | null;
  neverPaysOff: boolean;
}
export interface LoanPayoffResult {
  scheduledPayment: number;
  monthsWithExtra: number | null;
  totalInterestWithExtra: number | null;
  interestSaved: number;
  monthsSaved: number;
}
export declare function compoundInterest(input: {
  principal: number;
  monthlyContribution: number;
  annualRatePercent: number;
  years: number;
}): CompoundInterestResult;
export declare function payoffPlan(input: {
  balance: number;
  aprPercent: number;
  monthlyPayment: number;
}): PayoffPlanResult;
export declare function loanPayoff(input: {
  loanAmount: number;
  aprPercent: number;
  termYears: number;
  extraMonthlyPayment: number;
}): LoanPayoffResult;
