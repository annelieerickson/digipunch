import { useState } from 'react';
import AmesHeader from '../components/AmesHeader.jsx';
import Ticket from '../components/Ticket.jsx';
import PunchTrail from '../components/PunchTrail.jsx';
import TrailLine from '../components/TrailLine.jsx';
import MiniCard from '../components/MiniCard.jsx';
import LocationsCarousel from '../components/LocationsCarousel.jsx';
import digiPunchLogo from '../assets/digipunch-logo.png';
import { SEASONS, SEASON_ORDER, seasonFor } from '../data/seasons.js';
import './InfoPage.css';

const STEPS = [
  { title: 'Sign Up', body: 'Enter your name and phone number. That’s it.' },
  { title: 'Add to Wallet', body: 'Tap the link we text you to add the card to your Apple or Google wallet.' },
  { title: 'Get Punched', body: 'Show your card at checkout to get your punch right away.' },
  { title: 'Claim your reward', body: 'Five punches unlock a reward of your choice.' },
];

function SignupTicket({ onCheck }) {
  const [mode, setMode] = useState('signup'); // 'signup' | 'check'
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ first: '', last: '', phone: '' });
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    if (mode === 'signup') setSent(true);
    else onCheck();
  };

  return (
    <Ticket className="signup" radius={20} notchY="116px" color="#fff">
      <div className="signup-strip" />
      <div className="signup-tabs" role="tablist">
        {[
          ['signup', 'Sign up'],
          ['check', 'Check your card'],
        ].map(([id, label]) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={mode === id}
            className={mode === id ? 'is-on' : ''}
            onClick={() => {
              setMode(id);
              setSent(false);
            }}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="signup-dash" />

      {sent ? (
        <div className="signup-body signup-sent">
          <div className="signup-check" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="28" height="28"><path d="M5 12.5 10 17.5 19 7" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </div>
          <h3>Check your texts{form.first ? `, ${form.first}` : ''}!</h3>
          <p>We sent a link to {form.phone || 'your phone'}. Tap it to add your punch card to your wallet.</p>
          <a className="btn-red" href="#card">See it in the wallet</a>
        </div>
      ) : (
        <form className="signup-body" onSubmit={submit}>
          <h3>{mode === 'signup' ? 'Get your punch card' : 'Check your punch card'}</h3>
          <p>
            {mode === 'signup'
              ? 'Just your name and phone number. We’ll text you a link to add the card to your wallet.'
              : 'You’ll be able to reshuffle challenges, select a reward, and check progress.'}
          </p>
          <div className="signup-grid">
            <label>
              <span>First Name</span>
              <input value={form.first} onChange={set('first')} placeholder="e.g. John" autoComplete="given-name" />
            </label>
            <label>
              <span>Last Name</span>
              <input value={form.last} onChange={set('last')} placeholder="e.g. Smith" autoComplete="family-name" />
            </label>
            <label className="span-2">
              <span>Phone Number</span>
              <input value={form.phone} onChange={set('phone')} placeholder="(515)-123-4567" inputMode="tel" autoComplete="tel" />
            </label>
          </div>
          <button type="submit" className="btn-red">
            {mode === 'signup' ? 'Get my punch card' : 'Check my punch card'}
          </button>
        </form>
      )}
    </Ticket>
  );
}

// Hero line: rises in from the bottom-left, threads the punches, dips
// under the sign-up ticket, then sweeps up off the right edge.
const heroLead = (first) => [
  { x: -40, y: first.y + 120 },
  { x: first.x - 95, y: first.y + 22 },
];
const heroTail = (last, { w, h }) =>
  w > 1100
    ? [
        { x: last.x + 90, y: last.y + 90 },
        { x: last.x + 260, y: h - 34 },
        { x: w * 0.8, y: h - 70 },
        { x: w + 40, y: h * 0.3 },
      ]
    : // stacked layout (form below): just sweep off to the right
      [
        { x: last.x + 80, y: last.y + 50 },
        { x: w + 40, y: last.y - 30 },
      ];

/** Decorative dashed swoosh that runs behind a section. */
function Swoosh({ d, className }) {
  return (
    <svg className={`swoosh ${className}`} viewBox="0 0 1440 600" preserveAspectRatio="none" aria-hidden="true">
      <path d={d} fill="none" stroke="currentColor" strokeWidth="3" strokeDasharray="18 16" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

export default function InfoPage({ onCheck }) {
  const today = new Date();
  const current = seasonFor(today);
  const idx = SEASON_ORDER.indexOf(current);
  const upcoming = (key) => {
    // Year the season next starts in (winter starts in December).
    const start = Number(SEASONS[key].start.split('-')[0]) - 1;
    const d = new Date(today.getFullYear(), start, 1);
    return d < today ? today.getFullYear() + 1 : today.getFullYear();
  };

  return (
    <div className="da">
      <AmesHeader />

      {/* ---------------- hero ---------------- */}
      <section className="da-hero">
        <TrailLine className="trail-line--hero" lead={heroLead} tail={heroTail} />
        <div className="da-wrap da-hero-grid">
          <div className="da-hero-copy">
            <img className="da-hero-logo" src={digiPunchLogo} alt="digiPunch" />
            <h1>
              Punch your way through <em>Main&nbsp;Street</em>
            </h1>
            <p className="da-lede">
              Five random local challenges on one digital punch card that lives in your phone’s wallet. Complete all
              five this season and redeem your chosen reward.
            </p>
            <PunchTrail className="trail--hero" />
            <p className="da-fine">Free · Apple Wallet &amp; Google Wallet compatible · No app to download</p>
          </div>
          <div className="da-hero-form">
            <SignupTicket onCheck={onCheck} />
          </div>
        </div>
      </section>

      {/* ---------------- how it works ---------------- */}
      <section className="da-how">
        <Swoosh className="swoosh--how" d="M-20 520 C 200 420, 300 380, 420 300 S 900 330, 1100 260 S 1350 120, 1460 80" />
        <div className="da-wrap">
          <h2>How it works</h2>
          <p className="da-sub">No app, no password. Just a card in your phone’s wallet that fills up as you explore Downtown Ames.</p>
          <ol className="da-steps">
            {STEPS.map((s, i) => (
              <li key={s.title}>
                <div className="da-step-head">
                  <span className="da-step-num">{i + 1}</span>
                  <h3>{s.title}</h3>
                </div>
                <p>{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ---------------- locations ---------------- */}
      <section className="da-locs">
        <div className="da-wrap da-center">
          <h2>Participating Locations</h2>
          <p className="da-sub">Complete challenges in any order.</p>
        </div>
        <LocationsCarousel />
      </section>

      {/* ---------------- seasons ---------------- */}
      <section className="da-seasons">
        <div className="da-wrap">
          <h2>New Challenges Every Season</h2>
          <p className="da-sub">
            Your card updates by itself on the first day of each season, with new art, new challenges, and a fresh set
            of punches. You don’t need to sign up again.
          </p>
          <div className="da-season-grid">
            {[...SEASON_ORDER.slice(idx), ...SEASON_ORDER.slice(0, idx)].map((key) => (
              <div key={key} className="da-season">
                <MiniCard season={key} />
                <h3>{SEASONS[key].label}</h3>
                {key === current ? (
                  <span className="da-season-now">Current</span>
                ) : (
                  <span className="da-season-soon">Coming {upcoming(key)}</span>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="da-footer">
        <div className="da-wrap">digiPunch × Discover Ames · Student UX concept prototype</div>
      </footer>
    </div>
  );
}
