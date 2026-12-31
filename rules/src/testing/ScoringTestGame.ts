import { LANDSCAPE } from '../material/Landscape';
import { LANDSCAPE_TILE } from '../material/LandscapeTile';
import { LOCATION_TYPE } from '../material/LocationType';
import { MATERIAL_TYPE } from '../material/MaterialType';
import { getObjectiveLandscape, OBJECTIVE_CARD } from '../material/ObjectiveCard';
import { PARCHMENT } from '../material/Parchment';
import { PAINTBRUSH_PLACE } from '../material/Paintbrush';
import { PLAYER_COLOR } from '../PlayerColor';
import { PaintBoard, PaintedSpace } from '../scoring/PaintBoard';
import { ArtistScore } from '../scoring/ArtistScore';
import { SCORE_LINE } from '../scoring/ScoreLine';
import { ToriiValleySetup } from '../ToriiValleySetup';
import { fillSpaces, Space } from './SealTestGame';
import { Game } from './TestGame';

/** Helpers shared by the tests of the scoring. Spaces are written "x,y", separated by blanks (y = 1 at the bottom) */
export const spaces = (list: string): Space[] =>
  list
    .split(' ')
    .filter(Boolean)
    .map((space) => {
      const [x, y] = space.split(',').map(Number);
      return { x, y };
    });
export const painted = (landscape: LANDSCAPE, list: string): PaintedSpace[] => spaces(list).map((space) => ({ ...space, landscape }));
export const paintBoard = (...groups: PaintedSpace[][]) => new PaintBoard(groups.flat());

export const PLAYERS = [PLAYER_COLOR.BLUE, PLAYER_COLOR.GREEN, PLAYER_COLOR.ORANGE, PLAYER_COLOR.PINK];
/** Cards that give nothing to tiles that touch no other tile of their Landscape, except 2 points per Cherry Blossom */
const DEFAULT_CARDS = [OBJECTIVE_CARD.MOUNTAIN_B, OBJECTIVE_CARD.VILLAGE_B, OBJECTIVE_CARD.BAMBOO_B, OBJECTIVE_CARD.WATER_A, OBJECTIVE_CARD.CHERRY_A];

export const setObjectives = (game: Game, ...cards: OBJECTIVE_CARD[]) => {
  for (const card of cards) {
    const item = game.items[MATERIAL_TYPE.OBJECTIVE_CARD]!.find(({ location }) => location.id === getObjectiveLandscape(card))!;
    item.id = card;
  }
};

export const createScoringGame = (playerCount = 2, ...cards: OBJECTIVE_CARD[]): Game => {
  const game = new ToriiValleySetup().setup({ players: PLAYERS.slice(0, playerCount).map((id) => ({ id })) });
  setObjectives(game, ...DEFAULT_CARDS, ...cards);
  return game;
};

export const paint = (game: Game, player: PLAYER_COLOR, list: string, tile: LANDSCAPE_TILE) => fillSpaces(game, player, spaces(list), tile);

export const giveBrush = (game: Game, player: PLAYER_COLOR, id = PAINTBRUSH_PLACE.BESIDE_BOARD) => {
  game.items[MATERIAL_TYPE.PAINTBRUSH]![0].location = { type: LOCATION_TYPE.PLAYER_PAINTBRUSH, player, id };
};
export const giveParchment = (game: Game, player: PLAYER_COLOR, value: PARCHMENT) => {
  const parchment = game.items[MATERIAL_TYPE.PARCHMENT]!.find(({ id }) => id === value)!;
  parchment.location = { type: LOCATION_TYPE.PLAYER_PARCHMENT, player };
};

export const points = (game: Game, player: PLAYER_COLOR, line: SCORE_LINE) => new ArtistScore(game).getPoints(player, line);
