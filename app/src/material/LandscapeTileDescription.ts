import { LANDSCAPE_TILE } from '@gamepark/torii-valley/material/LandscapeTile';
import { LOCATION_TYPE } from '@gamepark/torii-valley/material/LocationType';
import { MATERIAL_TYPE } from '@gamepark/torii-valley/material/MaterialType';
import { PLAYER_COLOR } from '@gamepark/torii-valley/PlayerColor';
import { TokenDescription } from '@gamepark/react-game';
import { LANDSCAPE_TILE_IMAGES } from '../images/TileImages';
import { TILE_SIZE } from '../locators/layout/MaterialSizes';

/** The fan shaped Landscape tiles, in reading direction (arc on top, point at the bottom): the image carries the shadow */
export class LandscapeTileDescription extends TokenDescription<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE, LANDSCAPE_TILE> {
  public width = TILE_SIZE.width;
  public height = TILE_SIZE.height;
  public transparency = true;
  public images = LANDSCAPE_TILE_IMAGES;
}
