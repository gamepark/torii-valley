import { css } from '@emotion/react';
import { TORII_COLOR, TORII_COLORS } from '@gamepark/torii-valley/material/ToriiColor';
import { getToriiScore } from '@gamepark/torii-valley/material/ToriiScore';
import { FC } from 'react';
import { useTranslation } from 'react-i18next';
import { ToriiGate } from './ToriiGate';

const TORII_INK: Record<TORII_COLOR, string> = {
  [TORII_COLOR.RED]: '#c8423a',
  [TORII_COLOR.YELLOW]: '#d9a52b',
  [TORII_COLOR.GREEN]: '#4f9a4a',
  [TORII_COLOR.BLUE]: '#3d7fb8',
  [TORII_COLOR.PURPLE]: '#8a5aa8'
};

/**
 * The collection of Torii, on a slip of cream paper pinned on the band: one column per color, one gate per Torii,
 * growing upwards. A color not collected yet shows a dotted gate. Each row of different colors is a set.
 */
export const ToriiSlip: FC<{ counts: Record<TORII_COLOR, number> }> = ({ counts }) => {
  const { t } = useTranslation();
  return (
    <span css={SLIP_CSS}>
      {TORII_COLORS.map((color) => (
        <span key={color} css={COLUMN_CSS}>
          {counts[color] ? (
            [...Array(counts[color])].map((_, index) => <ToriiGate key={index} color={TORII_INK[color]} />)
          ) : (
            <ToriiGate color={TORII_INK[color]} empty />
          )}
        </span>
      ))}
      <span css={POINTS_CSS}>
        {getToriiScore(counts)}
        <small>{t('slip.points')}</small>
      </span>
    </span>
  );
};

/** The slip stands on the right of the band, its bottom on the band: its columns grow above it */
const SLIP_CSS = css`
  margin-left: auto;
  align-self: flex-end;
  margin-bottom: 0.2em;
  display: flex;
  align-items: flex-end;
  gap: 0.25em;
  padding: 0.15em 0.3em;
  background: #fbf6ea;
  color: #2b2620;
  border-radius: 0.08em;
  box-shadow: 0.03em 0.08em 0.15em rgba(60, 38, 16, 0.35);
  flex-shrink: 0;
`;

const COLUMN_CSS = css`
  display: flex;
  flex-direction: column-reverse;
  align-items: center;
  gap: 0.03em;
`;

const POINTS_CSS = css`
  font-size: 1.05em;
  font-weight: 800;
  line-height: 1;
  margin-left: 0.15em;

  small {
    font-size: 0.65em;
    font-weight: 500;
    margin-left: 0.1em;
  }
`;
