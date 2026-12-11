export enum LocationType {
  /** The middle of the table, where the 2 wheels lie. id: the Wheel; no id: the space itself (drawn as the bamboo mat) */
  WheelSpace = 1,
  /** A notch around a wheel. id: the Wheel; x: the notch, clockwise from the one the right arrow points at (0) to the one the left arrow points at (last) */
  WheelNotch,
  /** The central space of the large wheel: the Landscape of its tile is the Landscape of the Parchment */
  WheelCenter,
  /** The cloth bag of Landscape tiles, hidden from everyone */
  Bag,
  /** A player's Paint board, in front of them. player: the owner */
  PaintBoard,
  /**
   * A space of a Paint board, where a Landscape tile is placed. player: the owner; y: the row, 1 being the bottom row
   * (odd rows have 4 spaces, even rows 3, staggered); x: the space in its row, 0 being the leftmost
   */
  PaintBoardSpace,
  /** The Paintbrush owned by a player. player: the owner; id: on their board (they took it this turn), or beside it */
  PlayerPaintbrush,
  /** The Seals a player won and has not used yet, beside their board. player: the owner; x: order in which they were won */
  PlayerSeals,
  /** The Parchment a player won, beside their board. player: the owner */
  PlayerParchment,
  /** The Objective card of a Landscape, visible to everyone. id: the Landscape */
  Objectives,
  /** The Seals still available, near the wheels. Each Seal has its own place, given by its Landscape */
  SealSupply,
  /** The stack of Parchments, highest value on top. x: height in the stack, the top Parchment having the highest x */
  ParchmentStack,
  /** The Paintbrush token, at the centre of the table while nobody holds it */
  PaintbrushSpace,
  /** The starting token, in front of the first player. player: the first player */
  FirstPlayerTokenSpace
}
