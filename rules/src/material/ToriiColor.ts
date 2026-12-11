import { getEnumValues } from '@gamepark/rules-api';

export enum TORII_COLOR {
  RED = 1,
  YELLOW,
  GREEN,
  BLUE,
  PURPLE
}

export const TORII_COLORS = getEnumValues(TORII_COLOR);
