import { LocationType } from '@gamepark/torii-valley/material/LocationType'
import { MaterialType } from '@gamepark/torii-valley/material/MaterialType'
import { PlayerColor } from '@gamepark/torii-valley/PlayerColor'
import { MaterialContext } from '@gamepark/react-game'
import { Location } from '@gamepark/rules-api'
import { PlayerAreaLocator } from './PlayerAreaLocator'
import { playerParchmentPosition } from './TableLayout'

/** The Parchment won by a player, under their Seals */
class PlayerParchmentLocator extends PlayerAreaLocator {
  getCoordinates(location: Location<PlayerColor, LocationType>, { rules, player }: MaterialContext<PlayerColor, MaterialType, LocationType>) {
    return { ...playerParchmentPosition(location.player!, rules.players, player), z: 0.5 }
  }
}

export const playerParchmentLocator = new PlayerParchmentLocator()
