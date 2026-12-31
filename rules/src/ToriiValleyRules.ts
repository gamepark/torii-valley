import {
  CompetitiveScore,
  HiddenMaterialRules,
  hideItemId,
  isSelectItemType,
  ItemMove,
  MaterialGame,
  MaterialMove,
  PlayMoveContext,
  PositiveSequenceStrategy,
  TimeLimit
} from '@gamepark/rules-api';
import { LOCATION_TYPE } from './material/LocationType';
import { MATERIAL_TYPE } from './material/MaterialType';
import { PLAYER_COLOR } from './PlayerColor';
import { RULE_ID } from './rules/RuleId';
import { CherrySealRule } from './rules/CherrySealRule';
import { ChooseSealRule } from './rules/ChooseSealRule';
import { EndOfTurnRule } from './rules/EndOfTurnRule';
import { MountainSealRule } from './rules/MountainSealRule';
import { PlaceTileRule } from './rules/PlaceTileRule';
import { VillageSealRule } from './rules/VillageSealRule';
import { ArtistScore } from './scoring/ArtistScore';
import { SCORE_LINE } from './scoring/ScoreLine';

/** Seconds each player gets for each turn */
const TURN_TIME = 60;
/** Seconds the owner of the Mountain Seal gets to reserve a tile, during the turn of another Artist */
const MOUNTAIN_SEAL_TIME = 10;

/**
 * This class implements the rules of the board game.
 * It must follow Game Park "Rules" API so that the Game Park server can enforce the rules.
 */
export class ToriiValleyRules
  extends HiddenMaterialRules<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE>
  implements
    TimeLimit<MaterialGame<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE>, MaterialMove<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE>, PLAYER_COLOR>,
    CompetitiveScore<MaterialGame<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE>, MaterialMove<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE>, PLAYER_COLOR>
{
  public rules = {
    [RULE_ID.PLACE_TILE]: PlaceTileRule,
    [RULE_ID.VILLAGE_SEAL]: VillageSealRule,
    [RULE_ID.MOUNTAIN_SEAL]: MountainSealRule,
    [RULE_ID.CHOOSE_SEAL]: ChooseSealRule,
    [RULE_ID.END_OF_TURN]: EndOfTurnRule,
    [RULE_ID.CHERRY_SEAL]: CherrySealRule
  };

  public locationsStrategies = {
    [MATERIAL_TYPE.LANDSCAPE_TILE]: {
      [LOCATION_TYPE.DRAWN_TILES]: new PositiveSequenceStrategy()
    },
    [MATERIAL_TYPE.PARCHMENT]: {
      [LOCATION_TYPE.PARCHMENT_STACK]: new PositiveSequenceStrategy()
    },
    [MATERIAL_TYPE.SEAL]: {
      [LOCATION_TYPE.PLAYER_SEALS]: new PositiveSequenceStrategy()
    }
  };

  /** Nobody knows the tiles in the bag */
  public hidingStrategies = {
    [MATERIAL_TYPE.LANDSCAPE_TILE]: {
      [LOCATION_TYPE.BAG]: hideItemId
    }
  };

  /** Selecting a tile with a click (a local move of the app) deselects the one selected before, in every rule */
  protected afterItemMove(
    move: ItemMove<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE>,
    context?: PlayMoveContext
  ): MaterialMove<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE, RULE_ID>[] {
    if (!isSelectItemType(MATERIAL_TYPE.LANDSCAPE_TILE)(move)) return super.afterItemMove(move, context);
    if (move.selected === false) return [];
    const tiles = this.material(MATERIAL_TYPE.LANDSCAPE_TILE);
    return tiles
      .selected()
      .getIndexes()
      .filter((index) => index !== move.itemIndex)
      .map((index) => tiles.index(index).unselectItem());
  }

  public giveTime(): number {
    return this.game.rule?.id === RULE_ID.MOUNTAIN_SEAL ? MOUNTAIN_SEAL_TIME : TURN_TIME;
  }

  public getScore(player: PLAYER_COLOR): number {
    return new ArtistScore(this.game).getPoints(player, SCORE_LINE.TOTAL);
  }

  public getTieBreaker(tieBreaker: number, player: PLAYER_COLOR): number | undefined {
    return new ArtistScore(this.game).getTieBreaker(tieBreaker, player);
  }
}
