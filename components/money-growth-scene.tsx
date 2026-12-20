import Cashflow3DScene from "./cashflow-3d-scene";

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
        <Cashflow3DScene />

      </div>
      <div className="money-universe-mantra"><span>↗</span> Know your flow. <b>Make your next move count.</b></div>
    </section>
  );
}
