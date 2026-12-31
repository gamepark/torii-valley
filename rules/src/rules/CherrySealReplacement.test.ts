import { describe, expect, it } from 'vitest';
import { LANDSCAPE_TILE } from '../material/LandscapeTile';
import { LOCATION_TYPE } from '../material/LocationType';
import { MATERIAL_TYPE } from '../material/MaterialType';
import { PARCHMENT_SPACE } from '../material/PaintBoardSpace';
import { PAINTBRUSH_PLACE } from '../material/Paintbrush';
import { PLAYER_COLOR } from '../PlayerColor';
import { centerIndex, FIRST, Game, Location, SECOND, setTile, tiles } from '../testing/TestGame';
import { boardTile, brushAt, DRAWN, endOfGame, parchmentsOf, replace } from '../testing/CherryTestGame';

describe('CHERRY_SEAL: the replacement', () => {
  it('deletes the replaced tile and the 3 others, then ends the game', () => {
    const { game, rules } = endOfGame(FIRST);
    const replaced = boardTile(game, FIRST, { x: 0, y: 1 });
    const chosen = replace(game, rules, FIRST, { x: 0, y: 1 });
    expect(tiles(game)[chosen].location).toMatchObject({ type: LOCATION_TYPE.PAINT_BOARD_SPACE, player: FIRST, x: 0, y: 1 });
    expect(tiles(game)[replaced].quantity).toBe(0);
    expect(tiles(game).filter(({ quantity }) => quantity === 0)).toHaveLength(DRAWN);
    expect(rules.isOver()).toBe(true);
  });

  it('wins the top Parchment when it lands on the Parchment space with the centre Landscape, if the Artist has none', () => {
    const { game, rules } = endOfGame(SECOND, (prepared) => setTile(prepared, centerIndex(prepared), LANDSCAPE_TILE.WATER));
    replace(game, rules, SECOND, PARCHMENT_SPACE, LANDSCAPE_TILE.WATER_RED_TORII);
    expect(parchmentsOf(game, SECOND).map(({ id }) => id)).toEqual([5]);
  });

  it.each([
    [
      'the Artist already has a Parchment',
      (prepared: Game) => (prepared.items[MATERIAL_TYPE.PARCHMENT]![0].location = { type: LOCATION_TYPE.PLAYER_PARCHMENT, player: SECOND }),
      LANDSCAPE_TILE.WATER,
      1
    ],
    [
      'the stack is empty',
      (prepared: Game) => prepared.items[MATERIAL_TYPE.PARCHMENT]!.forEach((item) => (item.location = { type: LOCATION_TYPE.PLAYER_PARCHMENT, player: FIRST })),
      LANDSCAPE_TILE.WATER,
      0
    ],
    ['the Landscape is not the centre one', () => {}, LANDSCAPE_TILE.CHERRY, 0]
  ])('does not win a Parchment when %s', (_name, prepare, id, kept) => {
    const { game, rules } = endOfGame(SECOND, (prepared) => {
      setTile(prepared, centerIndex(prepared), LANDSCAPE_TILE.WATER);
      prepare(prepared);
    });
    replace(game, rules, SECOND, PARCHMENT_SPACE, id);
    expect(parchmentsOf(game, SECOND)).toHaveLength(kept);
  });

  it('does not win a Parchment on another space', () => {
    const { game, rules } = endOfGame(SECOND, (prepared) => setTile(prepared, centerIndex(prepared), LANDSCAPE_TILE.WATER));
    replace(game, rules, SECOND, { x: 0, y: 1 }, LANDSCAPE_TILE.WATER);
    expect(parchmentsOf(game, SECOND)).toHaveLength(0);
  });

  it('keeps the Parchment already won, even when its tile is replaced', () => {
    const { game, rules } = endOfGame(
      SECOND,
      (prepared) => (prepared.items[MATERIAL_TYPE.PARCHMENT]![1].location = { type: LOCATION_TYPE.PLAYER_PARCHMENT, player: SECOND })
    );
    replace(game, rules, SECOND, PARCHMENT_SPACE);
    expect(parchmentsOf(game, SECOND)).toHaveLength(1);
  });
});

describe('CHERRY_SEAL: the Paintbrush', () => {
  const brushWith = (brush: Location, id: LANDSCAPE_TILE = LANDSCAPE_TILE.BAMBOO_BRUSH, owner = FIRST) => {
    const { game, rules } = endOfGame(owner, (prepared) => (prepared.items[MATERIAL_TYPE.PAINTBRUSH]![0].location = brush));
    replace(game, rules, owner, { x: 0, y: 1 }, id);
    return brushAt(game);
  };
  const beside = (player: PLAYER_COLOR, id = PAINTBRUSH_PLACE.BESIDE_BOARD): Location => ({ type: LOCATION_TYPE.PLAYER_PAINTBRUSH, player, id });

  it.each([
    ['on the mat', { type: LOCATION_TYPE.PAINTBRUSH_SPACE }],
    ['beside another board', beside(SECOND)]
  ])('is won with a Paintbrush tile when it lies %s', (_name, brush) => {
    expect(brushWith(brush)).toMatchObject({ type: LOCATION_TYPE.PLAYER_PAINTBRUSH, player: FIRST });
  });

  it('is not taken from the board of another Artist', () => {
    expect(brushWith(beside(SECOND, PAINTBRUSH_PLACE.ON_BOARD))).toMatchObject({ player: SECOND, id: PAINTBRUSH_PLACE.ON_BOARD });
  });

  it('stays with its owner when they replace a tile with a Paintbrush tile', () => {
    expect(brushWith(beside(FIRST))).toMatchObject({ type: LOCATION_TYPE.PLAYER_PAINTBRUSH, player: FIRST });
  });

  it('is not won without a Paintbrush tile, and the owner keeps theirs', () => {
    expect(brushWith({ type: LOCATION_TYPE.PAINTBRUSH_SPACE }, LANDSCAPE_TILE.BAMBOO)).toEqual({ type: LOCATION_TYPE.PAINTBRUSH_SPACE });
    expect(brushWith(beside(FIRST), LANDSCAPE_TILE.BAMBOO)).toMatchObject({ player: FIRST, id: PAINTBRUSH_PLACE.BESIDE_BOARD });
  });
});
