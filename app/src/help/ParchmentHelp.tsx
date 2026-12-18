import { MaterialHelpProps } from '@gamepark/react-game';
import { LOCATION_TYPE } from '@gamepark/torii-valley/material/LocationType';
import { MATERIAL_TYPE } from '@gamepark/torii-valley/material/MaterialType';
import { WHEEL } from '@gamepark/torii-valley/material/Wheel';
import { PLAYER_COLOR } from '@gamepark/torii-valley/PlayerColor';
import { Trans, useTranslation } from 'react-i18next';
import { HelpLink } from './HelpLink';
import { OwnerLine } from './OwnerLine';

/** The help of a Parchment: how to win it and what it is worth (rulebook page 6) */
export const ParchmentHelp = ({ item }: MaterialHelpProps<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE>) => {
  const { t } = useTranslation();
  const owner = item.location?.type === LOCATION_TYPE.PLAYER_PARCHMENT ? item.location.player : undefined;
  return (
    <>
      <h2>{item.id === undefined ? t('help.parchment.title') : t('help.parchment.title.value', { value: item.id })}</h2>
      <OwnerLine owner={owner} i18nKey="help.parchment.owner" />
      <p>
        <Trans
          i18nKey="help.parchment.win"
          components={{ wheel: <HelpLink type={MATERIAL_TYPE.WHEEL} id={WHEEL.LARGE} />, board: <HelpLink type={MATERIAL_TYPE.PAINT_BOARD} /> }}
        />
      </p>
      <p>{t('help.parchment.other')}</p>
      <p>
        <Trans i18nKey="help.parchment.score" components={{ strong: <strong /> }} />
      </p>
    </>
  );
};
