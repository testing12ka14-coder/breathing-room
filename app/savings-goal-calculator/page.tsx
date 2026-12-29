import type { Metadata } from "next";
import BreadcrumbSchema from "@/components/breadcrumb-schema";
import SavingsGoalPage from "@/components/savings-goal-page";

const siteUrl =
  (process.env.NEXT_PUBLIC_SITE_URL || "https://m-money-flow.vercel.app").replace(
    /\/$/,
    ""
  );

export const metadata: Metadata = {
  title: "Free Savings Calculator & Goal Planner | MY MONEY FLOW",
  description:
    "Use this free savings calculator to estimate monthly deposits, track savings goals, and see how long it may take to reach your target with MY MONEY FLOW.",
  keywords: [
    "savings calculator",
    "savings goal calculator",
    "monthly savings calculator",
    "how much should I save each month",
    "savings planner",
    "savings goal tracker",
  ],
  alternates: {
    canonical: `${siteUrl}/savings-goal-calculator`,
  },
  openGraph: {
    title: "Free Savings Calculator & Goal Planner | MY MONEY FLOW",
    description:
      "Calculate a monthly savings target, estimate your timeline, and track progress toward your financial goals with free MY MONEY FLOW tools.",
    url: `${siteUrl}/savings-goal-calculator`,
    siteName: "MY MONEY FLOW",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Free Savings Calculator & Goal Planner | MY MONEY FLOW",
    description:
      "Estimate monthly savings, plan a target date, and track your savings goals for free.",
  },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Is this savings calculator free?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. MY MONEY FLOW provides a free savings calculator and goal tracker.",
      },
    },
    {
      "@type": "Question",
      name: "How do I calculate how much to save each month?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Subtract your current savings from your target, then divide the remaining amount by the number of months until your target date. The MY MONEY FLOW calculator performs this estimate using the figures you enter.",
      },
    },
    {
      "@type": "Question",
      name: "Can I create multiple savings goals?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. You can create and track multiple savings goals, each with its own target amount, saved amount, monthly contribution, and deadline.",
      },
    },
    {
      "@type": "Question",
      name: "Does this savings calculator include interest?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No. The estimates assume regular deposits and do not include interest, investment returns, fees, or changing deposit amounts.",
      },
    },
    {
      "@type": "Question",
      name: "Does the savings calculator connect to my bank?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No. You enter and update your savings information manually. The tool does not automatically access bank accounts.",
      },
    },
  ],
};

export default function SavingsGoalCalculatorRoute() {
  return (
    <>
      <BreadcrumbSchema name="Savings Goal Calculator" path="/savings-goal-calculator" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema).replace(/</g, "\\u003c"),
        }}
      />
      <SavingsGoalPage />
    </>
  );
}
