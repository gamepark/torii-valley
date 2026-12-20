import { MaterialMove, MaterialRulesPart } from '@gamepark/rules-api';
import { LANDSCAPE } from '../material/Landscape';
import { LOCATION_TYPE } from '../material/LocationType';
import { MATERIAL_TYPE } from '../material/MaterialType';
import { PLAYER_COLOR } from '../PlayerColor';
import { RULE_ID } from './RuleId';
import { Seals } from './Seals';

type Move = MaterialMove<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE, RULE_ID>;

/**
 * The Water and Bamboo Seals act only once the Artist presses "Use" on them (Damien's ruling after a playtest): until then,
 * their swaps and their spaces with a missing support are not offered. "Use" rotates the Seal, so that every Artist sees
 * it is turned on, until the Artist's tile is placed.
 */
export class SealActivation extends MaterialRulesPart<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE, RULE_ID> {
  public isActive(player: PLAYER_COLOR, landscape: LANDSCAPE): boolean {
    return new Seals(this.game).owned(player, landscape).rotation(true).length > 0;
  }

  /** The "Use" moves of the Seals among `usable` that the Artist owns and has not turned on yet */
  public useMoves(player: PLAYER_COLOR, usable: LANDSCAPE[]): Move[] {
    const seals = new Seals(this.game);
    return usable.flatMap((landscape) => {
      const seal = seals.owned(player, landscape);
      return seal.length && !this.isActive(player, landscape) ? [seal.rotateItem(true)] : [];
    });
  }

  /** Once the tile is placed, the Seals turned on stand straight again: a Seal not used is kept for a later turn */
  public clear(player: PLAYER_COLOR): Move[] {
    return this.material(MATERIAL_TYPE.SEAL)
      .location(LOCATION_TYPE.PLAYER_SEALS)
      .player(player)
      .rotation(true)
      .getIndexes()
      .map((index) => this.material(MATERIAL_TYPE.SEAL).index(index).rotateItem(undefined));
  }
}
