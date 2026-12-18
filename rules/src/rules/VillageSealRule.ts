import { CustomMove, isCustomMoveType, ItemMove, MaterialMove, PlayerTurnRule } from '@gamepark/rules-api';
import { LANDSCAPE } from '../material/Landscape';
import { LOCATION_TYPE } from '../material/LocationType';
import { MATERIAL_TYPE } from '../material/MaterialType';
import { PLAYER_COLOR } from '../PlayerColor';
import { BagTiles } from './BagTiles';
import { isBoardPlacement } from './BoardPlacement';
import { CUSTOM_MOVE_TYPE } from './CustomMoveType';
import { OpenSpaces } from './OpenSpaces';
import { PlacementEffects } from './PlacementEffects';
import { RULE_ID } from './RuleId';
import { SealActivation } from './SealActivation';
import { TurnFlow } from './TurnFlow';

/** Tiles the Village Seal draws from the bag (rulebook page 7) */
const VILLAGE_DRAW = 3;

/**
 * The Artist places 1 of the 3 tiles drawn from the bag with the Village Seal, instead of taking a tile around a wheel;
 * the 2 others go back to the bag (rulebook page 7). No wheel is touched, so nothing is refilled.
 */
export class VillageSealRule extends PlayerTurnRule<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE, RULE_ID> {
  public onRuleStart(): MaterialMove<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE, RULE_ID>[] {
    return this.material(MATERIAL_TYPE.LANDSCAPE_TILE)
      .location(LOCATION_TYPE.BAG)
      .limit(VILLAGE_DRAW)
      .moveItems({ type: LOCATION_TYPE.DRAWN_TILES, player: this.player });
  }

  public getPlayerMoves(): MaterialMove<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE, RULE_ID>[] {
    const openSpaces = new OpenSpaces(this.game);
    const placements = openSpaces
      .of(this.player)
      .flatMap(({ x, y }) => this._drawnTiles.moveItems({ type: LOCATION_TYPE.PAINT_BOARD_SPACE, player: this.player, x, y }));
    const usable = openSpaces.hasBambooSpaces(this.player) ? [LANDSCAPE.BAMBOO] : [];
    return [...placements, ...new SealActivation(this.game).useMoves(this.player, usable)];
  }

  /** The Bamboo Seal can still be turned on to place a drawn tile */
  public onCustomMove(move: CustomMove): MaterialMove<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE, RULE_ID>[] {
    if (isCustomMoveType(CUSTOM_MOVE_TYPE.USE_SEAL)(move)) new SealActivation(this.game).activate(this.player, move.data);
    return [];
  }

  public beforeItemMove(move: ItemMove<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE>): MaterialMove<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE, RULE_ID>[] {
    if (!isBoardPlacement(move)) return [];
    return new PlacementEffects(this.game).getEffects(move.itemIndex, move.location);
  }

  /** The other drawn tiles go back to the bag, which is shuffled so that the next draw cannot be guessed */
  public afterItemMove(move: ItemMove<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE>): MaterialMove<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE, RULE_ID>[] {
    if (!isBoardPlacement(move)) return [];
    new SealActivation(this.game).clear(this.player);
    return [...new BagTiles(this.game).returnAndShuffle(this._drawnTiles), ...new TurnFlow(this.game).continueTurn(this.player)];
  }

  private get _drawnTiles() {
    return this.material(MATERIAL_TYPE.LANDSCAPE_TILE).location(LOCATION_TYPE.DRAWN_TILES).player(this.player);
  }
}
