"use client";

import { useEffect, useState } from "react";
import FinancialToolkit from "./financial-toolkit";
import { isSupportedCurrency } from "@/lib/currency";

export default function DebtPayoffPage() {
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
      // Keep the default display settings if browser storage is unavailable.
    }
  }, []);

  return (
    <main className="shell">
      <header className="hero">
        <span className="eyebrow">MY MONEY FLOW · FREE DEBT TOOL</span>
        <h1>Free Debt Payoff Calculator</h1>
        <p className="sub">
          Estimate how long it may take to repay a credit card, personal loan,
          or another debt. Enter your balance, annual percentage rate (APR),
          and planned monthly payment to get an estimated payoff timeline.
        </p>
        <a className="btn" href="#debt-payoff-tool">
          Calculate My Debt Payoff
        </a>
      </header>

      <section className="panel">
        <h2>Estimate Your Debt Payoff Timeline</h2>
        <p className="sub">
          Add a debt below to estimate the number of months it may take to pay
          it off. You can track more than one debt in your financial toolkit.
        </p>
        <div id="debt-payoff-tool">
          <FinancialToolkit
            currency={currency}
            locale={locale}
            initialTab="debts"
          />
        </div>
      </section>

      <section className="panel">
        <h2>How a Debt Payoff Calculator Works</h2>
        <p>
          A debt payoff estimate depends on three main details: the amount you
          still owe, the annual percentage rate (APR), and how much you plan
          to pay each month. The calculator estimates monthly interest and
          uses a fixed monthly payment to estimate the payoff period.
        </p>

        <h3>1. Enter Your Current Debt Balance</h3>
        <p>
          Use the outstanding balance shown by your lender. If you have
          several debts, add each one separately so you can review them
          individually.
        </p>

        <h3>2. Add the Annual Percentage Rate</h3>
        <p>
          Enter the APR shown in your account or loan agreement. If your rate
          changes, update the estimate to reflect the new rate.
        </p>

        <h3>3. Choose a Monthly Payment</h3>
        <p>
          Enter the amount you expect to pay each month. A payment that does
          not exceed the estimated monthly interest may not reduce the
          principal balance.
        </p>

        <h3>4. Review the Estimated Payoff Period</h3>
        <p>
          The result is shown in months and years. It is an estimate, not a
          lender payoff quote, and it does not include every possible fee or
          change in interest rate.
        </p>
      </section>

      <section className="panel">
        <h2>Debt Snowball vs. Debt Avalanche</h2>
        <p>
          If you have several balances, two commonly discussed repayment approaches are the debt snowball and debt avalanche. Both involve keeping required minimum payments current on all debts, then directing any available extra repayment toward one priority balance. The order is what differs.
        </p>
        <h3>Debt snowball: smallest balance first</h3>
        <p>
          List debts from the smallest balance to the largest. After covering required minimums, put extra repayment toward the smallest balance. When it is paid off, you can redirect the amount you were paying toward the next balance. Some people prefer this approach because clearing a balance can provide a visible milestone and motivation.
        </p>
        <h3>Debt avalanche: highest interest rate first</h3>
        <p>
          List debts from the highest APR to the lowest. After covering required minimums, direct extra repayment toward the highest-rate balance. This approach can reduce interest costs when rates and payments stay as assumed, although the first balance may take longer to clear.
        </p>
        <p>
          The best fit depends on your interest rates, balances, cash flow, and what helps you stay consistent. Keep enough money available for essential bills and avoid missing required payments. If you are unsure about repayment terms or facing hardship, contact your lender or a reputable nonprofit debt-advice service.
        </p>
      </section>

      <section className="panel">
        <h2>Ways to Build a Practical Debt Repayment Plan</h2>
        <ul>
          <li>List each debt with its balance, APR, and required payment.</li>
          <li>Keep required minimum payments in your monthly budget.</li>
          <li>Review high-interest balances and understand their borrowing cost.</li>
          <li>Choose a monthly payment that is realistic for your cash flow.</li>
          <li>Update your figures when balances, rates, or payments change.</li>
        </ul>
        <p className="sub">
          For a broader monthly plan, use the{" "}
          <a href="/budget-planner">MY MONEY FLOW budget planner</a> to organize income,
          expenses, savings, and debt payments. You can also use the{" "}
          <a href="/50-30-20-budget-calculator">50/30/20 budget calculator</a>
          {" "}as a flexible starting point for dividing take-home income.
        </p>
        <p className="sub">
          If you are also building savings while repaying debt, use the{" "}
          <a href="/savings-goal-calculator">savings goal calculator</a>
          {" "}to estimate a realistic monthly savings contribution.
        </p>
      </section>

      <section className="panel" aria-labelledby="related-debt-tools">
        <h2 id="related-debt-tools">Connect Debt Payments With Your Budget</h2>
        <p className="sub">
          A repayment estimate is most useful when it fits your full monthly
          cash flow. Review your income and spending before choosing a payment
          amount you can maintain.
        </p>
        <ul>
          <li>
            <a href="/budget-planner">Monthly budget planner</a> — include
            required debt payments alongside bills, expenses, and savings.
          </li>
          <li>
            <a href="/50-30-20-budget-calculator">50/30/20 budget calculator</a>
            {" "}— review how needs, wants, and savings or extra debt payments
            fit into your take-home income.
          </li>
          <li>
            <a href="/expense-tracker">Expense tracker</a> — review spending
            categories and identify costs you may be able to adjust.
          </li>
          <li>
            <a href="/emergency-fund-calculator">Emergency fund calculator</a> —
            estimate a cash buffer while planning your monthly payments.
          </li>
        </ul>
      </section>

      <section className="panel">
        <h2>What This Debt Payoff Estimate Includes</h2>
        <p>
          The estimate uses the balance, APR, and fixed monthly payment you enter. It converts APR to an approximate monthly rate and estimates a payoff period using monthly interest. It does not model daily interest, changing rates, late fees, annual fees, extra payments that change over time, or lender-specific payment rules. Your actual payoff amount and date may differ; check your current statement or ask your lender for an exact figure.
        </p>
        <p>
          If a payment is too low to cover estimated monthly interest, the tool warns that the balance may not be paid down under those assumptions. Review the APR and payment amount before relying on the estimate.
        </p>
      </section>

      <section className="panel" aria-labelledby="debt-methods-guide">
        <h2 id="debt-methods-guide">Compare Debt Snowball and Debt Avalanche</h2>
        <p>
          Choosing a repayment method involves more than comparing balances.
          Read the guide to understand the trade-offs between paying the
          smallest balance first and prioritizing the highest interest rate.
        </p>
        <a href="/blog/debt-snowball-vs-debt-avalanche">
          Debt snowball vs. debt avalanche: compare the methods
        </a>
      </section>

      <section className="panel">
        <h2>Frequently Asked Questions</h2>

        <h3>How does a debt payoff calculator work?</h3>
        <p>
          It uses your current balance, APR, and planned fixed monthly payment
          to estimate how many months repayment may take.
        </p>

        <h3>What is APR?</h3>
        <p>
          APR is the annual percentage rate. The calculator uses it to
          estimate monthly interest on the remaining balance.
        </p>

        <h3>What if my payment does not cover the interest?</h3>
        <p>
          The calculator will show a warning that the payment may not cover
          monthly interest. Check your loan terms and contact your lender for
          exact figures.
        </p>

        <h3>What is the difference between debt snowball and debt avalanche?</h3>
        <p>
          Snowball prioritizes the smallest balance first; avalanche prioritizes the highest APR first. Both approaches generally keep required minimum payments current on the other debts. The right approach depends on your circumstances and priorities.
        </p>

        <h3>Is the payoff estimate exact?</h3>
        <p>
          No. It assumes a fixed monthly payment and monthly interest. Fees,
          payment dates, rate changes, and lender rules can affect the actual
          payoff period.
        </p>

        <h3>Does this tool connect to my lender?</h3>
        <p>
          No. You enter information manually. The tool does not connect to
          lenders or make payments.
        </p>
      </section>

      <p className="sub">
        <a href="/">Back to MY MONEY FLOW Budget Planner</a>
      </p>
    </main>
  );
}
