import { WHEEL } from '@gamepark/torii-valley/material/Wheel';
import { PLAYER_COLOR } from '@gamepark/torii-valley/PlayerColor';
import BlueBoard from './boards/BlueBoard.webp';
import GreenBoard from './boards/GreenBoard.webp';
import OrangeBoard from './boards/OrangeBoard.webp';
import PinkBoard from './boards/PinkBoard.webp';
import BambooMat from './table/bamboo-mat.webp';
import LargeWheel from './wheels/LargeWheel.webp';
import SmallWheel from './wheels/SmallWheel.webp';

export { BambooMat };

export const WHEEL_IMAGES: Record<WHEEL, string> = {
  [WHEEL.LARGE]: LargeWheel,
  [WHEEL.SMALL]: SmallWheel
};

export const PAINT_BOARD_IMAGES: Record<PLAYER_COLOR, string> = {
  [PLAYER_COLOR.BLUE]: BlueBoard,
  [PLAYER_COLOR.GREEN]: GreenBoard,
  [PLAYER_COLOR.ORANGE]: OrangeBoard,
  [PLAYER_COLOR.PINK]: PinkBoard
};
