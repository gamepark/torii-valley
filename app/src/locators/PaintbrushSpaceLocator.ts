import { LocationType } from '@gamepark/torii-valley/material/LocationType'
import { MaterialType } from '@gamepark/torii-valley/material/MaterialType'
import { PlayerColor } from '@gamepark/torii-valley/PlayerColor'
import { Locator } from '@gamepark/react-game'
import { paintbrushPosition } from './TableLayout'

/** The Paintbrush token, on the mat at the centre of the table, while nobody holds it */
class PaintbrushSpaceLocator extends Locator<PlayerColor, MaterialType, LocationType> {
  coordinates = { ...paintbrushPosition, z: 0.1 }
  rotateZ = -4
}

export const paintbrushSpaceLocator = new PaintbrushSpaceLocator()
