import { LANDSCAPE } from '@gamepark/torii-valley/material/Landscape';
import { LOCATION_TYPE } from '@gamepark/torii-valley/material/LocationType';
import { MATERIAL_TYPE } from '@gamepark/torii-valley/material/MaterialType';
import { PLAYER_COLOR } from '@gamepark/torii-valley/PlayerColor';
import { Locator } from '@gamepark/react-game';
import { MaterialItem } from '@gamepark/rules-api';
import { sealPosition } from './layout/LeftColumn';

/** The available Seals, each at its own place (in the order of the Objectives), so that a Seal returned goes back where it was */
class SealSupplyLocator extends Locator<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE> {
  public getItemCoordinates(item: MaterialItem<PLAYER_COLOR, LOCATION_TYPE>) {
    return sealPosition(item.id as LANDSCAPE);
  }
}

export const SEAL_SUPPLY_LOCATOR = new SealSupplyLocator();
