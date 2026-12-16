import type { Metadata } from "next";
import "./globals.css";
import Script from "next/script";
import { AuthProvider } from "@/components/auth-provider";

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
        <AuthProvider>{children}</AuthProvider>
        {process.env.NEXT_PUBLIC_ADSENSE_CLIENT &&
          !process.env.NEXT_PUBLIC_ADSENSE_CLIENT.includes("XXXX") && (
            <Script
              async
              src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${process.env.NEXT_PUBLIC_ADSENSE_CLIENT}`}
              crossOrigin="anonymous"
              strategy="afterInteractive"
            />
          )}
      </body>
    </html>
  );
}