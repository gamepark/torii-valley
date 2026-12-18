import { RULE_ID } from '@gamepark/torii-valley/rules/RuleId';
import { ComponentType } from 'react';
import { CherrySealHeader } from './CherrySealHeader';
import { ChooseSealHeader } from './ChooseSealHeader';
import { EndOfTurnHeader } from './EndOfTurnHeader';
import { MountainSealHeader } from './MountainSealHeader';
import { PlaceTileHeader } from './PlaceTileHeader';
import { VillageSealHeader } from './VillageSealHeader';

export const HEADERS: Partial<Record<RULE_ID, ComponentType>> = {
  [RULE_ID.PLACE_TILE]: PlaceTileHeader,
  [RULE_ID.VILLAGE_SEAL]: VillageSealHeader,
  [RULE_ID.MOUNTAIN_SEAL]: MountainSealHeader,
  [RULE_ID.CHOOSE_SEAL]: ChooseSealHeader,
  [RULE_ID.END_OF_TURN]: EndOfTurnHeader,
  [RULE_ID.CHERRY_SEAL]: CherrySealHeader
};
