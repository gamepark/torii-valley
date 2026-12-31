import { describe, expect, it } from 'vitest';
import { LANDSCAPE_TILE } from '../material/LandscapeTile';
import { LOCATION_TYPE } from '../material/LocationType';
import { OBJECTIVE_CARD } from '../material/ObjectiveCard';
import { PARCHMENT_SPACE } from '../material/PaintBoardSpace';
import { PARCHMENT } from '../material/Parchment';
import { TORII_COLOR } from '../material/ToriiColor';
import { boardTile, endOfGame, replace } from '../testing/CherryTestGame';
import { indexesAt, relocate, reserve } from '../testing/SealTestGame';
import { createScoringGame, giveParchment, points, setObjectives } from '../testing/ScoringTestGame';
import { centerIndex, FIRST, Game, SECOND, setTile } from '../testing/TestGame';
import { ArtistScore } from './ArtistScore';
import { SCORE_LINE } from './ScoreLine';

const redTorii = (game: Game) => new ArtistScore(game).getToriiCounts(FIRST)[TORII_COLOR.RED];

describe('ArtistScore: only the tiles of the board score', () => {
  it('ignores a tile reserved on the Mountain Seal', () => {
    const game = createScoringGame();
    reserve(game, LANDSCAPE_TILE.CHERRY_RED_TORII);
    expect(points(game, FIRST, SCORE_LINE.CHERRY)).toBe(0);
    expect(redTorii(game)).toBe(0);
    expect(new ArtistScore(game).getTieBreaker(1, FIRST)).toBe(0);
  });

  it('ignores the tiles drawn by the Village or the Cherry Seal', () => {
    const game = createScoringGame();
    const [index] = indexesAt(game, LOCATION_TYPE.BAG);
    setTile(game, index, LANDSCAPE_TILE.CHERRY_RED_TORII);
    relocate(game, index, { type: LOCATION_TYPE.DRAWN_TILES, player: FIRST, x: 0 });
    expect(points(game, FIRST, SCORE_LINE.CHERRY)).toBe(0);
    expect(redTorii(game)).toBe(0);
  });
});

describe('ArtistScore: after the Cherry Seal', () => {
  it('no longer scores the replaced tile', () => {
    const { game, rules } = endOfGame(FIRST, (prepared) => {
      setObjectives(prepared, OBJECTIVE_CARD.MOUNTAIN_A, OBJECTIVE_CARD.CHERRY_A);
      setTile(prepared, boardTile(prepared, FIRST, { x: 0, y: 1 }), LANDSCAPE_TILE.MOUNTAIN_RED_TORII);
    });
    replace(game, rules, FIRST, { x: 0, y: 1 }, LANDSCAPE_TILE.CHERRY);
    expect(points(game, FIRST, SCORE_LINE.MOUNTAIN)).toBe(3);
    expect(points(game, FIRST, SCORE_LINE.CHERRY)).toBe(2);
    expect(redTorii(game)).toBe(0);
  });

  it('scores the Paintbrush won with the new tile', () => {
    const { game, rules } = endOfGame(FIRST);
    replace(game, rules, FIRST, { x: 0, y: 1 }, LANDSCAPE_TILE.BAMBOO_BRUSH);
    expect(points(game, FIRST, SCORE_LINE.TOKENS)).toBe(2);
  });

  it('scores the Parchment won with the new tile', () => {
    const { game, rules } = endOfGame(SECOND, (prepared) => setTile(prepared, centerIndex(prepared), LANDSCAPE_TILE.WATER));
    replace(game, rules, SECOND, PARCHMENT_SPACE, LANDSCAPE_TILE.WATER);
    expect(points(game, SECOND, SCORE_LINE.TOKENS)).toBe(PARCHMENT.FIVE);
  });

  it('keeps the Parchment whose tile is replaced', () => {
    const { game, rules } = endOfGame(SECOND, (prepared) => giveParchment(prepared, SECOND, PARCHMENT.THREE));
    replace(game, rules, SECOND, PARCHMENT_SPACE);
    expect(points(game, SECOND, SCORE_LINE.TOKENS)).toBe(PARCHMENT.THREE);
  });
});
