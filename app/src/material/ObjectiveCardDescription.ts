import { LocationType } from '@gamepark/torii-valley/material/LocationType'
import { MaterialType } from '@gamepark/torii-valley/material/MaterialType'
import { getObjectiveLandscape, ObjectiveCard } from '@gamepark/torii-valley/material/ObjectiveCard'
import { PlayerColor } from '@gamepark/torii-valley/PlayerColor'
import { CardDescription } from '@gamepark/react-game'
import i18next from 'i18next'
import { objectiveCardBackImages, objectiveCardImages } from '../images/Images'
import { objectiveCardSize } from '../locators/TableLayout'

/** The Objective cards carry text: they follow the language of the player (French or English) */
export class ObjectiveCardDescription extends CardDescription<PlayerColor, MaterialType, LocationType, ObjectiveCard> {
  width = objectiveCardSize.width
  height = objectiveCardSize.height
  borderRadius = 0.4
  getImage(card: ObjectiveCard) {
    return objectiveCardImages[i18next.language?.startsWith('fr') ? 'fr' : 'en'][card]
  }

  /** The back of a card shows its Landscape */
  getBackImage(card: ObjectiveCard) {
    return objectiveCardBackImages[getObjectiveLandscape(card)]
  }

  getImages() {
    return [...Object.values(objectiveCardImages.fr), ...Object.values(objectiveCardImages.en), ...Object.values(objectiveCardBackImages)]
  }
}
