
import type { Metadata } from "next";
import ExpenseTrackerPage from "@/components/expense-tracker-page";

const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://m-money-flow.vercel.app"
).replace(/\/$/, "");

export const metadata: Metadata = {
  title: "Free Expense Tracker | Track Spending by Category | MY MONEY FLOW",
  description:
    "Track daily expenses with a free expense tracker. Record purchases manually, organize spending by category, and review monthly totals with MY MONEY FLOW.",
  alternates: {
    canonical: `${siteUrl}/expense-tracker`,
  },
  openGraph: {
    title: "Free Expense Tracker | MY MONEY FLOW",
    description:
      "Record daily spending, organize expenses by category, and understand your monthly spending with a free expense tracker.",
    url: `${siteUrl}/expense-tracker`,
    siteName: "MY MONEY FLOW",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Free Expense Tracker | MY MONEY FLOW",
    description:
      "Track daily expenses, organize spending categories, and review monthly totals for free.",
  },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Is the MY MONEY FLOW expense tracker free?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. MY MONEY FLOW provides a free expense tracking tool for recording and organizing personal spending.",
      },
    },
    {
      "@type": "Question",
      name: "Do I need to connect my bank account?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No. Expenses are entered manually. The tracker does not automatically access bank accounts or import transactions.",
      },
    },
    {
      "@type": "Question",
      name: "Can I track expenses by category?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. The spending log groups recorded expenses into categories and displays current-month totals.",
      },
    },
    {
      "@type": "Question",
      name: "How many expense records can I save?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The toolkit can keep up to 1,000 expense records and displays the latest 30 entries.",
      },
    },
  ],
};

export default function ExpenseTrackerRoute() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <ExpenseTrackerPage />
    </>
  );
}
