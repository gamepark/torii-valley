import { MaterialType } from '@gamepark/torii-valley/material/MaterialType'
import { MaterialDescription } from '@gamepark/react-game'
import { LandscapeTileDescription } from './LandscapeTileDescription'
import { ObjectiveCardDescription } from './ObjectiveCardDescription'
import { PaintBoardDescription } from './PaintBoardDescription'
import { FirstPlayerTokenDescription, PaintbrushDescription, ParchmentDescription, SealDescription } from './Tokens'
import { WheelDescription } from './WheelDescription'

export const Material: Partial<Record<MaterialType, MaterialDescription>> = {
  [MaterialType.Wheel]: new WheelDescription(),
  [MaterialType.LandscapeTile]: new LandscapeTileDescription(),
  [MaterialType.PaintBoard]: new PaintBoardDescription(),
  [MaterialType.ObjectiveCard]: new ObjectiveCardDescription(),
  [MaterialType.Seal]: new SealDescription(),
  [MaterialType.Parchment]: new ParchmentDescription(),
  [MaterialType.Paintbrush]: new PaintbrushDescription(),
  [MaterialType.FirstPlayerToken]: new FirstPlayerTokenDescription()
}
