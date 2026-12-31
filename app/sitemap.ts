import type { MetadataRoute } from "next";
import { blogPosts } from "@/lib/blog";

// Static public pages with the date their content last actually changed
// (from each page's commit history). Update a date only when that page's
// content changes; never bump every URL to today. Article URLs below are
// derived from lib/blog, so a newly published guide appears automatically.
const staticPages: {
  path: string;
  lastModified: string;
  changeFrequency: "weekly" | "monthly" | "yearly";
  priority: number;
}[] = [
  { path: "", lastModified: "2026-12-23", changeFrequency: "weekly", priority: 1 },
  { path: "/budget-planner", lastModified: "2026-12-21", changeFrequency: "monthly", priority: 0.95 },
  { path: "/50-30-20-budget-calculator", lastModified: "2026-12-27", changeFrequency: "monthly", priority: 0.9 },
  { path: "/debt-payoff-calculator", lastModified: "2026-12-21", changeFrequency: "monthly", priority: 0.9 },
  { path: "/expense-tracker", lastModified: "2026-12-21", changeFrequency: "weekly", priority: 0.9 },
  { path: "/savings-goal-calculator", lastModified: "2026-12-21", changeFrequency: "weekly", priority: 0.9 },
  { path: "/emergency-fund-calculator", lastModified: "2026-12-27", changeFrequency: "monthly", priority: 0.9 },
  { path: "/compound-interest-calculator", lastModified: "2026-12-29", changeFrequency: "monthly", priority: 0.9 },
  { path: "/credit-card-payoff-calculator", lastModified: "2026-12-29", changeFrequency: "monthly", priority: 0.9 },
  { path: "/loan-payoff-calculator", lastModified: "2026-12-29", changeFrequency: "monthly", priority: 0.9 },
  { path: "/contact", lastModified: "2026-12-28", changeFrequency: "yearly", priority: 0.5 },
  { path: "/about", lastModified: "2026-12-28", changeFrequency: "yearly", priority: 0.5 },
  { path: "/privacy", lastModified: "2026-12-29", changeFrequency: "yearly", priority: 0.3 },
  { path: "/terms", lastModified: "2026-12-28", changeFrequency: "yearly", priority: 0.3 },
  { path: "/disclaimer", lastModified: "2026-12-31", changeFrequency: "yearly", priority: 0.3 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const configured =
    process.env.NEXT_PUBLIC_SITE_URL || "https://m-money-flow.vercel.app";

  const base = configured.replace(/\/$/, "");

  // The guides index changes whenever a guide is published or updated,
  // so its lastmod follows the newest guide automatically.
  const latestGuideUpdate = blogPosts.reduce(
    (latest, post) => (post.updatedAt > latest ? post.updatedAt : latest),
    "",
  );

  const [home, ...rest] = staticPages;

  return [
    {
      url: base,
      lastModified: home.lastModified,
      changeFrequency: home.changeFrequency,
      priority: home.priority,
    },
    {
      url: `${base}/blog`,
      lastModified: latestGuideUpdate,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    // Keep article discovery tied to the same source of truth as the blog index.
    ...blogPosts.map((post) => ({
      url: `${base}/blog/${post.slug}`,
      lastModified: post.updatedAt,
      changeFrequency: "monthly" as const,
      priority: 0.75,
    })),
    ...rest.map((page) => ({
      url: `${base}${page.path}`,
      lastModified: page.lastModified,
      changeFrequency: page.changeFrequency,
      priority: page.priority,
    })),
  ];
}
