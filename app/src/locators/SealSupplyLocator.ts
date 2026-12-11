import { Landscape } from '@gamepark/torii-valley/material/LandscapeTile'
import { LocationType } from '@gamepark/torii-valley/material/LocationType'
import { MaterialType } from '@gamepark/torii-valley/material/MaterialType'
import { PlayerColor } from '@gamepark/torii-valley/PlayerColor'
import { Locator } from '@gamepark/react-game'
import { MaterialItem } from '@gamepark/rules-api'
import { sealPosition } from './TableLayout'

/** The available Seals, each at its own place (in the order of the Objectives), so that a Seal returned goes back where it was */
class SealSupplyLocator extends Locator<PlayerColor, MaterialType, LocationType> {
  getItemCoordinates(item: MaterialItem<PlayerColor, LocationType>) {
    return sealPosition(item.id as Landscape)
  }
}

export const sealSupplyLocator = new SealSupplyLocator()
