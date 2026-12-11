import { LOCATION_TYPE } from '@gamepark/torii-valley/material/LocationType';
import { MATERIAL_TYPE } from '@gamepark/torii-valley/material/MaterialType';
import { WHEEL } from '@gamepark/torii-valley/material/Wheel';
import { PLAYER_COLOR } from '@gamepark/torii-valley/PlayerColor';
import { LocationDescription, Locator } from '@gamepark/react-game';
import { Location } from '@gamepark/rules-api';
import { BambooMat } from '../images/TableImages';
import { MAT_CENTER, MAT_SIZE, WHEEL_CENTERS } from './layout/TableCentre';
import { DEPTH } from './layout/Depths';

/** Radius of the rounded corners of the mat (cm) */
const MAT_CORNER_RADIUS = 0.3;

/** The middle of the table: the bamboo mat (the location without id), and the 2 wheels lying on it */
class WheelSpaceLocator extends Locator<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE> {
  public location = { type: LOCATION_TYPE.WHEEL_SPACE };
  public locationDescription = new LocationDescription<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE>({ ...MAT_SIZE, borderRadius: MAT_CORNER_RADIUS });

  public constructor() {
    super();
    this.locationDescription.image = BambooMat;
  }

  public getCoordinates(location: Location<PLAYER_COLOR, LOCATION_TYPE>) {
    return location.id === undefined ? { ...MAT_CENTER, z: DEPTH.mat } : { ...WHEEL_CENTERS[location.id as WHEEL], z: DEPTH.wheel };
  }
}

export const WHEEL_SPACE_LOCATOR = new WheelSpaceLocator();
