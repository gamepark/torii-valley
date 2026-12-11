import { LandscapeTile } from '@gamepark/torii-valley/material/LandscapeTile'
import { LocationType } from '@gamepark/torii-valley/material/LocationType'
import { MaterialType } from '@gamepark/torii-valley/material/MaterialType'
import { PlayerColor } from '@gamepark/torii-valley/PlayerColor'
import { TokenDescription } from '@gamepark/react-game'
import { landscapeTileImages } from '../images/Images'
import { tileSize } from '../locators/TableLayout'

/** The fan shaped Landscape tiles, in reading direction (arc on top, point at the bottom): the image carries the shadow */
export class LandscapeTileDescription extends TokenDescription<PlayerColor, MaterialType, LocationType, LandscapeTile> {
  width = tileSize.width
  height = tileSize.height
  transparency = true
  images = landscapeTileImages
}
