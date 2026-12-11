import { PARCHMENT } from '@gamepark/torii-valley/material/Parchment';
import { LANDSCAPE } from '@gamepark/torii-valley/material/Landscape';
import Paintbrush from './tokens/Brush.webp';
import FirstPlayer from './tokens/FirstPlayer.webp';
import Scroll3 from './tokens/Scroll3.webp';
import Scroll4 from './tokens/Scroll4.webp';
import Scroll5 from './tokens/Scroll5.webp';
import BambooSeal from './tokens/seals/BambooSeal.webp';
import CherrySeal from './tokens/seals/CherrySeal.webp';
import MountainSeal from './tokens/seals/MountainSeal.webp';
import VillageSeal from './tokens/seals/VillageSeal.webp';
import WaterSeal from './tokens/seals/WaterSeal.webp';

export { FirstPlayer, Paintbrush };

export const SEAL_IMAGES: Record<LANDSCAPE, string> = {
  [LANDSCAPE.MOUNTAIN]: MountainSeal,
  [LANDSCAPE.VILLAGE]: VillageSeal,
  [LANDSCAPE.BAMBOO]: BambooSeal,
  [LANDSCAPE.WATER]: WaterSeal,
  [LANDSCAPE.CHERRY]: CherrySeal
};

export const PARCHMENT_IMAGES: Record<PARCHMENT, string> = {
  [PARCHMENT.THREE]: Scroll3,
  [PARCHMENT.FOUR]: Scroll4,
  [PARCHMENT.FIVE]: Scroll5
};
