import { LocationType } from '@gamepark/torii-valley/material/LocationType'
import { MaterialType } from '@gamepark/torii-valley/material/MaterialType'
import { PlayerColor } from '@gamepark/torii-valley/PlayerColor'
import { ItemContext } from '@gamepark/react-game'
import { MaterialItem } from '@gamepark/rules-api'
import { PlayerAreaLocator } from './PlayerAreaLocator'
import { playerSealPosition } from './TableLayout'

/** The Seals won by a player (2 at most), one under the other beside their board */
class PlayerSealsLocator extends PlayerAreaLocator {
  getItemCoordinates(item: MaterialItem<PlayerColor, LocationType>, { rules, player }: ItemContext<PlayerColor, MaterialType, LocationType>) {
    return { ...playerSealPosition(item.location.player!, rules.players, player, item.location.x ?? 0), z: 0.5 }
  }
}

export const playerSealsLocator = new PlayerSealsLocator()
