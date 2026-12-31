import { LANDSCAPE } from '../material/Landscape';

/** The lines of the printed scorepad, from top to bottom (rulebook page 7) */
export enum SCORE_LINE {
  /** The Parchment and the Paintbrush */
  TOKENS = 1,
  CHERRY,
  MOUNTAIN,
  BAMBOO,
  WATER,
  VILLAGE,
  TORII,
  TOTAL
}

export type ObjectiveLine = Exclude<SCORE_LINE, SCORE_LINE.TOKENS | SCORE_LINE.TORII | SCORE_LINE.TOTAL>;

/** The Landscape whose Objective card each of these lines scores */
export const OBJECTIVE_LINES: Record<ObjectiveLine, LANDSCAPE> = {
  [SCORE_LINE.CHERRY]: LANDSCAPE.CHERRY,
  [SCORE_LINE.MOUNTAIN]: LANDSCAPE.MOUNTAIN,
  [SCORE_LINE.BAMBOO]: LANDSCAPE.BAMBOO,
  [SCORE_LINE.WATER]: LANDSCAPE.WATER,
  [SCORE_LINE.VILLAGE]: LANDSCAPE.VILLAGE
};
