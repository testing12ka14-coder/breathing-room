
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

      <section className="panel" aria-labelledby="expense-categories">
        <h2 id="expense-categories">Choose Useful Expense Categories</h2>
        <p className="sub">
          Categories make a spending record easier to understand. Use a
          consistent label for similar purchases so your monthly totals are
          useful rather than scattered across duplicate categories.
        </p>
        <ul>
          <li><strong>Housing:</strong> rent, mortgage, and household charges.</li>
          <li><strong>Food:</strong> groceries, takeaway, and restaurants.</li>
          <li><strong>Transport:</strong> fuel, public transit, parking, and repairs.</li>
          <li><strong>Health:</strong> medicines, appointments, and health-related costs.</li>
          <li><strong>Personal and family:</strong> clothing, education, childcare, and family support.</li>
          <li><strong>Subscriptions and leisure:</strong> recurring digital services and entertainment.</li>
        </ul>
        <p className="sub">
          The best categories are the ones you can apply consistently. Avoid
          making a new category for every small purchase.
        </p>
      </section>

      <section className="panel" aria-labelledby="expense-review">
        <h2 id="expense-review">A Simple Weekly and Monthly Expense Review</h2>
        <ol>
          <li>Record purchases soon after they happen so small expenses are not forgotten.</li>
          <li>Check entries for duplicate records, incorrect dates, or misplaced categories.</li>
          <li>At the end of the week, look for unusual spending or costs that are increasing.</li>
          <li>At month-end, compare category totals with your budget and choose one realistic adjustment.</li>
          <li>Keep predictable annual costs separate from unexpected emergencies when planning ahead.</li>
        </ol>
        <p className="sub">
          An expense tracker is a record-keeping tool, not a bank feed or
          financial recommendation. Review the entries yourself and use them
          alongside bills and account statements when planning.
        </p>
      </section>

      <section className="panel" aria-labelledby="expense-privacy">
        <h2 id="expense-privacy">How Your Expense Information Is Stored</h2>
        <p className="sub">
          You can start without connecting a bank account. Guest information is
          kept in your browser. If you sign in, supported toolkit information
          can sync to your account. Avoid entering card numbers, bank passwords,
          or other highly sensitive credentials into expense descriptions.
          Review the <a href="/privacy">privacy information</a> for more detail.
        </p>
      </section>

      <section className="panel" aria-labelledby="expense-tracking-guide">
        <h2 id="expense-tracking-guide">Read the Expense Tracking Guide</h2>
        <p>
          A simple routine can make spending records more useful. Read how to
          choose categories, review purchases and spot patterns without
          tracking every penny forever.
        </p>
        <a href="/blog/how-to-track-expenses-and-stop-overspending">
          How to track expenses and find where your money goes
        </a>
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
