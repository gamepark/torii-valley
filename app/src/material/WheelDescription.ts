import { LocationType } from '@gamepark/torii-valley/material/LocationType'
import { MaterialType } from '@gamepark/torii-valley/material/MaterialType'
import { Wheel } from '@gamepark/torii-valley/material/Wheel'
import { PlayerColor } from '@gamepark/torii-valley/PlayerColor'
import { TokenDescription } from '@gamepark/react-game'
import { wheelImages } from '../images/Images'
import { wheelSizes } from '../locators/TableLayout'

/** The 2 cardboard wheels, cut out along their notches: the image carries the shadow */
export class WheelDescription extends TokenDescription<PlayerColor, MaterialType, LocationType, Wheel> {
  transparency = true
  images = wheelImages

  getSize(wheel: Wheel) {
    return wheelSizes[wheel]
  }
}
