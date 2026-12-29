"use client";

import { useMemo, useState } from "react";
import {
  compoundInterest,
  loanPayoff,
  payoffPlan,
} from "@/lib/calculators.mjs";

export type CalculatorKind = "compound" | "credit-card" | "loan";

const money = (value: number | null) =>
  value === null
    ? "—"
    : value.toLocaleString("en-US", {
        style: "currency",
        currency: "USD",
        maximumFractionDigits: 0,
      });

function Field({
  label,
  value,
  onChange,
  min = 0,
  step = "any",
}: {
  label: string;
  value: number;
  onChange: (value: number) => void;
  min?: number;
  step?: string;
}) {
  return (
    <div className="field">
      <label>
        {label}
        <input
          type="number"
          inputMode="decimal"
          min={min}
          step={step}
          value={Number.isFinite(value) ? value : ""}
          onChange={(event) => onChange(Number(event.target.value))}
        />
      </label>
    </div>
  );
}

export default function CalculatorTool({ kind }: { kind: CalculatorKind }) {
  const [principal, setPrincipal] = useState(kind === "loan" ? 20000 : 1000);
  const [monthly, setMonthly] = useState(kind === "credit-card" ? 150 : 100);
  const [rate, setRate] = useState(kind === "credit-card" ? 22 : 6);
  const [years, setYears] = useState(kind === "loan" ? 5 : 10);
  const [balance, setBalance] = useState(3000);
  const [extra, setExtra] = useState(100);

  const result = useMemo(() => {
    if (kind === "compound") {
      const r = compoundInterest({
        principal,
        monthlyContribution: monthly,
        annualRatePercent: rate,
        years,
      });
      return [
        ["Estimated future value", money(r.futureValue)],
        ["You contribute", money(r.totalContributed)],
        ["Estimated interest earned", money(r.interestEarned)],
      ] as const;
    }
    if (kind === "credit-card") {
      const r = payoffPlan({
        balance,
        aprPercent: rate,
        monthlyPayment: monthly,
      });
      if (r.neverPaysOff) {
        return [
          ["Result", "Payment may not cover monthly interest"],
          ["Estimated interest", "—"],
          ["Total paid", "—"],
        ] as const;
      }
      return [
        ["Months to pay off", String(r.months)],
        ["Estimated interest", money(r.totalInterest)],
        ["Total paid", money(r.totalPaid)],
      ] as const;
    }
    const r = loanPayoff({
      loanAmount: principal,
      aprPercent: rate,
      termYears: years,
      extraMonthlyPayment: extra,
    });
    return [
      ["Scheduled monthly payment", money(r.scheduledPayment)],
      ["Months with extra payment", String(r.monthsWithExtra ?? "—")],
      ["Interest saved", money(Math.max(0, r.interestSaved))],
      ["Time saved", `${Math.max(0, r.monthsSaved)} months`],
    ] as const;
  }, [kind, principal, monthly, rate, years, balance, extra]);

  return (
    <div>
      <div className="formgrid">
        {kind === "compound" && (
          <>
            <Field label="Starting amount ($)" value={principal} onChange={setPrincipal} />
            <Field label="Monthly contribution ($)" value={monthly} onChange={setMonthly} />
            <Field label="Annual return / interest rate (%)" value={rate} onChange={setRate} />
            <Field label="Years" value={years} onChange={setYears} step="1" />
          </>
        )}
        {kind === "credit-card" && (
          <>
            <Field label="Card balance ($)" value={balance} onChange={setBalance} />
            <Field label="APR (%)" value={rate} onChange={setRate} />
            <Field label="Monthly payment ($)" value={monthly} onChange={setMonthly} />
          </>
        )}
        {kind === "loan" && (
          <>
            <Field label="Loan amount ($)" value={principal} onChange={setPrincipal} />
            <Field label="APR (%)" value={rate} onChange={setRate} />
            <Field label="Loan term (years)" value={years} onChange={setYears} step="1" />
            <Field label="Extra monthly payment ($)" value={extra} onChange={setExtra} />
          </>
        )}
      </div>
      <div className="formgrid" aria-live="polite" style={{ marginTop: 16 }}>
        {result.map(([label, value]) => (
          <div className="field" key={label}>
            <label>{label}</label>
            <p style={{ fontSize: 22, fontWeight: 800, margin: "4px 0" }}>{value}</p>
          </div>
        ))}
      </div>
      <p className="sub">
        Estimate only. It assumes a fixed rate and monthly payments or
        contributions, and does not include fees, taxes, rate changes, or
        lender-specific rules. This is educational information, not financial
        advice.
      </p>
    </div>
  );
}
