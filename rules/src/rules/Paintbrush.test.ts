import { CustomMove, ItemMove, ItemMoveType, MoveKind } from '@gamepark/rules-api';
import { describe, expect, it } from 'vitest';
import { LANDSCAPE_TILE } from '../material/LandscapeTile';
import { LOCATION_TYPE } from '../material/LocationType';
import { MATERIAL_TYPE } from '../material/MaterialType';
import { PAINTBRUSH_PLACE } from '../material/Paintbrush';
import { WHEEL } from '../material/Wheel';
import { PLAYER_COLOR } from '../PlayerColor';
import { ToriiValleyRules } from '../ToriiValleyRules';
import { CUSTOM_MOVE_TYPE } from './CustomMoveType';
import { RULE_ID } from './RuleId';
import { centerIndex, createGame, FIRST, Game, Location, notchIndex, playAll, SECOND, setTile, tiles } from '../testing/TestGame';

const END_TURN: CustomMove = { kind: MoveKind.CustomMove, type: CUSTOM_MOVE_TYPE.END_TURN };
const allNotches = (game: Game) => tiles(game).flatMap(({ location }, index) => (location.type === LOCATION_TYPE.WHEEL_NOTCH ? [index] : []));
/** The notches the arrows point at: notch 0 and the last notch of each wheel */
const arrowNotches = (game: Game) => [
  notchIndex(game, WHEEL.LARGE, 0),
  notchIndex(game, WHEEL.LARGE, 10),
  notchIndex(game, WHEEL.SMALL, 0),
  notchIndex(game, WHEEL.SMALL, 6)
];
const setBrush = (game: Game, location: Location) => {
  game.items[MATERIAL_TYPE.PAINTBRUSH]![0].location = location;
};
const brushLocation = (game: Game) => game.items[MATERIAL_TYPE.PAINTBRUSH]![0].location;
const brushOf = (player: PLAYER_COLOR, id: PAINTBRUSH_PLACE): Location => ({ type: LOCATION_TYPE.PLAYER_PAINTBRUSH, player, id });
const ON_MAT: Location = { type: LOCATION_TYPE.PAINTBRUSH_SPACE };
const tileMove = (rules: ToriiValleyRules, index: number, x: number, y: number) =>
  rules.material(MATERIAL_TYPE.LANDSCAPE_TILE).index(index).moveItem({ type: LOCATION_TYPE.PAINT_BOARD_SPACE, player: FIRST, x, y });
const offeredTiles = (rules: ToriiValleyRules) =>
  new Set(
    rules
      .getLegalMoves(FIRST)
      .filter((move): move is ItemMove<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE> => move.kind === MoveKind.ItemMove && move.type === ItemMoveType.Move)
      .map((move) => move.itemIndex)
  );
/** Sets the Paintbrush to `brush`, gives the tile at `index(game)` the id `id`, then places that tile on the first space */
const placeWithBrush = (brush: Location, index: (game: Game) => number, id: LANDSCAPE_TILE) => {
  const game = createGame();
  setBrush(game, brush);
  setTile(game, index(game), id);
  playAll(new ToriiValleyRules(game), tileMove(new ToriiValleyRules(game), index(game), 0, 1));
  return game;
};
/** Notch 0 is an arrow: anyone can take it */
const usual = (game: Game) => notchIndex(game, WHEEL.LARGE, 0);
/** Notch 5 has no arrow nor empty notch beside it: only the Paintbrush takes it */
const unusual = (game: Game) => notchIndex(game, WHEEL.LARGE, 5);

describe('The Paintbrush: available tiles', () => {
  it.each([PAINTBRUSH_PLACE.ON_BOARD, PAINTBRUSH_PLACE.BESIDE_BOARD])('makes every notch tile available when owned (%s), never the centre', (place) => {
    const game = createGame();
    setBrush(game, brushOf(FIRST, place));
    const offered = offeredTiles(new ToriiValleyRules(game));
    expect(offered).toEqual(new Set(allNotches(game)));
    expect(offered.has(centerIndex(game))).toBe(false);
  });

  it('offers only the usual tiles without the Paintbrush', () => {
    for (const brush of [ON_MAT, brushOf(SECOND, PAINTBRUSH_PLACE.BESIDE_BOARD)]) {
      const game = createGame();
      setBrush(game, brush);
      expect(offeredTiles(new ToriiValleyRules(game))).toEqual(new Set(arrowNotches(game)));
    }
  });
});

describe('The Paintbrush: use', () => {
  it.each([PAINTBRUSH_PLACE.ON_BOARD, PAINTBRUSH_PLACE.BESIDE_BOARD])('goes back to the mat when a tile only available with it is taken (%s)', (place) => {
    const game = placeWithBrush(brushOf(FIRST, place), unusual, LANDSCAPE_TILE.WATER);
    expect(brushLocation(game)).toEqual(ON_MAT);
  });

  it('is kept when a usual tile is taken', () => {
    const game = placeWithBrush(brushOf(FIRST, PAINTBRUSH_PLACE.BESIDE_BOARD), usual, LANDSCAPE_TILE.WATER);
    expect(brushLocation(game)).toEqual(brushOf(FIRST, PAINTBRUSH_PLACE.BESIDE_BOARD));
  });
});

describe('The Paintbrush tile', () => {
  it.each([
    ['the mat', ON_MAT],
    ['beside another board', brushOf(SECOND, PAINTBRUSH_PLACE.BESIDE_BOARD)],
    ['beside their own board', brushOf(FIRST, PAINTBRUSH_PLACE.BESIDE_BOARD)]
  ])('takes the Paintbrush ON_BOARD from %s', (_name, brush) => {
    const game = placeWithBrush(brush, usual, LANDSCAPE_TILE.BAMBOO_BRUSH);
    expect(brushLocation(game)).toEqual(brushOf(FIRST, PAINTBRUSH_PLACE.ON_BOARD));
  });

  it('never takes the Paintbrush from the board of another Artist (ON_BOARD)', () => {
    const game = placeWithBrush(brushOf(SECOND, PAINTBRUSH_PLACE.ON_BOARD), usual, LANDSCAPE_TILE.BAMBOO_BRUSH);
    expect(brushLocation(game)).toEqual(brushOf(SECOND, PAINTBRUSH_PLACE.ON_BOARD));
  });

  it('takes the Paintbrush back when the tile was taken with the Paintbrush', () => {
    const game = placeWithBrush(brushOf(FIRST, PAINTBRUSH_PLACE.BESIDE_BOARD), unusual, LANDSCAPE_TILE.BAMBOO_BRUSH);
    expect(brushLocation(game)).toEqual(brushOf(FIRST, PAINTBRUSH_PLACE.ON_BOARD));
  });

  it('does nothing for a tile without a Paintbrush', () => {
    const game = placeWithBrush(ON_MAT, usual, LANDSCAPE_TILE.BAMBOO);
    expect(brushLocation(game)).toEqual(ON_MAT);
  });
});

describe('The Paintbrush: start of turn', () => {
  const endTurnOf = (player: PLAYER_COLOR, brush: Location) => {
    const game = createGame();
    game.rule = { id: RULE_ID.END_OF_TURN, player };
    setBrush(game, brush);
    playAll(new ToriiValleyRules(game), END_TURN);
    return game;
  };

  it('goes BESIDE_BOARD at the start of the next turn of its owner', () => {
    const game = endTurnOf(SECOND, brushOf(FIRST, PAINTBRUSH_PLACE.ON_BOARD));
    expect(game.rule).toMatchObject({ id: RULE_ID.PLACE_TILE, player: FIRST });
    expect(brushLocation(game)).toEqual(brushOf(FIRST, PAINTBRUSH_PLACE.BESIDE_BOARD));
  });

  it('is not touched at the start of the turn of another Artist', () => {
    const game = endTurnOf(FIRST, brushOf(FIRST, PAINTBRUSH_PLACE.ON_BOARD));
    expect(game.rule).toMatchObject({ id: RULE_ID.PLACE_TILE, player: SECOND });
    expect(brushLocation(game)).toEqual(brushOf(FIRST, PAINTBRUSH_PLACE.ON_BOARD));
  });
});
