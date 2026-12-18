import { LOCATION_TYPE } from '@gamepark/torii-valley/material/LocationType';
import { MATERIAL_TYPE } from '@gamepark/torii-valley/material/MaterialType';
import { PLAYER_COLOR } from '@gamepark/torii-valley/PlayerColor';
import { Locator, MaterialContext } from '@gamepark/react-game';
import { getSelectedTileTargets } from '../material/SelectedTile';
import { TileTargetDescription } from './TileTargetDescription';

/** The middle of the Seal, in percent of its size */
const SEAL_MIDDLE = { x: 50, y: 50 };

/** The tile reserved with the Mountain Seal lies on the Seal */
class OnSealLocator extends Locator<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE> {
  public parentItemType = MATERIAL_TYPE.SEAL;
  public positionOnParent = SEAL_MIDDLE;
  /** The owner drops an arrow tile of the refilled wheel on the Seal to reserve it */
  public locationDescription = new TileTargetDescription();

  /** While a tile is selected with a click, the Seal it can be reserved on */
  public getLocations(context: MaterialContext<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE>) {
    return getSelectedTileTargets(context, LOCATION_TYPE.ON_SEAL);
  }
}

export const ON_SEAL_LOCATOR = new OnSealLocator();
