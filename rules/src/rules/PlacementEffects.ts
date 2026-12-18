import { Location, MaterialItem, MaterialMove, MaterialRulesPart } from '@gamepark/rules-api';
import { getLandscape, hasBrush, LANDSCAPE_TILE } from '../material/LandscapeTile';
import { LOCATION_TYPE } from '../material/LocationType';
import { MATERIAL_TYPE } from '../material/MaterialType';
import { PARCHMENT_SPACE } from '../material/PaintBoardSpace';
import { PAINTBRUSH_PLACE } from '../material/Paintbrush';
import { PLAYER_COLOR } from '../PlayerColor';
import { AvailableTiles } from './AvailableTiles';
import { RULE_ID } from './RuleId';
import { SealEffects } from './SealEffects';

type Move = MaterialMove<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE, RULE_ID>;

/**
 * What placing a tile on a Paint board triggers, computed before the tile moves (docs/specs/01-turn-and-rule-ids.md,
 * "Consequences of the placement"): the Paintbrush used goes back to the mat, the Seals used go back to the supply, the
 * Parchment, the Paintbrush tile, and the Seal row completed is remembered.
 */
export class PlacementEffects extends MaterialRulesPart<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE, RULE_ID> {
  public getEffects(tileIndex: number, location: Partial<Location<PLAYER_COLOR, LOCATION_TYPE>>): Move[] {
    const tile = this.material(MATERIAL_TYPE.LANDSCAPE_TILE).getItem<LANDSCAPE_TILE>(tileIndex);
    const player = location.player!;
    const takesPaintbrush = hasBrush(tile.id);
    const replacing =
      this.material(MATERIAL_TYPE.LANDSCAPE_TILE)
        .location(LOCATION_TYPE.PAINT_BOARD_SPACE)
        .player(player)
        .location((space) => space.x === location.x && space.y === location.y).length > 0;
    const sealEffects = new SealEffects(this.game);
    if (!replacing) sealEffects.rememberSealRow(tileIndex, location);
    return [
      ...(takesPaintbrush ? [] : this._usedPaintbrush(tileIndex, tile, player)),
      ...(replacing ? [] : sealEffects.getUsedSeals(tileIndex, location)),
      ...this._parchmentEffects(tile.id, location),
      ...(takesPaintbrush ? this._takenPaintbrush(player) : [])
    ];
  }

  /** Step 1: the Paintbrush used to take a tile no arrow nor empty notch made available goes back to the mat */
  private _usedPaintbrush(tileIndex: number, tile: MaterialItem<PLAYER_COLOR, LOCATION_TYPE, LANDSCAPE_TILE>, player: PLAYER_COLOR): Move[] {
    const availableTiles = new AvailableTiles(this.game);
    const used =
      availableTiles.ownsPaintbrush(player) && tile.location.type === LOCATION_TYPE.WHEEL_NOTCH && !availableTiles.usualTiles.getIndexes().includes(tileIndex);
    return used ? [this.material(MATERIAL_TYPE.PAINTBRUSH).moveItem({ type: LOCATION_TYPE.PAINTBRUSH_SPACE })] : [];
  }

  /**
   * Step 4: a Paintbrush tile takes the Paintbrush onto the board, unless it is already ON_BOARD (another Artist's board:
   * the Artist's own Paintbrush is moved beside their board at the start of their turn). A Paintbrush tile taken with the
   * Paintbrush skips step 1, so the Paintbrush comes back on the board instead of going to the mat.
   */
  private _takenPaintbrush(player: PLAYER_COLOR): Move[] {
    const paintbrush = this.material(MATERIAL_TYPE.PAINTBRUSH);
    const { type, id } = paintbrush.getItem()!.location;
    if (type === LOCATION_TYPE.PLAYER_PAINTBRUSH && id === PAINTBRUSH_PLACE.ON_BOARD) return [];
    return [paintbrush.moveItem({ type: LOCATION_TYPE.PLAYER_PAINTBRUSH, player, id: PAINTBRUSH_PLACE.ON_BOARD })];
  }

  /** Step 3: a tile of the Landscape of the large wheel's centre tile on the Parchment space wins the top Parchment (the highest x of the stack) */
  private _parchmentEffects(tile: LANDSCAPE_TILE, { player, x, y }: Partial<Location<PLAYER_COLOR, LOCATION_TYPE>>): Move[] {
    if (x !== PARCHMENT_SPACE.x || y !== PARCHMENT_SPACE.y) return [];
    if (this.material(MATERIAL_TYPE.PARCHMENT).location(LOCATION_TYPE.PLAYER_PARCHMENT).player(player).length > 0) return [];
    const centre = this.material(MATERIAL_TYPE.LANDSCAPE_TILE).location(LOCATION_TYPE.WHEEL_CENTER).getItem<LANDSCAPE_TILE>();
    if (!centre || getLandscape(centre.id) !== getLandscape(tile)) return [];
    return this.material(MATERIAL_TYPE.PARCHMENT)
      .location(LOCATION_TYPE.PARCHMENT_STACK)
      .maxBy(({ location }) => location.x!)
      .moveItems({ type: LOCATION_TYPE.PLAYER_PARCHMENT, player });
  }
}
