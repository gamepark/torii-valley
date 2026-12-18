import { Material, MaterialRulesPart } from '@gamepark/rules-api';
import { LANDSCAPE } from '../material/Landscape';
import { getLandscape, LANDSCAPE_TILE } from '../material/LandscapeTile';
import { LOCATION_TYPE } from '../material/LocationType';
import { MATERIAL_TYPE } from '../material/MaterialType';
import { PLAYER_COLOR } from '../PlayerColor';
import { RULE_ID } from './RuleId';

/** Who owns which Seal, and what the Seals hold (rulebook pages 6 and 7) */
export class Seals extends MaterialRulesPart<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE, RULE_ID> {
  /** The Seal of a Landscape, if the Artist owns it */
  public owned(player: PLAYER_COLOR, landscape: LANDSCAPE): Material<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE> {
    return this.material(MATERIAL_TYPE.SEAL).location(LOCATION_TYPE.PLAYER_SEALS).player(player).id(landscape);
  }

  public owns(player: PLAYER_COLOR, landscape: LANDSCAPE): boolean {
    return this.owned(player, landscape).length > 0;
  }

  /** The Artist who owns the Seal of a Landscape, if any */
  public ownerOf(landscape: LANDSCAPE): PLAYER_COLOR | undefined {
    return this.material(MATERIAL_TYPE.SEAL).location(LOCATION_TYPE.PLAYER_SEALS).id(landscape).getItem()?.location.player;
  }

  /** The tile reserved on the Mountain Seal */
  public get reservedTile(): Material<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE> {
    const seal = this.material(MATERIAL_TYPE.SEAL).id(LANDSCAPE.MOUNTAIN).getIndex();
    return this.material(MATERIAL_TYPE.LANDSCAPE_TILE).location(LOCATION_TYPE.ON_SEAL).parent(seal);
  }

  /** The Seals still in the supply that match a Landscape of a completed Seal row of the Artist */
  public fitting(player: PLAYER_COLOR, row: number): Material<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE> {
    const landscapes = this.material(MATERIAL_TYPE.LANDSCAPE_TILE)
      .location(LOCATION_TYPE.PAINT_BOARD_SPACE)
      .player(player)
      .location((location) => location.y === row)
      .getItems<LANDSCAPE_TILE>()
      .map((tile) => getLandscape(tile.id));
    return this.material(MATERIAL_TYPE.SEAL)
      .location(LOCATION_TYPE.SEAL_SUPPLY)
      .id<LANDSCAPE>((landscape) => landscapes.includes(landscape));
  }

  /** The Seal goes back to the supply after its use */
  public returnToSupply(landscape: LANDSCAPE) {
    return this.material(MATERIAL_TYPE.SEAL).id(landscape).moveItem({ type: LOCATION_TYPE.SEAL_SUPPLY });
  }
}
