import { css } from '@emotion/react';
import { DropAreaDescription, MaterialContext } from '@gamepark/react-game';
import { Location } from '@gamepark/rules-api';
import { LOCATION_TYPE } from '@gamepark/torii-valley/material/LocationType';
import { MATERIAL_TYPE } from '@gamepark/torii-valley/material/MaterialType';
import { PLAYER_COLOR } from '@gamepark/torii-valley/PlayerColor';
import { getSelectedTileMoves } from '../material/SelectedTile';
import { TILE_SIZE } from './layout/MaterialSizes';

/** An open space of the player's board, shown while a tile is selected: a click places the selected tile there */
export class PaintBoardSpaceDescription extends DropAreaDescription<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE> {
  public width = TILE_SIZE.width;
  public height = TILE_SIZE.height;
  /** The fan shape of a tile (a half ellipse, arc on top), lit in gold like the selected tile */
  public extraCss = css`
    border-radius: 50% 50% 0 0 / 100% 100% 0 0;
    background-color: rgba(255, 215, 0, 0.35);
    box-shadow: 0 0 0.3em gold;
    cursor: pointer;
  `;

  public highlight(): boolean {
    return true;
  }

  public getShortClickMove(location: Location<PLAYER_COLOR, LOCATION_TYPE>, context: MaterialContext<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE>) {
    return getSelectedTileMoves(context).find(
      (move) => move.location.x === location.x && move.location.y === location.y && move.location.player === location.player
    );
  }
}
