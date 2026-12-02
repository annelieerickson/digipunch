import { useLayoutEffect, useRef, useState } from 'react';
import AmesHeader from '../components/AmesHeader.jsx';
import Ticket from '../components/Ticket.jsx';
import PunchTrail from '../components/PunchTrail.jsx';
import TrailLine from '../components/TrailLine.jsx';
import { REWARDS, RESHUFFLES_PER_CARD, WILDCARD } from '../data/challenges.js';
import { seasonDates } from '../data/seasons.js';
import './InfoPage.css';

function RewardTicket({ state }) {
  const { card, reward, setReward, punchedCount } = state;
  const total = card.punches.length;
  const dashRef = useRef(null);
  const [notchY, setNotchY] = useState(400);

  // Keep the side notches lined up with the dashed line as content reflows.
  useLayoutEffect(() => {
    const el = dashRef.current;
    if (!el) return;
    const measure = () => setNotchY(el.offsetTop + 1);
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el.parentElement);
    return () => ro.disconnect();
  }, []);

  const unlocked = punchedCount === total;

  return (
    <Ticket className="reward" radius={16} notchY={`${notchY}px`} border={2} color="#000e5b" fill="#fff">
      <div className="reward-strip" />
      <fieldset className="reward-options">
        <legend className="sr-only">Choose your reward</legend>
        {REWARDS.map((r) => (
          <label key={r.id} className={`reward-opt ${r.id === card.rewardId ? 'is-on' : ''}`}>
            <input type="radio" name="reward" checked={r.id === card.rewardId} onChange={() => setReward(r.id)} />
            <span className="reward-radio" aria-hidden="true" />
            <span className="reward-text">
              <span>{r.title}</span>
              <b>{r.business}</b>
            </span>
          </label>
        ))}
      </fieldset>
      <div className="reward-dash" ref={dashRef} />
      <div className="reward-summary">
        <div className="reward-eyebrow">Your reward</div>
        <div className="reward-name">
          {reward.title} at {reward.business}
        </div>
        <p>
          {unlocked
            ? 'Unlocked! Show your card to the cashier to redeem.'
            : `Unlocks at ${total} of ${total} punches. Show to cashier to redeem.`}
        </p>
      </div>
    </Ticket>
  );
}

// My Card line: comes in low from the left under the headline, threads the
// punches on the right, and exits off the top-right corner.
const mcLead = (first, { h }) => [
  { x: -40, y: h - 18 },
  { x: first.x * 0.55, y: h - 30 },
  { x: first.x - 80, y: first.y + 50 },
];
const mcTail = (last, { w }) => [
  { x: last.x + 70, y: last.y - 60 },
  { x: w + 40, y: 10 },
];

export default function MyCardPage({ state }) {
  const { card, challenges, punchedCount, reshuffleChallenge, canReshuffle } = state;
  const { daysLeft } = seasonDates(card.season);
  const total = card.punches.length;

  return (
    <div className="da">
      <AmesHeader />

      <section className="mc-hero">
        <TrailLine className="trail-line--hero" lead={mcLead} tail={mcTail} />
        <div className="da-wrap mc-hero-grid">
          <div>
            <nav className="mc-crumbs" aria-label="Breadcrumb">
              <a href="#info">digiPunch</a>
              <span aria-hidden="true">/</span>
              <span>My Card</span>
            </nav>
            <span className="mc-days">{daysLeft} days left</span>
            <h1>
              {punchedCount} of {total} punched
            </h1>
            <a className="mc-wallet-link" href="#card">
              View in wallet
              <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </a>
          </div>
          <PunchTrail className="trail--mycard" punches={card.punches} />
        </div>
      </section>

      <section className="mc-body">
        <div className="da-wrap mc-grid">
          <div className="mc-head-l">
            <h2>Your challenges</h2>
            <p className="da-sub">
              Not feeling one? Reshuffle it for a different Main Street challenge. Punched challenges stay put.
            </p>
            <span className="mc-reshuffles">
              {card.reshufflesLeft} of {RESHUFFLES_PER_CARD} reshuffles left
            </span>
          </div>

          <div className="mc-head-r">
            <h2>Your reward</h2>
            <p className="da-sub">
              Choose your reward for completing the punch card. You can change it any time before you redeem.
            </p>
          </div>

          <div className="mc-body-l">
            <ol className="mc-list">
              {challenges.map((c, i) => {
                const punched = !!card.punches[i];
                return (
                  <li key={`${i}-${c.id}`} className="mc-row">
                    <span className="mc-num">{i + 1}</span>
                    <div className="mc-row-text">
                      <h3>{c.fullName}</h3>
                      <p>{c.description}</p>
                    </div>
                    {punched ? (
                      <span className="mc-pill mc-pill--punched">
                        <svg viewBox="0 0 12 12" width="13" height="13" aria-hidden="true"><path d="M2.2 6.4 4.8 9 9.8 3.4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                        Punched
                      </span>
                    ) : c.id === WILDCARD.id ? (
                      <span className="mc-pill mc-pill--open">Any shop</span>
                    ) : (
                      <button
                        type="button"
                        className="mc-pill mc-pill--reshuffle"
                        onClick={() => reshuffleChallenge(i)}
                        disabled={!canReshuffle(i)}
                      >
                        <svg viewBox="0 0 20 20" width="15" height="15" aria-hidden="true"><path d="M3 6h9l-2.5-2.5M17 14H8l2.5 2.5M14 6c2 0 3 1.5 3 3.5M6 14c-2 0-3-1.5-3-3.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
                        Reshuffle
                      </button>
                    )}
                  </li>
                );
              })}
            </ol>
          </div>

          <div className="mc-body-r">
            <RewardTicket state={state} />
          </div>
        </div>
      </section>

      <footer className="da-footer">
        <div className="da-wrap">digiPunch × Discover Ames · Student UX concept prototype</div>
      </footer>
    </div>
  );
}
