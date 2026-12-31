import { describe, expect, it } from 'vitest';
import { LANDSCAPE } from '../material/Landscape';
import { LANDSCAPE_TILE_COUNT } from '../material/LandscapeTile';
import { LOCATION_TYPE } from '../material/LocationType';
import { ToriiValleyRules } from '../ToriiValleyRules';
import { RULE_ID } from './RuleId';
import { centerIndex, createGame, FIRST, playAll, SECOND, tiles } from '../testing/TestGame';
import { customMoves, END_TURN, fillSpaces, giveSeal, indexesAt, itemMoves, relocate, sealIndex } from '../testing/SealTestGame';
import { DRAWN, drawn, endOfGame, OWNER_SPACES } from '../testing/CherryTestGame';

const TILE_TOTAL = Object.values(LANDSCAPE_TILE_COUNT).reduce((total, count) => total + count, 0);

describe('CHERRY_SEAL: the end of the game', () => {
  it.each([FIRST, SECOND])('replaces the end for the owner %i: CHERRY_SEAL, the game is not over', (owner) => {
    const { game, rules } = endOfGame(owner);
    expect(game.rule).toMatchObject({ id: RULE_ID.CHERRY_SEAL, player: owner });
    expect(rules.isOver()).toBe(false);
  });

  it('ends the game at once when nobody owns the Seal', () => {
    expect(endOfGame().rules.isOver()).toBe(true);
  });

  it('does nothing before the last turn of the round', () => {
    const game = createGame();
    giveSeal(game, LANDSCAPE.CHERRY, FIRST);
    game.rule = { id: RULE_ID.END_OF_TURN, player: FIRST };
    fillSpaces(game, FIRST, [{ x: 1, y: 8 }]);
    playAll(new ToriiValleyRules(game), END_TURN);
    expect(game.rule).toMatchObject({ id: RULE_ID.PLACE_TILE, player: SECOND });
  });

  it('puts the notch tiles back in the bag, keeps the centre tile and the reserved tile, and draws 4 tiles for the owner', () => {
    let reserved = -1;
    const { game } = endOfGame(FIRST, (prepared) => {
      giveSeal(prepared, LANDSCAPE.MOUNTAIN, SECOND);
      reserved = indexesAt(prepared, LOCATION_TYPE.BAG)[0];
      relocate(prepared, reserved, { type: LOCATION_TYPE.ON_SEAL, parent: sealIndex(prepared, LANDSCAPE.MOUNTAIN) });
    });
    expect(indexesAt(game, LOCATION_TYPE.WHEEL_NOTCH)).toEqual([]);
    expect(tiles(game)[centerIndex(game)].location.type).toBe(LOCATION_TYPE.WHEEL_CENTER);
    expect(tiles(game)[reserved].location).toMatchObject({ type: LOCATION_TYPE.ON_SEAL });
    expect(drawn(game)).toHaveLength(DRAWN);
    expect(drawn(game).map((index) => tiles(game)[index].location)).toEqual(
      expect.arrayContaining([0, 1, 2, 3].map((x) => ({ type: LOCATION_TYPE.DRAWN_TILES, player: FIRST, x })))
    );
    expect(tiles(game)).toHaveLength(TILE_TOTAL);
  });

  it('offers each drawn tile on each occupied space of the owner board, nothing else', () => {
    const { game, rules } = endOfGame(FIRST);
    const moves = itemMoves(rules);
    expect(moves).toHaveLength(DRAWN * OWNER_SPACES.length);
    expect(new Set(moves.map((move) => move.itemIndex))).toEqual(new Set(drawn(game)));
    const spaces = new Set(moves.map((move) => `${move.location.type},${move.location.player},${move.location.x},${move.location.y}`));
    expect(spaces).toEqual(new Set(OWNER_SPACES.map(({ x, y }) => `${LOCATION_TYPE.PAINT_BOARD_SPACE},${FIRST},${x},${y}`)));
    expect(customMoves(rules)).toEqual([]);
  });
});
