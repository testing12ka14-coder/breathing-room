import type { Metadata } from "next";

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://m-money-flow.vercel.app").replace(/\/$/, "");

export const metadata: Metadata = {
  title: "Privacy Policy | MY MONEY FLOW",
  description: "Read how MY MONEY FLOW handles browser-stored budget data, optional accounts, backups, and privacy choices.",
  alternates: { canonical: `${siteUrl}/privacy` },
  robots: { index: true, follow: true },
};


const contact = process.env.NEXT_PUBLIC_CONTACT_EMAIL;

export default function Privacy() {
  return (
    <main
      style={{
        maxWidth: 760,
        margin: "70px auto",
        padding: "0 24px",
        lineHeight: 1.8,
      }}
    >
      <a href="/">← Back to MY MONEY FLOW</a>

      <h1>Privacy Policy</h1>

      <p>
        MY MONEY FLOW is a personal budgeting and financial
        organization tool. This policy explains how information
        is stored and handled when you use the website.
      </p>

      <h2>1. Information stored in your browser</h2>
      <p>
        You can use the planner without creating an account.
        Budget information, recent activity, savings goals,
        bills, debt entries, spending logs, subscription
        reminders, saved daily thoughts and display preferences
        may be stored locally in your browser.
      </p>
      <p>
        These records may remain on your device until you clear
        your browser storage or remove them yourself. Clearing
        browser data or changing devices may result in losing
        locally stored information.
      </p>

      <h2>2. Backups and exports</h2>
      <p>
        MY MONEY FLOW may allow you to export records and create
        a JSON backup of your planner data. Backup files can
        contain personal financial information. Keep them secure
        and do not share them with anyone you do not trust.
      </p>
      <p>
        Restoring a backup may replace existing MY MONEY FLOW
        records in your browser.
      </p>

      <h2>3. Optional account and cloud storage</h2>
      <p>
        If account features are enabled and you choose to sign
        in, your email address and supported budget and financial
        toolkit information may be processed through Supabase for
        authentication and cloud storage. This can include toolkit
        records such as savings goals, bills, debts, spending entries,
        and subscriptions that you choose to save or sync. Access is
        intended to be restricted to the account that owns the data.
      </p>

      <h2>4. Currency and financial information</h2>
      <p>
        Currency settings change how amounts are displayed.
        They do not automatically convert balances or provide
        live exchange rates. You are responsible for entering
        accurate financial information.
      </p>

      <h2>5. Analytics and privacy choices</h2>
      <p>
        If you accept analytics in the website privacy prompt, MY MONEY FLOW
        loads Google Analytics 4 to measure website visits and interactions.
        Google may use cookies or similar technologies and process technical
        and usage information to provide these reports. Analytics is not
        loaded when you reject it. You can change your choice at any time
        using the Privacy settings control on the website. Your choice is
        stored in this browser.
      </p>
      <p>
        For more information about Google's data practices, review Google's
        Privacy Policy at{" "}
        <a href="https://policies.google.com/privacy" rel="noreferrer" target="_blank">
          policies.google.com/privacy
        </a>.
      </p>

      <h2>6. Advertising and cookies</h2>
      <p>
        MY MONEY FLOW does not currently display advertising. If advertising
        or additional third-party services are introduced, this policy will
        be updated to explain relevant data use and any required privacy
        choices before those features are enabled.
      </p>

      <h2>7. Payments</h2>
      <p>
        The current version does not collect subscription
        payments or store payment-card details. This policy
        will be updated if payment features are introduced.
      </p>

      <h2>8. Your choices and data security</h2>
      <p>
        You can clear locally stored information through your
        browser settings. You can reject analytics or change your
        analytics choice through Privacy settings. Keep your device
        and backup files secure. Do not enter bank passwords, full
        card numbers, or other highly sensitive information into the planner.
      </p>

      <h2>9. Financial disclaimer</h2>
      <p>
        MY MONEY FLOW is an organizational and budgeting tool.
        It does not provide professional financial, tax, legal,
        or investment advice.
      </p>

      <h2>10. Contact</h2>
      <p>
        {contact ? (
          <a href={`mailto:${contact}`}>{contact}</a>
        ) : (
          "A privacy contact email will be added when available."
        )}
      </p>

      <h2>11. Policy updates</h2>
      <p>
        This policy may be updated when website features,
        services, or applicable requirements change.
      </p>

      <p>Last updated: December 21, 2026</p>
    </main>
  );
}
