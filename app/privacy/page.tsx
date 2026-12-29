import type { Metadata } from "next";
import BreadcrumbSchema from "@/components/breadcrumb-schema";
import { CONTACT_EMAIL } from "@/lib/contact";

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://m-money-flow.vercel.app").replace(/\/$/, "");

export const metadata: Metadata = {
  title: "Privacy Policy | MY MONEY FLOW",
  description: "Read how MY MONEY FLOW handles browser-stored budget data, optional accounts, backups, and privacy choices.",
  alternates: { canonical: `${siteUrl}/privacy` },
  robots: { index: true, follow: true },
};


const contact = CONTACT_EMAIL;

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
      <BreadcrumbSchema name="Privacy Policy" path="/privacy" />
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
        and subscriptions. When you sign in, toolkit changes sync
        automatically; your budget syncs when you save it. Access is
        intended to be restricted to the account that owns the data.
        If you sign in with Google, Google provides your email address
        and basic profile information to complete sign-in. Your session
        is stored in this browser so you stay signed in.
      </p>
      <p>
        Service providers that process technical data to run this site:
        Vercel (hosting, which keeps standard server logs such as IP
        address and browser type), Supabase (optional accounts and cloud
        storage), Google (optional sign-in, fonts, and — only if you
        accept — analytics), and Automattic (WordPress.com, which hosts
        the MY MONEY FLOW logo image shown in the site sidebar; loading
        that image sends your IP address and browser information to
        WordPress.com servers). We do not sell personal information.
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
        stored in this browser. This control covers analytics only; it is not
        the consent solution for advertising.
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
        is introduced, third-party advertising providers, including Google,
        may use cookies or similar technologies to serve, measure, and limit
        ads, detect fraud, and understand ad performance. These technologies
        may involve collecting or receiving information such as your browser
        or device information, IP address, and interactions with ads. Third
        parties may place and read cookies in your browser or use web beacons
        and similar identifiers as part of ad serving. Third-party vendors,
        including Google, may use cookies to serve ads based on your prior
        visits to this or other websites. Google&apos;s advertising cookies
        enable Google and its partners to serve personalized ads based on
        those visits. You may opt out of personalized advertising through
        Google&apos;s Ads Settings or at aboutads.info.
      </p>
      <p>
        Where Google advertising is used, Google may use information under its
        own privacy terms. Learn how Google uses data when you use partner
        sites at{" "}
        <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer">
          Google's partner-sites data notice
        </a>
        . You can review or change Google's ad-personalization settings at{" "}
        <a href="https://myadcenter.google.com/" target="_blank" rel="noopener noreferrer">
          My Ad Center
        </a>
        . Your browser settings may also let you control cookies.
      </p>
      <p>
        If ads are enabled for visitors in the European Economic Area, the
        United Kingdom, or Switzerland, we will use a consent solution that
        meets Google's applicable certified CMP and TCF requirements for
        personalized advertising in those regions. Advertising will not be
        enabled until the relevant privacy notices and consent controls are
        in place.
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
      <p>
        If you have an account, you can delete your account and cloud
        data from the account window after signing in: open your
        account, choose &ldquo;Delete account and data&rdquo;, and type
        DELETE to confirm. This deletes your cloud budget and toolkit
        data and removes this account&apos;s data from the device you
        are using. If automatic removal of the sign-in itself cannot
        be completed, the site will tell you on screen; email{" "}
        <a href={`mailto:${contact}`}>{contact}</a> from your account
        address and the remaining login will be deleted for you. Data
        stored only in another browser or device, and backup files you
        exported, remain under your control until you clear them.
      </p>

      <h2>9. Financial disclaimer</h2>
      <p>
        MY MONEY FLOW is an organizational and budgeting tool.
        It does not provide professional financial, tax, legal,
        or investment advice.
      </p>

      <h2>10. Contact</h2>
      <p>
        For privacy questions or requests, email{" "}
        <a href={`mailto:${contact}`}>{contact}</a> or use the{" "}
        <a href="/contact">contact page</a>. If your request relates to an
        account, please write from the email address associated with that
        account.
      </p>

      <h2>11. Policy updates</h2>
      <p>
        This policy may be updated when website features,
        services, or applicable requirements change.
      </p>

      <p>Last updated: December 29, 2026</p>
    </main>
  );
}
