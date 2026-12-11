import { Landscape } from '@gamepark/torii-valley/material/LandscapeTile'
import { Wheel } from '@gamepark/torii-valley/material/Wheel'
import { PlayerColor } from '@gamepark/torii-valley/PlayerColor'
import { XYCoordinates } from '@gamepark/rules-api'

/**
 * The layout of the table, in cm (1 em = 1 cm of the real material, the images being at 100 px per cm).
 * It follows the table mockup v3: the bamboo mat with the 2 wheels in the middle, the player's own Paint board under it,
 * the other boards, smaller, on both sides; the Objectives and the Parchments on the left, the Seals in the bottom right corner.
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

/** The Paintbrush lies on the mat, under the small wheel */
export const paintbrushPosition: XYCoordinates = { x: 9.5, y: 8.6 }

/** The other players' boards are drawn smaller than the player's own board, as in the mockup */
export const otherBoardScale = 0.55
const otherBoardSize = { width: paintBoardSize.width * otherBoardScale, height: paintBoardSize.height * otherBoardScale }

/**
 * The seats around the table, relative to the player who looks at it: 0 is themself, their board under the mat;
 * the next players, clockwise, are on the top left, on the top right, then on the right under the previous one.
 */
const sideColumnX = matSize.width / 2 + gap + otherBoardSize.width / 2
const topRowY = -matSize.height / 2 + otherBoardSize.height / 2
const ownBoardY = matSize.height / 2 + gap + paintBoardSize.height / 2
const seatPositions: XYCoordinates[] = [
  { x: 0, y: ownBoardY },
  { x: -sideColumnX, y: topRowY },
  { x: sideColumnX, y: topRowY },
  { x: sideColumnX, y: topRowY + otherBoardSize.height + gap }
]

/** The seat of a player: 0 for the player who looks at the table (or the first player for a spectator), then clockwise */
export const getSeat = (player: PlayerColor, players: PlayerColor[], me?: PlayerColor) => {
  const origin = me !== undefined && players.includes(me) ? players.indexOf(me) : 0
  return (players.indexOf(player) - origin + players.length) % players.length
}

export const paintBoardPosition = (player: PlayerColor, players: PlayerColor[], me?: PlayerColor) => seatPositions[getSeat(player, players, me)]

export const paintBoardScale = (player: PlayerColor, players: PlayerColor[], me?: PlayerColor) => (getSeat(player, players, me) === 0 ? 1 : otherBoardScale)

/** The starting token lies on the bottom right corner of the board of the first player */
export const firstPlayerTokenPosition = (player: PlayerColor, players: PlayerColor[], me?: PlayerColor): XYCoordinates => {
  const board = paintBoardPosition(player, players, me)
  const scale = paintBoardScale(player, players, me)
  return { x: board.x + (paintBoardSize.width / 2) * scale - 1.2, y: board.y + (paintBoardSize.height / 2) * scale - 1.2 }
}

const tableLeft = -sideColumnX - otherBoardSize.width / 2
const tableRight = -tableLeft
const tableTop = -matSize.height / 2
const tableBottom = ownBoardY + paintBoardSize.height / 2

/**
 * The left column, under the board of the player on the left: the 5 Objective cards in 2 columns, in the order of the
 * rulebook (Mountain, Village, Bamboo, Water, Cherry), and the stack of Parchments in the last cell.
 */
const landscapes = [Landscape.Mountain, Landscape.Village, Landscape.Bamboo, Landscape.Water, Landscape.Cherry]
/** The 2 columns of cards are a bit wider than the reduced board above them: they keep a small gap, and still clear the mat */
const objectiveColumnGap = Math.max(gap / 2, otherBoardSize.width - 2 * objectiveCardSize.width)
const objectiveCell = (index: number): XYCoordinates => ({
  x: tableLeft + objectiveCardSize.width / 2 + (index % 2) * (objectiveCardSize.width + objectiveColumnGap),
  y: tableTop + otherBoardSize.height + gap + objectiveCardSize.height / 2 + Math.floor(index / 2) * (objectiveCardSize.height + gap)
})

export const objectivePosition = (landscape: Landscape): XYCoordinates => objectiveCell(landscapes.indexOf(landscape))

export const parchmentStackPosition: XYCoordinates = objectiveCell(landscapes.length)
/** Each Parchment sits a bit higher than the one under it, so that the stack can be counted */
export const parchmentShift = 0.15

/** The Seals, in the bottom right corner beside the player's own board: 3 on a first row, 2 under them */
const sealCornerLeft = paintBoardSize.width / 2 + gap
const sealCornerTop = seatPositions[3].y + otherBoardSize.height / 2 + gap
const sealGap = 0.6
export const sealPosition = (landscape: Landscape): XYCoordinates => {
  const index = landscapes.indexOf(landscape)
  const row = Math.floor(index / 3)
  const column = (index % 3) + row * 0.5
  const rowWidth = 3 * sealSize.width + 2 * sealGap
  const left = (sealCornerLeft + tableRight - rowWidth) / 2
  return { x: left + sealSize.width / 2 + column * (sealSize.width + sealGap), y: sealCornerTop + sealSize.height / 2 + row * (sealSize.height + sealGap) }
}

/** The table holds every seat, even the empty ones, so that the layout does not change with the player count */
export const tableBounds = () => {
  const margin = 0.3
  return { xMin: tableLeft - margin, xMax: tableRight + margin, yMin: tableTop - margin, yMax: tableBottom + margin }
}
