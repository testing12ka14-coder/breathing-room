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
            <span className="money-chart-eyebrow">FLOW INTELLIGENCE / LIVE MODEL</span>
            <h3>Cashflow <em>dimension</em></h3>
          </div>
          <span className="money-chart-period"><i /> 30 DAY OUTLOOK</span>
        </div>
        <div className="dimension-chart-head">
          <div><span>PROJECTED NET POSITION</span><strong>{balance}</strong><small>Based on your current monthly plan</small></div>
          <div className="dimension-chart-orbit"><i /><i /><b>4D</b></div>
          <div className="dimension-chart-status"><span /> FLOW ENGINE <b>ACTIVE</b></div>
        </div>
        <div className="dimension-chart-legend">
          <span><i className="dimension-income-key" /> Income flow</span>
          <span><i className="dimension-expense-key" /> Expense flow</span>
          <span><i className="dimension-projection-key" /> Forecast</span>
        </div>
        <div className="dimension-scene">
          <div className="dimension-scene-glow" />
          <div className="dimension-axis-label dimension-axis-top">CASH FLOW / INDEX</div>
          <div className="dimension-floor-grid" />
          <div className="dimension-bars" aria-hidden="true">
            <i style={{"--bar-h":"38%","--bar-delay":"-.4s"} as React.CSSProperties} />
            <i style={{"--bar-h":"55%","--bar-delay":"-.9s"} as React.CSSProperties} />
            <i style={{"--bar-h":"47%","--bar-delay":"-1.4s"} as React.CSSProperties} />
            <i style={{"--bar-h":"72%","--bar-delay":"-1.9s"} as React.CSSProperties} />
            <i style={{"--bar-h":"64%","--bar-delay":"-2.4s"} as React.CSSProperties} />
            <i style={{"--bar-h":"88%","--bar-delay":"-2.9s"} as React.CSSProperties} />
            <i style={{"--bar-h":"78%","--bar-delay":"-3.4s"} as React.CSSProperties} />
          </div>
          <svg className="dimension-flow-svg" viewBox="0 0 720 300" role="img" aria-label="Futuristic three-dimensional cashflow visualization with animated income, expense and forecast paths">
            <defs>
              <linearGradient id="dimIncome" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#8cf6df"/><stop offset=".5" stopColor="#2ec6a0"/><stop offset="1" stopColor="#328fc2"/></linearGradient>
              <linearGradient id="dimExpense" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#f6d08b"/><stop offset="1" stopColor="#d68b55"/></linearGradient>
              <linearGradient id="dimFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#39d5ae" stopOpacity=".3"/><stop offset="1" stopColor="#39d5ae" stopOpacity="0"/></linearGradient>
              <filter id="dimGlow"><feGaussianBlur stdDeviation="5" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
            </defs>
            <path className="dimension-back-plane" d="M58 80 L590 18 L680 76 L148 142Z"/>
            <path className="dimension-side-plane" d="M148 142 L680 76 L680 210 L148 278Z"/>
            <path className="dimension-base-plane" d="M58 80 L148 142 L148 278 L58 216Z"/>
            <path className="dimension-grid-lines" d="M58 80L148 142L680 76 M58 114L148 176L680 110 M58 148L148 210L680 144 M58 182L148 244L680 178 M58 216L148 278L680 212 M164 140L164 276 M270 127L270 263 M376 114L376 250 M482 101L482 237 M588 88L588 224"/>
            <path className="dimension-income-area" d="M82 177 C150 159 180 193 244 145 S330 112 382 133 S475 80 532 92 S610 54 650 46 L650 214 L82 280Z"/>
            <path className="dimension-income-path" d="M82 177 C150 159 180 193 244 145 S330 112 382 133 S475 80 532 92 S610 54 650 46"/>
            <path className="dimension-expense-path" d="M82 219 C145 204 190 225 244 194 S330 177 382 189 S475 153 532 166 S610 129 650 124"/>
            <path className="dimension-forecast-path" d="M532 92 Q590 56 650 46"/>
            <path className="dimension-particle-path" d="M82 177 C150 159 180 193 244 145 S330 112 382 133 S475 80 532 92 S610 54 650 46"/>
            <circle className="dimension-node dimension-node-a" cx="244" cy="145" r="5"/><circle className="dimension-node dimension-node-b" cx="382" cy="133" r="5"/><circle className="dimension-node dimension-node-c" cx="532" cy="92" r="6"/><circle className="dimension-node dimension-node-d" cx="650" cy="46" r="6"/>
            <g className="dimension-float-label" transform="translate(520 112)"><rect width="126" height="42" rx="8"/><text x="11" y="16">FLOW MOMENTUM</text><text className="dimension-float-value" x="11" y="32">RISING ↗</text></g>
          </svg>
          <div className="dimension-axis-label dimension-axis-bottom"><span>START</span><span>WEEK 1</span><span>WEEK 2</span><span>WEEK 3</span><span>DAY 30</span></div>
          <div className="dimension-scan-orb" />
        </div>
        <div className="dimension-chart-foot"><span><i /> Animated projection model</span><b>Illustrative visualization — not transaction history</b></div>
      </div>
      <div className="money-universe-mantra"><span>↗</span> Know your flow. <b>Make your next move count.</b></div>
    </section>
  );
}
