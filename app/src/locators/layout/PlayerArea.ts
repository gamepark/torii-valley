import { PLAYER_COLOR } from '@gamepark/torii-valley/PlayerColor';
import { XYCoordinates } from '@gamepark/rules-api';
import { isOddRow } from '@gamepark/torii-valley/material/PaintBoardSpace';
import { half, pixelsToCm } from './Geometry';
import { BAND_HEIGHT, GAP, PAINT_BOARD_SIZE, PAINTBRUSH_SIZE, PARCHMENT_DIAMETER, SEAL_SIZE } from './MaterialSizes';
import { bandPlacement, paintBoardPosition, paintBoardScale } from './Seats';

/**
 * The spaces of a Paint board, measured on the board image (2250 × 1700 px): the odd rows have 4 spaces, the even rows 3,
 * staggered; each row is above the one under it.
 */
const BOARD_IMAGE_CENTER = { x: 1125, y: 850 };
const ODD_ROW = { left: 484, step: 484 };
const EVEN_ROW = { left: 726, step: 483 };
const FIRST_ROW = { y: 1432, step: 154.7 };

export const boardSpacePosition = (player: PLAYER_COLOR, players: PLAYER_COLOR[], me: PLAYER_COLOR | undefined, x: number, y: number): XYCoordinates => {
  const board = paintBoardPosition(player, players, me);
  const scale = paintBoardScale(player, players, me);
  const row = isOddRow(y) ? ODD_ROW : EVEN_ROW;
  const px = row.left + row.step * x;
  const py = FIRST_ROW.y - FIRST_ROW.step * (y - 1);
  return { x: board.x + pixelsToCm(px - BOARD_IMAGE_CENTER.x) * scale, y: board.y + pixelsToCm(py - BOARD_IMAGE_CENTER.y) * scale };
};

/** On a board, the Paintbrush covers the brush painted along its left edge, its tip upwards */
const PAINTED_BRUSH = { fromLeftEdge: 1.5, belowCenter: 0.25 };

export const paintbrushOnBoardPosition = (player: PLAYER_COLOR, players: PLAYER_COLOR[], me?: PLAYER_COLOR): XYCoordinates => {
  const board = paintBoardPosition(player, players, me);
  const scale = paintBoardScale(player, players, me);
  return { x: board.x + (PAINTED_BRUSH.fromLeftEdge - half(PAINT_BOARD_SIZE.width)) * scale, y: board.y + PAINTED_BRUSH.belowCenter * scale };
};

/** The next turn, the Paintbrush is laid beside the board: it stands along its left side, its tip upwards */
export const paintbrushBesidePosition = (player: PLAYER_COLOR, players: PLAYER_COLOR[], me?: PLAYER_COLOR): XYCoordinates => {
  const board = paintBoardPosition(player, players, me);
  const scale = paintBoardScale(player, players, me);
  return { x: board.x - (half(PAINT_BOARD_SIZE.width) + half(GAP) + half(PAINTBRUSH_SIZE.height)) * scale, y: board.y };
};

/**
 * The Seals and the Parchment won by a player, on the right of their board (its left side is left to the Paintbrush),
 * far from the Seals still available on the left of the table. Beside the player's own board, they stand in a column
 * along it. On the smaller boards, they straddle its right edge, drawn smaller like it.
 */
const TOKEN_COLUMN = { straddle: 0.2, top: 0.3, gap: 0.3, seals: 2 };

const playerTokenColumn = (player: PLAYER_COLOR, players: PLAYER_COLOR[], me?: PLAYER_COLOR) => {
  const board = paintBoardPosition(player, players, me);
  const scale = paintBoardScale(player, players, me);
  const boardRight = board.x + half(PAINT_BOARD_SIZE.width) * scale;
  const x = scale === 1 ? boardRight + half(GAP) + half(SEAL_SIZE.width) : boardRight - TOKEN_COLUMN.straddle;
  return { x, top: board.y - half(PAINT_BOARD_SIZE.height) * scale + TOKEN_COLUMN.top, scale };
};

export const playerSealPosition = (player: PLAYER_COLOR, players: PLAYER_COLOR[], me: PLAYER_COLOR | undefined, index: number): XYCoordinates => {
  const { x, top, scale } = playerTokenColumn(player, players, me);
  return { x, y: top + (half(SEAL_SIZE.height) + index * (SEAL_SIZE.height + TOKEN_COLUMN.gap)) * scale };
};

export const playerParchmentPosition = (player: PLAYER_COLOR, players: PLAYER_COLOR[], me?: PLAYER_COLOR): XYCoordinates => {
  const { x, top, scale } = playerTokenColumn(player, players, me);
  return { x, y: top + (TOKEN_COLUMN.seals * (SEAL_SIZE.height + TOKEN_COLUMN.gap) + half(PARCHMENT_DIAMETER)) * scale };
};

/**
 * The starting token is drawn small at the right end of the band of the first player (the band keeps room for it), so
 * that it hides no board.
 */
export const FIRST_PLAYER_TOKEN_SCALE = 0.5;
export const FIRST_PLAYER_TOKEN_ROOM = 2.4;

export const firstPlayerTokenPosition = (player: PLAYER_COLOR, players: PLAYER_COLOR[], me?: PLAYER_COLOR): XYCoordinates => {
  const band = bandPlacement(player, players, me);
  return { x: band.x + band.width - half(FIRST_PLAYER_TOKEN_ROOM), y: band.y + half(BAND_HEIGHT) };
};
