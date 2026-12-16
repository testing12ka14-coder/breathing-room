
"use client";

import { useEffect, useState } from "react";
import FinancialToolkit from "./financial-toolkit";
import { isSupportedCurrency } from "@/lib/currency";

export default function SavingsGoalPage() {
  const [currency, setCurrency] = useState("USD");
  const [locale, setLocale] = useState("en-US");

  useEffect(() => {
    const savedCurrency = localStorage.getItem("br-currency");
    const savedLocale = localStorage.getItem("br-locale");

    if (savedCurrency && isSupportedCurrency(savedCurrency)) {
      setCurrency(savedCurrency);
    }

    if (savedLocale) {
      setLocale(savedLocale);
    }
  }, []);

  return (
    <main className="shell">
      <section className="panel">
        <p className="eyebrow">MY MONEY FLOW · SAVINGS PLANNER</p>

        <h1>Free Savings Goal Calculator</h1>

        <p className="sub">
          Set a savings target, track your progress, and calculate how much
          you need to save each month to reach your financial goals.
        </p>

        <div className="actions">
          <a className="btn" href="#savings-calculator">
            Start Planning Your Savings
          </a>
          <a className="btn secondary" href="/">
            Back to Home
          </a>
        </div>
      </section>

      <section className="panel" id="savings-calculator">
        <h2>Plan Your Savings Goals</h2>
        <p className="sub">
          Create savings goals, set target amounts and deadlines, record
          your progress, and see how much you still need to save.
        </p>

        <FinancialToolkit
          currency={currency}
          locale={locale}
          initialTab="goals"
        />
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
        <h2>How to Use the Savings Planner</h2>
        <ol>
          <li>Create a savings goal with a name and target amount.</li>
          <li>Enter your current savings and target deadline.</li>
          <li>Add your monthly savings plan.</li>
          <li>Update your progress as you put money aside.</li>
          <li>Review your goals regularly and adjust when needed.</li>
        </ol>
      </section>

      <section className="panel">
        <h2>Frequently Asked Questions</h2>

        <h3>Is this savings goal calculator free?</h3>
        <p>
          Yes. MY MONEY FLOW provides a free savings goal planning tool.
        </p>

        <h3>Can I create multiple savings goals?</h3>
        <p>
          Yes. You can create and track multiple goals, each with its own
          target amount, saved amount, and deadline.
        </p>

        <h3>Can I change my savings target later?</h3>
        <p>
          Yes. You can update your goal details as your financial plans
          change.
        </p>

        <h3>Does the tool connect to my bank?</h3>
        <p>
          No. You enter and update your savings information manually.
          The tool does not automatically access bank accounts.
        </p>
      </section>
    </main>
  );
}
