import { useRules } from '@gamepark/react-game';
import { MaterialItem } from '@gamepark/rules-api';
import { LANDSCAPE } from '@gamepark/torii-valley/material/Landscape';
import { getLandscape, LANDSCAPE_TILE } from '@gamepark/torii-valley/material/LandscapeTile';
import { LOCATION_TYPE } from '@gamepark/torii-valley/material/LocationType';
import { MATERIAL_TYPE } from '@gamepark/torii-valley/material/MaterialType';
import { PLAYER_COLOR } from '@gamepark/torii-valley/PlayerColor';
import { ToriiValleyRules } from '@gamepark/torii-valley/ToriiValleyRules';
import { Trans, useTranslation } from 'react-i18next';
import { HelpLink } from './HelpLink';
import { isAvailableTile } from './isAvailableTile';

type TileLocationHelpProps = {
  item: Partial<MaterialItem<PLAYER_COLOR, LOCATION_TYPE, LANDSCAPE_TILE>>;
  itemIndex?: number;
};

/** What a tile means where it lies, when the table does not show it: not available on a wheel, in the centre of the large wheel, drawn, or reserved */
export const TileLocationHelp = ({ item, itemIndex }: TileLocationHelpProps) => {
  const { t } = useTranslation();
  const rules = useRules<ToriiValleyRules>()!;
  const wheel = <HelpLink type={MATERIAL_TYPE.WHEEL} id={item.location?.id} />;
  switch (item.location?.type) {
    case LOCATION_TYPE.WHEEL_NOTCH: {
      if (itemIndex !== undefined && isAvailableTile(rules.game, itemIndex)) return null;
      return (
        <p>
          <Trans i18nKey="help.tile.unavailable" components={{ wheel, paintbrush: <HelpLink type={MATERIAL_TYPE.PAINTBRUSH} /> }} />
        </p>
      );
    }
    case LOCATION_TYPE.WHEEL_CENTER:
      return (
        <p>
          <Trans
            i18nKey="help.tile.center"
            values={{ landscape: t(`landscape.${getLandscape(item.id!)}`) }}
            components={{ parchment: <HelpLink type={MATERIAL_TYPE.PARCHMENT} /> }}
          />
        </p>
      );
    case LOCATION_TYPE.DRAWN_TILES:
      return <p>{t('help.tile.drawn')}</p>;
    case LOCATION_TYPE.ON_SEAL:
      return (
        <p>
          <Trans i18nKey="help.tile.reserved" components={{ seal: <HelpLink type={MATERIAL_TYPE.SEAL} id={LANDSCAPE.MOUNTAIN} /> }} />
        </p>
      );
    default:
      return null;
  }
};
