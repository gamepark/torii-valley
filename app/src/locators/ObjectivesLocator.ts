import { LANDSCAPE } from '@gamepark/torii-valley/material/Landscape';
import { LOCATION_TYPE } from '@gamepark/torii-valley/material/LocationType';
import { MATERIAL_TYPE } from '@gamepark/torii-valley/material/MaterialType';
import { PLAYER_COLOR } from '@gamepark/torii-valley/PlayerColor';
import { Locator } from '@gamepark/react-game';
import { Location } from '@gamepark/rules-api';
import { objectivePosition } from './layout/LeftColumn';

/** The 5 Objective cards of the game, side by side, in the order of the rulebook: Mountain, Village, Bamboo, Water, Cherry */
class ObjectivesLocator extends Locator<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE> {
  public getCoordinates(location: Location<PLAYER_COLOR, LOCATION_TYPE>) {
    return objectivePosition(location.id as LANDSCAPE);
  }
}

export const OBJECTIVES_LOCATOR = new ObjectivesLocator();
