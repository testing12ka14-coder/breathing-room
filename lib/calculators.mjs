// Pure calculator math shared by the compound interest, credit card payoff,
// and loan payoff tools. All results are estimates based on the assumptions
// documented on each page (fixed rates, monthly compounding/payments).

const clamp = (value, min, max) => Math.min(max, Math.max(min, Number(value) || 0));

export function compoundInterest({ principal, monthlyContribution, annualRatePercent, years }) {
  const start = clamp(principal, 0, 10_000_000);
  const contribution = clamp(monthlyContribution, 0, 1_000_000);
  const monthlyRate = clamp(annualRatePercent, 0, 50) / 100 / 12;
  const months = Math.round(clamp(years, 0, 50) * 12);

  let balance = start;
  for (let month = 0; month < months; month += 1) {
    balance = balance * (1 + monthlyRate) + contribution;
  }
  const contributed = start + contribution * months;
  return {
    futureValue: balance,
    totalContributed: contributed,
    interestEarned: balance - contributed,
    months,
  };
}

export function payoffPlan({ balance, aprPercent, monthlyPayment }) {
  const start = clamp(balance, 0, 10_000_000);
  const monthlyRate = clamp(aprPercent, 0, 100) / 100 / 12;
  const payment = clamp(monthlyPayment, 0, 1_000_000);

  if (start <= 0) {
    return { months: 0, totalInterest: 0, totalPaid: 0, neverPaysOff: false };
  }
  if (payment <= start * monthlyRate) {
    return { months: null, totalInterest: null, totalPaid: null, neverPaysOff: true };
  }

  let remaining = start;
  let months = 0;
  let totalInterest = 0;
  while (remaining > 0 && months < 1200) {
    const interest = remaining * monthlyRate;
    totalInterest += interest;
    remaining = remaining + interest - Math.min(payment, remaining + interest);
    months += 1;
  }
  return {
    months,
    totalInterest,
    totalPaid: start + totalInterest,
    neverPaysOff: false,
  };
}

export function loanPayoff({ loanAmount, aprPercent, termYears, extraMonthlyPayment }) {
  const principal = clamp(loanAmount, 0, 10_000_000);
  const monthlyRate = clamp(aprPercent, 0, 50) / 100 / 12;
  const termMonths = Math.max(1, Math.round(clamp(termYears, 0.5, 40) * 12));
  const extra = clamp(extraMonthlyPayment, 0, 1_000_000);

  const scheduledPayment =
    monthlyRate === 0
      ? principal / termMonths
      : (principal * monthlyRate) / (1 - Math.pow(1 + monthlyRate, -termMonths));

  const withExtra = payoffPlan({
    balance: principal,
    aprPercent,
    monthlyPayment: scheduledPayment + extra,
  });

  return {
    scheduledPayment,
    monthsWithExtra: withExtra.months,
    totalInterestWithExtra: withExtra.totalInterest,
    interestSaved:
      scheduledPayment * termMonths - principal - (withExtra.totalInterest ?? 0),
    monthsSaved: termMonths - (withExtra.months ?? termMonths),
  };
}
