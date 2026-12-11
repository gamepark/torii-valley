import { useTranslation } from 'react-i18next';

export const TheFirstStepHeader = () => {
  const { t } = useTranslation();
  return <>{t('header.setup')}</>;
};
