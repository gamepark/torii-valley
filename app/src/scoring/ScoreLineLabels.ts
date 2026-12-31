import { OBJECTIVE_LINES, ObjectiveLine, SCORE_LINE } from '@gamepark/torii-valley/scoring/ScoreLine';

/** The lines of the Objectives are named after their Landscape */
const OBJECTIVE_LINE_LABELS = Object.fromEntries(Object.entries(OBJECTIVE_LINES).map(([line, landscape]) => [line, `landscape.${landscape}`])) as Record<
  ObjectiveLine,
  string
>;

/** The text naming each line of the scorepad */
export const SCORE_LINE_LABELS: Record<SCORE_LINE, string> = {
  ...OBJECTIVE_LINE_LABELS,
  [SCORE_LINE.TOKENS]: 'score.tokens',
  [SCORE_LINE.TORII]: 'score.torii',
  [SCORE_LINE.TOTAL]: 'score.total'
};
