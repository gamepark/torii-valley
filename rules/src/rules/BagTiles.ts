import { Material, MaterialMove, MaterialRulesPart } from '@gamepark/rules-api';
import { LOCATION_TYPE } from '../material/LocationType';
import { MATERIAL_TYPE } from '../material/MaterialType';
import { PLAYER_COLOR } from '../PlayerColor';
import { RULE_ID } from './RuleId';

type Move = MaterialMove<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE, RULE_ID>;

/** The Landscape tiles that go back to the bag, after the Village or the Cherry Seal */
export class BagTiles extends MaterialRulesPart<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE, RULE_ID> {
  /** The tiles go back to the bag, which is shuffled so that the next draw cannot be guessed */
  public returnAndShuffle(tiles: Material<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE>): Move[] {
    const bag = this.material(MATERIAL_TYPE.LANDSCAPE_TILE).location(LOCATION_TYPE.BAG);
    return [
      ...tiles.moveItems({ type: LOCATION_TYPE.BAG }),
      this.material(MATERIAL_TYPE.LANDSCAPE_TILE)
        .index([...bag.getIndexes(), ...tiles.getIndexes()])
        .shuffle()
    ];
  }
}
