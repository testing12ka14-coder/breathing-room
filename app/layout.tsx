import type { Metadata } from "next";
import "./globals.css";
import "./light-premium.css";
import "./fintech-workspace.css";
import "./tools-panel.css";
import { AuthProvider } from "@/components/auth-provider";

const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://m-money-flow.vercel.app"
).replace(/\/$/, "");

const siteStructuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: "MY MONEY FLOW",
      url: siteUrl,
      description:
        "Free online tools for monthly budgeting, expense tracking, savings goals, and debt planning.",
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      name: "MY MONEY FLOW",
      url: siteUrl,
      description:
        "Plan monthly budgets, track expenses, set savings goals, and manage debt with free financial planning tools.",
      publisher: {
        "@id": `${siteUrl}/#organization`,
      },
      inLanguage: "en",
    },
  ],
};

export const metadata: Metadata = {
  title: "MY MONEY FLOW | Free Budget Planner, Expense Tracker & Savings Tools",
  description:
    "Take control of your money with MY MONEY FLOW. Plan monthly budgets, track expenses and bills, set savings goals, and manage debt with free financial planning tools.",
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://m-money-flow.vercel.app"
  ),
  alternates: {
    canonical: "/",
  },
  keywords: [
    "free budget planner",
    "monthly budget planner",
    "expense tracker",
    "money management tools",
    "savings goals",
    "bill tracker",
    "debt payoff calculator",
    "personal finance planner",
  ],
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "MY MONEY FLOW | Take Control of Your Money",
    description:
      "Plan your budget, track expenses, manage bills, build savings and take control of your finances with MY MONEY FLOW.",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "MY MONEY FLOW | Free Money Management Tools",
    description:
      "Plan better, save smarter and manage your money with free tools from MY MONEY FLOW.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(siteStructuredData).replace(/</g, "\\u003c"),
          }}
        />
        <AuthProvider>{children}</AuthProvider>

      </body>
    </html>
  );
}