import type { Metadata } from "next";
import BreadcrumbSchema from "@/components/breadcrumb-schema";
import { CONTACT_EMAIL } from "@/lib/contact";

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://m-money-flow.vercel.app").replace(/\/$/, "");

export const metadata: Metadata = {
  title: "Terms of Use | MY MONEY FLOW",
  description: "Review the terms for using MY MONEY FLOW budgeting calculators, financial organization tools, and educational information.",
  alternates: { canonical: `${siteUrl}/terms` },
  robots: { index: true, follow: true },
};


const contact = CONTACT_EMAIL;

export default function Terms() {
  return (
    <main
      style={{
        maxWidth: 760,
        margin: "70px auto",
        padding: "0 24px",
        lineHeight: 1.8,
      }}
    >
      <BreadcrumbSchema name="Terms of Use" path="/terms" />
      <a href="/">← Back to MY MONEY FLOW</a>

      <h1>Terms of Use</h1>

      <p>
        Welcome to MY MONEY FLOW. By accessing or using this
        website, you agree to these Terms of Use. If you do
        not agree, please do not use the service.
      </p>

      <h2>1. Purpose of the service</h2>
      <p>
        MY MONEY FLOW provides budgeting calculators,
        financial organization tools and general educational
        information for personal use. You may use the website
        for lawful purposes.
      </p>

      <h2>2. No professional financial advice</h2>
      <p>
        Calculations, scores, suggestions and other results
        are estimates based on information you provide.
        They are not professional financial, investment,
        tax, legal, credit or accounting advice.
      </p>
      <p>
        You are responsible for checking the accuracy of
        your information and making your own financial
        decisions. Seek qualified professional advice
        when appropriate.
      </p>

      <h2>3. Your information and backups</h2>
      <p>
        Most planner and toolkit information is stored
        locally in your browser. You are responsible for
        keeping your device and exported backup files secure.
        Clearing browser storage may remove locally saved data.
      </p>
      <p>
        If you choose to use optional account features,
        certain account and budget information may be
        processed through Supabase for authentication
        and cloud storage.
      </p>

      <h2>4. Currency and calculations</h2>
      <p>
        Currency selection changes display formatting only.
        It does not convert stored amounts, exchange money
        or provide live exchange rates. Results depend on
        the information you enter and should be treated
        as estimates.
      </p>

      <h2>5. Accounts and security</h2>
      <p>
        Account creation is optional where account features
        are available. You are responsible for protecting
        your login credentials and activity.
      </p>
      <p>
        Never enter bank passwords, full payment-card
        numbers or other highly sensitive credentials
        into MY MONEY FLOW.
      </p>

      <h2>6. Advertising and payments</h2>
      <p>
        MY MONEY FLOW does not currently display advertising. If advertising
        is introduced, ads will be clearly distinguishable from the website's
        tools and navigation. Advertising will not be presented as part of a
        calculator result or in a way that encourages accidental clicks.
        Applicable advertising and privacy information will be provided
        before ads are enabled.
      </p>
      <p>
        Paid subscriptions and payment processing are not
        currently offered. If paid features are introduced,
        applicable pricing, billing and cancellation terms
        will be disclosed before purchase.
      </p>

      <h2>7. Acceptable use</h2>
      <p>
        You agree not to misuse the website, attempt
        unauthorized access, interfere with its operation
        or use the service for unlawful purposes.
      </p>

      <h2>8. Availability and changes</h2>
      <p>
        We may update, modify, suspend or discontinue
        features when necessary for maintenance, security
        or operational reasons. We cannot guarantee
        uninterrupted availability.
      </p>

      <h2>9. Limitation of responsibility</h2>
      <p>
        To the extent permitted by applicable law,
        MY MONEY FLOW is provided on an as-is and
        as-available basis. We do not guarantee that
        calculations will be error-free or that the
        service will always be available.
      </p>
      <p>
        Nothing in these terms excludes rights or
        responsibilities that cannot legally be excluded.
      </p>

      <h2>10. Contact</h2>
      <p>
        For questions about these terms or the service, email{" "}
        <a href={`mailto:${contact}`}>{contact}</a> or use the{" "}
        <a href="/contact">contact page</a>.
      </p>

      <h2>11. Updates to these terms</h2>
      <p>
        These terms may be updated as the website,
        features or applicable requirements change.
        Continued use after an update means you accept
        the revised terms, to the extent permitted by law.
      </p>

      <p>Last updated: December 27, 2026</p>
    </main>
  );
}
