import { XYCoordinates } from '@gamepark/rules-api';

/**
 * The spaces of a Paint board (docs/specs/01-turn-and-rule-ids.md, "The Paint board"): 8 rows, y = 1 at the bottom;
 * odd rows have 4 spaces, even rows 3, staggered; x = 0 is the leftmost space of a row.
 */
export const PAINT_BOARD_ROWS = 8;

/** A tile placed on the top row triggers the end of the game (rulebook page 7) */
export const TOP_ROW = PAINT_BOARD_ROWS;

/** The space of a board that wins a Parchment, in row 6 (rulebook page 6) */
export const PARCHMENT_SPACE: XYCoordinates = { x: 1, y: 6 };

const ROW_LENGTH = { odd: 4, even: 3 };
const ROW_KINDS = 2;
/** The bottom row rests on the board itself */
const BOTTOM_ROW = 1;
/** An edge space of an odd row rests on the tile 2 rows below it, in the same column (rulebook page 5, note) */
const SAME_COLUMN_BELOW = 2;

/** Odd rows have 4 spaces and even rows 3 (row 1 is the bottom row) */
export const isOddRow = (row: number) => row % ROW_KINDS === 1;

/** Number of spaces of a row */
export const getRowLength = (row: number): number => (isOddRow(row) ? ROW_LENGTH.odd : ROW_LENGTH.even);

/** Every space of a board, from the bottom row to the top */
export const getBoardSpaces = (): XYCoordinates[] =>
  Array.from({ length: PAINT_BOARD_ROWS }, (_, index) => index + BOTTOM_ROW).flatMap((y) => Array.from({ length: getRowLength(y) }, (_, x) => ({ x, y })));

/** The spaces under a space that must hold a tile before a tile can be placed on it (rulebook page 5) */
export const getSupports = ({ x, y }: XYCoordinates): XYCoordinates[] => {
  if (y === BOTTOM_ROW) return [];
  const below = y - 1;
  if (!isOddRow(y))
    return [
      { x, y: below },
      { x: x + 1, y: below }
    ];
  const lastX = getRowLength(y) - 1;
  if (x === 0)
    return [
      { x, y: below },
      { x, y: y - SAME_COLUMN_BELOW }
    ];
  if (x === lastX)
    return [
      { x: x - 1, y: below },
      { x, y: y - SAME_COLUMN_BELOW }
    ];
  return [
    { x: x - 1, y: below },
    { x, y: below }
  ];
};

/** The Seal rows: 3 different Landscapes on one of them win a Seal (rulebook page 6) */
const SEAL_ROW = { lower: 2, upper: 4 };
export const SEAL_ROWS = [SEAL_ROW.lower, SEAL_ROW.upper];

export const isSameSpace = (a: XYCoordinates) => (b: XYCoordinates) => a.x === b.x && a.y === b.y;

const isIn = (spaces: XYCoordinates[]) => (space: XYCoordinates) => spaces.some(isSameSpace(space));

/** The empty spaces whose supports all hold a tile, given the spaces that hold a tile */
export const getOpenSpaces = (filled: XYCoordinates[]): XYCoordinates[] => {
  const isFilled = isIn(filled);
  return getBoardSpaces().filter((space) => !isFilled(space) && getSupports(space).every(isFilled));
};

/**
 * The empty spaces only the Bamboo Seal opens: one of their 2 supports is missing, never both, and never on the top row,
 * so that the Seal cannot end the game (rulebook page 7). On an edge, either support may be missing: the diagonal tile or
 * the tile 2 rows below (Damien's ruling, docs/publisher-questions.md).
 */
export const getBambooSpaces = (filled: XYCoordinates[]): XYCoordinates[] => {
  const isFilled = isIn(filled);
  return getBoardSpaces().filter((space) => space.y !== TOP_ROW && !isFilled(space) && getSupports(space).filter((support) => !isFilled(support)).length === 1);
};
