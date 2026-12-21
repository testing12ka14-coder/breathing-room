"use client";

import { useMemo, useState } from "react";

const currencies = ["USD", "GBP", "EUR", "CAD", "AUD", "PKR", "INR"];
const MAX_AMOUNT = 999_999_999;

function parseAmount(value: string) {
  const parsed = Number(value);
  if (!Number.isFinite(parsed) || parsed < 0) return 0;
  return Math.min(MAX_AMOUNT, parsed);
}

function formatMoney(value: number, currency: string) {
  const safeValue = Number.isFinite(value) ? Math.max(0, value) : 0;
  try {
    return new Intl.NumberFormat("en", {
      style: "currency",
      currency,
      maximumFractionDigits: 2,
    }).format(safeValue);
  } catch {
    return `${currency} ${safeValue.toLocaleString("en", { maximumFractionDigits: 2 })}`;
  }
}

export default function EmergencyFundCalculator() {
  const [monthlyEssentials, setMonthlyEssentials] = useState("2000");
  const [currentSavings, setCurrentSavings] = useState("1000");
  const [targetMonths, setTargetMonths] = useState("3");
  const [monthsToSave, setMonthsToSave] = useState("12");
  const [currency, setCurrency] = useState("USD");

  const result = useMemo(() => {
    const essentials = parseAmount(monthlyEssentials);
    const saved = parseAmount(currentSavings);
    const selectedMonths = Math.min(12, Math.max(1, Math.round(Number(targetMonths) || 3)));
    const timeline = Math.min(120, Math.max(1, Math.round(Number(monthsToSave) || 12)));
    const target = essentials * selectedMonths;
    const gap = Math.max(0, target - saved);
    // Round up to the next cent so the suggested contribution does not undershoot the target.
    const monthly = gap === 0 ? 0 : Math.ceil((gap / timeline) * 100) / 100;
    const progress = target > 0 ? Math.min(100, (saved / target) * 100) : 0;

    return {
      essentials,
      saved,
      selectedMonths,
      timeline,
      target,
      gap,
      monthly,
      progress,
      hasExpenses: essentials > 0,
      isComplete: essentials > 0 && gap === 0,
    };
  }, [monthlyEssentials, currentSavings, targetMonths, monthsToSave]);

  return (
    <section className="panel" aria-labelledby="emergency-calculator-title">
      <h2 id="emergency-calculator-title">Calculate your emergency fund target</h2>
      <p className="sub">
        Add the costs you would need to keep paying during an income disruption. Your estimate updates
        automatically and stays in this browser; it is not sent to a bank or account.
      </p>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 16, margin: "20px 0" }}>
        <label style={{ display: "grid", gap: 8, fontWeight: 600 }}>
          Essential monthly expenses
          <input
            type="number"
            min="0"
            max={MAX_AMOUNT}
            step="0.01"
            inputMode="decimal"
            value={monthlyEssentials}
            onChange={(event) => setMonthlyEssentials(event.target.value)}
            aria-describedby="emergency-expenses-help"
          />
          <span id="emergency-expenses-help" className="sub">Housing, basic bills, food, essential transport, healthcare and minimum debt payments.</span>
        </label>
        <label style={{ display: "grid", gap: 8, fontWeight: 600 }}>
          Current emergency savings
          <input
            type="number"
            min="0"
            max={MAX_AMOUNT}
            step="0.01"
            inputMode="decimal"
            value={currentSavings}
            onChange={(event) => setCurrentSavings(event.target.value)}
          />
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
          <input
            type="number"
            min="1"
            max="120"
            step="1"
            value={monthsToSave}
            onChange={(event) => setMonthsToSave(event.target.value)}
          />
        </label>
        <label style={{ display: "grid", gap: 8, fontWeight: 600 }}>
          Currency
          <select value={currency} onChange={(event) => setCurrency(event.target.value)}>
            {currencies.map((code) => <option key={code} value={code}>{code}</option>)}
          </select>
        </label>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 12 }}>
        <article className="panel" aria-live="polite">
          <p className="eyebrow">TARGET FUND</p>
          <h3>{formatMoney(result.target, currency)}</h3>
          <p className="sub">Your selected number of months of essential expenses.</p>
        </article>
        <article className="panel" aria-live="polite">
          <p className="eyebrow">REMAINING GAP</p>
          <h3>{formatMoney(result.gap, currency)}</h3>
          <p className="sub">The amount still needed after your current emergency savings.</p>
        </article>
        <article className="panel" aria-live="polite">
          <p className="eyebrow">SUGGESTED MONTHLY AMOUNT</p>
          <h3>{formatMoney(result.monthly, currency)}</h3>
          <p className="sub">A rounded-up contribution over {result.timeline} months, with no interest assumed.</p>
        </article>
      </div>

      <div style={{ marginTop: 18 }}>
        <div style={{ display: "flex", justifyContent: "space-between", gap: 12, marginBottom: 8 }}>
          <strong>Current progress</strong>
          <strong>{Math.round(result.progress)}%</strong>
        </div>
        <div
          role="progressbar"
          aria-label="Emergency fund progress"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(result.progress)}
          style={{ height: 12, borderRadius: 99, background: "var(--border, #64748b)", overflow: "hidden" }}
        >
          <div style={{ width: `${result.progress}%`, height: "100%", borderRadius: 99, background: "var(--accent, #38bdf8)" }} />
        </div>
      </div>

      <p className="sub" style={{ marginTop: 16 }} role="status">
        {!result.hasExpenses
          ? "Enter essential monthly expenses above zero to calculate a meaningful emergency fund target."
          : result.isComplete
            ? "You have reached or exceeded this emergency fund target. You can adjust the target if your circumstances change."
            : `To close the current gap in ${result.timeline} months, aim to set aside about ${formatMoney(result.monthly, currency)} per month.`}
      </p>
      <p className="sub">
        This is a planning estimate, not a required savings amount or financial recommendation. It assumes
        your expenses stay the same and excludes interest, investment returns, fees, and inflation. Choose
        a target that fits your income, responsibilities, access to support, and local cost of living.
      </p>
    </section>
  );
}
