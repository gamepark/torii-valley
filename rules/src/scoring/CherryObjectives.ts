import { LANDSCAPE } from '../material/Landscape';
import { COLUMN_LENGTH, getColumn } from '../material/PaintBoardGrid';
import { Objective } from './Objective';
import { PaintBoard } from './PaintBoard';
import { countVillages } from './VillageObjectives';

const CHERRY_POINTS = 2;
const FULL_COLUMN_BONUS = 6;
const COLUMN_POINTS = 3;

const getColumns = (board: PaintBoard): number[] => board.getSpaces(LANDSCAPE.CHERRY).map(getColumn);

/** Card A: points per Cherry Blossom, and a bonus per column full of them */
export const scoreCherryA: Objective = (board) => {
  const columns = getColumns(board);
  const fullColumns = [...new Set(columns)].filter((column) => columns.filter((other) => other === column).length === COLUMN_LENGTH);
  return columns.length * CHERRY_POINTS + fullColumns.length * FULL_COLUMN_BONUS;
};

/** Card B: points per column with at least one Cherry Blossom */
export const scoreCherryB: Objective = (board) => new Set(getColumns(board)).size * COLUMN_POINTS;

/** Card C: each Cherry Blossom scores the number of Villages of the board */
export const scoreCherryC: Objective = (board) => getColumns(board).length * countVillages(board);
