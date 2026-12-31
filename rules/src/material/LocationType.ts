export enum LOCATION_TYPE {
  /** The middle of the table, where the 2 wheels lie. id: the Wheel; no id: the space itself (drawn as the bamboo mat) */
  WHEEL_SPACE = 1,
  /** A notch around a wheel. id: the Wheel; x: the notch, clockwise from the one the right arrow points at (0) to the one the left arrow points at (last) */
  WHEEL_NOTCH,
  /** The central space of the large wheel: the Landscape of its tile is the Landscape of the Parchment */
  WHEEL_CENTER,
  /** The cloth bag of Landscape tiles, hidden from everyone */
  BAG,
  /** The tiles drawn from the bag by the Village or the Cherry Seal, visible to everyone. player: who drew them; x: order */
  DRAWN_TILES,
  /** A player's Paint board, in front of them. player: the owner */
  PAINT_BOARD,
  /**
   * A space of a Paint board, where a Landscape tile is placed. player: the owner; y: the row, 1 being the bottom row
   * (odd rows have 4 spaces, even rows 3, staggered); x: the space in its row, 0 being the leftmost
   */
  PAINT_BOARD_SPACE,
  /** The Paintbrush owned by a player. player: the owner; id: on their board (they took it this turn), or beside it */
  PLAYER_PAINTBRUSH,
  /** The Seals a player won and has not used yet, beside their board. player: the owner; x: order in which they were won */
  PLAYER_SEALS,
  /** The Parchment a player won, beside their board. player: the owner */
  PLAYER_PARCHMENT,
  /** The Objective card of a Landscape, visible to everyone. id: the Landscape */
  OBJECTIVES,
  /** The tile reserved with the Mountain Seal, lying on it. parent: the Seal */
  ON_SEAL,
  /** The Seals still available, near the wheels. Each Seal has its own place, given by its Landscape */
  SEAL_SUPPLY,
  /** The stack of Parchments, highest value on top. x: height in the stack, the top Parchment having the highest x */
  PARCHMENT_STACK,
  /** The Paintbrush token, at the centre of the table while nobody holds it */
  PAINTBRUSH_SPACE,
  /** The starting token, in front of the first player. player: the first player */
  FIRST_PLAYER_TOKEN_SPACE
}
