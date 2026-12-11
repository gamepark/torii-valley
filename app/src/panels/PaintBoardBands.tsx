import { css } from '@emotion/react';
import { useMaterialContext } from '@gamepark/react-game';
import { PLAYER_COLOR } from '@gamepark/torii-valley/PlayerColor';
import { FC } from 'react';
import { bandPlacement } from '../locators/layout/Seats';
import { tablePosition } from '../locators/layout/TableBounds';
import { PaintBoardBand } from './PaintBoardBand';

/**
 * A band glued on the top edge of every Paint board, in place of the player panels (as in Sur les traces de Darwin):
 * the avatar, the name and the timer of the player, then their collection of Torii and its points.
 */
export const PaintBoardBands: FC = () => {
  const { rules, player: me } = useMaterialContext<PLAYER_COLOR>();
  return (
    <>
      {rules.players.map((player) => {
        const { x, y, width, small } = bandPlacement(player, rules.players, me);
        return (
          <div key={player} css={ANCHOR_CSS} style={{ ...tablePosition({ x, y }), width: `${width}em` }}>
            <PaintBoardBand player={player} small={small} />
          </div>
        );
      })}
    </>
  );
};

const ANCHOR_CSS = css`
  position: absolute;
  transform: translateZ(1em);
`;
