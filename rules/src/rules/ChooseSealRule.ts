import { CustomMove, isCustomMoveType, isMoveItemType, ItemMove, MaterialMove, PlayerTurnRule } from '@gamepark/rules-api';
import { LOCATION_TYPE } from '../material/LocationType';
import { MATERIAL_TYPE } from '../material/MaterialType';
import { PLAYER_COLOR } from '../PlayerColor';
import { CUSTOM_MOVE_TYPE } from './CustomMoveType';
import { MEMORY } from './Memory';
import { RULE_ID } from './RuleId';
import { Seals } from './Seals';

/**
 * The Artist who completed a Seal row with 3 different Landscapes takes a Seal of one of them, or passes, even when only
 * one Seal fits; passing is final (rulebook page 6, Damien's ruling: open question 2 of docs/specs/01-turn-and-rule-ids.md)
 */
export class ChooseSealRule extends PlayerTurnRule<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE, RULE_ID> {
  public getPlayerMoves(): MaterialMove<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE, RULE_ID>[] {
    const row = this.remind<number>(MEMORY.SEAL_ROW);
    return [
      ...new Seals(this.game).fitting(this.player, row).moveItems({ type: LOCATION_TYPE.PLAYER_SEALS, player: this.player }),
      this.customMove(CUSTOM_MOVE_TYPE.PASS)
    ];
  }

  public afterItemMove(move: ItemMove<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE>): MaterialMove<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE, RULE_ID>[] {
    return isMoveItemType(MATERIAL_TYPE.SEAL)(move) ? this._endTurn() : [];
  }

  public onCustomMove(move: CustomMove): MaterialMove<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE, RULE_ID>[] {
    return isCustomMoveType(CUSTOM_MOVE_TYPE.PASS)(move) ? this._endTurn() : [];
  }

  private _endTurn(): MaterialMove<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE, RULE_ID>[] {
    this.forget(MEMORY.SEAL_ROW);
    return [this.startRule(RULE_ID.END_OF_TURN)];
  }
}
