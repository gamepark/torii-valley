import { isMoveItemType, isSelectItemType, ItemMove, MaterialMove, PlayerTurnRule } from '@gamepark/rules-api';
import { LOCATION_TYPE } from '../material/LocationType';
import { MATERIAL_TYPE } from '../material/MaterialType';
import { getOpenSpaces } from '../material/PaintBoardSpace';
import { PAINTBRUSH_PLACE } from '../material/Paintbrush';
import { WHEEL, WHEEL_NOTCHES } from '../material/Wheel';
import { PLAYER_COLOR } from '../PlayerColor';
import { AvailableTiles } from './AvailableTiles';
import { MEMORY } from './Memory';
import { PlacementEffects } from './PlacementEffects';
import { RULE_ID } from './RuleId';

/**
 * The Artist takes an available tile around a wheel and places it on an open space of their Paint board, in one move
 * (rulebook pages 4 and 5). An emptied wheel is refilled at once.
 */
export class PlaceTileRule extends PlayerTurnRule<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE, RULE_ID> {
  /** The Paintbrush taken last turn has been protected for a whole round: it leaves the board (Damien's ruling, open question 1 of docs/specs/01-turn-and-rule-ids.md) */
  public onRuleStart(): MaterialMove<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE, RULE_ID>[] {
    return this.material(MATERIAL_TYPE.PAINTBRUSH)
      .location(LOCATION_TYPE.PLAYER_PAINTBRUSH)
      .player(this.player)
      .locationId(PAINTBRUSH_PLACE.ON_BOARD)
      .moveItems({ type: LOCATION_TYPE.PLAYER_PAINTBRUSH, player: this.player, id: PAINTBRUSH_PLACE.BESIDE_BOARD });
  }

  public getPlayerMoves(): MaterialMove<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE, RULE_ID>[] {
    const spaces = getOpenSpaces(this._boardTiles.getItems().map(({ location }) => ({ x: location.x!, y: location.y! })));
    const tiles = new AvailableTiles(this.game).takeableBy(this.player);
    return spaces.flatMap(({ x, y }) => tiles.moveItems({ type: LOCATION_TYPE.PAINT_BOARD_SPACE, player: this.player, x, y }));
  }

  public beforeItemMove(move: ItemMove<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE>): MaterialMove<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE, RULE_ID>[] {
    if (!isMoveItemType(MATERIAL_TYPE.LANDSCAPE_TILE)(move)) return [];
    const { type, id } = this.material(MATERIAL_TYPE.LANDSCAPE_TILE).getItem(move.itemIndex).location;
    if (type === LOCATION_TYPE.WHEEL_NOTCH && new AvailableTiles(this.game).notchTiles(id).length === 1) this.memorize(MEMORY.EMPTIED_WHEEL, id);
    if (move.location.type !== LOCATION_TYPE.PAINT_BOARD_SPACE) return [];
    return new PlacementEffects(this.game).getEffects(move.itemIndex, move.location);
  }

  public afterItemMove(move: ItemMove<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE>): MaterialMove<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE, RULE_ID>[] {
    if (isSelectItemType(MATERIAL_TYPE.LANDSCAPE_TILE)(move)) return move.selected === false ? [] : this._unselectOtherTiles(move.itemIndex);
    if (!isMoveItemType(MATERIAL_TYPE.LANDSCAPE_TILE)(move) || move.location.type !== LOCATION_TYPE.PAINT_BOARD_SPACE) return [];
    const emptiedWheel = this.remind<WHEEL | undefined>(MEMORY.EMPTIED_WHEEL);
    this.forget(MEMORY.EMPTIED_WHEEL);
    return [...(emptiedWheel != null ? this._refill(emptiedWheel) : []), this.startRule(RULE_ID.END_OF_TURN)];
  }

  /** Selecting a tile with a click (a local move of the app) deselects the one selected before */
  private _unselectOtherTiles(selected: number): MaterialMove<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE, RULE_ID>[] {
    const tiles = this.material(MATERIAL_TYPE.LANDSCAPE_TILE);
    return tiles
      .selected()
      .getIndexes()
      .filter((index) => index !== selected)
      .map((index) => tiles.index(index).unselectItem());
  }

  private get _boardTiles() {
    return this.material(MATERIAL_TYPE.LANDSCAPE_TILE).location(LOCATION_TYPE.PAINT_BOARD_SPACE).player(this.player);
  }

  /** The emptied wheel is refilled from the bag, one tile per notch, from notch 0 (an arrow) clockwise (rulebook page 4) */
  private _refill(wheel: WHEEL): MaterialMove<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE, RULE_ID>[] {
    const bag = this.material(MATERIAL_TYPE.LANDSCAPE_TILE).location(LOCATION_TYPE.BAG);
    return bag
      .getIndexes()
      .slice(0, WHEEL_NOTCHES[wheel])
      .map((index, x) => bag.index(index).moveItem({ type: LOCATION_TYPE.WHEEL_NOTCH, id: wheel, x }));
  }
}
