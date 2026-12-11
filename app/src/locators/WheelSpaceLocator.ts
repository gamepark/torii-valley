import { LocationType } from '@gamepark/torii-valley/material/LocationType'
import { MaterialType } from '@gamepark/torii-valley/material/MaterialType'
import { Wheel } from '@gamepark/torii-valley/material/Wheel'
import { PlayerColor } from '@gamepark/torii-valley/PlayerColor'
import { LocationDescription, Locator } from '@gamepark/react-game'
import { Location } from '@gamepark/rules-api'
import { BambooMat } from '../images/Images'
import { matCenter, matSize, wheelCenters } from './TableLayout'

/** The middle of the table: the bamboo mat (the location without id), and the 2 wheels lying on it */
class WheelSpaceLocator extends Locator<PlayerColor, MaterialType, LocationType> {
  location = { type: LocationType.WheelSpace }
  locationDescription = new LocationDescription<PlayerColor, MaterialType, LocationType>({ ...matSize, borderRadius: 0.3 })

  constructor() {
    super()
    this.locationDescription.image = BambooMat
  }

  getCoordinates(location: Location<PlayerColor, LocationType>) {
    return location.id === undefined ? { ...matCenter, z: 0 } : { ...wheelCenters[location.id as Wheel], z: 0.05 }
  }
}

export const wheelSpaceLocator = new WheelSpaceLocator()
