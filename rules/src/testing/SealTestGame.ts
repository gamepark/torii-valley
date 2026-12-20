import { CustomMove, ItemMove, ItemMoveType, MaterialMove, MoveKind } from '@gamepark/rules-api';
import { LANDSCAPE } from '../material/Landscape';
import { LANDSCAPE_TILE } from '../material/LandscapeTile';
import { LOCATION_TYPE } from '../material/LocationType';
import { MATERIAL_TYPE } from '../material/MaterialType';
import { getBoardSpaces } from '../material/PaintBoardSpace';
import { PLAYER_COLOR } from '../PlayerColor';
import { ToriiValleyRules } from '../ToriiValleyRules';
import { CUSTOM_MOVE_TYPE } from '../rules/CustomMoveType';
import { createGame, FIRST, Game, Location, setTile, tiles } from './TestGame';

/** Helpers shared by the tests of the Seals */
export type Space = { x: number; y: number };
export type TileMove = ItemMove<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE>;

export const PASS: CustomMove = { kind: MoveKind.CustomMove, type: CUSTOM_MOVE_TYPE.PASS };
export const END_TURN: CustomMove = { kind: MoveKind.CustomMove, type: CUSTOM_MOVE_TYPE.END_TURN };
export const SEAL_SUPPLY: Location = { type: LOCATION_TYPE.SEAL_SUPPLY };

export const indexesAt = (game: Game, type: LOCATION_TYPE, id?: number) =>
  tiles(game).flatMap((item, index) => (item.location.type === type && (id === undefined || item.location.id === id) ? [index] : []));
export const relocate = (game: Game, index: number, location: Location) => {
  tiles(game)[index].location = location;
};
export const sealIndex = (game: Game, landscape: LANDSCAPE) => game.items[MATERIAL_TYPE.SEAL]!.findIndex(({ id }) => id === landscape);
export const sealLocation = (game: Game, landscape: LANDSCAPE) => game.items[MATERIAL_TYPE.SEAL]![sealIndex(game, landscape)].location;
export const giveSeal = (game: Game, landscape: LANDSCAPE, player: PLAYER_COLOR = FIRST) => {
  const owned = game.items[MATERIAL_TYPE.SEAL]!.filter(({ location }) => location.type === LOCATION_TYPE.PLAYER_SEALS).length;
  game.items[MATERIAL_TYPE.SEAL]![sealIndex(game, landscape)].location = { type: LOCATION_TYPE.PLAYER_SEALS, player, x: owned };
};

/** Puts tiles of the bag, with the given id, on the given spaces of a board */
export const fillSpaces = (game: Game, player: PLAYER_COLOR, spaces: Space[], id: LANDSCAPE_TILE = LANDSCAPE_TILE.MOUNTAIN) => {
  const bag = indexesAt(game, LOCATION_TYPE.BAG);
  const used = new Set(tiles(game).flatMap(({ location }, index) => (location.type === LOCATION_TYPE.PAINT_BOARD_SPACE ? [index] : [])));
  const free = bag.filter((index) => !used.has(index));
  spaces.forEach(({ x, y }, position) => {
    setTile(game, free[position], id);
    relocate(game, free[position], { type: LOCATION_TYPE.PAINT_BOARD_SPACE, player, x, y });
  });
};
/** Fills every space of the first `rows` rows */
export const fillRows = (game: Game, player: PLAYER_COLOR, rows: number, id?: LANDSCAPE_TILE) =>
  fillSpaces(
    game,
    player,
    getBoardSpaces().filter(({ y }) => y <= rows),
    id
  );

/** A board with the rows under `row` full and the first 2 spaces of `row` a Mountain and a Village: a Water tile on the third one makes 3 Landscapes */
export const prepareSealRow = (game: Game, player: PLAYER_COLOR, row: number, first = LANDSCAPE_TILE.MOUNTAIN, second = LANDSCAPE_TILE.VILLAGE) => {
  fillRows(game, player, row - 1);
  fillSpaces(game, player, [{ x: 0, y: row }], first);
  fillSpaces(game, player, [{ x: 1, y: row }], second);
};

export const placeMove = (rules: ToriiValleyRules, index: number, player: PLAYER_COLOR, { x, y }: Space): TileMove =>
  rules.material(MATERIAL_TYPE.LANDSCAPE_TILE).index(index).moveItem({ type: LOCATION_TYPE.PAINT_BOARD_SPACE, player, x, y }) as TileMove;
export const tileMove = (rules: ToriiValleyRules, index: number, location: Location): TileMove =>
  rules.material(MATERIAL_TYPE.LANDSCAPE_TILE).index(index).moveItem(location) as TileMove;

export const itemMoves = (rules: ToriiValleyRules, player: PLAYER_COLOR = FIRST, itemType?: MATERIAL_TYPE): TileMove[] =>
  rules
    .getLegalMoves(player)
    .filter(
      (move: MaterialMove<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE>): move is TileMove =>
        move.kind === MoveKind.ItemMove && move.type === ItemMoveType.Move && (itemType === undefined || move.itemType === itemType)
    );
/** The spaces of a board where a tile can be placed, as "x,y" */
export const offeredSpaces = (rules: ToriiValleyRules, player: PLAYER_COLOR = FIRST) =>
  new Set(
    itemMoves(rules, player, MATERIAL_TYPE.LANDSCAPE_TILE)
      .filter((move) => move.location.type === LOCATION_TYPE.PAINT_BOARD_SPACE)
      .map((move) => `${move.location.x},${move.location.y}`)
  );
export const customMoves = (rules: ToriiValleyRules, player: PLAYER_COLOR = FIRST) =>
  rules.getLegalMoves(player).filter((move) => move.kind === MoveKind.CustomMove);

/** A game of 2 players waiting for the Artist `player` to place a tile */
export const createTurn = (player: PLAYER_COLOR = FIRST): Game => {
  const game = createGame();
  game.rule = { id: game.rule!.id, player };
  return game;
};

export const takeSealMove = (rules: ToriiValleyRules, game: Game, landscape: LANDSCAPE, player: PLAYER_COLOR = FIRST) =>
  rules.material(MATERIAL_TYPE.SEAL).index(sealIndex(game, landscape)).moveItem({ type: LOCATION_TYPE.PLAYER_SEALS, player });
export const returnSealMove = (rules: ToriiValleyRules, game: Game, landscape: LANDSCAPE) =>
  rules.material(MATERIAL_TYPE.SEAL).index(sealIndex(game, landscape)).moveItem({ type: LOCATION_TYPE.SEAL_SUPPLY });

/** A tile of the bag reserved on the Mountain Seal */
export const reserve = (game: Game, id = LANDSCAPE_TILE.WATER) => {
  const index = indexesAt(game, LOCATION_TYPE.BAG)[0];
  setTile(game, index, id);
  relocate(game, index, { type: LOCATION_TYPE.ON_SEAL, parent: sealIndex(game, LANDSCAPE.MOUNTAIN) });
  return index;
};

/** "Use" pressed on the Water or Bamboo Seal: the Seal is rotated */
export const useSealMove = (game: Game, landscape: LANDSCAPE): TileMove =>
  new ToriiValleyRules(game).material(MATERIAL_TYPE.SEAL).index(sealIndex(game, landscape)).rotateItem(true) as TileMove;
/** The "Use" moves offered: rotations of the Seals of the Artist */
export const sealUseMoves = (rules: ToriiValleyRules, player: PLAYER_COLOR = FIRST) =>
  itemMoves(rules, player, MATERIAL_TYPE.SEAL).filter((move) => move.location.type === LOCATION_TYPE.PLAYER_SEALS);
