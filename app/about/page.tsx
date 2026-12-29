import type { Metadata } from "next";
import BreadcrumbSchema from "@/components/breadcrumb-schema";
import { CONTACT_EMAIL } from "@/lib/contact";

export const metadata: Metadata = {
  title: "About MY MONEY FLOW | Budgeting Tools & Calculator Methods",
  description: "Learn how MY MONEY FLOW works, how its budgeting calculators estimate results, what data the tools use, and the limits of each estimate.",
  alternates: { canonical: "/about" },
  robots: { index: true, follow: true },
};

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://m-money-flow.vercel.app").replace(/\/$/, "");
const structuredData = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  name: "About MY MONEY FLOW",
  url: `${siteUrl}/about`,
  about: { "@type": "Organization", name: "MY MONEY FLOW", url: siteUrl },
};

export default function AboutPage() {
  return (
    <main className="shell" style={{ paddingTop: 40, paddingBottom: 64, maxWidth: 920 }}>
      <BreadcrumbSchema name="About" path="/about" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
      <p className="eyebrow">ABOUT THE PROJECT</p>
      <h1>About MY MONEY FLOW</h1>
      <p className="sub">MY MONEY FLOW is a free budgeting and money-management tool. It helps people plan monthly income and expenses, track spending, set savings goals, estimate emergency-fund targets and compare debt repayment timelines.</p>

      <section className="panel">
        <h2>What the tools are designed to do</h2>
        <p>The goal is to make everyday money planning easier to understand. You can enter your own figures, compare scenarios and use the results as a starting point for your own decisions. The tools are designed for budgeting education and personal organization, not for selling financial products.</p>
        <p>You enter figures and transactions manually. MY MONEY FLOW does not connect to bank accounts, retrieve bank transactions, hold money or initiate payments. Guest information is stored in your browser. Supported budget and toolkit information can sync to your account when you sign in. Read the <a href="/privacy">Privacy Policy</a> for current data-handling details.</p>
      </section>

      <section className="panel">
        <h2>How our calculators work</h2>
        <h3>Monthly budget planner</h3>
        <p><strong>Remaining amount = take-home income − entered expenses − planned savings.</strong> The result depends on the amounts and categories you provide.</p>
        <h3>50/30/20 budget calculator</h3>
        <p>This calculator uses the 50/30/20 guideline as a comparison: 50% for needs, 30% for wants and 20% for savings or debt goals. It is not a universal rule. Housing costs, income, location, family needs and existing debt can make a different split more realistic.</p>
        <h3>Savings goal calculator</h3>
        <p>A basic monthly savings estimate divides the amount still needed by the number of months in your target timeline. This estimate excludes interest, investment returns, inflation, fees and changes in contributions.</p>
        <h3>Emergency fund calculator</h3>
        <p>The target estimate uses essential monthly expenses multiplied by the number of months you choose, then subtracts emergency savings you already have. The right amount depends on income stability, dependants, health needs, insurance, access to support and other circumstances.</p>
        <h3>Debt payoff calculator</h3>
        <p>The estimate uses the balance, annual percentage rate and planned monthly payment. It applies an approximate monthly-interest calculation to estimate a repayment timeline. Actual lender calculations can differ because of fees, payment dates, compounding methods, rate changes, missed payments and contract terms. Always check the figures and conditions with your lender.</p>
        <h3>Expense tracker</h3>
        <p>The expense tracker summarizes transactions you enter and organize into categories. It does not import or verify bank transactions automatically.</p>
      </section>

      <section className="panel">
        <h2>Accuracy, sources and limitations</h2>
        <p>Calculator outputs are estimates based on the information entered and the assumptions described above. They are not guarantees, forecasts or a substitute for checking account statements, loan agreements or other original records.</p>
        <p>For general budgeting education, useful independent starting points include the <a href="https://www.consumerfinance.gov/consumer-tools/" target="_blank" rel="noopener noreferrer">Consumer Financial Protection Bureau consumer tools</a> and <a href="https://www.consumer.gov/managing-your-money/making-budget" target="_blank" rel="noopener noreferrer">Consumer.gov budgeting guide</a>. These resources are US-focused, so local taxes, benefits, banking rules and consumer protections may differ in other countries.</p>
        <p>We aim to keep explanations clear and correct errors when they are identified. If a calculation appears inconsistent, compare it with your original figures and do not rely on an estimate until it has been checked.</p>
      </section>

      <section className="panel">
        <h2>Who runs MY MONEY FLOW</h2>
        <p>MY MONEY FLOW is an independently operated website. It is not a bank, lender, broker, or financial advisory firm, and it is not affiliated with the organizations whose public resources we cite. The site is maintained by its operator, who is responsible for the tools, guides, and corrections published here. We do not publish invented author biographies or credentials: guides are written by the MY MONEY FLOW editorial team and checked against the independent sources cited in each article.</p>
        <p>You can reach the operator at <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> or through the <a href="/contact">contact page</a> — for questions, corrections, accessibility problems, or privacy requests.</p>
      </section>

      <section className="panel">
        <h2>Editorial policy</h2>
        <ul>
          <li><strong>Sources first.</strong> Factual claims in our guides are based on independent, authoritative sources — such as the Consumer Financial Protection Bureau, Consumer.gov, and MoneyHelper — and those sources are cited in the article so readers can check them.</li>
          <li><strong>Methods shown.</strong> Calculator pages and this About page describe the formulas and assumptions behind each estimate, including what the estimate excludes.</li>
          <li><strong>No individualized advice.</strong> Content is general education. We do not recommend specific financial products, securities, or courses of action for any individual reader.</li>
          <li><strong>No fabricated proof.</strong> We do not publish fake reviews, testimonials, user counts, or earnings claims.</li>
          <li><strong>Corrections.</strong> If a reader reports an error, we check it against the cited source. When a change is needed, we update the page and its updated date. Report errors via the <a href="/contact">contact page</a>.</li>
          <li><strong>Review and updates.</strong> Guides show published and updated dates. We revisit content when sources, rules, or our own tools change, rather than silently editing figures.</li>
          <li><strong>Advertising independence.</strong> If advertising is shown on this site in future, ads will be clearly distinguishable from content and will not influence our guides, calculator methods, or recommendations.</li>
        </ul>
      </section>

      <section className="panel">
        <h2>What MY MONEY FLOW does not provide</h2>
        <p>MY MONEY FLOW does not provide individualized financial, investment, tax, accounting or legal advice. It does not recommend securities, manage investments, negotiate debts or promise a particular financial result. Consider speaking with a suitably qualified professional about decisions that depend on your circumstances or local laws.</p>
        <p>Use the tools at your own discretion and review our <a href="/terms">Terms of Use</a> and <a href="/privacy">Privacy Policy</a>.</p>
      </section>
      <p className="sub">Return to the <a href="/">MY MONEY FLOW budget planner</a> to start organizing your monthly plan.</p>
    </main>
  );
}
