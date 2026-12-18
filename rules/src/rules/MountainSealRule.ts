import { CustomMove, isCustomMoveType, isMoveItemType, ItemMove, MaterialMove, PlayerTurnRule } from '@gamepark/rules-api';
import { LANDSCAPE } from '../material/Landscape';
import { LOCATION_TYPE } from '../material/LocationType';
import { MATERIAL_TYPE } from '../material/MaterialType';
import { getArrowNotches, WHEEL } from '../material/Wheel';
import { PLAYER_COLOR } from '../PlayerColor';
import { AvailableTiles } from './AvailableTiles';
import { CUSTOM_MOVE_TYPE } from './CustomMoveType';
import { MEMORY } from './Memory';
import { RULE_ID } from './RuleId';
import { TurnFlow } from './TurnFlow';

/**
 * After a wheel is refilled, the owner of the Mountain Seal reserves one of its 2 arrow tiles on the Seal, or passes,
 * even during the turn of another Artist (rulebook page 7, Damien's ruling: open question 5 of
 * docs/specs/01-turn-and-rule-ids.md). Then the turn of the Artist who refilled the wheel resumes.
 */
export class MountainSealRule extends PlayerTurnRule<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE, RULE_ID> {
  public getPlayerMoves(): MaterialMove<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE, RULE_ID>[] {
    const wheel = this.remind<WHEEL>(MEMORY.EMPTIED_WHEEL);
    const arrows = getArrowNotches(wheel);
    const seal = this.material(MATERIAL_TYPE.SEAL).id(LANDSCAPE.MOUNTAIN).getIndex();
    return [
      ...new AvailableTiles(this.game)
        .notchTiles(wheel)
        .location((location) => arrows.includes(location.x!))
        .moveItems({ type: LOCATION_TYPE.ON_SEAL, parent: seal }),
      this.customMove(CUSTOM_MOVE_TYPE.PASS)
    ];
  }

  public afterItemMove(move: ItemMove<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE>): MaterialMove<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE, RULE_ID>[] {
    return isMoveItemType(MATERIAL_TYPE.LANDSCAPE_TILE)(move) && move.location.type === LOCATION_TYPE.ON_SEAL ? this._resumeTurn() : [];
  }

  public onCustomMove(move: CustomMove): MaterialMove<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE, RULE_ID>[] {
    return isCustomMoveType(CUSTOM_MOVE_TYPE.PASS)(move) ? this._resumeTurn() : [];
  }

  private _resumeTurn(): MaterialMove<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE, RULE_ID>[] {
    const turnArtist = this.remind<PLAYER_COLOR>(MEMORY.TURN_ARTIST);
    this.forget(MEMORY.TURN_ARTIST);
    this.forget(MEMORY.EMPTIED_WHEEL);
    return new TurnFlow(this.game).continueTurn(turnArtist);
  }
}
