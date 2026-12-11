import { LocationType } from '@gamepark/torii-valley/material/LocationType'
import { MaterialType } from '@gamepark/torii-valley/material/MaterialType'
import { PlayerColor } from '@gamepark/torii-valley/PlayerColor'
import { ItemContext, Locator } from '@gamepark/react-game'
import { MaterialItem } from '@gamepark/rules-api'
import { paintBoardScale } from './TableLayout'

/**
 * The places of a player's area: what lies on or beside the board of another player is drawn smaller, like that board.
 */
export abstract class PlayerAreaLocator extends Locator<PlayerColor, MaterialType, LocationType> {
  placeItem(item: MaterialItem<PlayerColor, LocationType>, context: ItemContext<PlayerColor, MaterialType, LocationType>) {
    const scale = paintBoardScale(item.location.player!, context.rules.players, context.player)
    return scale === 1 ? super.placeItem(item, context) : [...super.placeItem(item, context), `scale(${scale})`]
  }
}
