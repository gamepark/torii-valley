import { WHEEL } from '@gamepark/torii-valley/material/Wheel';

/**
 * The sizes of the material, in cm (1 em = 1 cm of the real material, the images being at 100 px per cm).
 * They include the 0.2 cm cardboard shadow drawn around the cut out pieces (see images/README.md).
 */
export const PAINT_BOARD_SIZE = { width: 22.5, height: 17 };
export const TILE_SIZE = { width: 4.6, height: 3.4 };
export const WHEEL_SIZES: Record<WHEEL, { width: number; height: number }> = {
  [WHEEL.LARGE]: { width: 14.21, height: 14.14 },
  [WHEEL.SMALL]: { width: 9.21, height: 9.1 }
};
export const OBJECTIVE_CARD_SIZE = { width: 6.3, height: 8.8 };
export const SEAL_SIZE = { width: 4.1, height: 5.51 };
export const PARCHMENT_DIAMETER = 4.07;
export const FIRST_PLAYER_TOKEN_DIAMETER = 4.37;
export const PAINTBRUSH_SIZE = { width: 13.05, height: 2.27 };

/** Gap between two neighbouring areas of the table */
export const GAP = 0.8;

/** Height of the band glued on the top edge of each board, with the name, the timer and the Torii of the player */
export const BAND_HEIGHT = 1.6;
