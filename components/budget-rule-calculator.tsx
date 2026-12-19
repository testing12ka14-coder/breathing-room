"use client";

import { useMemo, useState } from "react";

const money = (value: number) =>
  new Intl.NumberFormat("en-US", { maximumFractionDigits: 2 }).format(value);

export default function BudgetRuleCalculator() {
  const [income, setIncome] = useState("3000");
  const [currency, setCurrency] = useState("USD");

  const amounts = useMemo(() => {
    const monthly = Math.max(0, Number(income) || 0);
    return {
      needs: monthly * 0.5,
      wants: monthly * 0.3,
      savings: monthly * 0.2,
    };
  }, [income]);

  return (
    <section className="panel" aria-labelledby="calculator-title">
      <h2 id="calculator-title">Try the 50/30/20 budget calculator</h2>
      <p className="sub">
        Enter your monthly take-home income. The calculator divides it into
        needs, wants, and savings or extra debt payments using the traditional
        50/30/20 guideline.
      </p>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 16, margin: "20px 0" }}>
        <label style={{ display: "grid", gap: 8, fontWeight: 600 }}>
          Monthly take-home income
          <input
            type="number"
            min="0"
            step="0.01"
            inputMode="decimal"
            value={income}
            onChange={(event) => setIncome(event.target.value)}
            placeholder="Enter your monthly income"
            style={{ width: "100%", minHeight: 46, padding: 12, borderRadius: 10, border: "1px solid var(--border, #64748b)", background: "var(--surface, #0f172a)", color: "inherit" }}
          />
        </label>
        <label style={{ display: "grid", gap: 8, fontWeight: 600 }}>
          Currency label
          <select
            value={currency}
            onChange={(event) => setCurrency(event.target.value)}
            style={{ width: "100%", minHeight: 46, padding: 12, borderRadius: 10, border: "1px solid var(--border, #64748b)", background: "var(--surface, #0f172a)", color: "inherit" }}
          >
            <option value="USD">USD ($)</option>
            <option value="PKR">PKR (Rs)</option>
            <option value="GBP">GBP (£)</option>
            <option value="EUR">EUR (€)</option>
            <option value="INR">INR (₹)</option>
            <option value="CAD">CAD ($)</option>
            <option value="AUD">AUD ($)</option>
          </select>
        </label>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 12 }}>
        <div className="panel">
          <p className="eyebrow">50% · NEEDS</p>
          <h3>{currency} {money(amounts.needs)}</h3>
          <p className="sub">Housing, basic groceries, utilities, transport, and essential bills.</p>
        </div>
        <div className="panel">
          <p className="eyebrow">30% · WANTS</p>
          <h3>{currency} {money(amounts.wants)}</h3>
          <p className="sub">Dining out, entertainment, hobbies, and non-essential shopping.</p>
        </div>
        <div className="panel">
          <p className="eyebrow">20% · SAVINGS & DEBT</p>
          <h3>{currency} {money(amounts.savings)}</h3>
          <p className="sub">Emergency savings, future goals, retirement, or extra debt payments.</p>
        </div>
      </div>
      <p className="sub" style={{ marginTop: 16 }}>
        This is a flexible starting point, not a strict rule. If essential costs
        are high or income changes, adjust the percentages to fit your real life.
      </p>
    </section>
  );
}
