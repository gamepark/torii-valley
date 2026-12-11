import { css } from '@emotion/react'
import { Avatar, PlayerTimer, useMaterialContext, usePlayerName, useRules } from '@gamepark/react-game'
import { getTorii, getToriiScore, ToriiColor, toriiColors } from '@gamepark/torii-valley/material/LandscapeTile'
import { MaterialType } from '@gamepark/torii-valley/material/MaterialType'
import { PlayerColor } from '@gamepark/torii-valley/PlayerColor'
import { ToriiValleyRules } from '@gamepark/torii-valley/ToriiValleyRules'
import { FC } from 'react'
import { bandHeight, bandPlacement, firstPlayerTokenRoom, tablePosition } from '../locators/TableLayout'

/** The color of each player, darkened from the paint pot of their board so that light text reads on it */
const playerColors: Record<PlayerColor, string> = {
  [PlayerColor.Blue]: '#2f7ea6',
  [PlayerColor.Green]: '#4f8a3c',
  [PlayerColor.Orange]: '#c96f2e',
  [PlayerColor.Pink]: '#c2577f'
}

const toriiInk: Record<ToriiColor, string> = {
  [ToriiColor.Red]: '#c8423a',
  [ToriiColor.Yellow]: '#d9a52b',
  [ToriiColor.Green]: '#4f9a4a',
  [ToriiColor.Blue]: '#3d7fb8',
  [ToriiColor.Purple]: '#8a5aa8'
}

/**
 * A band glued on the top edge of every Paint board, in place of the player panels (as in Sur les traces de Darwin):
 * the avatar, the name and the timer of the player, then their collection of Torii and its points.
 */
export const PaintBoardBands: FC = () => {
  const { rules, player: me } = useMaterialContext<PlayerColor>()
  return (
    <>
      {rules.players.map((player) => {
        const { x, y, width, small } = bandPlacement(player, rules.players, me)
        return (
          <div key={player} css={anchorCss} style={{ ...tablePosition({ x, y }), width: `${width}em` }}>
            <PaintBoardBand player={player} small={small} />
          </div>
        )
      })}
    </>
  )
}

const PaintBoardBand: FC<{ player: PlayerColor; small: boolean }> = ({ player, small }) => {
  const rules = useRules<ToriiValleyRules>()!
  const name = usePlayerName(player)
  const active = rules.isTurnToPlay(player)
  const counts = toriiCounts(rules, player)
  const firstPlayer = rules.material(MaterialType.FirstPlayerToken).player(player).length > 0
  return (
    <div
      css={[bandCss, small && smallBandCss, active && activeCss]}
      style={{ backgroundColor: playerColors[player], ...(firstPlayer && { paddingRight: `${firstPlayerTokenRoom / (small ? SMALL_BAND : 1)}em` }) }}
    >
      <Avatar playerId={player} css={avatarCss} />
      <span css={nameCss}>{name}</span>
      <PlayerTimer playerId={player} css={timerCss} />
      <ToriiSlip counts={counts} />
    </div>
  )
}

/** The Torii of the tiles on the board of a player, by color */
const toriiCounts = (rules: ToriiValleyRules, player: PlayerColor): Record<ToriiColor, number> => {
  const counts = Object.fromEntries(toriiColors.map((color) => [color, 0])) as Record<ToriiColor, number>
  for (const tile of rules.material(MaterialType.LandscapeTile).player(player).getItems()) {
    const torii = getTorii(tile.id)
    if (torii) counts[torii]++
  }
  return counts
}

/**
 * The collection of Torii, on a slip of cream paper pinned on the band: one column per color, one gate per Torii,
 * growing upwards. A color not collected yet shows a dotted gate. Each row of different colors is a set.
 */
const ToriiSlip: FC<{ counts: Record<ToriiColor, number> }> = ({ counts }) => (
  <span css={slipCss}>
    {toriiColors.map((color) => (
      <span key={color} css={columnCss}>
        {counts[color] ? [...Array(counts[color])].map((_, index) => <Gate key={index} color={toriiInk[color]} />) : <Gate color={toriiInk[color]} empty />}
      </span>
    ))}
    <span css={pointsCss}>
      {getToriiScore(counts)}
      <small>pts</small>
    </span>
  </span>
)

const Gate: FC<{ color: string; empty?: boolean }> = ({ color, empty }) => (
  <svg viewBox="0 0 17 14" css={gateCss}>
    <path
      {...(empty ? { fill: 'none', stroke: color, strokeWidth: 1.1, strokeDasharray: '2 1.6', opacity: 0.55 } : { fill: color })}
      d="M0.5 1.2 Q8.5 3.2 16.5 1.2 L16 3.4 Q8.5 5 1 3.4 Z M2.6 5.6 H14.4 V7 H2.6 Z M3.6 3.8 H5.4 V13.5 H3.6 Z M11.6 3.8 H13.4 V13.5 H11.6 Z"
    />
  </svg>
)

const anchorCss = css`
  position: absolute;
  transform: translateZ(1em);
`

const AVATAR_SIZE = 1.9

const bandCss = css`
  width: 100%;
  height: ${bandHeight}em;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  gap: 0.35em;
  position: relative;
  padding: 0 0.3em 0 ${AVATAR_SIZE - 0.15}em;
  border-radius: 0.35em 0.35em 0 0;
  color: #fffaf0;
  white-space: nowrap;
  box-shadow: inset 0 -0.08em 0 rgba(0, 0, 0, 0.35);
`

/** The band of a smaller board is as narrow as it: its content is drawn smaller, the band keeps its height */
const SMALL_BAND = 0.8

const smallBandCss = css`
  font-size: ${SMALL_BAND}em;
  height: ${bandHeight / SMALL_BAND}em;
`

/** Whose turn it is: a golden halo around the band */
const activeCss = css`
  box-shadow:
    0 0 0 0.1em #ffd66b,
    0 0 0.7em 0.2em rgba(255, 200, 70, 0.85);
`

/** The avatar is larger than the band, and overflows its top left corner */
const avatarCss = css`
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
`

const nameCss = css`
  font-size: 0.75em;
  font-weight: bold;
  overflow: hidden;
  text-overflow: ellipsis;
  min-width: 0;
  flex-shrink: 1;
`

const timerCss = css`
  font-size: 0.6em;
  opacity: 0.85;
  flex-shrink: 0;
`

/** The slip stands on the right of the band, its bottom on the band: its columns grow above it */
const slipCss = css`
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
`

const columnCss = css`
  display: flex;
  flex-direction: column-reverse;
  align-items: center;
  gap: 0.03em;
`

const gateCss = css`
  display: block;
  width: 0.75em;
  height: 0.62em;
`

const pointsCss = css`
  font-size: 0.75em;
  font-weight: 800;
  line-height: 1;
  margin-left: 0.15em;

  small {
    font-size: 0.6em;
    font-weight: 500;
    margin-left: 0.1em;
  }
`
