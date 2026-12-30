import MonthlyBudgetQuickCalculator from "@/components/monthly-budget-quick-calculator";

export default function BudgetPlannerGuide() {
  return (
    <main className="shell budget-guide">
      <header className="guide-hero">
        <span className="eyebrow">MY MONEY FLOW · FREE MONEY PLANNING</span>
        <h1>Free Budget Planner: Make a Monthly Budget That Works</h1>
        <p className="sub">
          Build a clearer picture of your money. Plan your take-home income,
          organize everyday expenses, set savings aside, and see what remains
          with the free MY MONEY FLOW budget planner.
        </p>
        <div className="actions">
          <a className="btn" href="/#planner">Open the Free Budget Planner</a>
          <a className="btn secondary" href="/50-30-20-budget-calculator">
            Try the 50/30/20 Calculator
          </a>
        </div>
      </header>

      <MonthlyBudgetQuickCalculator />

      <section className="panel">
        <h2>How to Calculate Your Monthly Budget</h2>
        <p>
          Start with take-home income: the amount available after tax and payroll deductions. Add up your expected monthly expenses, including housing, utilities, food, transport, healthcare, minimum debt payments, family costs, and flexible spending. Then subtract planned savings. The amount left is your unassigned cash flow; a negative result means the current plan is higher than income.
        </p>
        <p>
          For bills that arrive yearly or quarterly, estimate the total cost over a year and divide by twelve. Add that monthly amount to your plan so an occasional bill does not catch you by surprise. If your income varies, use a cautious estimate rather than relying on your highest earning month.
        </p>
        <p>
          The quick calculator above gives an initial estimate. For a complete category-by-category plan, open the <a href="/#planner">MY MONEY FLOW budget planner</a>.
        </p>
      </section>

      <section className="panel">
        <h2>What Is a Monthly Budget Planner?</h2>
        <p>
          A monthly budget planner helps you compare the money you expect to
          receive with the money you plan to spend. It can make regular bills,
          flexible spending, debt payments, and savings easier to see in one
          place. A useful budget is not about getting every number perfect on
          the first try. It is a plan you can review and adjust as life changes.
        </p>
        <p>
          MY MONEY FLOW lets you enter your figures manually, choose a
          supported currency display, review your remaining balance, and keep
          track of your financial plan. You do not need to connect a bank
          account to start.
        </p>
      </section>

      <section className="panel">
        <h2>How to Make a Budget in 5 Steps</h2>
        <ol>
          <li>
            <strong>Start with take-home income.</strong> Enter the amount you
            actually have available after deductions, rather than your
            pre-tax salary.
          </li>
          <li>
            <strong>List essential expenses.</strong> Include housing,
            utilities, groceries, transport, healthcare, and other necessary
            costs.
          </li>
          <li>
            <strong>Add debt and flexible spending.</strong> Include required
            debt payments, phone and internet, family costs, subscriptions,
            and personal spending.
          </li>
          <li>
            <strong>Choose a realistic savings amount.</strong> Start with an
            amount you can maintain. If money is tight, even a small regular
            contribution can help you build the habit.
          </li>
          <li>
            <strong>Review what remains.</strong> If expenses are higher than
            income, look for costs you can adjust and prioritize essential
            bills. Update your plan when your circumstances change.
          </li>
        </ol>
        <a className="btn" href="/#planner">Create Your Monthly Budget</a>
      </section>

      <section className="panel">
        <h2>What Should You Include in a Budget?</h2>
        <p>Use categories that reflect the way you actually manage money:</p>
        <ul>
          <li>Income: wages, self-employment, benefits, or other regular income.</li>
          <li>Home: rent or mortgage, utilities, and household costs.</li>
          <li>Daily essentials: groceries, transport, and healthcare.</li>
          <li>Financial commitments: minimum debt payments and family costs.</li>
          <li>Flexible spending: subscriptions, entertainment, and other purchases.</li>
          <li>Future plans: savings contributions and emergency fund deposits.</li>
        </ul>
        <p>
          Check recent bills, receipts, and account records when estimating
          expenses. If a cost changes during the year, estimate its yearly
          total and divide by 12 to create a monthly planning amount.
        </p>
      </section>

      <section className="panel">
        <h2>How to Budget When Your Income Changes</h2>
        <p>
          If you work freelance, earn commission, run a small business, or have
          seasonal income, your monthly pay may not be the same every time.
          Build your essential plan around a cautious estimate of income rather
          than your best month. Keep required costs visible, and decide how
          additional income will be divided when it arrives.
        </p>
        <p>
          Review your plan whenever income changes. Avoid treating money that
          has not arrived yet as if it is already available to spend.
        </p>
      </section>

      <section className="panel">
        <h2>Budgeting Tools to Help With Your Next Step</h2>
        <p>
          A budget is the starting point. Use these free tools to work on a
          specific part of your money plan:
        </p>
        <ul>
          <li><a href="/expense-tracker">Expense tracker</a> — record purchases and review spending by category.</li>
          <li><a href="/50-30-20-budget-calculator">50/30/20 budget calculator</a> — compare needs, wants, and savings against your income.</li>
          <li><a href="/savings-goal-calculator">Savings goal calculator</a> — set targets and track progress.</li>
          <li><a href="/debt-payoff-calculator">Debt payoff calculator</a> — estimate a repayment timeline from your balance, APR, and payment.</li>
          <li><a href="/emergency-fund-calculator">Emergency fund calculator</a> — estimate a savings buffer from essential monthly costs.</li>
        </ul>
      </section>

      <section className="panel">
        <h2>How to budget when you are paid weekly or every two weeks</h2>
        <p>
          Your pay schedule does not have to match your monthly bills. Start by listing each bill and its due date,
          then map the income dates you can reasonably expect. If you are paid weekly or every two weeks, set aside
          part of each payment for upcoming monthly costs instead of treating every payday as extra spending money.
        </p>
        <p>
          A simple approach is to total essential monthly costs, divide that amount across the pay periods in your
          month, and keep the bill money separate from day-to-day spending. Some months have an extra payday;
          plan that money in advance for a buffer, irregular bills, savings, or debt payments. Use the
          <a href="/"> MY MONEY FLOW planner</a> to see income, expenses, and savings together.
        </p>
      </section>

      <section className="panel">
        <h2>Plan for irregular and unexpected costs</h2>
        <p>
          Some expenses do not arrive every month. Car maintenance, annual insurance, school costs, home repairs, and seasonal bills can make a monthly plan feel unpredictable. Estimate the yearly amount for each cost, divide it by twelve, and set aside that amount each month when possible. Keep emergency savings separate from money already assigned to predictable bills.
        </p>
        <p>
          If you are building a cash buffer, use the <a href="/emergency-fund-calculator">emergency fund calculator</a> to estimate a target based on essential expenses. Start with a manageable milestone and adjust it as your income and responsibilities change.
        </p>
      </section>

      <section className="panel" aria-labelledby="regional-budget-resources">
        <h2 id="regional-budget-resources">Budgeting Resources for the United States and United Kingdom</h2>
        <p>
          Budget categories and support options vary by country. If you live in the
          United States, the Consumer Financial Protection Bureau (CFPB) provides
          free worksheets for building a cash-flow budget and keeping track of bill
          due dates. These can help you plan around the timing of paydays and bills.
        </p>
        <ul>
          <li>
            <a href="https://www.consumerfinance.gov/consumer-tools/budgeting/" target="_blank" rel="noopener noreferrer">
              CFPB budgeting tools and worksheets (United States)
            </a>
            — official resources for tracking income, expenses, cash flow, and bills.
          </li>
        </ul>
        <p>
          If you live in the United Kingdom, MoneyHelper provides a free budget
          planner and guidance that can help you list income and outgoings. UK
          household budgets may include costs such as Council Tax, energy bills,
          and public transport, depending on where you live.
        </p>
        <ul>
          <li>
            <a href="https://www.moneyhelper.org.uk/en/everyday-money/budgeting/budget-planner" target="_blank" rel="noopener noreferrer">
              MoneyHelper Budget Planner (United Kingdom)
            </a>
            — a free official guidance service backed by the Money and Pensions Service.
          </li>
        </ul>
        <p>
          If you live in Ireland, the Money Advice and Budgeting Service (MABS)
          offers free, confidential and independent help with budgeting and
          problem debt. Irish household budgets may also need to account for
          costs such as local property tax, energy, childcare, transport, and
          annual motor expenses where relevant.
        </p>
        <ul>
          <li>
            <a href="https://www.citizensinformationboard.ie/en/services/mabs/" target="_blank" rel="noopener noreferrer">
              Money Advice and Budgeting Service (MABS) — Ireland
            </a>
            — official information about free budgeting and debt-support services.
          </li>
          <li>
            <a href="https://www.mabs.ie/" target="_blank" rel="noopener noreferrer">
              MABS website
            </a>
            — money-management tools and support.
          </li>
        </ul>
        <p>
          MY MONEY FLOW is an independent manual-entry planning tool, not a
          government service and not a replacement for country-specific tax,
          benefits, debt, or financial advice. Use the currency selector for
          display; it does not convert exchange rates or calculate local taxes.
        </p>
      </section>

      <section className="panel">
        <h2>Frequently Asked Questions</h2>
        <h3>Is this budget planner free?</h3>
        <p>Yes. You can use the MY MONEY FLOW budget planner and its listed planning tools for free.</p>

        <h3>Do I need to create an account?</h3>
        <p>
          You can start without an account. Guest budget information is stored
          in your browser. An account is available for supported cloud saving
          and syncing.
        </p>

        <h3>Does the budget planner connect to my bank?</h3>
        <p>
          No. You enter your income and expenses manually. The planner does not
          automatically access bank accounts or import transactions.
        </p>

        <h3>What if I have more expenses than income?</h3>
        <p>
          Review essential costs first, check for expenses you can reduce or
          pause, and make sure required payments are included. If you cannot
          meet essential bills or debt payments, consider contacting a
          reputable local support or debt-advice service.
        </p>

        <h3>How often should I update my budget?</h3>
        <p>
          Review it at least once a month and whenever your income, bills,
          household situation, or financial priorities change.
        </p>
      </section>

      <section className="panel" aria-labelledby="monthly-budget-guide-reading">
        <h2 id="monthly-budget-guide-reading">Read the Monthly Budgeting Guide</h2>
        <p>
          Want a step-by-step walkthrough with an example budget and a review
          routine? Read our guide to making a monthly budget you can maintain.
        </p>
        <a href="/blog/how-to-make-a-monthly-budget">
          How to make a monthly budget you can actually stick to
        </a>
      </section>

      <section className="panel">
        <h2>Start Planning Your Money</h2>
        <p className="sub">
          A simple, realistic plan can help you understand your cash flow and
          make more informed decisions about spending and saving.
        </p>
        <a className="btn" href="/#planner">Open MY MONEY FLOW Budget Planner</a>
      </section>
    </main>
  );
}
