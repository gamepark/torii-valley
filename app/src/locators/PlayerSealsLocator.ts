import { LOCATION_TYPE } from '@gamepark/torii-valley/material/LocationType';
import { MATERIAL_TYPE } from '@gamepark/torii-valley/material/MaterialType';
import { PLAYER_COLOR } from '@gamepark/torii-valley/PlayerColor';
import { ItemContext } from '@gamepark/react-game';
import { MaterialItem } from '@gamepark/rules-api';
import { PlayerAreaLocator } from './PlayerAreaLocator';
import { playerSealPosition } from './layout/PlayerArea';
import { DEPTH } from './layout/Depths';
import { half } from './layout/Geometry';
import { SEAL_SIZE } from './layout/MaterialSizes';

/** A Seal turned on with "Use" lies on its side, like a tapped card */
const TURNED_ON_ANGLE = 90;
/** Lying on its side, the Seal is wider: it moves right by the difference, so that it stays clear of the board */
const TURNED_ON_SHIFT = half(SEAL_SIZE.height) - half(SEAL_SIZE.width);

type Item = MaterialItem<PLAYER_COLOR, LOCATION_TYPE>;

/** The Seals won by a player (2 at most, by the rules), one under the other beside their board */
class PlayerSealsLocator extends PlayerAreaLocator {
  public getItemCoordinates(item: Item, { rules, player }: ItemContext<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE>) {
    const { x, y } = playerSealPosition(item.location.player!, rules.players, player, item.location.x ?? 0);
    return { x: item.location.rotation ? x + TURNED_ON_SHIFT : x, y, z: DEPTH.playerToken };
  }

  public getItemRotateZ(item: Item): number {
    return item.location.rotation ? TURNED_ON_ANGLE : 0;
  }
}

export const PLAYER_SEALS_LOCATOR = new PlayerSealsLocator();
