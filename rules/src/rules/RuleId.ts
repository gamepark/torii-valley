/** The steps of a game (docs/specs/01-turn-and-rule-ids.md) */
export enum RULE_ID {
  /** The Artist whose turn it is takes a tile around a wheel and places it on their Paint board */
  PLACE_TILE = 1,
  /** The Artist places 1 of the 3 tiles drawn from the bag with the Village Seal */
  VILLAGE_SEAL,
  /** After a wheel is refilled, the owner of the Mountain Seal reserves an arrow tile, or passes */
  MOUNTAIN_SEAL,
  /** The Artist who completed a Seal row takes a Seal, or passes */
  CHOOSE_SEAL,
  /** The Artist confirms the end of their turn: until then, they can undo it */
  END_OF_TURN,
  /** End of the game: the owner of the Cherry Seal replaces a tile of their board with 1 of 4 drawn tiles */
  CHERRY_SEAL
}
