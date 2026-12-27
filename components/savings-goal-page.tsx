"use client";

import { useEffect, useState } from "react";
import FinancialToolkit from "./financial-toolkit";
import { formatCurrency, isSupportedCurrency } from "@/lib/currency";

function SavingsQuickCalculator({ currency, locale }: { currency: string; locale: string }) {
  const [targetInput, setTargetInput] = useState("5000");
  const [savedInput, setSavedInput] = useState("1000");
  const [monthlyInput, setMonthlyInput] = useState("250");
  const [monthsInput, setMonthsInput] = useState("12");

  const readAmount = (value: string) => {
    const parsed = Number(value);
    return Number.isFinite(parsed) && parsed > 0 ? Math.min(parsed, 999999999) : 0;
  };

  const target = readAmount(targetInput);
  const saved = Math.min(readAmount(savedInput), target);
  const monthly = readAmount(monthlyInput);
  const months = Math.min(1200, Math.floor(readAmount(monthsInput)));
  const hasTarget = target > 0;
  const remaining = Math.max(0, target - saved);
  // Round up to the next cent so repeated monthly deposits do not undershoot the target.
  const monthlyRequired = remaining > 0 && months > 0
    ? Math.ceil((remaining / months) * 100) / 100
    : null;
  const monthsToGoal = remaining === 0 ? 0 : monthly > 0 ? Math.ceil(remaining / monthly) : null;

  return (
    <section className="panel" aria-labelledby="quick-savings-calculator">
      <h2 id="quick-savings-calculator">Free Savings Calculator: How Much Should You Save Each Month?</h2>
      <p className="sub">
        Enter your savings target and current balance to estimate the monthly amount needed
        for your deadline. You can also see how long your goal may take at your planned
        monthly contribution.
      </p>
      <div className="tool-form">
        <label>
          Savings goal ({currency})
          <input type="number" min="0" max="999999999" step="0.01" value={targetInput}
            onChange={event => setTargetInput(event.target.value)} inputMode="decimal" />
        </label>
        <label>
          Already saved ({currency})
          <input type="number" min="0" max="999999999" step="0.01" value={savedInput}
            onChange={event => setSavedInput(event.target.value)} inputMode="decimal" />
        </label>
        <label>
          Planned monthly savings ({currency})
          <input type="number" min="0" max="999999999" step="0.01" value={monthlyInput}
            onChange={event => setMonthlyInput(event.target.value)} inputMode="decimal" />
        </label>
        <label>
          Months until your target date
          <input type="number" min="1" max="1200" step="1" value={monthsInput}
            onChange={event => setMonthsInput(event.target.value)} inputMode="numeric" />
        </label>
      </div>
      <div className="tool-item" aria-live="polite">
        <strong>Estimated savings plan</strong>
        <p className="notice">
          Remaining to save: {formatCurrency(remaining, currency, locale)}
        </p>
        <p className="notice">
          {!hasTarget
            ? "Enter a savings target to calculate your plan."
            : remaining === 0
              ? "You have reached this savings target."
            : monthlyRequired !== null
              ? `To reach your target in ${months} month${months === 1 ? "" : "s"}, aim to save about ${formatCurrency(monthlyRequired, currency, locale)} per month.`
              : "Enter a target timeframe to estimate the monthly amount needed."}
        </p>
        <p className="notice">
          {!hasTarget
            ? "Enter a savings target to estimate your timeline."
            : remaining === 0
              ? "Choose another target to plan your next milestone."
            : monthsToGoal !== null
              ? `At ${formatCurrency(monthly, currency, locale)} per month, your goal may take about ${monthsToGoal} month${monthsToGoal === 1 ? "" : "s"}.`
              : "Enter a planned monthly savings amount to estimate your timeline."}
        </p>
      </div>
      <p className="notice">
        Estimates assume regular deposits and no interest, investment returns, fees, or changes
        in the amount saved. This is a planning estimate, not a guaranteed result.
      </p>
    </section>
  );
}

export default function SavingsGoalPage() {
  const [currency, setCurrency] = useState("USD");
  const [locale, setLocale] = useState("en-US");

  useEffect(() => {
    try {
      const savedCurrency = localStorage.getItem("br-currency");
      const savedLocale = localStorage.getItem("br-locale");

      if (savedCurrency && isSupportedCurrency(savedCurrency)) {
        setCurrency(savedCurrency);
      }

      if (savedLocale) {
        setLocale(savedLocale);
      }
    } catch {
      // Keep default display settings when browser storage is unavailable.
    }
  }, []);

  return (
    <main className="shell">
      <section className="panel">
        <p className="eyebrow">MY MONEY FLOW · SAVINGS PLANNER</p>

        <h1>Free Savings Calculator &amp; Savings Goal Planner</h1>

        <p className="sub">
          Work out how much to save each month, estimate how long a target may take,
          and track your progress toward an emergency fund, a major purchase, or another
          financial goal.
        </p>

        <div className="actions">
          <a className="btn" href="#quick-savings-calculator">
            Calculate My Savings
          </a>
          <a className="btn secondary" href="#savings-calculator">
            Track My Savings Goals
          </a>
        </div>
      </section>

      <SavingsQuickCalculator currency={currency} locale={locale} />

      <section className="panel" id="savings-calculator">
        <h2>Track Your Savings Goals</h2>
        <p className="sub">
          Save multiple goals, record your current balance and monthly contribution,
          add a target date, and monitor the amount still needed.
        </p>

        <FinancialToolkit
          currency={currency}
          locale={locale}
          initialTab="goals"
        />
      </section>

      <section className="panel">
        <h2>How a Savings Calculator Works</h2>
        <p>
          A savings calculator estimates the gap between your target and the amount
          you have already saved. To find a monthly target, subtract your current
          savings from your goal and divide the remaining amount by the number of
          months available.
        </p>
        <p>
          For example, if your goal is 5,000, you have saved 1,000, and you want to
          reach the target in 12 months, you have 4,000 left to save. You would need
          to put aside about 333.34 each month, assuming no interest or investment
          returns. Use the currency selected in MY MONEY FLOW for your own figures.
        </p>
        <p>
          If you already know how much you can save each month, divide the remaining
          amount by that contribution and round up to estimate the number of months.
          The result is a planning estimate; actual progress depends on deposits,
          withdrawals, fees, and any interest earned.
        </p>

        <h3>Choose a Goal You Can Measure</h3>
        <p>
          Give each goal a clear name, a realistic target amount, and a date you can
          review. You might plan for an emergency fund, education, travel, a vehicle,
          home repairs, or a future purchase.
        </p>

        <h3>Make Your Monthly Savings Amount Realistic</h3>
        <p>
          Check your take-home income and essential costs before setting a deposit.
          A smaller amount you can maintain is often more practical than a target
          that makes it difficult to pay necessary bills. Review the amount when
          income or expenses change.
        </p>
      </section>

      <section className="panel">
        <h2>How to Build a Savings Plan</h2>
        <ol>
          <li>Choose one specific savings goal and enter its target amount.</li>
          <li>Record how much you have already saved for that goal.</li>
          <li>Choose a target date and calculate a monthly savings amount.</li>
          <li>Check that the amount fits your monthly budget and essential bills.</li>
          <li>Record deposits and review your progress regularly.</li>
        </ol>
        <p>
          If your monthly target is too high, extend the timeline, lower the goal
          where practical, or look for a sustainable amount in your budget. Avoid
          relying on uncertain investment returns to meet a fixed short-term goal.
        </p>
      </section>

      <section className="panel">
        <h2>Why Use a Savings Goal Calculator?</h2>
        <p>
          A clear savings target can make it easier to manage your money.
          Instead of saving without a plan, decide how much you need,
          choose a deadline, and track your progress over time.
        </p>

        <h3>Set Clear Financial Targets</h3>
        <p>
          Plan for an emergency fund, a vacation, a new car, education,
          a home deposit, or another important financial goal.
        </p>

        <h3>Track Your Savings Progress</h3>
        <p>
          Record how much you have saved and compare it with your target.
          Review your progress as your savings grow.
        </p>

        <h3>Build a Consistent Savings Habit</h3>
        <p>
          A monthly savings target can help you build a practical routine
          and make steady progress toward your goals.
        </p>
      </section>

      <section className="panel">
        <h2>Frequently Asked Questions</h2>

        <h3>Is this savings calculator free?</h3>
        <p>
          Yes. MY MONEY FLOW provides a free savings calculator and goal tracker.
        </p>

        <h3>How do I calculate how much to save each month?</h3>
        <p>
          Subtract your current savings from your target, then divide the remaining
          amount by the number of months until your target date. The calculator
          above performs this estimate using the figures you enter.
        </p>

        <h3>Can I create multiple savings goals?</h3>
        <p>
          Yes. You can create and track multiple goals, each with its own
          target amount, saved amount, monthly contribution, and deadline.
        </p>

        <h3>Does this calculator include interest?</h3>
        <p>
          No. The estimates assume regular deposits and do not include interest,
          investment returns, fees, or changing deposit amounts.
        </p>

        <h3>Does the savings calculator connect to my bank?</h3>
        <p>
          No. You enter and update your savings information manually. The tool
          does not automatically access bank accounts.
        </p>
      </section>

      <section className="panel" aria-labelledby="related-money-tools">
        <h2 id="related-money-tools">Explore More Free Money Management Tools</h2>
        <p>
          A savings goal is easier to manage when it is part of a complete
          monthly money plan. Use these free MY MONEY FLOW tools to organize
          your budget, understand your spending, and plan your next steps.
        </p>
        <ul>
          <li>
            <a href="/budget-planner">Monthly budget planner</a> — organize income,
            essential bills, everyday expenses, and savings in one monthly plan.
          </li>
          <li>
            <a href="/50-30-20-budget-calculator">50/30/20 budget calculator</a> —
            estimate how much of your take-home income may go to needs, wants,
            and savings or extra debt payments.
          </li>
          <li>
            <a href="/expense-tracker">Daily expense tracker</a> — record purchases
            and review spending by category so you can find room for your goals.
          </li>
          <li>
            <a href="/debt-payoff-calculator">Debt payoff calculator</a> — estimate
            a repayment timeline and balance debt payments with your savings plan.
          </li>
          <li>
            <a href="/emergency-fund-calculator">Emergency fund calculator</a> — estimate
            a savings buffer based on essential monthly expenses.
          </li>
        </ul>
      </section>

      <section className="panel" aria-labelledby="savings-planning-guide">
        <h2 id="savings-planning-guide">Plan Savings Alongside Your Monthly Budget</h2>
        <p>
          A savings target is easier to review when it fits your income,
          essential costs and other priorities. Read the monthly budgeting
          guide for a practical example and a simple review routine.
        </p>
        <a href="/blog/how-to-make-a-monthly-budget">
          How to make a monthly budget you can actually stick to
        </a>
        <p>
          If your goal is a cash buffer for unexpected costs, read
          <a href="/blog/how-much-emergency-fund-do-you-need">
            {" "}the emergency fund planning guide
          </a>.
        </p>
      </section>
    </main>
  );
}      </section>
    </main>
  );
}
