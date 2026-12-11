import { LocationType } from '@gamepark/torii-valley/material/LocationType'
import { MaterialType } from '@gamepark/torii-valley/material/MaterialType'
import { PlayerColor } from '@gamepark/torii-valley/PlayerColor'
import { Locator, MaterialContext } from '@gamepark/react-game'
import { Location } from '@gamepark/rules-api'
import { firstPlayerTokenPosition } from './TableLayout'

/** The starting token, on a corner of the first player's Paint board */
class FirstPlayerTokenSpaceLocator extends Locator<PlayerColor, MaterialType, LocationType> {
  rotateZ = 12

  getCoordinates(location: Location<PlayerColor, LocationType>, { rules, player }: MaterialContext<PlayerColor, MaterialType, LocationType>) {
    return { ...firstPlayerTokenPosition(location.player!, rules.players, player), z: 0.1 }
  }
}

export const firstPlayerTokenSpaceLocator = new FirstPlayerTokenSpaceLocator()
