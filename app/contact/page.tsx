import type { Metadata } from "next";
import BreadcrumbSchema from "@/components/breadcrumb-schema";
import { CONTACT_EMAIL } from "@/lib/contact";

export const metadata: Metadata = {
  title: "Contact MY MONEY FLOW | Questions, Corrections & Support",
  description:
    "Contact MY MONEY FLOW about its budgeting tools and money guides: questions, corrections, accessibility problems, or privacy requests.",
  alternates: { canonical: "/contact" },
  robots: { index: true, follow: true },
};

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://m-money-flow.vercel.app").replace(/\/$/, "");
const structuredData = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  name: "Contact MY MONEY FLOW",
  url: `${siteUrl}/contact`,
  about: {
    "@type": "Organization",
    name: "MY MONEY FLOW",
    url: siteUrl,
    email: CONTACT_EMAIL,
  },
};

export default function ContactPage() {
  return (
    <main className="shell" style={{ paddingTop: 40, paddingBottom: 64, maxWidth: 920 }}>
      <BreadcrumbSchema name="Contact" path="/contact" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
      <p className="eyebrow">CONTACT</p>
      <h1>Contact MY MONEY FLOW</h1>
      <p className="sub">
        Questions about a tool, a correction to a guide, an accessibility
        problem, or a privacy request — email us and we will read it.
      </p>

      <section className="panel">
        <h2>Email</h2>
        <p>
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
        </p>
        <p>
          Please do not send bank passwords, full card numbers, account
          credentials, or other highly sensitive information by email. We
          never need those to help you, and MY MONEY FLOW does not connect to
          bank accounts or initiate payments.
        </p>
      </section>

      <section className="panel">
        <h2>Before you write</h2>
        <ul>
          <li>
            <strong>“Where is my budget data?”</strong> Guest information is
            stored in your browser. If you signed in, supported budget and
            toolkit information can sync to your account. See the{" "}
            <a href="/privacy">Privacy Policy</a> for details.
          </li>
          <li>
            <strong>“A calculator result looks wrong.”</strong> Tell us which
            page, the figures you entered, and what you expected. Calculator
            outputs are estimates based on the assumptions described on our{" "}
            <a href="/about">About page</a>, and corrections are welcome.
          </li>
          <li>
            <strong>“Can you advise me on my finances?”</strong> No — our
            tools and guides are general education, not individualized
            financial, tax, legal, or investment advice. For decisions that
            depend on your circumstances, consider a suitably qualified
            professional.
          </li>
          <li>
            <strong>Privacy requests.</strong> Email us from the address
            associated with your account so we can identify the right records.
          </li>
        </ul>
      </section>

      <section className="panel">
        <h2>Corrections</h2>
        <p>
          If a guide is unclear, a source link is broken, or a calculation
          appears inconsistent, tell us which page and what you saw. We review
          corrections against the original sources cited in the guide and
          update the page when a change is needed.
        </p>
      </section>

      <p className="sub">
        Return to the <a href="/">MY MONEY FLOW budget planner</a> or browse
        the <a href="/blog">money guides</a>.
      </p>
    </main>
  );
}
