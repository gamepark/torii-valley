import { LocationType } from '@gamepark/torii-valley/material/LocationType'
import { MaterialType } from '@gamepark/torii-valley/material/MaterialType'
import { PlayerColor } from '@gamepark/torii-valley/PlayerColor'
import { BoardDescription } from '@gamepark/react-game'
import { paintBoardImages } from '../images/Images'
import { paintBoardSize } from '../locators/TableLayout'

/** The Paint board of each player, of their color */
export class PaintBoardDescription extends BoardDescription<PlayerColor, MaterialType, LocationType, PlayerColor> {
  width = paintBoardSize.width
  height = paintBoardSize.height
  borderRadius = 0.3
  images = paintBoardImages
}
