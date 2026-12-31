import { getEnumValues, getNeighbors, MaterialRulesPart } from '@gamepark/rules-api';
import { sumBy } from 'es-toolkit';
import { LANDSCAPE } from '../material/Landscape';
import { getLandscape, getTorii, LANDSCAPE_TILE } from '../material/LandscapeTile';
import { LOCATION_TYPE } from '../material/LocationType';
import { MATERIAL_TYPE } from '../material/MaterialType';
import { OBJECTIVE_CARD } from '../material/ObjectiveCard';
import { PARCHMENT } from '../material/Parchment';
import { TORII_COLOR, TORII_COLORS } from '../material/ToriiColor';
import { getToriiScore } from '../material/ToriiScore';
import { PLAYER_COLOR } from '../PlayerColor';
import { AvailableTiles } from '../rules/AvailableTiles';
import { getObjectiveScore } from './ObjectiveScore';
import { PaintBoard } from './PaintBoard';
import { OBJECTIVE_LINES, SCORE_LINE } from './ScoreLine';
import { TIE_BREAKER } from './TieBreaker';

const PAINTBRUSH_POINTS = 2;

/** The score of each Artist, computed from the state of the game (docs/specs/02-end-and-scoring.md) */
export class ArtistScore extends MaterialRulesPart<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE> {
  public getPoints(player: PLAYER_COLOR, line: SCORE_LINE): number {
    switch (line) {
      case SCORE_LINE.TOKENS:
        return this._getTokenPoints(player);
      case SCORE_LINE.TORII:
        return getToriiScore(this.getToriiCounts(player));
      case SCORE_LINE.TOTAL:
        return this._getObjectivePoints(player) + this.getPoints(player, SCORE_LINE.TOKENS) + this.getPoints(player, SCORE_LINE.TORII);
      default:
        return this._getLandscapePoints(player, OBJECTIVE_LINES[line]);
    }
  }

  /** The Torii of the tiles on the board of an Artist, by color */
  public getToriiCounts(player: PLAYER_COLOR): Record<TORII_COLOR, number> {
    const torii = this._getBoardTiles(player).map(({ id }) => getTorii(id));
    return Object.fromEntries(TORII_COLORS.map((color) => [color, torii.filter((other) => other === color).length])) as Record<TORII_COLOR, number>;
  }

  /** The value compared for a tie-breaker, undefined after the last one */
  public getTieBreaker(tieBreaker: number, player: PLAYER_COLOR): number | undefined {
    switch (tieBreaker) {
      case TIE_BREAKER.TORII:
        return sumBy(Object.values(this.getToriiCounts(player)), (count) => count);
      case TIE_BREAKER.PAINTBRUSH:
        return this._ownsPaintbrush(player) ? 1 : 0;
      default:
        return undefined;
    }
  }

  /** What gives the victory to a single Artist among those tied on points; undefined without a tie, or if they share the victory */
  public get decidingTieBreaker(): TIE_BREAKER | undefined {
    let tied = this._keepBest(this.game.players, (player) => this.getPoints(player, SCORE_LINE.TOTAL));
    if (tied.length === 1) return undefined;
    for (const tieBreaker of getEnumValues(TIE_BREAKER)) {
      tied = this._keepBest(tied, (player) => this.getTieBreaker(tieBreaker, player)!);
      if (tied.length === 1) return tieBreaker;
    }
    return undefined;
  }

  private _keepBest(players: PLAYER_COLOR[], getValue: (player: PLAYER_COLOR) => number): PLAYER_COLOR[] {
    const best = Math.max(...players.map(getValue));
    return players.filter((player) => getValue(player) === best);
  }

  private _getTokenPoints(player: PLAYER_COLOR): number {
    const parchments = this.material(MATERIAL_TYPE.PARCHMENT).location(LOCATION_TYPE.PLAYER_PARCHMENT).player(player).getItems<PARCHMENT>();
    return sumBy(parchments, ({ id }) => id) + (this._ownsPaintbrush(player) ? PAINTBRUSH_POINTS : 0);
  }

  private _ownsPaintbrush(player: PLAYER_COLOR): boolean {
    return new AvailableTiles(this.game).ownsPaintbrush(player);
  }

  private _getObjectivePoints(player: PLAYER_COLOR): number {
    return sumBy(Object.values(OBJECTIVE_LINES), (landscape) => this._getLandscapePoints(player, landscape));
  }

  private _getLandscapePoints(player: PLAYER_COLOR, landscape: LANDSCAPE): number {
    const card = this.material(MATERIAL_TYPE.OBJECTIVE_CARD).location(LOCATION_TYPE.OBJECTIVES).locationId(landscape).getItem<OBJECTIVE_CARD>()!;
    // At 2 players, the only opponent is returned once
    const neighbours = getNeighbors(player, this.game.players).map((neighbour) => this._getBoard(neighbour));
    return getObjectiveScore(card.id, this._getBoard(player), neighbours);
  }

  private _getBoard(player: PLAYER_COLOR): PaintBoard {
    return new PaintBoard(this._getBoardTiles(player).map(({ id, location }) => ({ x: location.x!, y: location.y!, landscape: getLandscape(id) })));
  }

  /** Only the tiles placed on the board score: not those drawn with a Seal, nor the one reserved on the Mountain Seal */
  private _getBoardTiles(player: PLAYER_COLOR) {
    return this.material(MATERIAL_TYPE.LANDSCAPE_TILE).location(LOCATION_TYPE.PAINT_BOARD_SPACE).player(player).getItems<LANDSCAPE_TILE>();
  }
}
