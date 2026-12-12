import { describe, expect, it } from 'vitest';
import { getParchmentStack, PARCHMENT } from './Parchment';

describe('Parchment stack', () => {
  it('depends on the player count, from the bottom of the stack to the top (rulebook page 3)', () => {
    expect(getParchmentStack(2)).toEqual([PARCHMENT.THREE, PARCHMENT.FIVE]);
    expect(getParchmentStack(3)).toEqual([PARCHMENT.THREE, PARCHMENT.FOUR, PARCHMENT.FIVE]);
    expect(getParchmentStack(4)).toEqual([PARCHMENT.THREE, PARCHMENT.FOUR, PARCHMENT.FOUR, PARCHMENT.FIVE]);
  });
});
