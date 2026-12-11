import { LocationType } from '@gamepark/torii-valley/material/LocationType'
import { MaterialType } from '@gamepark/torii-valley/material/MaterialType'
import { PlayerColor } from '@gamepark/torii-valley/PlayerColor'
import { Locator } from '@gamepark/react-game'
import { bagLocator } from './BagLocator'
import { firstPlayerTokenSpaceLocator } from './FirstPlayerTokenSpaceLocator'
import { objectivesLocator } from './ObjectivesLocator'
import { paintBoardLocator } from './PaintBoardLocator'
import { paintbrushSpaceLocator } from './PaintbrushSpaceLocator'
import { parchmentStackLocator } from './ParchmentStackLocator'
import { sealSupplyLocator } from './SealSupplyLocator'
import { wheelCenterLocator } from './WheelCenterLocator'
import { wheelNotchLocator } from './WheelNotchLocator'
import { wheelSpaceLocator } from './WheelSpaceLocator'

export const Locators: Partial<Record<LocationType, Locator<PlayerColor, MaterialType, LocationType>>> = {
  [LocationType.WheelSpace]: wheelSpaceLocator,
  [LocationType.WheelNotch]: wheelNotchLocator,
  [LocationType.WheelCenter]: wheelCenterLocator,
  [LocationType.Bag]: bagLocator,
  [LocationType.PaintBoard]: paintBoardLocator,
  [LocationType.Objectives]: objectivesLocator,
  [LocationType.SealSupply]: sealSupplyLocator,
  [LocationType.ParchmentStack]: parchmentStackLocator,
  [LocationType.PaintbrushSpace]: paintbrushSpaceLocator,
  [LocationType.FirstPlayerTokenSpace]: firstPlayerTokenSpaceLocator
}
