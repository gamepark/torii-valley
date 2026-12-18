import { MaterialMove, MaterialRulesPart } from '@gamepark/rules-api';
import { LANDSCAPE } from '../material/Landscape';
import { LOCATION_TYPE } from '../material/LocationType';
import { MATERIAL_TYPE } from '../material/MaterialType';
import { WHEEL, WHEEL_NOTCHES } from '../material/Wheel';
import { PLAYER_COLOR } from '../PlayerColor';
import { MEMORY } from './Memory';
import { RULE_ID } from './RuleId';
import { Seals } from './Seals';

type Move = MaterialMove<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE, RULE_ID>;

/** What follows a placement, until the end of the turn (docs/specs/01-turn-and-rule-ids.md, steps 6 and 7) */
export class TurnFlow extends MaterialRulesPart<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE, RULE_ID> {
  /** Step 6: the emptied wheel is refilled from the bag, one tile per notch, from notch 0 (an arrow) clockwise (rulebook page 4) */
  public refill(wheel: WHEEL, player: PLAYER_COLOR): Move[] {
    const bag = this.material(MATERIAL_TYPE.LANDSCAPE_TILE).location(LOCATION_TYPE.BAG);
    const refill = bag
      .getIndexes()
      .slice(0, WHEEL_NOTCHES[wheel])
      .map((index, x) => bag.index(index).moveItem({ type: LOCATION_TYPE.WHEEL_NOTCH, id: wheel, x }));
    return [...refill, ...this._afterRefill(player, refill.length > 0)];
  }

  /**
   * Then: the owner of the Mountain Seal with no tile on it may reserve one, even during the turn of
   * another Artist, whose turn then resumes. With nothing refilled (empty bag), there is nothing to reserve.
   */
  private _afterRefill(player: PLAYER_COLOR, refilled: boolean): Move[] {
    const seals = new Seals(this.game);
    const owner = seals.ownerOf(LANDSCAPE.MOUNTAIN);
    if (!refilled || owner === undefined || seals.reservedTile.length > 0) {
      this.forget(MEMORY.EMPTIED_WHEEL);
      return this.continueTurn(player);
    }
    this.memorize(MEMORY.TURN_ARTIST, player);
    return [this.startPlayerTurn(RULE_ID.MOUNTAIN_SEAL, owner)];
  }

  /** Step 7: the Artist chooses a Seal if they completed a Seal row and a fitting Seal is left, then ends their turn */
  public continueTurn(player: PLAYER_COLOR): Move[] {
    const row = this.remind<number | undefined>(MEMORY.SEAL_ROW);
    if (row != null && new Seals(this.game).fitting(player, row).length > 0) return [this.startPlayerTurn(RULE_ID.CHOOSE_SEAL, player)];
    this.forget(MEMORY.SEAL_ROW);
    return [this.startPlayerTurn(RULE_ID.END_OF_TURN, player)];
  }
}
