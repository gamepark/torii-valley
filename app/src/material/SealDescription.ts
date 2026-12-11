import { LANDSCAPE } from '@gamepark/torii-valley/material/Landscape';
import { LOCATION_TYPE } from '@gamepark/torii-valley/material/LocationType';
import { MATERIAL_TYPE } from '@gamepark/torii-valley/material/MaterialType';
import { PLAYER_COLOR } from '@gamepark/torii-valley/PlayerColor';
import { TokenDescription } from '@gamepark/react-game';
import { SEAL_IMAGES } from '../images/TokenImages';
import { SEAL_SIZE } from '../locators/layout/MaterialSizes';

/** A Seal, cut out along its die line: its image carries the shadow, so it is declared with the full size of the image */
export class SealDescription extends TokenDescription<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE, LANDSCAPE> {
  public width = SEAL_SIZE.width;
  public height = SEAL_SIZE.height;
  public transparency = true;
  public images = SEAL_IMAGES;
}
