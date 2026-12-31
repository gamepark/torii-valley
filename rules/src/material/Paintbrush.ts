/** Where the Paintbrush of a player lies (rulebook page 5) */
export enum PAINTBRUSH_PLACE {
  /** On the Paint board: taken since the owner's last turn started, nobody else can take it until their next turn */
  ON_BOARD = 1,
  /** Beside the Paint board: still owned, but another Artist can take it by placing a Paintbrush tile */
  BESIDE_BOARD
}
