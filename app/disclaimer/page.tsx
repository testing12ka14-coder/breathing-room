import type { Metadata } from "next";
import BreadcrumbSchema from "@/components/breadcrumb-schema";
import { CONTACT_EMAIL } from "@/lib/contact";

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://m-money-flow.vercel.app").replace(/\/$/, "");

export const metadata: Metadata = {
  title: "Disclaimer | MY MONEY FLOW",
  description:
    "MY MONEY FLOW provides free budgeting calculators and general educational information. Results are estimates, not individualized financial, tax, legal, or investment advice.",
  alternates: { canonical: `${siteUrl}/disclaimer` },
  robots: { index: true, follow: true },
};

const contact = CONTACT_EMAIL;

export default function Disclaimer() {
  return (
    <main
      style={{
        maxWidth: 760,
        margin: "70px auto",
        padding: "0 24px",
        lineHeight: 1.8,
      }}
    >
      <BreadcrumbSchema name="Disclaimer" path="/disclaimer" />
      <a href="/">← Back to MY MONEY FLOW</a>

      <h1>Disclaimer</h1>

      <p>
        MY MONEY FLOW provides free budgeting calculators, financial
        organization tools, and general educational information about
        personal money management. This page explains the limits of that
        information so you can use the tools with clear expectations.
      </p>

      <h2>General education, not personal advice</h2>
      <p>
        Everything on this website is general education. It is not
        individualized financial, investment, tax, legal, credit, or
        accounting advice, and it does not take your personal
        circumstances into account. Reading a guide or using a calculator
        does not create an advisor, accountant, or attorney relationship.
      </p>
      <p>
        Before making a significant financial decision, consider speaking
        with a qualified professional who can review your full situation,
        such as a licensed financial advisor, tax professional, or attorney
        in your country or state.
      </p>

      <h2>Calculators show estimates</h2>
      <p>
        Calculator results, scores, and suggested next steps are estimates
        based only on the numbers you enter and the assumptions stated on
        each tool page. They are not bank balances, guarantees, or
        predictions. Interest, taxes, fees, inflation, exchange rates, and
        lender or provider terms can change your real outcome, and those
        factors are not included unless a tool says so explicitly.
      </p>
      <p>
        Example figures in guides and tools are labelled as examples. They
        illustrate how a method works; they are not typical results,
        averages, or promises of savings, income, or debt reduction.
      </p>

      <h2>Check figures before you act</h2>
      <p>
        You are responsible for checking the accuracy of the information
        you enter and for verifying important figures, such as balances,
        interest rates, due dates, and payment amounts, against your own
        statements and provider documents before acting on them.
      </p>

      <h2>Currency and country differences</h2>
      <p>
        Currency selection changes display formatting only. It does not
        convert amounts, apply exchange rates, or calculate local taxes,
        benefits, or rules. Tax, benefits, debt, and consumer-protection
        rules differ by country and state, and guides that mention a
        specific country apply to that country only.
      </p>

      <h2>External links</h2>
      <p>
        Guides may link to official resources, such as government or
        regulator websites, for further reading. Those sites are operated
        by their owners, and their content can change. A link is provided
        for reference and does not imply endorsement of MY MONEY FLOW by
        that organization.
      </p>

      <h2>Advertising</h2>
      <p>
        MY MONEY FLOW does not currently display advertising. If
        advertising is introduced, ads will be clearly distinguishable
        from tools, results, and navigation, as described in our{" "}
        <a href="/terms">Terms of Use</a>. Advertising content would be
        provided by third parties and would not be a recommendation by
        MY MONEY FLOW.
      </p>

      <h2>No guarantee of outcomes</h2>
      <p>
        Using these tools and guides does not guarantee that you will save
        a particular amount, pay off debt by a particular date, qualify for
        any product or benefit, or achieve any other financial outcome.
        Your results depend on your circumstances and decisions.
      </p>

      <h2>Corrections and questions</h2>
      <p>
        If you spot an error in a calculator or guide, please tell us so we
        can review it. Email <a href={`mailto:${contact}`}>{contact}</a>{" "}
        or use the <a href="/contact">contact page</a>. See also our{" "}
        <a href="/about">About &amp; Editorial Policy</a>,{" "}
        <a href="/privacy">Privacy Policy</a>, and{" "}
        <a href="/terms">Terms of Use</a>.
      </p>

      <p>Last updated: December 31, 2026</p>
    </main>
  );
}
