import { MaterialHelpProps } from '@gamepark/react-game';
import { getLandscape, getTorii, hasBrush, LANDSCAPE_TILE } from '@gamepark/torii-valley/material/LandscapeTile';
import { LOCATION_TYPE } from '@gamepark/torii-valley/material/LocationType';
import { MATERIAL_TYPE } from '@gamepark/torii-valley/material/MaterialType';
import { PLAYER_COLOR } from '@gamepark/torii-valley/PlayerColor';
import { Trans, useTranslation } from 'react-i18next';
import { HelpLink } from './HelpLink';
import { TileLocationHelp } from './TileLocationHelp';
import { ToriiHelp } from './ToriiHelp';

/** The help of a Landscape tile: its Landscape, where it lies, and its Torii or Paintbrush */
export const TileHelp = ({ item, itemIndex }: MaterialHelpProps<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE>) => {
  const { t } = useTranslation();
  const tile = item.id as LANDSCAPE_TILE | undefined;
  if (tile === undefined) {
    return (
      <>
        <h2>{t('help.tile.hidden.title')}</h2>
        <p>{t('help.tile.hidden')}</p>
      </>
    );
  }
  const torii = getTorii(tile);
  return (
    <>
      <h2>{t('help.tile.title', { landscape: t(`landscape.${getLandscape(tile)}`) })}</h2>
      <TileLocationHelp item={{ ...item, id: tile }} itemIndex={itemIndex} />
      <p>
        <Trans i18nKey="help.tile.groups" components={{ board: <HelpLink type={MATERIAL_TYPE.PAINT_BOARD} /> }} />
      </p>
      {torii !== undefined && <ToriiHelp color={torii} />}
      {hasBrush(tile) && (
        <p>
          <Trans i18nKey="help.tile.paintbrush" components={{ paintbrush: <HelpLink type={MATERIAL_TYPE.PAINTBRUSH} /> }} />
        </p>
      )}
    </>
  );
};
