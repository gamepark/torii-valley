import { MATERIAL_TYPE } from '@gamepark/torii-valley/material/MaterialType';
import { MaterialDescription } from '@gamepark/react-game';
import { FirstPlayerTokenDescription } from './FirstPlayerTokenDescription';
import { LandscapeTileDescription } from './LandscapeTileDescription';
import { ObjectiveCardDescription } from './ObjectiveCardDescription';
import { PaintbrushDescription } from './PaintbrushDescription';
import { PaintBoardDescription } from './PaintBoardDescription';
import { ParchmentDescription } from './ParchmentDescription';
import { SealDescription } from './SealDescription';
import { WheelDescription } from './WheelDescription';

export const MATERIAL: Partial<Record<MATERIAL_TYPE, MaterialDescription>> = {
  [MATERIAL_TYPE.WHEEL]: new WheelDescription(),
  [MATERIAL_TYPE.LANDSCAPE_TILE]: new LandscapeTileDescription(),
  [MATERIAL_TYPE.PAINT_BOARD]: new PaintBoardDescription(),
  [MATERIAL_TYPE.OBJECTIVE_CARD]: new ObjectiveCardDescription(),
  [MATERIAL_TYPE.SEAL]: new SealDescription(),
  [MATERIAL_TYPE.PARCHMENT]: new ParchmentDescription(),
  [MATERIAL_TYPE.PAINTBRUSH]: new PaintbrushDescription(),
  [MATERIAL_TYPE.FIRST_PLAYER_TOKEN]: new FirstPlayerTokenDescription()
};
