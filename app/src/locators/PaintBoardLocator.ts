import { LocationType } from '@gamepark/torii-valley/material/LocationType'
import { MaterialType } from '@gamepark/torii-valley/material/MaterialType'
import { PlayerColor } from '@gamepark/torii-valley/PlayerColor'
import { MaterialContext } from '@gamepark/react-game'
import { Location } from '@gamepark/rules-api'
import { PlayerAreaLocator } from './PlayerAreaLocator'
import { paintBoardPosition } from './TableLayout'

/** The Paint board of each player, at their seat around the table: the boards of the other players are smaller */
class PaintBoardLocator extends PlayerAreaLocator {
  getCoordinates(location: Location<PlayerColor, LocationType>, { rules, player }: MaterialContext<PlayerColor, MaterialType, LocationType>) {
    return paintBoardPosition(location.player!, rules.players, player)
  }
}

export const paintBoardLocator = new PaintBoardLocator()
