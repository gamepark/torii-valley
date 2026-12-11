import { LocationType } from '@gamepark/torii-valley/material/LocationType'
import { MaterialType } from '@gamepark/torii-valley/material/MaterialType'
import { PlayerColor } from '@gamepark/torii-valley/PlayerColor'
import { Locator } from '@gamepark/react-game'
import { bagLocator } from './BagLocator'
import { firstPlayerTokenSpaceLocator } from './FirstPlayerTokenSpaceLocator'
import { objectivesLocator } from './ObjectivesLocator'
import { paintBoardLocator } from './PaintBoardLocator'
import { paintBoardSpaceLocator } from './PaintBoardSpaceLocator'
import { paintbrushSpaceLocator } from './PaintbrushSpaceLocator'
import { parchmentStackLocator } from './ParchmentStackLocator'
import { playerPaintbrushLocator } from './PlayerPaintbrushLocator'
import { playerParchmentLocator } from './PlayerParchmentLocator'
import { playerSealsLocator } from './PlayerSealsLocator'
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
  [LocationType.PaintBoardSpace]: paintBoardSpaceLocator,
  [LocationType.PlayerPaintbrush]: playerPaintbrushLocator,
  [LocationType.PlayerSeals]: playerSealsLocator,
  [LocationType.PlayerParchment]: playerParchmentLocator,
  [LocationType.Objectives]: objectivesLocator,
  [LocationType.SealSupply]: sealSupplyLocator,
  [LocationType.ParchmentStack]: parchmentStackLocator,
  [LocationType.PaintbrushSpace]: paintbrushSpaceLocator,
  [LocationType.FirstPlayerTokenSpace]: firstPlayerTokenSpaceLocator
}
