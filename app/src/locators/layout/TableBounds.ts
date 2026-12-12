import { XYCoordinates } from '@gamepark/rules-api';
import { half } from './Geometry';
import { SEAL_SIZE } from './MaterialSizes';
import { TABLE_LEFT } from './LeftColumn';
import { OTHER_BOARD_SCALE, OTHER_BOARD_SIZE, SIDE_COLUMN_X, TABLE_BOTTOM, TABLE_TOP } from './Seats';

/** The Seals and the Parchment straddle the right edge of the other boards (see playerTokenColumn) */
const TABLE_RIGHT = SIDE_COLUMN_X + half(OTHER_BOARD_SIZE.width) + half(SEAL_SIZE.width) * OTHER_BOARD_SCALE;
const MARGIN = 0.3;

/** The table holds every seat, even the empty ones, so that the layout does not change with the player count */
export const tableBounds = () => ({ xMin: TABLE_LEFT - MARGIN, xMax: TABLE_RIGHT + MARGIN, yMin: TABLE_TOP - MARGIN, yMax: TABLE_BOTTOM + MARGIN });

/** CSS position of a point of the table, for what is drawn on the table outside the material (the bands) */
export const tablePosition = ({ x, y }: XYCoordinates) => {
  const { xMin, yMin } = tableBounds();
  return { left: `${x - xMin}em`, top: `${y - yMin}em` };
};
