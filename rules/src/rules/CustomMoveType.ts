/** The choices that move no material */
export enum CUSTOM_MOVE_TYPE {
  /** The Artist confirms the end of their turn */
  END_TURN = 1,
  /** The Artist declines a Seal, or declines to reserve a tile with the Mountain Seal */
  PASS,
  /** The Artist turns on the power of their Water or Bamboo Seal (data: the LANDSCAPE of the Seal), before playing it */
  USE_SEAL
}
