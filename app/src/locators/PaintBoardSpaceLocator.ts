import { LocationType } from '@gamepark/torii-valley/material/LocationType'
import { MaterialType } from '@gamepark/torii-valley/material/MaterialType'
import { PlayerColor } from '@gamepark/torii-valley/PlayerColor'
import { MaterialContext } from '@gamepark/react-game'
import { Location } from '@gamepark/rules-api'
import { PlayerAreaLocator } from './PlayerAreaLocator'
import { boardSpacePosition } from './TableLayout'

/** The spaces of a Paint board, where the Landscape tiles are placed: a higher row is drawn in front of the one under it */
class PaintBoardSpaceLocator extends PlayerAreaLocator {
  getCoordinates(location: Location<PlayerColor, LocationType>, { rules, player }: MaterialContext<PlayerColor, MaterialType, LocationType>) {
    return { ...boardSpacePosition(location.player!, rules.players, player, location.x!, location.y!), z: 0.05 * location.y! }
  }
}

export const paintBoardSpaceLocator = new PaintBoardSpaceLocator()
