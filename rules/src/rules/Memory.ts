/** What the rules remember between two moves */
export enum MEMORY {
  /** The wheel whose last tile was placed: refilled by TurnFlow, and kept for MOUNTAIN_SEAL until that is resolved (its arrow tiles can be reserved) */
  EMPTIED_WHEEL = 1,
  /** The Artist whose turn the Mountain Seal interrupts: their turn resumes once the Seal's owner has reserved or passed */
  TURN_ARTIST,
  /** The Seal row the placed tile completed with 3 different Landscapes, until the Artist chooses a Seal or passes */
  SEAL_ROW,
  /** For each Artist, the Seals (LANDSCAPE[]) whose power they turned on this turn: Water and Bamboo, until their tile is placed */
  ACTIVE_SEALS
}
