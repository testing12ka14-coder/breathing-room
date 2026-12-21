"use client";

import { useEffect, useState } from "react";
import { CURRENCIES, formatCurrency, isSupportedCurrency } from "@/lib/currency";

export default function MonthlyBudgetQuickCalculator() {
  const [incomeInput, setIncomeInput] = useState("3000");
  const [expensesInput, setExpensesInput] = useState("2200");
  const [savingsInput, setSavingsInput] = useState("300");
  const [currency, setCurrency] = useState("USD");
  const [locale, setLocale] = useState("en-US");

  useEffect(() => {
    try {
      const savedCurrency = localStorage.getItem("br-currency");
      const savedLocale = localStorage.getItem("br-locale");
      if (savedCurrency && isSupportedCurrency(savedCurrency)) setCurrency(savedCurrency);
      if (savedLocale) setLocale(savedLocale);
    } catch {
      // The calculator remains usable when browser storage is unavailable.
    }
  }, []);

  const amount = (value: string) => {
    const parsed = Number(value);
    return Number.isFinite(parsed) && parsed > 0 ? Math.min(parsed, 999999999) : 0;
  };

  const income = amount(incomeInput);
  const expenses = amount(expensesInput);
  const savings = amount(savingsInput);
  const remaining = income - expenses - savings;
  const expensesPercent = income > 0 ? (expenses / income) * 100 : 0;
  const savingsPercent = income > 0 ? (savings / income) * 100 : 0;

  return (
    <section className="panel" aria-labelledby="monthly-budget-quick-calculator">
      <h2 id="monthly-budget-quick-calculator">Free Monthly Budget Calculator</h2>
      <p className="sub">
        Estimate your monthly cash flow before building a detailed budget. Enter
        take-home income, total planned expenses, and the amount you want to save.
      </p>
      <div className="tool-form">
        <label>
          Monthly take-home income
          <input type="number" min="0" max="999999999" step="0.01" inputMode="decimal"
            value={incomeInput} onChange={event => setIncomeInput(event.target.value)} />
        </label>
        <label>
          Total monthly expenses
          <input type="number" min="0" max="999999999" step="0.01" inputMode="decimal"
            value={expensesInput} onChange={event => setExpensesInput(event.target.value)} />
        </label>
        <label>
          Planned monthly savings
          <input type="number" min="0" max="999999999" step="0.01" inputMode="decimal"
            value={savingsInput} onChange={event => setSavingsInput(event.target.value)} />
        </label>
        <label>
          Currency
          <select value={currency} onChange={event => setCurrency(event.target.value)}>
            {CURRENCIES.map(([code, name]) => (
              <option key={code} value={code}>{code} · {name}</option>
            ))}
          </select>
        </label>
      </div>
      <div className="tool-item" aria-live="polite">
        <strong>Estimated monthly result</strong>
        <p className="notice">Money left after expenses and savings: {formatCurrency(remaining, currency, locale)}</p>
        <p className="notice">Expenses use {income > 0 ? expensesPercent.toFixed(1) : "0.0"}% of take-home income.</p>
        <p className="notice">Planned savings use {income > 0 ? savingsPercent.toFixed(1) : "0.0"}% of take-home income.</p>
        {remaining < 0 ? (
          <p className="notice">Your planned expenses and savings are higher than your income by {formatCurrency(Math.abs(remaining), currency, locale)}. Review the figures and prioritize essential costs.</p>
        ) : remaining === 0 ? (
          <p className="notice">Your income is fully assigned. Check that your plan includes irregular costs and a little flexibility where possible.</p>
        ) : (
          <p className="notice">You have a positive amount unassigned. Decide whether it should cover irregular bills, increase savings, reduce debt, or remain as a buffer.</p>
        )}
      </div>
      <p className="notice">
        This is a simple planning estimate, not a bank balance or financial recommendation.
        Enter all planned spending in expenses and keep savings separate to avoid counting
        the same amount twice.
      </p>
    </section>
  );
}
