import { isMoveItemType, ItemMove, MoveItem } from '@gamepark/rules-api';
import { LOCATION_TYPE } from '../material/LocationType';
import { MATERIAL_TYPE } from '../material/MaterialType';
import { PLAYER_COLOR } from '../PlayerColor';

/** Whether the move places a tile on a space of a Paint board */
export const isBoardPlacement = (
  move: ItemMove<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE>
): move is MoveItem<PLAYER_COLOR, MATERIAL_TYPE.LANDSCAPE_TILE, LOCATION_TYPE> =>
  isMoveItemType(MATERIAL_TYPE.LANDSCAPE_TILE)(move) && move.location.type === LOCATION_TYPE.PAINT_BOARD_SPACE;
