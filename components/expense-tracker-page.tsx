
"use client";

import { useEffect, useState } from "react";
import FinancialToolkit from "./financial-toolkit";
import { isSupportedCurrency, LOCALES } from "@/lib/currency";

export default function ExpenseTrackerPage() {
  const [currency, setCurrency] = useState("USD");
  const [locale, setLocale] = useState("en-US");

  useEffect(() => {
    try {
      const savedCurrency = localStorage.getItem("br-currency");
      const savedLocale = localStorage.getItem("br-locale");

      if (savedCurrency && isSupportedCurrency(savedCurrency)) {
        setCurrency(savedCurrency);
      }

      if (
        savedLocale &&
        LOCALES.some(([code]) => code === savedLocale)
      ) {
        setLocale(savedLocale);
      }
    } catch {
      // Keep the default currency and locale if browser storage is unavailable.
    }
  }, []);

  return (
    <main className="shell">
      <header className="hero">
        <span className="eyebrow">MY MONEY FLOW · FREE MONEY TOOL</span>

        <h1>Free Expense Tracker</h1>

        <p className="sub">
          Track your daily spending, organize expenses by category,
          and understand where your money goes. Record expenses manually
          and view your current-month spending totals in one place.
        </p>

        <a className="btn" href="#expense-tracker-tool">
          Start Tracking Expenses
        </a>
      </header>

      <section className="panel" aria-labelledby="expense-benefits">
        <h2 id="expense-benefits">
          Take control of your everyday spending
        </h2>

        <p className="sub">
          A clear spending record can help you understand your habits
          and make more informed budgeting decisions.
        </p>

        <h3>What you can do with this expense tracker</h3>

        <ul>
          <li>Record purchases with a description, amount and date.</li>
          <li>Organize expenses into useful spending categories.</li>
          <li>See monthly totals for each spending category.</li>
          <li>Review your latest expense entries.</li>
          <li>Keep up to 1,000 spending records in your toolkit.</li>
          <li>Save your information in your browser or sync it to your account when signed in.</li>
        </ul>

        <h3>How to track your expenses</h3>

        <ol>
          <li>Enter a short description of your purchase.</li>
          <li>Select the category that best matches the expense.</li>
          <li>Enter the amount and date.</li>
          <li>Select Record Expense to save the entry.</li>
          <li>Review your monthly category totals and recent records.</li>
        </ol>
      </section>

      <div id="expense-tracker-tool">
        <FinancialToolkit
          currency={currency}
          locale={locale}
          initialTab="spending"
        />
      </div>

      <section className="panel" aria-labelledby="related-spending-tools">
        <h2 id="related-spending-tools">Build a Complete Monthly Budget</h2>
        <p className="sub">
          Expense tracking shows where your money goes. Combine your spending
          records with a monthly plan and a simple budgeting framework to decide
          what to adjust next.
        </p>
        <ul>
          <li>
            <a href="/budget-planner">Free monthly budget planner</a> — compare
            your income with bills, everyday costs, savings, and debt payments.
          </li>
          <li>
            <a href="/50-30-20-budget-calculator">50/30/20 budget calculator</a>
            {" "}— estimate a starting split for needs, wants, and savings or
            extra debt payments.
          </li>
          <li>
            <a href="/emergency-fund-calculator">Emergency fund calculator</a> —
            estimate a savings buffer for unexpected costs.
          </li>
        </ul>
      </section>

      <section className="panel">
        <h2>Frequently asked questions</h2>

        <h3>Is this expense tracker free?</h3>
        <p className="sub">
          Yes. You can use the expense tracking tool without paying
          for a subscription.
        </p>

        <h3>Do I need to connect my bank account?</h3>
        <p className="sub">
          No. Expenses are entered manually. This tool does not access
          your bank account or automatically import transactions.
        </p>

        <h3>Can I see spending by category?</h3>
        <p className="sub">
          Yes. The spending log shows current-month totals grouped
          by the categories of your recorded expenses.
        </p>

        <h3>How many expenses can I save?</h3>
        <p className="sub">
          The toolkit keeps up to 1,000 expense records and displays
          the latest 30 entries.
        </p>

        <h3>Can I use my preferred currency?</h3>
        <p className="sub">
          Yes. The tracker uses the currency and locale saved in your
          MY MONEY FLOW budget settings.
        </p>
      </section>

      <section className="panel">
        <h2>Plan What to Do With Your Savings</h2>
        <p className="sub">
          Once you understand your spending, set a clear target for the money
          you want to put aside. Use the{" "}
          <a href="/savings-goal-calculator">free savings goal calculator</a>
          {" "}to estimate how much to save each month and track your progress.
        </p>
      </section>

      <p className="sub">
        <a href="/">Back to MY MONEY FLOW Budget Planner</a>
      </p>
    </main>
  );
}
