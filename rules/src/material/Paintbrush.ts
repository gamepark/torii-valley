/** Where the Paintbrush of a player lies (rulebook page 5) */
export enum PAINTBRUSH_PLACE {
  /** On the Paint board: taken this turn, nobody else can take it */
  ON_BOARD = 1,
  /** Beside the Paint board: still owned, but another Artist can take it by placing a Paintbrush tile */
  BESIDE_BOARD
}
