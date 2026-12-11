import { LocationType } from '@gamepark/torii-valley/material/LocationType'
import { MaterialType } from '@gamepark/torii-valley/material/MaterialType'
import { PaintbrushPlace } from '@gamepark/torii-valley/material/Paintbrush'
import { PlayerColor } from '@gamepark/torii-valley/PlayerColor'
import { MaterialContext } from '@gamepark/react-game'
import { Location } from '@gamepark/rules-api'
import { PlayerAreaLocator } from './PlayerAreaLocator'
import { paintbrushBesidePosition, paintbrushOnBoardPosition } from './TableLayout'

/** The Paintbrush of a player, standing tip upwards: on the brush painted on their board, or along its right side */
class PlayerPaintbrushLocator extends PlayerAreaLocator {
  rotateZ = 90

  getCoordinates(location: Location<PlayerColor, LocationType>, { rules, player }: MaterialContext<PlayerColor, MaterialType, LocationType>) {
    const position = location.id === PaintbrushPlace.OnBoard ? paintbrushOnBoardPosition : paintbrushBesidePosition
    return { ...position(location.player!, rules.players, player), z: 1 }
  }
}

export const playerPaintbrushLocator = new PlayerPaintbrushLocator()
