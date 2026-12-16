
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
      <a href="/">← Back to Breathing Room</a>

      <h1>Privacy Policy</h1>

      <p>
        Breathing Room is a personal budgeting and financial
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
        Breathing Room may allow you to export records and create
        a JSON backup of your planner data. Backup files can
        contain personal financial information. Keep them secure
        and do not share them with anyone you do not trust.
      </p>
      <p>
        Restoring a backup may replace existing Breathing Room
        records in your browser.
      </p>

      <h2>3. Optional account and cloud storage</h2>
      <p>
        If account features are enabled and you choose to sign
        in, your email address and budget information that you
        choose to save may be processed through Supabase for
        authentication and cloud storage. Access is intended to
        be restricted to the account that owns the saved budget.
      </p>

      <h2>4. Currency and financial information</h2>
      <p>
        Currency settings change how amounts are displayed.
        They do not automatically convert balances or provide
        live exchange rates. You are responsible for entering
        accurate financial information.
      </p>

      <h2>5. Advertising and cookies</h2>
      <p>
        Google AdSense advertising is not active unless and until
        the website is approved and properly configured.
        If advertising is enabled, Google and its partners may
        use cookies or similar technologies to deliver and
        measure advertisements, subject to applicable laws and
        your consent choices.
      </p>
      <p>
        Required privacy disclosures and consent controls must
        be configured before advertising is enabled.
      </p>

      <h2>6. Payments</h2>
      <p>
        The current version does not collect subscription
        payments or store payment-card details. This policy
        will be updated if payment features are introduced.
      </p>

      <h2>7. Your choices and data security</h2>
      <p>
        You can clear locally stored information through your
        browser settings. Keep your device and backup files
        secure. Do not enter bank passwords, full card numbers,
        or other highly sensitive information into the planner.
      </p>

      <h2>8. Financial disclaimer</h2>
      <p>
        Breathing Room is an organizational and budgeting tool.
        It does not provide professional financial, tax, legal,
        or investment advice.
      </p>

      <h2>9. Contact</h2>
      <p>
        {contact ? (
          <a href={`mailto:${contact}`}>{contact}</a>
        ) : (
          "A monitored privacy contact email will be added before advertising is enabled."
        )}
      </p>

      <h2>10. Policy updates</h2>
      <p>
        This policy may be updated when website features,
        services, or applicable requirements change.
      </p>

      <p>Last updated: December 16, 2026</p>
    </main>
  );
}
