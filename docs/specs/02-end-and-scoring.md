# 02 - The end of the game and the scoring

## Goal

When the game ends, every Artist gets their score, the winner is known (ties included), and the result dialog shows the
detail, line by line, as on the printed scorepad.

## Rules involved

- `app/public/rules-fr.pdf` p. 7: "Fin de partie", "Décompte des points", the Cherry Seal; p. 4: the Torii sets; p. 5: the
  Paintbrush (2 VP), adjacent tiles and groups.
- The 15 Objective cards: `app/src/images/cards/fr/`. The printed cards are the authority; their illustrations settle
  several cases below.

## Already coded

`END_OF_TURN` ends the round after a tile on row 8, then `CHERRY_SEAL` if an Artist owns the Cherry Seal, then
`endGame` (spec 01). Nothing changes there: no new `MATERIAL_TYPE`, `LOCATION_TYPE`, `RULE_ID` or `MEMORY`. The score
is computed from the final state, never memorised.

## Model

- **Adjacency.** A tile touches the 4 tiles diagonally above and below, and the tiles 2 rows above and below in the same
  column (Mountain B, Water A). Two neighbours of the same row do not touch: the stem of the tile above separates them.
  This is a hexagonal grid of 7 columns and 4 rows, so `createAdjacentGroups` with `HexGridSystem.OddQ` applies (checked
  on every pair of spaces): column `2x` on odd rows and `2x + 1` on even rows, row `floor((y - 1) / 2)`. The function
  groups every non-empty space, so it takes one grid per Landscape, the other Landscapes being empty.
- **Columns.** 7 columns of 4 spaces: the 4 of the odd rows and the 3 of the even rows (Cherry B).
- **Board edge** (Water B; top and bottom for Water A). Top: rows 7 and 8. Bottom: rows 1 and 2. Sides: the first and
  last spaces of the odd rows. The cards show row 7 touching the top and row 2 touching the bottom. The first and last
  spaces of rows 4 and 6 do not touch the edge (question 5).
- **Neighbouring boards.** The previous and the next Artist around the table. At 2 players, the only opponent, counted
  once. At 4 players, the Artist opposite is not a neighbour.
- Only the tiles on `PAINT_BOARD_SPACE` score: not a tile left on the Mountain Seal, nor a drawn tile.

## Flow

Unchanged, see spec 01.

## Scoring

| Line | Points |
|------|--------|
| Parchment and Paintbrush | The value of the Parchment, +2 for the owner of the Paintbrush (on or beside their board) |
| Mountain A | 3 per Mountain alone of its Landscape in its row |
| Mountain B | 6 per group of at least 2 Mountains |
| Mountain C | 1 per Mountain, +1 per adjacent Water (a Water next to 2 Mountains counts for each) |
| Village A | 3 per Village, +4 per neighbouring board with strictly fewer Villages |
| Village B | 4 per Village of one largest group (at least 2 tiles) |
| Village C | For each Village, 2 per different other Landscape adjacent to it |
| Bamboo A | 4 / 9 / 15 / 22 / 30 for 1 to 5 groups of exactly 2 Bamboos placed diagonally |
| Bamboo B | 4 per group of 2; 10 per group of 3 in a V or an inverted V; 16 per group of 4 in a diamond; other shapes 0 |
| Bamboo C | 3 per Bamboo on the 2 diagonals, +1 in a corner, +3 at their crossing |
| Water A | 3 per Water of one largest group (at least 2 tiles), +1 per Water of that group if it touches the top and the bottom |
| Water B | 4 per Water with no adjacent Water, on the edge of the board |
| Water C | 3 per group of at least 1 Water, +10 if the largest is strictly larger than every group of the neighbours |
| Cherry A | 2 per Cherry Blossom, +6 per column of 4 |
| Cherry B | 3 per column with at least 1 Cherry Blossom |
| Cherry C | For each Cherry Blossom, the number of Villages on the board |
| Torii | Sets of different colours: 0 / 2 / 4 / 7 / 10 (already coded, `getToriiScore`) |

- Bamboo C, the diagonals (`x,y`): 0,1 · 0,2 · 1,3 · 1,4 · 2,5 · 2,6 · 3,7 and 3,1 · 2,2 · 2,3 · 1,4 · 1,5 · 0,6 · 0,7.
  Corners: 0,1 · 3,1 · 0,7 · 3,7. Crossing: 1,4.
- Water A, several largest groups: the one that scores the most counts.
- **Ties** (`getTieBreaker`): the most Torii on the board, then the owner of the Paintbrush, then a shared victory.

## Code

- `rules/src/scoring/`: `ArtistScore` gives the score of an Artist (lines, total, tie-breakers, Torii counts);
  `PaintBoard` is the view of a board (spaces, groups, adjacent Landscapes); one file per Landscape for its 3 Objectives;
  `ScoreLine` and `TieBreaker` name the lines and the tie-breakers. `ToriiValleyRules` implements `CompetitiveScore`.
- `rules/src/material/PaintBoardGrid.ts`: the board as a hexagonal grid (columns, hexagon rows, board edge), used by
  `PaintBoard` and the Bamboo Objectives.
- `rules/src/testing/ScoringTestGame.ts`: helpers of the scoring tests (spaces written `x,y`, painting, Objective cards).
- `app/src/scoring/`: `ToriiValleyScoring` is the `ScoringDescription` given to `GameProvider` in `app/src/main.tsx`;
  `ScoreLineLabels` and `TieBreakerResultHeader` are its texts.
- The Torii count of the band (`app/src/panels/PaintBoardBand.tsx`) is `ArtistScore.getToriiCounts`. It counts the tiles of
  the board only: the tiles drawn with the Village or the Cherry Seal while they wait to be chosen are not counted. The
  former `app/src/panels/ToriiCounts.ts` is deleted.

## Display

The result dialog of the framework, with one line per line of the scorepad, in its order: Parchment and Paintbrush,
Cherry Blossom, Mountain, Bamboo, Water, Village, Torii, Total. When the winner is decided by a tie-breaker, the
dialog says which one. Both come from a `ScoringDescription` given to `GameProvider`: the lines, Total included, are its
keys, and `ResultDialogHeader` holds the tie-break sentence. Texts in `fr.json` only.

## Edge cases

- An empty board scores 0 on every Objective. A row with 1, then 2 Mountains. Row 8 counts like any other row.
- Each card's own illustration, as a test with the points printed on it.
- Groups joined through a same-column pair only; two tiles side by side in a row are 2 groups.
- Bamboo A: a vertical pair and a group of 3 do not count; 6 groups. Bamboo B: 3 in a line, 3 with 2 in the same
  column, a group of 5: 0.
- Village B and Water A: only single tiles, 0 points. Water C: a single Water is a group, and can win the bonus.
- Village C: 2 tiles of the same Landscape around a Village count once.
- Water A: 2 largest groups, only one touching the top and the bottom. Water B: the first and last spaces of rows 4 and
  6. Water C: no Water on any board gives no bonus.
- A tile left on the Mountain Seal: no points, no Torii, no weight in a tie.
- Neighbours at 2, 3 and 4 players; equality of Villages or of groups gives no bonus.
- The tile replaced by the Cherry Seal no longer scores; the Paintbrush or Parchment won with it does.
- Ties settled by the Torii, by the Paintbrush, and not settled.

## Questions, all settled

1. **A single tile as the largest group** (Village B, Water A). **Settled by Damien:** a group is 2 tiles or more, so a
   single tile scores nothing. Water C ("d'au moins 1") is the only exception, for its groups and for its bonus.
2. **Bamboo B in English.** The English rulebook shows 4 / 12 / 20 on the card (p. 3), the French card and rulebook
   4 / 10 / 16. **Settled by Damien:** the French values, those of the physical game.
3. **Two players, "tableau voisin"** (Village A). **Settled by Damien:** the opponent counts once (+4, not +8).
4. **Bamboo A beyond 5 groups.** 6 groups fit on a board, the card stops at 5. **Settled by Damien:** 30 points, the
   maximum.
5. **The sides of rows 4 and 6** (Water B). No card shows them. On the board image, the stem of the tile above separates
   their first and last spaces from the edge. **Settled by Damien:** they do not touch the edge,
   so a Water there scores 0.
