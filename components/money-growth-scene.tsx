type MoneyGrowthSceneProps = {
  income: string;
  savings: string;
  balance: string;
};

export default function MoneyGrowthScene({ income, savings, balance }: MoneyGrowthSceneProps) {
  return (
    <section className="money-universe" aria-label="Your money universe and live monthly financial snapshot">
      <div className="money-universe-head">
        <div>
          <span className="money-universe-kicker">MY MONEY FLOW · YOUR FINANCIAL UNIVERSE</span>
          <h2>Your money.<br /><em>Your momentum.</em></h2>
          <p>Give every dollar a direction. Build the future you want, one smart move at a time.</p>
        </div>
        <span className="money-universe-status"><i /> LIVE SNAPSHOT</span>
      </div>

      <div className="money-universe-stage" aria-hidden="true">
        <div className="universe-nebula nebula-a" />
        <div className="universe-nebula nebula-b" />
        <div className="universe-grid" />
        <div className="universe-orbit orbit-a" />
        <div className="universe-orbit orbit-b" />
        <div className="universe-orbit orbit-c" />
        <div className="universe-planet">
          <div className="universe-planet-shine" />
          <div className="universe-planet-ring" />
          <div className="universe-planet-mark">
            <span className="universe-planet-symbol">$</span>
            <span className="universe-planet-word">MONEY IN MOTION</span>
          </div>
        </div>
        <div className="universe-token token-a"><span>$</span></div>
        <div className="universe-token token-b"><span>↗</span></div>
        <div className="universe-token token-c"><span>¢</span></div>
        <div className="universe-token token-d"><span>+</span></div>
        <span className="universe-star universe-star-a">✦</span>
        <span className="universe-star universe-star-b">✧</span>
        <span className="universe-star universe-star-c">✦</span>
        <span className="universe-star universe-star-d">✧</span>
        <div className="universe-stage-caption"><span>01</span> BUILD YOUR BASE <i /> <span>02</span> GROW YOUR GOALS</div>
      </div>

      <div className="money-universe-metrics">
        <article className="universe-metric universe-metric-income">
          <span className="universe-metric-label"><i /> MONTHLY INCOME</span>
          <strong>{income}</strong>
          <small>Your money coming in</small>
        </article>
        <article className="universe-metric universe-metric-savings">
          <span className="universe-metric-label"><i /> MONTHLY SAVINGS</span>
          <strong>{savings}</strong>
          <small>Future you will thank you</small>
        </article>
        <article className="universe-metric universe-metric-balance">
          <span className="universe-metric-label"><i /> AVAILABLE BALANCE</span>
          <strong>{balance}</strong>
          <small>Room to move forward</small>
        </article>
      </div>
      <div className="money-universe-mantra"><span>✦</span> Small steps today. <b>More freedom tomorrow.</b></div>
    </section>
  );
}
