export default function MoneyFaq() {
  const items = [
    ["How do I make a monthly budget?", "Start with take-home income. List essential bills and everyday costs, add a realistic savings amount, then compare the total with your income. Adjust flexible spending until the plan is workable. Review it when your circumstances change."],
    ["How much should I keep in an emergency fund?", "There is no single right number for every household. A common planning milestone is to build toward several months of essential expenses, starting with an amount that feels achievable. The right target depends on income stability, dependants, health needs and access to support."],
    ["How can I track where my money goes?", "Record purchases as they happen, use consistent categories and review totals at the end of each week or month. MY MONEY FLOW's spending log groups entries by category for the current month."],
    ["How can I pay off debt faster?", "List each balance, interest rate and required payment. Keep required payments current, then compare strategies such as paying extra toward the highest-rate balance or the smallest balance. Check fees and terms with each lender before changing payments."],
    ["Can I use a budget when my income changes every month?", "Yes. Build your plan around a conservative estimate of income you can reasonably rely on. Prioritize essentials and minimum payments first, then assign extra income to a buffer, upcoming irregular bills or goals when it arrives."],
    ["Does MY MONEY FLOW connect to my bank?", "No. The current planner uses figures you enter manually and does not access bank accounts or initiate payments. Your planner and toolkit data are stored in your browser unless you sign in to the optional account feature, which syncs your budget and toolkit."],
  ];
  return <section className="panel faq-panel" id="money-faq"><span className="eyebrow">Clear answers, no judgement</span><h2>Budgeting questions, answered.</h2><p className="sub">Simple explanations for common money-planning questions.</p>{items.map(([q,a])=><details className="faq-item" key={q}><summary>{q}</summary><p>{a}</p></details>)}</section>;
}
