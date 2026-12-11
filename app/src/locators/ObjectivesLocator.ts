import { Landscape } from '@gamepark/torii-valley/material/LandscapeTile'
import { LocationType } from '@gamepark/torii-valley/material/LocationType'
import { MaterialType } from '@gamepark/torii-valley/material/MaterialType'
import { PlayerColor } from '@gamepark/torii-valley/PlayerColor'
import { Locator } from '@gamepark/react-game'
import { Location } from '@gamepark/rules-api'
import { objectivePosition } from './TableLayout'

/** The 5 Objective cards of the game, side by side, in the order of the rulebook: Mountain, Village, Bamboo, Water, Cherry */
class ObjectivesLocator extends Locator<PlayerColor, MaterialType, LocationType> {
  getCoordinates(location: Location<PlayerColor, LocationType>) {
    return objectivePosition(location.id as Landscape)
  }
}

export const objectivesLocator = new ObjectivesLocator()
