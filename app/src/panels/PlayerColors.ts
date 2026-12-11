import { PLAYER_COLOR } from '@gamepark/torii-valley/PlayerColor';

/** The color of each player, darkened from the paint pot of their board so that light text reads on it */
export const PLAYER_COLORS: Record<PLAYER_COLOR, string> = {
  [PLAYER_COLOR.BLUE]: '#2f7ea6',
  [PLAYER_COLOR.GREEN]: '#4f8a3c',
  [PLAYER_COLOR.ORANGE]: '#c96f2e',
  [PLAYER_COLOR.PINK]: '#c2577f'
};
