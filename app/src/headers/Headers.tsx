import { RULE_ID } from '@gamepark/torii-valley/rules/RuleId';
import { ComponentType } from 'react';
import { EndOfTurnHeader } from './EndOfTurnHeader';
import { PlaceTileHeader } from './PlaceTileHeader';

export const HEADERS: Partial<Record<RULE_ID, ComponentType>> = {
  [RULE_ID.PLACE_TILE]: PlaceTileHeader,
  [RULE_ID.END_OF_TURN]: EndOfTurnHeader
};
