import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const configured =
    process.env.NEXT_PUBLIC_SITE_URL || "https://m-money-flow.vercel.app";

  const base = configured.replace(/\/$/, "");

  // Do not publish a synthetic lastModified date for every URL.
  // Add lastModified only when a page's real content-change date is known.
  return [
    { url: base, changeFrequency: "weekly", priority: 1 },
    { url: `${base}/blog`, changeFrequency: "weekly", priority: 0.85 },
    ...[
      "how-to-make-a-monthly-budget",
      "50-30-20-budget-rule-explained",
      "how-much-emergency-fund-do-you-need",
      "debt-snowball-vs-debt-avalanche",
      "how-to-track-expenses-and-stop-overspending",
    ].map((slug) => ({ url: `${base}/blog/${slug}`, changeFrequency: "monthly" as const, priority: 0.75 })),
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
      url: `${base}/about`,
      changeFrequency: "yearly",
      priority: 0.5,
    },
    { url: `${base}/privacy`, changeFrequency: "yearly", priority: 0.3 },
    { url: `${base}/terms`, changeFrequency: "yearly", priority: 0.3 },
  ];
}
