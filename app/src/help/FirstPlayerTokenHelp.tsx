import { MaterialHelpProps } from '@gamepark/react-game';
import { LOCATION_TYPE } from '@gamepark/torii-valley/material/LocationType';
import { MATERIAL_TYPE } from '@gamepark/torii-valley/material/MaterialType';
import { PLAYER_COLOR } from '@gamepark/torii-valley/PlayerColor';
import { useTranslation } from 'react-i18next';
import { OwnerLine } from './OwnerLine';

/** The help of the starting token: who started, and why it matters at the end of the game (rulebook pages 3 and 7) */
export const FirstPlayerTokenHelp = ({ item }: MaterialHelpProps<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE>) => {
  const { t } = useTranslation();
  return (
    <>
      <h2>{t('help.first-player.title')}</h2>
      <OwnerLine owner={item.location?.player} i18nKey="help.first-player.owner" />
      <p>{t('help.first-player.end')}</p>
    </>
  );
};
