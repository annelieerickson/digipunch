import { useEffect, useRef, useState } from 'react';
import { CATEGORIES, GALLERY } from '../data/gallery.js';
import './GalleryPage.css';

const src = (file) => `${import.meta.env.BASE_URL}${file}`;

function Lightbox({ items, index, onClose, onStep }) {
  const ref = useRef(null);
  const item = items[index];

  useEffect(() => {
    const d = ref.current;
    if (!d.open) d.showModal(); // native dialog: traps focus, Esc closes
    const onKey = (e) => {
      if (e.key === 'ArrowRight') onStep(1);
      if (e.key === 'ArrowLeft') onStep(-1);
    };
    d.addEventListener('keydown', onKey);
    return () => d.removeEventListener('keydown', onKey);
  }, [onStep]);

  return (
    <dialog
      ref={ref}
      className="lb"
      aria-label={item.title}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && ref.current.close()}
    >
      <button type="button" className="lb-close" onClick={() => ref.current.close()} aria-label="Close">
        <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true"><path d="M4 4l12 12M16 4 4 16" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" /></svg>
      </button>
      {items.length > 1 && (
        <>
          <button type="button" className="lb-nav lb-nav--prev" onClick={() => onStep(-1)} aria-label="Previous image">
            <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
          <button type="button" className="lb-nav lb-nav--next" onClick={() => onStep(1)} aria-label="Next image">
            <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
        </>
      )}
      <figure className="lb-figure">
        <img className={item.framed ? 'is-framed' : ''} src={src(item.file)} alt={item.title} width={item.width} height={item.height} />
        <figcaption>
          <strong>{item.title}</strong>
          <span>{item.caption}</span>
          <span className="lb-count">{index + 1} / {items.length}</span>
        </figcaption>
      </figure>
    </dialog>
  );
}

export default function GalleryPage() {
  const [filter, setFilter] = useState('all');
  const [open, setOpen] = useState(null); // index into `items`
  const items = filter === 'all' ? GALLERY : GALLERY.filter((g) => g.category === filter);
  const step = (d) => setOpen((i) => (i + d + items.length) % items.length);

  return (
    <div className="gal">
      <header className="gal-hero">
        <div className="gal-wrap">
          <p className="gal-eyebrow">digiPunch × Discover Ames</p>
          <h1>Campaign gallery</h1>
          <p className="gal-lede">The pass, print pieces and how they show up on Main Street.</p>
          <div className="gal-filters" role="group" aria-label="Filter by type">
            {CATEGORIES.map((c) => (
              <button
                key={c.id}
                type="button"
                aria-pressed={filter === c.id}
                className={filter === c.id ? 'is-on' : ''}
                onClick={() => setFilter(c.id)}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>
      </header>

      <main className="gal-wrap gal-grid">
        {items.map((g, i) => (
          <figure key={g.file} className="gal-item">
            <button type="button" className={`gal-thumb ${g.framed ? 'is-framed' : ''}`} onClick={() => setOpen(i)} aria-label={`Open ${g.title}`}>
              <img src={src(g.file)} alt={g.title} width={g.width} height={g.height} loading="lazy" />
            </button>
            <figcaption>
              <strong>{g.title}</strong>
              <span>{g.caption}</span>
            </figcaption>
          </figure>
        ))}
      </main>

      {open !== null && <Lightbox items={items} index={open} onClose={() => setOpen(null)} onStep={step} />}
    </div>
  );
}
