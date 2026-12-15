import type { Metadata } from "next";
import "./globals.css";
import Script from "next/script";
import { AuthProvider } from "@/components/auth-provider";

export const metadata: Metadata = {
  title: "Breathing Room — Your calmer monthly money plan",
  description: "A thoughtful, easy-to-use monthly budget planner for US households. Understand your spending, make a realistic plan, and find a little more breathing room.",
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  robots: { index: true, follow: true },
  openGraph: { title: "Breathing Room", description: "A calmer way to understand your monthly money.", type: "website" }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en-US"><body><AuthProvider>{children}</AuthProvider>{process.env.NEXT_PUBLIC_ADSENSE_CLIENT && !process.env.NEXT_PUBLIC_ADSENSE_CLIENT.includes("XXXX") && <Script async src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${process.env.NEXT_PUBLIC_ADSENSE_CLIENT}`} crossOrigin="anonymous" strategy="afterInteractive" />}</body></html>;
}