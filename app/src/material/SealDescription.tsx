import { LANDSCAPE } from '@gamepark/torii-valley/material/Landscape';
import { LOCATION_TYPE } from '@gamepark/torii-valley/material/LocationType';
import { MATERIAL_TYPE } from '@gamepark/torii-valley/material/MaterialType';
import { PLAYER_COLOR } from '@gamepark/torii-valley/PlayerColor';
import { ItemContext, TokenDescription } from '@gamepark/react-game';
import { isMoveItemType, MaterialItem, MaterialMove } from '@gamepark/rules-api';
import { SEAL_IMAGES } from '../images/TokenImages';
import { SEAL_SIZE } from '../locators/layout/MaterialSizes';
import { SealHelp } from '../help/SealHelp';
import { UseSealButton } from './UseSealButton';

type Context = ItemContext<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE>;
type Move = MaterialMove<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE>;

/** "Use" on the Water or Bamboo Seal rotates it where it lies, among the Artist's Seals */
const isUseMove = (move: Move, sealIndex: number) =>
  isMoveItemType(MATERIAL_TYPE.SEAL)(move) && move.itemIndex === sealIndex && move.location.type === LOCATION_TYPE.PLAYER_SEALS;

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
    return isMoveItemType(MATERIAL_TYPE.SEAL)(move) && move.itemIndex === context.index;
  }

  /** The Water and Bamboo Seals act only once their owner presses "Use" */
  public getItemMenu(_item: MaterialItem<PLAYER_COLOR, LOCATION_TYPE, LANDSCAPE>, context: Context, legalMoves: Move[]) {
    const use = legalMoves.find((move) => isUseMove(move, context.index));
    return use ? <UseSealButton move={use} /> : undefined;
  }
}
