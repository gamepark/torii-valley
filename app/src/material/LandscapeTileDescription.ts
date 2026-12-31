import { LANDSCAPE_TILE } from '@gamepark/torii-valley/material/LandscapeTile';
import { LOCATION_TYPE } from '@gamepark/torii-valley/material/LocationType';
import { MATERIAL_TYPE } from '@gamepark/torii-valley/material/MaterialType';
import { PLAYER_COLOR } from '@gamepark/torii-valley/PlayerColor';
import { ItemContext, TokenDescription } from '@gamepark/react-game';
import { MaterialItem } from '@gamepark/rules-api';
import { LANDSCAPE_TILE_IMAGES } from '../images/TileImages';
import { TILE_SIZE } from '../locators/layout/MaterialSizes';
import { getSwapWithSelectedTile, getTileMoves } from './SelectedTile';
import { AVAILABLE_TILE_CSS, SELECTED_TILE_CSS } from './TileHighlight';
import { TileHelp } from '../help/TileHelp';

type Context = ItemContext<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE>;

/** The fan shaped Landscape tiles, in reading direction (arc on top, point at the bottom): the image carries the shadow */
export class LandscapeTileDescription extends TokenDescription<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE, LANDSCAPE_TILE> {
  public help = TileHelp;
  public width = TILE_SIZE.width;
  public height = TILE_SIZE.height;
  public transparency = true;
  public images = LANDSCAPE_TILE_IMAGES;

  /** Moves are played by clicks only (playtest feedback): select the tile, then click its target */
  public canDrag(): boolean {
    return false;
  }

  /** With the Water Seal, a click on another tile of the wheel swaps it with the selected tile */
  public getShortClickMove(context: Context) {
    return getSwapWithSelectedTile(context, context.index);
  }

  /** A click selects a tile the player can place (or deselects it): its open spaces are then shown to click on */
  public getShortClickLocalMove(context: Context) {
    const tile = context.rules.material(MATERIAL_TYPE.LANDSCAPE_TILE).index(context.index);
    if (tile.getItem()?.selected) return tile.unselectItem();
    return getTileMoves(context, context.index).length ? tile.selectItem() : undefined;
  }

  /** Only a tile that can go on the board is outlined: a tile the Water Seal can only swap keeps the usual shine */
  public getItemExtraCss(item: MaterialItem<PLAYER_COLOR, LOCATION_TYPE, LANDSCAPE_TILE>, context: Context) {
    const moves = getTileMoves(context, context.index);
    if (item.selected && moves.length) return SELECTED_TILE_CSS;
    return moves.some((move) => move.location.type === LOCATION_TYPE.PAINT_BOARD_SPACE) ? AVAILABLE_TILE_CSS : undefined;
  }
}
