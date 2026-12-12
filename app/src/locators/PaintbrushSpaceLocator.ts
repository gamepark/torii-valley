import { LOCATION_TYPE } from '@gamepark/torii-valley/material/LocationType';
import { MATERIAL_TYPE } from '@gamepark/torii-valley/material/MaterialType';
import { PLAYER_COLOR } from '@gamepark/torii-valley/PlayerColor';
import { Locator } from '@gamepark/react-game';
import { PAINTBRUSH_POSITION } from './layout/TableCentre';
import { DEPTH } from './layout/Depths';

/** The Paintbrush lies a bit askew on the mat, as if put down by hand */
const PAINTBRUSH_TILT = -4;

/** The Paintbrush token, on the mat at the centre of the table, while nobody holds it */
class PaintbrushSpaceLocator extends Locator<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE> {
  public coordinates = { ...PAINTBRUSH_POSITION, z: DEPTH.onMat };
  public rotateZ = PAINTBRUSH_TILT;
}

export const PAINTBRUSH_SPACE_LOCATOR = new PaintbrushSpaceLocator();
