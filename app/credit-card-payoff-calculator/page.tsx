import type { Metadata } from "next";
import BreadcrumbSchema from "@/components/breadcrumb-schema";
import CalculatorTool from "@/components/calculator-tool";

const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://m-money-flow.vercel.app"
).replace(/\/$/, "");

export const metadata: Metadata = {
  title: "Free Credit Card Payoff Calculator | MY MONEY FLOW",
  description:
    "Estimate how long it may take to pay off a credit card balance and how much interest you may pay, based on your balance, APR and monthly payment.",
  alternates: { canonical: `${siteUrl}/credit-card-payoff-calculator` },
  openGraph: {
    title: "Free Credit Card Payoff Calculator | MY MONEY FLOW",
    description:
      "Enter your card balance, APR and monthly payment to estimate your payoff timeline and interest cost.",
    url: `${siteUrl}/credit-card-payoff-calculator`,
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
      name: "Why does paying only the minimum take so long?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Minimum payments are usually a small percentage of the balance, so much of each payment goes to interest and the balance falls slowly.",
      },
    },
    {
      "@type": "Question",
      name: "Is this credit card payoff estimate exact?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No. It assumes a fixed payment and monthly interest. Daily interest, fees, new purchases and rate changes can change the actual payoff date.",
      },
    },
  ],
};

export default function CreditCardPayoffCalculatorRoute() {
  return (
    <main className="shell">
      <BreadcrumbSchema name="Credit Card Payoff Calculator" path="/credit-card-payoff-calculator" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema).replace(/</g, "\\u003c"),
        }}
      />
      <header className="hero">
        <span className="eyebrow">MY MONEY FLOW · FREE DEBT TOOL</span>
        <h1>Free Credit Card Payoff Calculator</h1>
        <p className="sub">
          Estimate how many months it may take to clear a card balance, and
          how much interest that path may cost.
        </p>
      </header>
      <section className="panel">
        <h2>Estimate Your Card Payoff</h2>
        <CalculatorTool kind="credit-card" />
      </section>
      <section className="panel">
        <h2>How to Pay a Card Off Faster</h2>
        <p>
          A fixed monthly payment above the minimum usually clears a balance
          much sooner, because more of each payment reduces principal instead
          of interest. Try increasing the payment above and watch the months
          and interest change.
        </p>
        <p className="sub">
          Have several balances? Compare repayment order with the{" "}
          <a href="/debt-payoff-calculator">debt payoff calculator</a>, then
          fit payments into your <a href="/budget-planner">budget planner</a>.
        </p>
      </section>
      <section className="panel">
        <h2>Frequently Asked Questions</h2>
        <h3>Why does paying only the minimum take so long?</h3>
        <p>
          Minimum payments are usually a small percentage of the balance, so
          much of each payment goes to interest and the balance falls slowly.
        </p>
        <h3>Is this estimate exact?</h3>
        <p>
          No. Daily interest, fees, new purchases and rate changes can change
          the actual payoff date. Check your statement for exact figures.
        </p>
      </section>
      <p className="sub">
        <a href="/">Back to MY MONEY FLOW Budget Planner</a>
      </p>
    </main>
  );
}
