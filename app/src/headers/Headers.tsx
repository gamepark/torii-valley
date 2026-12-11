import { RULE_ID } from '@gamepark/torii-valley/rules/RuleId';
import { ComponentType } from 'react';
import { TheFirstStepHeader } from './TheFirstStepHeader';

export const HEADERS: Partial<Record<RULE_ID, ComponentType>> = {
  [RULE_ID.THE_FIRST_STEP]: TheFirstStepHeader
};
