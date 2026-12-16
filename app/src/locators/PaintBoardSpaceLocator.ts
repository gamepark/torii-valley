import { LOCATION_TYPE } from '@gamepark/torii-valley/material/LocationType';
import { MATERIAL_TYPE } from '@gamepark/torii-valley/material/MaterialType';
import { PLAYER_COLOR } from '@gamepark/torii-valley/PlayerColor';
import { MaterialContext } from '@gamepark/react-game';
import { Location } from '@gamepark/rules-api';
import { PlayerAreaLocator } from './PlayerAreaLocator';
import { boardSpacePosition } from './layout/PlayerArea';
import { getSelectedTileMoves } from '../material/SelectedTile';
import { PaintBoardSpaceDescription } from './PaintBoardSpaceDescription';

/** Height between 2 rows of tiles, so that a row covers the one under it */
const ROW_DEPTH = 0.05;

/** The spaces of a Paint board, where the Landscape tiles are placed: a higher row is drawn in front of the one under it */
class PaintBoardSpaceLocator extends PlayerAreaLocator {
  public locationDescription = new PaintBoardSpaceDescription();

  /** While a tile is selected with a click, the spaces where it can be placed */
  public getLocations(context: MaterialContext<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE>) {
    return getSelectedTileMoves(context).map((move) => move.location);
  }

  public getCoordinates(location: Location<PLAYER_COLOR, LOCATION_TYPE>, { rules, player }: MaterialContext<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE>) {
    return { ...boardSpacePosition(location.player!, rules.players, player, location.x!, location.y!), z: ROW_DEPTH * location.y! };
  }
}

export const PAINT_BOARD_SPACE_LOCATOR = new PaintBoardSpaceLocator();
