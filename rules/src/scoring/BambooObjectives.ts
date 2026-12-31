import { XYCoordinates } from '@gamepark/rules-api';
import { LANDSCAPE } from '../material/Landscape';
import { getColumn } from '../material/PaintBoardGrid';
import { isSameSpace } from '../material/PaintBoardSpace';
import { Objective } from './Objective';

/** Card A: points for 0 to 5 pairs; more pairs score no more (docs/specs/02-end-and-scoring.md, question 4) */
const PAIRS_POINTS: Record<number, number> = { 0: 0, 1: 4, 2: 9, 3: 15, 4: 22, 5: 30 };
const MAX_PAIRS = 5;

const GROUP_POINTS = { pair: 4, trio: 10, diamond: 16 };
/** Number of tiles of each shape; the tiles of a diagonal pair or of a V all stand on different columns */
const PAIR = 2;
const TRIO = 3;
const DIAMOND = 4;
const V_ROWS = 2;

const DIAGONAL_POINTS = 3;
const CORNER_BONUS = 1;
const CROSSING_BONUS = 3;
const CORNERS: XYCoordinates[] = [
  { x: 0, y: 1 },
  { x: 3, y: 1 },
  { x: 0, y: 7 },
  { x: 3, y: 7 }
];
const CROSSING: XYCoordinates = { x: 1, y: 4 };
const DIAGONALS: XYCoordinates[] = [
  ...CORNERS,
  CROSSING,
  { x: 0, y: 2 },
  { x: 1, y: 3 },
  { x: 2, y: 5 },
  { x: 2, y: 6 },
  { x: 2, y: 2 },
  { x: 2, y: 3 },
  { x: 1, y: 5 },
  { x: 0, y: 6 }
];

const countColumns = (group: XYCoordinates[]) => new Set(group.map(getColumn)).size;
const countRows = (group: XYCoordinates[]) => new Set(group.map(({ y }) => y)).size;

/** Card A: points for the number of groups of exactly 2 Bamboos placed diagonally */
export const scoreBambooA: Objective = (board) => {
  const pairs = board.getGroups(LANDSCAPE.BAMBOO).filter((group) => group.length === PAIR && countColumns(group) === PAIR);
  return PAIRS_POINTS[Math.min(pairs.length, MAX_PAIRS)];
};

/** Card B: points per group of one of the shapes of the card: any pair, a V or an inverted V, a diamond */
const scoreShape = (group: XYCoordinates[]): number => {
  if (group.length === PAIR) return GROUP_POINTS.pair;
  // A V spreads 3 tiles on 3 columns and only 2 rows; a diamond spreads 4 tiles on 3 columns and 3 rows, 2 of them in the middle column
  if (group.length === TRIO) return countColumns(group) === TRIO && countRows(group) === V_ROWS ? GROUP_POINTS.trio : 0;
  return group.length === DIAMOND && isDiamond(group) ? GROUP_POINTS.diamond : 0;
};

/** The top and bottom tiles share a column, and the 2 others stand on the row between them, on each side */
const isDiamond = (group: XYCoordinates[]): boolean => {
  const [bottom, left, right, top] = [...group].sort((a, b) => a.y - b.y || a.x - b.x);
  const column = getColumn(bottom);
  return (
    getColumn(top) === column &&
    left.y === bottom.y + 1 &&
    right.y === left.y &&
    top.y === left.y + 1 &&
    getColumn(left) === column - 1 &&
    getColumn(right) === column + 1
  );
};

export const scoreBambooB: Objective = (board) => board.getGroups(LANDSCAPE.BAMBOO).reduce((points, group) => points + scoreShape(group), 0);

/** Card C: points per Bamboo on the 2 diagonals, with a bonus in the corners and at the crossing */
export const scoreBambooC: Objective = (board) =>
  board
    .getSpaces(LANDSCAPE.BAMBOO)
    .filter((space) => DIAGONALS.some(isSameSpace(space)))
    .reduce(
      (points, space) => points + DIAGONAL_POINTS + (CORNERS.some(isSameSpace(space)) ? CORNER_BONUS : 0) + (isSameSpace(CROSSING)(space) ? CROSSING_BONUS : 0),
      0
    );
