export enum Wheel {
  Large = 1,
  Small
}

/** Number of notches around each wheel (counted on the setup illustration of the rulebook, page 3) */
export const wheelNotches: Record<Wheel, number> = {
  [Wheel.Large]: 11,
  [Wheel.Small]: 7
}
