import { LOCATION_TYPE } from '@gamepark/torii-valley/material/LocationType';
import { MATERIAL_TYPE } from '@gamepark/torii-valley/material/MaterialType';
import { PLAYER_COLOR } from '@gamepark/torii-valley/PlayerColor';
import { Locator } from '@gamepark/react-game';
import { MaterialItem } from '@gamepark/rules-api';
import { PARCHMENT_SHIFT, PARCHMENT_STACK_POSITION } from './layout/LeftColumn';

/** Thickness of a Parchment (cm), so that each one is drawn over the one under it */
const PARCHMENT_THICKNESS = 0.05;

/** The stack of Parchments: each one a bit higher than the one under it, the highest value on top */
class ParchmentStackLocator extends Locator<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE> {
  public getItemCoordinates(item: MaterialItem<PLAYER_COLOR, LOCATION_TYPE>) {
    const height = item.location.x ?? 0;
    return {
      x: PARCHMENT_STACK_POSITION.x - height * PARCHMENT_SHIFT,
      y: PARCHMENT_STACK_POSITION.y - height * PARCHMENT_SHIFT,
      z: PARCHMENT_THICKNESS * (height + 1)
    };
  }
}

export const PARCHMENT_STACK_LOCATOR = new ParchmentStackLocator();
