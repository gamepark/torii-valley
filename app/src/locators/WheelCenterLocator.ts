import { LocationType } from '@gamepark/torii-valley/material/LocationType'
import { MaterialType } from '@gamepark/torii-valley/material/MaterialType'
import { Wheel } from '@gamepark/torii-valley/material/Wheel'
import { PlayerColor } from '@gamepark/torii-valley/PlayerColor'
import { Locator } from '@gamepark/react-game'
import { wheelCenterTileOffset, wheelCenters } from './TableLayout'

/** The central space of the large wheel, drawn on it */
class WheelCenterLocator extends Locator<PlayerColor, MaterialType, LocationType> {
  coordinates = { x: wheelCenters[Wheel.Large].x, y: wheelCenters[Wheel.Large].y + wheelCenterTileOffset, z: 0.1 }
}

export const wheelCenterLocator = new WheelCenterLocator()
