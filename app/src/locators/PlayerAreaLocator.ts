import { LOCATION_TYPE } from '@gamepark/torii-valley/material/LocationType';
import { MATERIAL_TYPE } from '@gamepark/torii-valley/material/MaterialType';
import { PLAYER_COLOR } from '@gamepark/torii-valley/PlayerColor';
import { ItemContext, Locator } from '@gamepark/react-game';
import { MaterialItem } from '@gamepark/rules-api';
import { paintBoardScale } from './layout/Seats';

/**
 * The places of a player's area: what lies on or beside the board of another player is drawn smaller, like that board.
 */
export abstract class PlayerAreaLocator extends Locator<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE> {
  public placeItem(item: MaterialItem<PLAYER_COLOR, LOCATION_TYPE>, context: ItemContext<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE>) {
    const scale = paintBoardScale(item.location.player!, context.rules.players, context.player);
    return scale === 1 ? super.placeItem(item, context) : [...super.placeItem(item, context), `scale(${scale})`];
  }
}
