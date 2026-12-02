import { useLayoutEffect, useRef } from 'react';

/**
 * Single-line text that shrinks its font size (down to `min` px) until it
 * fits its container — a safety net for long business names on the pass.
 */
export default function FitText({ children, max, min = 12, className = '' }) {
  const ref = useRef(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const fit = () => {
      let size = max;
      el.style.fontSize = `${size}px`;
      while (el.scrollWidth > el.clientWidth + 0.5 && size > min) {
        size -= 0.5;
        el.style.fontSize = `${size}px`;
      }
    };
    fit();
    document.fonts?.ready.then(fit);
  }, [children, max, min]);

  return (
    <div ref={ref} className={className} style={{ whiteSpace: 'nowrap', overflow: 'hidden', fontSize: max }}>
      {children}
    </div>
  );
}
