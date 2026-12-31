import { Location, MaterialMove, MaterialRulesPart } from '@gamepark/rules-api';
import { LANDSCAPE } from '../material/Landscape';
import { getLandscape, LANDSCAPE_TILE } from '../material/LandscapeTile';
import { LOCATION_TYPE } from '../material/LocationType';
import { MATERIAL_TYPE } from '../material/MaterialType';
import { getRowLength, SEAL_ROWS } from '../material/PaintBoardSpace';
import { PLAYER_COLOR } from '../PlayerColor';
import { MEMORY } from './Memory';
import { OpenSpaces } from './OpenSpaces';
import { RULE_ID } from './RuleId';
import { Seals } from './Seals';

type Move = MaterialMove<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE, RULE_ID>;

/** The Seals a tile placed on an empty space uses, and the Seal row it completes (docs/specs/01-turn-and-rule-ids.md, steps 2 and 5) */
export class SealEffects extends MaterialRulesPart<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE, RULE_ID> {
  /** Step 2: the Bamboo Seal (one support missing) and the Mountain Seal (reserved tile placed) go back to the supply */
  public getUsedSeals(tileIndex: number, location: Partial<Location<PLAYER_COLOR, LOCATION_TYPE>>): Move[] {
    const seals = new Seals(this.game);
    const player = location.player!;
    const usesBamboo = new OpenSpaces(this.game).needsBamboo(player, location);
    const usesMountain = this.material(MATERIAL_TYPE.LANDSCAPE_TILE).getItem(tileIndex).location.type === LOCATION_TYPE.ON_SEAL;
    return [...(usesBamboo ? [seals.returnToSupply(LANDSCAPE.BAMBOO)] : []), ...(usesMountain ? [seals.returnToSupply(LANDSCAPE.MOUNTAIN)] : [])];
  }

  /** Step 5: the tile fills a Seal row with 3 different Landscapes: the Artist will choose a Seal (rulebook page 6) */
  public rememberSealRow(tileIndex: number, { player, y }: Partial<Location<PLAYER_COLOR, LOCATION_TYPE>>): void {
    if (y === undefined || !SEAL_ROWS.includes(y)) return;
    const row = this.material(MATERIAL_TYPE.LANDSCAPE_TILE)
      .location(LOCATION_TYPE.PAINT_BOARD_SPACE)
      .player(player)
      .location((location) => location.y === y)
      .getItems<LANDSCAPE_TILE>();
    const landscapes = new Set([...row, this.material(MATERIAL_TYPE.LANDSCAPE_TILE).getItem<LANDSCAPE_TILE>(tileIndex)].map((tile) => getLandscape(tile.id)));
    if (row.length + 1 === getRowLength(y) && landscapes.size === getRowLength(y)) this.memorize(MEMORY.SEAL_ROW, y);
  }
}
