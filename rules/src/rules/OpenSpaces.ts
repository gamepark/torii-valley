import { MaterialRulesPart, XYCoordinates } from '@gamepark/rules-api';
import { LANDSCAPE } from '../material/Landscape';
import { LOCATION_TYPE } from '../material/LocationType';
import { MATERIAL_TYPE } from '../material/MaterialType';
import { getBambooSpaces, getOpenSpaces } from '../material/PaintBoardSpace';
import { PLAYER_COLOR } from '../PlayerColor';
import { RULE_ID } from './RuleId';
import { SealActivation } from './SealActivation';

/** The spaces of a Paint board where the Artist can place a tile, with the Bamboo Seal once they turned it on (rulebook pages 5 and 6) */
export class OpenSpaces extends MaterialRulesPart<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE, RULE_ID> {
  private _filled(player: PLAYER_COLOR): XYCoordinates[] {
    return this.material(MATERIAL_TYPE.LANDSCAPE_TILE)
      .location(LOCATION_TYPE.PAINT_BOARD_SPACE)
      .player(player)
      .getItems()
      .map(({ location }) => ({ x: location.x!, y: location.y! }));
  }

  public of(player: PLAYER_COLOR): XYCoordinates[] {
    const filled = this._filled(player);
    const bamboo = new SealActivation(this.game).isActive(player, LANDSCAPE.BAMBOO) ? getBambooSpaces(filled) : [];
    return [...getOpenSpaces(filled), ...bamboo];
  }

  /** Some space would open with the Bamboo Seal: it is worth turning on */
  public hasBambooSpaces(player: PLAYER_COLOR): boolean {
    return getBambooSpaces(this._filled(player)).length > 0;
  }

  /** The space needs the Bamboo Seal: one of its supports is missing */
  public needsBamboo(player: PLAYER_COLOR, { x, y }: Partial<XYCoordinates>): boolean {
    return getBambooSpaces(this._filled(player)).some((space) => space.x === x && space.y === y);
  }
}
