import { describe, expect, it } from 'vitest';
import { LANDSCAPE_TILE } from '../material/LandscapeTile';
import { OBJECTIVE_CARD } from '../material/ObjectiveCard';
import { PLAYER_COLOR } from '../PlayerColor';
import { createScoringGame, paint, PLAYERS, points } from '../testing/ScoringTestGame';
import { SCORE_LINE } from './ScoreLine';

const [BLUE, GREEN, ORANGE, PINK] = PLAYERS;
/** A game where each Artist, in table order, has that many tiles side by side on their bottom row */
const gameWith = (counts: number[], card: OBJECTIVE_CARD, tile: LANDSCAPE_TILE) => {
  const game = createScoringGame(counts.length, card);
  counts.forEach((count, index) => paint(game, PLAYERS[index], ['', '0,1', '0,1 1,1', '0,1 1,1 2,1'][count], tile));
  return game;
};
const village = (counts: number[], player: PLAYER_COLOR) =>
  points(gameWith(counts, OBJECTIVE_CARD.VILLAGE_A, LANDSCAPE_TILE.VILLAGE), player, SCORE_LINE.VILLAGE);

describe('ArtistScore: the neighbouring boards', () => {
  it('counts the only opponent once at 2 players', () => {
    expect(village([1, 0], BLUE)).toBe(7);
    expect(village([1, 0], GREEN)).toBe(0);
  });

  it('counts both other Artists at 3 players', () => {
    expect(village([2, 0, 1], BLUE)).toBe(14);
    expect(village([2, 0, 1], ORANGE)).toBe(7);
  });

  it('ignores the Artist opposite at 4 players', () => {
    // BLUE: neighbours GREEN (0) and PINK (3), ORANGE (0) is opposite
    expect(village([1, 0, 0, 3], BLUE)).toBe(7);
    // GREEN: neighbours BLUE (1) and ORANGE (0)
    expect(village([1, 2, 0, 3], GREEN)).toBe(14);
    // PINK: neighbours ORANGE (0) and BLUE (1)
    expect(village([1, 3, 0, 2], PINK)).toBe(14);
  });

  it('compares the Water groups with the neighbours only', () => {
    // BLUE has 2 singles, ORANGE opposite has a group of 2 or more
    const game = gameWith([1, 0, 0, 0], OBJECTIVE_CARD.WATER_C, LANDSCAPE_TILE.WATER);
    paint(game, ORANGE, '0,1 0,2', LANDSCAPE_TILE.WATER);
    expect(points(game, BLUE, SCORE_LINE.WATER)).toBe(13);
    expect(points(game, ORANGE, SCORE_LINE.WATER)).toBe(13);
    paint(game, PINK, '0,1 0,2', LANDSCAPE_TILE.WATER);
    expect(points(game, BLUE, SCORE_LINE.WATER)).toBe(3);
  });
});
