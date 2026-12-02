import amesLogo from '../assets/discover-ames-logo.png';

const NAV = ['Stay', 'Do', 'Eat & Drink', 'Shop', 'Plan'];

/** Mock of the Discover Ames site header (non-functional links). */
export default function AmesHeader() {
  return (
    <header className="da-header">
      <div className="da-header-inner">
        <a className="da-logo" href="#info" aria-label="Discover Ames home">
          <img src={amesLogo} alt="Discover Ames" />
        </a>
        <nav className="da-nav" aria-label="Discover Ames">
          {NAV.map((n) => (
            <span key={n} className={n === 'Eat & Drink' ? 'is-active' : ''}>{n}</span>
          ))}
          <span>
            More
            <svg viewBox="0 0 10 6" width="9" height="6" aria-hidden="true"><path d="M1 1l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.8" /></svg>
          </span>
        </nav>
        <div className="da-tools">
          <label className="da-search">
            <input type="search" placeholder="Search..." aria-label="Search" />
            <svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true"><circle cx="6.5" cy="6.5" r="5" fill="none" stroke="currentColor" strokeWidth="1.6" /><path d="M10.3 10.3 15 15" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
          </label>
          <svg className="da-heart" viewBox="0 0 24 22" width="26" height="24" aria-hidden="true"><path d="M12 21.5 10.3 20C4.1 14.4 0 10.7 0 6.2 0 2.7 2.7 0 6.2 0c2 0 3.9.9 5.1 2.4h1.4C13.9.9 15.8 0 17.8 0 21.3 0 24 2.7 24 6.2c0 4.5-4.1 8.2-10.3 13.8L12 21.5Z" fill="currentColor" /></svg>
        </div>
      </div>
    </header>
  );
}
