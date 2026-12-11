import { LOCATION_TYPE } from '@gamepark/torii-valley/material/LocationType';
import { MATERIAL_TYPE } from '@gamepark/torii-valley/material/MaterialType';
import { WHEEL } from '@gamepark/torii-valley/material/Wheel';
import { PLAYER_COLOR } from '@gamepark/torii-valley/PlayerColor';
import { Locator } from '@gamepark/react-game';
import { WHEEL_CENTERS, WHEEL_CENTER_TILE_OFFSET } from './layout/TableCentre';
import { DEPTH } from './layout/Depths';

/** The central space of the large wheel, drawn on it */
class WheelCenterLocator extends Locator<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE> {
  public coordinates = { x: WHEEL_CENTERS[WHEEL.LARGE].x, y: WHEEL_CENTERS[WHEEL.LARGE].y + WHEEL_CENTER_TILE_OFFSET, z: DEPTH.onMat };
}

export const WHEEL_CENTER_LOCATOR = new WheelCenterLocator();
