import { LOCATION_TYPE } from '@gamepark/torii-valley/material/LocationType';
import { MATERIAL_TYPE } from '@gamepark/torii-valley/material/MaterialType';
import { WHEEL } from '@gamepark/torii-valley/material/Wheel';
import { PLAYER_COLOR } from '@gamepark/torii-valley/PlayerColor';
import { TokenDescription } from '@gamepark/react-game';
import { WHEEL_IMAGES } from '../images/TableImages';
import { WHEEL_SIZES } from '../locators/layout/MaterialSizes';
import { WheelHelp } from '../help/WheelHelp';

/** The 2 cardboard wheels, cut out along their notches: the image carries the shadow */
export class WheelDescription extends TokenDescription<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE, WHEEL> {
  public help = WheelHelp;
  public transparency = true;
  public images = WHEEL_IMAGES;

  public getSize(wheel: WHEEL) {
    return WHEEL_SIZES[wheel];
  }
}
