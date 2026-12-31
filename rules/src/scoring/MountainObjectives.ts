import { LANDSCAPE } from '../material/Landscape';
import { isGroup, Objective } from './Objective';

const LONE_MOUNTAIN_POINTS = 3;
const GROUP_POINTS = 6;

/** Card A: points per Mountain alone of its Landscape in its row */
export const scoreMountainA: Objective = (board) => {
  const rows = board.getSpaces(LANDSCAPE.MOUNTAIN).map(({ y }) => y);
  return rows.filter((row) => rows.filter((other) => other === row).length === 1).length * LONE_MOUNTAIN_POINTS;
};

/** Card B: points per group */
export const scoreMountainB: Objective = (board) => board.getGroups(LANDSCAPE.MOUNTAIN).filter(isGroup).length * GROUP_POINTS;

/** Card C: 1 point per Mountain and per Water adjacent to it; a Water next to 2 Mountains counts for each */
export const scoreMountainC: Objective = (board) =>
  board
    .getSpaces(LANDSCAPE.MOUNTAIN)
    .reduce((points, space) => points + 1 + board.getAdjacentLandscapes(space).filter((landscape) => landscape === LANDSCAPE.WATER).length, 0);
