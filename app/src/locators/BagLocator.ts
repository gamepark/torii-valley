import { LocationType } from '@gamepark/torii-valley/material/LocationType'
import { MaterialType } from '@gamepark/torii-valley/material/MaterialType'
import { PlayerColor } from '@gamepark/torii-valley/PlayerColor'
import { Locator } from '@gamepark/react-game'

/** The tiles in the bag are not drawn: there is no image of the bag yet */
class BagLocator extends Locator<PlayerColor, MaterialType, LocationType> {
  hide() {
    return true
  }
}

export const bagLocator = new BagLocator()
