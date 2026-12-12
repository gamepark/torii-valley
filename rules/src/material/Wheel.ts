export enum WHEEL {
  LARGE = 1,
  SMALL
}

/** Number of notches around each wheel (counted on the setup illustration of the rulebook, page 3) */
export const WHEEL_NOTCHES: Record<WHEEL, number> = {
  [WHEEL.LARGE]: 11,
  [WHEEL.SMALL]: 7
};
