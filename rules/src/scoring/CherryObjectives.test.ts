import { describe, expect, it } from 'vitest';
import { LANDSCAPE } from '../material/Landscape';
import { OBJECTIVE_CARD } from '../material/ObjectiveCard';
import { painted, paintBoard } from '../testing/ScoringTestGame';
import { getObjectiveScore } from './ObjectiveScore';

const { CHERRY, VILLAGE, WATER } = LANDSCAPE;
const score = (card: OBJECTIVE_CARD, cherries: string, villages = '') =>
  getObjectiveScore(card, paintBoard(painted(CHERRY, cherries), painted(VILLAGE, villages)), [paintBoard(painted(VILLAGE, '0,1'))]);

/** The 7 spaces of the bottom 2 rows: one per column */
const EVERY_COLUMN = '0,1 0,2 1,1 1,2 2,1 2,2 3,1';

describe('Cherry Blossom Objectives', () => {
  it.each([OBJECTIVE_CARD.CHERRY_A, OBJECTIVE_CARD.CHERRY_B, OBJECTIVE_CARD.CHERRY_C])('card %i scores 0 on an empty board', (card) => {
    expect(score(card, '')).toBe(0);
  });

  describe('A: 2 per Cherry Blossom, +6 per column of 4', () => {
    const card = OBJECTIVE_CARD.CHERRY_A;

    it('scores the illustration of the card: 18', () => expect(score(card, '2,1 2,3 2,5 2,7 1,6 0,4')).toBe(18));
    it('gives the bonus to each column of 4', () => expect(score(card, '0,1 0,3 0,5 0,7 3,1 3,3 3,5 3,7')).toBe(28));
    it('gives no bonus to a column of 3 even rows', () => expect(score(card, '1,2 1,4 1,6')).toBe(6));
    it('gives no bonus to 4 tiles of 2 columns', () => expect(score(card, '0,1 0,3 1,5 1,7')).toBe(8));
  });

  describe('B: 3 per column with a Cherry Blossom', () => {
    const card = OBJECTIVE_CARD.CHERRY_B;

    it('scores the illustration of the card: 9', () => expect(score(card, '0,2 1,3 1,7 2,2 2,4 2,6')).toBe(9));
    it('counts the 7 columns', () => expect(score(card, EVERY_COLUMN)).toBe(21));
  });

  describe('C: for each Cherry Blossom, the number of Villages of the board', () => {
    const card = OBJECTIVE_CARD.CHERRY_C;

    it('scores the illustration of the card: 6', () => expect(score(card, '0,3 1,6', '1,3 2,3 3,3')).toBe(6));
    it('scores 0 without a Village, whatever the neighbours have', () => expect(score(card, '0,1')).toBe(0));
    it('scores 0 without a Cherry Blossom', () => expect(score(card, '', '0,1 1,1')).toBe(0));
    it('does not count another Landscape', () => {
      expect(getObjectiveScore(card, paintBoard(painted(CHERRY, '0,1'), painted(WATER, '1,1')), [])).toBe(0);
    });
  });
});
