import holeImg from '../assets/punch-hole.png';

// Zig-zag like the pass: odd slots low, even slots high.
const SLOTS = [
  { x: 40, y: 92 },
  { x: 128, y: 40 },
  { x: 222, y: 92 },
  { x: 316, y: 40 },
  { x: 410, y: 92 },
];

/**
 * The five punch circles. The dashed line through them is drawn by
 * <TrailLine> at the section level so it can span the full width.
 * `punches` is the card's punch array (null = open); omit for all-open.
 */
export default function PunchTrail({ punches = [], className = '' }) {
  return (
    <div className={`trail ${className}`} aria-hidden="true">
      {SLOTS.map((s, i) => {
        const p = punches[i];
        return (
          <div key={i} className="trail-dot" style={{ left: `${(s.x / 450) * 100}%`, top: `${(s.y / 132) * 100}%` }}>
            <span>{i + 1}</span>
            {p && (
              <img
                src={holeImg}
                alt=""
                className="trail-hole"
                style={{ transform: `translate(calc(-50% + 6%), calc(-50% - 6%)) rotate(${p.rotate}deg)` }}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}
