"use client";

import { useEffect, useMemo, useState } from "react";
import { CURRENCIES, formatCurrency, isSupportedCurrency } from "@/lib/currency";

export default function BudgetRuleCalculator() {
  const [income, setIncome] = useState("3000");
  const [currency, setCurrency] = useState("USD");
  const [locale, setLocale] = useState("en-US");

  useEffect(() => {
    try {
      const savedCurrency = localStorage.getItem("br-currency");
      const savedLocale = localStorage.getItem("br-locale");
      if (savedCurrency && isSupportedCurrency(savedCurrency)) setCurrency(savedCurrency);
      if (savedLocale) setLocale(savedLocale);
    } catch {
      // The calculator works without browser storage.
    }
  }, []);

  const monthly = useMemo(() => {
    const parsed = Number(income);
    return Number.isFinite(parsed) && parsed > 0 ? Math.min(parsed, 999999999) : 0;
  }, [income]);

  const amounts = useMemo(
    () => ({
      needs: monthly * 0.5,
      wants: monthly * 0.3,
      savings: monthly * 0.2,
    }),
    [monthly]
  );

  return (
    <section className="panel" aria-labelledby="calculator-title">
      <h2 id="calculator-title">Try the 50/30/20 Budget Calculator</h2>
      <p className="sub">
        Enter your monthly take-home income after tax and payroll deductions.
        The calculator estimates a starting allocation for needs, wants, and
        savings or extra debt payments.
      </p>

      <div className="tool-form">
        <label>
          Monthly take-home income
          <input
            type="number"
            min="0"
            max="999999999"
            step="0.01"
            inputMode="decimal"
            value={income}
            onChange={event => setIncome(event.target.value)}
            placeholder="Enter your monthly income"
          />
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

      <div className="tool-form" aria-live="polite">
        <div className="tool-item">
          <p className="eyebrow">50% · NEEDS</p>
          <h3>{formatCurrency(amounts.needs, currency, locale)}</h3>
          <p className="sub">Housing, basic groceries, utilities, required transport, insurance, and essential bills.</p>
        </div>
        <div className="tool-item">
          <p className="eyebrow">30% · WANTS</p>
          <h3>{formatCurrency(amounts.wants, currency, locale)}</h3>
          <p className="sub">Dining out, entertainment, hobbies, subscriptions, and non-essential shopping.</p>
        </div>
        <div className="tool-item">
          <p className="eyebrow">20% · SAVINGS & DEBT</p>
          <h3>{formatCurrency(amounts.savings, currency, locale)}</h3>
          <p className="sub">Emergency savings, future goals, retirement contributions, or extra debt payments.</p>
        </div>
      </div>

      {monthly === 0 ? (
        <p className="notice" aria-live="polite">Enter a monthly take-home income above zero to see your estimated budget.</p>
      ) : (
        <p className="notice" aria-live="polite">
          Your estimated allocation totals {formatCurrency(monthly, currency, locale)}:
          {" "}{formatCurrency(amounts.needs, currency, locale)} for needs,
          {" "}{formatCurrency(amounts.wants, currency, locale)} for wants, and
          {" "}{formatCurrency(amounts.savings, currency, locale)} for savings or extra debt payments.
        </p>
      )}
      <p className="sub">
        This is a flexible guideline, not a strict rule or personalized financial advice.
        If essential costs are high, income changes, or you have urgent priorities,
        adjust the percentages to fit your circumstances. Required minimum debt payments
        should be included in needs; the 20% category can include extra debt payments.
      </p>
    </section>
  );
}
