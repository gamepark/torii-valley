import { isCustomMoveType } from '@gamepark/rules-api';
import { PlayMoveButton, useLegalMove, usePlayerId, usePlayerName, useRules } from '@gamepark/react-game';
import { CUSTOM_MOVE_TYPE } from '@gamepark/torii-valley/rules/CustomMoveType';
import { ToriiValleyRules } from '@gamepark/torii-valley/ToriiValleyRules';
import { Trans, useTranslation } from 'react-i18next';

type ArtistHeaderProps = {
  /** The texts are `header.<step>.you` for the active Artist and `header.<step>` for the others */
  step: string;
};

/**
 * The header of a step played by one Artist: what to do for them, who is playing for the others. A `<pass>` tag in the
 * text of the active Artist becomes the button that passes.
 */
export const ArtistHeader = ({ step }: ArtistHeaderProps) => {
  const { t } = useTranslation();
  const me = usePlayerId();
  const artist = useRules<ToriiValleyRules>()!.getActivePlayer();
  const name = usePlayerName(artist);
  const pass = useLegalMove(isCustomMoveType(CUSTOM_MOVE_TYPE.PASS));
  if (artist !== me) return <>{t(`header.${step}`, { player: name })}</>;
  return <Trans i18nKey={`header.${step}.you`} components={{ pass: <PlayMoveButton move={pass} /> }} />;
};
