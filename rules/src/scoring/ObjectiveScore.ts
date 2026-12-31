import { OBJECTIVE_CARD } from '../material/ObjectiveCard';
import { scoreBambooA, scoreBambooB, scoreBambooC } from './BambooObjectives';
import { scoreCherryA, scoreCherryB, scoreCherryC } from './CherryObjectives';
import { scoreMountainA, scoreMountainB, scoreMountainC } from './MountainObjectives';
import { Objective } from './Objective';
import { PaintBoard } from './PaintBoard';
import { scoreVillageA, scoreVillageB, scoreVillageC } from './VillageObjectives';
import { scoreWaterA, scoreWaterB, scoreWaterC } from './WaterObjectives';

const OBJECTIVES: Record<OBJECTIVE_CARD, Objective> = {
  [OBJECTIVE_CARD.MOUNTAIN_A]: scoreMountainA,
  [OBJECTIVE_CARD.MOUNTAIN_B]: scoreMountainB,
  [OBJECTIVE_CARD.MOUNTAIN_C]: scoreMountainC,
  [OBJECTIVE_CARD.VILLAGE_A]: scoreVillageA,
  [OBJECTIVE_CARD.VILLAGE_B]: scoreVillageB,
  [OBJECTIVE_CARD.VILLAGE_C]: scoreVillageC,
  [OBJECTIVE_CARD.BAMBOO_A]: scoreBambooA,
  [OBJECTIVE_CARD.BAMBOO_B]: scoreBambooB,
  [OBJECTIVE_CARD.BAMBOO_C]: scoreBambooC,
  [OBJECTIVE_CARD.WATER_A]: scoreWaterA,
  [OBJECTIVE_CARD.WATER_B]: scoreWaterB,
  [OBJECTIVE_CARD.WATER_C]: scoreWaterC,
  [OBJECTIVE_CARD.CHERRY_A]: scoreCherryA,
  [OBJECTIVE_CARD.CHERRY_B]: scoreCherryB,
  [OBJECTIVE_CARD.CHERRY_C]: scoreCherryC
};

/** Points of an Objective card for a board, given the boards of the neighbouring Artists */
export const getObjectiveScore = (card: OBJECTIVE_CARD, board: PaintBoard, neighbours: PaintBoard[]): number => OBJECTIVES[card](board, neighbours);
