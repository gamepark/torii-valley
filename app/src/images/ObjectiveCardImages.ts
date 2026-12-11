import { LANDSCAPE } from '@gamepark/torii-valley/material/Landscape';
import { OBJECTIVE_CARD } from '@gamepark/torii-valley/material/ObjectiveCard';
import BambooBack from './cards/back/BambooBack.webp';
import CherryBack from './cards/back/CherryBack.webp';
import MountainBack from './cards/back/MountainBack.webp';
import VillageBack from './cards/back/VillageBack.webp';
import WaterBack from './cards/back/WaterBack.webp';
import BambooAEn from './cards/en/BambooA.webp';
import BambooBEn from './cards/en/BambooB.webp';
import BambooCEn from './cards/en/BambooC.webp';
import CherryAEn from './cards/en/CherryA.webp';
import CherryBEn from './cards/en/CherryB.webp';
import CherryCEn from './cards/en/CherryC.webp';
import MountainAEn from './cards/en/MountainA.webp';
import MountainBEn from './cards/en/MountainB.webp';
import MountainCEn from './cards/en/MountainC.webp';
import VillageAEn from './cards/en/VillageA.webp';
import VillageBEn from './cards/en/VillageB.webp';
import VillageCEn from './cards/en/VillageC.webp';
import WaterAEn from './cards/en/WaterA.webp';
import WaterBEn from './cards/en/WaterB.webp';
import WaterCEn from './cards/en/WaterC.webp';
import BambooAFr from './cards/fr/BambooA.webp';
import BambooBFr from './cards/fr/BambooB.webp';
import BambooCFr from './cards/fr/BambooC.webp';
import CherryAFr from './cards/fr/CherryA.webp';
import CherryBFr from './cards/fr/CherryB.webp';
import CherryCFr from './cards/fr/CherryC.webp';
import MountainAFr from './cards/fr/MountainA.webp';
import MountainBFr from './cards/fr/MountainB.webp';
import MountainCFr from './cards/fr/MountainC.webp';
import VillageAFr from './cards/fr/VillageA.webp';
import VillageBFr from './cards/fr/VillageB.webp';
import VillageCFr from './cards/fr/VillageC.webp';
import WaterAFr from './cards/fr/WaterA.webp';
import WaterBFr from './cards/fr/WaterB.webp';
import WaterCFr from './cards/fr/WaterC.webp';

/** The Objective cards carry text: one image per language. The other languages use the English cards. */
export const OBJECTIVE_CARD_IMAGES: Record<'fr' | 'en', Record<OBJECTIVE_CARD, string>> = {
  fr: {
    [OBJECTIVE_CARD.MOUNTAIN_A]: MountainAFr,
    [OBJECTIVE_CARD.MOUNTAIN_B]: MountainBFr,
    [OBJECTIVE_CARD.MOUNTAIN_C]: MountainCFr,
    [OBJECTIVE_CARD.VILLAGE_A]: VillageAFr,
    [OBJECTIVE_CARD.VILLAGE_B]: VillageBFr,
    [OBJECTIVE_CARD.VILLAGE_C]: VillageCFr,
    [OBJECTIVE_CARD.BAMBOO_A]: BambooAFr,
    [OBJECTIVE_CARD.BAMBOO_B]: BambooBFr,
    [OBJECTIVE_CARD.BAMBOO_C]: BambooCFr,
    [OBJECTIVE_CARD.WATER_A]: WaterAFr,
    [OBJECTIVE_CARD.WATER_B]: WaterBFr,
    [OBJECTIVE_CARD.WATER_C]: WaterCFr,
    [OBJECTIVE_CARD.CHERRY_A]: CherryAFr,
    [OBJECTIVE_CARD.CHERRY_B]: CherryBFr,
    [OBJECTIVE_CARD.CHERRY_C]: CherryCFr
  },
  en: {
    [OBJECTIVE_CARD.MOUNTAIN_A]: MountainAEn,
    [OBJECTIVE_CARD.MOUNTAIN_B]: MountainBEn,
    [OBJECTIVE_CARD.MOUNTAIN_C]: MountainCEn,
    [OBJECTIVE_CARD.VILLAGE_A]: VillageAEn,
    [OBJECTIVE_CARD.VILLAGE_B]: VillageBEn,
    [OBJECTIVE_CARD.VILLAGE_C]: VillageCEn,
    [OBJECTIVE_CARD.BAMBOO_A]: BambooAEn,
    [OBJECTIVE_CARD.BAMBOO_B]: BambooBEn,
    [OBJECTIVE_CARD.BAMBOO_C]: BambooCEn,
    [OBJECTIVE_CARD.WATER_A]: WaterAEn,
    [OBJECTIVE_CARD.WATER_B]: WaterBEn,
    [OBJECTIVE_CARD.WATER_C]: WaterCEn,
    [OBJECTIVE_CARD.CHERRY_A]: CherryAEn,
    [OBJECTIVE_CARD.CHERRY_B]: CherryBEn,
    [OBJECTIVE_CARD.CHERRY_C]: CherryCEn
  }
};

export const OBJECTIVE_CARD_BACK_IMAGES: Record<LANDSCAPE, string> = {
  [LANDSCAPE.MOUNTAIN]: MountainBack,
  [LANDSCAPE.VILLAGE]: VillageBack,
  [LANDSCAPE.BAMBOO]: BambooBack,
  [LANDSCAPE.WATER]: WaterBack,
  [LANDSCAPE.CHERRY]: CherryBack
};
