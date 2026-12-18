import { MaterialHelpProps } from '@gamepark/react-game';
import { LOCATION_TYPE } from '@gamepark/torii-valley/material/LocationType';
import { MATERIAL_TYPE } from '@gamepark/torii-valley/material/MaterialType';
import { getObjectiveLandscape, OBJECTIVE_CARD } from '@gamepark/torii-valley/material/ObjectiveCard';
import { LANDSCAPE_DIGIT } from '@gamepark/torii-valley/material/Landscape';
import { PLAYER_COLOR } from '@gamepark/torii-valley/PlayerColor';
import { Trans, useTranslation } from 'react-i18next';

/** The letters of the cards, from the units of their id: 1 is A, 2 is B, 3 is C */
const CARD_LETTERS = ['', 'A', 'B', 'C'];

/** The help of an Objective card: its text comes from the translations, as the card image is only in French and English (rulebook pages 3 and 7) */
export const ObjectiveCardHelp = ({ item }: MaterialHelpProps<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE>) => {
  const { t } = useTranslation();
  const card = item.id as OBJECTIVE_CARD | undefined;
  if (card === undefined) return <h2>{t('help.objective.title')}</h2>;
  const landscape = t(`landscape.${getObjectiveLandscape(card)}`);
  return (
    <>
      <h2>{t('help.objective.title.card', { landscape, letter: CARD_LETTERS[card % LANDSCAPE_DIGIT] })}</h2>
      <p>
        <Trans i18nKey={`help.objective.${card}`} components={{ strong: <strong /> }} />
      </p>
      <p>{t('help.objective.end')}</p>
    </>
  );
};
