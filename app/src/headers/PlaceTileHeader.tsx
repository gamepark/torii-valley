import { usePlayerId, usePlayerName, useRules } from '@gamepark/react-game';
import { ToriiValleyRules } from '@gamepark/torii-valley/ToriiValleyRules';
import { useTranslation } from 'react-i18next';

/** The Artist whose turn it is takes a tile around a wheel and places it on their board */
export const PlaceTileHeader = () => {
  const { t } = useTranslation();
  const me = usePlayerId();
  const artist = useRules<ToriiValleyRules>()!.getActivePlayer();
  const name = usePlayerName(artist);
  return <>{artist === me ? t('header.place-tile.you') : t('header.place-tile', { player: name })}</>;
};
