import { describe, expect, it } from 'vitest';
import { LANDSCAPE } from '../material/Landscape';
import { LOCATION_TYPE } from '../material/LocationType';
import { WHEEL, WHEEL_NOTCHES } from '../material/Wheel';
import { ToriiValleyRules } from '../ToriiValleyRules';
import { RULE_ID } from './RuleId';
import { centerIndex, createGame, FIRST, Game, notchIndex, playAll, SECOND, tiles } from '../testing/TestGame';
import {
  sealUseMoves,
  giveSeal,
  indexesAt,
  itemMoves,
  placeMove,
  relocate,
  sealLocation,
  SEAL_SUPPLY,
  tileMove,
  TileMove,
  useSealMove
} from '../testing/SealTestGame';
import { MATERIAL_TYPE } from '../material/MaterialType';

const swapMoves = (game: Game, player = FIRST): TileMove[] =>
  itemMoves(new ToriiValleyRules(game), player, MATERIAL_TYPE.LANDSCAPE_TILE).filter((move) => move.location.type === LOCATION_TYPE.WHEEL_NOTCH);
/** The Water Seal given to `owner`, then turned on by the active Artist (FIRST) */
const withWater = (owner = FIRST) => {
  const game = createGame();
  giveSeal(game, LANDSCAPE.WATER, owner);
  playAll(new ToriiValleyRules(game), useSealMove(game, LANDSCAPE.WATER));
  return game;
};
const notchOf = (game: Game, index: number) => tiles(game)[index].location;

describe('The Water Seal: legal swaps', () => {
  it('offers every tile of a wheel onto every other tile of the same wheel', () => {
    const game = withWater();
    const pairs = (wheel: WHEEL) => WHEEL_NOTCHES[wheel] * (WHEEL_NOTCHES[wheel] - 1);
    expect(swapMoves(game)).toHaveLength(pairs(WHEEL.LARGE) + pairs(WHEEL.SMALL));
  });

  it('swaps only inside a wheel, never with the centre tile', () => {
    const game = withWater();
    const moves = swapMoves(game);
    expect(moves.map((move) => move.itemIndex)).not.toContain(centerIndex(game));
    for (const move of moves) {
      expect(notchOf(game, move.itemIndex).type).toBe(LOCATION_TYPE.WHEEL_NOTCH);
      expect(move.location.id).toBe(notchOf(game, move.itemIndex).id);
      expect(move.location.x).not.toBe(notchOf(game, move.itemIndex).x);
    }
  });

  it('never targets an empty notch', () => {
    const game = withWater();
    const emptied = notchIndex(game, WHEEL.SMALL, 3);
    relocate(game, emptied, { type: LOCATION_TYPE.BAG });
    const moves = swapMoves(game).filter((move) => move.location.id === WHEEL.SMALL);
    expect(moves.some((move) => move.location.x === 3)).toBe(false);
    expect(moves).toHaveLength((WHEEL_NOTCHES[WHEEL.SMALL] - 1) * (WHEEL_NOTCHES[WHEEL.SMALL] - 2));
  });

  it('offers nothing on a wheel with a single tile', () => {
    const game = withWater();
    indexesAt(game, LOCATION_TYPE.WHEEL_NOTCH, WHEEL.SMALL)
      .filter((index) => index !== notchIndex(game, WHEEL.SMALL, 3))
      .forEach((index) => relocate(game, index, { type: LOCATION_TYPE.BAG }));
    expect(swapMoves(game).filter((move) => move.location.id === WHEEL.SMALL)).toEqual([]);
  });

  it('is not offered without the Seal, or to an Artist who does not own it', () => {
    expect(swapMoves(createGame())).toHaveLength(0);
    expect(swapMoves(withWater(SECOND))).toHaveLength(0);
  });
});

describe('The Water Seal: "Use"', () => {
  const owning = () => {
    const game = createGame();
    giveSeal(game, LANDSCAPE.WATER);
    return game;
  };

  it('offers no swap until the Artist presses "Use"', () => {
    const game = owning();
    expect(swapMoves(game)).toEqual([]);
    expect(sealUseMoves(new ToriiValleyRules(game))).toEqual([useSealMove(game, LANDSCAPE.WATER)]);
  });

  it('is offered once: after "Use", the swaps replace it', () => {
    const game = withWater();
    expect(swapMoves(game).length).toBeGreaterThan(0);
    expect(sealLocation(game, LANDSCAPE.WATER).rotation).toBe(true);
    expect(sealUseMoves(new ToriiValleyRules(game))).toEqual([]);
  });

  it('keeps the Seal when the Artist places a tile without swapping, and turns it off for the next turn', () => {
    const game = withWater();
    const rules = new ToriiValleyRules(game);
    playAll(rules, placeMove(rules, notchIndex(game, WHEEL.LARGE, 0), FIRST, { x: 0, y: 1 }));
    expect(sealLocation(game, LANDSCAPE.WATER)).toMatchObject({ type: LOCATION_TYPE.PLAYER_SEALS, player: FIRST });
    expect(sealLocation(game, LANDSCAPE.WATER).rotation).toBeUndefined();
    game.rule = { id: RULE_ID.PLACE_TILE, player: FIRST };
    expect(swapMoves(game)).toEqual([]);
  });

  it('is not offered to an Artist who does not own the Seal', () => {
    expect(sealUseMoves(new ToriiValleyRules(createGame()))).toEqual([]);
  });
});

describe('The Water Seal: use', () => {
  const swap = (game: Game, from: number, to: number, wheel = WHEEL.LARGE) => {
    const rules = new ToriiValleyRules(game);
    playAll(rules, tileMove(rules, notchIndex(game, wheel, from), { type: LOCATION_TYPE.WHEEL_NOTCH, id: wheel, x: to }));
  };

  it('swaps the 2 tiles', () => {
    const game = withWater();
    const [a, b] = [notchIndex(game, WHEEL.LARGE, 2), notchIndex(game, WHEEL.LARGE, 5)];
    swap(game, 2, 5);
    expect(notchOf(game, a)).toMatchObject({ type: LOCATION_TYPE.WHEEL_NOTCH, id: WHEEL.LARGE, x: 5 });
    expect(notchOf(game, b)).toMatchObject({ type: LOCATION_TYPE.WHEEL_NOTCH, id: WHEEL.LARGE, x: 2 });
  });

  it('goes back to the supply, and the Artist keeps choosing a tile', () => {
    const game = withWater();
    swap(game, 2, 5);
    expect(sealLocation(game, LANDSCAPE.WATER)).toEqual(SEAL_SUPPLY);
    expect(game.rule).toMatchObject({ id: RULE_ID.PLACE_TILE, player: FIRST });
  });

  it('puts the swapped tile on an arrow: it can then be taken', () => {
    const game = withWater();
    const brought = notchIndex(game, WHEEL.SMALL, 3);
    swap(game, 3, 0, WHEEL.SMALL);
    const rules = new ToriiValleyRules(game);
    expect(itemMoves(rules, FIRST, MATERIAL_TYPE.LANDSCAPE_TILE).some((move) => move.itemIndex === brought)).toBe(true);
  });

  it('does not refill or touch the bag', () => {
    const game = withWater();
    const bag = indexesAt(game, LOCATION_TYPE.BAG);
    swap(game, 2, 5);
    expect(indexesAt(game, LOCATION_TYPE.BAG)).toEqual(bag);
    expect(indexesAt(game, LOCATION_TYPE.WHEEL_NOTCH, WHEEL.LARGE)).toHaveLength(WHEEL_NOTCHES[WHEEL.LARGE]);
  });
});

describe('The Water Seal: refilling a wheel', () => {
  it('refills a wheel whose last tile is taken, and the Artist keeps the Seal', () => {
    const game = withWater();
    const taken = notchIndex(game, WHEEL.SMALL, 0);
    indexesAt(game, LOCATION_TYPE.WHEEL_NOTCH, WHEEL.SMALL)
      .filter((index) => index !== taken)
      .forEach((index) => relocate(game, index, { type: LOCATION_TYPE.BAG }));
    const rules = new ToriiValleyRules(game);
    expect(() => playAll(rules, placeMove(rules, taken, FIRST, { x: 0, y: 1 }))).not.toThrow();
    expect(indexesAt(game, LOCATION_TYPE.WHEEL_NOTCH, WHEEL.SMALL)).toHaveLength(WHEEL_NOTCHES[WHEEL.SMALL]);
    expect(sealLocation(game, LANDSCAPE.WATER)).toMatchObject({ type: LOCATION_TYPE.PLAYER_SEALS, player: FIRST });
  });
});
