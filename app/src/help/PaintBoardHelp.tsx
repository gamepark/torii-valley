import { MaterialHelpProps, usePlayerId, usePlayerName } from '@gamepark/react-game';
import { LOCATION_TYPE } from '@gamepark/torii-valley/material/LocationType';
import { MATERIAL_TYPE } from '@gamepark/torii-valley/material/MaterialType';
import { PLAYER_COLOR } from '@gamepark/torii-valley/PlayerColor';
import { Trans, useTranslation } from 'react-i18next';
import { HelpLink } from './HelpLink';

/** The title of a Paint board: yours, another Artist's, or any board when opened from a link */
const getTitleKey = (owner?: PLAYER_COLOR, me?: PLAYER_COLOR) => {
  if (owner === undefined) return 'help.board.title';
  return owner === me ? 'help.board.title.you' : 'help.board.title.player';
};

/** The help of a Paint board: the placement rules and its special spaces (rulebook pages 5 to 7) */
export const PaintBoardHelp = ({ item }: MaterialHelpProps<PLAYER_COLOR, MATERIAL_TYPE, LOCATION_TYPE>) => {
  const { t } = useTranslation();
  const me = usePlayerId();
  const owner = item.location?.player;
  const name = usePlayerName(owner);
  const strong = <strong />;
  return (
    <>
      <h2>{t(getTitleKey(owner, me), { player: name })}</h2>
      <h3>{t('help.board.placement')}</h3>
      <p>
        <Trans i18nKey="help.board.first" components={{ strong }} />
      </p>
      <p>
        <Trans i18nKey="help.board.support" components={{ strong }} />
      </p>
      <p>{t('help.board.edges')}</p>
      <p>{t('help.board.groups')}</p>
      <h3>{t('help.board.spaces')}</h3>
      <p>
        <Trans i18nKey="help.board.seals" components={{ seal: <HelpLink type={MATERIAL_TYPE.SEAL} /> }} />
      </p>
      <p>
        <Trans i18nKey="help.board.parchment" components={{ parchment: <HelpLink type={MATERIAL_TYPE.PARCHMENT} /> }} />
      </p>
      <h3>{t('help.board.end')}</h3>
      <p>
        <Trans i18nKey="help.board.top" components={{ strong }} />
      </p>
    </>
  );
};
