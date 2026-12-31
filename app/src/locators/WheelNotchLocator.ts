import { LOCATION_TYPE } from '@gamepark/torii-valley/material/LocationType';
import { MATERIAL_TYPE } from '@gamepark/torii-valley/material/MaterialType';
import { WHEEL, WHEEL_NOTCHES } from '@gamepark/torii-valley/material/Wheel';
import { PLAYER_COLOR } from '@gamepark/torii-valley/PlayerColor';
import { Locator, MaterialContext } from '@gamepark/react-game';
import { Location } from '@gamepark/rules-api';
import { NOTCH_RADIUS, WHEEL_CENTERS } from './layout/TableCentre';
import { DEPTH } from './layout/Depths';
import { getSelectedTileTargets } from '../material/SelectedTile';
import { TileTargetDescription } from './TileTargetDescription';

const FULL_TURN = 360;
const HALF_TURN = 180;
/** The tile of a notch is centred in it: half a notch after its start */
const NOTCH_MIDDLE = 0.5;

/**
 * The notches around a wheel. Notch 0 is the one the right arrow points at, on the right of the top lobe; the notches
 * follow clockwise, and the last one is the one the left arrow points at. Each tile points to the center of the wheel.
 */
class WheelNotchLocator extends Locator<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE> {
  /** With the Water Seal, a tile is dropped on another tile of its wheel to swap them */
  public locationDescription = new TileTargetDescription();

  /** While a tile is selected with a click, the notches it can be swapped with (Water Seal) */
  public getLocations(context: MaterialContext<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE>) {
    return getSelectedTileTargets(context, LOCATION_TYPE.WHEEL_NOTCH);
  }

  public getCoordinates(location: Location<PLAYER_COLOR, LOCATION_TYPE>) {
    const wheel = location.id as WHEEL;
    const angle = (this.getRotateZ(location) * Math.PI) / HALF_TURN;
    const center = WHEEL_CENTERS[wheel];
    return { x: center.x + NOTCH_RADIUS[wheel] * Math.sin(angle), y: center.y - NOTCH_RADIUS[wheel] * Math.cos(angle), z: DEPTH.onMat };
  }

  public getRotateZ(location: Location<PLAYER_COLOR, LOCATION_TYPE>) {
    return (FULL_TURN / WHEEL_NOTCHES[location.id as WHEEL]) * (location.x! + NOTCH_MIDDLE);
  }
}

export const WHEEL_NOTCH_LOCATOR = new WheelNotchLocator();
