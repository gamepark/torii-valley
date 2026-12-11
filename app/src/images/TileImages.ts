import { LANDSCAPE_TILE } from '@gamepark/torii-valley/material/LandscapeTile';
import Bamboo from './tiles/Bamboo.webp';
import BambooBrush from './tiles/BambooBrush.webp';
import BambooGreenTorii from './tiles/BambooGreenTorii.webp';
import BambooRedTorii from './tiles/BambooRedTorii.webp';
import BambooYellowTorii from './tiles/BambooYellowTorii.webp';
import Cherry from './tiles/Cherry.webp';
import CherryGreenTorii from './tiles/CherryGreenTorii.webp';
import CherryPurpleTorii from './tiles/CherryPurpleTorii.webp';
import CherryRedTorii from './tiles/CherryRedTorii.webp';
import Mountain from './tiles/Mountain.webp';
import MountainBlueTorii from './tiles/MountainBlueTorii.webp';
import MountainRedTorii from './tiles/MountainRedTorii.webp';
import MountainYellowTorii from './tiles/MountainYellowTorii.webp';
import Village from './tiles/Village.webp';
import VillageBlueTorii from './tiles/VillageBlueTorii.webp';
import VillageGreenTorii from './tiles/VillageGreenTorii.webp';
import VillagePurpleTorii from './tiles/VillagePurpleTorii.webp';
import VillageYellowTorii from './tiles/VillageYellowTorii.webp';
import Water from './tiles/Water.webp';
import WaterBlueTorii from './tiles/WaterBlueTorii.webp';
import WaterPurpleTorii from './tiles/WaterPurpleTorii.webp';
import WaterRedTorii from './tiles/WaterRedTorii.webp';

export const LANDSCAPE_TILE_IMAGES: Record<LANDSCAPE_TILE, string> = {
  [LANDSCAPE_TILE.MOUNTAIN]: Mountain,
  [LANDSCAPE_TILE.MOUNTAIN_RED_TORII]: MountainRedTorii,
  [LANDSCAPE_TILE.MOUNTAIN_YELLOW_TORII]: MountainYellowTorii,
  [LANDSCAPE_TILE.MOUNTAIN_BLUE_TORII]: MountainBlueTorii,
  [LANDSCAPE_TILE.VILLAGE]: Village,
  [LANDSCAPE_TILE.VILLAGE_YELLOW_TORII]: VillageYellowTorii,
  [LANDSCAPE_TILE.VILLAGE_GREEN_TORII]: VillageGreenTorii,
  [LANDSCAPE_TILE.VILLAGE_BLUE_TORII]: VillageBlueTorii,
  [LANDSCAPE_TILE.VILLAGE_PURPLE_TORII]: VillagePurpleTorii,
  [LANDSCAPE_TILE.BAMBOO]: Bamboo,
  [LANDSCAPE_TILE.BAMBOO_RED_TORII]: BambooRedTorii,
  [LANDSCAPE_TILE.BAMBOO_YELLOW_TORII]: BambooYellowTorii,
  [LANDSCAPE_TILE.BAMBOO_GREEN_TORII]: BambooGreenTorii,
  [LANDSCAPE_TILE.BAMBOO_BRUSH]: BambooBrush,
  [LANDSCAPE_TILE.WATER]: Water,
  [LANDSCAPE_TILE.WATER_RED_TORII]: WaterRedTorii,
  [LANDSCAPE_TILE.WATER_BLUE_TORII]: WaterBlueTorii,
  [LANDSCAPE_TILE.WATER_PURPLE_TORII]: WaterPurpleTorii,
  [LANDSCAPE_TILE.CHERRY]: Cherry,
  [LANDSCAPE_TILE.CHERRY_RED_TORII]: CherryRedTorii,
  [LANDSCAPE_TILE.CHERRY_GREEN_TORII]: CherryGreenTorii,
  [LANDSCAPE_TILE.CHERRY_PURPLE_TORII]: CherryPurpleTorii
};
