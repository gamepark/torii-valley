import { describe, expect, it } from 'vitest';
import { LANDSCAPE } from '../material/Landscape';
import { LOCATION_TYPE } from '../material/LocationType';
import { WHEEL } from '../material/Wheel';
import { ToriiValleyRules } from '../ToriiValleyRules';
import { RULE_ID } from './RuleId';
import { createGame, FIRST, Game, notchIndex, playAll, SECOND } from '../testing/TestGame';
import {
  sealUseMoves,
  fillSpaces,
  giveSeal,
  itemMoves,
  offeredSpaces,
  placeMove,
  reserve,
  returnSealMove,
  sealLocation,
  SEAL_SUPPLY,
  tileMove,
  useSealMove
} from '../testing/SealTestGame';
import { MATERIAL_TYPE } from '../material/MaterialType';

const oneTile = (game: Game) => fillSpaces(game, FIRST, [{ x: 0, y: 1 }]);
const owning = (...seals: LANDSCAPE[]) => {
  const game = createGame();
  oneTile(game);
  seals.forEach((seal) => giveSeal(game, seal, FIRST));
  return game;
};
const offered = (game: Game, player = FIRST) => offeredSpaces(new ToriiValleyRules(game), player);
const waiting = (game: Game) => {
  game.rule = { id: RULE_ID.PLACE_TILE, player: FIRST };
};
const place = (game: Game, x: number, y: number) => {
  const rules = new ToriiValleyRules(game);
  playAll(rules, placeMove(rules, notchIndex(game, WHEEL.LARGE, 0), FIRST, { x, y }));
};

describe('Water and Bamboo Seals turned on in the same turn', () => {
  it('offers both "Use" moves, then neither once both are pressed', () => {
    const game = owning(LANDSCAPE.WATER, LANDSCAPE.BAMBOO);
    expect(sealUseMoves(new ToriiValleyRules(game))).toEqual([useSealMove(game, LANDSCAPE.WATER), useSealMove(game, LANDSCAPE.BAMBOO)]);
    const rules = new ToriiValleyRules(game);
    playAll(rules, useSealMove(game, LANDSCAPE.WATER));
    playAll(rules, useSealMove(game, LANDSCAPE.BAMBOO));
    expect(sealUseMoves(rules)).toEqual([]);
    expect(offered(game).has('0,2')).toBe(true);
    expect(itemMoves(rules, FIRST, MATERIAL_TYPE.LANDSCAPE_TILE).some((move) => move.location.type === LOCATION_TYPE.WHEEL_NOTCH)).toBe(true);
  });

  it('keeps the Bamboo Seal turned on after a Water swap, which sends only the Water Seal back', () => {
    const game = owning(LANDSCAPE.WATER, LANDSCAPE.BAMBOO);
    const rules = new ToriiValleyRules(game);
    playAll(rules, useSealMove(game, LANDSCAPE.WATER));
    playAll(rules, useSealMove(game, LANDSCAPE.BAMBOO));
    const to = { type: LOCATION_TYPE.WHEEL_NOTCH, id: WHEEL.LARGE, x: 5 };
    playAll(rules, tileMove(rules, notchIndex(game, WHEEL.LARGE, 2), to));
    expect(sealLocation(game, LANDSCAPE.WATER)).toEqual(SEAL_SUPPLY);
    expect(offered(game).has('0,2')).toBe(true);
    place(game, 0, 2);
    expect(sealLocation(game, LANDSCAPE.BAMBOO)).toEqual(SEAL_SUPPLY);
  });
});

describe('A Seal turned on and not used', () => {
  it('is kept when the tile goes on a normal space, and is off again next turn', () => {
    const game = owning(LANDSCAPE.BAMBOO);
    playAll(new ToriiValleyRules(game), useSealMove(game, LANDSCAPE.BAMBOO));
    place(game, 3, 1);
    expect(sealLocation(game, LANDSCAPE.BAMBOO)).toMatchObject({ type: LOCATION_TYPE.PLAYER_SEALS, player: FIRST });
    waiting(game);
    expect(offered(game).has('0,2')).toBe(false);
    expect(sealUseMoves(new ToriiValleyRules(game))).toEqual([useSealMove(game, LANDSCAPE.BAMBOO)]);
  });

  it('is turned off again when the Artist places a Mountain reserved tile on a normal space', () => {
    const game = owning(LANDSCAPE.BAMBOO, LANDSCAPE.MOUNTAIN);
    const tile = reserve(game);
    const rules = new ToriiValleyRules(game);
    playAll(rules, useSealMove(game, LANDSCAPE.BAMBOO));
    playAll(rules, placeMove(rules, tile, FIRST, { x: 3, y: 1 }));
    waiting(game);
    expect(offered(game).has('0,2')).toBe(false);
  });
});

describe('"Use" and the players', () => {
  it('is not offered to the Artist who is not playing, even with both Seals', () => {
    const game = createGame();
    oneTile(game);
    giveSeal(game, LANDSCAPE.WATER, SECOND);
    giveSeal(game, LANDSCAPE.BAMBOO, SECOND);
    expect(sealUseMoves(new ToriiValleyRules(game), SECOND)).toEqual([]);
    expect(sealUseMoves(new ToriiValleyRules(game), FIRST)).toEqual([]);
  });

  it('turned on by the active Artist, leaves a Seal of the other Artist off', () => {
    const game = owning(LANDSCAPE.BAMBOO);
    giveSeal(game, LANDSCAPE.WATER, SECOND);
    playAll(new ToriiValleyRules(game), useSealMove(game, LANDSCAPE.BAMBOO));
    expect(offered(game, SECOND).has('0,2')).toBe(false);
    expect(sealUseMoves(new ToriiValleyRules(game))).toEqual([]);
  });
});

describe('The Bamboo Seal turned on during the Village Seal', () => {
  const villageTurn = () => {
    const game = owning(LANDSCAPE.VILLAGE, LANDSCAPE.BAMBOO);
    game.rule = { id: RULE_ID.PLACE_TILE, player: FIRST };
    const rules = new ToriiValleyRules(game);
    playAll(rules, returnSealMove(rules, game, LANDSCAPE.VILLAGE));
    playAll(rules, useSealMove(game, LANDSCAPE.BAMBOO));
    return game;
  };

  it('is turned off after a drawn tile goes on a normal space, and the Seal is kept', () => {
    const game = villageTurn();
    const rules = new ToriiValleyRules(game);
    const drawn = itemMoves(rules).find((move) => move.location.x === 3 && move.location.y === 1)!;
    playAll(rules, drawn);
    expect(sealLocation(game, LANDSCAPE.BAMBOO)).toMatchObject({ type: LOCATION_TYPE.PLAYER_SEALS, player: FIRST });
    waiting(game);
    expect(offered(game).has('0,2')).toBe(false);
    expect(sealUseMoves(new ToriiValleyRules(game))).toEqual([useSealMove(game, LANDSCAPE.BAMBOO)]);
  });

  it('goes back to the supply when a drawn tile goes on a space with a missing support', () => {
    const game = villageTurn();
    const rules = new ToriiValleyRules(game);
    playAll(
      rules,
      itemMoves(rules).find((move) => move.location.x === 0 && move.location.y === 2)!
    );
    expect(sealLocation(game, LANDSCAPE.BAMBOO)).toEqual(SEAL_SUPPLY);
  });
});

describe('The Mountain reserved tile with the Bamboo Seal', () => {
  it('opens a space with a missing support only once "Use" is pressed, and the Bamboo Seal goes back when it is placed there', () => {
    const game = owning(LANDSCAPE.BAMBOO, LANDSCAPE.MOUNTAIN);
    const tile = reserve(game);
    const rules = new ToriiValleyRules(game);
    expect(itemMoves(rules).some((move) => move.itemIndex === tile && move.location.y === 2)).toBe(false);
    playAll(rules, useSealMove(game, LANDSCAPE.BAMBOO));
    playAll(rules, placeMove(rules, tile, FIRST, { x: 0, y: 2 }));
    expect(sealLocation(game, LANDSCAPE.BAMBOO)).toEqual(SEAL_SUPPLY);
    expect(sealLocation(game, LANDSCAPE.MOUNTAIN)).toEqual(SEAL_SUPPLY);
  });
});
