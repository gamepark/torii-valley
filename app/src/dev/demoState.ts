import { getEnumValues, MaterialGame, MaterialItem } from '@gamepark/rules-api'
import { getTorii, LandscapeTile, ToriiColor } from '@gamepark/torii-valley/material/LandscapeTile'
import { LocationType } from '@gamepark/torii-valley/material/LocationType'
import { MaterialType } from '@gamepark/torii-valley/material/MaterialType'
import { PaintbrushPlace } from '@gamepark/torii-valley/material/Paintbrush'
import { PlayerColor } from '@gamepark/torii-valley/PlayerColor'
import { sample, shuffle } from 'es-toolkit'

/**
 * Development only: turns the local game into a made-up game in progress, to look at the table (screenshots). It is not
 * a game the rules could reach: no rule has been played. Each call draws a new one. In the console: `demoState()`.
 *
 * The tiles of the boards come from the bag, plus a few taken from the wheels (their notches stay empty). Each player
 * gets at least 2 Torii of one color. The Paintbrush, some Seals and the top Parchments go to random players.
 */
const demoState = (game = 'torii-valley') => {
  const stored = JSON.parse(localStorage.getItem(game)!)
  const state: MaterialGame<PlayerColor, MaterialType, LocationType> = stored.state
  const players = state.players
  const tiles = state.items[MaterialType.LandscapeTile]! as MaterialItem<PlayerColor, LocationType, LandscapeTile>[]
  const bag = shuffle(tiles.filter((tile) => tile.location.type === LocationType.Bag))
  const taken = shuffle(tiles.filter((tile) => tile.location.type === LocationType.WheelNotch)).slice(0, 4)

  for (const player of players) {
    const color = sample(getEnumValues(ToriiColor))
    const sameColor = bag.filter((tile) => getTorii(tile.id) === color).slice(0, 2 + Math.floor(Math.random() * 2))
    const others = bag.filter((tile) => !sameColor.includes(tile)).slice(0, 5 + Math.floor(Math.random() * 9))
    const playerTiles = shuffle([...sameColor, ...others, ...taken.splice(0, 1)])
    for (const tile of playerTiles) bag.splice(bag.indexOf(tile), 1)
    // Fill the board from the bottom row, row after row: each tile is then supported
    let row = 1
    let x = 0
    for (const tile of playerTiles) {
      tile.location = { type: LocationType.PaintBoardSpace, player, x, y: row }
      x++
      if (x === (row % 2 ? 4 : 3)) {
        row++
        x = 0
      }
    }
  }

  const paintbrush = state.items[MaterialType.Paintbrush]![0]
  paintbrush.location = { type: LocationType.PlayerPaintbrush, player: sample(players), id: sample([PaintbrushPlace.OnBoard, PaintbrushPlace.BesideBoard]) }

  const sealWinners = shuffle(players)
  const seals = shuffle(state.items[MaterialType.Seal]!).slice(0, 3)
  seals.forEach((seal, index) => {
    const player = sealWinners[index === 2 ? 0 : index]
    seal.location = { type: LocationType.PlayerSeals, player, x: index === 2 ? 1 : 0 }
  })

  const parchments = state.items[MaterialType.Parchment]!.sort((a, b) => (b.location.x ?? 0) - (a.location.x ?? 0))
  shuffle(players)
    .slice(0, 2)
    .forEach((player, index) => (parchments[index].location = { type: LocationType.PlayerParchment, player }))

  localStorage.setItem(game, JSON.stringify({ ...stored, setup: state, state, actions: [] }))
  location.reload()
}

declare global {
  interface Window {
    demoState: typeof demoState
  }
}

if (process.env.NODE_ENV === 'development') {
  window.demoState = demoState
}
