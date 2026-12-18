import { LOCATION_TYPE } from '@gamepark/torii-valley/material/LocationType';
import { MATERIAL_TYPE } from '@gamepark/torii-valley/material/MaterialType';
import { PLAYER_COLOR } from '@gamepark/torii-valley/PlayerColor';
import { PARCHMENT } from '@gamepark/torii-valley/material/Parchment';
import { TokenDescription } from '@gamepark/react-game';
import { PARCHMENT_IMAGES } from '../images/TokenImages';
import { PARCHMENT_DIAMETER } from '../locators/layout/MaterialSizes';
import { ParchmentHelp } from '../help/ParchmentHelp';

/** A Parchment, cut out along its die line (its image carries the shadow). Its id is its value. */
export class ParchmentDescription extends TokenDescription<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE, PARCHMENT> {
  public help = ParchmentHelp;
  public width = PARCHMENT_DIAMETER;
  public height = PARCHMENT_DIAMETER;
  public transparency = true;
  public images = PARCHMENT_IMAGES;
}
