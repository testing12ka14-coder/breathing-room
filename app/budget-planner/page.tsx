import type { Metadata } from "next";
import BudgetPlannerGuide from "@/components/budget-planner-guide";

const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://m-money-flow.vercel.app"
).replace(/\/$/, "");

export const metadata: Metadata = {
  title: "Free Monthly Budget Planner & Guide | MY MONEY FLOW",
  description:
    "Use this free monthly budget planner guide to organize take-home income, bills, everyday expenses, debt payments, and savings. Build a practical budget with MY MONEY FLOW.",
  alternates: {
    canonical: `${siteUrl}/budget-planner`,
  },
  openGraph: {
    title: "Free Monthly Budget Planner | MY MONEY FLOW",
    description:
      "Plan monthly income, expenses, bills, debt payments, and savings with practical budgeting guidance and free money tools.",
    url: `${siteUrl}/budget-planner`,
    siteName: "MY MONEY FLOW",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Free Budget Planner | MY MONEY FLOW",
    description:
      "Build a practical monthly budget and organize your money with free planning tools.",
  },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Is this budget planner free?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. You can use the MY MONEY FLOW budget planner and its listed planning tools for free.",
      },
    },
    {
      "@type": "Question",
      name: "Do I need to create an account?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "You can start without an account. Guest budget information is stored in your browser. An account is available for supported cloud saving and syncing.",
      },
    },
    {
      "@type": "Question",
      name: "Does the budget planner connect to my bank?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No. You enter your income and expenses manually. The planner does not automatically access bank accounts or import transactions.",
      },
    },
    {
      "@type": "Question",
      name: "What if I have more expenses than income?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Review essential costs first, check for expenses you can reduce or pause, and make sure required payments are included. If you cannot meet essential bills or debt payments, consider contacting a reputable local support or debt-advice service.",
      },
    },
    {
      "@type": "Question",
      name: "How often should I update my budget?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Review it at least once a month and whenever your income, bills, household situation, or financial priorities change.",
      },
    },
  ],
};

export default function BudgetPlannerRoute() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema).replace(/</g, "\\u003c"),
        }}
      />
      <BudgetPlannerGuide />
    </>
  );
}
