import { PLAYER_COLOR } from '@gamepark/torii-valley/PlayerColor';
import { XYCoordinates } from '@gamepark/rules-api';
import { half } from './Geometry';
import { BAND_HEIGHT, GAP, PAINT_BOARD_SIZE, PAINTBRUSH_SIZE } from './MaterialSizes';
import { MAT_SIZE } from './TableCentre';

/**
 * The seats around the table, relative to the player who looks at it: 0 is themself, their board under the mat;
 * the boards of the next players, clockwise, are gathered in a column on the right of the mat, from top to bottom.
 * Each board has its band above it. The table is as high as the mat and the player's board: it fits a landscape screen.
 */
const OWN_BOARD_Y = half(MAT_SIZE.height) + GAP + BAND_HEIGHT + half(PAINT_BOARD_SIZE.height);
export const TABLE_TOP = -half(MAT_SIZE.height);
export const TABLE_BOTTOM = OWN_BOARD_Y + half(PAINT_BOARD_SIZE.height);

const OTHER_SEAT_COUNT = 3;
/** The other players' boards are drawn smaller, so that the 3 of them, with their bands, fill the height of the table */
export const OTHER_BOARD_SCALE =
  (TABLE_BOTTOM - TABLE_TOP - (OTHER_SEAT_COUNT - 1) * GAP - OTHER_SEAT_COUNT * BAND_HEIGHT) / OTHER_SEAT_COUNT / PAINT_BOARD_SIZE.height;
export const OTHER_BOARD_SIZE = { width: PAINT_BOARD_SIZE.width * OTHER_BOARD_SCALE, height: PAINT_BOARD_SIZE.height * OTHER_BOARD_SCALE };

/** Room on the left of each board for the Paintbrush laid beside it, standing (see paintbrushBesidePosition) */
const PAINTBRUSH_ROOM = half(GAP) + PAINTBRUSH_SIZE.height;
export const SIDE_COLUMN_X = half(MAT_SIZE.width) + GAP + PAINTBRUSH_ROOM * OTHER_BOARD_SCALE + half(OTHER_BOARD_SIZE.width);
const TOP_ROW_Y = TABLE_TOP + BAND_HEIGHT + half(OTHER_BOARD_SIZE.height);

const SEAT_POSITIONS: XYCoordinates[] = [
  { x: 0, y: OWN_BOARD_Y },
  ...Array.from({ length: OTHER_SEAT_COUNT }, (_, row) => ({ x: SIDE_COLUMN_X, y: TOP_ROW_Y + row * (BAND_HEIGHT + OTHER_BOARD_SIZE.height + GAP) }))
];

/** The seat of a player: 0 for the player who looks at the table (or the first player for a spectator), then clockwise */
export const getSeat = (player: PLAYER_COLOR, players: PLAYER_COLOR[], me?: PLAYER_COLOR) => {
  const origin = me !== undefined && players.includes(me) ? players.indexOf(me) : 0;
  return (players.indexOf(player) - origin + players.length) % players.length;
};

export const paintBoardPosition = (player: PLAYER_COLOR, players: PLAYER_COLOR[], me?: PLAYER_COLOR) => SEAT_POSITIONS[getSeat(player, players, me)];

export const paintBoardScale = (player: PLAYER_COLOR, players: PLAYER_COLOR[], me?: PLAYER_COLOR) =>
  getSeat(player, players, me) === 0 ? 1 : OTHER_BOARD_SCALE;

/** The band of a player: its top left corner and its width, the width of their board */
export const bandPlacement = (player: PLAYER_COLOR, players: PLAYER_COLOR[], me?: PLAYER_COLOR) => {
  const board = paintBoardPosition(player, players, me);
  const scale = paintBoardScale(player, players, me);
  const width = PAINT_BOARD_SIZE.width * scale;
  return { x: board.x - half(width), y: board.y - half(PAINT_BOARD_SIZE.height * scale) - BAND_HEIGHT, width, small: scale !== 1 };
};
