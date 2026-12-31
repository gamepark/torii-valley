import { LOCATION_TYPE } from '@gamepark/torii-valley/material/LocationType';
import { MATERIAL_TYPE } from '@gamepark/torii-valley/material/MaterialType';
import { PLAYER_COLOR } from '@gamepark/torii-valley/PlayerColor';
import { TokenDescription } from '@gamepark/react-game';
import { Paintbrush } from '../images/TokenImages';
import { PAINTBRUSH_SIZE } from '../locators/layout/MaterialSizes';
import { PaintbrushHelp } from '../help/PaintbrushHelp';

/** The Paintbrush token, cut out along its die line (its image carries the shadow) */
export class PaintbrushDescription extends TokenDescription<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE> {
  public help = PaintbrushHelp;
  public width = PAINTBRUSH_SIZE.width;
  public height = PAINTBRUSH_SIZE.height;
  public transparency = true;
  public image = Paintbrush;
}
