import { LOCATION_TYPE } from '@gamepark/torii-valley/material/LocationType';
import { MATERIAL_TYPE } from '@gamepark/torii-valley/material/MaterialType';
import { PLAYER_COLOR } from '@gamepark/torii-valley/PlayerColor';
import { MaterialContext } from '@gamepark/react-game';
import { Location } from '@gamepark/rules-api';
import { PlayerAreaLocator } from './PlayerAreaLocator';
import { paintBoardPosition } from './layout/Seats';

/** The Paint board of each player, at their seat around the table: the boards of the other players are smaller */
class PaintBoardLocator extends PlayerAreaLocator {
  public getCoordinates(location: Location<PLAYER_COLOR, LOCATION_TYPE>, { rules, player }: MaterialContext<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE>) {
    return paintBoardPosition(location.player!, rules.players, player);
  }
}

export const PAINT_BOARD_LOCATOR = new PaintBoardLocator();
