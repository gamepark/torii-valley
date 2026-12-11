import { getEnumValues } from '@gamepark/rules-api'

export enum Landscape {
  Mountain = 1,
  Village,
  Bamboo,
  Water,
  Cherry
}

export enum ToriiColor {
  Red = 1,
  Yellow,
  Green,
  Blue,
  Purple
}

/**
 * The 22 designs of Landscape tiles. The id is the landscape × 10, plus the Torii color, or 6 for the Brush.
 */
export enum LandscapeTile {
  Mountain = 10,
  MountainRedTorii = 11,
  MountainYellowTorii = 12,
  MountainBlueTorii = 14,
  Village = 20,
  VillageYellowTorii = 22,
  VillageGreenTorii = 23,
  VillageBlueTorii = 24,
  VillagePurpleTorii = 25,
  Bamboo = 30,
  BambooRedTorii = 31,
  BambooYellowTorii = 32,
  BambooGreenTorii = 33,
  BambooBrush = 36,
  Water = 40,
  WaterRedTorii = 41,
  WaterBlueTorii = 44,
  WaterPurpleTorii = 45,
  Cherry = 50,
  CherryRedTorii = 51,
  CherryGreenTorii = 53,
  CherryPurpleTorii = 55
}

const Brush = 6

export const landscapeTiles = getEnumValues(LandscapeTile)

export const getLandscape = (tile: LandscapeTile): Landscape => Math.floor(tile / 10)

export const getTorii = (tile: LandscapeTile): ToriiColor | undefined => (tile % 10 >= 1 && tile % 10 <= 5 ? tile % 10 : undefined)

export const hasBrush = (tile: LandscapeTile): boolean => tile % 10 === Brush

/**
 * Number of copies of each design among the 108 tiles (given by the publisher: the rulebook does not list them).
 * Each landscape has 24 tiles, except the Village which has 12. Each Torii color appears 7 times, and so does the Brush.
 */
export const landscapeTileCount: Record<LandscapeTile, number> = {
  [LandscapeTile.Mountain]: 17,
  [LandscapeTile.MountainRedTorii]: 1,
  [LandscapeTile.MountainYellowTorii]: 4,
  [LandscapeTile.MountainBlueTorii]: 2,
  [LandscapeTile.Village]: 5,
  [LandscapeTile.VillageYellowTorii]: 1,
  [LandscapeTile.VillageGreenTorii]: 4,
  [LandscapeTile.VillageBlueTorii]: 1,
  [LandscapeTile.VillagePurpleTorii]: 1,
  [LandscapeTile.Bamboo]: 10,
  [LandscapeTile.BambooRedTorii]: 4,
  [LandscapeTile.BambooYellowTorii]: 2,
  [LandscapeTile.BambooGreenTorii]: 1,
  [LandscapeTile.BambooBrush]: 7,
  [LandscapeTile.Water]: 17,
  [LandscapeTile.WaterRedTorii]: 1,
  [LandscapeTile.WaterBlueTorii]: 4,
  [LandscapeTile.WaterPurpleTorii]: 2,
  [LandscapeTile.Cherry]: 17,
  [LandscapeTile.CherryRedTorii]: 1,
  [LandscapeTile.CherryGreenTorii]: 2,
  [LandscapeTile.CherryPurpleTorii]: 4
}

export const toriiColors = getEnumValues(ToriiColor)

/** Points of a set of Torii of different colors, by size of the set (rulebook page 4): 1 → 0, 2 → 2, 3 → 4, 4 → 7, 5 → 10 */
const toriiSetPoints = [0, 0, 2, 4, 7, 10]

/**
 * Points of a collection of Torii, given the number of Torii of each color. Each Torii belongs to one set only, and the
 * sets are made as large as possible: the n-th set holds every color that has at least n Torii.
 */
export const getToriiScore = (counts: Record<ToriiColor, number>): number => {
  const max = Math.max(...Object.values(counts))
  let score = 0
  for (let set = 1; set <= max; set++) {
    score += toriiSetPoints[toriiColors.filter((color) => counts[color] >= set).length]
  }
  return score
}
