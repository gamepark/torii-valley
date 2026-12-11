import { LANDSCAPE } from '@gamepark/torii-valley/material/Landscape';
import { XYCoordinates } from '@gamepark/rules-api';
import { half } from './Geometry';
import { GAP, OBJECTIVE_CARD_SIZE, SEAL_SIZE } from './MaterialSizes';
import { TABLE_TOP } from './Seats';
import { MAT_SIZE } from './TableCentre';

/**
 * The left column, as wide as 2 Objective cards: the 5 Objective cards in 2 columns, in the order of the rulebook
 * (Mountain, Village, Bamboo, Water, Cherry), the stack of Parchments in the last cell, and the Seals under them.
 */
const LANDSCAPES = [LANDSCAPE.MOUNTAIN, LANDSCAPE.VILLAGE, LANDSCAPE.BAMBOO, LANDSCAPE.WATER, LANDSCAPE.CHERRY];
const OBJECTIVE_COLUMNS = 2;
const OBJECTIVE_COLUMN_GAP = half(GAP);
const LEFT_COLUMN_WIDTH = OBJECTIVE_COLUMNS * OBJECTIVE_CARD_SIZE.width + (OBJECTIVE_COLUMNS - 1) * OBJECTIVE_COLUMN_GAP;
export const TABLE_LEFT = -half(MAT_SIZE.width) - GAP - LEFT_COLUMN_WIDTH;

const objectiveCell = (index: number): XYCoordinates => ({
  x: TABLE_LEFT + half(OBJECTIVE_CARD_SIZE.width) + (index % OBJECTIVE_COLUMNS) * (OBJECTIVE_CARD_SIZE.width + OBJECTIVE_COLUMN_GAP),
  y: TABLE_TOP + half(OBJECTIVE_CARD_SIZE.height) + Math.floor(index / OBJECTIVE_COLUMNS) * (OBJECTIVE_CARD_SIZE.height + GAP)
});

export const objectivePosition = (landscape: LANDSCAPE): XYCoordinates => objectiveCell(LANDSCAPES.indexOf(landscape));

export const PARCHMENT_STACK_POSITION: XYCoordinates = objectiveCell(LANDSCAPES.length);
/** Each Parchment sits a bit higher than the one under it, so that the stack can be counted */
export const PARCHMENT_SHIFT = 0.15;

/** The Seals, under the Objectives: 3 on a first row, the 2 others under them, half a Seal to the right */
const SEAL_TOP = objectiveCell(LANDSCAPES.length - 1).y + half(OBJECTIVE_CARD_SIZE.height) + GAP;
const SEAL_GAP = 0.3;
const SEALS_PER_ROW = 3;
/** The second row is shifted by half a Seal, centred under the first one */
const SECOND_ROW_SHIFT = 0.5;

export const sealPosition = (landscape: LANDSCAPE): XYCoordinates => {
  const index = LANDSCAPES.indexOf(landscape);
  const row = Math.floor(index / SEALS_PER_ROW);
  const column = (index % SEALS_PER_ROW) + row * SECOND_ROW_SHIFT;
  const rowWidth = SEALS_PER_ROW * SEAL_SIZE.width + (SEALS_PER_ROW - 1) * SEAL_GAP;
  const left = TABLE_LEFT + half(LEFT_COLUMN_WIDTH - rowWidth);
  return {
    x: left + half(SEAL_SIZE.width) + column * (SEAL_SIZE.width + SEAL_GAP),
    y: SEAL_TOP + half(SEAL_SIZE.height) + row * (SEAL_SIZE.height + SEAL_GAP)
  };
};
