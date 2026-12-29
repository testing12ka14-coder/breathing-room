import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { blogPosts, getBlogPost } from "@/lib/blog";

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://m-money-flow.vercel.app").replace(/\/$/, "");

const relatedToolsBySlug: Record<string, { label: string; href: string }[]> = {
  "how-to-make-a-monthly-budget": [
    { label: "Savings goal calculator", href: "/savings-goal-calculator" },
    { label: "Expense tracker", href: "/expense-tracker" },
    { label: "50/30/20 budget calculator", href: "/50-30-20-budget-calculator" },
    { label: "Emergency fund calculator", href: "/emergency-fund-calculator" },
    { label: "Debt payoff calculator", href: "/debt-payoff-calculator" },
  ],
  "50-30-20-budget-rule-explained": [
    { label: "Monthly budget planner", href: "/budget-planner" },
    { label: "Savings goal calculator", href: "/savings-goal-calculator" },
    { label: "Debt payoff calculator", href: "/debt-payoff-calculator" },
    { label: "Emergency fund calculator", href: "/emergency-fund-calculator" },
  ],
  "how-much-emergency-fund-do-you-need": [
    { label: "Savings goal calculator", href: "/savings-goal-calculator" },
    { label: "Monthly budget planner", href: "/budget-planner" },
  ],
  "debt-snowball-vs-debt-avalanche": [
    { label: "Monthly budget planner", href: "/budget-planner" },
    { label: "Expense tracker", href: "/expense-tracker" },
    { label: "50/30/20 budget calculator", href: "/50-30-20-budget-calculator" },
  ],
  "how-to-track-expenses-and-stop-overspending": [
    { label: "Monthly budget planner", href: "/budget-planner" },
    { label: "Savings goal calculator", href: "/savings-goal-calculator" },
    { label: "Debt payoff calculator", href: "/debt-payoff-calculator" },
  ],
};

// Contextually related guides per article, instead of showing the same
// first three posts on every page.
const relatedGuidesBySlug: Record<string, string[]> = {
  "how-to-make-a-monthly-budget": ["how-to-track-expenses-and-stop-overspending", "50-30-20-budget-rule-explained", "how-much-emergency-fund-do-you-need"],
  "50-30-20-budget-rule-explained": ["how-to-make-a-monthly-budget", "how-to-track-expenses-and-stop-overspending", "debt-snowball-vs-debt-avalanche"],
  "how-much-emergency-fund-do-you-need": ["how-to-make-a-monthly-budget", "debt-snowball-vs-debt-avalanche", "how-to-track-expenses-and-stop-overspending"],
  "debt-snowball-vs-debt-avalanche": ["how-to-make-a-monthly-budget", "how-to-track-expenses-and-stop-overspending", "how-much-emergency-fund-do-you-need"],
  "how-to-track-expenses-and-stop-overspending": ["how-to-make-a-monthly-budget", "50-30-20-budget-rule-explained", "debt-snowball-vs-debt-avalanche"],
};

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) return { title: "Guide not found | MY MONEY FLOW" };
  const url = `${siteUrl}/blog/${post.slug}`;
  return {
    title: post.seoTitle,
    description: post.description,
    alternates: { canonical: url },
    keywords: [post.primaryKeyword, ...post.secondaryKeywords],
    openGraph: {
      title: post.seoTitle,
      description: post.description,
      url,
      siteName: "MY MONEY FLOW",
      type: "article",
      publishedTime: `${post.publishedAt}T00:00:00.000Z`,
      modifiedTime: `${post.updatedAt}T00:00:00.000Z`,
      images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "MY MONEY FLOW free budgeting tools" }],
    },
    twitter: { card: "summary_large_image", title: post.seoTitle, description: post.description, images: ["/opengraph-image"] },
  };
}

export default async function BlogArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();

  const articleUrl = `${siteUrl}/blog/${post.slug}`;
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.description,
    mainEntityOfPage: articleUrl,
    datePublished: `${post.publishedAt}T00:00:00.000Z`,
    dateModified: `${post.updatedAt}T00:00:00.000Z`,
    author: { "@type": "Organization", name: "MY MONEY FLOW", url: siteUrl },
    publisher: { "@type": "Organization", name: "MY MONEY FLOW", url: siteUrl },
    inLanguage: "en",
  };
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
      { "@type": "ListItem", position: 2, name: "Money Guides", item: `${siteUrl}/blog` },
      { "@type": "ListItem", position: 3, name: post.title, item: articleUrl },
    ],
  };
  // FAQ schema mirrors the questions and answers rendered visibly below.
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: post.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
  const relatedGuides = (relatedGuidesBySlug[post.slug] ?? [])
    .map((relatedSlug) => getBlogPost(relatedSlug))
    .filter((other) => other !== undefined);
  const headings = post.blocks.filter((block) => block.type === "h2");
  let sectionNumber = 0;

  return (
    <main className="blog-article-wrap">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([articleSchema, breadcrumbSchema, faqSchema]).replace(/</g, "\\u003c") }} />
      <header className="blog-topline">
        <Link href="/" className="blog-brand">MY MONEY FLOW</Link>
        <nav aria-label="Article navigation">
          <Link href="/blog">All guides</Link>
          <Link href="/budget-planner">Budget planner</Link>
          <Link href="/expense-tracker">Expense tracker</Link>
        </nav>
      </header>
      <div className="blog-breadcrumbs"><Link href="/">Home</Link> / <Link href="/blog">Money Guides</Link> / {post.category}</div>
      <header className="blog-article-head">
        <div className="blog-card-meta"><span>{post.category}</span><span>{post.readTime}</span></div>
        <h1>{post.title}</h1>
        <p className="blog-article-deck">{post.excerpt}</p>
        <div className="blog-byline"><span>By the MY MONEY FLOW editorial team</span><span><Link href="/about">Editorial policy</Link></span><span><Link href="/contact">Corrections</Link></span><span>Published {post.publishedAt}</span><span>Updated {post.updatedAt}</span></div>
      </header>
      <div className="blog-article-layout">
        <article className="blog-article-body">
          {post.blocks.map((block, index) => {
            if (block.type === "p") return <p key={index}>{block.text}{block.citations?.map((url) => { const sourceIndex = post.sources.findIndex((source) => source.url === url); const source = post.sources[sourceIndex]; return source ? <sup className="blog-inline-citation" key={url}><a href={url} target="_blank" rel="noopener noreferrer" aria-label={`Source: ${source.label} — ${source.publisher}`}>[{sourceIndex + 1}]</a></sup> : null; })}</p>;
            if (block.type === "h2") { sectionNumber += 1; return <h2 id={`section-${sectionNumber}`} key={index}>{block.text}</h2>; }
            if (block.type === "h3") return <h3 key={index}>{block.text}</h3>;
            if (block.type === "ul") return <ul key={index}>{block.items.map((item) => <li key={item}>{item}</li>)}</ul>;
            return <aside className="blog-callout" key={index}><strong>{block.title}</strong><p>{block.text}</p></aside>;
          })}
          <section className="blog-faq" aria-labelledby="article-faq">
            <h2 id="article-faq">Frequently asked questions</h2>
            {post.faqs.map((faq) => <div key={faq.question}><h3>{faq.question}</h3><p>{faq.answer}</p></div>)}
          </section>
          <section className="blog-sources" aria-labelledby="article-sources">
            <h2 id="article-sources">Sources &amp; Further Reading</h2>
            <p>These independent resources provide additional guidance. Rules and protections can vary by country, so check the source relevant to where you live.</p>
            <ul>{post.sources.map((source) => <li key={source.url}><a href={source.url} target="_blank" rel="noopener noreferrer">{source.label}</a> — {source.publisher}</li>)}</ul>
          </section>
          <div className="blog-article-bottom">
            <h2>{post.tool.label}</h2>
            <p>{post.tool.description}</p>
            <Link className="blog-cta" href={post.tool.url}>{post.tool.label}</Link>
          </div>
          <section className="blog-related-tools" aria-labelledby="related-tools-heading">
            <h2 id="related-tools-heading">Related free budgeting tools</h2>
            <p>Continue with a practical tool that matches this guide:</p>
            <ul>
              {(relatedToolsBySlug[post.slug] ?? []).map((tool) => (
                <li key={tool.href}><Link href={tool.href}>{tool.label}</Link></li>
              ))}
            </ul>
          </section>
          <p style={{ marginTop: 24, fontSize: 12, color: "#718287" }}>This article is general educational information. It is not individualized financial, investment, tax or legal advice. Calculator outputs are estimates and may differ from lender, bank or provider calculations.</p>
        </article>
        <aside className="blog-aside" aria-label="Related resources">
          <div className="blog-aside-card">
            <h2>In this guide</h2>
            <ul className="blog-aside-list">{headings.map((heading, index) => <li key={index}><a href={`#section-${index + 1}`}>{heading.text}</a></li>)}</ul>
          </div>
          <div className="blog-aside-card">
            <h2>Put it into practice</h2>
            <p>{post.tool.description}</p>
            <Link href={post.tool.url}>{post.tool.label} →</Link>
          </div>
          <div className="blog-aside-card">
            <h2>More money guides</h2>
            <ul className="blog-aside-list">
              {relatedGuides.map((other) => (
                <li key={other.slug}><Link href={`/blog/${other.slug}`}>{other.title}</Link></li>
              ))}
            </ul>
            <Link href="/blog">Browse all articles →</Link>
          </div>
        </aside>
      </div>
      <footer className="blog-footer"><Link href="/blog">Back to all money guides</Link> · <Link href="/about">About</Link> · <Link href="/contact">Contact</Link> · <Link href="/privacy">Privacy</Link> · <Link href="/terms">Terms</Link></footer>
    </main>
  );
}
