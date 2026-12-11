import { getEnumValues } from '@gamepark/rules-api';
import { LANDSCAPE } from './Landscape';
import { TORII_COLOR, TORII_COLORS } from './ToriiColor';

/**
 * The 22 designs of Landscape tiles. The id is the landscape × 10, plus the Torii color, or 6 for the Brush.
 */
export enum LANDSCAPE_TILE {
  MOUNTAIN = 10,
  MOUNTAIN_RED_TORII = 11,
  MOUNTAIN_YELLOW_TORII = 12,
  MOUNTAIN_BLUE_TORII = 14,
  VILLAGE = 20,
  VILLAGE_YELLOW_TORII = 22,
  VILLAGE_GREEN_TORII = 23,
  VILLAGE_BLUE_TORII = 24,
  VILLAGE_PURPLE_TORII = 25,
  BAMBOO = 30,
  BAMBOO_RED_TORII = 31,
  BAMBOO_YELLOW_TORII = 32,
  BAMBOO_GREEN_TORII = 33,
  BAMBOO_BRUSH = 36,
  WATER = 40,
  WATER_RED_TORII = 41,
  WATER_BLUE_TORII = 44,
  WATER_PURPLE_TORII = 45,
  CHERRY = 50,
  CHERRY_RED_TORII = 51,
  CHERRY_GREEN_TORII = 53,
  CHERRY_PURPLE_TORII = 55
}

/** The tens of a tile id give its landscape, the units its Torii color or the Brush */
const LANDSCAPE_DIGIT = 10;
const BRUSH = 6;

export const LANDSCAPE_TILES = getEnumValues(LANDSCAPE_TILE);

export const getLandscape = (tile: LANDSCAPE_TILE): LANDSCAPE => Math.floor(tile / LANDSCAPE_DIGIT);

const getMark = (tile: LANDSCAPE_TILE) => tile % LANDSCAPE_DIGIT;

export const getTorii = (tile: LANDSCAPE_TILE): TORII_COLOR | undefined => TORII_COLORS.find((color) => color === getMark(tile));

export const hasBrush = (tile: LANDSCAPE_TILE): boolean => getMark(tile) === BRUSH;

/**
 * Number of copies of each design among the 108 tiles (given by the publisher: the rulebook does not list them).
 * Each landscape has 24 tiles, except the Village which has 12. Each Torii color appears 7 times, and so does the Brush.
 */
export const LANDSCAPE_TILE_COUNT: Record<LANDSCAPE_TILE, number> = {
  [LANDSCAPE_TILE.MOUNTAIN]: 17,
  [LANDSCAPE_TILE.MOUNTAIN_RED_TORII]: 1,
  [LANDSCAPE_TILE.MOUNTAIN_YELLOW_TORII]: 4,
  [LANDSCAPE_TILE.MOUNTAIN_BLUE_TORII]: 2,
  [LANDSCAPE_TILE.VILLAGE]: 5,
  [LANDSCAPE_TILE.VILLAGE_YELLOW_TORII]: 1,
  [LANDSCAPE_TILE.VILLAGE_GREEN_TORII]: 4,
  [LANDSCAPE_TILE.VILLAGE_BLUE_TORII]: 1,
  [LANDSCAPE_TILE.VILLAGE_PURPLE_TORII]: 1,
  [LANDSCAPE_TILE.BAMBOO]: 10,
  [LANDSCAPE_TILE.BAMBOO_RED_TORII]: 4,
  [LANDSCAPE_TILE.BAMBOO_YELLOW_TORII]: 2,
  [LANDSCAPE_TILE.BAMBOO_GREEN_TORII]: 1,
  [LANDSCAPE_TILE.BAMBOO_BRUSH]: 7,
  [LANDSCAPE_TILE.WATER]: 17,
  [LANDSCAPE_TILE.WATER_RED_TORII]: 1,
  [LANDSCAPE_TILE.WATER_BLUE_TORII]: 4,
  [LANDSCAPE_TILE.WATER_PURPLE_TORII]: 2,
  [LANDSCAPE_TILE.CHERRY]: 17,
  [LANDSCAPE_TILE.CHERRY_RED_TORII]: 1,
  [LANDSCAPE_TILE.CHERRY_GREEN_TORII]: 2,
  [LANDSCAPE_TILE.CHERRY_PURPLE_TORII]: 4
};
