import { css } from '@emotion/react';
import { Avatar, PlayerTimer, usePlayerName, useRules } from '@gamepark/react-game';
import { MATERIAL_TYPE } from '@gamepark/torii-valley/material/MaterialType';
import { PLAYER_COLOR } from '@gamepark/torii-valley/PlayerColor';
import { ToriiValleyRules } from '@gamepark/torii-valley/ToriiValleyRules';
import { CSSProperties, FC } from 'react';
import { BAND_HEIGHT } from '../locators/layout/MaterialSizes';
import { FIRST_PLAYER_TOKEN_ROOM } from '../locators/layout/PlayerArea';
import { PLAYER_COLORS } from './PlayerColors';
import { toriiCounts } from './ToriiCounts';
import { ToriiSlip } from './ToriiSlip';

/** The band of a player: the avatar, the name and the timer of the player, then their collection of Torii */
export const PaintBoardBand: FC<{ player: PLAYER_COLOR; small: boolean }> = ({ player, small }) => {
  const rules = useRules<ToriiValleyRules>()!;
  const name = usePlayerName(player);
  const active = rules.isTurnToPlay(player);
  const counts = toriiCounts(rules, player);
  return (
    <div css={[BAND_CSS, small && SMALL_BAND_CSS, active && ACTIVE_CSS]} style={bandStyle(rules, player, small)}>
      <Avatar playerId={player} css={AVATAR_CSS} />
      <span css={NAME_CSS}>{name}</span>
      <PlayerTimer playerId={player} css={TIMER_CSS} />
      <ToriiSlip counts={counts} />
    </div>
  );
};

const AVATAR_SIZE = 1.9;
/** The name starts a bit before the right edge of the avatar, which is round */
const AVATAR_OVERLAP = 0.15;

const BAND_CSS = css`
  width: 100%;
  height: ${BAND_HEIGHT}em;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  gap: 0.35em;
  position: relative;
  padding: 0 0.3em 0 ${AVATAR_SIZE - AVATAR_OVERLAP}em;
  border-radius: 0.35em 0.35em 0 0;
  color: #fffaf0;
  white-space: nowrap;
  box-shadow: inset 0 -0.08em 0 rgba(0, 0, 0, 0.35);
`;

/** The band of a smaller board is as narrow as it: its content is drawn smaller, the band keeps its height */
const SMALL_BAND = 0.8;

const SMALL_BAND_CSS = css`
  font-size: ${SMALL_BAND}em;
  height: ${BAND_HEIGHT / SMALL_BAND}em;
`;

/** Whose turn it is: a golden halo around the band */
const ACTIVE_CSS = css`
  box-shadow:
    0 0 0 0.1em #ffd66b,
    0 0 0.7em 0.2em rgba(255, 200, 70, 0.85);
`;

/** The avatar is larger than the band, and overflows its top left corner */
const AVATAR_CSS = css`
  position: absolute;
  left: -0.3em;
  top: -0.45em;
  width: ${AVATAR_SIZE}em;
  height: ${AVATAR_SIZE}em;
  border-radius: 50%;
  background: #fbf6ea;
  box-shadow:
    0 0 0 0.07em #fbf6ea,
    0 0.06em 0.15em 0.04em rgba(20, 12, 4, 0.6);
  z-index: 1;
`;

const NAME_CSS = css`
  font-size: 0.75em;
  font-weight: bold;
  overflow: hidden;
  text-overflow: ellipsis;
  min-width: 0;
  flex-shrink: 1;
`;

const TIMER_CSS = css`
  font-size: 0.6em;
  opacity: 0.85;
  flex-shrink: 0;
`;

/** The band takes the color of the player; the band of the first player keeps room on its right for the starting token */
const bandStyle = (rules: ToriiValleyRules, player: PLAYER_COLOR, small: boolean): CSSProperties => {
  const firstPlayer = rules.material(MATERIAL_TYPE.FIRST_PLAYER_TOKEN).player(player).length > 0;
  const room = FIRST_PLAYER_TOKEN_ROOM / (small ? SMALL_BAND : 1);
  return { backgroundColor: PLAYER_COLORS[player], ...(firstPlayer && { paddingRight: `${room}em` }) };
};
