import amesLogo from '../assets/discover-ames-logo.png';
import digiPunchLogo from '../assets/digipunch-logo.png';
import holeImg from '../assets/punch-hole.png';
import { SEASONS, seasonDates } from '../data/seasons.js';
import FitText from './FitText.jsx';
import './PunchCard.css';

// Punch circle centers in card design px (card is 380 × 447).
const CIRCLES = [
  { x: 49, y: 187 },
  { x: 118, y: 144 },
  { x: 188, y: 187 },
  { x: 258, y: 144 },
  { x: 327, y: 187 },
];

function Header({ side }) {
  return (
    <div className={`pc-brand pc-brand--${side}`}>
      <img className="pc-ames" src={amesLogo} alt="Discover Ames" draggable="false" />
      <span className="pc-x" aria-hidden="true">x</span>
      <img className="pc-digi" src={digiPunchLogo} alt="digiPunch" draggable="false" />
    </div>
  );
}

function Front({ state, theme, dates, justPunched }) {
  const { card, challenges, reward, punchedCount, nextIndex } = state;
  const done = nextIndex === -1;
  const next = challenges[nextIndex];

  return (
    <div className="pc-shape pc-front">
      <Header side="front" />
      <div className="pc-count">
        <div className="pc-count-label">PUNCHES</div>
        <div className="pc-count-value">
          {punchedCount}/{card.punches.length}
        </div>
      </div>

      <div className="pc-band" style={theme}>
        <div className="pc-band-title">{SEASONS[card.season].label} Challenges</div>
        <div className="pc-days">
          <b>{dates.daysLeft}</b> days left
        </div>

        {CIRCLES.map((c, i) => {
          const p = card.punches[i];
          return (
            <div key={i} className="pc-circle" style={{ left: c.x, top: c.y - 62 }}>
              <span>{i + 1}</span>
              {p && (
                <img
                  className={`pc-hole ${justPunched === i ? 'pc-hole--new' : ''}`}
                  src={holeImg}
                  alt=""
                  draggable="false"
                  style={{
                    '--r': `${p.rotate}deg`,
                    '--dx': `${p.dx}px`,
                    '--dy': `${p.dy}px`,
                  }}
                />
              )}
            </div>
          );
        })}
      </div>

      <div className="pc-next">
        {done ? (
          <>
            <div className="pc-label">ALL CHALLENGES COMPLETE</div>
            <div className="pc-big">Reward Unlocked!</div>
            <div className="pc-small">Show this card to redeem your reward</div>
          </>
        ) : (
          <>
            <div className="pc-label">NEXT CHALLENGE: {nextIndex + 1}</div>
            <FitText className="pc-big" max={28.3} min={18}>{next.name}</FitText>
            <div className="pc-small">{next.description}</div>
          </>
        )}
      </div>

      <div className="pc-dash" />

      <div className="pc-reward">
        <div className="pc-label">
          REWARD <span className="pc-red" aria-hidden="true">-</span> <span className="pc-label-light">Collect {card.punches.length} punches to redeem</span>
        </div>
        <div className="pc-big">{reward.title}</div>
        <div className="pc-small pc-small--lg">At {reward.business}</div>
      </div>
    </div>
  );
}

function Back({ state, theme, dates }) {
  const { card, challenges } = state;
  return (
    <div className="pc-shape pc-back">
      <Header side="back" />
      <div className="pc-back-title">{SEASONS[card.season].label} Challenges</div>
      <div className="pc-back-dates">
        <div>
          {dates.range.split(' - ')[0]} <span className="pc-red" aria-hidden="true">-</span><span className="sr-only">to</span> {dates.range.split(' - ')[1]}
        </div>
        <div className="pc-back-days">
          <b>{dates.daysLeft}</b> days left
        </div>
      </div>

      <div className="pc-panel" style={theme}>
        {challenges.map((c, i) => (
          <div key={c.id} className="pc-row">
            <div className="pc-row-num">{i + 1}</div>
            <div className="pc-row-text">
              <FitText className="pc-row-name" max={17.5} min={13}>{c.name}</FitText>
              <div className="pc-row-desc">{c.description}</div>
            </div>
            {card.punches[i] ? (
              <div className="pc-pill pc-pill--punched">
                <svg viewBox="0 0 12 12" aria-hidden="true">
                  <path d="M2.2 6.4 4.8 9 9.8 3.4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                Punched
              </div>
            ) : (
              <div className="pc-pill pc-pill--open">Open</div>
            )}
          </div>
        ))}
      </div>

      <div className="pc-footer">Show this punch card at checkout.<br />Challenges can be completed in any order.</div>
    </div>
  );
}

// Absolute URL for a file in public/. url() inside a CSS variable resolves
// against the stylesheet that uses it (dist/assets/ on GitHub Pages), so a
// relative path would point at the wrong folder once deployed.
const assetUrl = (path) => new URL(`${import.meta.env.BASE_URL}${path}`, document.baseURI).href;

/**
 * The digiPunch pass. Renders at its 380 × 447 design size; scale it with
 * the `scale` prop (uses CSS zoom so layout and clicks stay correct).
 */
export default function PunchCard({ state, flipped, onFlip, justPunched, scale = 1, shake }) {
  const s = SEASONS[state.card.season];
  const theme = {
    '--band': s.band,
    '--tex-front': `url("${assetUrl(s.front)}")`,
    '--tex-back': `url("${assetUrl(s.back)}")`,
  };
  const dates = seasonDates(state.card.season);

  return (
    <div className={`pc ${shake ? 'pc--shake' : ''}`} style={{ zoom: scale }}>
      <button
        type="button"
        className={`pc-flipper ${flipped ? 'is-flipped' : ''}`}
        onClick={onFlip}
        aria-label={flipped ? 'Show front of punch card' : 'Show back of punch card'}
      >
        <div className="pc-face pc-face--front">
          <Front state={state} theme={theme} dates={dates} justPunched={justPunched} />
        </div>
        <div className="pc-face pc-face--back">
          <Back state={state} theme={theme} dates={dates} />
        </div>
      </button>
    </div>
  );
}
