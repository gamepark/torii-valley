import { css } from '@emotion/react';
import { FC } from 'react';

/** A color not collected yet: a thin, dotted and pale outline */
const EMPTY_GATE_STROKE = { fill: 'none', strokeWidth: 1.1, strokeDasharray: '2 1.6', opacity: 0.55 };

/** A Torii gate, drawn in the ink of its color; dotted when the color is not collected yet */
export const ToriiGate: FC<{ color: string; empty?: boolean }> = ({ color, empty }) => (
  <svg viewBox="0 0 17 14" css={GATE_CSS}>
    <path
      {...(empty ? { ...EMPTY_GATE_STROKE, stroke: color } : { fill: color })}
      d="M0.5 1.2 Q8.5 3.2 16.5 1.2 L16 3.4 Q8.5 5 1 3.4 Z M2.6 5.6 H14.4 V7 H2.6 Z M3.6 3.8 H5.4 V13.5 H3.6 Z M11.6 3.8 H13.4 V13.5 H11.6 Z"
    />
  </svg>
);

const GATE_CSS = css`
  display: block;
  width: 0.75em;
  height: 0.62em;
`;
