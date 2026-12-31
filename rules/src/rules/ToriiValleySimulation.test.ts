import { getEnumValues, MaterialGame } from '@gamepark/rules-api';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { LANDSCAPE_TILE_COUNT } from '../material/LandscapeTile';
import { LOCATION_TYPE } from '../material/LocationType';
import { MATERIAL_TYPE } from '../material/MaterialType';
import { PLAYER_COLOR } from '../PlayerColor';
import { ArtistScore } from '../scoring/ArtistScore';
import { SCORE_LINE } from '../scoring/ScoreLine';
import { ToriiValleyRules } from '../ToriiValleyRules';
import { ToriiValleySetup } from '../ToriiValleySetup';
import { RULE_ID } from './RuleId';

type Game = MaterialGame<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE, RULE_ID>;

const PLAYER_COLORS = [PLAYER_COLOR.BLUE, PLAYER_COLOR.GREEN, PLAYER_COLOR.ORANGE, PLAYER_COLOR.PINK];
const TILE_TOTAL = 108;
const MAX_MOVES = 5000;
const SEEDS = [1, 2, 3];

/** Mulberry32: a small seeded random generator */
const seededRandom = (seed: number) => () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

const assertInvariants = (game: Game) => {
  const tiles = game.items[MATERIAL_TYPE.LANDSCAPE_TILE]!;
  expect(tiles).toHaveLength(TILE_TOTAL);
  const places = tiles
    .filter(({ location, quantity }) => quantity !== 0 && (location.type === LOCATION_TYPE.PAINT_BOARD_SPACE || location.type === LOCATION_TYPE.WHEEL_NOTCH))
    .map(({ location }) => `${location.type}/${location.player}/${location.id}/${location.x}/${location.y}`);
  expect(new Set(places).size).toBe(places.length);
};

/** At the end of a game, each score is a whole number of points, the sum of its lines */
const assertScores = (rules: ToriiValleyRules) => {
  const score = new ArtistScore(rules.game);
  const lines = getEnumValues(SCORE_LINE).filter((line) => line !== SCORE_LINE.TOTAL);
  for (const player of rules.game.players) {
    const points = lines.map((line) => score.getPoints(player, line));
    for (const value of points) expect(value).toBeGreaterThanOrEqual(0);
    const total = rules.getScore(player);
    expect(Number.isInteger(total)).toBe(true);
    expect(total).toBeGreaterThanOrEqual(0);
    expect(total).toBe(points.reduce((sum, value) => sum + value, 0));
  }
};

const simulate = (playerCount: number, seed: number) => {
  const random = seededRandom(seed);
  vi.spyOn(Math, 'random').mockImplementation(random);
  const players = PLAYER_COLORS.slice(0, playerCount);
  const game = new ToriiValleySetup().setup({ players: players.map((id) => ({ id })) });
  const rules = new ToriiValleyRules(game);
  let played = 0;
  while (!rules.isOver() && played < MAX_MOVES) {
    const player = rules.getActivePlayer()!;
    const moves = rules.getLegalMoves(player);
    expect(moves.length).toBeGreaterThan(0);
    const pending = [moves[Math.floor(random() * moves.length)]];
    while (pending.length) pending.unshift(...rules.play(rules.randomize(pending.shift()!)));
    assertInvariants(game);
    played++;
  }
  return { rules, played };
};

describe('Random full games (base turn)', () => {
  afterEach(() => vi.restoreAllMocks());

  it('has 108 Landscape tiles in the material', () => {
    expect(Object.values(LANDSCAPE_TILE_COUNT).reduce((sum, count) => sum + count, 0)).toBe(TILE_TOTAL);
  });

  for (const playerCount of [2, 3, 4]) {
    for (const seed of SEEDS) {
      it(`plays ${playerCount} players to the end, seed ${seed}`, () => {
        const { rules, played } = simulate(playerCount, seed);
        expect(rules.isOver()).toBe(true);
        expect(played).toBeLessThan(MAX_MOVES);
        assertScores(rules);
      });
    }
  }
});
