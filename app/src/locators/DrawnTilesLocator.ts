import { LOCATION_TYPE } from '@gamepark/torii-valley/material/LocationType';
import { MATERIAL_TYPE } from '@gamepark/torii-valley/material/MaterialType';
import { PLAYER_COLOR } from '@gamepark/torii-valley/PlayerColor';
import { ListLocator } from '@gamepark/react-game';
import { DEPTH } from './layout/Depths';
import { GAP, TILE_SIZE } from './layout/MaterialSizes';
import { DRAWN_TILES_POSITION } from './layout/TableCentre';
import { half } from './layout/Geometry';

/** The tiles drawn by the Village (3) or the Cherry Seal (4), visible to everyone, one under the other between the wheels */
class DrawnTilesLocator extends ListLocator<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE> {
  public coordinates = { ...DRAWN_TILES_POSITION, z: DEPTH.drawnTiles };
  public gap = { y: TILE_SIZE.height + half(GAP) };
}

export const DRAWN_TILES_LOCATOR = new DrawnTilesLocator();
