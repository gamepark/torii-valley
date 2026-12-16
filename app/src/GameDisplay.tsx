import { css } from '@emotion/react';
import { DevToolsHub, GameTable, GameTableNavigation } from '@gamepark/react-game';
import { tableBounds } from './locators/layout/TableBounds';
import { PaintBoardBands } from './panels/PaintBoardBands';
import { IS_DEVELOPMENT } from './dev/isDevelopment';
import { DeselectOnDrag } from './material/DeselectOnDrag';

/** Room around the table (em): the header on top, and on the right a lane for the zoom buttons, so that they cover no board */
const TABLE_MARGIN = { top: 7, left: 0, right: 7, bottom: 0 };

export function GameDisplay() {
  return (
    <>
      <GameTable {...tableBounds()} margin={TABLE_MARGIN} css={IS_DEVELOPMENT && TABLE_BORDER}>
        <GameTableNavigation css={ZOOM_CSS} />
        <PaintBoardBands />
        <DeselectOnDrag />
        {IS_DEVELOPMENT && <DevToolsHub fabBottom="calc(5em)" />}
      </GameTable>
    </>
  );
}

const TABLE_BORDER = css`
  border: 1px solid white;
`;

/** The zoom buttons, in a column at the top right of the screen, under the menu button (the framework lays them at the top left, on the Objectives) */
const ZOOM_CSS = css`
  && {
    flex-direction: column;
    top: 8em;
    left: auto;
    right: 1.4em;
  }
`;
