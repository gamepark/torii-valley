import { CustomMove, ItemMove, MaterialGame } from '@gamepark/rules-api';
import { LANDSCAPE_TILE } from '../material/LandscapeTile';
import { LOCATION_TYPE } from '../material/LocationType';
import { MATERIAL_TYPE } from '../material/MaterialType';
import { WHEEL } from '../material/Wheel';
import { PLAYER_COLOR } from '../PlayerColor';
import { ToriiValleyRules } from '../ToriiValleyRules';
import { ToriiValleySetup } from '../ToriiValleySetup';
import { RULE_ID } from '../rules/RuleId';

/** Helpers shared by the unit tests of the turn rules */
export type Game = MaterialGame<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE, RULE_ID>;
export type Location = { type: LOCATION_TYPE; id?: number; player?: PLAYER_COLOR; x?: number; y?: number };

export const FIRST = PLAYER_COLOR.BLUE;
export const SECOND = PLAYER_COLOR.GREEN;

export const createGame = (): Game => new ToriiValleySetup().setup({ players: [{ id: FIRST }, { id: SECOND }] });
export const tiles = (game: Game) => game.items[MATERIAL_TYPE.LANDSCAPE_TILE]!;
export const notchIndex = (game: Game, wheel: WHEEL, x: number) =>
  tiles(game).findIndex(({ location }) => location.type === LOCATION_TYPE.WHEEL_NOTCH && location.id === wheel && location.x === x);
export const centerIndex = (game: Game) => tiles(game).findIndex(({ location }) => location.type === LOCATION_TYPE.WHEEL_CENTER);

/** Plays a move, then every consequence it triggers, until the game waits for a player */
export const playAll = (rules: ToriiValleyRules, move: ItemMove<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE> | CustomMove) => {
  const pending = [...rules.play(move)];
  while (pending.length) pending.unshift(...rules.play(pending.shift()!));
};
export const setTile = (game: Game, index: number, id: LANDSCAPE_TILE) => {
  tiles(game)[index].id = id;
};
