import { useTranslation } from 'react-i18next';

/** The help of the starting token: why it matters at the end of the game (rulebook page 7) */
export const FirstPlayerTokenHelp = () => {
  const { t } = useTranslation();
  return (
    <>
      <h2>{t('help.first-player.title')}</h2>
      <p>{t('help.first-player.end')}</p>
    </>
  );
};
