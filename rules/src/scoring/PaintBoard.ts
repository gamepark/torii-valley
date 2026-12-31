import { createAdjacentGroups, XYCoordinates } from '@gamepark/rules-api';
import { LANDSCAPE } from '../material/Landscape';
import { BOARD_COLUMNS, BOARD_GRID_SYSTEM, COLUMN_LENGTH, getAdjacentSpaces, toHexagon } from '../material/PaintBoardGrid';
import { isSameSpace } from '../material/PaintBoardSpace';

export type PaintedSpace = XYCoordinates & { landscape: LANDSCAPE };

/** The Landscapes painted on a Paint board, as the Objectives read them */
export class PaintBoard {
  public constructor(private readonly _painted: PaintedSpace[]) {}

  /** The spaces that hold a tile of the Landscape */
  public getSpaces(landscape: LANDSCAPE): XYCoordinates[] {
    return this._painted.filter((space) => space.landscape === landscape).map(({ x, y }) => ({ x, y }));
  }

  /** The adjacent tiles of the Landscape, grouped; a tile alone is a group of 1 */
  public getGroups(landscape: LANDSCAPE): XYCoordinates[][] {
    const spaces = this.getSpaces(landscape);
    const grid = Array.from({ length: COLUMN_LENGTH }, () => Array<number>(BOARD_COLUMNS).fill(0));
    const hexagons = spaces.map(toHexagon);
    for (const { x, y } of hexagons) grid[y][x] = 1;
    const groups = createAdjacentGroups(grid, { hexGridSystem: BOARD_GRID_SYSTEM });
    const distinct = new Set(hexagons.map(({ x, y }) => groups[y][x]));
    return [...distinct].map((group) => spaces.filter((_, index) => groups[hexagons[index].y][hexagons[index].x] === group));
  }

  /** The Landscapes of the tiles adjacent to a space, one per tile */
  public getAdjacentLandscapes(space: XYCoordinates): LANDSCAPE[] {
    const adjacent = getAdjacentSpaces(space);
    return this._painted.filter((painted) => adjacent.some(isSameSpace(painted))).map(({ landscape }) => landscape);
  }
}
