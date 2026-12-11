import { getEnumValues } from '@gamepark/rules-api'
import { Landscape } from './LandscapeTile'

/**
 * The 15 Objective cards: A, B or C for each Landscape. The id is the landscape × 10, plus 1 for A, 2 for B and 3 for C.
 * (The 16th card of the box is the Torii scoring reminder, not an Objective.)
 */
export enum ObjectiveCard {
  MountainA = 11,
  MountainB,
  MountainC,
  VillageA = 21,
  VillageB,
  VillageC,
  BambooA = 31,
  BambooB,
  BambooC,
  WaterA = 41,
  WaterB,
  WaterC,
  CherryA = 51,
  CherryB,
  CherryC
}

export const objectiveCards = getEnumValues(ObjectiveCard)

export const getObjectiveLandscape = (card: ObjectiveCard): Landscape => Math.floor(card / 10)
