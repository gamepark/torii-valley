import { describe, expect, it } from 'vitest';
import { LANDSCAPE } from '../material/Landscape';
import { OBJECTIVE_CARD } from '../material/ObjectiveCard';
import { painted, paintBoard } from '../testing/ScoringTestGame';
import { getObjectiveScore } from './ObjectiveScore';

const score = (card: OBJECTIVE_CARD, bamboos: string) => getObjectiveScore(card, paintBoard(painted(LANDSCAPE.BAMBOO, bamboos)), [paintBoard()]);

/** Diagonal pairs that do not touch each other */
const PAIRS = ['0,1 0,2', '1,2 2,1', '2,4 3,3', '1,5 1,6', '0,7 0,8', '2,8 3,7'];

describe('Bamboo Objectives', () => {
  it.each([OBJECTIVE_CARD.BAMBOO_A, OBJECTIVE_CARD.BAMBOO_B, OBJECTIVE_CARD.BAMBOO_C])('card %i scores 0 on an empty board', (card) => {
    expect(score(card, '')).toBe(0);
  });

  describe('A: points by number of diagonal pairs', () => {
    const card = OBJECTIVE_CARD.BAMBOO_A;

    it.each([
      [1, 4],
      [2, 9],
      [3, 15],
      [4, 22],
      [5, 30],
      [6, 30]
    ])('scores %i pairs: %i', (count, expected) => expect(score(card, PAIRS.slice(0, count).join(' '))).toBe(expected));
    it('ignores a vertical pair', () => expect(score(card, '0,1 0,3')).toBe(0));
    it('ignores a group of 3', () => expect(score(card, '0,1 0,2 1,3')).toBe(0));
    it('ignores a single tile', () => expect(score(card, '0,1')).toBe(0));
  });

  describe('B: points by shape of each group', () => {
    const card = OBJECTIVE_CARD.BAMBOO_B;

    it.each([
      ['a rising pair', '0,1 0,2', 4],
      ['a falling pair', '1,1 0,2', 4],
      ['a vertical pair', '1,1 1,3', 4],
      ['a V', '1,1 0,2 1,2', 10],
      ['an inverted V', '0,1 1,1 0,2', 10],
      ['a diamond', '1,1 0,2 1,2 1,3', 16],
      ['a single tile', '0,1', 0],
      ['3 in a diagonal line', '0,1 0,2 1,3', 0],
      ['3 in a column', '1,1 1,3 1,5', 0],
      ['3 with 2 in the same column', '1,1 1,3 1,2', 0],
      ['4 in a line', '0,1 0,2 1,3 1,4', 0],
      ['5 tiles', '1,1 0,2 1,2 1,3 1,5', 0]
    ])('scores %s: %s -> %i', (_name, bamboos, expected) => expect(score(card, bamboos)).toBe(expected));
    it('adds up the groups', () => expect(score(card, '1,1 0,2 1,2 1,3 3,5 3,7')).toBe(20));
  });

  describe('C: 3 per Bamboo on the diagonals, corners and crossing', () => {
    const card = OBJECTIVE_CARD.BAMBOO_C;

    it('scores the illustration of the card: 19', () => expect(score(card, '0,1 0,2 1,3 1,4 2,2')).toBe(19));
    it('scores the whole diagonals', () => {
      expect(score(card, '0,1 0,2 1,3 2,5 2,6 3,7 3,1 2,2 2,3 1,5 0,6 0,7 1,4')).toBe(13 * 3 + 4 + 3);
    });
    it.each(['0,1', '3,1', '0,7', '3,7'])('gives 4 in the corner %s', (corner) => expect(score(card, corner)).toBe(4));
    it('gives 6 at the crossing', () => expect(score(card, '1,4')).toBe(6));
    it('gives 0 outside the diagonals', () => expect(score(card, '1,1 2,1 0,3 1,8 0,5')).toBe(0));
  });
});
