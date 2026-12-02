import { SEASONS } from '../data/seasons.js';

/** Simplified punch card illustration for a season (images in public/seasons/). */
export default function MiniCard({ season }) {
  const s = SEASONS[season];
  return <img className="mini" src={`${import.meta.env.BASE_URL}${s.mini}`} alt={`${s.label} punch card`} />;
}
