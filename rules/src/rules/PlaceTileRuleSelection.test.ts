import { describe, expect, it } from 'vitest';
import { MATERIAL_TYPE } from '../material/MaterialType';
import { WHEEL } from '../material/Wheel';
import { ToriiValleyRules } from '../ToriiValleyRules';
import { createGame, FIRST, Game, notchIndex, tiles } from '../testing/TestGame';

const play = (rules: ToriiValleyRules, move: Parameters<ToriiValleyRules['play']>[0]) => {
  const pending = [...rules.play(move)];
  while (pending.length) pending.unshift(...rules.play(pending.shift()!));
};

describe('PlaceTileRule selection by click', () => {
  const selectedIndexes = (game: Game) => tiles(game).flatMap((item, index) => (item.selected ? [index] : []));
  const select = (rules: ToriiValleyRules, index: number) => play(rules, rules.material(MATERIAL_TYPE.LANDSCAPE_TILE).index(index).selectItem());
  const unselect = (rules: ToriiValleyRules, index: number) => play(rules, rules.material(MATERIAL_TYPE.LANDSCAPE_TILE).index(index).unselectItem());

  it('leaves only the last selected tile selected', () => {
    const game = createGame();
    const rules = new ToriiValleyRules(game);
    const tileA = notchIndex(game, WHEEL.LARGE, 0);
    const tileB = notchIndex(game, WHEEL.SMALL, 0);
    select(rules, tileA);
    expect(selectedIndexes(game)).toEqual([tileA]);
    select(rules, tileB);
    expect(selectedIndexes(game)).toEqual([tileB]);
  });

  it('does not change the other tiles when a tile is unselected', () => {
    const game = createGame();
    const rules = new ToriiValleyRules(game);
    const tileA = notchIndex(game, WHEEL.LARGE, 0);
    const tileB = notchIndex(game, WHEEL.SMALL, 0);
    select(rules, tileA);
    tiles(game)[tileB].selected = true;
    unselect(rules, tileA);
    expect(selectedIndexes(game)).toEqual([tileB]);
  });

  it('changes neither the rule nor the legal moves', () => {
    const game = createGame();
    const rules = new ToriiValleyRules(game);
    const rule = JSON.parse(JSON.stringify(game.rule));
    const movesBefore = JSON.stringify(rules.getLegalMoves(FIRST));
    select(rules, notchIndex(game, WHEEL.LARGE, 0));
    expect(game.rule).toEqual(rule);
    expect(JSON.stringify(rules.getLegalMoves(FIRST))).toEqual(movesBefore);
  });
});
