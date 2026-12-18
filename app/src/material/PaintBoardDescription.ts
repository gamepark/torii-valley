import { LOCATION_TYPE } from '@gamepark/torii-valley/material/LocationType';
import { MATERIAL_TYPE } from '@gamepark/torii-valley/material/MaterialType';
import { PLAYER_COLOR } from '@gamepark/torii-valley/PlayerColor';
import { BoardDescription } from '@gamepark/react-game';
import { PAINT_BOARD_IMAGES } from '../images/TableImages';
import { PAINT_BOARD_SIZE } from '../locators/layout/MaterialSizes';
import { PaintBoardHelp } from '../help/PaintBoardHelp';

/** Radius of the rounded corners of the board (cm) */
const BOARD_CORNER_RADIUS = 0.3;

/** The Paint board of each player, of their color */
export class PaintBoardDescription extends BoardDescription<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE, PLAYER_COLOR> {
  public help = PaintBoardHelp;
  public width = PAINT_BOARD_SIZE.width;
  public height = PAINT_BOARD_SIZE.height;
  public borderRadius = BOARD_CORNER_RADIUS;
  public images = PAINT_BOARD_IMAGES;
}
