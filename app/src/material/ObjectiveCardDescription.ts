import { LOCATION_TYPE } from '@gamepark/torii-valley/material/LocationType';
import { MATERIAL_TYPE } from '@gamepark/torii-valley/material/MaterialType';
import { getObjectiveLandscape, OBJECTIVE_CARD } from '@gamepark/torii-valley/material/ObjectiveCard';
import { PLAYER_COLOR } from '@gamepark/torii-valley/PlayerColor';
import { CardDescription } from '@gamepark/react-game';
import i18next from 'i18next';
import { OBJECTIVE_CARD_BACK_IMAGES, OBJECTIVE_CARD_IMAGES } from '../images/ObjectiveCardImages';
import { OBJECTIVE_CARD_SIZE } from '../locators/layout/MaterialSizes';
import { ObjectiveCardHelp } from '../help/ObjectiveCardHelp';

/** Radius of the rounded corners of the cards (cm) */
const CARD_CORNER_RADIUS = 0.4;

/** The Objective cards carry text: they follow the language of the player (French or English) */
export class ObjectiveCardDescription extends CardDescription<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE, OBJECTIVE_CARD> {
  public help = ObjectiveCardHelp;
  public width = OBJECTIVE_CARD_SIZE.width;
  public height = OBJECTIVE_CARD_SIZE.height;
  public borderRadius = CARD_CORNER_RADIUS;
  public getImage(card: OBJECTIVE_CARD) {
    return OBJECTIVE_CARD_IMAGES[i18next.language?.startsWith('fr') ? 'fr' : 'en'][card];
  }

  /** The back of a card shows its Landscape */
  public getBackImage(card: OBJECTIVE_CARD) {
    return OBJECTIVE_CARD_BACK_IMAGES[getObjectiveLandscape(card)];
  }

  public getImages() {
    return [...Object.values(OBJECTIVE_CARD_IMAGES.fr), ...Object.values(OBJECTIVE_CARD_IMAGES.en), ...Object.values(OBJECTIVE_CARD_BACK_IMAGES)];
  }
}
