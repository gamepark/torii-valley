import { LANDSCAPE } from '@gamepark/torii-valley/material/Landscape';
import { LOCATION_TYPE } from '@gamepark/torii-valley/material/LocationType';
import { MATERIAL_TYPE } from '@gamepark/torii-valley/material/MaterialType';
import { PLAYER_COLOR } from '@gamepark/torii-valley/PlayerColor';
import { ItemContext, TokenDescription } from '@gamepark/react-game';
import { isMoveItemType, MaterialMove } from '@gamepark/rules-api';
import { SEAL_IMAGES } from '../images/TokenImages';
import { SEAL_SIZE } from '../locators/layout/MaterialSizes';
import { SealHelp } from '../help/SealHelp';

/** A Seal, cut out along its die line: its image carries the shadow, so it is declared with the full size of the image */
export class SealDescription extends TokenDescription<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE, LANDSCAPE> {
  public help = SealHelp;
  public width = SEAL_SIZE.width;
  public height = SEAL_SIZE.height;
  public transparency = true;
  public images = SEAL_IMAGES;

  /** A click plays the only move of a Seal: take it after a Seal row, or use the Village Seal */
  public canShortClick(move: MaterialMove<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE>, context: ItemContext<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE>) {
    return isMoveItemType(MATERIAL_TYPE.SEAL)(move) && move.itemIndex === context.index;
  }
}
