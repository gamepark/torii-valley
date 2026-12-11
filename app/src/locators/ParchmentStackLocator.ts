import { LocationType } from '@gamepark/torii-valley/material/LocationType'
import { MaterialType } from '@gamepark/torii-valley/material/MaterialType'
import { PlayerColor } from '@gamepark/torii-valley/PlayerColor'
import { Locator } from '@gamepark/react-game'
import { MaterialItem } from '@gamepark/rules-api'
import { parchmentShift, parchmentStackPosition } from './TableLayout'

/** The stack of Parchments: each one a bit higher than the one under it, the highest value on top */
class ParchmentStackLocator extends Locator<PlayerColor, MaterialType, LocationType> {
  getItemCoordinates(item: MaterialItem<PlayerColor, LocationType>) {
    const height = item.location.x ?? 0
    return { x: parchmentStackPosition.x - height * parchmentShift, y: parchmentStackPosition.y - height * parchmentShift, z: 0.05 * (height + 1) }
  }
}

export const parchmentStackLocator = new ParchmentStackLocator()
