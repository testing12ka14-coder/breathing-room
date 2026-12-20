import type { Metadata } from "next";
import EmergencyFundCalculator from "@/components/emergency-fund-calculator";

const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://m-money-flow.vercel.app"
).replace(/\/$/, "");

export const metadata: Metadata = {
  title: "Emergency Fund Calculator | Estimate Your Savings Target | MY MONEY FLOW",
  description:
    "Use this free emergency fund calculator to estimate a savings target based on essential monthly expenses, current savings, and your preferred timeline.",
  alternates: { canonical: `${siteUrl}/emergency-fund-calculator` },
  openGraph: {
    title: "Free Emergency Fund Calculator | MY MONEY FLOW",
    description:
      "Estimate an emergency savings target and a monthly contribution using your essential expenses and current savings.",
    url: `${siteUrl}/emergency-fund-calculator`,
    siteName: "MY MONEY FLOW",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Emergency Fund Calculator | MY MONEY FLOW",
    description: "Estimate an emergency savings target with a free online calculator.",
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
        text: "A common planning range is three to six months of essential expenses, but the right amount depends on income stability, household responsibilities, health needs, and access to other support. Some people may choose a smaller first milestone.",
      },
    },
    {
      "@type": "Question",
      name: "What expenses should I include?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Start with costs you would need to keep paying during a disruption, such as housing, basic utilities, groceries, essential transport, insurance, healthcare, and minimum debt payments.",
      },
    },
    {
      "@type": "Question",
      name: "Does the calculator save or send my financial information?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No. The calculator works in your browser and does not connect to a bank or submit the figures you enter to an account.",
      },
    },
  ],
};

export default function EmergencyFundCalculatorPage() {
  return (
    <main className="shell">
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
          Estimate how much you may want to set aside for unexpected costs. Use your essential monthly
          expenses, current savings, and a target timeline to build a practical emergency fund plan.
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
          It can help cover essential bills without relying immediately on new borrowing. Keep the
          amount realistic for your circumstances and review it when your household costs change.
        </p>
        <h2>How to estimate an emergency fund target</h2>
        <ol>
          <li>List essential monthly costs, including housing, utilities, groceries, transport, healthcare, insurance, and minimum debt payments.</li>
          <li>Choose an initial target, such as one month of essential expenses, then consider building toward a longer buffer.</li>
          <li>Subtract money already set aside specifically for emergencies.</li>
          <li>Choose a realistic timeline and divide the remaining gap into manageable monthly contributions.</li>
          <li>Review the plan when your income, expenses, or responsibilities change.</li>
        </ol>
        <h2>Is three to six months always necessary?</h2>
        <p>
          Three to six months of essential expenses is a common rule of thumb, not a universal requirement.
          Someone with stable income and low fixed costs may choose a different target from a freelancer,
          a single-income household, or someone supporting dependants. Start with an achievable milestone
          rather than delaying because a larger target feels out of reach.
        </p>
      </section>

      <section className="panel">
        <h2>Build an emergency fund into your monthly budget</h2>
        <p>
          A savings target is easier to maintain when it appears in your monthly plan. Use the
          <a href="/budget-planner"> free monthly budget planner</a> to compare income, bills, expenses,
          and savings. You can also use the <a href="/savings-goal-calculator">savings goal calculator</a>
          {" "}to track a separate goal and the <a href="/50-30-20-budget-calculator">50/30/20 calculator</a>
          {" "}to review one possible way to divide take-home income.
        </p>
      </section>

      <section className="panel">
        <h2>Frequently asked questions</h2>
        <h3>How much should an emergency fund cover?</h3>
        <p>A common planning range is three to six months of essential expenses, but your target should reflect your own circumstances.</p>
        <h3>What expenses should I include?</h3>
        <p>Include essential housing, utilities, groceries, transport, healthcare, insurance, and minimum debt payments.</p>
        <h3>Does this calculator save my information?</h3>
        <p>No. The calculator works in your browser and does not connect to your bank.</p>
      </section>
      <p className="sub"><a href="/">Back to MY MONEY FLOW</a></p>
    </main>
  );
}
