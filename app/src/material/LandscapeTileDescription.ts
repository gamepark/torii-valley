import { LANDSCAPE_TILE } from '@gamepark/torii-valley/material/LandscapeTile';
import { LOCATION_TYPE } from '@gamepark/torii-valley/material/LocationType';
import { MATERIAL_TYPE } from '@gamepark/torii-valley/material/MaterialType';
import { PLAYER_COLOR } from '@gamepark/torii-valley/PlayerColor';
import { css } from '@emotion/react';
import { ItemContext, TokenDescription } from '@gamepark/react-game';
import { MaterialItem } from '@gamepark/rules-api';
import { LANDSCAPE_TILE_IMAGES } from '../images/TileImages';
import { TILE_SIZE } from '../locators/layout/MaterialSizes';
import { getTileMoves } from './SelectedTile';

type Context = ItemContext<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE>;

/** The glow around a selected tile, which follows its fan shape */
const SELECTED_CSS = css`
  filter: drop-shadow(0 0 0.3em gold) drop-shadow(0 0 0.15em gold);
`;

/** The fan shaped Landscape tiles, in reading direction (arc on top, point at the bottom): the image carries the shadow */
export class LandscapeTileDescription extends TokenDescription<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE, LANDSCAPE_TILE> {
  public width = TILE_SIZE.width;
  public height = TILE_SIZE.height;
  public transparency = true;
  public images = LANDSCAPE_TILE_IMAGES;

  /** A click selects a tile the player can place (or deselects it): its open spaces are then shown to click on */
  public getShortClickLocalMove(context: Context) {
    const tile = context.rules.material(MATERIAL_TYPE.LANDSCAPE_TILE).index(context.index);
    if (tile.getItem()?.selected) return tile.unselectItem();
    return getTileMoves(context, context.index).length ? tile.selectItem() : undefined;
  }

  public getItemExtraCss(item: MaterialItem<PLAYER_COLOR, LOCATION_TYPE, LANDSCAPE_TILE>, context: Context) {
    return item.selected && getTileMoves(context, context.index).length ? SELECTED_CSS : undefined;
  }
}
