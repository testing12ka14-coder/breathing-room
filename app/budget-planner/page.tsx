import type { Metadata } from "next";
import BreadcrumbSchema from "@/components/breadcrumb-schema";
import BudgetPlannerGuide from "@/components/budget-planner-guide";

const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://m-money-flow.vercel.app"
).replace(/\/$/, "");

export const metadata: Metadata = {
  title: "Free Monthly Budget Planner & Calculator | MY MONEY FLOW",
  description:
    "Plan monthly income, bills, expenses, debt and savings with this free budget planner. Estimate your cash flow and see what remains each month.",
  keywords: [
    "budget planner",
    "monthly budget planner",
    "budget calculator",
    "monthly budget calculator",
    "free budget planner",
    "personal budget planner",
    "how to make a monthly budget",
    "budget planning tool",
  ],
  alternates: {
    canonical: `${siteUrl}/budget-planner`,
  },
  openGraph: {
    title: "Free Budget Planner & Monthly Budget Calculator | MY MONEY FLOW",
    description:
      "Plan monthly income, expenses, bills, debt payments, and savings. Calculate your remaining cash flow with the free MY MONEY FLOW budget planner.",
    url: `${siteUrl}/budget-planner`,
    siteName: "MY MONEY FLOW",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Free Monthly Budget Planner & Calculator | MY MONEY FLOW",
    description:
      "Plan your monthly income, expenses, and savings with a free budget planner and monthly budget calculator.",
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
      name: "How do I calculate my monthly budget?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Start with monthly take-home income, subtract planned expenses and savings, and review the amount left. Include regular bills, everyday spending, debt minimums, and monthly portions of irregular costs.",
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
      <BreadcrumbSchema name="Monthly Budget Planner" path="/budget-planner" />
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
