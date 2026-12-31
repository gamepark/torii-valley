import { describe, expect, it } from 'vitest';
import { LANDSCAPE } from '../material/Landscape';
import { OBJECTIVE_CARD } from '../material/ObjectiveCard';
import { painted, paintBoard } from '../testing/ScoringTestGame';
import { getObjectiveScore } from './ObjectiveScore';

const { VILLAGE, WATER, BAMBOO, MOUNTAIN, CHERRY } = LANDSCAPE;
const villages = (list: string) => paintBoard(painted(VILLAGE, list));
const score = (card: OBJECTIVE_CARD, list: string, neighbours: string[] = ['']) => getObjectiveScore(card, villages(list), neighbours.map(villages));

describe('Village Objectives', () => {
  it.each([OBJECTIVE_CARD.VILLAGE_A, OBJECTIVE_CARD.VILLAGE_B, OBJECTIVE_CARD.VILLAGE_C])('card %i scores 0 on an empty board', (card) => {
    expect(score(card, '')).toBe(0);
  });

  describe('A: 3 per Village, +4 per neighbouring board with strictly fewer', () => {
    const card = OBJECTIVE_CARD.VILLAGE_A;

    it('scores the illustration of the card: 17', () => expect(score(card, '0,1 1,2 2,3', ['0,1', '0,1 1,1'])).toBe(17));
    it('gives 1 bonus for the only neighbour', () => expect(score(card, '0,1', [''])).toBe(7));
    it('gives 2 bonuses for 2 neighbours with fewer', () => expect(score(card, '0,1 1,1', ['', '0,1'])).toBe(14));
    it('gives no bonus on equality', () => expect(score(card, '0,1 1,1', ['0,1 1,1', '2,1 3,1'])).toBe(6));
    it('gives no bonus against a neighbour with more', () => expect(score(card, '0,1', ['0,1 1,1'])).toBe(3));
  });

  describe('B: 4 per Village of one largest group of at least 2 tiles', () => {
    const card = OBJECTIVE_CARD.VILLAGE_B;

    it('scores the illustration of the card: 20', () => expect(score(card, '3,1 2,2 2,3 2,4 3,5 0,1 0,2')).toBe(20));
    it('scores only one of 2 largest groups', () => expect(score(card, '0,1 0,2 3,1 2,2')).toBe(8));
    it('joins 2 tiles of the same column', () => expect(score(card, '0,1 0,3')).toBe(8));
    it('scores 0 with single tiles only', () => expect(score(card, '0,1 1,1 3,1')).toBe(0));
  });

  describe('C: for each Village, 2 per different other Landscape around it', () => {
    const card = OBJECTIVE_CARD.VILLAGE_C;
    const scoreAround = (village: string, around: Partial<Record<LANDSCAPE, string>>) =>
      getObjectiveScore(
        card,
        paintBoard(painted(VILLAGE, village), ...Object.entries(around).map(([landscape, list]) => painted(Number(landscape), list))),
        []
      );

    it('scores the illustration of the card: 8', () => {
      expect(scoreAround('1,1 2,2 3,3', { [WATER]: '0,2 1,3', [BAMBOO]: '1,2 3,1' })).toBe(8);
    });
    it('counts 2 tiles of the same Landscape once', () => expect(scoreAround('1,1', { [WATER]: '0,2 1,2' })).toBe(2));
    it('counts the 4 other Landscapes', () => {
      expect(scoreAround('1,3', { [MOUNTAIN]: '0,2', [BAMBOO]: '1,2', [WATER]: '0,4', [CHERRY]: '1,4' })).toBe(8);
    });
    it('does not count the adjacent Villages', () => expect(score(card, '0,1 0,2 0,3')).toBe(0));
    it('does not count a tile side by side', () => expect(scoreAround('0,1', { [WATER]: '1,1' })).toBe(0));
  });
});
