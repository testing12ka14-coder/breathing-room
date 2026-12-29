import type { Metadata } from "next";
import BreadcrumbSchema from "@/components/breadcrumb-schema";
import EmergencyFundCalculator from "@/components/emergency-fund-calculator";

const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://m-money-flow.vercel.app"
).replace(/\/$/, "");

export const metadata: Metadata = {
  title: "Emergency Fund Calculator | MY MONEY FLOW",
  description:
    "Estimate an emergency savings target from essential expenses, current savings and your timeline with this free emergency fund calculator.",
  keywords: [
    "emergency fund calculator",
    "emergency savings calculator",
    "how much emergency fund do I need",
    "emergency fund savings goal",
    "monthly emergency savings",
    "three month emergency fund",
    "six month emergency fund",
    "essential expenses calculator",
  ],
  alternates: { canonical: `${siteUrl}/emergency-fund-calculator` },
  openGraph: {
    title: "Free Emergency Fund Calculator | MY MONEY FLOW",
    description:
      "Estimate an emergency savings target, see the gap after current savings and calculate a monthly amount for your timeline.",
    url: `${siteUrl}/emergency-fund-calculator`,
    siteName: "MY MONEY FLOW",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Emergency Fund Calculator | MY MONEY FLOW",
    description:
      "Estimate an emergency savings target and a practical monthly savings plan.",
  },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "How much should an emergency fund cover?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Three to six months of essential expenses is a common planning range, not a universal rule. Your target can depend on income stability, household responsibilities, health needs, fixed costs and access to other support.",
      },
    },
    {
      "@type": "Question",
      name: "What expenses should I include in an emergency fund?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Include essential costs you would need to keep paying during a disruption, such as housing, basic utilities, groceries, essential transport, insurance, healthcare and minimum debt payments. Exclude optional spending when estimating a bare-bones monthly amount.",
      },
    },
    {
      "@type": "Question",
      name: "How do I calculate how much to save each month?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Multiply essential monthly expenses by the number of months in your target, subtract current emergency savings, then divide the remaining gap by the number of months in your savings timeline.",
      },
    },
    {
      "@type": "Question",
      name: "Should I save one month of expenses before aiming for six months?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "A smaller first milestone can make the goal more manageable. You can build an initial buffer and increase it over time as your budget and circumstances allow.",
      },
    },
    {
      "@type": "Question",
      name: "Does this emergency fund calculator connect to my bank?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No. The calculator does not connect to a bank. The figures entered into this calculator are processed in your browser and are not submitted to a bank account.",
      },
    },
  ],
};

export default function EmergencyFundCalculatorPage() {
  return (
    <main className="shell">
      <BreadcrumbSchema name="Emergency Fund Calculator" path="/emergency-fund-calculator" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema).replace(/</g, "\\u003c"),
        }}
      />
      <header className="hero">
        <span className="eyebrow">MY MONEY FLOW · FREE SAVINGS TOOL</span>
        <h1>Free Emergency Fund Calculator</h1>
        <p className="sub">
          Find an emergency savings target based on the essential costs you need to cover.
          Enter your current savings and timeline to estimate the monthly amount that could
          help you build a financial buffer.
        </p>
        <a className="btn" href="#emergency-fund-tool">Calculate my emergency fund</a>
      </header>

      <div id="emergency-fund-tool">
        <EmergencyFundCalculator />
      </div>

      <section className="panel">
        <h2>What is an emergency fund?</h2>
        <p>
          An emergency fund is money set aside for unexpected costs or a temporary loss of income.
          It may help cover essential bills without relying immediately on new borrowing. Common
          reasons to use it include an unexpected repair, urgent travel, a medical expense or a gap
          between jobs. Keep emergency savings separate from money set aside for planned purchases.
        </p>

        <h2>How much emergency fund do you need?</h2>
        <p>
          A common starting point is one month of essential expenses, with a longer-term target of
          three to six months often used as a planning guideline. It is not a one-size-fits-all rule.
          A household with variable income, dependants or higher fixed costs may prefer a larger
          buffer, while someone else may need to build toward the goal gradually.
        </p>
        <ul>
          <li><strong>Starter buffer:</strong> a first milestone that can help with smaller unexpected costs.</li>
          <li><strong>One month:</strong> a simple initial target based on essential spending.</li>
          <li><strong>Three months:</strong> a commonly used medium-term planning goal.</li>
          <li><strong>Six months or more:</strong> a possible longer buffer when income or expenses are less predictable.</li>
        </ul>

        <h2>What counts as essential monthly expenses?</h2>
        <p>
          Estimate the amount you would need to keep your household functioning during a disruption.
          Include rent or mortgage payments, basic utilities, groceries, essential transport, health
          costs, insurance and minimum debt payments. Optional subscriptions, dining out and nonessential
          shopping usually do not belong in a bare-bones emergency budget.
        </p>

        <h2>How the emergency fund calculator works</h2>
        <ol>
          <li>Add your essential monthly expenses.</li>
          <li>Choose how many months of expenses you want your emergency fund to cover.</li>
          <li>Enter the amount already saved specifically for emergencies.</li>
          <li>Choose how many months you want to take to reach the target.</li>
          <li>Review the target, remaining gap, progress and suggested monthly contribution.</li>
        </ol>
        <p>
          For example, if essential expenses are 2,000 in your selected currency and your target is
          three months, the target is 6,000. If you already have 1,500 saved, the remaining gap is
          4,500. A 12-month plan would require about 375 per month, assuming expenses do not change.
        </p>

        <h2>Ways to build an emergency fund steadily</h2>
        <ul>
          <li>Set a small automatic transfer after each payday if your bank supports it.</li>
          <li>Use a separate savings space so emergency money is easier to distinguish from spending money.</li>
          <li>Start with an amount you can repeat, then increase it when your budget allows.</li>
          <li>Put occasional extra income toward the fund without relying on it for the regular plan.</li>
          <li>Review the target after a change in rent, household size, income or essential costs.</li>
        </ul>
      </section>

      <section className="panel">
        <h2>Build an emergency fund into your monthly budget</h2>
        <p>
          A savings target is easier to maintain when it appears in your monthly plan. Use our{" "}
          <a href="/budget-planner">free monthly budget planner</a> to compare income, bills,
          expenses and savings. You can also use the{" "}
          <a href="/savings-goal-calculator">savings goal calculator</a> to plan another goal,
          or the <a href="/50-30-20-budget-calculator">50/30/20 calculator</a> to review one
          possible way to divide take-home income.
        </p>
      </section>

      <section className="panel" aria-labelledby="emergency-fund-guide">
        <h2 id="emergency-fund-guide">Read the Emergency Fund Planning Guide</h2>
        <p>
          Learn how to choose a starting target, estimate essential expenses,
          and adjust a cash buffer as your income and responsibilities change.
        </p>
        <a href="/blog/how-much-emergency-fund-do-you-need">
          How much emergency fund do you need?
        </a>
      </section>

      <section className="panel">
        <h2>Frequently asked questions</h2>
        <h3>How much should an emergency fund cover?</h3>
        <p>Three to six months of essential expenses is a common planning range. Your income stability and responsibilities can affect the amount that makes sense.</p>
        <h3>What expenses should I include?</h3>
        <p>Include essential housing, utilities, groceries, transport, healthcare, insurance and minimum debt payments.</p>
        <h3>Should I start with a smaller emergency fund?</h3>
        <p>Yes. A smaller first milestone can be more manageable. You can build toward a larger buffer over time.</p>
        <h3>Does this calculator save my information?</h3>
        <p>No. It does not connect to your bank or submit the figures you enter to a bank account.</p>
      </section>
      <p className="sub"><a href="/">Back to MY MONEY FLOW</a></p>
    </main>
  );
}
