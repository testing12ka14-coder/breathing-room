import type { Metadata } from "next";
import DebtPayoffPage from "@/components/debt-payoff-page";

const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://m-money-flow.vercel.app"
).replace(/\/$/, "");

export const metadata: Metadata = {
  title: "Free Debt Payoff Calculator | Estimate Your Debt-Free Date | MY MONEY FLOW",
  description:
    "Use the free debt payoff calculator from MY MONEY FLOW to estimate how many months it may take to repay a debt using your balance, APR, and monthly payment.",
  alternates: {
    canonical: `${siteUrl}/debt-payoff-calculator`,
  },
  openGraph: {
    title: "Free Debt Payoff Calculator | MY MONEY FLOW",
    description:
      "Estimate your debt payoff timeline using your current balance, annual interest rate, and planned monthly payment.",
    url: `${siteUrl}/debt-payoff-calculator`,
    siteName: "MY MONEY FLOW",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Free Debt Payoff Calculator | MY MONEY FLOW",
    description:
      "Estimate how long it may take to pay off a debt with a free debt payoff planner.",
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
