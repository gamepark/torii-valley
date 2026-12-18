import { describe, expect, it } from 'vitest';
import { LANDSCAPE } from '../material/Landscape';
import { LANDSCAPE_TILE } from '../material/LandscapeTile';
import { LOCATION_TYPE } from '../material/LocationType';
import { WHEEL, WHEEL_NOTCHES } from '../material/Wheel';
import { PLAYER_COLOR } from '../PlayerColor';
import { ToriiValleyRules } from '../ToriiValleyRules';
import { RULE_ID } from './RuleId';
import { createGame, FIRST, Game, notchIndex, playAll, SECOND, setTile, tiles } from '../testing/TestGame';
import {
  customMoves,
  giveSeal,
  indexesAt,
  itemMoves,
  PASS,
  placeMove,
  prepareSealRow,
  relocate,
  reserve,
  sealIndex,
  sealLocation,
  Space,
  takeSealMove,
  tileMove
} from '../testing/SealTestGame';

type Setup = { owner?: PLAYER_COLOR; wheel?: WHEEL; emptied?: boolean; space?: Space; id?: LANDSCAPE_TILE; prepare?: (game: Game) => void };
const lastNotch = (wheel: WHEEL) => WHEEL_NOTCHES[wheel] - 1;
/** FIRST takes the only tile left on a wheel (its notch 0) and places it: the wheel is refilled */
const takeLastTile = ({ owner, wheel = WHEEL.SMALL, emptied = true, space = { x: 0, y: 1 }, id, prepare }: Setup = {}) => {
  const game = createGame();
  if (owner !== undefined) giveSeal(game, LANDSCAPE.MOUNTAIN, owner);
  const taken = notchIndex(game, wheel, 0);
  if (emptied) {
    indexesAt(game, LOCATION_TYPE.WHEEL_NOTCH, wheel)
      .filter((index) => index !== taken)
      .forEach((index) => relocate(game, index, { type: LOCATION_TYPE.BAG }));
  }
  prepare?.(game);
  if (id !== undefined) setTile(game, taken, id);
  const rules = new ToriiValleyRules(game);
  playAll(rules, placeMove(rules, taken, FIRST, space));
  return { game, rules };
};
const reserveMove = (rules: ToriiValleyRules, game: Game, wheel: WHEEL, x: number) =>
  tileMove(rules, notchIndex(game, wheel, x), { type: LOCATION_TYPE.ON_SEAL, parent: sealIndex(game, LANDSCAPE.MOUNTAIN) });
describe('MOUNTAIN_SEAL: when it starts', () => {
  it.each([
    [WHEEL.SMALL, FIRST],
    [WHEEL.SMALL, SECOND],
    [WHEEL.LARGE, FIRST],
    [WHEEL.LARGE, SECOND]
  ])('opens for the owner after the wheel %i is refilled (owner %i), the active Artist or not', (wheel, owner) => {
    const { game } = takeLastTile({ wheel, owner });
    expect(game.rule).toMatchObject({ id: RULE_ID.MOUNTAIN_SEAL, player: owner });
  });

  it('is skipped when nobody owns the Seal', () => {
    expect(takeLastTile().game.rule).toMatchObject({ id: RULE_ID.END_OF_TURN, player: FIRST });
  });

  it('is skipped when the wheel is not emptied', () => {
    const { game } = takeLastTile({ owner: SECOND, emptied: false });
    expect(game.rule).toMatchObject({ id: RULE_ID.END_OF_TURN, player: FIRST });
  });

  it('is skipped when the Seal already holds a tile', () => {
    const { game } = takeLastTile({ owner: SECOND, prepare: (prepared) => reserve(prepared) });
    expect(game.rule).toMatchObject({ id: RULE_ID.END_OF_TURN, player: FIRST });
  });

  it('is skipped when the refilled wheel has no tile on its arrow notches', () => {
    const prepare = (game: Game) => indexesAt(game, LOCATION_TYPE.BAG).forEach((index) => relocate(game, index, { type: LOCATION_TYPE.SEAL_SUPPLY }));
    const { game } = takeLastTile({ owner: SECOND, prepare });
    expect(game.rule).toMatchObject({ id: RULE_ID.END_OF_TURN, player: FIRST });
  });

  it('is too late for a Seal won in the same turn, after the refill', () => {
    const options = { id: LANDSCAPE_TILE.WATER, space: { x: 2, y: 2 }, prepare: (game: Game) => prepareSealRow(game, FIRST, 2) };
    const { game, rules } = takeLastTile(options);
    expect(game.rule).toMatchObject({ id: RULE_ID.CHOOSE_SEAL, player: FIRST });
    playAll(rules, takeSealMove(rules, game, LANDSCAPE.MOUNTAIN));
    expect(game.rule).toMatchObject({ id: RULE_ID.END_OF_TURN, player: FIRST });
  });
});

describe('MOUNTAIN_SEAL: the choice', () => {
  it.each([
    [WHEEL.SMALL, FIRST],
    [WHEEL.LARGE, SECOND]
  ])('offers the 2 arrow tiles of the refilled wheel %i, and passing, to the owner %i only', (wheel, owner) => {
    const { game, rules } = takeLastTile({ wheel, owner });
    const arrows = [notchIndex(game, wheel, 0), notchIndex(game, wheel, lastNotch(wheel))];
    const moves = itemMoves(rules, owner);
    expect(moves.map((move) => move.itemIndex).sort()).toEqual([...arrows].sort());
    for (const move of moves) expect(move.location).toMatchObject({ type: LOCATION_TYPE.ON_SEAL, parent: sealIndex(game, LANDSCAPE.MOUNTAIN) });
    expect(customMoves(rules, owner)).toEqual([PASS]);
    const other = owner === FIRST ? SECOND : FIRST;
    expect(rules.getLegalMoves(other)).toEqual([]);
  });

  it('reserves a tile on the Seal and resumes the turn of the Artist who refilled', () => {
    const { game, rules } = takeLastTile({ owner: SECOND });
    const arrow = notchIndex(game, WHEEL.SMALL, 0);
    playAll(rules, reserveMove(rules, game, WHEEL.SMALL, 0));
    expect(tiles(game)[arrow].location).toMatchObject({ type: LOCATION_TYPE.ON_SEAL, parent: sealIndex(game, LANDSCAPE.MOUNTAIN) });
    expect(game.rule).toMatchObject({ id: RULE_ID.END_OF_TURN, player: FIRST });
  });

  it('can be declined: the turn resumes, the Seal stays with its owner', () => {
    const { game, rules } = takeLastTile({ owner: SECOND });
    playAll(rules, PASS);
    expect(game.rule).toMatchObject({ id: RULE_ID.END_OF_TURN, player: FIRST });
    expect(sealLocation(game, LANDSCAPE.MOUNTAIN)).toMatchObject({ type: LOCATION_TYPE.PLAYER_SEALS, player: SECOND });
  });

  it.each([
    ['passes', (rules: ToriiValleyRules) => playAll(rules, PASS)],
    ['reserves', (rules: ToriiValleyRules) => playAll(rules, reserveMove(rules, rules.game, WHEEL.SMALL, 6))]
  ])('resumes with CHOOSE_SEAL when the owner %s and a Seal row is pending', (_name, answer) => {
    const options = { owner: SECOND, id: LANDSCAPE_TILE.WATER, space: { x: 2, y: 2 }, prepare: (game: Game) => prepareSealRow(game, FIRST, 2) };
    const { game, rules } = takeLastTile(options);
    expect(game.rule).toMatchObject({ id: RULE_ID.MOUNTAIN_SEAL, player: SECOND });
    answer(rules);
    expect(game.rule).toMatchObject({ id: RULE_ID.CHOOSE_SEAL, player: FIRST });
  });
});
