import { describe, expect, it } from 'vitest';
import { LANDSCAPE } from '../material/Landscape';
import { LANDSCAPE_TILE } from '../material/LandscapeTile';
import { LOCATION_TYPE } from '../material/LocationType';
import { WHEEL } from '../material/Wheel';
import { ToriiValleyRules } from '../ToriiValleyRules';
import { RULE_ID } from './RuleId';
import { createGame, FIRST, notchIndex, playAll, SECOND, setTile } from '../testing/TestGame';
import { customMoves, giveSeal, itemMoves, PASS, placeMove, prepareSealRow, sealIndex, sealLocation, SEAL_SUPPLY, takeSealMove } from '../testing/SealTestGame';

const THIRD_SPACE = 2;
const SEAL_ROWS = [2, 4];

/** FIRST places `placed` on the third space of `row`, after a Mountain and a Village (or the given tiles) */
const completeRow = (
  row: number,
  placed = LANDSCAPE_TILE.WATER,
  first = LANDSCAPE_TILE.MOUNTAIN,
  second = LANDSCAPE_TILE.VILLAGE,
  prepare = (_game: ReturnType<typeof createGame>) => {}
) => {
  const game = createGame();
  prepareSealRow(game, FIRST, row, first, second);
  prepare(game);
  const index = notchIndex(game, WHEEL.LARGE, 0);
  setTile(game, index, placed);
  const rules = new ToriiValleyRules(game);
  playAll(rules, placeMove(rules, index, FIRST, { x: THIRD_SPACE, y: row }));
  return { game, rules };
};
const sealsMoved = (rules: ToriiValleyRules) => new Set(itemMoves(rules).map((move) => move.itemIndex));

describe('CHOOSE_SEAL: when it is offered', () => {
  it.each(SEAL_ROWS)('opens after row %i is filled with 3 different Landscapes', (row) => {
    const { game } = completeRow(row);
    expect(game.rule).toMatchObject({ id: RULE_ID.CHOOSE_SEAL, player: FIRST });
  });

  it.each(SEAL_ROWS)('offers the Seals of the 3 Landscapes of row %i, and passing: nothing else', (row) => {
    const { game, rules } = completeRow(row);
    const expected = [LANDSCAPE.MOUNTAIN, LANDSCAPE.VILLAGE, LANDSCAPE.WATER].map((landscape) => sealIndex(game, landscape));
    expect(sealsMoved(rules)).toEqual(new Set(expected));
    expect(itemMoves(rules)).toHaveLength(expected.length);
    for (const move of itemMoves(rules)) expect(move.location).toMatchObject({ type: LOCATION_TYPE.PLAYER_SEALS, player: FIRST });
    expect(customMoves(rules)).toEqual([PASS]);
  });

  it.each(SEAL_ROWS)('is skipped for 2 identical Landscapes on row %i', (row) => {
    const { game } = completeRow(row, LANDSCAPE_TILE.WATER, LANDSCAPE_TILE.MOUNTAIN, LANDSCAPE_TILE.MOUNTAIN_RED_TORII);
    expect(game.rule).toMatchObject({ id: RULE_ID.END_OF_TURN, player: FIRST });
  });

  it('is skipped for 3 identical Landscapes, even with different designs', () => {
    const { game } = completeRow(2, LANDSCAPE_TILE.MOUNTAIN_BLUE_TORII, LANDSCAPE_TILE.MOUNTAIN, LANDSCAPE_TILE.MOUNTAIN_RED_TORII);
    expect(game.rule).toMatchObject({ id: RULE_ID.END_OF_TURN, player: FIRST });
  });

  it.each([1, 3, 5, 6, 7])('is skipped on row %i, which is not a Seal row', (row) => {
    const { game } = completeRow(row);
    expect(game.rule).toMatchObject({ id: RULE_ID.END_OF_TURN, player: FIRST });
  });

  it('is skipped when the row is not full yet', () => {
    const game = createGame();
    prepareSealRow(game, FIRST, 2);
    const index = notchIndex(game, WHEEL.LARGE, 0);
    setTile(game, index, LANDSCAPE_TILE.WATER);
    const rules = new ToriiValleyRules(game);
    playAll(rules, placeMove(rules, index, FIRST, { x: 0, y: 3 }));
    expect(game.rule).toMatchObject({ id: RULE_ID.END_OF_TURN });
  });

  it('is skipped when no Seal of the 3 Landscapes is left, even if other Seals are', () => {
    const { game } = completeRow(2, LANDSCAPE_TILE.WATER, LANDSCAPE_TILE.MOUNTAIN, LANDSCAPE_TILE.VILLAGE, (prepared) =>
      [LANDSCAPE.MOUNTAIN, LANDSCAPE.VILLAGE, LANDSCAPE.WATER].forEach((landscape) => giveSeal(prepared, landscape, SECOND))
    );
    expect(sealLocation(game, LANDSCAPE.CHERRY)).toEqual(SEAL_SUPPLY);
    expect(game.rule).toMatchObject({ id: RULE_ID.END_OF_TURN, player: FIRST });
  });

  it('offers only the Seals still in the supply', () => {
    const { game, rules } = completeRow(4, LANDSCAPE_TILE.WATER, LANDSCAPE_TILE.MOUNTAIN, LANDSCAPE_TILE.VILLAGE, (prepared) => {
      giveSeal(prepared, LANDSCAPE.MOUNTAIN, SECOND);
      giveSeal(prepared, LANDSCAPE.VILLAGE, SECOND);
    });
    expect(game.rule).toMatchObject({ id: RULE_ID.CHOOSE_SEAL, player: FIRST });
    expect(sealsMoved(rules)).toEqual(new Set([sealIndex(game, LANDSCAPE.WATER)]));
    expect(customMoves(rules)).toEqual([PASS]);
  });

  it('gives a choice for the second Seal row even when the Artist already owns a Seal', () => {
    const { game, rules } = completeRow(4, LANDSCAPE_TILE.WATER, LANDSCAPE_TILE.MOUNTAIN, LANDSCAPE_TILE.VILLAGE, (prepared) =>
      giveSeal(prepared, LANDSCAPE.WATER, FIRST)
    );
    expect(game.rule).toMatchObject({ id: RULE_ID.CHOOSE_SEAL, player: FIRST });
    expect(sealsMoved(rules)).toEqual(new Set([sealIndex(game, LANDSCAPE.MOUNTAIN), sealIndex(game, LANDSCAPE.VILLAGE)]));
  });
});

describe('CHOOSE_SEAL: the choice', () => {
  it('takes the chosen Seal, leaves the others, and goes to END_OF_TURN', () => {
    const { game, rules } = completeRow(2);
    playAll(rules, takeSealMove(rules, game, LANDSCAPE.VILLAGE));
    expect(sealLocation(game, LANDSCAPE.VILLAGE)).toMatchObject({ type: LOCATION_TYPE.PLAYER_SEALS, player: FIRST });
    expect(sealLocation(game, LANDSCAPE.MOUNTAIN)).toEqual(SEAL_SUPPLY);
    expect(sealLocation(game, LANDSCAPE.WATER)).toEqual(SEAL_SUPPLY);
    expect(game.rule).toMatchObject({ id: RULE_ID.END_OF_TURN, player: FIRST });
  });

  it('can be declined, even when only one Seal fits: no Seal, END_OF_TURN', () => {
    const { game, rules } = completeRow(2, LANDSCAPE_TILE.WATER, LANDSCAPE_TILE.MOUNTAIN, LANDSCAPE_TILE.VILLAGE, (prepared) => {
      giveSeal(prepared, LANDSCAPE.MOUNTAIN, SECOND);
      giveSeal(prepared, LANDSCAPE.VILLAGE, SECOND);
    });
    playAll(rules, PASS);
    expect(sealLocation(game, LANDSCAPE.WATER)).toEqual(SEAL_SUPPLY);
    expect(game.rule).toMatchObject({ id: RULE_ID.END_OF_TURN, player: FIRST });
  });

  it('is final: after passing, the turn only offers to end it', () => {
    const { game, rules } = completeRow(2);
    playAll(rules, PASS);
    expect(game.rule).toMatchObject({ id: RULE_ID.END_OF_TURN, player: FIRST });
    expect(itemMoves(rules)).toEqual([]);
    expect(customMoves(rules)).toHaveLength(1);
  });
});
