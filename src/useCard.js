import { useCallback, useEffect, useState } from 'react';
import { BUSINESSES, WILDCARD, REWARDS, CHALLENGES_PER_CARD, RESHUFFLES_PER_CARD } from './data/challenges.js';
import { seasonFor } from './data/seasons.js';

const STORAGE_KEY = 'digipunch.card.v1';

const challengePool = () => BUSINESSES.filter((b) => b.challenge !== false);

const shuffle = (arr) => {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

// Each punched hole gets its own tilt + nudge so they look hand-punched.
const randomHole = () => ({
  rotate: Math.round(Math.random() * 70 - 35),
  dx: Math.round(Math.random() * 4 - 2),
  dy: Math.round(Math.random() * 4 - 2),
});

export function newCard(season = seasonFor()) {
  const picks = shuffle(challengePool())
    .slice(0, CHALLENGES_PER_CARD - 1)
    .map((b) => b.id);
  return {
    season,
    challenges: [...picks, WILDCARD.id],
    rewardId: REWARDS[Math.floor(Math.random() * REWARDS.length)].id,
    punches: Array(CHALLENGES_PER_CARD).fill(null), // null | { rotate, dx, dy }
    reshufflesLeft: RESHUFFLES_PER_CARD,
  };
}

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    const known = new Set([...BUSINESSES.map((b) => b.id), WILDCARD.id]);
    if (saved && saved.challenges?.every((id) => known.has(id))) {
      return {
        reshufflesLeft: RESHUFFLES_PER_CARD,
        ...saved,
        rewardId: REWARDS.some((r) => r.id === saved.rewardId) ? saved.rewardId : REWARDS[0].id,
      };
    }
  } catch {
    /* fall through */
  }
  return newCard();
}

/** Resolve a card's ids into display objects for its season. */
export function resolveChallenges(card) {
  return card.challenges.map((id) => {
    const b = id === WILDCARD.id ? WILDCARD : BUSINESSES.find((x) => x.id === id);
    return {
      ...b,
      fullName: b.name,
      name: b.cardName ?? b.name,
      description: b.seasonal?.[card.season] ?? b.description,
    };
  });
}

export function useCard() {
  const [card, setCard] = useState(load);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(card));
  }, [card]);

  const nextIndex = card.punches.findIndex((p) => !p);

  /** Punch the next open slot (no-op when the card is full). */
  const punchNext = useCallback(() => {
    setCard((c) => {
      const i = c.punches.findIndex((p) => !p);
      if (i === -1) return c;
      const punches = [...c.punches];
      punches[i] = randomHole();
      return { ...c, punches };
    });
  }, []);

  const reset = useCallback(() => setCard((c) => ({ ...c, punches: c.punches.map(() => null) })), []);
  const newRandomCard = useCallback(() => setCard((c) => newCard(c.season)), []);
  const setSeason = useCallback((season) => setCard((c) => ({ ...c, season })), []);
  const setReward = useCallback((rewardId) => setCard((c) => ({ ...c, rewardId })), []);

  /** Swap challenge `i` for a business not already on the card. */
  const reshuffleChallenge = useCallback((i) => {
    setCard((c) => {
      if (c.reshufflesLeft <= 0 || c.punches[i] || c.challenges[i] === WILDCARD.id) return c;
      const options = challengePool().filter((b) => !c.challenges.includes(b.id));
      if (!options.length) return c;
      const challenges = [...c.challenges];
      challenges[i] = options[Math.floor(Math.random() * options.length)].id;
      return { ...c, challenges, reshufflesLeft: c.reshufflesLeft - 1 };
    });
  }, []);

  const canReshuffle = (i) =>
    card.reshufflesLeft > 0 &&
    !card.punches[i] &&
    card.challenges[i] !== WILDCARD.id &&
    challengePool().some((b) => !card.challenges.includes(b.id));

  return {
    card,
    challenges: resolveChallenges(card),
    reward: REWARDS.find((r) => r.id === card.rewardId) ?? REWARDS[0],
    punchedCount: card.punches.filter(Boolean).length,
    nextIndex,
    punchNext,
    reset,
    newRandomCard,
    setSeason,
    setReward,
    reshuffleChallenge,
    canReshuffle,
  };
}
