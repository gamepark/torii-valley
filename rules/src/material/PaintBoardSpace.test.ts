import { describe, expect, it } from 'vitest';
import { getBoardSpaces, getOpenSpaces, getRowLength, getSupports, PAINT_BOARD_ROWS } from './PaintBoardSpace';

const space = (x: number, y: number) => ({ x, y });
const fullRows = (rows: number) => getBoardSpaces().filter(({ y }) => (y as number) <= rows);
const key = ({ x, y }: { x?: number; y?: number }) => `${x},${y}`;
const sorted = (spaces: { x?: number; y?: number }[]) => spaces.map(key).sort();

describe('Paint board geometry (spec 01, "The Paint board")', () => {
  it('has 8 rows, odd rows of 4 spaces and even rows of 3', () => {
    expect(PAINT_BOARD_ROWS).toBe(8);
    for (let row = 1; row <= PAINT_BOARD_ROWS; row++) expect(getRowLength(row)).toBe(row % 2 === 1 ? 4 : 3);
  });

  it('lists the 28 spaces, each once, from the bottom row to the top', () => {
    const spaces = getBoardSpaces();
    expect(spaces).toHaveLength(28);
    expect(new Set(spaces.map(key)).size).toBe(28);
    expect(spaces[0].y).toBe(1);
    expect(spaces[spaces.length - 1].y).toBe(8);
    expect(spaces.map(({ y }) => y)).toEqual(spaces.map(({ y }) => y).sort());
  });

  it('gives no support to the spaces of the bottom row', () => {
    for (let x = 0; x < 4; x++) expect(getSupports(space(x, 1))).toEqual([]);
  });

  it('rests an even-row space on the 2 spaces under it', () => {
    expect(sorted(getSupports(space(0, 2)))).toEqual(sorted([space(0, 1), space(1, 1)]));
    expect(sorted(getSupports(space(2, 4)))).toEqual(sorted([space(2, 3), space(3, 3)]));
  });

  it('rests a middle space of an odd row on its 2 diagonal spaces', () => {
    expect(sorted(getSupports(space(1, 3)))).toEqual(sorted([space(0, 2), space(1, 2)]));
    expect(sorted(getSupports(space(2, 5)))).toEqual(sorted([space(1, 4), space(2, 4)]));
  });

  it('rests an edge space of an odd row on the diagonal and on the tile 2 rows below', () => {
    expect(sorted(getSupports(space(0, 3)))).toEqual(sorted([space(0, 2), space(0, 1)]));
    expect(sorted(getSupports(space(3, 3)))).toEqual(sorted([space(2, 2), space(3, 1)]));
    expect(sorted(getSupports(space(3, 7)))).toEqual(sorted([space(2, 6), space(3, 5)]));
  });

  it('opens only the bottom row on an empty board', () => {
    expect(sorted(getOpenSpaces([]))).toEqual(sorted([0, 1, 2, 3].map((x) => space(x, 1))));
  });

  it('closes a space when one of its supports is missing', () => {
    const filled = [space(0, 1), space(1, 1), space(2, 1)];
    const open = sorted(getOpenSpaces(filled));
    expect(open).toContain(key(space(0, 2)));
    expect(open).toContain(key(space(1, 2)));
    expect(open).not.toContain(key(space(2, 2)));
    expect(open).toContain(key(space(3, 1)));
  });

  it('never offers a filled space', () => {
    const filled = fullRows(1);
    expect(sorted(getOpenSpaces(filled))).toEqual(sorted([0, 1, 2].map((x) => space(x, 2))));
  });

  it('opens an edge space only with its diagonal and its column support', () => {
    const filled = [...fullRows(1), space(0, 2), space(1, 2), space(2, 2)];
    expect(sorted(getOpenSpaces(filled))).toEqual(sorted([0, 1, 2, 3].map((x) => space(x, 3))));
    expect(sorted(getOpenSpaces(filled.filter((s) => key(s) !== key(space(3, 1)))))).toContain(key(space(3, 1)));
    expect(sorted(getOpenSpaces(filled.filter((s) => key(s) !== key(space(3, 1)))))).not.toContain(key(space(3, 3)));
  });

  it('opens nothing on a full board', () => {
    expect(getOpenSpaces(getBoardSpaces())).toEqual([]);
  });
});
