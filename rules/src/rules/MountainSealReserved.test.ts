import { describe, expect, it } from 'vitest';
import { LANDSCAPE } from '../material/Landscape';
import { LANDSCAPE_TILE } from '../material/LandscapeTile';
import { LOCATION_TYPE } from '../material/LocationType';
import { WHEEL } from '../material/Wheel';
import { ToriiValleyRules } from '../ToriiValleyRules';
import { RULE_ID } from './RuleId';
import { createGame, FIRST, Game, notchIndex, playAll, SECOND, tiles } from '../testing/TestGame';
import {
  fillSpaces,
  giveSeal,
  indexesAt,
  itemMoves,
  placeMove,
  prepareSealRow,
  reserve,
  sealLocation,
  SEAL_SUPPLY,
  useSealMove
} from '../testing/SealTestGame';

describe('The Mountain Seal: the reserved tile', () => {
  const owned = (owner = FIRST, id?: LANDSCAPE_TILE, prepare?: (game: Game) => void) => {
    const game = createGame();
    giveSeal(game, LANDSCAPE.MOUNTAIN, owner);
    prepare?.(game);
    return { game, tile: reserve(game, id), rules: new ToriiValleyRules(game) };
  };

  it('can be placed on any open space, with the wheel tiles', () => {
    const { tile, rules } = owned();
    const moves = itemMoves(rules).filter((move) => move.itemIndex === tile);
    expect(moves).toHaveLength(4);
    for (const move of moves) expect(move.location).toMatchObject({ type: LOCATION_TYPE.PAINT_BOARD_SPACE, player: FIRST, y: 1 });
  });

  it('cannot be placed by an Artist other than the owner', () => {
    const { game, tile } = owned(SECOND);
    expect(itemMoves(new ToriiValleyRules(game)).filter((move) => move.itemIndex === tile)).toEqual([]);
  });

  it('sends the Seal back to the supply when placed, without touching the wheels', () => {
    const { game, tile, rules } = owned();
    const wheels = indexesAt(game, LOCATION_TYPE.WHEEL_NOTCH);
    playAll(rules, placeMove(rules, tile, FIRST, { x: 0, y: 1 }));
    expect(sealLocation(game, LANDSCAPE.MOUNTAIN)).toEqual(SEAL_SUPPLY);
    expect(tiles(game)[tile].location).toMatchObject({ type: LOCATION_TYPE.PAINT_BOARD_SPACE, player: FIRST, x: 0, y: 1 });
    expect(indexesAt(game, LOCATION_TYPE.WHEEL_NOTCH)).toEqual(wheels);
    expect(game.rule).toMatchObject({ id: RULE_ID.END_OF_TURN, player: FIRST });
  });

  it('keeps the Seal when a wheel tile is placed instead', () => {
    const { game, rules } = owned();
    playAll(rules, placeMove(rules, notchIndex(game, WHEEL.LARGE, 0), FIRST, { x: 0, y: 1 }));
    expect(sealLocation(game, LANDSCAPE.MOUNTAIN)).toMatchObject({ type: LOCATION_TYPE.PLAYER_SEALS, player: FIRST });
  });

  it('can complete a Seal row: CHOOSE_SEAL', () => {
    const { game, tile, rules } = owned(FIRST, LANDSCAPE_TILE.WATER, (prepared) => prepareSealRow(prepared, FIRST, 2));
    playAll(rules, placeMove(rules, tile, FIRST, { x: 2, y: 2 }));
    expect(game.rule).toMatchObject({ id: RULE_ID.CHOOSE_SEAL, player: FIRST });
  });

  it('is placed on a space with a missing support with the Bamboo Seal', () => {
    const { game, tile, rules } = owned(FIRST, undefined, (prepared) => {
      fillSpaces(prepared, FIRST, [{ x: 0, y: 1 }]);
      giveSeal(prepared, LANDSCAPE.BAMBOO);
    });
    playAll(rules, useSealMove(game, LANDSCAPE.BAMBOO));
    const spaces = itemMoves(rules)
      .filter((move) => move.itemIndex === tile)
      .map((move) => `${move.location.x},${move.location.y}`);
    expect(spaces).toContain('0,2');
  });
});
