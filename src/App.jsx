import { useEffect, useState } from 'react';
import WalletPhone from './components/WalletPhone.jsx';
import Placeholder from './components/Placeholder.jsx';
import InfoPage from './pages/InfoPage.jsx';
import MyCardPage from './pages/MyCardPage.jsx';
import { useCard } from './useCard.js';
import { SEASONS, SEASON_ORDER } from './data/seasons.js';
import digiPunchLogo from './assets/digipunch-logo.png';

const VIEWS = [
  { id: 'card', label: 'Punch Card' },
  { id: 'info', label: 'Discover Ames Page' },
  { id: 'gallery', label: 'Gallery' },
];

// Sub-pages that live under a top-level tab.
const SUBPAGES = { 'my-card': 'info' };

// Hash routing works on GitHub Pages with no server config: #card, #info, #my-card, #gallery
function useHashView() {
  const read = () => {
    const h = window.location.hash.replace('#', '');
    return VIEWS.some((v) => v.id === h) || SUBPAGES[h] ? h : 'card';
  };
  const [view, setView] = useState(read);
  useEffect(() => {
    const on = () => {
      setView(read());
      document.querySelector('.main')?.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', on);
    return () => window.removeEventListener('hashchange', on);
  }, []);
  return [view, (v) => (window.location.hash = v)];
}

function CardView({ state }) {
  const { card, setSeason, reset, newRandomCard, punchedCount } = state;

  return (
    <div className="card-view">
      <aside className="demo-panel">
        <h2>Try it</h2>
        <ol className="demo-steps">
          <li>
            <b>Double-click the side button</b> on the right edge of the phone to present the pass at
            checkout and earn your next punch.
          </li>
          <li>
            <b>Tap the card</b> to flip it and see every challenge.
          </li>
        </ol>

        <div className="demo-group">
          <div className="demo-label">Season</div>
          <div className="seg">
            {SEASON_ORDER.map((s) => (
              <button
                key={s}
                type="button"
                className={card.season === s ? 'is-on' : ''}
                onClick={() => setSeason(s)}
                style={{ '--chip': SEASONS[s].band }}
              >
                {SEASONS[s].label}
              </button>
            ))}
          </div>
        </div>

        <div className="demo-group">
          <div className="demo-label">Card · {punchedCount}/5 punched</div>
          <div className="demo-actions">
            <button type="button" className="btn" onClick={reset}>Clear punches</button>
            <button type="button" className="btn" onClick={newRandomCard}>New random card</button>
          </div>
        </div>
      </aside>

      <div className="phone-stage">
        <WalletPhone state={state} />
      </div>
    </div>
  );
}

export default function App() {
  const [view, setView] = useHashView();
  const state = useCard(); // shared by the wallet and the Discover Ames pages
  const tab = SUBPAGES[view] ?? view;

  return (
    <div className="app">
      <nav className="topnav">
        <div className="topnav-brand">
          <img src={digiPunchLogo} alt="digiPunch" />
          <span>Prototype</span>
        </div>
        <div className="topnav-tabs" role="tablist">
          {VIEWS.map((v) => (
            <button
              key={v.id}
              type="button"
              role="tab"
              aria-selected={tab === v.id}
              className={tab === v.id ? 'is-on' : ''}
              onClick={() => setView(v.id)}
            >
              {v.label}
            </button>
          ))}
        </div>
      </nav>

      <main className="main">
        {view === 'card' && <CardView state={state} />}
        {view === 'info' && <InfoPage onCheck={() => setView('my-card')} />}
        {view === 'my-card' && <MyCardPage state={state} />}
        {view === 'gallery' && (
          <Placeholder title="Gallery" note="Posters, stickers and marketing images will live here." />
        )}
      </main>
    </div>
  );
}
