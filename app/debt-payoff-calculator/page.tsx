import type { Metadata } from "next";
import BreadcrumbSchema from "@/components/breadcrumb-schema";
import DebtPayoffPage from "@/components/debt-payoff-page";

const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://m-money-flow.vercel.app"
).replace(/\/$/, "");

export const metadata: Metadata = {
  title: "Free Debt Payoff Calculator & Debt Planner | MY MONEY FLOW",
  description:
    "Estimate your debt-free date with this free debt payoff calculator. Enter your balance, APR and monthly payment to plan repayments.",
  keywords: [
    "debt payoff calculator",
    "debt repayment calculator",
    "debt payoff planner",
    "credit card payoff calculator",
    "loan payoff calculator",
    "how long to pay off debt",
    "debt repayment plan",
    "debt snowball vs avalanche",
  ],
  alternates: {
    canonical: `${siteUrl}/debt-payoff-calculator`,
  },
  openGraph: {
    title: "Free Debt Payoff Calculator & Debt Planner | MY MONEY FLOW",
    description:
      "Estimate a debt repayment timeline using your balance, annual interest rate, and planned monthly payment. Track multiple debts with MY MONEY FLOW.",
    url: `${siteUrl}/debt-payoff-calculator`,
    siteName: "MY MONEY FLOW",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Free Debt Payoff Calculator | MY MONEY FLOW",
    description:
      "Estimate how long debt repayment may take with a free debt payoff calculator and planner.",
  },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "How does a debt payoff calculator work?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "It uses your current debt balance, annual percentage rate, and planned fixed monthly payment to estimate the number of months needed to repay the balance.",
      },
    },
    {
      "@type": "Question",
      name: "What is APR?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "APR is the annual percentage rate used to express the yearly cost of borrowing. The calculator converts the entered APR into an estimated monthly interest rate.",
      },
    },
    {
      "@type": "Question",
      name: "What if my monthly payment does not cover the interest?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The calculator will indicate that the payment may not cover monthly interest. Consider reviewing the payment amount and checking the exact figures with your lender.",
      },
    },
    {
      "@type": "Question",
      name: "What is the difference between the debt snowball and debt avalanche methods?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The debt snowball method prioritizes the smallest balance first, while the debt avalanche method prioritizes the highest interest rate first. Both approaches generally keep required minimum payments current on other debts; the preferred approach depends on your priorities and circumstances.",
      },
    },
    {
      "@type": "Question",
      name: "Is the debt payoff estimate exact?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No. It is an estimate based on a fixed payment and monthly interest. Lender fees, payment timing, rate changes, and other terms can change the actual payoff date.",
      },
    },
    {
      "@type": "Question",
      name: "Does MY MONEY FLOW connect to my lender?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No. You enter debt information manually. MY MONEY FLOW does not connect to lenders or make payments.",
      },
    },
  ],
};

export default function DebtPayoffCalculatorRoute() {
  return (
    <>
      <BreadcrumbSchema name="Debt Payoff Calculator" path="/debt-payoff-calculator" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema).replace(/</g, "\\u003c"),
        }}
      />
      <DebtPayoffPage />
    </>
  );
}
