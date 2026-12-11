import { css } from '@emotion/react'
import { DevToolsHub, GameTable, GameTableNavigation } from '@gamepark/react-game'
import { tableBounds } from './locators/TableLayout'
import { PaintBoardBands } from './panels/PaintBoardBands'

export function GameDisplay() {
  /** The right margin keeps a lane for the zoom buttons, so that they cover no board */
  const margin = { top: 7, left: 0, right: 7, bottom: 0 }
  return (
    <>
      <GameTable {...tableBounds()} margin={margin} css={process.env.NODE_ENV === 'development' && tableBorder}>
        <GameTableNavigation css={zoomCss} />
        <PaintBoardBands />
        {process.env.NODE_ENV === 'development' && <DevToolsHub fabBottom="calc(5em)" />}
      </GameTable>
    </>
  )
}

const tableBorder = css`
  border: 1px solid white;
`

/** The zoom buttons, in a column at the top right of the screen, under the menu button (the framework lays them at the top left, on the Objectives) */
const zoomCss = css`
  && {
    flex-direction: column;
    top: 8em;
    left: auto;
    right: 1.4em;
  }
`
