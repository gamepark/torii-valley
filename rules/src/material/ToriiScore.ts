import { TORII_COLOR, TORII_COLORS } from './ToriiColor';

/** Points of a set of Torii of different colors, by size of the set (rulebook page 4) */
const TORII_SET_POINTS: Record<number, number> = { 0: 0, 1: 0, 2: 2, 3: 4, 4: 7, 5: 10 };

/**
 * Points of a collection of Torii, given the number of Torii of each color. Each Torii belongs to one set only, and the
 * sets are made as large as possible: the n-th set holds every color that has at least n Torii.
 */
export const getToriiScore = (counts: Record<TORII_COLOR, number>): number => {
  const max = Math.max(...Object.values(counts));
  let score = 0;
  for (let set = 1; set <= max; set++) {
    score += TORII_SET_POINTS[TORII_COLORS.filter((color) => counts[color] >= set).length];
  }
  return score;
};
