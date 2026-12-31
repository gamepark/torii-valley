import { XYCoordinates } from '@gamepark/rules-api';
import { describe, expect, it } from 'vitest';
import { LANDSCAPE } from '../material/Landscape';
import { painted, paintBoard, spaces } from '../testing/ScoringTestGame';

const { WATER, BAMBOO, VILLAGE } = LANDSCAPE;
const key = ({ x, y }: XYCoordinates) => `${x},${y}`;
const sorted = (groups: XYCoordinates[][]) => groups.map((group) => group.map(key).sort().join(' ')).sort();
const groupsOf = (list: string) => sorted(paintBoard(painted(WATER, list)).getGroups(WATER));

describe('PaintBoard', () => {
  it('gives the spaces of a Landscape only', () => {
    const board = paintBoard(painted(WATER, '0,1 1,8'), painted(BAMBOO, '1,1'));
    expect(board.getSpaces(WATER).map(key).sort()).toEqual(['0,1', '1,8']);
    expect(board.getSpaces(VILLAGE)).toEqual([]);
  });

  it('has no group on an empty board', () => expect(paintBoard().getGroups(WATER)).toEqual([]));

  it('gives a tile alone as a group of 1, and 2 tiles side by side as 2 groups', () => expect(groupsOf('0,1 1,1')).toEqual(['0,1', '1,1']));

  it.each([
    ['1,3', '0,2'],
    ['1,3', '1,2'],
    ['1,3', '0,4'],
    ['1,3', '1,4'],
    ['1,3', '1,1'],
    ['1,3', '1,5'],
    ['1,4', '1,3'],
    ['1,4', '2,3'],
    ['1,4', '1,5'],
    ['1,4', '2,5'],
    ['1,4', '1,2'],
    ['1,4', '1,6']
  ])('joins %s and %s', (first, second) => expect(groupsOf(`${first} ${second}`)).toHaveLength(1));

  it.each([
    ['1,3', '0,3'],
    ['1,3', '2,3'],
    ['1,4', '0,4'],
    ['1,3', '2,2'],
    ['1,4', '0,3'],
    ['1,4', '3,5'],
    ['0,1', '0,5'],
    ['3,1', '0,2']
  ])('does not join %s and %s', (first, second) => expect(groupsOf(`${first} ${second}`)).toHaveLength(2));

  it('joins a chain through a same column pair', () => expect(groupsOf('0,1 0,3 0,4 3,3')).toEqual(['0,1 0,3 0,4', '3,3']));

  it('does not join tiles through another Landscape', () => {
    expect(sorted(paintBoard(painted(WATER, '0,1 1,3'), painted(BAMBOO, '0,2')).getGroups(WATER))).toEqual(['0,1', '1,3']);
  });

  it('lists the Landscape of each adjacent tile, whether the space is filled or not', () => {
    const board = paintBoard(painted(WATER, '0,2 1,2'), painted(BAMBOO, '1,3'), painted(VILLAGE, '0,1 2,1'));
    const [space] = spaces('1,1');
    expect(board.getAdjacentLandscapes(space).sort()).toEqual([BAMBOO, WATER, WATER].sort());
  });
});
