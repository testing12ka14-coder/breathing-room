type MoneyGrowthSceneProps = {
  income: string;
  savings: string;
  balance: string;
};

export default function MoneyGrowthScene({ income, savings, balance }: MoneyGrowthSceneProps) {
  const trend = "M0 132 C28 124 38 92 68 104 S105 146 132 118 S171 64 198 83 S235 122 262 94 S300 43 328 60 S365 110 392 82 S431 34 458 55 S492 79 520 28";

  return (
    <section className="money-universe" aria-label="MY MONEY FLOW financial overview">
      <div className="money-universe-head">
        <div>
          <span className="money-universe-kicker">MY MONEY FLOW / OVERVIEW</span>
          <h2>Your finances, <em>in flow.</em></h2>
          <p>A clear snapshot of your monthly money plan.</p>
        </div>
        <span className="money-universe-status"><i /> YOUR OVERVIEW</span>
      </div>

      <div className="money-orbit-stage" aria-hidden="true">
        <div className="money-orbit-ring money-orbit-ring-one" />
        <div className="money-orbit-ring money-orbit-ring-two" />
        <div className="money-orbit-ring money-orbit-ring-three" />
        <div className="money-core-coin">
          <span className="money-core-symbol">$</span>
          <span className="money-core-shine" />
        </div>
        <span className="money-orbit-node money-orbit-node-one">↗</span>
        <span className="money-orbit-node money-orbit-node-two">+</span>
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
          <div>
            <span className="money-chart-eyebrow">FINANCIAL OVERVIEW</span>
            <h3>Cash flow trend</h3>
          </div>
          <span className="money-chart-period">MONTHLY VIEW <b>⌄</b></span>
        </div>

        <div className="money-chart-legend">
          <span><i className="legend-income" /> Income trend</span>
          <span><i className="legend-expense" /> Expense trend</span>
        </div>

        <div className="money-chart-plot">
          <div className="money-chart-ylabels"><span>High</span><span>Mid</span><span>Low</span></div>
          <svg viewBox="0 0 520 190" role="img" aria-label="Animated illustrative line chart showing a changing financial trend" preserveAspectRatio="none">
            <defs>
              <linearGradient id="mffCashArea" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#20a879" stopOpacity=".2" />
                <stop offset="1" stopColor="#20a879" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="mffCashLine" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0" stopColor="#168a75" />
                <stop offset=".55" stopColor="#25ad88" />
                <stop offset="1" stopColor="#55cba1" />
              </linearGradient>
            </defs>
            <path className="money-chart-gridline" d="M0 24H520 M0 72H520 M0 120H520 M0 168H520" />
            <path className="money-chart-area" d={`${trend} L520 190 L0 190Z`} fill="url(#mffCashArea)" />
            <path className="money-chart-line" d={trend} fill="none" stroke="url(#mffCashLine)" strokeWidth="3.5" strokeLinecap="round" />
            <path className="money-chart-expense" d="M0 151 C36 143 47 151 75 142 S115 130 142 145 S185 131 213 138 S257 152 283 134 S329 141 355 130 S400 139 426 121 S482 131 520 111" fill="none" stroke="#d9a34f" strokeWidth="2.2" strokeLinecap="round" />
            <circle className="money-chart-point-halo" cx="458" cy="55" r="11" fill="#31b88a" opacity=".22" />
            <circle className="money-chart-point" r="5.5" fill="#fff" stroke="#168a75" strokeWidth="3">
              <animateMotion dur="8s" repeatCount="indefinite" path={trend} />
            </circle>
          </svg>
        </div>
        <div className="money-chart-xlabels"><span>WEEK 1</span><span>WEEK 2</span><span>WEEK 3</span><span>WEEK 4</span></div>
        <div className="money-chart-foot">
          <span><i /> Animated visual</span>
          <b>Illustrative trend — not historical transaction data</b>
        </div>
      </div>
      <div className="money-universe-mantra"><span>↗</span> Know your flow. <b>Make your next move count.</b></div>
    </section>
  );
}
