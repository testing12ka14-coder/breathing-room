import BudgetApp from "@/components/budget-app";

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "How do I create a monthly budget?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Add your monthly income, enter your expenses and spending categories, and compare your planned budget with your available money.",
      },
    },
    {
      "@type": "Question",
      name: "How much should I save for an emergency fund?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "A common goal is to build an emergency fund covering three to six months of essential expenses. Start with an amount that fits your situation.",
      },
    },
    {
      "@type": "Question",
      name: "Can I create a budget with variable income?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Estimate your income conservatively, prioritize essential expenses, and adjust your budget when your actual income changes.",
      },
    },
    {
      "@type": "Question",
      name: "Does MY MONEY FLOW connect to my bank?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No. MY MONEY FLOW uses information you enter manually and does not automatically connect to bank accounts or import transactions.",
      },
    },
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema).replace(/</g, "\\u003c"),
        }}
      />

      <BudgetApp />

      <section className="shell panel">
        <h2>Free Monthly Budget Planner Guide</h2>
        <p className="sub">
          Learn how to plan your income, organize essential and flexible
          expenses, budget with changing income, and decide what to do next.
          Read our practical guide to making a monthly budget.
        </p>
        <a className="btn" href="/budget-planner">
          Read the Free Budget Planning Guide
        </a>
      </section>

      <section className="shell panel">
        <h2>Track Your Expenses with MY MONEY FLOW</h2>
        <p className="sub">
          Want to understand where your money goes? Use our free expense
          tracker to record daily purchases, organize spending by category,
          and review your monthly totals.
        </p>
        <a className="btn" href="/expense-tracker">
          Open Free Expense Tracker
        </a>
      </section>

      <section className="shell panel">
        <h2>Try the 50/30/20 Budget Calculator</h2>
        <p className="sub">
          Split your take-home income into needs, wants, and savings with a
          simple 50/30/20 budget calculator.
        </p>
        <a className="btn" href="/50-30-20-budget-calculator">
          Open 50/30/20 Budget Calculator
        </a>
      </section>

      <section className="shell panel">
        <h2>Plan and Track Your Savings Goals</h2>
        <p className="sub">
          Set savings targets, track how much you have saved, and organize
          your financial goals with our free savings goal calculator.
        </p>
        <a className="btn" href="/savings-goal-calculator">
          Open Free Savings Goal Calculator
        </a>
      </section>

      <section className="shell panel">
        <h2>Estimate Your Debt Payoff Timeline</h2>
        <p className="sub">
          Enter a debt balance, APR, and planned monthly payment to estimate
          how long repayment may take with the free debt payoff calculator.
        </p>
        <a className="btn" href="/debt-payoff-calculator">
          Open Free Debt Payoff Calculator
        </a>
      </section>
    </>
  );
}
