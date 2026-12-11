import { getEnumValues, MaterialGame, MaterialItem } from '@gamepark/rules-api';
import { getTorii, LANDSCAPE_TILE } from '@gamepark/torii-valley/material/LandscapeTile';
import { TORII_COLOR } from '@gamepark/torii-valley/material/ToriiColor';
import { LOCATION_TYPE } from '@gamepark/torii-valley/material/LocationType';
import { MATERIAL_TYPE } from '@gamepark/torii-valley/material/MaterialType';
import { PAINTBRUSH_PLACE } from '@gamepark/torii-valley/material/Paintbrush';
import { PLAYER_COLOR } from '@gamepark/torii-valley/PlayerColor';
import { randomInt, sample, shuffle } from 'es-toolkit';
import { IS_DEVELOPMENT } from './isDevelopment';

/** How much of a game is made up: counts of material, drawn between min and max (both included) */
const DEMO = {
  wheelTilesTaken: 4,
  sameColorTiles: { min: 2, max: 3 },
  otherTiles: { min: 5, max: 13 },
  parchmentsWon: 2
};
/** The odd rows of a board have 4 spaces, the even rows 3 */
const ROW_SPACES = { odd: 4, even: 3 };
const ROW_KINDS = 2;
/** The Seals won: the first winner gets 2 of them, the second winner 1 */
const SEALS_WON = [
  { winner: 0, x: 0 },
  { winner: 1, x: 0 },
  { winner: 0, x: 1 }
];

const between = ({ min, max }: { min: number; max: number }) => randomInt(min, max + 1);

/**
 * Development only: turns the local game into a made-up game in progress, to look at the table (screenshots). It is not
 * a game the rules could reach: no rule has been played. Each call draws a new one. In the console: `demoState()`.
 *
 * The tiles of the boards come from the bag, plus a few taken from the wheels (their notches stay empty). Each player
 * gets at least 2 Torii of one color. The Paintbrush, some Seals and the top Parchments go to random players.
 */
const demoState = (game = 'torii-valley') => {
  const stored = JSON.parse(localStorage.getItem(game)!);
  const state: MaterialGame<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE> = stored.state;
  const players = state.players;
  const tiles = state.items[MATERIAL_TYPE.LANDSCAPE_TILE]! as MaterialItem<PLAYER_COLOR, LOCATION_TYPE, LANDSCAPE_TILE>[];
  const bag = shuffle(tiles.filter((tile) => tile.location.type === LOCATION_TYPE.BAG));
  const taken = shuffle(tiles.filter((tile) => tile.location.type === LOCATION_TYPE.WHEEL_NOTCH)).slice(0, DEMO.wheelTilesTaken);

  for (const player of players) {
    const color = sample(getEnumValues(TORII_COLOR));
    const sameColor = bag.filter((tile) => getTorii(tile.id) === color).slice(0, between(DEMO.sameColorTiles));
    const others = bag.filter((tile) => !sameColor.includes(tile)).slice(0, between(DEMO.otherTiles));
    const playerTiles = shuffle([...sameColor, ...others, ...taken.splice(0, 1)]);
    for (const tile of playerTiles) bag.splice(bag.indexOf(tile), 1);
    // Fill the board from the bottom row, row after row: each tile is then supported
    let row = 1;
    let x = 0;
    for (const tile of playerTiles) {
      tile.location = { type: LOCATION_TYPE.PAINT_BOARD_SPACE, player, x, y: row };
      x++;
      if (x === (row % ROW_KINDS ? ROW_SPACES.odd : ROW_SPACES.even)) {
        row++;
        x = 0;
      }
    }
  }

  const paintbrush = state.items[MATERIAL_TYPE.PAINTBRUSH]![0];
  paintbrush.location = {
    type: LOCATION_TYPE.PLAYER_PAINTBRUSH,
    player: sample(players),
    id: sample([PAINTBRUSH_PLACE.ON_BOARD, PAINTBRUSH_PLACE.BESIDE_BOARD])
  };

  const sealWinners = shuffle(players);
  const seals = shuffle(state.items[MATERIAL_TYPE.SEAL]!);
  SEALS_WON.forEach(({ winner, x }, index) => (seals[index].location = { type: LOCATION_TYPE.PLAYER_SEALS, player: sealWinners[winner], x }));

  const parchments = state.items[MATERIAL_TYPE.PARCHMENT]!.sort((a, b) => (b.location.x ?? 0) - (a.location.x ?? 0));
  shuffle(players)
    .slice(0, DEMO.parchmentsWon)
    .forEach((player, index) => (parchments[index].location = { type: LOCATION_TYPE.PLAYER_PARCHMENT, player }));

  localStorage.setItem(game, JSON.stringify({ ...stored, setup: state, state, actions: [] }));
  location.reload();
};

declare global {
  interface Window {
    demoState: typeof demoState;
  }
}

if (IS_DEVELOPMENT) {
  window.demoState = demoState;
}
