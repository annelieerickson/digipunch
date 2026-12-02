import { useLayoutEffect, useRef, useState } from 'react';

/**
 * Dashed, organic line that runs the full width of its parent section and
 * passes through the center of every `.trail-dot` inside it.
 *
 * Drop it in as the first child of a `position: relative` section. It
 * re-measures whenever the section resizes.
 *
 *   lead(first, box)  -> extra points before the first punch
 *   tail(last, box)   -> extra points after the last punch
 * Each receives the punch center {x, y} and the section size {w, h}.
 */
export default function TrailLine({ lead, tail, className = '' }) {
  const ref = useRef(null);
  const [geo, setGeo] = useState({ w: 0, h: 0, d: '' });

  useLayoutEffect(() => {
    const svg = ref.current;
    const section = svg?.parentElement;
    if (!section) return;

    const measure = () => {
      const box = section.getBoundingClientRect();
      const dots = [...section.querySelectorAll('.trail-dot')].map((el) => {
        const r = el.getBoundingClientRect();
        return { x: r.left + r.width / 2 - box.left, y: r.top + r.height / 2 - box.top };
      });
      if (!dots.length) return;
      const size = { w: box.width, h: box.height };
      const pts = [...lead(dots[0], size), ...dots, ...tail(dots[dots.length - 1], size)];
      setGeo({ ...size, d: smoothPath(pts) });
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(section);
    document.fonts?.ready.then(measure);
    return () => ro.disconnect();
  }, [lead, tail]);

  return (
    <svg ref={ref} className={`trail-line ${className}`} width={geo.w} height={geo.h} aria-hidden="true">
      <path d={geo.d} fill="none" stroke="currentColor" strokeWidth="3" strokeDasharray="16 14" strokeLinecap="round" />
    </svg>
  );
}

/** Catmull-Rom spline through every point, as cubic Béziers. */
function smoothPath(p) {
  let d = `M${p[0].x} ${p[0].y}`;
  for (let i = 0; i < p.length - 1; i++) {
    const p0 = p[i - 1] ?? p[i];
    const p1 = p[i];
    const p2 = p[i + 1];
    const p3 = p[i + 2] ?? p2;
    const c1 = { x: p1.x + (p2.x - p0.x) / 6, y: p1.y + (p2.y - p0.y) / 6 };
    const c2 = { x: p2.x - (p3.x - p1.x) / 6, y: p2.y - (p3.y - p1.y) / 6 };
    d += `C${c1.x} ${c1.y} ${c2.x} ${c2.y} ${p2.x} ${p2.y}`;
  }
  return d;
}
