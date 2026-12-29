import type { Metadata } from "next";
import BreadcrumbSchema from "@/components/breadcrumb-schema";
import CalculatorTool from "@/components/calculator-tool";

const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://m-money-flow.vercel.app"
).replace(/\/$/, "");

export const metadata: Metadata = {
  title: "Free Loan Payoff Calculator | MY MONEY FLOW",
  description:
    "Estimate your scheduled loan payment and see how extra monthly payments may shorten the term and reduce total interest.",
  alternates: { canonical: `${siteUrl}/loan-payoff-calculator` },
  openGraph: {
    title: "Free Loan Payoff Calculator | MY MONEY FLOW",
    description:
      "Enter loan amount, APR and term to estimate payments and the effect of paying extra each month.",
    url: `${siteUrl}/loan-payoff-calculator`,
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
      name: "Does paying extra on a loan save interest?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Usually yes, if extra payments reduce principal and there is no prepayment penalty. Check your loan agreement for prepayment terms.",
      },
    },
    {
      "@type": "Question",
      name: "Is this loan payoff estimate exact?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No. It assumes a fixed rate and monthly payments and does not include fees, insurance, taxes or lender-specific rules.",
      },
    },
  ],
};

export default function LoanPayoffCalculatorRoute() {
  return (
    <main className="shell">
      <BreadcrumbSchema name="Loan Payoff Calculator" path="/loan-payoff-calculator" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema).replace(/</g, "\\u003c"),
        }}
      />
      <header className="hero">
        <span className="eyebrow">MY MONEY FLOW · FREE LOAN TOOL</span>
        <h1>Free Loan Payoff Calculator</h1>
        <p className="sub">
          Estimate your scheduled monthly payment, then see how an extra
          monthly amount may shorten the loan and cut interest.
        </p>
      </header>
      <section className="panel">
        <h2>Estimate Your Loan Payoff</h2>
        <CalculatorTool kind="loan" />
      </section>
      <section className="panel">
        <h2>Before You Pay Extra</h2>
        <p>
          Extra payments usually save the most interest early in a loan, when
          the balance is highest. Check for prepayment penalties first, and
          keep an emergency buffer so extra payments do not leave you short
          for essential bills.
        </p>
        <p className="sub">
          Compare other balances with the{" "}
          <a href="/debt-payoff-calculator">debt payoff calculator</a> and
          plan cash flow in the <a href="/budget-planner">budget planner</a>.
        </p>
      </section>
      <section className="panel">
        <h2>Frequently Asked Questions</h2>
        <h3>Does paying extra save interest?</h3>
        <p>
          Usually yes, if extra payments reduce principal and there is no
          prepayment penalty. Check your loan agreement.
        </p>
        <h3>Is this estimate exact?</h3>
        <p>
          No. Fees, insurance, taxes and lender rules are not included. Ask
          your lender for an exact payoff figure.
        </p>
      </section>
      <p className="sub">
        <a href="/">Back to MY MONEY FLOW Budget Planner</a>
      </p>
    </main>
  );
}
