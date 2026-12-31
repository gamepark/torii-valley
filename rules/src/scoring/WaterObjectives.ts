import { LANDSCAPE } from '../material/Landscape';
import { touchesBottom, touchesEdge, touchesTop } from '../material/PaintBoardGrid';
import { getLargestSize, isGroup, Objective } from './Objective';

const LARGEST_GROUP_TILE_POINTS = 3;
const ISOLATED_POINTS = 4;
const GROUP_POINTS = 3;
const LARGEST_GROUP_BONUS = 10;

/** Card A: points per Water of one largest group, plus 1 each if it touches the top and the bottom; the best one if several are as large */
export const scoreWaterA: Objective = (board) => {
  const groups = board.getGroups(LANDSCAPE.WATER).filter(isGroup);
  const size = getLargestSize(groups);
  const joinsEdges = groups.some((group) => group.length === size && group.some(touchesTop) && group.some(touchesBottom));
  return size * (LARGEST_GROUP_TILE_POINTS + (joinsEdges ? 1 : 0));
};

/** Card B: points per Water on the edge of the board, with no Water adjacent to it */
export const scoreWaterB: Objective = (board) =>
  board.getGroups(LANDSCAPE.WATER).filter((group) => group.length === 1 && group.every(touchesEdge)).length * ISOLATED_POINTS;

/** Card C: points per group, a single Water included, and a bonus if one is strictly larger than every group of the neighbours */
export const scoreWaterC: Objective = (board, neighbours) => {
  const groups = board.getGroups(LANDSCAPE.WATER);
  const size = getLargestSize(groups);
  const isLargest = neighbours.every((neighbour) => getLargestSize(neighbour.getGroups(LANDSCAPE.WATER)) < size);
  return groups.length * GROUP_POINTS + (isLargest ? LARGEST_GROUP_BONUS : 0);
};
