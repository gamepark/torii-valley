import { describe, expect, it } from 'vitest';
import { LANDSCAPE_TILE } from '../material/LandscapeTile';
import { LOCATION_TYPE } from '../material/LocationType';
import { MATERIAL_TYPE } from '../material/MaterialType';
import { WHEEL } from '../material/Wheel';
import { PARCHMENT } from '../material/Parchment';
import { getBoardSpaces, PARCHMENT_SPACE } from '../material/PaintBoardSpace';
import { ToriiValleyRules } from '../ToriiValleyRules';
import { RULE_ID } from './RuleId';
import { centerIndex, createGame, FIRST, Game, notchIndex, playAll, tiles, setTile } from '../testing/TestGame';

/** Rows 1 to 5 hold tiles, so the Parchment space (row 6) is open */
const ROWS_FILLED = 5;
const usual = (game: Game) => notchIndex(game, WHEEL.LARGE, 0);
const fillBoardUpToRowFive = (game: Game) => {
  const spaces = getBoardSpaces().filter(({ y }) => y <= ROWS_FILLED);
  const bag = tiles(game).flatMap(({ location }, index) => (location.type === LOCATION_TYPE.BAG ? [index] : []));
  spaces.forEach(({ x, y }, position) => {
    tiles(game)[bag[position]].location = { type: LOCATION_TYPE.PAINT_BOARD_SPACE, player: FIRST, x, y };
  });
};

describe('The Parchment', () => {
  const parchmentAt = (game: Game) => game.items[MATERIAL_TYPE.PARCHMENT]!.map(({ location }) => location);
  /** Places `placed` on `space` with `centre` as the centre tile, over a stack of `stackSize` Parchments (values 3, 4, 5 from the bottom) */
  const place = (centre: LANDSCAPE_TILE, placed: LANDSCAPE_TILE, space: { x: number; y: number }, stackSize = 3) => {
    const game = createGame();
    fillBoardUpToRowFive(game);
    game.items[MATERIAL_TYPE.PARCHMENT] = [];
    for (let height = 0; height < stackSize; height++) {
      game.items[MATERIAL_TYPE.PARCHMENT].push({ id: height + 3, location: { type: LOCATION_TYPE.PARCHMENT_STACK, x: height } });
    }
    setTile(game, centerIndex(game), centre);
    setTile(game, usual(game), placed);
    const rules = new ToriiValleyRules(game);
    playAll(
      rules,
      rules
        .material(MATERIAL_TYPE.LANDSCAPE_TILE)
        .index(usual(game))
        .moveItem({ type: LOCATION_TYPE.PAINT_BOARD_SPACE, player: FIRST, ...space })
    );
    return game;
  };

  it('goes to the Artist whose tile on the Parchment space matches the centre Landscape: the top one', () => {
    const game = place(LANDSCAPE_TILE.WATER, LANDSCAPE_TILE.WATER_RED_TORII, PARCHMENT_SPACE);
    expect(parchmentAt(game)).toEqual([
      { type: LOCATION_TYPE.PARCHMENT_STACK, x: 0 },
      { type: LOCATION_TYPE.PARCHMENT_STACK, x: 1 },
      { type: LOCATION_TYPE.PLAYER_PARCHMENT, player: FIRST }
    ]);
  });

  it('is not won with the wrong Landscape', () => {
    const game = place(LANDSCAPE_TILE.WATER, LANDSCAPE_TILE.CHERRY, PARCHMENT_SPACE);
    expect(parchmentAt(game).every(({ type }) => type === LOCATION_TYPE.PARCHMENT_STACK)).toBe(true);
  });

  it('is not won on another space, even with the right Landscape', () => {
    const game = place(LANDSCAPE_TILE.WATER, LANDSCAPE_TILE.WATER, { x: 0, y: 6 });
    expect(parchmentAt(game).every(({ type }) => type === LOCATION_TYPE.PARCHMENT_STACK)).toBe(true);
  });

  it('is not won when the stack is empty, and the placement still ends the turn', () => {
    const game = place(LANDSCAPE_TILE.WATER, LANDSCAPE_TILE.WATER, PARCHMENT_SPACE, 0);
    expect(parchmentAt(game)).toEqual([]);
    expect(game.rule).toMatchObject({ id: RULE_ID.END_OF_TURN, player: FIRST });
  });

  it('gives the 5 first, from the real setup', () => {
    const game = createGame();
    fillBoardUpToRowFive(game);
    setTile(game, centerIndex(game), LANDSCAPE_TILE.WATER);
    setTile(game, usual(game), LANDSCAPE_TILE.WATER);
    const rules = new ToriiValleyRules(game);
    playAll(
      rules,
      rules
        .material(MATERIAL_TYPE.LANDSCAPE_TILE)
        .index(usual(game))
        .moveItem({ type: LOCATION_TYPE.PAINT_BOARD_SPACE, player: FIRST, ...PARCHMENT_SPACE })
    );
    const won = game.items[MATERIAL_TYPE.PARCHMENT]!.filter(({ location }) => location.type === LOCATION_TYPE.PLAYER_PARCHMENT);
    expect(won.map(({ id }) => id)).toEqual([PARCHMENT.FIVE]);
  });

  it('is not won by an Artist who already has a Parchment', () => {
    const game = createGame();
    fillBoardUpToRowFive(game);
    game.items[MATERIAL_TYPE.PARCHMENT]![0].location = { type: LOCATION_TYPE.PLAYER_PARCHMENT, player: FIRST };
    setTile(game, centerIndex(game), LANDSCAPE_TILE.WATER);
    setTile(game, usual(game), LANDSCAPE_TILE.WATER);
    const rules = new ToriiValleyRules(game);
    playAll(
      rules,
      rules
        .material(MATERIAL_TYPE.LANDSCAPE_TILE)
        .index(usual(game))
        .moveItem({ type: LOCATION_TYPE.PAINT_BOARD_SPACE, player: FIRST, ...PARCHMENT_SPACE })
    );
    expect(parchmentAt(game).filter(({ type }) => type === LOCATION_TYPE.PLAYER_PARCHMENT)).toHaveLength(1);
    expect(game.rule).toMatchObject({ id: RULE_ID.END_OF_TURN, player: FIRST });
  });
});
