import type { Metadata } from "next";
import BreadcrumbSchema from "@/components/breadcrumb-schema";
import Link from "next/link";
import { blogPosts } from "@/lib/blog";

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://m-money-flow.vercel.app").replace(/\/$/, "");

export const metadata: Metadata = {
  title: "Budgeting, Saving & Debt Guides | MY MONEY FLOW",
  description: "Practical money guides for budgeting, saving, debt repayment and everyday spending. Clear explanations and free MY MONEY FLOW tools.",
  alternates: { canonical: `${siteUrl}/blog` },
  openGraph: {
    title: "Money Guides | MY MONEY FLOW",
    description: "Clear, practical guides to budgeting, saving, debt and everyday spending.",
    url: `${siteUrl}/blog`,
    siteName: "MY MONEY FLOW",
    type: "website",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "MY MONEY FLOW free budgeting tools" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Money Guides | MY MONEY FLOW",
    description: "Clear, practical guides to budgeting, saving, debt and everyday spending.",
    images: ["/opengraph-image"],
  },
};

export default function BlogIndexPage() {
  const featured = blogPosts[0];
  const rest = blogPosts.slice(1);
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "MY MONEY FLOW Money Guides",
    url: `${siteUrl}/blog`,
    description: metadata.description,
    mainEntity: {
      "@type": "ItemList",
      itemListElement: blogPosts.map((post, index) => ({
        "@type": "ListItem",
        position: index + 1,
        url: `${siteUrl}/blog/${post.slug}`,
        name: post.title,
      })),
    },
  };

  return (
    <main className="blog-wrap">
      <BreadcrumbSchema name="Money Guides" path="/blog" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
      <header className="blog-topline">
        <Link href="/" className="blog-brand">MY MONEY FLOW</Link>
        <nav aria-label="Blog navigation">
          <Link href="/">Budget planner</Link>
          <Link href="/expense-tracker">Expense tracker</Link>
          <Link href="/about">About</Link>
          <Link href="/contact">Contact</Link>
        </nav>
      </header>
      <section className="blog-hero">
        <span className="blog-eyebrow">THE MY MONEY FLOW JOURNAL</span>
        <h1>Clearer money decisions start with a better plan.</h1>
        <p>Practical guides for the parts of personal finance most people deal with every month: making a budget, keeping track of spending, building savings and paying down debt. No jargon, no miracle promises. Just useful explanations you can put to work.</p>
      </section>
      <section className="blog-featured" aria-labelledby="featured-guide">
        <div>
          <div className="blog-card-meta"><span>START HERE</span><span>{featured.readTime}</span></div>
          <h2 id="featured-guide"><Link href={`/blog/${featured.slug}`}>{featured.title}</Link></h2>
          <p>{featured.excerpt}</p>
          <Link className="blog-cta" href={`/blog/${featured.slug}`}>Read the guide</Link>
        </div>
        <div className="blog-featured-side">
          <strong>Make the numbers useful.</strong>
          <span>Understand the method, see the trade-offs, then use a free calculator or tracker with your own figures.</span>
        </div>
      </section>
      <section aria-label="All money guides">
        <div className="blog-grid">
          {rest.map((post) => (
            <article className="blog-card" key={post.slug}>
              <div className="blog-card-meta"><span>{post.category}</span><span>{post.readTime}</span></div>
              <h2><Link href={`/blog/${post.slug}`}>{post.title}</Link></h2>
              <p>{post.excerpt}</p>
              <Link className="blog-card-link" href={`/blog/${post.slug}`}>Read article →</Link>
            </article>
          ))}
        </div>
      </section>
      <section className="blog-related-tools" aria-labelledby="free-tools-heading">
        <h2 id="free-tools-heading">Free budgeting tools to put these guides into practice</h2>
        <p>Use your own figures to make a plan. These tools work with manual entries and do not connect to bank accounts.</p>
        <ul>
          <li><Link href="/budget-planner">Free monthly budget planner</Link></li>
          <li><Link href="/50-30-20-budget-calculator">50/30/20 budget calculator</Link></li>
          <li><Link href="/expense-tracker">Free expense tracker</Link></li>
          <li><Link href="/savings-goal-calculator">Savings goal calculator</Link></li>
          <li><Link href="/emergency-fund-calculator">Emergency fund calculator</Link></li>
          <li><Link href="/debt-payoff-calculator">Debt payoff calculator</Link></li>
        </ul>
      </section>
      <footer className="blog-footer">
        <strong>MY MONEY FLOW</strong> publishes educational money-management content and free planning tools. Calculator results are estimates based on the information entered. Content is general education, not individualized financial, tax, legal or investment advice. <Link href="/about">About</Link> · <Link href="/contact">Contact</Link> · <Link href="/privacy">Privacy</Link> · <Link href="/terms">Terms</Link>
      </footer>
    </main>
  );
}
