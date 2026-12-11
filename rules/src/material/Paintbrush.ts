/** Where the Paintbrush of a player lies (rulebook page 5) */
export enum PaintbrushPlace {
  /** On the Paint board: taken this turn, nobody else can take it */
  OnBoard = 1,
  /** Beside the Paint board: still owned, but another Artist can take it by placing a Paintbrush tile */
  BesideBoard
}
