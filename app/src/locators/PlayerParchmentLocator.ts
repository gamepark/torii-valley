import { LOCATION_TYPE } from '@gamepark/torii-valley/material/LocationType';
import { MATERIAL_TYPE } from '@gamepark/torii-valley/material/MaterialType';
import { PLAYER_COLOR } from '@gamepark/torii-valley/PlayerColor';
import { MaterialContext } from '@gamepark/react-game';
import { Location } from '@gamepark/rules-api';
import { PlayerAreaLocator } from './PlayerAreaLocator';
import { playerParchmentPosition } from './layout/PlayerArea';
import { DEPTH } from './layout/Depths';

/** The Parchment won by a player, under their Seals */
class PlayerParchmentLocator extends PlayerAreaLocator {
  public getCoordinates(location: Location<PLAYER_COLOR, LOCATION_TYPE>, { rules, player }: MaterialContext<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE>) {
    return { ...playerParchmentPosition(location.player!, rules.players, player), z: DEPTH.playerToken };
  }
}

export const PLAYER_PARCHMENT_LOCATOR = new PlayerParchmentLocator();
