import { describe, expect, it } from 'vitest';
import { getAvailableNotches, WHEEL, WHEEL_NOTCHES } from './Wheel';

const allNotches = (wheel: WHEEL) => Array.from({ length: WHEEL_NOTCHES[wheel] }, (_, x) => x);
const sorted = (notches: number[]) => [...notches].sort((a, b) => a - b);

describe('Available notches (rulebook page 4)', () => {
  it('offers only the 2 arrow notches on a full wheel', () => {
    expect(sorted(getAvailableNotches(WHEEL.LARGE, allNotches(WHEEL.LARGE)))).toEqual([0, 10]);
    expect(sorted(getAvailableNotches(WHEEL.SMALL, allNotches(WHEEL.SMALL)))).toEqual([0, 6]);
  });

  it('offers the neighbours of an empty notch', () => {
    const filled = allNotches(WHEEL.LARGE).filter((x) => x !== 0);
    expect(sorted(getAvailableNotches(WHEEL.LARGE, filled))).toEqual([1, 10]);
  });

  it('offers both neighbours of a hole in the middle', () => {
    const filled = allNotches(WHEEL.LARGE).filter((x) => x !== 5);
    expect(sorted(getAvailableNotches(WHEEL.LARGE, filled))).toEqual([0, 4, 6, 10]);
  });

  it('goes round the wheel: the neighbour of notch 0 is the last notch', () => {
    const filled = allNotches(WHEEL.SMALL).filter((x) => x !== 6);
    expect(sorted(getAvailableNotches(WHEEL.SMALL, filled))).toEqual([0, 5]);
    const withoutFirst = allNotches(WHEEL.SMALL).filter((x) => x !== 0);
    expect(sorted(getAvailableNotches(WHEEL.SMALL, withoutFirst))).toEqual([1, 6]);
  });

  it('offers a lone tile', () => {
    expect(getAvailableNotches(WHEEL.LARGE, [4])).toEqual([4]);
  });

  it('offers nothing on an empty wheel', () => {
    expect(getAvailableNotches(WHEEL.SMALL, [])).toEqual([]);
  });

  it('does not offer an empty notch', () => {
    expect(getAvailableNotches(WHEEL.LARGE, [0, 1])).not.toContain(2);
  });
});
