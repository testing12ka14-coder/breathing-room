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

      <div className="money-universe-chart money-chart-future">
        <div className="money-chart-top">
          <div>
            <span className="money-chart-eyebrow">LIVE MONEY INTELLIGENCE</span>
            <h3>Cash flow <em>trajectory</em></h3>
          </div>
          <span className="money-chart-period"><i /> 30 DAY PROJECTION</span>
        </div>

        <div className="future-chart-summary">
          <div><span>NET FLOW</span><strong>{balance}</strong><small><i /> Current planned balance</small></div>
          <div className="future-chart-signal"><span className="future-signal-pulse" /> FLOW SIGNAL <b>STABLE</b></div>
        </div>

        <div className="money-chart-legend">
          <span><i className="legend-income" /> Cash inflow</span>
          <span><i className="legend-expense" /> Cash outflow</span>
          <span><i className="legend-projection" /> Projection path</span>
        </div>

        <div className="future-chart-viewport">
          <div className="future-chart-ylabels"><span>100%</span><span>75%</span><span>50%</span><span>25%</span><span>0%</span></div>
          <svg className="future-chart-svg" viewBox="0 0 620 230" role="img" aria-label="Animated illustrative cash flow trajectory with inflow, outflow and projected trend" preserveAspectRatio="none">
            <defs>
              <linearGradient id="futureIncomeStroke" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0" stopColor="#2a9dca"/><stop offset=".48" stopColor="#35d6b0"/><stop offset="1" stopColor="#a0f3d5"/>
              </linearGradient>
              <linearGradient id="futureIncomeFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#35d6b0" stopOpacity=".28"/><stop offset="1" stopColor="#35d6b0" stopOpacity="0"/>
              </linearGradient>
              <linearGradient id="futureExpenseStroke" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0" stopColor="#d6a45a"/><stop offset="1" stopColor="#f2c98a"/>
              </linearGradient>
              <filter id="futureLineGlow" x="-30%" y="-80%" width="160%" height="260%">
                <feGaussianBlur stdDeviation="4" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
              </filter>
              <pattern id="futureMicroGrid" width="20" height="20" patternUnits="userSpaceOnUse">
                <path d="M20 0H0V20" fill="none" stroke="#9bb5c7" strokeOpacity=".08" strokeWidth=".7"/>
              </pattern>
            </defs>
            <rect x="0" y="0" width="620" height="230" rx="12" fill="url(#futureMicroGrid)"/>
            <path className="future-grid-major" d="M0 18H620 M0 66H620 M0 114H620 M0 162H620 M0 210H620"/>
            <path className="future-grid-vertical" d="M0 0V230 M124 0V230 M248 0V230 M372 0V230 M496 0V230 M619 0V230"/>
            <path d="M0 148 C42 144 66 119 100 130 S158 157 190 116 S246 72 280 96 S335 120 370 82 S425 54 460 73 S520 48 555 57 S590 34 620 24 L620 230 L0 230Z" fill="url(#futureIncomeFill)" className="future-area-draw"/>
            <path className="future-income-line" d="M0 148 C42 144 66 119 100 130 S158 157 190 116 S246 72 280 96 S335 120 370 82 S425 54 460 73 S520 48 555 57 S590 34 620 24" fill="none" stroke="url(#futureIncomeStroke)" strokeWidth="3.4" strokeLinecap="round" filter="url(#futureLineGlow)"/>
            <path className="future-expense-line" d="M0 180 C48 171 66 184 100 168 S160 173 190 160 S245 177 280 155 S335 164 370 145 S425 155 460 137 S520 146 555 126 S590 132 620 116" fill="none" stroke="url(#futureExpenseStroke)" strokeWidth="2.3" strokeLinecap="round"/>
            <path className="future-projection-line" d="M460 73 C510 48 555 57 620 24" fill="none" stroke="#b5f5df" strokeWidth="2" strokeDasharray="5 7" opacity=".9"/>
            <path className="future-scan-line" d="M0 0V230"/>
            <circle className="future-data-point" cx="460" cy="73" r="5.5"/>
            <circle className="future-data-pulse" cx="460" cy="73" r="13"/>
            <circle className="future-end-point" cx="620" cy="24" r="5"/>
            <g className="future-chart-tooltip" transform="translate(474 82)">
              <rect width="118" height="39" rx="7" fill="#102b3b" stroke="#4ed8b4" strokeOpacity=".55"/>
              <text x="10" y="15" fill="#8fb5c4" fontSize="8" letterSpacing="1">PROJECTED FLOW</text>
              <text x="10" y="29" fill="#e5fff6" fontSize="12" fontWeight="700">UPWARD ↗</text>
            </g>
          </svg>
        </div>
        <div className="future-chart-xlabels"><span>DAY 01</span><span>DAY 07</span><span>DAY 14</span><span>DAY 21</span><span>DAY 30</span></div>
        <div className="money-chart-foot">
          <span><i /> Projection visual</span>
          <b>Illustrative only — not historical transaction data</b>
        </div>
      </div>
      <div className="money-universe-mantra"><span>↗</span> Know your flow. <b>Make your next move count.</b></div>
    </section>
  );
}
