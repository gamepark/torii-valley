import { HiddenMaterialRules, hideItemId, MaterialGame, MaterialMove, PositiveSequenceStrategy, TimeLimit } from '@gamepark/rules-api'
import { LocationType } from './material/LocationType'
import { MaterialType } from './material/MaterialType'
import { PlayerColor } from './PlayerColor'
import { RuleId } from './rules/RuleId'
import { TheFirstStepRule } from './rules/TheFirstStepRule'

/**
 * This class implements the rules of the board game.
 * It must follow Game Park "Rules" API so that the Game Park server can enforce the rules.
 */
export class ToriiValleyRules
  extends HiddenMaterialRules<PlayerColor, MaterialType, LocationType>
  implements TimeLimit<MaterialGame<PlayerColor, MaterialType, LocationType>, MaterialMove<PlayerColor, MaterialType, LocationType>, PlayerColor>
{
  rules = {
    [RuleId.TheFirstStep]: TheFirstStepRule
  }

  locationsStrategies = {
    [MaterialType.Parchment]: {
      [LocationType.ParchmentStack]: new PositiveSequenceStrategy()
    },
    [MaterialType.Seal]: {
      [LocationType.PlayerSeals]: new PositiveSequenceStrategy()
    }
  }

  /** Nobody knows the tiles in the bag */
  hidingStrategies = {
    [MaterialType.LandscapeTile]: {
      [LocationType.Bag]: hideItemId
    }
  }

  giveTime(): number {
    return 60
  }
}
