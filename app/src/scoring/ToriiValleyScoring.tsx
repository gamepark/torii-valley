import { ScoringDescription } from '@gamepark/react-game';
import { getEnumValues } from '@gamepark/rules-api';
import { PLAYER_COLOR } from '@gamepark/torii-valley/PlayerColor';
import { ArtistScore } from '@gamepark/torii-valley/scoring/ArtistScore';
import { SCORE_LINE } from '@gamepark/torii-valley/scoring/ScoreLine';
import { ToriiValleyRules } from '@gamepark/torii-valley/ToriiValleyRules';
import { ComponentType, ReactElement } from 'react';
import { Trans } from 'react-i18next';
import { SCORE_LINE_LABELS } from './ScoreLineLabels';
import { TieBreakerResultHeader } from './TieBreakerResultHeader';

/** The table of the result dialog: the lines of the printed scorepad, in the same order */
export class ToriiValleyScoring implements ScoringDescription<PLAYER_COLOR, ToriiValleyRules, SCORE_LINE> {
  public ResultDialogHeader: ComponentType = TieBreakerResultHeader;

  public getScoringKeys(): SCORE_LINE[] {
    return getEnumValues(SCORE_LINE);
  }

  public getScoringHeader(line: SCORE_LINE): ReactElement {
    const label = <Trans i18nKey={SCORE_LINE_LABELS[line]} />;
    return line === SCORE_LINE.TOTAL ? <strong>{label}</strong> : label;
  }

  public getScoringPlayerData(line: SCORE_LINE, player: PLAYER_COLOR, rules: ToriiValleyRules): number | ReactElement {
    const points = new ArtistScore(rules.game).getPoints(player, line);
    return line === SCORE_LINE.TOTAL ? <strong>{points}</strong> : points;
  }
}
