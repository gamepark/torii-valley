import { describe, expect, it } from 'vitest';
import { LANDSCAPE } from '../material/Landscape';
import { OBJECTIVE_CARD } from '../material/ObjectiveCard';
import { painted, paintBoard } from '../testing/ScoringTestGame';
import { getObjectiveScore } from './ObjectiveScore';

const water = (list: string) => paintBoard(painted(LANDSCAPE.WATER, list));
const score = (card: OBJECTIVE_CARD, list: string, neighbours: string[] = ['']) => getObjectiveScore(card, water(list), neighbours.map(water));

describe('Water Objectives', () => {
  it.each([OBJECTIVE_CARD.WATER_A, OBJECTIVE_CARD.WATER_B, OBJECTIVE_CARD.WATER_C])('card %i scores 0 on an empty board', (card) => {
    expect(score(card, '')).toBe(0);
  });

  describe('A: 3 per Water of one largest group, +1 if it touches top and bottom', () => {
    const card = OBJECTIVE_CARD.WATER_A;

    it('scores the illustration of the card: 20', () => expect(score(card, '0,2 0,3 0,5 0,6 1,7 3,1 2,2 3,3')).toBe(20));
    it('touches the bottom on row 1 and the top on row 7', () => expect(score(card, '0,1 0,3 0,5 0,7')).toBe(16));
    it('touches the bottom on row 2 and the top on row 8', () => expect(score(card, '1,2 1,4 1,6 1,8')).toBe(16));
    it('gives no bonus to a group touching the bottom only', () => expect(score(card, '0,1 0,3')).toBe(6));
    it('gives no bonus to a group touching the top only', () => expect(score(card, '0,5 0,7')).toBe(6));
    it('scores 0 with single tiles only', () => expect(score(card, '0,1 1,1 0,7')).toBe(0));
    it('picks, among the largest groups, the one touching both', () => expect(score(card, '3,1 2,2 3,3 2,4 0,1 0,3 0,5 0,7')).toBe(16));
    it('keeps the largest group over a smaller one with the bonus', () => expect(score(card, '3,1 2,2 3,3 2,4 3,5 0,1 0,3 0,5 0,7')).toBe(15));
  });

  describe('B: 4 per isolated Water on the edge of the board', () => {
    const card = OBJECTIVE_CARD.WATER_B;

    it('scores the illustration of the card: 8', () => expect(score(card, '2,7 3,5 1,5 2,1 2,2')).toBe(8));
    it.each(['1,1', '1,2', '1,7', '1,8', '0,3', '3,3', '0,5', '3,5'])('counts the edge space %s', (space) => expect(score(card, space)).toBe(4));
    it.each(['1,3', '2,5', '1,4', '1,6', '0,4', '2,4', '0,6', '2,6'])('does not count the space %s', (space) => expect(score(card, space)).toBe(0));
    it('does not count 2 Water of the same column', () => expect(score(card, '0,1 0,3')).toBe(0));
    it('counts 2 Water side by side, which do not touch', () => expect(score(card, '0,1 1,1')).toBe(8));
  });

  describe('C: 3 per group, +10 if the largest beats every group of the neighbours', () => {
    const card = OBJECTIVE_CARD.WATER_C;

    it('scores the illustration of the card: 16', () => expect(score(card, '1,1 1,2 2,1 0,7', ['0,1', '0,1 0,2 3,3'])).toBe(16));
    it('counts a single Water as a group that can win the bonus', () => expect(score(card, '0,1', ['', ''])).toBe(13));
    it('gives no bonus without any Water', () => expect(score(card, '', ['', ''])).toBe(0));
    it('gives no bonus on equality', () => expect(score(card, '0,1 0,2', ['0,1 0,2'])).toBe(3));
    it('gives no bonus if one neighbour of 2 has a larger group', () => expect(score(card, '0,1 0,2', ['', '0,1 0,2 1,3'])).toBe(3));
    it('counts each group', () => expect(score(card, '0,1 2,1 0,7', ['0,1 0,2'])).toBe(9));
  });
});
