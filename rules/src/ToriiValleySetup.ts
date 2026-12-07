import { MaterialGameSetup } from '@gamepark/rules-api'
import { ToriiValleyOptions } from './ToriiValleyOptions'
import { ToriiValleyRules } from './ToriiValleyRules'
import { LocationType } from './material/LocationType'
import { MaterialType } from './material/MaterialType'
import { PlayerColor } from './PlayerColor'
import { RuleId } from './rules/RuleId'

/**
 * This class creates a new Game based on the game options
 */
export class ToriiValleySetup extends MaterialGameSetup<PlayerColor, MaterialType, LocationType, ToriiValleyOptions> {
  Rules = ToriiValleyRules

  setupMaterial(_options: ToriiValleyOptions) {
    // TODO
  }

  start() {
    this.startPlayerTurn(RuleId.TheFirstStep, this.players[0])
  }
}
