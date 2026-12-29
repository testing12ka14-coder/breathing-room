import type { Metadata } from "next";
import BreadcrumbSchema from "@/components/breadcrumb-schema";
import CalculatorTool from "@/components/calculator-tool";

const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://m-money-flow.vercel.app"
).replace(/\/$/, "");

export const metadata: Metadata = {
  title: "Free Compound Interest Calculator | MY MONEY FLOW",
  description:
    "Estimate how savings can grow with compound interest. Enter a starting amount, monthly contribution, rate and years to see estimated future value.",
  alternates: { canonical: `${siteUrl}/compound-interest-calculator` },
  openGraph: {
    title: "Free Compound Interest Calculator | MY MONEY FLOW",
    description:
      "See how a starting amount plus monthly contributions may grow over time with compound interest.",
    url: `${siteUrl}/compound-interest-calculator`,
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
      name: "What is compound interest?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Compound interest is interest earned on both your original amount and the interest already added, so growth can build on itself over time.",
      },
    },
    {
      "@type": "Question",
      name: "Is the compound interest estimate guaranteed?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No. It assumes a fixed rate and regular monthly contributions. Real returns vary, and fees and taxes are not included.",
      },
    },
  ],
};

export default function CompoundInterestCalculatorRoute() {
  return (
    <main className="shell">
      <BreadcrumbSchema name="Compound Interest Calculator" path="/compound-interest-calculator" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema).replace(/</g, "\\u003c"),
        }}
      />
      <header className="hero">
        <span className="eyebrow">MY MONEY FLOW · FREE SAVINGS TOOL</span>
        <h1>Free Compound Interest Calculator</h1>
        <p className="sub">
          See how a starting amount plus steady monthly contributions may grow
          over time when interest is added every month.
        </p>
      </header>
      <section className="panel">
        <h2>Estimate Your Future Value</h2>
        <CalculatorTool kind="compound" />
      </section>
      <section className="panel">
        <h2>How Compound Interest Works</h2>
        <p>
          With compound interest, each month&apos;s interest is calculated on
          your balance including earlier interest. Starting earlier and
          contributing consistently usually matters more than finding a
          slightly higher rate, because time gives compounding more periods
          to work.
        </p>
        <p className="sub">
          Planning a specific target? Use the{" "}
          <a href="/savings-goal-calculator">savings goal calculator</a> or
          build your cash buffer with the{" "}
          <a href="/emergency-fund-calculator">emergency fund calculator</a>.
          Then fit the monthly contribution into your{" "}
          <a href="/budget-planner">monthly budget planner</a>.
        </p>
      </section>
      <section className="panel">
        <h2>Frequently Asked Questions</h2>
        <h3>What is compound interest?</h3>
        <p>
          Interest earned on both your original amount and interest already
          added, so growth can build on itself over time.
        </p>
        <h3>Is this estimate guaranteed?</h3>
        <p>
          No. It assumes a fixed rate and regular contributions. Real returns
          vary, and fees and taxes are not included.
        </p>
      </section>
      <p className="sub">
        <a href="/">Back to MY MONEY FLOW Budget Planner</a>
      </p>
    </main>
  );
}
