import { isShuffleItemType, ItemMove, MaterialMove, PlayerTurnRule } from '@gamepark/rules-api';
import { LOCATION_TYPE } from '../material/LocationType';
import { MATERIAL_TYPE } from '../material/MaterialType';
import { PLAYER_COLOR } from '../PlayerColor';
import { AvailableTiles } from './AvailableTiles';
import { BagTiles } from './BagTiles';
import { isBoardPlacement } from './BoardPlacement';
import { PlacementEffects } from './PlacementEffects';
import { RULE_ID } from './RuleId';

/** Tiles the Cherry Seal draws from the bag (rulebook page 7) */
const CHERRY_DRAW = 4;

/**
 * End of the game: the tiles around the wheels go back to the bag, then the owner of the Cherry Seal replaces a tile of
 * their board with 1 of 4 tiles drawn from the bag (rulebook page 7). The replaced tile and the 3 others no longer count.
 */
export class CherrySealRule extends PlayerTurnRule<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE, RULE_ID> {
  /** The centre tile and a tile reserved on the Mountain Seal stay where they are */
  public onRuleStart(): MaterialMove<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE, RULE_ID>[] {
    return new BagTiles(this.game).returnAndShuffle(new AvailableTiles(this.game).notchTiles());
  }

  public getPlayerMoves(): MaterialMove<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE, RULE_ID>[] {
    const drawn = this._drawnTiles;
    return this._boardTiles.getItems().flatMap(({ location }) => drawn.moveItems(location));
  }

  public beforeItemMove(move: ItemMove<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE>): MaterialMove<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE, RULE_ID>[] {
    if (!isBoardPlacement(move)) return [];
    const replaced = this._boardTiles.location((location) => location.x === move.location.x && location.y === move.location.y);
    return [replaced.deleteItem(), ...new PlacementEffects(this.game).getEffects(move.itemIndex, move.location)];
  }

  public afterItemMove(move: ItemMove<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE>): MaterialMove<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE, RULE_ID>[] {
    if (isShuffleItemType(MATERIAL_TYPE.LANDSCAPE_TILE)(move)) {
      return this._tiles.location(LOCATION_TYPE.BAG).limit(CHERRY_DRAW).moveItems({ type: LOCATION_TYPE.DRAWN_TILES, player: this.player });
    }
    if (!isBoardPlacement(move)) return [];
    return [...this._drawnTiles.deleteItems(), this.endGame()];
  }

  private get _tiles() {
    return this.material(MATERIAL_TYPE.LANDSCAPE_TILE);
  }

  private get _drawnTiles() {
    return this._tiles.location(LOCATION_TYPE.DRAWN_TILES).player(this.player);
  }

  private get _boardTiles() {
    return this._tiles.location(LOCATION_TYPE.PAINT_BOARD_SPACE).player(this.player);
  }
}
