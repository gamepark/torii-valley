import { MaterialHelpProps } from '@gamepark/react-game';
import { LOCATION_TYPE } from '@gamepark/torii-valley/material/LocationType';
import { MATERIAL_TYPE } from '@gamepark/torii-valley/material/MaterialType';
import { PAINTBRUSH_PLACE } from '@gamepark/torii-valley/material/Paintbrush';
import { PLAYER_COLOR } from '@gamepark/torii-valley/PlayerColor';
import { Trans, useTranslation } from 'react-i18next';
import { OwnerLine } from './OwnerLine';

/** Where the Paintbrush lies, in the words of its help: with nobody, protected on a board, or beside a board */
const getPlaceKey = (type?: LOCATION_TYPE, place?: number) => {
  if (type !== LOCATION_TYPE.PLAYER_PAINTBRUSH) return 'help.paintbrush.free';
  return place === PAINTBRUSH_PLACE.ON_BOARD ? 'help.paintbrush.on-board' : 'help.paintbrush.beside-board';
};

/** The help of the Paintbrush: how to take it, use it and lose it (rulebook page 5) */
export const PaintbrushHelp = ({ item }: MaterialHelpProps<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE>) => {
  const { t } = useTranslation();
  const owner = item.location?.player;
  const strong = <strong />;
  const place = getPlaceKey(item.location?.type, item.location?.id);
  return (
    <>
      <h2>{t('help.paintbrush.title')}</h2>
      {owner === undefined && item.location !== undefined && <p>{t(place)}</p>}
      <OwnerLine owner={owner} i18nKey={place} />
      <p>
        <Trans i18nKey="help.paintbrush.take" components={{ strong }} />
      </p>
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
