import { getAdjacentHexagons, HexGridSystem, XYCoordinates } from '@gamepark/rules-api';
import { getBoardSpaces, getRowLength, isOddRow, isSameSpace, PAINT_BOARD_ROWS } from './PaintBoardSpace';

/**
 * The spaces of a Paint board seen as a hexagonal grid (docs/specs/02-end-and-scoring.md, "Model"): a tile touches the 4
 * tiles diagonally around it and the tiles 2 rows above and below it, but not its neighbours in the row.
 */
export const BOARD_GRID_SYSTEM = HexGridSystem.OddQ;

/** Two rows, an odd one and the even one above it, make one row of hexagons */
const ROWS_PER_HEXAGON = 2;
/** The spaces of the odd rows are 2 columns apart, those of the even rows stand between them */
const COLUMNS_PER_SPACE = 2;
/** The 2 first and the 2 last rows touch the bottom and the top of the board */
const EDGE_ROWS = 2;

export const BOARD_COLUMNS = getRowLength(1) * COLUMNS_PER_SPACE - 1;
/** Number of spaces of a column */
export const COLUMN_LENGTH = PAINT_BOARD_ROWS / ROWS_PER_HEXAGON;

/** The column of a space, from 0 on the left: the odd rows hold the even columns (card Cherry Blossom B) */
export const getColumn = ({ x, y }: XYCoordinates): number => x * COLUMNS_PER_SPACE + (isOddRow(y) ? 0 : 1);

export const toHexagon = (space: XYCoordinates): XYCoordinates => ({ x: getColumn(space), y: Math.floor((space.y - 1) / ROWS_PER_HEXAGON) });

export const getAdjacentSpaces = (space: XYCoordinates): XYCoordinates[] => {
  const hexagons = getAdjacentHexagons(toHexagon(space), BOARD_GRID_SYSTEM);
  return getBoardSpaces().filter((other) => hexagons.some(isSameSpace(toHexagon(other))));
};

export const touchesBottom = ({ y }: XYCoordinates): boolean => y <= EDGE_ROWS;
export const touchesTop = ({ y }: XYCoordinates): boolean => y > PAINT_BOARD_ROWS - EDGE_ROWS;
/** On the sides, only the odd rows touch the edge: the stem of the tile above separates the even rows from it (spec 02, question 5) */
const touchesSide = ({ x, y }: XYCoordinates): boolean => isOddRow(y) && (x === 0 || x === getRowLength(y) - 1);
export const touchesEdge = (space: XYCoordinates): boolean => touchesBottom(space) || touchesTop(space) || touchesSide(space);
