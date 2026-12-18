import { LOCATION_TYPE } from '@gamepark/torii-valley/material/LocationType';
import { MATERIAL_TYPE } from '@gamepark/torii-valley/material/MaterialType';
import { PLAYER_COLOR } from '@gamepark/torii-valley/PlayerColor';
import { RoundTokenDescription } from '@gamepark/react-game';
import { FirstPlayer } from '../images/TokenImages';
import { FIRST_PLAYER_TOKEN_DIAMETER } from '../locators/layout/MaterialSizes';
import { FirstPlayerTokenHelp } from '../help/FirstPlayerTokenHelp';

/** The starting token, cut out along its die line (its image carries the shadow) */
export class FirstPlayerTokenDescription extends RoundTokenDescription<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE> {
  public help = FirstPlayerTokenHelp;
  public diameter = FIRST_PLAYER_TOKEN_DIAMETER;
  public transparency = true;
  public image = FirstPlayer;
}
