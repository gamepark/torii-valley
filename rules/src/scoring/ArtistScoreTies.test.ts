import { rankPlayers } from '@gamepark/rules-api';
import { describe, expect, it } from 'vitest';
import { LANDSCAPE_TILE } from '../material/LandscapeTile';
import { createScoringGame, giveBrush, paint, PLAYERS } from '../testing/ScoringTestGame';
import { Game } from '../testing/TestGame';
import { ToriiValleyRules } from '../ToriiValleyRules';
import { ArtistScore } from './ArtistScore';
import { TIE_BREAKER } from './TieBreaker';

const [BLUE, GREEN, ORANGE] = PLAYERS;
/** 2 red Torii side by side: no set and no group, so no point */
const sameColors = (game: Game, player: typeof BLUE) => paint(game, player, '0,1 1,1', LANDSCAPE_TILE.MOUNTAIN_RED_TORII);
/** A Cherry Blossom: 2 points with the card A */
const cherry = (game: Game, player: typeof BLUE) => paint(game, player, '3,1', LANDSCAPE_TILE.CHERRY);

const outcome = (game: Game) => {
  const rules = new ToriiValleyRules(game);
  return {
    scores: [rules.getScore(BLUE), rules.getScore(GREEN)],
    rank: Math.sign(rankPlayers(rules, BLUE, GREEN)),
    deciding: new ArtistScore(game).decidingTieBreaker
  };
};

describe('ArtistScore: ties', () => {
  it('gives the number of Torii, then the Paintbrush, then nothing', () => {
    const game = createScoringGame();
    sameColors(game, BLUE);
    giveBrush(game, GREEN);
    const score = new ArtistScore(game);
    expect([score.getTieBreaker(TIE_BREAKER.TORII, BLUE), score.getTieBreaker(TIE_BREAKER.TORII, GREEN)]).toEqual([2, 0]);
    expect(score.getTieBreaker(TIE_BREAKER.PAINTBRUSH, GREEN)).toBeGreaterThan(score.getTieBreaker(TIE_BREAKER.PAINTBRUSH, BLUE)!);
    expect(score.getTieBreaker(TIE_BREAKER.PAINTBRUSH + 1, BLUE)).toBeUndefined();
  });

  it('is settled by the most Torii', () => {
    const game = createScoringGame();
    sameColors(game, BLUE);
    expect(outcome(game)).toEqual({ scores: [0, 0], rank: -1, deciding: TIE_BREAKER.TORII });
  });

  it('is settled by the Paintbrush when the Torii are equal', () => {
    const game = createScoringGame();
    giveBrush(game, BLUE);
    cherry(game, GREEN);
    expect(outcome(game)).toEqual({ scores: [2, 2], rank: -1, deciding: TIE_BREAKER.PAINTBRUSH });
  });

  it('is shared when nothing settles it', () => {
    expect(outcome(createScoringGame())).toEqual({ scores: [0, 0], rank: 0, deciding: undefined });
  });

  it('has no tie-breaker without a tie, even with more Torii on the losing side', () => {
    const game = createScoringGame();
    cherry(game, BLUE);
    sameColors(game, GREEN);
    expect(outcome(game)).toEqual({ scores: [2, 0], rank: -1, deciding: undefined });
  });

  it('has no tie-breaker when the tie is behind the winner', () => {
    const game = createScoringGame(3);
    cherry(game, BLUE);
    sameColors(game, GREEN);
    expect(new ArtistScore(game).decidingTieBreaker).toBeUndefined();
  });

  it('is settled by the Paintbrush among 3 tied Artists, 2 of them with the most Torii', () => {
    const game = createScoringGame(3);
    sameColors(game, BLUE);
    giveBrush(game, BLUE);
    sameColors(game, GREEN);
    cherry(game, GREEN);
    cherry(game, ORANGE);
    const rules = new ToriiValleyRules(game);
    expect(PLAYERS.slice(0, 3).map((player) => rules.getScore(player))).toEqual([2, 2, 2]);
    expect(rankPlayers(rules, BLUE, GREEN)).toBeLessThan(0);
    expect(rankPlayers(rules, GREEN, ORANGE)).toBeLessThan(0);
    expect(new ArtistScore(game).decidingTieBreaker).toBe(TIE_BREAKER.PAINTBRUSH);
  });
});
