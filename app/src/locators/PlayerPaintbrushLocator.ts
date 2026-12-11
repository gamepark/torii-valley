import { LOCATION_TYPE } from '@gamepark/torii-valley/material/LocationType';
import { MATERIAL_TYPE } from '@gamepark/torii-valley/material/MaterialType';
import { PAINTBRUSH_PLACE } from '@gamepark/torii-valley/material/Paintbrush';
import { PLAYER_COLOR } from '@gamepark/torii-valley/PlayerColor';
import { MaterialContext } from '@gamepark/react-game';
import { Location } from '@gamepark/rules-api';
import { PlayerAreaLocator } from './PlayerAreaLocator';
import { paintbrushBesidePosition, paintbrushOnBoardPosition } from './layout/PlayerArea';
import { DEPTH } from './layout/Depths';

/** The Paintbrush token is drawn lying: a quarter turn stands it tip upwards */
const STANDING = 90;

/** The Paintbrush of a player, standing tip upwards: on the brush painted on their board, or along its left side */
class PlayerPaintbrushLocator extends PlayerAreaLocator {
  public rotateZ = STANDING;

  public getCoordinates(location: Location<PLAYER_COLOR, LOCATION_TYPE>, { rules, player }: MaterialContext<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE>) {
    const position = location.id === PAINTBRUSH_PLACE.ON_BOARD ? paintbrushOnBoardPosition : paintbrushBesidePosition;
    return { ...position(location.player!, rules.players, player), z: DEPTH.playerPaintbrush };
  }
}

export const PLAYER_PAINTBRUSH_LOCATOR = new PlayerPaintbrushLocator();
