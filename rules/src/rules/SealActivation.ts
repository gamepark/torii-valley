import { CustomMove, isCustomMoveType, MaterialMove, MaterialRulesPart } from '@gamepark/rules-api';
import { LANDSCAPE } from '../material/Landscape';
import { LOCATION_TYPE } from '../material/LocationType';
import { MATERIAL_TYPE } from '../material/MaterialType';
import { PLAYER_COLOR } from '../PlayerColor';
import { CUSTOM_MOVE_TYPE } from './CustomMoveType';
import { MEMORY } from './Memory';
import { RULE_ID } from './RuleId';
import { Seals } from './Seals';

/**
 * The Water and Bamboo Seals act only once the Artist presses "Use" on them (Damien's ruling after a playtest): until then,
 * their swaps and their spaces with a missing support are not offered. The choice holds until the Artist's tile is placed.
 */
export class SealActivation extends MaterialRulesPart<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE, RULE_ID> {
  public isActive(player: PLAYER_COLOR, landscape: LANDSCAPE): boolean {
    return this._active(player).includes(landscape) && new Seals(this.game).owns(player, landscape);
  }

  /** The "Use" moves of the Seals among `usable` that the Artist owns and has not turned on yet */
  public useMoves(player: PLAYER_COLOR, usable: LANDSCAPE[]): MaterialMove<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE, RULE_ID>[] {
    const seals = new Seals(this.game);
    return usable
      .filter((landscape) => seals.owns(player, landscape) && !this.isActive(player, landscape))
      .map((landscape) => this.customMove(CUSTOM_MOVE_TYPE.USE_SEAL, landscape));
  }

  /** Turns on the Seal named by a "Use" move, and ignores any other custom move. Returns no move: the rule offers the Seal's moves in getPlayerMoves. */
  public useSeal(player: PLAYER_COLOR, move: CustomMove): MaterialMove<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE, RULE_ID>[] {
    if (isCustomMoveType(CUSTOM_MOVE_TYPE.USE_SEAL)(move)) this.activate(player, move.data);
    return [];
  }

  public activate(player: PLAYER_COLOR, landscape: LANDSCAPE): void {
    this.memorize(MEMORY.ACTIVE_SEALS, [...this._active(player), landscape], player);
  }

  /** Once the tile is placed, the Seals turned on are off again: a Seal not used is kept for a later turn */
  public clear(player: PLAYER_COLOR): void {
    this.forget(MEMORY.ACTIVE_SEALS, player);
  }

  private _active(player: PLAYER_COLOR): LANDSCAPE[] {
    return this.remind<LANDSCAPE[] | undefined>(MEMORY.ACTIVE_SEALS, player) ?? [];
  }
}
