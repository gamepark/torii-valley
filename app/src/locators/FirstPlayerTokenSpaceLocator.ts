import { LocationType } from '@gamepark/torii-valley/material/LocationType'
import { MaterialType } from '@gamepark/torii-valley/material/MaterialType'
import { PlayerColor } from '@gamepark/torii-valley/PlayerColor'
import { ItemContext, Locator, MaterialContext } from '@gamepark/react-game'
import { Location, MaterialItem } from '@gamepark/rules-api'
import { firstPlayerTokenPosition, firstPlayerTokenScale } from './TableLayout'

/** The starting token, small, at the right end of the band of the first player, above the band */
class FirstPlayerTokenSpaceLocator extends Locator<PlayerColor, MaterialType, LocationType> {
  getCoordinates(location: Location<PlayerColor, LocationType>, { rules, player }: MaterialContext<PlayerColor, MaterialType, LocationType>) {
    return { ...firstPlayerTokenPosition(location.player!, rules.players, player), z: 2 }
  }

  placeItem(item: MaterialItem<PlayerColor, LocationType>, context: ItemContext<PlayerColor, MaterialType, LocationType>) {
    return [...super.placeItem(item, context), `scale(${firstPlayerTokenScale})`]
  }
}

export const firstPlayerTokenSpaceLocator = new FirstPlayerTokenSpaceLocator()
