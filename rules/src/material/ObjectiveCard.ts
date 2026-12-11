import { getEnumValues } from '@gamepark/rules-api';
import { LANDSCAPE } from './Landscape';

/**
 * The 15 Objective cards: A, B or C for each Landscape. The id is the landscape × 10, plus 1 for A, 2 for B and 3 for C.
 * (The 16th card of the box is the Torii scoring reminder, not an Objective.)
 */
export enum OBJECTIVE_CARD {
  MOUNTAIN_A = 11,
  MOUNTAIN_B,
  MOUNTAIN_C,
  VILLAGE_A = 21,
  VILLAGE_B,
  VILLAGE_C,
  BAMBOO_A = 31,
  BAMBOO_B,
  BAMBOO_C,
  WATER_A = 41,
  WATER_B,
  WATER_C,
  CHERRY_A = 51,
  CHERRY_B,
  CHERRY_C
}

export const OBJECTIVE_CARDS = getEnumValues(OBJECTIVE_CARD);

/** The tens of a card id give its landscape */
const LANDSCAPE_DIGIT = 10;

export const getObjectiveLandscape = (card: OBJECTIVE_CARD): LANDSCAPE => Math.floor(card / LANDSCAPE_DIGIT);
