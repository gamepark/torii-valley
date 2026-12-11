import { LOCATION_TYPE } from '@gamepark/torii-valley/material/LocationType';
import { MATERIAL_TYPE } from '@gamepark/torii-valley/material/MaterialType';
import { PLAYER_COLOR } from '@gamepark/torii-valley/PlayerColor';
import { Locator } from '@gamepark/react-game';

/** The tiles in the bag are not drawn: there is no image of the bag yet */
class BagLocator extends Locator<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE> {
  public hide() {
    return true;
  }
}

export const BAG_LOCATOR = new BagLocator();
