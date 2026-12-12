const HALF_RATIO = 0.5;

/** Half a length: from the edge of a piece to its center, or the reverse */
export const half = (length: number) => length * HALF_RATIO;

/** Image measures are in pixels, at 100 px per cm */
const PIXELS_PER_CM = 100;

export const pixelsToCm = (pixels: number) => pixels / PIXELS_PER_CM;
