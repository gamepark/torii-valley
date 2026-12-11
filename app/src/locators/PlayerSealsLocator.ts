import { LOCATION_TYPE } from '@gamepark/torii-valley/material/LocationType';
import { MATERIAL_TYPE } from '@gamepark/torii-valley/material/MaterialType';
import { PLAYER_COLOR } from '@gamepark/torii-valley/PlayerColor';
import { ItemContext } from '@gamepark/react-game';
import { MaterialItem } from '@gamepark/rules-api';
import { PlayerAreaLocator } from './PlayerAreaLocator';
import { playerSealPosition } from './layout/PlayerArea';
import { DEPTH } from './layout/Depths';

/** The Seals won by a player (2 at most, by the rules), one under the other beside their board */
class PlayerSealsLocator extends PlayerAreaLocator {
  public getItemCoordinates(item: MaterialItem<PLAYER_COLOR, LOCATION_TYPE>, { rules, player }: ItemContext<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE>) {
    return { ...playerSealPosition(item.location.player!, rules.players, player, item.location.x ?? 0), z: DEPTH.playerToken };
  }
}

export const PLAYER_SEALS_LOCATOR = new PlayerSealsLocator();
