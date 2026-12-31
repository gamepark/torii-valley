import { getEnumValues } from '@gamepark/rules-api';
import { describe, expect, it } from 'vitest';
import { LANDSCAPE_TILE } from '../material/LandscapeTile';
import { OBJECTIVE_CARD } from '../material/ObjectiveCard';
import { PAINTBRUSH_PLACE } from '../material/Paintbrush';
import { PARCHMENT } from '../material/Parchment';
import { TORII_COLOR } from '../material/ToriiColor';
import { createScoringGame, giveBrush, giveParchment, paint, points } from '../testing/ScoringTestGame';
import { FIRST, SECOND } from '../testing/TestGame';
import { ToriiValleyRules } from '../ToriiValleyRules';
import { ArtistScore } from './ArtistScore';
import { SCORE_LINE } from './ScoreLine';

const LINES = getEnumValues(SCORE_LINE).filter((line) => line !== SCORE_LINE.TOTAL);
const linesOf = (game: ReturnType<typeof createScoringGame>) => LINES.map((line) => points(game, FIRST, line));

describe('ArtistScore: an empty board', () => {
  it('scores 0 on every line', () => {
    const game = createScoringGame();
    expect(linesOf(game)).toEqual(LINES.map(() => 0));
    expect(points(game, FIRST, SCORE_LINE.TOTAL)).toBe(0);
  });
});

describe('ArtistScore: Parchment and Paintbrush', () => {
  it.each([PARCHMENT.THREE, PARCHMENT.FIVE])('scores the value of the Parchment %i', (value) => {
    const game = createScoringGame();
    giveParchment(game, FIRST, value);
    expect(points(game, FIRST, SCORE_LINE.TOKENS)).toBe(value);
    expect(points(game, SECOND, SCORE_LINE.TOKENS)).toBe(0);
  });

  it.each([PAINTBRUSH_PLACE.ON_BOARD, PAINTBRUSH_PLACE.BESIDE_BOARD])('adds 2 for the owner of the Paintbrush (place %i)', (place) => {
    const game = createScoringGame();
    giveParchment(game, FIRST, PARCHMENT.FIVE);
    giveBrush(game, FIRST, place);
    expect(points(game, FIRST, SCORE_LINE.TOKENS)).toBe(7);
    expect(points(game, SECOND, SCORE_LINE.TOKENS)).toBe(0);
  });
});

describe('ArtistScore: Objectives and Torii', () => {
  /** 2 Mountains alone in their row, 1 Village, a V of 3 Bamboos, 2 Water of one group, 1 Cherry Blossom; 5 Torii colors and a 2nd red one */
  const fullBoard = () => {
    const game = createScoringGame(2, OBJECTIVE_CARD.MOUNTAIN_A, OBJECTIVE_CARD.VILLAGE_A, OBJECTIVE_CARD.CHERRY_B);
    paint(game, FIRST, '0,8', LANDSCAPE_TILE.MOUNTAIN_RED_TORII);
    paint(game, FIRST, '0,7', LANDSCAPE_TILE.MOUNTAIN_YELLOW_TORII);
    paint(game, FIRST, '1,1', LANDSCAPE_TILE.BAMBOO_GREEN_TORII);
    paint(game, FIRST, '0,2 1,2', LANDSCAPE_TILE.BAMBOO);
    paint(game, FIRST, '3,1', LANDSCAPE_TILE.WATER_BLUE_TORII);
    paint(game, FIRST, '3,3', LANDSCAPE_TILE.WATER_PURPLE_TORII);
    paint(game, FIRST, '3,5', LANDSCAPE_TILE.CHERRY_RED_TORII);
    paint(game, FIRST, '2,5', LANDSCAPE_TILE.VILLAGE);
    return game;
  };

  it('counts the Torii of the board, by color', () => {
    expect(new ArtistScore(fullBoard()).getToriiCounts(FIRST)).toEqual({
      [TORII_COLOR.RED]: 2,
      [TORII_COLOR.YELLOW]: 1,
      [TORII_COLOR.GREEN]: 1,
      [TORII_COLOR.BLUE]: 1,
      [TORII_COLOR.PURPLE]: 1
    });
    expect(Object.values(new ArtistScore(fullBoard()).getToriiCounts(SECOND))).toEqual([0, 0, 0, 0, 0]);
  });

  it.each([
    [SCORE_LINE.CHERRY, 3],
    [SCORE_LINE.MOUNTAIN, 6],
    [SCORE_LINE.BAMBOO, 10],
    [SCORE_LINE.WATER, 6],
    [SCORE_LINE.VILLAGE, 7],
    [SCORE_LINE.TORII, 10]
  ])('scores the line %i with the card of its Landscape: %i', (line, expected) => expect(points(fullBoard(), FIRST, line)).toBe(expected));

  it('adds up the lines in the Total, which is the score of the game', () => {
    const game = fullBoard();
    giveParchment(game, FIRST, PARCHMENT.FIVE);
    giveBrush(game, FIRST);
    expect(points(game, FIRST, SCORE_LINE.TOTAL)).toBe(7 + 3 + 6 + 10 + 6 + 7 + 10);
    expect(new ToriiValleyRules(game).getScore(FIRST)).toBe(49);
  });
});
