type MoneyGrowthSceneProps = {
  income: string;
  savings: string;
  balance: string;
};

export default function MoneyGrowthScene({ income, savings, balance }: MoneyGrowthSceneProps) {
  return (
    <div className="money-growth-scene" aria-label="Motivational money growth illustration and live monthly figures">
      <div className="money-growth-topline">
        <span className="money-growth-kicker">YOUR FUTURE, IN MOTION</span>
        <span className="money-growth-live"><i /> YOUR PLAN</span>
      </div>
      <div className="money-growth-art" aria-hidden="true">
        <div className="money-growth-halo money-growth-halo-one" />
        <div className="money-growth-halo money-growth-halo-two" />
        <div className="money-growth-orbit money-growth-orbit-one" />
        <div className="money-growth-orbit money-growth-orbit-two" />
        <div className="money-growth-coin">
          <div className="money-growth-coin-inner">
            <span className="money-growth-coin-symbol">$</span>
            <span className="money-growth-coin-caption">GROWTH</span>
          </div>
        </div>
        <div className="money-growth-coin-small coin-small-one">$</div>
        <div className="money-growth-coin-small coin-small-two">$</div>
        <svg className="money-growth-path" viewBox="0 0 460 230" fill="none">
          <path className="money-growth-path-shadow" d="M24 194 C90 190 103 160 158 164 S232 126 275 129 S351 67 432 32" />
          <path className="money-growth-path-line" d="M24 194 C90 190 103 160 158 164 S232 126 275 129 S351 67 432 32" />
          <path className="money-growth-path-dash" d="M24 194 C90 190 103 160 158 164 S232 126 275 129 S351 67 432 32" />
          <circle cx="158" cy="164" r="5" className="money-growth-node" />
          <circle cx="275" cy="129" r="5" className="money-growth-node" />
          <circle cx="432" cy="32" r="7" className="money-growth-node-final" />
          <path d="M415 32h17V15" className="money-growth-arrow" />
        </svg>
        <div className="money-growth-platform" />
        <span className="money-growth-star star-one">✦</span>
        <span className="money-growth-star star-two">✧</span>
        <span className="money-growth-star star-three">✦</span>
      </div>
      <div className="money-growth-message">
        <span className="money-growth-eyebrow">A LITTLE PROGRESS ADDS UP</span>
        <h2>Small steps today.<br /><em>More freedom tomorrow.</em></h2>
        <p>Your goals deserve a plan. Your future deserves a chance to grow.</p>
      </div>
      <div className="money-growth-stats">
        <div><span>Monthly income</span><strong>{income}</strong></div>
        <div><span>Monthly savings</span><strong>{savings}</strong></div>
        <div><span>Available balance</span><strong>{balance}</strong></div>
      </div>
      <div className="money-growth-footer"><span>PLAN</span><b>→</b><span>GROW</span><b>→</b><span>THRIVE</span></div>
    </div>
  );
}
