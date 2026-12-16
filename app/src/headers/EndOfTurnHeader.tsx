import { isCustomMoveType } from '@gamepark/rules-api';
import { PlayMoveButton, useLegalMove, usePlayerId, usePlayerName, useRules } from '@gamepark/react-game';
import { CUSTOM_MOVE_TYPE } from '@gamepark/torii-valley/rules/CustomMoveType';
import { ToriiValleyRules } from '@gamepark/torii-valley/ToriiValleyRules';
import { Trans, useTranslation } from 'react-i18next';

/** Seconds before the end of the turn is confirmed on its own: until then, the Artist can undo their move */
const AUTO_END_TURN = 10;

/** The Artist confirms the end of their turn, or lets the countdown do it */
export const EndOfTurnHeader = () => {
  const { t } = useTranslation();
  const me = usePlayerId();
  const artist = useRules<ToriiValleyRules>()!.getActivePlayer();
  const name = usePlayerName(artist);
  const endTurn = useLegalMove(isCustomMoveType(CUSTOM_MOVE_TYPE.END_TURN));
  if (artist !== me) return <>{t('header.end-of-turn', { player: name })}</>;
  return <Trans i18nKey="header.end-of-turn.you" components={{ end: <PlayMoveButton move={endTurn} auto={AUTO_END_TURN} /> }} />;
};
