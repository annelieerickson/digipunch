/* Seasonal themes. `start` / `end` are MM-DD (end is inclusive).
   `front` / `back` are transparent texture PNGs in public/backgrounds/,
   drawn over the `band` color. */

export const SEASONS = {
  winter: {
    label: 'Winter',
    band: '#98ceee',
    start: '12-01',
    end: '02-28',
    front: 'backgrounds/winter-front.png', // band on the front
    back: 'backgrounds/winter-back.png', // challenge panel on the back
    mini: 'seasons/winter.png', // simplified card on the info page
  },
  spring: {
    label: 'Spring',
    band: '#f6d3e4',
    start: '03-01',
    end: '05-31',
    front: 'backgrounds/spring-front.png', // band on the front
    back: 'backgrounds/spring-back.png', // challenge panel on the back
    mini: 'seasons/spring.png', // simplified card on the info page
  },
  summer: {
    label: 'Summer',
    band: '#dff67a',
    start: '06-01',
    end: '08-31',
    front: 'backgrounds/summer-front.png', // band on the front
    back: 'backgrounds/summer-back.png', // challenge panel on the back
    mini: 'seasons/summer.png', // simplified card on the info page
  },
  fall: {
    label: 'Fall',
    band: '#eeccae',
    start: '09-01',
    end: '11-30',
    front: 'backgrounds/fall-front.png', // band on the front
    back: 'backgrounds/fall-back.png', // challenge panel on the back
    mini: 'seasons/fall.png', // simplified card on the info page
  },
};

export const SEASON_ORDER = ['winter', 'spring', 'summer', 'fall'];

const md = (s) => s.split('-').map(Number); // 'MM-DD' -> [m, d]

/** Season key that contains `date`. */
export function seasonFor(date = new Date()) {
  const n = (date.getMonth() + 1) * 100 + date.getDate();
  for (const key of SEASON_ORDER) {
    const [sm, sd] = md(SEASONS[key].start);
    const [em, ed] = md(SEASONS[key].end);
    const s = sm * 100 + sd;
    const e = em * 100 + ed;
    if (s <= e ? n >= s && n <= e : n >= s || n <= e) return key;
  }
  return 'winter';
}

/** { range: 'MM/DD - MM/DD', daysLeft } for a season, relative to `today`.
    If the season isn't the current one, daysLeft is its full length. */
export function seasonDates(key, today = new Date()) {
  const { start, end } = SEASONS[key];
  const [sm, sd] = md(start);
  const [em, ed] = md(end);
  const fmt = (m, d) => `${String(m).padStart(2, '0')}/${String(d).padStart(2, '0')}`;
  const day = 24 * 60 * 60 * 1000;
  const t = new Date(today.getFullYear(), today.getMonth(), today.getDate());

  let startDate = new Date(t.getFullYear(), sm - 1, sd);
  if (startDate > t && seasonFor(t) === key) startDate.setFullYear(t.getFullYear() - 1);
  let endDate = new Date(startDate.getFullYear(), em - 1, ed);
  if (endDate < startDate) endDate.setFullYear(endDate.getFullYear() + 1);

  const daysLeft =
    seasonFor(t) === key
      ? Math.round((endDate - t) / day) + 1
      : Math.round((endDate - startDate) / day) + 1;

  return { range: `${fmt(sm, sd)} - ${fmt(em, ed)}`, daysLeft };
}
