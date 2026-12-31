import { MaterialGame } from '@gamepark/rules-api';
import { LOCATION_TYPE } from '@gamepark/torii-valley/material/LocationType';
import { MATERIAL_TYPE } from '@gamepark/torii-valley/material/MaterialType';
import { PLAYER_COLOR } from '@gamepark/torii-valley/PlayerColor';
import { AvailableTiles } from '@gamepark/torii-valley/rules/AvailableTiles';

/** Whether a tile around a wheel can be taken without the Paintbrush: an arrow points at it, or it touches an empty notch (rulebook page 4) */
export const isAvailableTile = (game: MaterialGame<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE>, tileIndex: number): boolean =>
  new AvailableTiles(game).usualTiles.getIndexes().includes(tileIndex);
