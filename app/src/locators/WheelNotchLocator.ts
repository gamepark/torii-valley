import { LocationType } from '@gamepark/torii-valley/material/LocationType'
import { MaterialType } from '@gamepark/torii-valley/material/MaterialType'
import { Wheel, wheelNotches } from '@gamepark/torii-valley/material/Wheel'
import { PlayerColor } from '@gamepark/torii-valley/PlayerColor'
import { Locator } from '@gamepark/react-game'
import { Location } from '@gamepark/rules-api'
import { notchRadius, wheelCenters } from './TableLayout'

/**
 * The notches around a wheel. Notch 0 is the one the right arrow points at, on the right of the top lobe; the notches
 * follow clockwise, and the last one is the one the left arrow points at. Each tile points to the center of the wheel.
 */
class WheelNotchLocator extends Locator<PlayerColor, MaterialType, LocationType> {
  getCoordinates(location: Location<PlayerColor, LocationType>) {
    const wheel = location.id as Wheel
    const angle = (this.getRotateZ(location) * Math.PI) / 180
    const center = wheelCenters[wheel]
    return { x: center.x + notchRadius[wheel] * Math.sin(angle), y: center.y - notchRadius[wheel] * Math.cos(angle), z: 0.1 }
  }

  getRotateZ(location: Location<PlayerColor, LocationType>) {
    return (360 / wheelNotches[location.id as Wheel]) * (location.x! + 0.5)
  }
}

export const wheelNotchLocator = new WheelNotchLocator()
