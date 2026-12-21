"use client";

import { useMemo, useState } from "react";

const currencies = ["USD", "GBP", "EUR", "CAD", "AUD", "PKR", "INR"];

function formatMoney(value: number, currency: string) {
  try {
    return new Intl.NumberFormat("en", {
      style: "currency",
      currency,
      maximumFractionDigits: 0,
    }).format(value);
  } catch {
    return `${currency} ${Math.round(value).toLocaleString("en")}`;
  }
}

export default function EmergencyFundCalculator() {
  const [monthlyEssentials, setMonthlyEssentials] = useState("2000");
  const [currentSavings, setCurrentSavings] = useState("1000");
  const [targetMonths, setTargetMonths] = useState("3");
  const [monthsToSave, setMonthsToSave] = useState("12");
  const [currency, setCurrency] = useState("USD");

  const result = useMemo(() => {
    const essentials = Math.max(0, Number(monthlyEssentials) || 0);
    const saved = Math.max(0, Number(currentSavings) || 0);
    const months = Math.max(1, Math.min(12, Number(targetMonths) || 3));
    const timeline = Math.max(1, Math.min(120, Number(monthsToSave) || 12));
    const target = essentials * months;
    const gap = Math.max(0, target - saved);
    return { target, gap, monthly: gap / timeline, progress: target > 0 ? Math.min(100, (saved / target) * 100) : 0 };
  }, [monthlyEssentials, currentSavings, targetMonths, monthsToSave]);

  return (
    <section className="panel" aria-labelledby="emergency-calculator-title">
      <h2 id="emergency-calculator-title">Calculate your emergency fund target</h2>
      <p className="sub">
        Enter your essential monthly costs, current emergency savings, and a target number of months.
        The estimate updates as you change your figures.
      </p>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 16, margin: "20px 0" }}>
        <label style={{ display: "grid", gap: 8, fontWeight: 600 }}>
          Essential monthly expenses
          <input type="number" min="0" step="0.01" inputMode="decimal" value={monthlyEssentials} onChange={(event) => setMonthlyEssentials(event.target.value)} />
        </label>
        <label style={{ display: "grid", gap: 8, fontWeight: 600 }}>
          Current emergency savings
          <input type="number" min="0" step="0.01" inputMode="decimal" value={currentSavings} onChange={(event) => setCurrentSavings(event.target.value)} />
        </label>
        <label style={{ display: "grid", gap: 8, fontWeight: 600 }}>
          Emergency fund target
          <select value={targetMonths} onChange={(event) => setTargetMonths(event.target.value)}>
            <option value="1">1 month</option>
            <option value="3">3 months</option>
            <option value="4">4 months</option>
            <option value="6">6 months</option>
            <option value="9">9 months</option>
            <option value="12">12 months</option>
          </select>
        </label>
        <label style={{ display: "grid", gap: 8, fontWeight: 600 }}>
          Months to reach your target
          <input type="number" min="1" max="120" step="1" value={monthsToSave} onChange={(event) => setMonthsToSave(event.target.value)} />
        </label>
        <label style={{ display: "grid", gap: 8, fontWeight: 600 }}>
          Currency
          <select value={currency} onChange={(event) => setCurrency(event.target.value)}>
            {currencies.map((code) => <option key={code} value={code}>{code}</option>)}
          </select>
        </label>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 12 }}>
        <article className="panel">
          <p className="eyebrow">TARGET FUND</p>
          <h3>{formatMoney(result.target, currency)}</h3>
          <p className="sub">Your selected number of months of essential expenses.</p>
        </article>
        <article className="panel">
          <p className="eyebrow">REMAINING GAP</p>
          <h3>{formatMoney(result.gap, currency)}</h3>
          <p className="sub">The amount between your current savings and target.</p>
        </article>
        <article className="panel">
          <p className="eyebrow">SUGGESTED MONTHLY AMOUNT</p>
          <h3>{formatMoney(result.monthly, currency)}</h3>
          <p className="sub">A simple estimate spread across your selected timeline.</p>
        </article>
      </div>

      <div style={{ marginTop: 18 }}>
        <div style={{ display: "flex", justifyContent: "space-between", gap: 12, marginBottom: 8 }}>
          <strong>Current progress</strong>
          <strong>{Math.round(result.progress)}%</strong>
        </div>
        <div role="progressbar" aria-label="Emergency fund progress" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(result.progress)} style={{ height: 12, borderRadius: 99, background: "var(--border, #64748b)", overflow: "hidden" }}>
          <div style={{ width: `${result.progress}%`, height: "100%", borderRadius: 99, background: "var(--accent, #38bdf8)" }} />
        </div>
      </div>
      <p className="sub" style={{ marginTop: 16 }}>
        This is a planning estimate, not a required savings amount. Choose a target that fits your income,
        responsibilities, access to support, and local cost of living. The calculator does not connect to a bank or save the figures you enter.
      </p>
    </section>
  );
}
