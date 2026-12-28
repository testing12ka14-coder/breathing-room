"use client";

import { useEffect, useMemo, useState } from "react";

type Tool = { id: string; name: string; category: string; description: string; target: string; kind?: "budget" | "emergency" | "networth" | "goal" };

const tools: Tool[] = [
  { id: "monthly-budget", name: "Monthly budget planner", category: "Planning", description: "Plan take-home income, savings and monthly costs.", target: "#planner" },
  { id: "expense-tracker", name: "Daily expense tracker", category: "Spending", description: "Record purchases and review category totals.", target: "#financial-toolkit" },
  { id: "fifty-twenty", name: "50 / 30 / 20 calculator", category: "Calculators", description: "Estimate needs, wants and savings from your income.", target: "#tool-workbench", kind: "budget" },
  { id: "savings-goals", name: "Savings goals", category: "Saving", description: "Set a target and track progress toward it.", target: "#financial-toolkit" },
  { id: "emergency-fund", name: "Emergency fund calculator", category: "Calculators", description: "Estimate a three-to-six-month essential-cost reserve.", target: "#tool-workbench", kind: "emergency" },
  { id: "debt-payoff", name: "Debt payoff planner", category: "Debt", description: "Organize balances, APRs and monthly payments.", target: "#financial-toolkit" },
  { id: "bill-calendar", name: "Bill calendar & reminders", category: "Planning", description: "Track due dates and mark bills as paid.", target: "#financial-toolkit" },
  { id: "subscriptions", name: "Subscription tracker", category: "Spending", description: "Review recurring charges and renewal dates.", target: "#financial-toolkit" },
  { id: "net-worth", name: "Net worth tracker", category: "Calculators", description: "Calculate assets minus liabilities.", target: "#tool-workbench", kind: "networth" },
  { id: "reports", name: "Reports & spending insights", category: "Insights", description: "Review recorded spending and budget patterns.", target: "#financial-toolkit" },
  { id: "family-budget", name: "Family & couple budget", category: "Planning", description: "Prepare a shared household plan. Shared multi-user access is a later account feature.", target: "#planner" },
  { id: "yearly-overview", name: "Yearly money overview", category: "Insights", description: "Estimate annual income, spending and savings from monthly figures.", target: "#tool-workbench", kind: "budget" },
  { id: "income-tracker", name: "Income & salary tracker", category: "Income", description: "Estimate monthly take-home income including additional earnings.", target: "#tool-workbench", kind: "budget" },
  { id: "goal-forecast", name: "Savings goal forecast", category: "Calculators", description: "Estimate how long a savings target may take.", target: "#tool-workbench", kind: "goal" },
];

const categories = ["All tools", ...Array.from(new Set(tools.map((tool) => tool.category)))];

export default function AllToolsPanel({ currency, locale }: { currency: string; locale: string }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All tools");
  const [active, setActive] = useState<string | null>(null);
  const [values, setValues] = useState<Record<string, string>>({
    income: "", essentials: "", months: "3", assets: "", liabilities: "",
    target: "", saved: "", contribution: "", additional: "",
  });

  const visible = useMemo(() => tools
    .filter((tool) =>
      (category === "All tools" || tool.category === category) &&
      (tool.name + " " + tool.description).toLowerCase().includes(query.toLowerCase())
    )
    .sort((a, b) => Number(Boolean(b.kind)) - Number(Boolean(a.kind))),
  [category, query]);

  const number = (key: string) => { const n = Number(values[key]); return Number.isFinite(n) ? Math.min(999_999_999, Math.max(0, n)) : 0; };
  const money = (amount: number) => new Intl.NumberFormat(locale, {
    style: "currency", currency, maximumFractionDigits: 0,
  }).format(Number.isFinite(amount) ? amount : 0);

  const update = (key: string, value: string) => setValues((old) => ({ ...old, [key]: value }));
  const current = tools.find((tool) => tool.id === active);

  useEffect(() => {
    const openToolFromHash = () => {
      const match = window.location.hash.match(/^#mff-tool-(fifty-twenty|emergency-fund|net-worth|yearly-overview|income-tracker|goal-forecast)$/);
      if (match) setActive(match[1]);
    };
    openToolFromHash();
    window.addEventListener("hashchange", openToolFromHash);
    return () => window.removeEventListener("hashchange", openToolFromHash);
  }, []);

  useEffect(() => {
    if (!active) return;
    const frame = window.requestAnimationFrame(() => {
      document.getElementById("tool-workbench")?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    });
    return () => window.cancelAnimationFrame(frame);
  }, [active]);

  const openWorkspace = (event: React.MouseEvent<HTMLAnchorElement>, target: string) => {
    event.preventDefault();
    const destination = document.querySelector(target);
    destination?.scrollIntoView({ behavior: "smooth", block: "start" });
    if (!destination) window.location.hash = target;
  };
  const result = (() => {
    if (!current) return null;
    if (current.id === "fifty-twenty") return [
      ["Needs · 50%", money(number("income") * .5)],
      ["Wants · 30%", money(number("income") * .3)],
      ["Savings & debt · 20%", money(number("income") * .2)],
    ];
    if (current.id === "yearly-overview") return [
      ["Estimated annual income", money(number("income") * 12)],
      ["Estimated annual expenses", money(number("essentials") * 12)],
      ["Annual amount remaining", money((number("income") - number("essentials")) * 12)],
    ];
    if (current.id === "income-tracker") return [
      ["Base monthly income", money(number("income"))],
      ["Additional monthly income", money(number("additional"))],
      ["Total monthly income", money(number("income") + number("additional"))],
    ];
    if (current.id === "emergency-fund") return [
      ["3-month starter target", money(number("essentials") * 3)],
      ["6-month target", money(number("essentials") * 6)],
      ["Selected target", money(number("essentials") * Math.min(6, Math.max(1, number("months"))))],
    ];
    if (current.id === "net-worth") return [
      ["Total assets", money(number("assets"))],
      ["Total liabilities", money(number("liabilities"))],
      ["Estimated net worth", money(number("assets") - number("liabilities"))],
    ];
    if (current.id === "goal-forecast") {
      const gap = Math.max(0, number("target") - number("saved"));
      const months = number("contribution") > 0 ? Math.ceil(gap / number("contribution")) : null;
      return [
        ["Amount remaining", money(gap)],
        ["Monthly contribution", money(number("contribution"))],
        ["Estimated time", number("target") > 0 && gap === 0 ? "Target reached" : months === null ? "Add a monthly contribution" : months + (months === 1 ? " month" : " months")],
      ];
    }
    return null;
  })();

  return (
    <section className="all-tools-panel" id="all-tools" aria-labelledby="all-tools-title">
      <div className="all-tools-heading">
        <div>
          <span className="eyebrow">YOUR MONEY TOOLBOX</span>
          <h2 id="all-tools-title">All tools, one organized place</h2>
          <p>Search by name or filter by category. Choose a calculator to use it here, or open a connected workspace tool.</p>
        </div>
        <span className="all-tools-count">{tools.length} tools</span>
      </div>

      <div className="all-tools-controls">
        <label className="all-tools-search">
          <span aria-hidden="true">⌕</span>
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search tools, e.g. savings or bills" aria-label="Search all tools" />
        </label>
        <div className="all-tools-categories" aria-label="Filter tools by category">
          {categories.map((item) => <button key={item} type="button" className={category === item ? "selected" : ""} onClick={() => setCategory(item)}>{item}</button>)}
        </div>
      </div>

      <div className="all-tools-grid">
        {visible.map((tool, index) => (
          <div className="all-tools-row-wrap" key={tool.id}>
            {index === 0 && <h3 className="all-tools-group-title">{tool.kind ? "Useful calculators" : "More money tools"}</h3>}
            {!tool.kind && index > 0 && visible[index - 1]?.kind && <h3 className="all-tools-group-title">More money tools</h3>}
            <article className={active === tool.id ? "all-tool-card active" : "all-tool-card"}>
              <div className="all-tool-card-top"><span>{tool.category}</span><span aria-hidden="true">{tool.kind ? "∑" : "↗"}</span></div>
              <div className="all-tool-card-copy"><h3>{tool.name}</h3><p>{tool.description}</p></div>
              {tool.kind ? (
                <button type="button" className="all-tool-action" onClick={() => setActive(active === tool.id ? null : tool.id)}>{active === tool.id ? "Close calculator" : "Open calculator"} <span aria-hidden="true">→</span></button>
              ) : (
                <a className="all-tool-action" href={tool.target} onClick={(event) => openWorkspace(event, tool.target)}>Open workspace <span aria-hidden="true">→</span></a>
              )}
            </article>
          </div>
        ))}
        {!visible.length && <p className="all-tools-empty">No tools match that search. Try another word or choose “All tools”.</p>}
      </div>

      {current?.kind && (
        <div className="tool-workbench" id="tool-workbench">
          <div className="tool-workbench-head">
            <div><span className="eyebrow">INTERACTIVE CALCULATOR</span><h3>{current.name}</h3></div>
            <button type="button" className="tool-close" onClick={() => setActive(null)} aria-label="Close calculator">×</button>
          </div>

          {(current.id === "fifty-twenty" || current.id === "yearly-overview" || current.id === "income-tracker") && <label>{current.id === "income-tracker" ? "Base monthly take-home income" : "Monthly take-home income"} ({currency})<input type="number" min="0" value={values.income} onChange={(e) => update("income", e.target.value)} placeholder="e.g. 3000" /></label>}
          {current.id === "yearly-overview" && <label>Monthly expenses ({currency})<input type="number" min="0" value={values.essentials} onChange={(e) => update("essentials", e.target.value)} placeholder="e.g. 1800" /></label>}
          {current.id === "income-tracker" && <label>Additional monthly income ({currency})<input type="number" min="0" value={values.additional} onChange={(e) => update("additional", e.target.value)} placeholder="Freelance, bonus, side income…" /></label>}
          {current.id === "emergency-fund" && <>
            <label>Essential monthly expenses ({currency})<input type="number" min="0" value={values.essentials} onChange={(e) => update("essentials", e.target.value)} placeholder="e.g. 1800" /></label>
            <label>Months of cover<input type="number" min="1" max="6" value={values.months} onChange={(e) => update("months", e.target.value)} /></label>
          </>}
          {current.id === "net-worth" && <>
            <label>Total assets ({currency})<input type="number" min="0" value={values.assets} onChange={(e) => update("assets", e.target.value)} placeholder="Cash, savings, investments, property…" /></label>
            <label>Total liabilities ({currency})<input type="number" min="0" value={values.liabilities} onChange={(e) => update("liabilities", e.target.value)} placeholder="Loans, credit cards and other debt…" /></label>
          </>}
          {current.id === "goal-forecast" && <>
            <label>Savings target ({currency})<input type="number" min="0" value={values.target} onChange={(e) => update("target", e.target.value)} /></label>
            <label>Already saved ({currency})<input type="number" min="0" value={values.saved} onChange={(e) => update("saved", e.target.value)} /></label>
            <label>Monthly contribution ({currency})<input type="number" min="0" value={values.contribution} onChange={(e) => update("contribution", e.target.value)} /></label>
          </>}

          {result && <div className="tool-results">{result.map(([label, value]) => <div key={label}><span>{label}</span><strong>{value}</strong></div>)}</div>}
          <p className="tool-calculator-note">Estimate only. Results use the figures entered here and do not move money, connect to a bank or automatically update your saved budget.</p>
        </div>
      )}
    </section>
  );
}
