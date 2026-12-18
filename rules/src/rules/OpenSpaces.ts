import { MaterialRulesPart, XYCoordinates } from '@gamepark/rules-api';
import { LANDSCAPE } from '../material/Landscape';
import { LOCATION_TYPE } from '../material/LocationType';
import { MATERIAL_TYPE } from '../material/MaterialType';
import { getBambooSpaces, getOpenSpaces } from '../material/PaintBoardSpace';
import { PLAYER_COLOR } from '../PlayerColor';
import { RULE_ID } from './RuleId';
import { Seals } from './Seals';

/** The spaces of a Paint board where the Artist can place a tile, with the Bamboo Seal if they own it (rulebook page 5) */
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
    const bamboo = new Seals(this.game).owns(player, LANDSCAPE.BAMBOO) ? getBambooSpaces(filled) : [];
    return [...getOpenSpaces(filled), ...bamboo];
  }

  /** The space needs the Bamboo Seal: one of its supports is missing */
  public needsBamboo(player: PLAYER_COLOR, { x, y }: Partial<XYCoordinates>): boolean {
    return getBambooSpaces(this._filled(player)).some((space) => space.x === x && space.y === y);
  }
}
