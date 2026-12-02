import './Ticket.css';

/**
 * Ticket silhouette with corner bites and a notch on each side, sized to its
 * content (unlike the wallet pass, which is a fixed shape).
 *
 *   radius   bite radius in px
 *   notchY   vertical center of the side notches (any CSS length, e.g. '132px' or '76%')
 *   border   outline width in px (0 for a solid ticket)
 *   color    outline color (or fill color when border = 0)
 *   fill     inside color when there is an outline
 */
export default function Ticket({
  radius = 22,
  notchY = '50%',
  border = 0,
  color = '#fff',
  fill = '#fff',
  className = '',
  style,
  children,
}) {
  return (
    <div
      className={`ticket ${className}`}
      style={{ '--r': `${radius}px`, '--ny': notchY, '--b': `${border}px`, '--tc': color, '--tf': fill, ...style }}
    >
      {border > 0 && <div className="ticket-inner" />}
      <div className="ticket-content">{children}</div>
    </div>
  );
}
