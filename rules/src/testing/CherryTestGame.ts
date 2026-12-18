import { LANDSCAPE } from '../material/Landscape';
import { LANDSCAPE_TILE } from '../material/LandscapeTile';
import { LOCATION_TYPE } from '../material/LocationType';
import { MATERIAL_TYPE } from '../material/MaterialType';
import { PARCHMENT_SPACE } from '../material/PaintBoardSpace';
import { PLAYER_COLOR } from '../PlayerColor';
import { ToriiValleyRules } from '../ToriiValleyRules';
import { RULE_ID } from '../rules/RuleId';
import { createGame, FIRST, Game, playAll, SECOND, setTile, tiles } from './TestGame';
import { END_TURN, fillSpaces, giveSeal, indexesAt, placeMove } from './SealTestGame';

/** Helpers shared by the tests of the Cherry Seal: a game at its end */
export const DRAWN = 4;
export const OWNER_SPACES = [
  { x: 0, y: 1 },
  { x: 1, y: 1 }
];
/** The end of the game: SECOND ends the turn before FIRST, who holds the starting token, with a tile on the top row; `owner` owns the Cherry Seal */
export const endOfGame = (owner?: PLAYER_COLOR, prepare: (game: Game) => void = () => {}) => {
  const game = createGame();
  game.rule = { id: RULE_ID.END_OF_TURN, player: SECOND };
  if (owner !== undefined) giveSeal(game, LANDSCAPE.CHERRY, owner);
  fillSpaces(game, FIRST, OWNER_SPACES);
  fillSpaces(game, SECOND, [{ x: 0, y: 1 }, PARCHMENT_SPACE, { x: 1, y: 8 }]);
  prepare(game);
  const rules = new ToriiValleyRules(game);
  playAll(rules, END_TURN);
  return { game, rules };
};
export const drawn = (game: Game) => indexesAt(game, LOCATION_TYPE.DRAWN_TILES);
export const boardTile = (game: Game, player: PLAYER_COLOR, { x, y }: { x: number; y: number }) =>
  tiles(game).findIndex(
    ({ location }) => location.type === LOCATION_TYPE.PAINT_BOARD_SPACE && location.player === player && location.x === x && location.y === y
  );
/** The Artist `player` replaces their tile on `space` with the first drawn tile, of design `id` */
export const replace = (
  game: Game,
  rules: ToriiValleyRules,
  player: PLAYER_COLOR,
  space: { x: number; y: number },
  id: LANDSCAPE_TILE = LANDSCAPE_TILE.CHERRY
) => {
  const [chosen] = drawn(game);
  setTile(game, chosen, id);
  playAll(rules, placeMove(rules, chosen, player, space));
  return chosen;
};
export const brushAt = (game: Game) => game.items[MATERIAL_TYPE.PAINTBRUSH]![0].location;
export const parchmentsOf = (game: Game, player: PLAYER_COLOR) =>
  game.items[MATERIAL_TYPE.PARCHMENT]!.filter(({ location }) => location.type === LOCATION_TYPE.PLAYER_PARCHMENT && location.player === player);
