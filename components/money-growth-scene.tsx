type MoneyGrowthSceneProps = {
  income: string;
  savings: string;
  balance: string;
};

export default function MoneyGrowthScene({ income, savings, balance }: MoneyGrowthSceneProps) {
  return (
    <section className="money-universe" aria-label="MY MONEY FLOW financial dashboard preview">
      <div className="money-universe-head">
        <div>
          <span className="money-universe-kicker">MY MONEY FLOW / OVERVIEW</span>
          <h2>Your finances, <em>in flow.</em></h2>
          <p>A clearer view of what comes in, what goes out, and where you’re heading.</p>
        </div>
        <span className="money-universe-status"><i /> LIVE OVERVIEW</span>
      </div>

      <div className="money-universe-metrics">
        <article className="universe-metric universe-metric-income">
          <span className="universe-metric-label"><i /> MONTHLY INCOME</span>
          <strong>{income}</strong>
          <small>Money coming in</small>
        </article>
        <article className="universe-metric universe-metric-savings">
          <span className="universe-metric-label"><i /> MONTHLY SAVINGS</span>
          <strong>{savings}</strong>
          <small>Building your future</small>
        </article>
        <article className="universe-metric universe-metric-balance">
          <span className="universe-metric-label"><i /> AVAILABLE BALANCE</span>
          <strong>{balance}</strong>
          <small>After planned expenses</small>
        </article>
      </div>

      <div className="money-universe-chart">
        <div className="money-chart-top">
          <div><span className="money-chart-eyebrow">CASH FLOW ANALYTICS</span><h3>Your money movement</h3></div>
          <span className="money-chart-period">MONTHLY TREND <b>⌄</b></span>
        </div>
        <div className="money-chart-legend">
          <span><i className="legend-income" /> Income</span>
          <span><i className="legend-expense" /> Expenses</span>
          <span><i className="legend-balance" /> Available</span>
        </div>
        <div className="money-chart-plot">
          <div className="money-chart-ylabels"><span>High</span><span>Mid</span><span>Low</span></div>
          <svg viewBox="0 0 520 190" role="img" aria-label="Illustrative cash flow trend chart with rising and falling movements" preserveAspectRatio="none">
            <defs>
              <linearGradient id="cashArea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#20a879" stopOpacity=".22"/><stop offset="1" stopColor="#20a879" stopOpacity="0"/></linearGradient>
              <linearGradient id="cashLine" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#16845d"/><stop offset="1" stopColor="#36c995"/></linearGradient>
            </defs>
            <path className="money-chart-gridline" d="M0 24H520 M0 72H520 M0 120H520 M0 168H520"/>
            <path d="M0 132 C28 124 38 92 68 104 S105 146 132 118 S171 64 198 83 S235 122 262 94 S300 43 328 60 S365 110 392 82 S431 34 458 55 S492 79 520 28 L520 190 L0 190Z" fill="url(#cashArea)"/>
            <path className="money-chart-line" d="M0 132 C28 124 38 92 68 104 S105 146 132 118 S171 64 198 83 S235 122 262 94 S300 43 328 60 S365 110 392 82 S431 34 458 55 S492 79 520 28" fill="none" stroke="url(#cashLine)" strokeWidth="3.5" strokeLinecap="round"/>
            <path d="M0 151 C36 143 47 151 75 142 S115 130 142 145 S185 131 213 138 S257 152 283 134 S329 141 355 130 S400 139 426 121 S482 131 520 111" fill="none" stroke="#e5a94d" strokeWidth="2.2" strokeLinecap="round" strokeDasharray="5 6"/>
            <circle r="5.5" fill="#fff" stroke="#16845d" strokeWidth="3"><animateMotion dur="7s" repeatCount="indefinite" path="M0 132 C28 124 38 92 68 104 S105 146 132 118 S171 64 198 83 S235 122 262 94 S300 43 328 60 S365 110 392 82 S431 34 458 55 S492 79 520 28"/></circle>
          </svg>
        </div>
        <div className="money-chart-xlabels"><span>WEEK 1</span><span>WEEK 2</span><span>WEEK 3</span><span>WEEK 4</span></div>
        <div className="money-chart-foot"><span><i /> Trend preview</span><b>Track your real progress as you update your plan</b></div>
      </div>
      <div className="money-universe-mantra"><span>↗</span> Know your flow. <b>Make your next move count.</b></div>
    </section>
  );
}
