import { MaterialHelpProps } from '@gamepark/react-game';
import { LOCATION_TYPE } from '@gamepark/torii-valley/material/LocationType';
import { MATERIAL_TYPE } from '@gamepark/torii-valley/material/MaterialType';
import { WHEEL } from '@gamepark/torii-valley/material/Wheel';
import { PLAYER_COLOR } from '@gamepark/torii-valley/PlayerColor';
import { Trans, useTranslation } from 'react-i18next';
import { HelpLink } from './HelpLink';

/** The help of a wheel: which tiles are available, and how it is refilled (rulebook page 4) */
export const WheelHelp = ({ item }: MaterialHelpProps<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE>) => {
  const { t } = useTranslation();
  const paintbrush = <HelpLink type={MATERIAL_TYPE.PAINTBRUSH} />;
  return (
    <>
      <h2>{t(`help.wheel.title.${item.id}`)}</h2>
      <p>{t('help.wheel.turn')}</p>
      <p>
        <Trans i18nKey="help.wheel.available" components={{ strong: <strong /> }} />
      </p>
      <p>{t('help.wheel.full')}</p>
      <p>
        <Trans i18nKey="help.wheel.partial" components={{ paintbrush }} />
      </p>
      <p>{t('help.wheel.refill')}</p>
      {item.id === WHEEL.LARGE && (
        <p>
          <Trans i18nKey="help.wheel.center" components={{ parchment: <HelpLink type={MATERIAL_TYPE.PARCHMENT} /> }} />
        </p>
      )}
    </>
  );
};
