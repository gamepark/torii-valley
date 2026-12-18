import { CustomMove, isCustomMoveType, isMoveItemType, ItemMove, Location, MaterialMove, PlayerTurnRule } from '@gamepark/rules-api';
import { LOCATION_TYPE } from '../material/LocationType';
import { MATERIAL_TYPE } from '../material/MaterialType';
import { LANDSCAPE } from '../material/Landscape';
import { PAINTBRUSH_PLACE } from '../material/Paintbrush';
import { WHEEL } from '../material/Wheel';
import { PLAYER_COLOR } from '../PlayerColor';
import { AvailableTiles } from './AvailableTiles';
import { isBoardPlacement } from './BoardPlacement';
import { CUSTOM_MOVE_TYPE } from './CustomMoveType';
import { MEMORY } from './Memory';
import { OpenSpaces } from './OpenSpaces';
import { PlacementEffects } from './PlacementEffects';
import { RULE_ID } from './RuleId';
import { SealActivation } from './SealActivation';
import { Seals } from './Seals';
import { TurnFlow } from './TurnFlow';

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
    const seals = new Seals(this.game);
    const tiles = new AvailableTiles(this.game).takeableBy(this.player);
    const reserved = seals.owns(this.player, LANDSCAPE.MOUNTAIN) ? seals.reservedTile.getIndexes() : [];
    const placeable = this.material(MATERIAL_TYPE.LANDSCAPE_TILE).index([...tiles.getIndexes(), ...reserved]);
    const openSpaces = new OpenSpaces(this.game);
    const placements = openSpaces
      .of(this.player)
      .flatMap(({ x, y }) => placeable.moveItems({ type: LOCATION_TYPE.PAINT_BOARD_SPACE, player: this.player, x, y }));
    const activation = new SealActivation(this.game);
    const swaps = this._waterSwaps();
    const usable = [...(swaps.length ? [LANDSCAPE.WATER] : []), ...(openSpaces.hasBambooSpaces(this.player) ? [LANDSCAPE.BAMBOO] : [])];
    return [
      ...placements,
      ...(activation.isActive(this.player, LANDSCAPE.WATER) ? swaps : []),
      ...activation.useMoves(this.player, usable),
      ...this._villageSeal()
    ];
  }

  /** "Use" turns on the power of the Water or Bamboo Seal: its moves are then offered */
  public onCustomMove(move: CustomMove): MaterialMove<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE, RULE_ID>[] {
    if (isCustomMoveType(CUSTOM_MOVE_TYPE.USE_SEAL)(move)) new SealActivation(this.game).activate(this.player, move.data);
    return [];
  }

  public beforeItemMove(move: ItemMove<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE>): MaterialMove<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE, RULE_ID>[] {
    if (!isMoveItemType(MATERIAL_TYPE.LANDSCAPE_TILE)(move)) return [];
    const { location } = this.material(MATERIAL_TYPE.LANDSCAPE_TILE).getItem(move.itemIndex);
    if (move.location.type === LOCATION_TYPE.WHEEL_NOTCH) return location.type === LOCATION_TYPE.WHEEL_NOTCH ? this._swap(location, move.location) : [];
    if (move.location.type !== LOCATION_TYPE.PAINT_BOARD_SPACE) return [];
    if (location.type === LOCATION_TYPE.WHEEL_NOTCH && new AvailableTiles(this.game).notchTiles(location.id).length === 1)
      this.memorize(MEMORY.EMPTIED_WHEEL, location.id);
    return new PlacementEffects(this.game).getEffects(move.itemIndex, move.location);
  }

  public afterItemMove(move: ItemMove<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE>): MaterialMove<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE, RULE_ID>[] {
    if (isMoveItemType(MATERIAL_TYPE.SEAL)(move) && this.material(MATERIAL_TYPE.SEAL).getItem(move.itemIndex).id === LANDSCAPE.VILLAGE)
      return [this.startRule(RULE_ID.VILLAGE_SEAL)];
    if (!isBoardPlacement(move)) return [];
    new SealActivation(this.game).clear(this.player);
    const emptiedWheel = this.remind<WHEEL | undefined>(MEMORY.EMPTIED_WHEEL);
    const flow = new TurnFlow(this.game);
    if (emptiedWheel == null) return flow.continueTurn(this.player);
    return flow.refill(emptiedWheel, this.player);
  }

  /** With the Water Seal, before taking a tile, the Artist swaps 2 tiles around the same wheel (rulebook page 7), once they turned it on */
  private _waterSwaps(): MaterialMove<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE, RULE_ID>[] {
    if (!new Seals(this.game).owns(this.player, LANDSCAPE.WATER)) return [];
    const notchTiles = new AvailableTiles(this.game).notchTiles();
    return notchTiles.getItems().flatMap(({ location }) =>
      notchTiles
        .locationId(location.id)
        .location((other) => other.x !== location.x)
        .moveItems(location)
    );
  }

  /**
   * The Water Seal goes back to the supply, then the tile at the target notch takes the place of the moved one. The Seal
   * goes first: once it is no longer owned, that second move is not taken for another swap.
   */
  private _swap(
    from: Location<PLAYER_COLOR, LOCATION_TYPE>,
    to: Partial<Location<PLAYER_COLOR, LOCATION_TYPE>>
  ): MaterialMove<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE, RULE_ID>[] {
    const seals = new Seals(this.game);
    if (!seals.owns(this.player, LANDSCAPE.WATER)) return [];
    const other = new AvailableTiles(this.game).notchTiles(to.id).location((location) => location.x === to.x);
    return [seals.returnToSupply(LANDSCAPE.WATER), other.moveItem(from)];
  }

  /** With the Village Seal, instead of taking a tile around a wheel, the Artist draws 3 tiles from the bag (rulebook page 7) */
  private _villageSeal(): MaterialMove<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE, RULE_ID>[] {
    if (this.material(MATERIAL_TYPE.LANDSCAPE_TILE).location(LOCATION_TYPE.BAG).length === 0) return [];
    return new Seals(this.game).owned(this.player, LANDSCAPE.VILLAGE).moveItems({ type: LOCATION_TYPE.SEAL_SUPPLY });
  }
}
