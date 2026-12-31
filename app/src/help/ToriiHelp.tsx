import { TORII_COLOR } from '@gamepark/torii-valley/material/ToriiColor';
import { Trans, useTranslation } from 'react-i18next';

/** What a Torii is worth: the points of a set of different colors (rulebook page 4), shown on the tiles that carry one */
export const ToriiHelp = ({ color }: { color: TORII_COLOR }) => {
  const { t } = useTranslation();
  return (
    <>
      <h3>{t('help.torii.title', { color: t(`torii.${color}`) })}</h3>
      <p>{t('help.torii.sets')}</p>
      <p>
        <Trans i18nKey="help.torii.score" components={{ strong: <strong /> }} />
      </p>
      <p>{t('help.torii.note')}</p>
    </>
  );
};
