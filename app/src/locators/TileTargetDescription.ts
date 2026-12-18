import { css } from '@emotion/react';
import { DropAreaDescription, MaterialContext } from '@gamepark/react-game';
import { Location } from '@gamepark/rules-api';
import { LOCATION_TYPE } from '@gamepark/torii-valley/material/LocationType';
import { MATERIAL_TYPE } from '@gamepark/torii-valley/material/MaterialType';
import { PLAYER_COLOR } from '@gamepark/torii-valley/PlayerColor';
import { getSelectedTileMoves } from '../material/SelectedTile';
import { TILE_SIZE } from './layout/MaterialSizes';

/** The targets are told apart by these fields only: a move location may carry others, such as a rotation */
const isSameTarget = (target: Partial<Location<PLAYER_COLOR, LOCATION_TYPE>>, location: Location<PLAYER_COLOR, LOCATION_TYPE>) =>
  target.type === location.type &&
  target.id === location.id &&
  target.player === location.player &&
  target.x === location.x &&
  target.y === location.y &&
  target.parent === location.parent;

/**
 * Where the tile selected with a click can go, shown while it is selected: a space of the player's board, or a notch of
 * the same wheel with the Water Seal. A click plays that move.
 */
export class TileTargetDescription extends DropAreaDescription<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE> {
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
    return getSelectedTileMoves(context).find((move) => isSameTarget(move.location, location));
  }
}
