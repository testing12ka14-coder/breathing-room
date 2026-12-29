import type { MetadataRoute } from "next";
import { blogPosts } from "@/lib/blog";

export default function sitemap(): MetadataRoute.Sitemap {
  const configured =
    process.env.NEXT_PUBLIC_SITE_URL || "https://m-money-flow.vercel.app";

  const base = configured.replace(/\/$/, "");

  // Keep article discovery tied to the same source of truth as the blog index.
  // Do not publish a synthetic lastModified date for every URL.
  return [
    { url: base, changeFrequency: "weekly", priority: 1 },
    { url: `${base}/blog`, changeFrequency: "weekly", priority: 0.85 },
    ...blogPosts.map((post) => ({
      url: `${base}/blog/${post.slug}`,
      lastModified: post.updatedAt,
      changeFrequency: "monthly" as const,
      priority: 0.75,
    })),
    {
      url: `${base}/budget-planner`,
      changeFrequency: "monthly",
      priority: 0.95,
    },
    {
      url: `${base}/50-30-20-budget-calculator`,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${base}/debt-payoff-calculator`,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${base}/expense-tracker`,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${base}/savings-goal-calculator`,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${base}/emergency-fund-calculator`,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${base}/compound-interest-calculator`,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${base}/credit-card-payoff-calculator`,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${base}/loan-payoff-calculator`,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${base}/contact`,
      changeFrequency: "yearly",
      priority: 0.5,
    },
    {
      url: `${base}/about`,
      changeFrequency: "yearly",
      priority: 0.5,
    },
    { url: `${base}/privacy`, changeFrequency: "yearly", priority: 0.3 },
    { url: `${base}/terms`, changeFrequency: "yearly", priority: 0.3 },
  ];
}
