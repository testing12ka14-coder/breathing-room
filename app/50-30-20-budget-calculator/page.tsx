import type { Metadata } from "next";
import BreadcrumbSchema from "@/components/breadcrumb-schema";
import BudgetRuleCalculator from "@/components/budget-rule-calculator";

const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://m-money-flow.vercel.app"
).replace(/\/$/, "");

export const metadata: Metadata = {
  title: "50/30/20 Budget Calculator | MY MONEY FLOW",
  description:
    "Use this free 50/30/20 budget calculator to plan a monthly budget. Divide take-home income into needs, wants, and savings or extra debt payments.",
  keywords: [
    "50/30/20 budget calculator",
    "50 30 20 calculator",
    "budget calculator",
    "monthly budget calculator",
    "50/30/20 budget rule",
    "budget planner",
    "needs wants savings calculator",
  ],
  alternates: {
    canonical: `${siteUrl}/50-30-20-budget-calculator`,
  },
  openGraph: {
    title: "Free 50/30/20 Budget Calculator | MY MONEY FLOW",
    description:
      "Calculate a monthly 50/30/20 budget from take-home pay, with estimates for needs, wants, and savings or extra debt payments.",
    url: `${siteUrl}/50-30-20-budget-calculator`,
    siteName: "MY MONEY FLOW",
    type: "website",
  },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What is the 50/30/20 budget rule?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The 50/30/20 guideline suggests allocating about 50% of take-home income to needs, 30% to wants, and 20% to savings and extra debt payments.",
      },
    },
    {
      "@type": "Question",
      name: "Should I use gross income or take-home pay?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The traditional 50/30/20 guideline is generally applied to take-home income after taxes and payroll deductions.",
      },
    },
    {
      "@type": "Question",
      name: "What if my essential expenses are more than 50%?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The percentages are a starting point, not a strict requirement. Adjust the categories to reflect housing costs, family needs, local prices, and your income.",
      },
    },
    {
      "@type": "Question",
      name: "Does the calculator save my income?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No. This standalone calculator calculates estimates in your browser and does not send or save the income amount to an account.",
      },
    },
  ],
};

export default function BudgetRuleCalculatorPage() {
  return (
    <>
      <BreadcrumbSchema name="50/30/20 Budget Calculator" path="/50-30-20-budget-calculator" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema).replace(/</g, "\\u003c"),
        }}
      />
      <main className="shell">
        <header className="hero">
          <span className="eyebrow">MY MONEY FLOW · FREE BUDGET TOOL</span>
          <h1>50/30/20 Budget Calculator</h1>
          <p className="sub">
            Build a simple monthly budget from your take-home pay. Estimate
            how much to set aside for essential needs, personal wants, and
            savings or extra debt payments with the 50/30/20 budgeting guideline.
          </p>
          <a className="btn" href="#budget-rule-tool">Calculate my budget</a>
        </header>

        <div id="budget-rule-tool">
          <BudgetRuleCalculator />
        </div>

        <section className="panel">
          <h2>How the 50/30/20 budget rule works</h2>
          <p>
            The 50/30/20 method is a simple way to organize take-home income
            into three broad groups. It can help you make a first draft of a
            monthly plan without tracking every purchase in detail.
          </p>
          <h3>50% for needs</h3>
          <p>
            Needs are essential costs such as housing, basic groceries,
            utilities, required transportation, insurance, and minimum debt
            payments. Focus on the costs you must cover to live and work.
          </p>
          <h3>30% for wants</h3>
          <p>
            Wants are non-essential expenses that make life enjoyable, such as
            streaming services, restaurants, hobbies, entertainment, and
            optional shopping. These are often the easiest costs to review
            when your budget feels tight.
          </p>
          <h3>20% for savings and extra debt payments</h3>
          <p>
            This portion can go toward an emergency fund, savings goals,
            retirement contributions, or payments above required debt
            minimums. Choose priorities that match your circumstances.
          </p>
          <p>
            To turn a savings target into a monthly plan, try the{" "}
            <a href="/savings-goal-calculator">free savings goal calculator</a>.
            It can help estimate the regular contribution needed to reach a
            target by your chosen date.
          </p>
        </section>

        <section className="panel">
          <h2>Example of a 50/30/20 monthly budget</h2>
          <p>
            If your monthly take-home income is 2,000 in your chosen currency,
            the guideline suggests 1,000 for needs, 600 for wants, and 400 for
            savings or extra debt payments. The calculator above updates these
            estimates when you enter a different income.
          </p>
        </section>

        <section className="panel">
          <h2>When should you adjust the 50/30/20 rule?</h2>
          <p>
            A percentage-based budget is not realistic for every household.
            Housing costs, childcare, medical expenses, debt, location, and
            irregular income can change what is practical. If essential costs
            exceed half your take-home pay, start by covering necessities and
            use percentages that you can sustain. A workable budget is more
            useful than a perfect-looking formula.
          </p>
          <p>
            For a more detailed plan, use the{" "}
            <a href="/">MY MONEY FLOW monthly budget planner</a> to enter
            income, expenses, savings, and emergency funds in one place.
          </p>
        </section>

        <section className="panel" aria-labelledby="related-budget-tools">
          <h2 id="related-budget-tools">Explore More Free Budgeting Tools</h2>
          <p>
            Turn your percentage-based budget into a practical monthly plan.
            These free tools can help you organize expenses, track spending,
            and plan debt repayments.
          </p>
          <ul>
            <li>
              <a href="/budget-planner">Monthly budget planner</a> — organize
              income, bills, savings, and regular expenses in one place.
            </li>
            <li>
              <a href="/expense-tracker">Expense tracker</a> — record purchases
              and review spending by category.
            </li>
            <li>
              <a href="/debt-payoff-calculator">Debt payoff calculator</a> —
              estimate a repayment timeline using your balance, APR, and payment.
            </li>
            <li>
              <a href="/emergency-fund-calculator">Emergency fund calculator</a> — estimate a cash reserve based on essential expenses.
            </li>
          </ul>
        </section>

        <section className="panel" aria-labelledby="budget-rule-guide">
          <h2 id="budget-rule-guide">Read the 50/30/20 Budget Rule Guide</h2>
          <p>
            The percentage split is a starting point, not a rule every household
            can follow. Read when to adjust the method and how to apply it to
            take-home income.
          </p>
          <a href="/blog/50-30-20-budget-rule-explained">
            How the 50/30/20 budget rule works and when to adjust it
          </a>
        </section>

        <section className="panel">
          <h2>Frequently asked questions</h2>
          <h3>What is the 50/30/20 budget rule?</h3>
          <p>
            It is a budgeting guideline that divides take-home income into
            needs (50%), wants (30%), and savings or extra debt payments (20%).
          </p>
          <h3>Should I use gross income or take-home pay?</h3>
          <p>
            Use take-home pay: the amount available after taxes and payroll
            deductions.
          </p>
          <h3>What if my needs cost more than 50%?</h3>
          <p>
            Adjust the percentages. The guideline is flexible and should
            reflect your actual essential costs and financial situation.
          </p>
          <h3>Does this calculator save my income?</h3>
          <p>
            No. The calculator works in your browser and does not save or
            transmit the amount you enter.
          </p>
        </section>
        <p className="sub">
          <a href="/">Back to MY MONEY FLOW Budget Planner</a>
        </p>
      </main>
    </>
  );
}
