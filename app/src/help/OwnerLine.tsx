import { usePlayerId, usePlayerName } from '@gamepark/react-game';
import { PLAYER_COLOR } from '@gamepark/torii-valley/PlayerColor';
import { useTranslation } from 'react-i18next';

type OwnerLineProps = {
  /** The Artist who owns the item, if any */
  owner?: PLAYER_COLOR;
  /** The key of the sentence about another Artist ({player}); its `.you` variant is read when the owner is the viewer */
  i18nKey: string;
};

/** A sentence telling who owns an item: "yours" for the viewer, the name of the Artist otherwise */
export const OwnerLine = ({ owner, i18nKey }: OwnerLineProps) => {
  const { t } = useTranslation();
  const me = usePlayerId();
  const name = usePlayerName(owner);
  if (owner === undefined) return null;
  return <p>{owner === me ? t(`${i18nKey}.you`) : t(i18nKey, { player: name })}</p>;
};
