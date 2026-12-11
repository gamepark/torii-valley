/** The Parchments: the id of a Parchment is its value */
export enum PARCHMENT {
  THREE = 3,
  FOUR,
  FIVE
}

const MIN_PLAYERS = 2;

/**
 * The Parchments used for each player count, from 2 players on, from the bottom of the stack to the top (rulebook page 3,
 * step 3).
 */
const PARCHMENT_STACKS: PARCHMENT[][] = [
  [PARCHMENT.THREE, PARCHMENT.FIVE],
  [PARCHMENT.THREE, PARCHMENT.FOUR, PARCHMENT.FIVE],
  [PARCHMENT.THREE, PARCHMENT.FOUR, PARCHMENT.FOUR, PARCHMENT.FIVE]
];

export const getParchmentStack = (playerCount: number): PARCHMENT[] => PARCHMENT_STACKS[playerCount - MIN_PLAYERS];
