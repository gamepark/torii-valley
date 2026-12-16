export enum WHEEL {
  LARGE = 1,
  SMALL
}

/** Number of notches around each wheel (counted on the setup illustration of the rulebook, page 3) */
export const WHEEL_NOTCHES: Record<WHEEL, number> = {
  [WHEEL.LARGE]: 11,
  [WHEEL.SMALL]: 7
};

/**
 * The notches whose tile is available (rulebook page 4): the notches the 2 arrows point at (the first and the last one),
 * and the notches next to an empty notch. `filled` lists the notches that hold a tile.
 */
export const getAvailableNotches = (wheel: WHEEL, filled: number[]): number[] => {
  const notches = WHEEL_NOTCHES[wheel];
  const lastNotch = notches - 1;
  const isEmpty = (x: number) => !filled.includes((x + notches) % notches);
  return filled.filter((x) => x === 0 || x === lastNotch || isEmpty(x - 1) || isEmpty(x + 1));
};
