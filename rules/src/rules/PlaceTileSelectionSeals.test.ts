import { describe, expect, it } from 'vitest';
import { LANDSCAPE } from '../material/Landscape';
import { LOCATION_TYPE } from '../material/LocationType';
import { MATERIAL_TYPE } from '../material/MaterialType';
import { ToriiValleyRules } from '../ToriiValleyRules';
import { RULE_ID } from './RuleId';
import { createGame, FIRST, Game, playAll, tiles } from '../testing/TestGame';
import { giveSeal, indexesAt, returnSealMove } from '../testing/SealTestGame';
import { drawn, endOfGame } from '../testing/CherryTestGame';

const selectedIndexes = (game: Game) => tiles(game).flatMap((item, index) => (item.selected ? [index] : []));
/** Selects a tile with a click: a local move, and its consequences, also local */
const selectLocal = (rules: ToriiValleyRules, index: number) => {
  const pending = [...rules.play(rules.material(MATERIAL_TYPE.LANDSCAPE_TILE).index(index).selectItem(), { local: true })];
  while (pending.length) pending.unshift(...rules.play(pending.shift()!, { local: true }));
};

describe('Selecting a drawn tile by click', () => {
  it('leaves only the second tile selected in VILLAGE_SEAL', () => {
    const game = createGame();
    game.rule = { id: RULE_ID.PLACE_TILE, player: FIRST };
    giveSeal(game, LANDSCAPE.VILLAGE, FIRST);
    const rules = new ToriiValleyRules(game);
    playAll(rules, returnSealMove(rules, game, LANDSCAPE.VILLAGE));
    expect(game.rule).toMatchObject({ id: RULE_ID.VILLAGE_SEAL });
    const [first, second] = indexesAt(game, LOCATION_TYPE.DRAWN_TILES);
    selectLocal(rules, first);
    selectLocal(rules, second);
    expect(selectedIndexes(game)).toEqual([second]);
  });

  it('leaves only the second tile selected in CHERRY_SEAL', () => {
    const { game, rules } = endOfGame(FIRST);
    expect(game.rule).toMatchObject({ id: RULE_ID.CHERRY_SEAL });
    const [first, second] = drawn(game);
    selectLocal(rules, first);
    selectLocal(rules, second);
    expect(selectedIndexes(game)).toEqual([second]);
  });
});
