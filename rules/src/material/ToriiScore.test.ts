import { describe, expect, it } from 'vitest';
import { TORII_COLOR } from './ToriiColor';
import { getToriiScore } from './ToriiScore';

const collection = (red: number, yellow: number, green: number, blue: number, purple: number) => ({
  [TORII_COLOR.RED]: red,
  [TORII_COLOR.YELLOW]: yellow,
  [TORII_COLOR.GREEN]: green,
  [TORII_COLOR.BLUE]: blue,
  [TORII_COLOR.PURPLE]: purple
});

describe('Torii score (rulebook page 4)', () => {
  it('scores nothing without Torii, nor for a lone Torii', () => {
    expect(getToriiScore(collection(0, 0, 0, 0, 0))).toBe(0);
    expect(getToriiScore(collection(3, 0, 0, 0, 0))).toBe(0);
  });

  it('scores 2, 4, 7 or 10 for a set of 2 to 5 different colors', () => {
    expect(getToriiScore(collection(1, 1, 0, 0, 0))).toBe(2);
    expect(getToriiScore(collection(1, 1, 1, 0, 0))).toBe(4);
    expect(getToriiScore(collection(1, 1, 1, 1, 0))).toBe(7);
    expect(getToriiScore(collection(1, 1, 1, 1, 1))).toBe(10);
  });

  it('makes the sets as large as possible', () => {
    expect(getToriiScore(collection(2, 2, 1, 0, 0))).toBe(4 + 2);
    expect(getToriiScore(collection(3, 1, 1, 1, 1))).toBe(10);
  });
});
