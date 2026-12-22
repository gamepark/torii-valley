import { Trans, useTranslation } from 'react-i18next';

/** The help of the Paintbrush: how to take it, use it and lose it (rulebook page 5) */
export const PaintbrushHelp = () => {
  const { t } = useTranslation();
  const strong = <strong />;
  return (
    <>
      <h2>{t('help.paintbrush.title')}</h2>
      <p>{t('help.paintbrush.take')}</p>
      <p>
        <Trans i18nKey="help.paintbrush.use" components={{ strong }} />
      </p>
      <p>{t('help.paintbrush.next-turn')}</p>
      <p>
        <Trans i18nKey="help.paintbrush.score" components={{ strong }} />
      </p>
    </>
  );
};
