/**
 * The heights of the material above the table (cm), so that each piece is drawn over the pieces under it: the mat,
 * then the wheels, the tiles and the Paintbrush on the mat, then the Seals and Parchments won, the Paintbrush of a
 * player, the tiles drawn from the bag and, on top of all, the starting token on its band.
 */
export const DEPTH = {
  mat: 0,
  wheel: 0.05,
  onMat: 0.1,
  playerToken: 0.5,
  playerPaintbrush: 1,
  drawnTiles: 1.5,
  firstPlayerToken: 2
};
