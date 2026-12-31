import { css } from '@emotion/react';
import { useResultText, useRules } from '@gamepark/react-game';
import { ArtistScore } from '@gamepark/torii-valley/scoring/ArtistScore';
import { ToriiValleyRules } from '@gamepark/torii-valley/ToriiValleyRules';
import { useTranslation } from 'react-i18next';

/** The usual result, plus what settled the tie when the first Artists have the same score */
export const TieBreakerResultHeader = () => {
  const { t } = useTranslation();
  const resultText = useResultText();
  const rules = useRules<ToriiValleyRules>();
  const tieBreaker = rules && new ArtistScore(rules.game).decidingTieBreaker;
  return (
    <>
      {resultText}
      {tieBreaker !== undefined && <span css={TIE_CSS}>{t(`score.tie.${tieBreaker}`)}</span>}
    </>
  );
};

const TIE_CSS = css`
  display: block;
  margin-top: 0.3em;
  font-size: 0.7em;
  font-weight: normal;
`;
