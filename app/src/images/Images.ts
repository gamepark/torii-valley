import { Landscape, LandscapeTile } from '@gamepark/torii-valley/material/LandscapeTile'
import { ObjectiveCard } from '@gamepark/torii-valley/material/ObjectiveCard'
import { Wheel } from '@gamepark/torii-valley/material/Wheel'
import { PlayerColor } from '@gamepark/torii-valley/PlayerColor'
import BlueBoard from './boards/BlueBoard.webp'
import GreenBoard from './boards/GreenBoard.webp'
import OrangeBoard from './boards/OrangeBoard.webp'
import PinkBoard from './boards/PinkBoard.webp'
import BambooBack from './cards/back/BambooBack.webp'
import CherryBack from './cards/back/CherryBack.webp'
import MountainBack from './cards/back/MountainBack.webp'
import VillageBack from './cards/back/VillageBack.webp'
import WaterBack from './cards/back/WaterBack.webp'
import BambooAEn from './cards/en/BambooA.webp'
import BambooBEn from './cards/en/BambooB.webp'
import BambooCEn from './cards/en/BambooC.webp'
import CherryAEn from './cards/en/CherryA.webp'
import CherryBEn from './cards/en/CherryB.webp'
import CherryCEn from './cards/en/CherryC.webp'
import MountainAEn from './cards/en/MountainA.webp'
import MountainBEn from './cards/en/MountainB.webp'
import MountainCEn from './cards/en/MountainC.webp'
import VillageAEn from './cards/en/VillageA.webp'
import VillageBEn from './cards/en/VillageB.webp'
import VillageCEn from './cards/en/VillageC.webp'
import WaterAEn from './cards/en/WaterA.webp'
import WaterBEn from './cards/en/WaterB.webp'
import WaterCEn from './cards/en/WaterC.webp'
import BambooAFr from './cards/fr/BambooA.webp'
import BambooBFr from './cards/fr/BambooB.webp'
import BambooCFr from './cards/fr/BambooC.webp'
import CherryAFr from './cards/fr/CherryA.webp'
import CherryBFr from './cards/fr/CherryB.webp'
import CherryCFr from './cards/fr/CherryC.webp'
import MountainAFr from './cards/fr/MountainA.webp'
import MountainBFr from './cards/fr/MountainB.webp'
import MountainCFr from './cards/fr/MountainC.webp'
import VillageAFr from './cards/fr/VillageA.webp'
import VillageBFr from './cards/fr/VillageB.webp'
import VillageCFr from './cards/fr/VillageC.webp'
import WaterAFr from './cards/fr/WaterA.webp'
import WaterBFr from './cards/fr/WaterB.webp'
import WaterCFr from './cards/fr/WaterC.webp'
import BambooMat from './table/bamboo-mat.webp'
import Bamboo from './tiles/Bamboo.webp'
import BambooBrush from './tiles/BambooBrush.webp'
import BambooGreenTorii from './tiles/BambooGreenTorii.webp'
import BambooRedTorii from './tiles/BambooRedTorii.webp'
import BambooYellowTorii from './tiles/BambooYellowTorii.webp'
import Cherry from './tiles/Cherry.webp'
import CherryGreenTorii from './tiles/CherryGreenTorii.webp'
import CherryPurpleTorii from './tiles/CherryPurpleTorii.webp'
import CherryRedTorii from './tiles/CherryRedTorii.webp'
import Mountain from './tiles/Mountain.webp'
import MountainBlueTorii from './tiles/MountainBlueTorii.webp'
import MountainRedTorii from './tiles/MountainRedTorii.webp'
import MountainYellowTorii from './tiles/MountainYellowTorii.webp'
import Village from './tiles/Village.webp'
import VillageBlueTorii from './tiles/VillageBlueTorii.webp'
import VillageGreenTorii from './tiles/VillageGreenTorii.webp'
import VillagePurpleTorii from './tiles/VillagePurpleTorii.webp'
import VillageYellowTorii from './tiles/VillageYellowTorii.webp'
import Water from './tiles/Water.webp'
import WaterBlueTorii from './tiles/WaterBlueTorii.webp'
import WaterPurpleTorii from './tiles/WaterPurpleTorii.webp'
import WaterRedTorii from './tiles/WaterRedTorii.webp'
import Paintbrush from './tokens/Brush.webp'
import FirstPlayer from './tokens/FirstPlayer.webp'
import Scroll3 from './tokens/Scroll3.webp'
import Scroll4 from './tokens/Scroll4.webp'
import Scroll5 from './tokens/Scroll5.webp'
import BambooSeal from './tokens/seals/BambooSeal.webp'
import CherrySeal from './tokens/seals/CherrySeal.webp'
import MountainSeal from './tokens/seals/MountainSeal.webp'
import VillageSeal from './tokens/seals/VillageSeal.webp'
import WaterSeal from './tokens/seals/WaterSeal.webp'
import LargeWheel from './wheels/LargeWheel.webp'
import SmallWheel from './wheels/SmallWheel.webp'

export { BambooMat, FirstPlayer, Paintbrush }

export const wheelImages: Record<Wheel, string> = {
  [Wheel.Large]: LargeWheel,
  [Wheel.Small]: SmallWheel
}

export const paintBoardImages: Record<PlayerColor, string> = {
  [PlayerColor.Blue]: BlueBoard,
  [PlayerColor.Green]: GreenBoard,
  [PlayerColor.Orange]: OrangeBoard,
  [PlayerColor.Pink]: PinkBoard
}

export const landscapeTileImages: Record<LandscapeTile, string> = {
  [LandscapeTile.Mountain]: Mountain,
  [LandscapeTile.MountainRedTorii]: MountainRedTorii,
  [LandscapeTile.MountainYellowTorii]: MountainYellowTorii,
  [LandscapeTile.MountainBlueTorii]: MountainBlueTorii,
  [LandscapeTile.Village]: Village,
  [LandscapeTile.VillageYellowTorii]: VillageYellowTorii,
  [LandscapeTile.VillageGreenTorii]: VillageGreenTorii,
  [LandscapeTile.VillageBlueTorii]: VillageBlueTorii,
  [LandscapeTile.VillagePurpleTorii]: VillagePurpleTorii,
  [LandscapeTile.Bamboo]: Bamboo,
  [LandscapeTile.BambooRedTorii]: BambooRedTorii,
  [LandscapeTile.BambooYellowTorii]: BambooYellowTorii,
  [LandscapeTile.BambooGreenTorii]: BambooGreenTorii,
  [LandscapeTile.BambooBrush]: BambooBrush,
  [LandscapeTile.Water]: Water,
  [LandscapeTile.WaterRedTorii]: WaterRedTorii,
  [LandscapeTile.WaterBlueTorii]: WaterBlueTorii,
  [LandscapeTile.WaterPurpleTorii]: WaterPurpleTorii,
  [LandscapeTile.Cherry]: Cherry,
  [LandscapeTile.CherryRedTorii]: CherryRedTorii,
  [LandscapeTile.CherryGreenTorii]: CherryGreenTorii,
  [LandscapeTile.CherryPurpleTorii]: CherryPurpleTorii
}

/** The Objective cards carry text: one image per language. The other languages use the English cards. */
export const objectiveCardImages: Record<'fr' | 'en', Record<ObjectiveCard, string>> = {
  fr: {
    [ObjectiveCard.MountainA]: MountainAFr,
    [ObjectiveCard.MountainB]: MountainBFr,
    [ObjectiveCard.MountainC]: MountainCFr,
    [ObjectiveCard.VillageA]: VillageAFr,
    [ObjectiveCard.VillageB]: VillageBFr,
    [ObjectiveCard.VillageC]: VillageCFr,
    [ObjectiveCard.BambooA]: BambooAFr,
    [ObjectiveCard.BambooB]: BambooBFr,
    [ObjectiveCard.BambooC]: BambooCFr,
    [ObjectiveCard.WaterA]: WaterAFr,
    [ObjectiveCard.WaterB]: WaterBFr,
    [ObjectiveCard.WaterC]: WaterCFr,
    [ObjectiveCard.CherryA]: CherryAFr,
    [ObjectiveCard.CherryB]: CherryBFr,
    [ObjectiveCard.CherryC]: CherryCFr
  },
  en: {
    [ObjectiveCard.MountainA]: MountainAEn,
    [ObjectiveCard.MountainB]: MountainBEn,
    [ObjectiveCard.MountainC]: MountainCEn,
    [ObjectiveCard.VillageA]: VillageAEn,
    [ObjectiveCard.VillageB]: VillageBEn,
    [ObjectiveCard.VillageC]: VillageCEn,
    [ObjectiveCard.BambooA]: BambooAEn,
    [ObjectiveCard.BambooB]: BambooBEn,
    [ObjectiveCard.BambooC]: BambooCEn,
    [ObjectiveCard.WaterA]: WaterAEn,
    [ObjectiveCard.WaterB]: WaterBEn,
    [ObjectiveCard.WaterC]: WaterCEn,
    [ObjectiveCard.CherryA]: CherryAEn,
    [ObjectiveCard.CherryB]: CherryBEn,
    [ObjectiveCard.CherryC]: CherryCEn
  }
}

export const objectiveCardBackImages: Record<Landscape, string> = {
  [Landscape.Mountain]: MountainBack,
  [Landscape.Village]: VillageBack,
  [Landscape.Bamboo]: BambooBack,
  [Landscape.Water]: WaterBack,
  [Landscape.Cherry]: CherryBack
}

export const sealImages: Record<Landscape, string> = {
  [Landscape.Mountain]: MountainSeal,
  [Landscape.Village]: VillageSeal,
  [Landscape.Bamboo]: BambooSeal,
  [Landscape.Water]: WaterSeal,
  [Landscape.Cherry]: CherrySeal
}

/** The id of a Parchment is its value */
export const parchmentImages: Record<number, string> = {
  3: Scroll3,
  4: Scroll4,
  5: Scroll5
}
