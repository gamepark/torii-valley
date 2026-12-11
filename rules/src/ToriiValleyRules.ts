import { HiddenMaterialRules, hideItemId, MaterialGame, MaterialMove, PositiveSequenceStrategy, TimeLimit } from '@gamepark/rules-api';
import { LOCATION_TYPE } from './material/LocationType';
import { MATERIAL_TYPE } from './material/MaterialType';
import { PLAYER_COLOR } from './PlayerColor';
import { RULE_ID } from './rules/RuleId';
import { TheFirstStepRule } from './rules/TheFirstStepRule';

/** Seconds each player gets for each turn */
const TURN_TIME = 60;

/**
 * This class implements the rules of the board game.
 * It must follow Game Park "Rules" API so that the Game Park server can enforce the rules.
 */
export class ToriiValleyRules
  extends HiddenMaterialRules<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE>
  implements TimeLimit<MaterialGame<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE>, MaterialMove<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE>, PLAYER_COLOR>
{
  public rules = {
    [RULE_ID.THE_FIRST_STEP]: TheFirstStepRule
  };

  public locationsStrategies = {
    [MATERIAL_TYPE.PARCHMENT]: {
      [LOCATION_TYPE.PARCHMENT_STACK]: new PositiveSequenceStrategy()
    },
    [MATERIAL_TYPE.SEAL]: {
      [LOCATION_TYPE.PLAYER_SEALS]: new PositiveSequenceStrategy()
    }
  };

  /** Nobody knows the tiles in the bag */
  public hidingStrategies = {
    [MATERIAL_TYPE.LANDSCAPE_TILE]: {
      [LOCATION_TYPE.BAG]: hideItemId
    }
  };

  public giveTime(): number {
    return TURN_TIME;
  }
}
