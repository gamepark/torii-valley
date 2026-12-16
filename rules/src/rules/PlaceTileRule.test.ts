import { ItemMove, ItemMoveType, MaterialGame, MoveKind } from '@gamepark/rules-api';
import { describe, expect, it } from 'vitest';
import { LOCATION_TYPE } from '../material/LocationType';
import { MATERIAL_TYPE } from '../material/MaterialType';
import { WHEEL } from '../material/Wheel';
import { PLAYER_COLOR } from '../PlayerColor';
import { ToriiValleyRules } from '../ToriiValleyRules';
import { ToriiValleySetup } from '../ToriiValleySetup';
import { RULE_ID } from './RuleId';

type Game = MaterialGame<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE, RULE_ID>;
type Location = { type: LOCATION_TYPE; id?: number; player?: PLAYER_COLOR; x?: number; y?: number };

const FIRST = PLAYER_COLOR.BLUE;
const createGame = (): Game => new ToriiValleySetup().setup({ players: [{ id: PLAYER_COLOR.BLUE }, { id: PLAYER_COLOR.GREEN }] });
const tiles = (game: Game) => game.items[MATERIAL_TYPE.LANDSCAPE_TILE]!;
const indexesAt = (game: Game, type: LOCATION_TYPE, id?: number) =>
  tiles(game).flatMap((item, index) => (item.location.type === type && (id === undefined || item.location.id === id) ? [index] : []));
const notchIndex = (game: Game, wheel: WHEEL, x: number) =>
  tiles(game).findIndex(({ location }) => location.type === LOCATION_TYPE.WHEEL_NOTCH && location.id === wheel && location.x === x);
const relocate = (game: Game, index: number, location: Location) => {
  tiles(game)[index].location = location;
};
const fillRowOne = (game: Game) =>
  indexesAt(game, LOCATION_TYPE.BAG)
    .slice(0, 4)
    .forEach((index, x) => relocate(game, index, { type: LOCATION_TYPE.PAINT_BOARD_SPACE, player: FIRST, x, y: 1 }));
const itemMoves = (rules: ToriiValleyRules) =>
  rules
    .getLegalMoves(FIRST)
    .filter((move): move is ItemMove<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE> => move.kind === MoveKind.ItemMove && move.type === ItemMoveType.Move);
const describeMove = (move: ItemMove<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE>) => {
  const location = move.location as Location;
  return `${move.itemIndex}->${location.x},${location.y}`;
};
const play = (rules: ToriiValleyRules, move: ItemMove<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE>) => {
  const pending = [...rules.play(move)];
  while (pending.length) pending.unshift(...rules.play(pending.shift()!));
};

describe('PlaceTileRule', () => {
  it('starts the game on PLACE_TILE for the first player', () => {
    const game = createGame();
    expect(game.rule).toMatchObject({ id: RULE_ID.PLACE_TILE, player: FIRST });
  });

  it('offers the 4 arrow tiles on the 4 spaces of the bottom row, never the centre tile', () => {
    const game = createGame();
    const rules = new ToriiValleyRules(game);
    const moves = itemMoves(rules);
    expect(moves).toHaveLength(16);
    const arrows = [notchIndex(game, WHEEL.LARGE, 0), notchIndex(game, WHEEL.LARGE, 10), notchIndex(game, WHEEL.SMALL, 0), notchIndex(game, WHEEL.SMALL, 6)];
    expect(new Set(moves.map((move) => move.itemIndex))).toEqual(new Set(arrows));
    const [center] = indexesAt(game, LOCATION_TYPE.WHEEL_CENTER);
    expect(moves.map((move) => move.itemIndex)).not.toContain(center);
    for (const move of moves) {
      expect(move.itemType).toBe(MATERIAL_TYPE.LANDSCAPE_TILE);
      expect(move.location).toMatchObject({ type: LOCATION_TYPE.PAINT_BOARD_SPACE, player: FIRST, y: 1 });
    }
  });

  it('offers the neighbour of a notch emptied beside the arrow', () => {
    const game = createGame();
    relocate(game, notchIndex(game, WHEEL.LARGE, 0), { type: LOCATION_TYPE.BAG });
    const moves = itemMoves(new ToriiValleyRules(game));
    expect(new Set(moves.map((move) => move.itemIndex))).toContain(notchIndex(game, WHEEL.LARGE, 1));
    expect(new Set(moves.map((move) => move.itemIndex))).not.toContain(notchIndex(game, WHEEL.LARGE, 2));
  });

  it('opens only the supported spaces: row 2 once row 1 is full, nothing on row 3', () => {
    const game = createGame();
    fillRowOne(game);
    const moves = itemMoves(new ToriiValleyRules(game));
    expect(new Set(moves.map((move) => describeMove(move).split('->')[1]))).toEqual(new Set(['0,2', '1,2', '2,2']));
  });

  it('never offers a space on the board of another player', () => {
    const game = createGame();
    for (const move of itemMoves(new ToriiValleyRules(game))) expect((move.location as Location).player).toBe(FIRST);
  });

  it('places the tile and goes to END_OF_TURN for the same player', () => {
    const game = createGame();
    const rules = new ToriiValleyRules(game);
    const index = notchIndex(game, WHEEL.LARGE, 0);
    play(rules, rules.material(MATERIAL_TYPE.LANDSCAPE_TILE).index(index).moveItem({ type: LOCATION_TYPE.PAINT_BOARD_SPACE, player: FIRST, x: 2, y: 1 }));
    expect(tiles(game)[index].location).toMatchObject({ type: LOCATION_TYPE.PAINT_BOARD_SPACE, player: FIRST, x: 2, y: 1 });
    expect(game.rule).toMatchObject({ id: RULE_ID.END_OF_TURN, player: FIRST });
  });

  it('does not refill a wheel that still holds tiles', () => {
    const game = createGame();
    const rules = new ToriiValleyRules(game);
    const bagBefore = indexesAt(game, LOCATION_TYPE.BAG).length;
    play(
      rules,
      rules
        .material(MATERIAL_TYPE.LANDSCAPE_TILE)
        .index(notchIndex(game, WHEEL.LARGE, 0))
        .moveItem({ type: LOCATION_TYPE.PAINT_BOARD_SPACE, player: FIRST, x: 0, y: 1 })
    );
    expect(indexesAt(game, LOCATION_TYPE.BAG)).toHaveLength(bagBefore);
    expect(indexesAt(game, LOCATION_TYPE.WHEEL_NOTCH, WHEEL.LARGE)).toHaveLength(10);
  });

  it('refills an emptied wheel from the bag, one tile per notch, and leaves the other wheel alone', () => {
    const game = createGame();
    const small = indexesAt(game, LOCATION_TYPE.WHEEL_NOTCH, WHEEL.SMALL);
    small.filter((index) => index !== notchIndex(game, WHEEL.SMALL, 3)).forEach((index) => relocate(game, index, { type: LOCATION_TYPE.BAG }));
    const largeBefore = indexesAt(game, LOCATION_TYPE.WHEEL_NOTCH, WHEEL.LARGE);
    const bagBefore = indexesAt(game, LOCATION_TYPE.BAG).length;
    const rules = new ToriiValleyRules(game);
    play(
      rules,
      rules
        .material(MATERIAL_TYPE.LANDSCAPE_TILE)
        .index(notchIndex(game, WHEEL.SMALL, 3))
        .moveItem({ type: LOCATION_TYPE.PAINT_BOARD_SPACE, player: FIRST, x: 0, y: 1 })
    );
    expect(indexesAt(game, LOCATION_TYPE.WHEEL_NOTCH, WHEEL.SMALL)).toHaveLength(7);
    for (let x = 0; x < 7; x++) expect(notchIndex(game, WHEEL.SMALL, x)).toBeGreaterThanOrEqual(0);
    expect(indexesAt(game, LOCATION_TYPE.BAG)).toHaveLength(bagBefore - 7);
    expect(indexesAt(game, LOCATION_TYPE.WHEEL_NOTCH, WHEEL.LARGE)).toEqual(largeBefore);
    expect(game.rule).toMatchObject({ id: RULE_ID.END_OF_TURN, player: FIRST });
  });

  it('does not refill a wheel that was already empty when the tile came from another wheel', () => {
    const game = createGame();
    indexesAt(game, LOCATION_TYPE.WHEEL_NOTCH, WHEEL.SMALL).forEach((index) => relocate(game, index, { type: LOCATION_TYPE.SEAL_SUPPLY }));
    indexesAt(game, LOCATION_TYPE.BAG)
      .slice(2)
      .forEach((index) => relocate(game, index, { type: LOCATION_TYPE.SEAL_SUPPLY }));
    const rules = new ToriiValleyRules(game);
    play(
      rules,
      rules
        .material(MATERIAL_TYPE.LANDSCAPE_TILE)
        .index(notchIndex(game, WHEEL.LARGE, 0))
        .moveItem({ type: LOCATION_TYPE.PAINT_BOARD_SPACE, player: FIRST, x: 0, y: 1 })
    );
    expect(indexesAt(game, LOCATION_TYPE.WHEEL_NOTCH, WHEEL.SMALL)).toHaveLength(0);
    expect(indexesAt(game, LOCATION_TYPE.BAG)).toHaveLength(2);
  });

  it('refills only as many notches as the bag holds, from notch 0', () => {
    const game = createGame();
    const keep = notchIndex(game, WHEEL.SMALL, 3);
    indexesAt(game, LOCATION_TYPE.WHEEL_NOTCH, WHEEL.SMALL)
      .filter((index) => index !== keep)
      .forEach((index) => relocate(game, index, { type: LOCATION_TYPE.BAG }));
    indexesAt(game, LOCATION_TYPE.BAG)
      .slice(3)
      .forEach((index) => relocate(game, index, { type: LOCATION_TYPE.SEAL_SUPPLY }));
    const rules = new ToriiValleyRules(game);
    play(rules, rules.material(MATERIAL_TYPE.LANDSCAPE_TILE).index(keep).moveItem({ type: LOCATION_TYPE.PAINT_BOARD_SPACE, player: FIRST, x: 0, y: 1 }));
    expect(indexesAt(game, LOCATION_TYPE.WHEEL_NOTCH, WHEEL.SMALL)).toHaveLength(3);
    for (let x = 0; x < 3; x++) expect(notchIndex(game, WHEEL.SMALL, x)).toBeGreaterThanOrEqual(0);
    expect(indexesAt(game, LOCATION_TYPE.BAG)).toHaveLength(0);
    expect(game.rule).toMatchObject({ id: RULE_ID.END_OF_TURN });
  });
});
