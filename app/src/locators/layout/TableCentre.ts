import { WHEEL } from '@gamepark/torii-valley/material/Wheel';
import { XYCoordinates } from '@gamepark/rules-api';

/** The bamboo mat lies in the middle of the table, the origin of the table coordinates */
const MAT_WIDTH = 36;
const MAT_IMAGE = { width: 1780, height: 1080 };
export const MAT_SIZE = { width: MAT_WIDTH, height: (MAT_WIDTH * MAT_IMAGE.height) / MAT_IMAGE.width };
export const MAT_CENTER: XYCoordinates = { x: 0, y: 0 };

export const WHEEL_CENTERS: Record<WHEEL, XYCoordinates> = {
  [WHEEL.LARGE]: { x: -7, y: 0 },
  [WHEEL.SMALL]: { x: 9.5, y: 0.5 }
};

/** Distance from the center of a wheel to the center of the tiles in its notches, measured on the images (739 px and 490 px) */
export const NOTCH_RADIUS: Record<WHEEL, number> = {
  [WHEEL.LARGE]: 7.39,
  [WHEEL.SMALL]: 4.9
};

/** The tile in the central space of the large wheel is a bit above the center of the wheel (62 px on the image) */
export const WHEEL_CENTER_TILE_OFFSET = -0.62;

/** The Paintbrush lies on the mat, under the small wheel */
export const PAINTBRUSH_POSITION: XYCoordinates = { x: 9.5, y: 8.6 };

/** The tiles drawn from the bag by the Village or the Cherry Seal, in a column between the 2 wheels, above them */
export const DRAWN_TILES_POSITION: XYCoordinates = { x: 1.25, y: -6 };
