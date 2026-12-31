import { describe, expect, it } from 'vitest';
import { LANDSCAPE } from '../material/Landscape';
import { WHEEL } from '../material/Wheel';
import { ToriiValleyRules } from '../ToriiValleyRules';
import { RULE_ID } from './RuleId';
import { createGame, FIRST, Game, notchIndex, playAll, SECOND } from '../testing/TestGame';
import {
  sealUseMoves,
  fillRows,
  fillSpaces,
  giveSeal,
  offeredSpaces,
  placeMove,
  returnSealMove,
  sealLocation,
  SEAL_SUPPLY,
  useSealMove
} from '../testing/SealTestGame';
import { LOCATION_TYPE } from '../material/LocationType';

const ROW_ONE = [0, 1, 2, 3].map((x) => ({ x, y: 1 }));
const offered = (game: Game) => offeredSpaces(new ToriiValleyRules(game));
/** The Bamboo Seal given to `owner`, then turned on by the active Artist (FIRST) */
const withBamboo = (prepare: (game: Game) => void, owner = FIRST) => {
  const game = createGame();
  prepare(game);
  giveSeal(game, LANDSCAPE.BAMBOO, owner);
  playAll(new ToriiValleyRules(game), useSealMove(game, LANDSCAPE.BAMBOO));
  return game;
};
const place = (game: Game, x: number, y: number) => {
  const rules = new ToriiValleyRules(game);
  playAll(rules, placeMove(rules, notchIndex(game, WHEEL.LARGE, 0), FIRST, { x, y }));
};

describe('The Bamboo Seal: open spaces', () => {
  it('opens the spaces with one support missing over a single tile of row 1: (0,2), and the edge (0,3) on the side and (0,1)', () => {
    const game = withBamboo((prepared) => fillSpaces(prepared, FIRST, [{ x: 0, y: 1 }]));
    expect(offered(game)).toEqual(new Set(['1,1', '2,1', '3,1', '0,2', '0,3']));
  });

  it('opens nothing more on an empty board: both supports are missing', () => {
    expect(offered(withBamboo(() => {}))).toEqual(new Set(ROW_ONE.map(({ x, y }) => `${x},${y}`)));
  });

  it('does not open a space with both supports missing', () => {
    const game = withBamboo((prepared) => fillSpaces(prepared, FIRST, [{ x: 0, y: 1 }]));
    expect(offered(game).has('1,2')).toBe(false);
    expect(offered(game).has('2,2')).toBe(false);
  });

  it('opens an edge space over a hole left 2 rows below (rulebook page 5, note)', () => {
    const prepare = (game: Game) => {
      fillSpaces(
        game,
        FIRST,
        [1, 2, 3].map((x) => ({ x, y: 1 }))
      );
      fillSpaces(
        game,
        FIRST,
        [0, 1, 2].map((x) => ({ x, y: 2 }))
      );
    };
    expect(offered(withBamboo(prepare)).has('0,3')).toBe(true);
    const plain = createGame();
    prepare(plain);
    expect(offered(plain).has('0,3')).toBe(false);
  });

  it('never opens the top row with a missing support', () => {
    const prepare = (game: Game) => {
      fillRows(game, FIRST, 6);
      fillSpaces(game, FIRST, [{ x: 0, y: 7 }]);
    };
    const spaces = offered(withBamboo(prepare));
    expect(spaces.has('1,7')).toBe(true);
    expect([...spaces].filter((space) => space.endsWith(',8'))).toEqual([]);
  });

  it('opens the top row when both supports are present, as without the Seal', () => {
    const spaces = offered(withBamboo((prepared) => fillRows(prepared, FIRST, 7)));
    expect([...spaces].filter((space) => space.endsWith(',8')).length).toBeGreaterThan(0);
  });

  it('is not offered to an Artist who does not own it', () => {
    const game = withBamboo((prepared) => fillSpaces(prepared, FIRST, [{ x: 0, y: 1 }]), SECOND);
    expect(offered(game).has('0,2')).toBe(false);
  });
});

describe('The Bamboo Seal: "Use"', () => {
  const owning = (prepare: (game: Game) => void) => {
    const game = createGame();
    prepare(game);
    giveSeal(game, LANDSCAPE.BAMBOO);
    return game;
  };
  const oneTile = (game: Game) => fillSpaces(game, FIRST, [{ x: 0, y: 1 }]);

  it('opens no space with a missing support until the Artist presses "Use"', () => {
    const game = owning(oneTile);
    expect(offered(game).has('0,2')).toBe(false);
    expect(sealUseMoves(new ToriiValleyRules(game))).toEqual([useSealMove(game, LANDSCAPE.BAMBOO)]);
  });

  it('is not offered when it would open no space', () => {
    expect(sealUseMoves(new ToriiValleyRules(owning(() => {})))).toEqual([]);
  });

  it('is offered once: after "Use", it is gone', () => {
    expect(sealUseMoves(new ToriiValleyRules(withBamboo(oneTile)))).toEqual([]);
  });
});

describe('The Bamboo Seal: use', () => {
  const prepare = (game: Game) => fillSpaces(game, FIRST, [{ x: 0, y: 1 }]);

  it('goes back to the supply when a tile is placed on a space with a missing support', () => {
    const game = withBamboo(prepare);
    place(game, 0, 2);
    expect(sealLocation(game, LANDSCAPE.BAMBOO)).toEqual(SEAL_SUPPLY);
    expect(game.rule).toMatchObject({ id: RULE_ID.END_OF_TURN, player: FIRST });
  });

  it('is kept when a tile is placed on a normal space', () => {
    const game = withBamboo(prepare);
    place(game, 1, 1);
    expect(sealLocation(game, LANDSCAPE.BAMBOO)).toMatchObject({ type: LOCATION_TYPE.PLAYER_SEALS, player: FIRST });
  });
});

describe('The Bamboo Seal with the Village Seal', () => {
  it('can be turned on to place a drawn tile on a space with a missing support', () => {
    const game = createGame();
    game.rule = { id: RULE_ID.PLACE_TILE, player: FIRST };
    fillSpaces(game, FIRST, [{ x: 0, y: 1 }]);
    giveSeal(game, LANDSCAPE.VILLAGE);
    giveSeal(game, LANDSCAPE.BAMBOO);
    const rules = new ToriiValleyRules(game);
    playAll(rules, returnSealMove(rules, game, LANDSCAPE.VILLAGE));
    expect(game.rule).toMatchObject({ id: RULE_ID.VILLAGE_SEAL });
    expect(offered(game).has('0,2')).toBe(false);
    expect(sealUseMoves(rules)).toEqual([useSealMove(game, LANDSCAPE.BAMBOO)]);
    playAll(rules, useSealMove(game, LANDSCAPE.BAMBOO));
    expect(offered(game).has('0,2')).toBe(true);
  });
});
