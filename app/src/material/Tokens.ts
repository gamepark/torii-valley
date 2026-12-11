import { Landscape } from '@gamepark/torii-valley/material/LandscapeTile'
import { LocationType } from '@gamepark/torii-valley/material/LocationType'
import { MaterialType } from '@gamepark/torii-valley/material/MaterialType'
import { PlayerColor } from '@gamepark/torii-valley/PlayerColor'
import { RoundTokenDescription, TokenDescription } from '@gamepark/react-game'
import { FirstPlayer, Paintbrush, parchmentImages, sealImages } from '../images/Images'
import { firstPlayerTokenDiameter, paintbrushSize, parchmentDiameter, sealSize } from '../locators/TableLayout'

/** Cardboard tokens, cut out along their die line: their images carry the shadow, so they are declared with the full size of the image. */

export class SealDescription extends TokenDescription<PlayerColor, MaterialType, LocationType, Landscape> {
  width = sealSize.width
  height = sealSize.height
  transparency = true
  images = sealImages
}

/** The id of a Parchment is its value */
export class ParchmentDescription extends TokenDescription<PlayerColor, MaterialType, LocationType, number> {
  width = parchmentDiameter
  height = parchmentDiameter
  transparency = true
  images = parchmentImages
}

export class PaintbrushDescription extends TokenDescription<PlayerColor, MaterialType, LocationType> {
  width = paintbrushSize.width
  height = paintbrushSize.height
  transparency = true
  image = Paintbrush
}

export class FirstPlayerTokenDescription extends RoundTokenDescription<PlayerColor, MaterialType, LocationType> {
  diameter = firstPlayerTokenDiameter
  transparency = true
  image = FirstPlayer
}
