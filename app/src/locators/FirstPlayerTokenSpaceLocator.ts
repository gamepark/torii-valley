import { LOCATION_TYPE } from '@gamepark/torii-valley/material/LocationType';
import { MATERIAL_TYPE } from '@gamepark/torii-valley/material/MaterialType';
import { PLAYER_COLOR } from '@gamepark/torii-valley/PlayerColor';
import { ItemContext, Locator, MaterialContext } from '@gamepark/react-game';
import { Location, MaterialItem } from '@gamepark/rules-api';
import { firstPlayerTokenPosition, FIRST_PLAYER_TOKEN_SCALE } from './layout/PlayerArea';
import { DEPTH } from './layout/Depths';

/** The starting token, small, at the right end of the band of the first player, above the band */
class FirstPlayerTokenSpaceLocator extends Locator<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE> {
  public getCoordinates(location: Location<PLAYER_COLOR, LOCATION_TYPE>, { rules, player }: MaterialContext<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE>) {
    return { ...firstPlayerTokenPosition(location.player!, rules.players, player), z: DEPTH.firstPlayerToken };
  }

  public placeItem(item: MaterialItem<PLAYER_COLOR, LOCATION_TYPE>, context: ItemContext<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE>) {
    return [...super.placeItem(item, context), `scale(${FIRST_PLAYER_TOKEN_SCALE})`];
  }
}

export const FIRST_PLAYER_TOKEN_SPACE_LOCATOR = new FirstPlayerTokenSpaceLocator();
