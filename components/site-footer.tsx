import { CONTACT_EMAIL } from "@/lib/contact";

// Slim trust/navigation footer rendered on every page so the guides and
// trust pages are always reachable, including from tool pages.
export default function SiteFooter() {
  return (
    <footer
      aria-label="Site navigation"
      style={{
        borderTop: "1px solid rgba(127, 147, 151, 0.35)",
        marginTop: 48,
        padding: "24px 16px 32px",
        textAlign: "center",
        fontSize: 14,
        lineHeight: 1.9,
      }}
    >
      <nav aria-label="Free money tools">
        <a href="/budget-planner">Budget Planner</a>
        {" · "}
        <a href="/expense-tracker">Expense Tracker</a>
        {" · "}
        <a href="/50-30-20-budget-calculator">50/30/20 Calculator</a>
        {" · "}
        <a href="/debt-payoff-calculator">Debt Payoff Calculator</a>
        {" · "}
        <a href="/emergency-fund-calculator">Emergency Fund Calculator</a>
        {" · "}
        <a href="/savings-goal-calculator">Savings Goal Calculator</a>
        {" · "}
        <a href="/compound-interest-calculator">Compound Interest Calculator</a>
        {" · "}
        <a href="/credit-card-payoff-calculator">Credit Card Payoff Calculator</a>
        {" · "}
        <a href="/loan-payoff-calculator">Loan Payoff Calculator</a>
      </nav>
      <nav aria-label="Guides and trust pages">
        <a href="/blog">Money Guides</a>
        {" · "}
        <a href="/about">About &amp; Editorial Policy</a>
        {" · "}
        <a href="/contact">Contact</a>
        {" · "}
        <a href="/privacy">Privacy</a>
        {" · "}
        <a href="/terms">Terms</a>
        {" · "}
        <a href="/disclaimer">Disclaimer</a>
      </nav>
      <p style={{ margin: "8px 0 0" }}>
        MY MONEY FLOW publishes free budgeting tools and educational money
        guides. Content is general education, not individualized financial,
        tax, legal, or investment advice. Questions or corrections:{" "}
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
      </p>
    </footer>
  );
}
