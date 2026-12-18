import { describe, expect, it } from 'vitest';
import { LANDSCAPE } from '../material/Landscape';
import { LANDSCAPE_TILE } from '../material/LandscapeTile';
import { LOCATION_TYPE } from '../material/LocationType';
import { MATERIAL_TYPE } from '../material/MaterialType';
import { PARCHMENT_SPACE } from '../material/PaintBoardSpace';
import { PAINTBRUSH_PLACE } from '../material/Paintbrush';
import { PLAYER_COLOR } from '../PlayerColor';
import { ToriiValleyRules } from '../ToriiValleyRules';
import { RULE_ID } from './RuleId';
import { centerIndex, createGame, FIRST, Game, playAll, SECOND, setTile, tiles } from '../testing/TestGame';
import {
  customMoves,
  END_TURN,
  fillRows,
  fillSpaces,
  giveSeal,
  indexesAt,
  itemMoves,
  placeMove,
  prepareSealRow,
  relocate,
  returnSealMove,
  sealLocation,
  SEAL_SUPPLY
} from '../testing/SealTestGame';

const DRAWN = 3;
const withVillage = (player: PLAYER_COLOR = FIRST, prepare: (game: Game) => void = () => {}) => {
  const game = createGame();
  game.rule = { id: RULE_ID.PLACE_TILE, player };
  giveSeal(game, LANDSCAPE.VILLAGE, player);
  prepare(game);
  return game;
};
/** Plays the Village Seal: its move, then the draw */
const useVillage = (game: Game) => {
  const rules = new ToriiValleyRules(game);
  playAll(rules, returnSealMove(rules, game, LANDSCAPE.VILLAGE));
  return rules;
};
const drawn = (game: Game) => indexesAt(game, LOCATION_TYPE.DRAWN_TILES);
const bagSize = (game: Game) => indexesAt(game, LOCATION_TYPE.BAG).length;
/** Keeps only `size` tiles in the bag */
const shrinkBag = (game: Game, size: number) =>
  indexesAt(game, LOCATION_TYPE.BAG)
    .slice(size)
    .forEach((index) => relocate(game, index, { type: LOCATION_TYPE.SEAL_SUPPLY }));
const villageMoves = (game: Game) =>
  itemMoves(new ToriiValleyRules(game), FIRST, MATERIAL_TYPE.SEAL).filter((move) => move.location.type === LOCATION_TYPE.SEAL_SUPPLY);
/** Draws 3 tiles with the Village Seal, gives the first one the id `id`, places it on `space` */
const placeDrawn = (game: Game, id: LANDSCAPE_TILE, space: { x: number; y: number }, player: PLAYER_COLOR = FIRST) => {
  const rules = useVillage(game);
  const [index] = drawn(game);
  setTile(game, index, id);
  playAll(rules, placeMove(rules, index, player, space));
  return rules;
};

describe('The Village Seal: PLACE_TILE', () => {
  it('offers to use the Seal when the bag is not empty', () => {
    const game = withVillage();
    expect(villageMoves(game).map((move) => move.itemIndex)).toHaveLength(1);
  });

  it('is not offered with an empty bag, without the Seal, or to another Artist', () => {
    const empty = withVillage(FIRST, (prepared) => shrinkBag(prepared, 0));
    expect(villageMoves(empty)).toEqual([]);
    expect(villageMoves(createGame())).toEqual([]);
    expect(villageMoves(withVillage(SECOND))).toEqual([]);
  });

  it('goes back to the supply, then draws 3 tiles visible to everyone: VILLAGE_SEAL', () => {
    const game = withVillage();
    const bag = bagSize(game);
    useVillage(game);
    expect(sealLocation(game, LANDSCAPE.VILLAGE)).toEqual(SEAL_SUPPLY);
    expect(game.rule).toMatchObject({ id: RULE_ID.VILLAGE_SEAL, player: FIRST });
    expect(drawn(game)).toHaveLength(DRAWN);
    expect(drawn(game).map((index) => tiles(game)[index].location)).toEqual(
      expect.arrayContaining([0, 1, 2].map((x) => ({ type: LOCATION_TYPE.DRAWN_TILES, player: FIRST, x })))
    );
    expect(bagSize(game)).toBe(bag - DRAWN);
  });

  it.each([1, 2])('draws only what is left when the bag holds %i tiles', (size) => {
    const game = withVillage(FIRST, (prepared) => shrinkBag(prepared, size));
    useVillage(game);
    expect(drawn(game)).toHaveLength(size);
    expect(bagSize(game)).toBe(0);
  });
});

describe('The Village Seal: VILLAGE_SEAL', () => {
  it('offers each drawn tile on each open space, nothing else', () => {
    const game = withVillage();
    const rules = useVillage(game);
    const moves = itemMoves(rules);
    expect(moves).toHaveLength(DRAWN * 4);
    expect(new Set(moves.map((move) => move.itemIndex))).toEqual(new Set(drawn(game)));
    for (const move of moves) expect(move.location).toMatchObject({ type: LOCATION_TYPE.PAINT_BOARD_SPACE, player: FIRST, y: 1 });
    expect(customMoves(rules)).toEqual([]);
  });

  it('offers the spaces opened by the Bamboo Seal', () => {
    const game = withVillage(FIRST, (prepared) => {
      fillSpaces(prepared, FIRST, [{ x: 0, y: 1 }]);
      giveSeal(prepared, LANDSCAPE.BAMBOO);
    });
    const spaces = itemMoves(useVillage(game)).map((move) => `${move.location.x},${move.location.y}`);
    expect(spaces).toContain('0,2');
  });

  it('places the tile, returns the 2 others to the bag, leaves the wheels alone and goes to END_OF_TURN', () => {
    const game = withVillage();
    const bag = bagSize(game);
    const wheels = indexesAt(game, LOCATION_TYPE.WHEEL_NOTCH);
    placeDrawn(game, LANDSCAPE_TILE.CHERRY, { x: 0, y: 1 });
    expect(drawn(game)).toEqual([]);
    expect(bagSize(game)).toBe(bag - 1);
    expect(indexesAt(game, LOCATION_TYPE.WHEEL_NOTCH)).toEqual(wheels);
    expect(indexesAt(game, LOCATION_TYPE.PAINT_BOARD_SPACE)).toHaveLength(1);
    expect(game.rule).toMatchObject({ id: RULE_ID.END_OF_TURN, player: FIRST });
  });

  it('takes the Paintbrush with a Paintbrush tile', () => {
    const game = withVillage();
    placeDrawn(game, LANDSCAPE_TILE.BAMBOO_BRUSH, { x: 0, y: 1 });
    expect(game.items[MATERIAL_TYPE.PAINTBRUSH]![0].location).toMatchObject({
      type: LOCATION_TYPE.PLAYER_PAINTBRUSH,
      player: FIRST,
      id: PAINTBRUSH_PLACE.ON_BOARD
    });
  });

  it('keeps the Paintbrush the Artist owns: no wheel tile was taken with it', () => {
    const game = withVillage(FIRST, (prepared) => {
      prepared.items[MATERIAL_TYPE.PAINTBRUSH]![0].location = { type: LOCATION_TYPE.PLAYER_PAINTBRUSH, player: FIRST, id: PAINTBRUSH_PLACE.BESIDE_BOARD };
    });
    placeDrawn(game, LANDSCAPE_TILE.WATER, { x: 0, y: 1 });
    expect(game.items[MATERIAL_TYPE.PAINTBRUSH]![0].location).toMatchObject({ player: FIRST, id: PAINTBRUSH_PLACE.BESIDE_BOARD });
  });

  it('wins the Parchment on the Parchment space with the centre Landscape', () => {
    const game = withVillage(FIRST, (prepared) => {
      fillRows(prepared, FIRST, 5);
      setTile(prepared, centerIndex(prepared), LANDSCAPE_TILE.WATER);
    });
    placeDrawn(game, LANDSCAPE_TILE.WATER_RED_TORII, PARCHMENT_SPACE);
    expect(game.items[MATERIAL_TYPE.PARCHMENT]!.filter(({ location }) => location.type === LOCATION_TYPE.PLAYER_PARCHMENT)).toHaveLength(1);
  });

  it('completes a Seal row: CHOOSE_SEAL', () => {
    const game = withVillage(FIRST, (prepared) => prepareSealRow(prepared, FIRST, 2));
    placeDrawn(game, LANDSCAPE_TILE.WATER, { x: 2, y: 2 });
    expect(game.rule).toMatchObject({ id: RULE_ID.CHOOSE_SEAL, player: FIRST });
  });

  it('ends the game when it fills the top row of the last Artist of the round', () => {
    const game = withVillage(SECOND, (prepared) => fillRows(prepared, SECOND, 7));
    const rules = placeDrawn(game, LANDSCAPE_TILE.WATER, { x: 0, y: 8 }, SECOND);
    expect(game.rule).toMatchObject({ id: RULE_ID.END_OF_TURN, player: SECOND });
    playAll(rules, END_TURN);
    expect(rules.isOver()).toBe(true);
  });
});
