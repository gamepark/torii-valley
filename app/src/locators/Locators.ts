import { LOCATION_TYPE } from '@gamepark/torii-valley/material/LocationType';
import { MATERIAL_TYPE } from '@gamepark/torii-valley/material/MaterialType';
import { PLAYER_COLOR } from '@gamepark/torii-valley/PlayerColor';
import { Locator } from '@gamepark/react-game';
import { BAG_LOCATOR } from './BagLocator';
import { DRAWN_TILES_LOCATOR } from './DrawnTilesLocator';
import { FIRST_PLAYER_TOKEN_SPACE_LOCATOR } from './FirstPlayerTokenSpaceLocator';
import { OBJECTIVES_LOCATOR } from './ObjectivesLocator';
import { ON_SEAL_LOCATOR } from './OnSealLocator';
import { PAINT_BOARD_LOCATOR } from './PaintBoardLocator';
import { PAINT_BOARD_SPACE_LOCATOR } from './PaintBoardSpaceLocator';
import { PAINTBRUSH_SPACE_LOCATOR } from './PaintbrushSpaceLocator';
import { PARCHMENT_STACK_LOCATOR } from './ParchmentStackLocator';
import { PLAYER_PAINTBRUSH_LOCATOR } from './PlayerPaintbrushLocator';
import { PLAYER_PARCHMENT_LOCATOR } from './PlayerParchmentLocator';
import { PLAYER_SEALS_LOCATOR } from './PlayerSealsLocator';
import { SEAL_SUPPLY_LOCATOR } from './SealSupplyLocator';
import { WHEEL_CENTER_LOCATOR } from './WheelCenterLocator';
import { WHEEL_NOTCH_LOCATOR } from './WheelNotchLocator';
import { WHEEL_SPACE_LOCATOR } from './WheelSpaceLocator';

export const LOCATORS: Partial<Record<LOCATION_TYPE, Locator<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE>>> = {
  [LOCATION_TYPE.WHEEL_SPACE]: WHEEL_SPACE_LOCATOR,
  [LOCATION_TYPE.WHEEL_NOTCH]: WHEEL_NOTCH_LOCATOR,
  [LOCATION_TYPE.WHEEL_CENTER]: WHEEL_CENTER_LOCATOR,
  [LOCATION_TYPE.BAG]: BAG_LOCATOR,
  [LOCATION_TYPE.DRAWN_TILES]: DRAWN_TILES_LOCATOR,
  [LOCATION_TYPE.PAINT_BOARD]: PAINT_BOARD_LOCATOR,
  [LOCATION_TYPE.PAINT_BOARD_SPACE]: PAINT_BOARD_SPACE_LOCATOR,
  [LOCATION_TYPE.PLAYER_PAINTBRUSH]: PLAYER_PAINTBRUSH_LOCATOR,
  [LOCATION_TYPE.PLAYER_SEALS]: PLAYER_SEALS_LOCATOR,
  [LOCATION_TYPE.PLAYER_PARCHMENT]: PLAYER_PARCHMENT_LOCATOR,
  [LOCATION_TYPE.OBJECTIVES]: OBJECTIVES_LOCATOR,
  [LOCATION_TYPE.ON_SEAL]: ON_SEAL_LOCATOR,
  [LOCATION_TYPE.SEAL_SUPPLY]: SEAL_SUPPLY_LOCATOR,
  [LOCATION_TYPE.PARCHMENT_STACK]: PARCHMENT_STACK_LOCATOR,
  [LOCATION_TYPE.PAINTBRUSH_SPACE]: PAINTBRUSH_SPACE_LOCATOR,
  [LOCATION_TYPE.FIRST_PLAYER_TOKEN_SPACE]: FIRST_PLAYER_TOKEN_SPACE_LOCATOR
};
