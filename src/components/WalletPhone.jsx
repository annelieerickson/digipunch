import { useEffect, useRef, useState } from 'react';
import PunchCard from './PunchCard.jsx';
import './WalletPhone.css';

const PHONE_W = 417;

/** Scale factor that fits the phone inside its container. */
function useFitScale(ref) {
  const [scale, setScale] = useState(1);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => {
      const { width } = entry.contentRect;
      // Fit by width only. Shrinking to fit the window height would cancel out
      // browser zoom, so text could never be enlarged (WCAG 1.4.4); on short
      // windows the page scrolls instead. 16/8 leave room for the side buttons.
      setScale(Math.min(1, (width - 16) / (PHONE_W + 8)));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [ref]);
  return scale;
}

function StatusBar({ dark }) {
  return (
    <div className={`ios-status ${dark ? 'ios-status--dark' : ''}`}>
      <span className="ios-time">9:41</span>
      <span className="ios-island" />
      <span className="ios-icons" aria-hidden="true">
        <svg viewBox="0 0 18 12" width="18" height="12">
          <rect x="0" y="8" width="3" height="4" rx="1" fill="currentColor" />
          <rect x="5" y="5.5" width="3" height="6.5" rx="1" fill="currentColor" />
          <rect x="10" y="3" width="3" height="9" rx="1" fill="currentColor" />
          <rect x="15" y="0" width="3" height="12" rx="1" fill="currentColor" />
        </svg>
        <svg viewBox="0 0 16 12" width="16" height="12">
          <path d="M8 11.6 5.7 9.3a3.3 3.3 0 0 1 4.6 0L8 11.6Z M3.5 7.1a6.4 6.4 0 0 1 9 0l1.5-1.5a8.5 8.5 0 0 0-12 0l1.5 1.5Z M.3 3.9a11 11 0 0 1 15.4 0L16 3.6V3.5A13 13 0 0 0 0 3.5v.1l.3.3Z" fill="currentColor" />
        </svg>
        <svg viewBox="0 0 27 13" width="27" height="13">
          <rect x="0.5" y="0.5" width="23" height="12" rx="3.8" fill="none" stroke="currentColor" opacity="0.4" />
          <rect x="2" y="2" width="20" height="9" rx="2.5" fill="currentColor" />
          <path d="M25 4.5v4a2 2 0 0 0 0-4Z" fill="currentColor" opacity="0.45" />
        </svg>
      </span>
    </div>
  );
}

/**
 * Faux iPhone running Wallet, showing the digiPunch pass.
 * Double-click the side (power) button to "tap to pay" and earn the next punch.
 */
export default function WalletPhone({ state }) {
  const fitRef = useRef(null);
  const scale = useFitScale(fitRef);
  const [flipped, setFlipped] = useState(false);
  const [pay, setPay] = useState(null); // null | 'ready' | 'done' | 'full'
  const [justPunched, setJustPunched] = useState(-1);
  const [shake, setShake] = useState(false);
  const timers = useRef([]);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);
  const later = (fn, ms) => timers.current.push(setTimeout(fn, ms));

  const startPay = () => {
    if (pay) return;
    setFlipped(false);
    if (state.nextIndex === -1) {
      setPay('full');
      later(() => setPay(null), 1800);
      return;
    }
    const i = state.nextIndex;
    setPay('ready');
    later(() => {
      state.punchNext();
      setJustPunched(i);
      setShake(true);
      setPay('done');
    }, 1300);
    later(() => setShake(false), 1750);
    later(() => setPay(null), 2700);
  };

  return (
    <div className="phone-fit" ref={fitRef}>
      <div className="phone" style={{ zoom: scale }}>
        <div className="phone-btn phone-btn--action" />
        <div className="phone-btn phone-btn--volup" />
        <div className="phone-btn phone-btn--voldown" />
        <button
          type="button"
          className="phone-btn phone-btn--side"
          onDoubleClick={startPay}
          title="Double-click to punch"
          aria-label="Side button — double-click to present your punch card and earn a punch"
        />
        <div className="phone-glass">
          <div className={`ios-screen ${pay ? 'is-paying' : ''}`}>
            <StatusBar dark={!!pay} />

            <header className="wallet-head">
              <h1>Wallet</h1>
              <div className="wallet-head-btns" aria-hidden="true">
                <span className="wallet-round">
                  <svg viewBox="0 0 14 14" width="14" height="14"><path d="M7 1v12M1 7h12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
                </span>
                <span className="wallet-round">
                  <svg viewBox="0 0 16 4" width="16" height="4"><circle cx="2" cy="2" r="1.7" fill="currentColor" /><circle cx="8" cy="2" r="1.7" fill="currentColor" /><circle cx="14" cy="2" r="1.7" fill="currentColor" /></svg>
                </span>
              </div>
            </header>

            <div className="wallet-pass">
              <PunchCard
                state={state}
                flipped={flipped}
                onFlip={() => !pay && setFlipped((f) => !f)}
                justPunched={justPunched}
                shake={shake}
                scale={0.945}
              />
            </div>

            <p className="wallet-hint">
              {flipped ? 'Tap the card to see your punches' : 'Tap the card for challenge details'}
            </p>

            <div className="wallet-stack" aria-hidden="true">
              <div className="wallet-stack-card wallet-stack-card--1"><span>Debit</span><span>•••• 4021</span></div>
              <div className="wallet-stack-card wallet-stack-card--2"><span>Library Card</span></div>
            </div>

            {/* Tap-to-pay overlay */}
            <div className="pay-overlay" aria-live="polite">
              {pay === 'ready' && (
                <div className="pay-status">
                  <div className="pay-icon pay-icon--nfc">
                    <svg viewBox="0 0 48 48" width="48" height="48" aria-hidden="true">
                      <rect x="11" y="5" width="22" height="38" rx="5" fill="none" stroke="currentColor" strokeWidth="2.4" />
                      <path d="M37 18a9 9 0 0 1 0 12M41 14a15 15 0 0 1 0 20" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
                    </svg>
                  </div>
                  <div className="pay-text">Hold Near Reader</div>
                </div>
              )}
              {pay === 'done' && (
                <div className="pay-status">
                  <div className="pay-icon pay-icon--done">
                    <svg viewBox="0 0 48 48" width="48" height="48" aria-hidden="true">
                      <circle cx="24" cy="24" r="21" fill="none" stroke="currentColor" strokeWidth="2.6" />
                      <path className="pay-check" d="M14.5 24.5 21 31l12.5-14" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <div className="pay-text">Punched!</div>
                </div>
              )}
              {pay === 'full' && (
                <div className="pay-status">
                  <div className="pay-text">Card complete</div>
                  <div className="pay-sub">Redeem your reward at checkout</div>
                </div>
              )}
            </div>

            <div className="ios-home" />
          </div>
        </div>
      </div>
    </div>
  );
}
