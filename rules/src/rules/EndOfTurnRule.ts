import { CustomMove, isCustomMoveType, MaterialMove, PlayerTurnRule } from '@gamepark/rules-api';
import { LANDSCAPE } from '../material/Landscape';
import { LOCATION_TYPE } from '../material/LocationType';
import { MATERIAL_TYPE } from '../material/MaterialType';
import { TOP_ROW } from '../material/PaintBoardSpace';
import { PLAYER_COLOR } from '../PlayerColor';
import { CUSTOM_MOVE_TYPE } from './CustomMoveType';
import { RULE_ID } from './RuleId';
import { Seals } from './Seals';

/**
 * The Artist confirms the end of their turn. Then the next Artist plays, unless the game ends: a tile is on the top row
 * of a board and every Artist has played the same number of turns (rulebook page 7).
 */
export class EndOfTurnRule extends PlayerTurnRule<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE, RULE_ID> {
  public getPlayerMoves(): MaterialMove<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE, RULE_ID>[] {
    return [this.customMove(CUSTOM_MOVE_TYPE.END_TURN)];
  }

  public onCustomMove(move: CustomMove): MaterialMove<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE, RULE_ID>[] {
    if (!isCustomMoveType(CUSTOM_MOVE_TYPE.END_TURN)(move)) return [];
    if (this._isLastTurn) {
      const cherryOwner = new Seals(this.game).ownerOf(LANDSCAPE.CHERRY);
      return [cherryOwner === undefined ? this.endGame() : this.startPlayerTurn(RULE_ID.CHERRY_SEAL, cherryOwner)];
    }
    return [this.startPlayerTurn(RULE_ID.PLACE_TILE, this.nextPlayer)];
  }

  /** The end is triggered by a tile on a top row, and the round ends before the first player plays again */
  private get _isLastTurn(): boolean {
    const triggered = this.material(MATERIAL_TYPE.LANDSCAPE_TILE)
      .location(LOCATION_TYPE.PAINT_BOARD_SPACE)
      .location((location) => location.y === TOP_ROW).length;
    const firstPlayer = this.material(MATERIAL_TYPE.FIRST_PLAYER_TOKEN).getItem()!.location.player;
    return triggered > 0 && this.nextPlayer === firstPlayer;
  }
}
