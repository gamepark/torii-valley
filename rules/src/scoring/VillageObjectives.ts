import { LANDSCAPE } from '../material/Landscape';
import { getLargestSize, isGroup, Objective } from './Objective';
import { PaintBoard } from './PaintBoard';

const VILLAGE_POINTS = 3;
const FEWER_VILLAGES_BONUS = 4;
const LARGEST_GROUP_TILE_POINTS = 4;
const ADJACENT_LANDSCAPE_POINTS = 2;

export const countVillages = (board: PaintBoard): number => board.getSpaces(LANDSCAPE.VILLAGE).length;

/** Card A: points per Village, and a bonus per neighbouring board with strictly fewer Villages */
export const scoreVillageA: Objective = (board, neighbours) => {
  const villages = countVillages(board);
  return villages * VILLAGE_POINTS + neighbours.filter((neighbour) => countVillages(neighbour) < villages).length * FEWER_VILLAGES_BONUS;
};

/** Card B: points per Village of one largest group */
export const scoreVillageB: Objective = (board) => getLargestSize(board.getGroups(LANDSCAPE.VILLAGE).filter(isGroup)) * LARGEST_GROUP_TILE_POINTS;

/** Card C: for each Village, points per different Landscape around it, Villages excluded */
export const scoreVillageC: Objective = (board) =>
  board.getSpaces(LANDSCAPE.VILLAGE).reduce((points, space) => {
    const landscapes = new Set(board.getAdjacentLandscapes(space).filter((landscape) => landscape !== LANDSCAPE.VILLAGE));
    return points + landscapes.size * ADJACENT_LANDSCAPE_POINTS;
  }, 0);
