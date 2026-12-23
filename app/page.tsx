import BudgetApp from "@/components/budget-app";

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "How do I make a monthly budget?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Start with take-home income. List essential bills and everyday costs, add a realistic savings amount, then compare the total with your income. Adjust flexible spending until the plan is workable. Review it when your circumstances change.",
      },
    },
    {
      "@type": "Question",
      name: "How much should I keep in an emergency fund?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "There is no single right number for every household. A common planning milestone is to build toward several months of essential expenses, starting with an amount that feels achievable. The right target depends on income stability, dependants, health needs and access to support.",
      },
    },
    {
      "@type": "Question",
      name: "How can I track where my money goes?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Record purchases as they happen, use consistent categories and review totals at the end of each week or month. MY MONEY FLOW's spending log groups entries by category for the current month.",
      },
    },
    {
      "@type": "Question",
      name: "How can I pay off debt faster?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "List each balance, interest rate and required payment. Keep required payments current, then compare strategies such as paying extra toward the highest-rate balance or the smallest balance. Check fees and terms with each lender before changing payments.",
      },
    },
    {
      "@type": "Question",
      name: "Can I use a budget when my income changes every month?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Build your plan around a conservative estimate of income you can reasonably rely on. Prioritize essentials and minimum payments first, then assign extra income to a buffer, upcoming irregular bills or goals when it arrives.",
      },
    },
    {
      "@type": "Question",
      name: "Does MY MONEY FLOW connect to my bank?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No. MY MONEY FLOW uses figures and transactions you enter manually. It does not access bank accounts or initiate payments. Guest budget and toolkit information is stored in your browser. When you sign in, supported budget and financial toolkit information can sync to your account.",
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
        <h2>Practical Money Guides</h2>
        <p className="sub">Read clear, practical guides to monthly budgeting, the 50/30/20 rule, emergency savings, debt payoff methods and everyday spending. Each guide explains the trade-offs and links to a free tool you can use with your own figures.</p>
        <a className="btn" href="/blog">Explore the MY MONEY FLOW Money Guides</a>
        <nav aria-label="Popular money guides">
          <ul>
            <li><a href="/blog/how-to-make-a-monthly-budget">How to make a monthly budget</a></li>
            <li><a href="/blog/50-30-20-budget-rule-explained">The 50/30/20 budget rule explained</a></li>
            <li><a href="/blog/how-much-emergency-fund-do-you-need">How much emergency fund do you need?</a></li>
            <li><a href="/blog/debt-snowball-vs-debt-avalanche">Debt snowball vs. debt avalanche</a></li>
            <li><a href="/blog/how-to-track-expenses-and-stop-overspending">How to track expenses and stop overspending</a></li>
          </ul>
        </nav>
      </section>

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
        <h2>Build an Emergency Fund</h2>
        <p className="sub">
          Estimate an emergency savings target from essential monthly expenses, current savings, and a timeline that fits your circumstances.
        </p>
        <a className="btn" href="/emergency-fund-calculator">
          Open Emergency Fund Calculator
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
