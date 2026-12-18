import { faHandPointer } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { LANDSCAPE } from '@gamepark/torii-valley/material/Landscape';
import { LOCATION_TYPE } from '@gamepark/torii-valley/material/LocationType';
import { MATERIAL_TYPE } from '@gamepark/torii-valley/material/MaterialType';
import { PLAYER_COLOR } from '@gamepark/torii-valley/PlayerColor';
import { CUSTOM_MOVE_TYPE } from '@gamepark/torii-valley/rules/CustomMoveType';
import { ItemContext, ItemMenuButton, TokenDescription } from '@gamepark/react-game';
import { isCustomMoveType, isMoveItemType, MaterialItem, MaterialMove } from '@gamepark/rules-api';
import { Trans } from 'react-i18next';
import { SEAL_IMAGES } from '../images/TokenImages';
import { half } from '../locators/layout/Geometry';
import { SEAL_SIZE } from '../locators/layout/MaterialSizes';
import { SealHelp } from '../help/SealHelp';

type Context = ItemContext<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE>;
type Move = MaterialMove<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE>;

/** The "Use" button stands on the right of the Seal, clear of it (em, from the edge of the Seal to the centre of the button) */
const USE_BUTTON_GAP = 1.5;
const USE_BUTTON_X = half(SEAL_SIZE.width) + USE_BUTTON_GAP;

/** The move that turns on the power of a Seal (Water or Bamboo), among the legal moves */
const isUseMove = (move: Move, landscape?: LANDSCAPE) => isCustomMoveType(CUSTOM_MOVE_TYPE.USE_SEAL)(move) && move.data === landscape;

/** A Seal, cut out along its die line: its image carries the shadow, so it is declared with the full size of the image */
export class SealDescription extends TokenDescription<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE, LANDSCAPE> {
  public help = SealHelp;
  public width = SEAL_SIZE.width;
  public height = SEAL_SIZE.height;
  public transparency = true;
  public images = SEAL_IMAGES;
  public menuAlwaysVisible = true;

  /** Moves are played by clicks only (playtest feedback): a Seal is never dragged */
  public canDrag(): boolean {
    return false;
  }

  /** A click plays the only move of a Seal: take it after a Seal row, use the Village Seal, or turn on the Water or Bamboo Seal */
  public canShortClick(move: Move, context: Context) {
    if (isMoveItemType(MATERIAL_TYPE.SEAL)(move)) return move.itemIndex === context.index;
    return isUseMove(move, context.rules.material(MATERIAL_TYPE.SEAL).getItem<LANDSCAPE>(context.index).id);
  }

  /** The Water and Bamboo Seals act only once their owner presses "Use" */
  public getItemMenu(item: MaterialItem<PLAYER_COLOR, LOCATION_TYPE, LANDSCAPE>, _context: Context, legalMoves: Move[]) {
    const use = legalMoves.find((move) => isUseMove(move, item.id));
    if (!use) return undefined;
    return (
      <ItemMenuButton move={use} x={USE_BUTTON_X} y={0} labelPosition="right" label={<Trans i18nKey="seal.use" />}>
        <FontAwesomeIcon icon={faHandPointer} />
      </ItemMenuButton>
    );
  }
}
