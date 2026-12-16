import { CustomMove, MaterialGame, MoveKind } from '@gamepark/rules-api';
import { describe, expect, it } from 'vitest';
import { LOCATION_TYPE } from '../material/LocationType';
import { MATERIAL_TYPE } from '../material/MaterialType';
import { PLAYER_COLOR } from '../PlayerColor';
import { ToriiValleyRules } from '../ToriiValleyRules';
import { ToriiValleySetup } from '../ToriiValleySetup';
import { CUSTOM_MOVE_TYPE } from './CustomMoveType';
import { RULE_ID } from './RuleId';

type Game = MaterialGame<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE, RULE_ID>;

const PLAYERS = [PLAYER_COLOR.BLUE, PLAYER_COLOR.GREEN, PLAYER_COLOR.ORANGE];
const END_TURN: CustomMove = { kind: MoveKind.CustomMove, type: CUSTOM_MOVE_TYPE.END_TURN };

/** A game at the end of the turn of `player`, the first player being BLUE; `topRowOwner` has a tile on row 8 */
const createGame = (player: PLAYER_COLOR, topRowOwner?: PLAYER_COLOR): Game => {
  const game = new ToriiValleySetup().setup({ players: PLAYERS.map((id) => ({ id })) });
  game.rule = { id: RULE_ID.END_OF_TURN, player };
  if (topRowOwner !== undefined) {
    const bagIndex = game.items[MATERIAL_TYPE.LANDSCAPE_TILE]!.findIndex(({ location }) => location.type === LOCATION_TYPE.BAG);
    game.items[MATERIAL_TYPE.LANDSCAPE_TILE]![bagIndex].location = { type: LOCATION_TYPE.PAINT_BOARD_SPACE, player: topRowOwner, x: 1, y: 8 };
  }
  return game;
};
const playAll = (rules: ToriiValleyRules) => {
  const pending = [...rules.play(END_TURN)];
  while (pending.length) pending.unshift(...rules.play(pending.shift()!));
};

describe('EndOfTurnRule', () => {
  it('has a single legal move for the active player: end the turn', () => {
    const rules = new ToriiValleyRules(createGame(PLAYER_COLOR.BLUE));
    expect(rules.getLegalMoves(PLAYER_COLOR.BLUE)).toEqual([END_TURN]);
  });

  it('starts the turn of the next player, clockwise', () => {
    const game = createGame(PLAYER_COLOR.BLUE);
    playAll(new ToriiValleyRules(game));
    expect(game.rule).toMatchObject({ id: RULE_ID.PLACE_TILE, player: PLAYER_COLOR.GREEN });
  });

  it('goes round the table from the last player to the first', () => {
    const game = createGame(PLAYER_COLOR.ORANGE);
    playAll(new ToriiValleyRules(game));
    expect(game.rule).toMatchObject({ id: RULE_ID.PLACE_TILE, player: PLAYER_COLOR.BLUE });
  });

  it('ends the game at once when the player before the first player ends their turn with a tile on the top row', () => {
    const game = createGame(PLAYER_COLOR.ORANGE, PLAYER_COLOR.ORANGE);
    const rules = new ToriiValleyRules(game);
    playAll(rules);
    expect(rules.isOver()).toBe(true);
  });

  it('ends the game when the tile on the top row belongs to another player', () => {
    const game = createGame(PLAYER_COLOR.ORANGE, PLAYER_COLOR.GREEN);
    const rules = new ToriiValleyRules(game);
    playAll(rules);
    expect(rules.isOver()).toBe(true);
  });

  it('lets the round finish when the next player is not the first player', () => {
    const game = createGame(PLAYER_COLOR.BLUE, PLAYER_COLOR.BLUE);
    const rules = new ToriiValleyRules(game);
    playAll(rules);
    expect(rules.isOver()).toBe(false);
    expect(game.rule).toMatchObject({ id: RULE_ID.PLACE_TILE, player: PLAYER_COLOR.GREEN });
  });

  it('does not end the game without a tile on the top row, even before the first player', () => {
    const game = createGame(PLAYER_COLOR.ORANGE);
    const rules = new ToriiValleyRules(game);
    playAll(rules);
    expect(rules.isOver()).toBe(false);
    expect(game.rule).toMatchObject({ id: RULE_ID.PLACE_TILE, player: PLAYER_COLOR.BLUE });
  });

  it('does not end the game for a tile below the top row', () => {
    const game = createGame(PLAYER_COLOR.ORANGE, PLAYER_COLOR.ORANGE);
    game.items[MATERIAL_TYPE.LANDSCAPE_TILE]!.find(({ location }) => location.y === 8)!.location.y = 7;
    const rules = new ToriiValleyRules(game);
    playAll(rules);
    expect(rules.isOver()).toBe(false);
  });
});
