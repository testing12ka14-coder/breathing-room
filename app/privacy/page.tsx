const contact = process.env.NEXT_PUBLIC_CONTACT_EMAIL;
export default function Privacy() {
  return <main style={{ maxWidth: 760, margin: "70px auto", padding: "0 24px", lineHeight: 1.8 }}>
    <a href="/">← Back to Breathing Room</a>
    <h1>Privacy Policy</h1>
    <p><strong>Launch checklist:</strong> Review this policy, add a monitored contact email, and configure any required consent controls before publishing.</p>
    <p>Breathing Room is a monthly budgeting tool. You can use the planner without creating an account. This policy explains what information is handled by the current features.</p>
    <h2>Budget information</h2>
    <p>When you use the planner without signing in, the budget values and recent activity are stored in your browser's local storage. The Financial Toolkit also stores savings goals, bills, debt entries, spending logs and subscription reminders in this browser. The daily encouragement section may store the quote you save for the day. These local-only records are not sent to Breathing Room's server by those features. Clearing browser storage or changing browsers may remove this information.</p>
    <p>You can export toolkit records or create a full browser-data JSON backup containing your budget, recent history, toolkit records, saved daily thought and display preferences. The backup may contain personal financial details, so keep it in a private, secure place. Restoring a full backup replaces the matching Breathing Room records in that browser.</p>
    <p>If account features are enabled and you choose to sign in, your email address and the budget you choose to save may be processed by Supabase to provide authentication and private cloud storage. Database access is intended to be restricted to the account that owns the saved budget.</p>
    <h2>Advertising</h2>
    <p>Advertising is not active until the site is approved and configured with Google AdSense. If enabled, Google and its partners may use cookies or similar technologies to serve, personalize, limit, and measure advertising, subject to your choices and applicable requirements. Review Google's publisher and consent requirements before enabling ads.</p>
    <h2>Payments</h2>
    <p>The current version does not collect subscription payments or store payment-card details. If paid features are introduced later, this policy and the checkout disclosures will be updated before payments are accepted.</p>
    <h2>Your choices and requests</h2>
    <p>You can clear locally stored planner data through your browser settings. If you use an account, contact us to request help with account data or deletion. Do not enter bank passwords, full card numbers, or other highly sensitive information into the planner.</p>
    <h2>Contact</h2>
    <p>{contact ? <a href={`mailto:${contact}`}>{contact}</a> : "A monitored privacy contact email must be added before public launch."}</p>
    <p>Last updated: December 16, 2026</p>
  </main>;
}
