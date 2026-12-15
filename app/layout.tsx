import type { Metadata } from "next";
import "./globals.css";
import Script from "next/script";
import { AuthProvider } from "@/components/auth-provider";

export const metadata: Metadata = {
  title: "Breathing Room | Free Budget Planner, Savings & Debt Tools",
  description: "Plan your monthly budget, track spending and bills, set savings goals, estimate debt payoff, and build healthier money habits with free tools from Breathing Room.",
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://breathing-room-roan.vercel.app"),
  alternates: { canonical: "/" },
  keywords: ["free budget planner", "monthly budget calculator", "expense tracker", "savings goals", "bill tracker", "debt payoff calculator", "financial wellness"],
  robots: { index: true, follow: true },
  openGraph: { title: "Breathing Room | Free Money Planning Tools", description: "A calmer way to budget, track bills, save toward goals and understand your money.", type: "website" },
  twitter: { card: "summary", title: "Breathing Room | Free Budget Planner", description: "Budget with more clarity. Track bills, savings goals and spending with free tools." }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><AuthProvider>{children}</AuthProvider>{process.env.NEXT_PUBLIC_ADSENSE_CLIENT && !process.env.NEXT_PUBLIC_ADSENSE_CLIENT.includes("XXXX") && <Script async src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${process.env.NEXT_PUBLIC_ADSENSE_CLIENT}`} crossOrigin="anonymous" strategy="afterInteractive" />}</body></html>;
}