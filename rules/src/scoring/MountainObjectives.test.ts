import { describe, expect, it } from 'vitest';
import { LANDSCAPE } from '../material/Landscape';
import { OBJECTIVE_CARD } from '../material/ObjectiveCard';
import { painted, paintBoard } from '../testing/ScoringTestGame';
import { getObjectiveScore } from './ObjectiveScore';

const { MOUNTAIN, WATER, VILLAGE } = LANDSCAPE;
const score = (card: OBJECTIVE_CARD, mountains: string, water = '', villages = '') =>
  getObjectiveScore(card, paintBoard(painted(MOUNTAIN, mountains), painted(WATER, water), painted(VILLAGE, villages)), [paintBoard()]);

describe('Mountain Objectives', () => {
  it.each([OBJECTIVE_CARD.MOUNTAIN_A, OBJECTIVE_CARD.MOUNTAIN_B, OBJECTIVE_CARD.MOUNTAIN_C])('card %i scores 0 on an empty board', (card) => {
    expect(score(card, '')).toBe(0);
  });

  describe('A: 3 per Mountain alone in its row', () => {
    const card = OBJECTIVE_CARD.MOUNTAIN_A;

    it('scores the illustration of the card: 6', () => expect(score(card, '1,7 2,6 0,2 1,2')).toBe(6));
    it('scores a row with 1 Mountain, then 0 with 2', () => {
      expect(score(card, '0,3')).toBe(3);
      expect(score(card, '0,3 2,3')).toBe(0);
    });
    it('counts row 8 like any other row', () => expect(score(card, '1,8')).toBe(3));
    it('ignores the other Landscapes of the row', () => expect(score(card, '0,1', '1,1', '2,1')).toBe(3));
  });

  describe('B: 6 per group of at least 2 Mountains', () => {
    const card = OBJECTIVE_CARD.MOUNTAIN_B;

    it('scores the illustration of the card: 12', () => expect(score(card, '1,4 1,6 0,1 0,2 1,1 2,2')).toBe(12));
    it('joins 2 tiles of the same column, 2 rows apart', () => expect(score(card, '0,1 0,3')).toBe(6));
    it('does not join 2 tiles side by side in a row', () => expect(score(card, '0,1 1,1')).toBe(0));
    it('gives 6 for a group, however large', () => expect(score(card, '0,1 0,2 1,3 1,4 2,5')).toBe(6));
    it('ignores a single tile', () => expect(score(card, '2,2')).toBe(0));
  });

  describe('C: 1 per Mountain, +1 per adjacent Water', () => {
    const card = OBJECTIVE_CARD.MOUNTAIN_C;

    it('scores the illustration of the card: 6', () => expect(score(card, '1,1 2,1 1,6', '1,2 2,2')).toBe(6));
    it('counts a Water for each Mountain it touches', () => expect(score(card, '1,1 2,1', '1,2')).toBe(4));
    it('counts a Water 2 rows above in the same column', () => expect(score(card, '0,1', '0,3')).toBe(2));
    it('does not count a Water side by side', () => expect(score(card, '0,1', '1,1')).toBe(1));
    it('does not count an adjacent Village', () => expect(score(card, '0,1', '', '0,2')).toBe(1));
  });
});
