import { Landscape } from '@gamepark/torii-valley/material/LandscapeTile'
import { Wheel } from '@gamepark/torii-valley/material/Wheel'
import { PlayerColor } from '@gamepark/torii-valley/PlayerColor'
import { XYCoordinates } from '@gamepark/rules-api'

/**
 * The layout of the table, in cm (1 em = 1 cm of the real material, the images being at 100 px per cm).
 * It follows the table mockup v3: the bamboo mat with the 2 wheels in the middle, the player's own Paint board under it,
 * the other boards, smaller, gathered on the right, each with its player band on top; the Objectives, the Parchments and
 * the Seals in a column on the left. The table is as high as the mat and the player's board: it fits a landscape screen.
 *
 * Sizes include the 0.2 cm cardboard shadow drawn around the cut out pieces (see images/README.md).
 */

export const paintBoardSize = { width: 22.5, height: 17 }
export const tileSize = { width: 4.6, height: 3.4 }
export const wheelSizes: Record<Wheel, { width: number; height: number }> = {
  [Wheel.Large]: { width: 14.21, height: 14.14 },
  [Wheel.Small]: { width: 9.21, height: 9.1 }
}
export const objectiveCardSize = { width: 6.3, height: 8.8 }
export const sealSize = { width: 4.1, height: 5.51 }
export const parchmentDiameter = 4.07
export const firstPlayerTokenDiameter = 4.37
export const paintbrushSize = { width: 13.05, height: 2.27 }

/** Gap between two neighbouring areas of the table */
const gap = 0.8

/** The bamboo mat lies in the middle of the table (image 1780 × 1080 px) */
export const matSize = { width: 36, height: (36 * 1080) / 1780 }
export const matCenter: XYCoordinates = { x: 0, y: 0 }

export const wheelCenters: Record<Wheel, XYCoordinates> = {
  [Wheel.Large]: { x: -7, y: 0 },
  [Wheel.Small]: { x: 9.5, y: 0.5 }
}

/** Distance from the center of a wheel to the center of the tiles in its notches, measured on the images (739 px and 490 px) */
export const notchRadius: Record<Wheel, number> = {
  [Wheel.Large]: 7.39,
  [Wheel.Small]: 4.9
}

/** The tile in the central space of the large wheel is a bit above the center of the wheel (62 px on the image) */
export const wheelCenterTileOffset = -0.62

/** Height of the band glued on the top edge of each board, with the name, the timer and the Torii of the player */
export const bandHeight = 1.6

/** The Paintbrush lies on the mat, under the small wheel */
export const paintbrushPosition: XYCoordinates = { x: 9.5, y: 8.6 }

const ownBoardY = matSize.height / 2 + gap + bandHeight + paintBoardSize.height / 2
const tableTop = -matSize.height / 2
const tableBottom = ownBoardY + paintBoardSize.height / 2

/** The other players' boards are drawn smaller, so that the 3 of them, with their bands, fill the height of the table */
export const otherBoardScale = (tableBottom - tableTop - 2 * gap - 3 * bandHeight) / 3 / paintBoardSize.height
const otherBoardSize = { width: paintBoardSize.width * otherBoardScale, height: paintBoardSize.height * otherBoardScale }

/** Room on the left of each board for the Paintbrush laid beside it, standing (see paintbrushBesidePosition) */
const paintbrushRoom = gap / 2 + paintbrushSize.height
const sideColumnX = matSize.width / 2 + gap + paintbrushRoom * otherBoardScale + otherBoardSize.width / 2
const topRowY = tableTop + bandHeight + otherBoardSize.height / 2

/**
 * The seats around the table, relative to the player who looks at it: 0 is themself, their board under the mat;
 * the boards of the next players, clockwise, are gathered in a column on the right of the mat, from top to bottom.
 * Each board has its band above it.
 */
const seatPositions: XYCoordinates[] = [
  { x: 0, y: ownBoardY },
  ...[0, 1, 2].map((row) => ({ x: sideColumnX, y: topRowY + row * (bandHeight + otherBoardSize.height + gap) }))
]

/** The seat of a player: 0 for the player who looks at the table (or the first player for a spectator), then clockwise */
export const getSeat = (player: PlayerColor, players: PlayerColor[], me?: PlayerColor) => {
  const origin = me !== undefined && players.includes(me) ? players.indexOf(me) : 0
  return (players.indexOf(player) - origin + players.length) % players.length
}

export const paintBoardPosition = (player: PlayerColor, players: PlayerColor[], me?: PlayerColor) => seatPositions[getSeat(player, players, me)]

export const paintBoardScale = (player: PlayerColor, players: PlayerColor[], me?: PlayerColor) => (getSeat(player, players, me) === 0 ? 1 : otherBoardScale)

/** The band of a player: its top left corner and its width, the width of their board */
export const bandPlacement = (player: PlayerColor, players: PlayerColor[], me?: PlayerColor) => {
  const board = paintBoardPosition(player, players, me)
  const scale = paintBoardScale(player, players, me)
  const width = paintBoardSize.width * scale
  return { x: board.x - width / 2, y: board.y - (paintBoardSize.height * scale) / 2 - bandHeight, width, small: scale !== 1 }
}

/**
 * A space of a Paint board, measured on the board image (2250 × 1700 px): the odd rows have 4 spaces, the even rows 3,
 * staggered; each row is 154.7 px above the one under it.
 */
export const boardSpacePosition = (player: PlayerColor, players: PlayerColor[], me: PlayerColor | undefined, x: number, y: number): XYCoordinates => {
  const board = paintBoardPosition(player, players, me)
  const scale = paintBoardScale(player, players, me)
  const px = y % 2 ? 484 + 484 * x : 726 + 483 * x
  const py = 1432 - 154.7 * (y - 1)
  return { x: board.x + ((px - 1125) / 100) * scale, y: board.y + ((py - 850) / 100) * scale }
}

/** On a board, the Paintbrush covers the brush painted on its left side, its tip upwards */
export const paintbrushOnBoardPosition = (player: PlayerColor, players: PlayerColor[], me?: PlayerColor): XYCoordinates => {
  const board = paintBoardPosition(player, players, me)
  const scale = paintBoardScale(player, players, me)
  return { x: board.x + (-paintBoardSize.width / 2 + 1.5) * scale, y: board.y + 0.25 * scale }
}

/** The next turn, the Paintbrush is laid beside the board: it stands along its left side, its tip upwards */
export const paintbrushBesidePosition = (player: PlayerColor, players: PlayerColor[], me?: PlayerColor): XYCoordinates => {
  const board = paintBoardPosition(player, players, me)
  const scale = paintBoardScale(player, players, me)
  return { x: board.x - (paintBoardSize.width / 2 + gap / 2 + paintbrushSize.height / 2) * scale, y: board.y }
}

/**
 * The Seals and the Parchment won by a player, on the right of their board (its left side is left to the Paintbrush),
 * far from the Seals still available on the left of the table. Beside the player's own board, they stand in a column
 * along it. On the smaller boards, they straddle its right edge, drawn smaller like it.
 */
const playerTokenColumn = (player: PlayerColor, players: PlayerColor[], me?: PlayerColor) => {
  const board = paintBoardPosition(player, players, me)
  const scale = paintBoardScale(player, players, me)
  const x = scale === 1 ? board.x + paintBoardSize.width / 2 + gap / 2 + sealSize.width / 2 : board.x + (paintBoardSize.width / 2) * scale - 0.2
  return { x, top: board.y - (paintBoardSize.height / 2) * scale + 0.3, scale }
}

export const playerSealPosition = (player: PlayerColor, players: PlayerColor[], me: PlayerColor | undefined, index: number): XYCoordinates => {
  const { x, top, scale } = playerTokenColumn(player, players, me)
  return { x, y: top + (sealSize.height / 2 + index * (sealSize.height + 0.3)) * scale }
}

export const playerParchmentPosition = (player: PlayerColor, players: PlayerColor[], me?: PlayerColor): XYCoordinates => {
  const { x, top, scale } = playerTokenColumn(player, players, me)
  return { x, y: top + (2 * (sealSize.height + 0.3) + parchmentDiameter / 2) * scale }
}

/**
 * The starting token is drawn small at the right end of the band of the first player (the band keeps room for it), so
 * that it hides no board.
 */
export const firstPlayerTokenScale = 0.5
export const firstPlayerTokenRoom = 2.4

export const firstPlayerTokenPosition = (player: PlayerColor, players: PlayerColor[], me?: PlayerColor): XYCoordinates => {
  const band = bandPlacement(player, players, me)
  return { x: band.x + band.width - firstPlayerTokenRoom / 2, y: band.y + bandHeight / 2 }
}

/**
 * The left column, as wide as 2 Objective cards: the 5 Objective cards in 2 columns, in the order of the rulebook
 * (Mountain, Village, Bamboo, Water, Cherry), the stack of Parchments in the last cell, and the Seals under them.
 */
const landscapes = [Landscape.Mountain, Landscape.Village, Landscape.Bamboo, Landscape.Water, Landscape.Cherry]
const objectiveColumnGap = gap / 2
const leftColumnWidth = 2 * objectiveCardSize.width + objectiveColumnGap
const tableLeft = -matSize.width / 2 - gap - leftColumnWidth
/** The Seals and the Parchment straddle the right edge of the other boards (see playerTokenColumn) */
const tableRight = sideColumnX + otherBoardSize.width / 2 + (sealSize.width / 2) * otherBoardScale

const objectiveCell = (index: number): XYCoordinates => ({
  x: tableLeft + objectiveCardSize.width / 2 + (index % 2) * (objectiveCardSize.width + objectiveColumnGap),
  y: tableTop + objectiveCardSize.height / 2 + Math.floor(index / 2) * (objectiveCardSize.height + gap)
})

export const objectivePosition = (landscape: Landscape): XYCoordinates => objectiveCell(landscapes.indexOf(landscape))

export const parchmentStackPosition: XYCoordinates = objectiveCell(landscapes.length)
/** Each Parchment sits a bit higher than the one under it, so that the stack can be counted */
export const parchmentShift = 0.15

/** The Seals, under the Objectives: 3 on a first row, 2 under them */
const sealTop = objectiveCell(4).y + objectiveCardSize.height / 2 + gap
const sealGap = 0.3
export const sealPosition = (landscape: Landscape): XYCoordinates => {
  const index = landscapes.indexOf(landscape)
  const row = Math.floor(index / 3)
  const column = (index % 3) + row * 0.5
  const rowWidth = 3 * sealSize.width + 2 * sealGap
  const left = tableLeft + (leftColumnWidth - rowWidth) / 2
  return { x: left + sealSize.width / 2 + column * (sealSize.width + sealGap), y: sealTop + sealSize.height / 2 + row * (sealSize.height + sealGap) }
}

/** The table holds every seat, even the empty ones, so that the layout does not change with the player count */
export const tableBounds = () => {
  const margin = 0.3
  return { xMin: tableLeft - margin, xMax: tableRight + margin, yMin: tableTop - margin, yMax: tableBottom + margin }
}

/** CSS position of a point of the table, for what is drawn on the table outside the material (the bands) */
export const tablePosition = ({ x, y }: XYCoordinates) => {
  const { xMin, yMin } = tableBounds()
  return { left: `${x - xMin}em`, top: `${y - yMin}em` }
}
