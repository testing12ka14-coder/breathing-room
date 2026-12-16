
import type { Metadata } from "next";
import SavingsGoalPage from "@/components/savings-goal-page";

const siteUrl =
  (process.env.NEXT_PUBLIC_SITE_URL || "https://m-money-flow.vercel.app").replace(
    /\/$/,
    ""
  );

export const metadata: Metadata = {
  title: "Free Savings Goal Calculator | Plan and Track Savings | MY MONEY FLOW",
  description:
    "Plan your savings with the free MY MONEY FLOW savings goal calculator. Set financial targets, track your progress, and organize multiple savings goals.",
  alternates: {
    canonical: `${siteUrl}/savings-goal-calculator`,
  },
  openGraph: {
    title: "Free Savings Goal Calculator | MY MONEY FLOW",
    description:
      "Set savings targets, track your progress, and build better money habits with our free savings planner.",
    url: `${siteUrl}/savings-goal-calculator`,
    siteName: "MY MONEY FLOW",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Free Savings Goal Calculator | MY MONEY FLOW",
    description:
      "Plan savings targets and track your financial goals with our free savings planner.",
  },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Is the MY MONEY FLOW savings goal calculator free?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. MY MONEY FLOW provides a free savings goal planning tool.",
      },
    },
    {
      "@type": "Question",
      name: "Can I create multiple savings goals?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. You can create and track multiple savings goals, each with its own target amount, saved amount, and deadline.",
      },
    },
    {
      "@type": "Question",
      name: "Can I change my savings target later?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. You can update your goal details as your financial plans change.",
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
