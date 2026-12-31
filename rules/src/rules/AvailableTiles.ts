import { Material, MaterialRulesPart } from '@gamepark/rules-api';
import { LOCATION_TYPE } from '../material/LocationType';
import { MATERIAL_TYPE } from '../material/MaterialType';
import { getAvailableNotches, WHEEL } from '../material/Wheel';
import { PLAYER_COLOR } from '../PlayerColor';
import { RULE_ID } from './RuleId';

/** The wheel tiles an Artist can take (rulebook page 5), with or without the Paintbrush */
export class AvailableTiles extends MaterialRulesPart<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE, RULE_ID> {
  /** The tiles of the notches of a wheel, or of both wheels; never the centre tile */
  public notchTiles(wheel?: WHEEL): Material<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE> {
    const tiles = this.material(MATERIAL_TYPE.LANDSCAPE_TILE).location(LOCATION_TYPE.WHEEL_NOTCH);
    return wheel === undefined ? tiles : tiles.locationId(wheel);
  }

  /** The tiles anyone can take: the ones the arrows point at, and the neighbours of an empty notch */
  public get usualTiles(): Material<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE> {
    return this.notchTiles().filter(({ location }) => {
      const filled = this.notchTiles(location.id)
        .getItems()
        .map((item) => item.location.x!);
      return getAvailableNotches(location.id, filled).includes(location.x!);
    });
  }

  /** Whether the player holds the Paintbrush, on or beside their board: then every notch tile is takeable */
  public ownsPaintbrush(player: PLAYER_COLOR): boolean {
    return this.material(MATERIAL_TYPE.PAINTBRUSH).location(LOCATION_TYPE.PLAYER_PAINTBRUSH).player(player).length > 0;
  }

  public takeableBy(player: PLAYER_COLOR): Material<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE> {
    return this.ownsPaintbrush(player) ? this.notchTiles() : this.usualTiles;
  }
}
