import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import "./light-premium.css";
import "./fintech-workspace.css";
import "./tools-panel.css";
import { AuthProvider } from "@/components/auth-provider";
import { AnalyticsConsent } from "@/components/analytics-consent";

const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://m-money-flow.vercel.app"
).replace(/\/$/, "");

const adsenseClient = process.env.NEXT_PUBLIC_ADSENSE_CLIENT || "";
const adsenseEnabled =
  process.env.NEXT_PUBLIC_ADSENSE_ENABLED === "true" &&
  /^ca-pub-\d{16}$/.test(adsenseClient);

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
  title: "Free Budget Planner & Expense Tracker | MY MONEY FLOW",
  description:
    "Create a monthly budget, track everyday expenses, plan savings, and estimate debt payments with MY MONEY FLOW’s free online money management tools.",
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
    "monthly budget calculator",
    "emergency fund calculator",
    "free online budget planner",
  ],
  icons: {
    icon: "https://mymoneyflowblog.wordpress.com/wp-content/uploads/2026/12/my-money-flow-icon.png",
    shortcut: "https://mymoneyflowblog.wordpress.com/wp-content/uploads/2026/12/my-money-flow-icon.png",
    apple: "https://mymoneyflowblog.wordpress.com/wp-content/uploads/2026/12/my-money-flow-icon.png",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Free Monthly Budget Planner | MY MONEY FLOW",
    description:
      "Plan monthly income and expenses, track spending, and set savings goals with free MY MONEY FLOW tools.",
    type: "website",
    images: [{ url: "https://mymoneyflowblog.wordpress.com/wp-content/uploads/2026/12/my-money-flow-logo-lockup.jpg", alt: "MY MONEY FLOW logo" }],
  },
  twitter: {
    card: "summary_large_image",
    images: ["https://mymoneyflowblog.wordpress.com/wp-content/uploads/2026/12/my-money-flow-logo-lockup.jpg"],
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
        {adsenseEnabled && (
          <Script
            id="google-adsense"
            async
            strategy="beforeInteractive"
            crossOrigin="anonymous"
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${adsenseClient}`}
          />
        )}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(siteStructuredData).replace(/</g, "\\u003c"),
          }}
        />
        <AuthProvider>{children}</AuthProvider>
        <AnalyticsConsent />
      </body>
    </html>
  );
}
