import type { Metadata } from "next";
import ExpenseTrackerPage from "@/components/expense-tracker-page";

const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://m-money-flow.vercel.app"
).replace(/\/$/, "");

export const metadata: Metadata = {
  title: "Free Expense Tracker: Track Daily Spending | MY MONEY FLOW",
  description:
    "Use a free expense tracker to record daily spending, organize purchases by category, and review monthly expenses. Manual entry, no bank connection required.",
  keywords: [
    "free expense tracker",
    "daily expense tracker",
    "monthly expense tracker",
    "personal expense tracker",
    "spending tracker",
    "expense tracker by category",
    "track daily spending",
    "monthly spending tracker",
    "budget and expense tracker",
  ],
  alternates: {
    canonical: `${siteUrl}/expense-tracker`,
  },
  openGraph: {
    title: "Free Expense Tracker: Track Daily Spending | MY MONEY FLOW",
    description:
      "Record daily spending, organize purchases by category, and understand monthly expenses with a free manual expense tracker.",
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
    {
      "@type": "Question",
      name: "Can I use the expense tracker without an account?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "You can use the tracker as a guest. Your information is stored in your browser; supported account syncing is optional.",
      },
    },
  ],
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: siteUrl,
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Expense Tracker",
      item: `${siteUrl}/expense-tracker`,
    },
  ],
};

export default function ExpenseTrackerRoute() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([faqSchema, breadcrumbSchema]).replace(/</g, "\\u003c"),
        }}
      />
      <ExpenseTrackerPage />
    </>
  );
}
