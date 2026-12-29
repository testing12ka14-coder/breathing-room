import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");

test("brand icons and social preview are served by this website", async () => {
  const layout = await read("../app/layout.tsx");
  const icon = await read("../app/icon.svg");
  const appleIcon = await read("../app/apple-icon.tsx");
  const socialImage = await read("../app/opengraph-image.tsx");

  assert.doesNotMatch(layout, /mymoneyflowblog\.wordpress\.com/);
  assert.match(layout, /\/opengraph-image/);
  assert.match(icon, /<svg/);
  assert.match(appleIcon, /ImageResponse/);
  assert.match(socialImage, /ImageResponse/);
});

test("the sitemap derives article URLs from the published blog data", async () => {
  const sitemap = await read("../app/sitemap.ts");
  assert.match(sitemap, /import \{ blogPosts \} from ["']@\/lib\/blog["']/);
  assert.match(sitemap, /blogPosts\.map\(\(post\)/);
  assert.doesNotMatch(sitemap, /"how-to-make-a-monthly-budget"/);
});


test("core planning tools link back to their matching money guides", async () => {
  const [budget, rule, debt, emergency, expenses, savings, blog] = await Promise.all([
    read("../components/budget-planner-guide.tsx"),
    read("../app/50-30-20-budget-calculator/page.tsx"),
    read("../components/debt-payoff-page.tsx"),
    read("../app/emergency-fund-calculator/page.tsx"),
    read("../components/expense-tracker-page.tsx"),
    read("../components/savings-goal-page.tsx"),
    read("../lib/blog.ts"),
  ]);

  assert.match(budget, /href="\/blog\/how-to-make-a-monthly-budget"/);
  assert.match(rule, /href="\/blog\/50-30-20-budget-rule-explained"/);
  assert.match(debt, /href="\/blog\/debt-snowball-vs-debt-avalanche"/);
  assert.match(emergency, /href="\/blog\/how-much-emergency-fund-do-you-need"/);
  assert.match(expenses, /href="\/blog\/how-to-track-expenses-and-stop-overspending"/);
  assert.match(savings, /href="\/blog\/how-to-make-a-monthly-budget"/);
  assert.match(savings, /href="\/blog\/how-much-emergency-fund-do-you-need"/);

  for (const slug of [
    "how-to-make-a-monthly-budget",
    "50-30-20-budget-rule-explained",
    "debt-snowball-vs-debt-avalanche",
    "how-much-emergency-fund-do-you-need",
    "how-to-track-expenses-and-stop-overspending",
  ]) {
    assert.match(blog, new RegExp(`slug: "${slug}"`));
  }
});

test("contact page, trust links, and editorial policy are published", async () => {
  const [contact, footer, layout, sitemap, privacy, terms, about] = await Promise.all([
    read("../app/contact/page.tsx"),
    read("../components/site-footer.tsx"),
    read("../app/layout.tsx"),
    read("../app/sitemap.ts"),
    read("../app/privacy/page.tsx"),
    read("../app/terms/page.tsx"),
    read("../app/about/page.tsx"),
  ]);

  assert.match(contact, /CONTACT_EMAIL/);
  assert.match(layout, /<SiteFooter \/>/);
  for (const href of ["/blog", "/about", "/contact", "/privacy", "/terms"]) {
    assert.match(footer, new RegExp(`href="${href}"`));
  }
  assert.match(sitemap, /\/contact/);
  assert.doesNotMatch(privacy, /will be added when available/);
  assert.doesNotMatch(terms, /will be added when available/);
  assert.match(about, /Editorial policy/);
  assert.match(about, /Who runs MY MONEY FLOW/);
});

test("every sitemap URL carries a real lastModified date", async () => {
  const sitemap = await read("../app/sitemap.ts");
  // Static pages: explicit per-page content dates, not one synthetic date.
  assert.match(sitemap, /lastModified: home\.lastModified/);
  assert.match(sitemap, /lastModified: page\.lastModified/);
  assert.match(sitemap, /lastModified: latestGuideUpdate/);
  const dates = [...sitemap.matchAll(/lastModified: "(\d{4}-\d{2}-\d{2})"/g)].map(
    (m) => m[1],
  );
  assert.ok(dates.length >= 14, `expected 14 static dates, got ${dates.length}`);
  assert.ok(new Set(dates).size > 1, "dates must not all be bumped to one day");
  // Private/utility routes stay out of the sitemap.
  assert.doesNotMatch(sitemap, /login|dashboard|auth/);
});

test("public pages carry BreadcrumbList structured data", async () => {
  const component = await read("../components/breadcrumb-schema.tsx");
  assert.match(component, /BreadcrumbList/);
  for (const page of [
    "../app/blog/page.tsx",
    "../app/budget-planner/page.tsx",
    "../app/50-30-20-budget-calculator/page.tsx",
    "../app/debt-payoff-calculator/page.tsx",
    "../app/savings-goal-calculator/page.tsx",
    "../app/emergency-fund-calculator/page.tsx",
    "../app/compound-interest-calculator/page.tsx",
    "../app/credit-card-payoff-calculator/page.tsx",
    "../app/loan-payoff-calculator/page.tsx",
    "../app/about/page.tsx",
    "../app/contact/page.tsx",
    "../app/privacy/page.tsx",
    "../app/terms/page.tsx",
  ]) {
    assert.match(await read(page), /BreadcrumbSchema/, page);
  }
  // Article and expense-tracker pages already had their own breadcrumb schema.
  assert.match(await read("../app/blog/[slug]/page.tsx"), /BreadcrumbList/);
  assert.match(await read("../app/expense-tracker/page.tsx"), /BreadcrumbList/);
});
