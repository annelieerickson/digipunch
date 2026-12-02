import { useState } from 'react';
import { BUSINESSES } from '../data/challenges.js';

const mapsUrl = (address) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;

function LocationCard({ b, active, onClick }) {
  const img = b.image ? `${import.meta.env.BASE_URL}${b.image}` : null;
  return (
    <article className={`loc ${active ? 'is-active' : ''}`} onClick={onClick}>
      <div className={`loc-img ${img ? `loc-img--${b.imageFit === 'cover' ? 'cover' : 'contain'}` : ''}`}>
        {img ? (
          <img src={img} alt={b.name} loading="lazy" />
        ) : (
          <svg viewBox="0 0 48 40" width="44" height="36" aria-hidden="true">
            <path d="M4 18 24 4l20 14M8 16v20h32V16M19 36V24h10v12" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" />
          </svg>
        )}
      </div>
      <div className="loc-body">
        <h3>{b.name}</h3>
        <ul>
          <li>{b.website ? <a href={b.website} target="_blank" rel="noreferrer">Website</a> : <span>Website</span>}</li>
          <li>{b.phone ? <a href={`tel:${b.phone.replace(/[^\d+]/g, '')}`}>{b.phone}</a> : <span>Phone Number</span>}</li>
        </ul>
        {b.address ? (
          <a className="loc-dir" href={mapsUrl(b.address)} target="_blank" rel="noreferrer">Directions →</a>
        ) : (
          <span className="loc-dir">Directions →</span>
        )}
      </div>
    </article>
  );
}

/** Centered carousel: the active location is enlarged, neighbors peek in from the sides. */
export default function LocationsCarousel() {
  const n = BUSINESSES.length;
  const [i, setI] = useState(Math.min(2, n - 1));
  const go = (d) => setI((x) => (x + d + n) % n);

  return (
    <div className="carousel">
      <div className="carousel-viewport">
        <div className="carousel-track" style={{ '--i': i }}>
          {BUSINESSES.map((b, k) => (
            <LocationCard key={b.id} b={b} active={k === i} onClick={() => setI(k)} />
          ))}
        </div>
      </div>
      <div className="carousel-controls">
        <button type="button" onClick={() => go(-1)} aria-label="Previous location">
          <svg viewBox="0 0 24 24" width="20" height="20"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </button>
        <div className="carousel-dots">
          {BUSINESSES.map((b, k) => (
            <button key={b.id} type="button" className={k === i ? 'is-on' : ''} onClick={() => setI(k)} aria-label={b.name} />
          ))}
        </div>
        <button type="button" onClick={() => go(1)} aria-label="Next location">
          <svg viewBox="0 0 24 24" width="20" height="20"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </button>
      </div>
    </div>
  );
}
