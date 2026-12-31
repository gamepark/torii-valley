import { XYCoordinates } from '@gamepark/rules-api';
import { PaintBoard } from './PaintBoard';

/** Points of an Objective card for a board, given the boards of the neighbouring Artists */
export type Objective = (board: PaintBoard, neighbours: PaintBoard[]) => number;

/** A group is 2 adjacent tiles or more (rulebook page 5), unless the card says otherwise */
const MIN_GROUP = 2;

export const isGroup = (group: XYCoordinates[]): boolean => group.length >= MIN_GROUP;

/** The size of the largest group, 0 without any */
export const getLargestSize = (groups: XYCoordinates[][]): number => Math.max(0, ...groups.map((group) => group.length));
