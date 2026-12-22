import { MaterialHelpProps } from '@gamepark/react-game';
import { LANDSCAPE } from '@gamepark/torii-valley/material/Landscape';
import { LOCATION_TYPE } from '@gamepark/torii-valley/material/LocationType';
import { MATERIAL_TYPE } from '@gamepark/torii-valley/material/MaterialType';
import { PLAYER_COLOR } from '@gamepark/torii-valley/PlayerColor';
import { Trans, useTranslation } from 'react-i18next';
import { HelpLink } from './HelpLink';

/** The help of a Seal: its effect, and how to win one (rulebook pages 6 and 7) */
export const SealHelp = ({ item }: MaterialHelpProps<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE>) => {
  const { t } = useTranslation();
  const seal = item.id as LANDSCAPE | undefined;
  const strong = <strong />;
  return (
    <>
      <h2>{seal === undefined ? t('help.seal.title') : t('help.seal.title.landscape', { landscape: t(`landscape.${seal}`) })}</h2>
      {seal !== undefined && (
        <p>
          <Trans i18nKey={`help.seal.effect.${seal}`} components={{ strong, paintbrush: <HelpLink type={MATERIAL_TYPE.PAINTBRUSH} /> }} />
        </p>
      )}
      <p>{t(seal === LANDSCAPE.CHERRY ? 'help.seal.kept' : 'help.seal.once')}</p>
      <p>
        <Trans i18nKey="help.seal.win" components={{ board: <HelpLink type={MATERIAL_TYPE.PAINT_BOARD} /> }} />
      </p>
    </>
  );
};
