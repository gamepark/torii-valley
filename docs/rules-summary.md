# Torii Valley: rules summary for the code

Authority: the French rulebook (`app/public/rules-fr.pdf`, a copy of `LVDT_Rules-225x225mm_FR.pdf`; English
version in `app/public/rules-en.pdf`). This summary is for the agents; when in doubt, the rulebook wins.
Points marked **[TO CHECK]** could not be read reliably in the PDF (illustrations, cards) and must be
confirmed by Damien.

## Material
- 4 Paint boards: 8 rows, staggered (odd rows 4 spaces, even rows 3, 28 spaces); the highest row (row 8) is dark = end trigger. Seal rows: rows 2 and 4 (3 marked spaces each). Parchment space: row 6, middle space. Settled on the board image, see `docs/specs/01-turn-and-rule-ids.md` ("The Paint board").
- 108 Landscape tiles, 5 Landscapes: Bamboo, Cherry Blossom, Mountain, Water, Village. 24 tiles per Landscape, except the Village (12). Each of the 5 Torii colours appears 7 times (35 Torii), and so does the Paintbrush (7 Bamboo tiles). Exact count per design: `LANDSCAPE_TILE_COUNT` in `rules/src/material/LandscapeTile.ts` (given by the publisher).
- 24 Paper tiles (variant, not in V1).
- 2 wheels (1 large, 1 small), each with notches and 2 arrows; the large one has a central space. SOLO side on the large wheel. The large wheel has 11 notches, the small one 7; the 2 arrows point at notch 0 and at the last notch.
- 15 Objective cards (A, B or C for each of the 5 Landscapes); the 16th card of the box is the Torii scoring reminder. Texts transcribed from the card images in `app/public/translation/fr.json` (`help.objective.<id>`, id = `OBJECTIVE_CARD` in `rules/src/material/ObjectiveCard.ts`, e.g. `help.objective.11` = Mountain A).
- 5 Seal tokens (one per Landscape), 4 Parchment tokens (5, 4, 4, 3), 1 Paintbrush token, 1 starting token, 1 bag.

## Setup
1. Wheels + Paintbrush in the centre. Seals nearby.
2. Parchments by player count, highest on top: 4p = 5/4/4/3, 3p = 5/4/3, 2p = 5/3.
3. 1 random Objective card per Landscape (option: Objectives A for a first game).
4. Tiles shuffled in the bag; fill the notches of both wheels one by one; 1 tile in the centre of the large wheel (it sets the Parchment's Landscape).
5. First player = starting token.

## Turn (clockwise)
Choose an available tile around the wheels, place it on your Paint board.

Available tile: on a space indicated by an arrow, or next to an empty notch.
When the last tile of a wheel is taken: refill it immediately, tile by tile clockwise starting at an arrow
(the other wheel is not refilled until it is empty).

### Placement
- The 1st tile goes on the bottom row.
- A tile on a higher row must be fully supported by the tiles below it
  (staggered tiles: 2 supports; for the outer columns, the side of the board is one support and the tile 2 rows below in the same column is the other, p. 5). Exact supports: see `docs/specs/01-turn-and-rule-ids.md` ("The Paint board").
- Adjacency: through any side. Adjacent tiles of the same Landscape = group.

### Paintbrush
- Placing a Bamboo tile with a Paintbrush: take the Paintbrush token (if available) onto your Paint board.
- While it is on your board, nobody can take it. On your turn, you may use it to take any tile around a wheel; it then goes back to the centre.
- At the start of your next turn, it leaves your board and goes to its left: you still own it and may still use it, but another Artist can take it by placing a Paintbrush tile (Damien's ruling on an ambiguous sentence, see `docs/publisher-questions.md`).
- End of the game: the owner of the Paintbrush scores 2 VP.

### Parchment
Placing a tile of the Landscape of the large wheel's central tile on the Parchment space of your board:
take the highest remaining Parchment. Another Landscape: nothing.

### Seals
Completing 3 different Landscapes on a Seal row (rows 2 and/or 4, marked spaces): take an available Seal
matching one of those 3 Landscapes. Max 2 Seals per game. Single use, returned to the centre after use.
- Water and Bamboo: the owner turns the power on with "Use"; the Seal goes back to the centre only when the power is actually used (Damien's ruling, see `docs/publisher-questions.md`).
- Water: before choosing, swap 2 tiles on the same wheel.
- Bamboo: place a tile with 1 support fewer; forbidden to end the game.
- Mountain: when a wheel is refilled (not when the bag is empty), reserve an available tile (arrow) on the Seal; place it later instead of taking a tile.
- Village: instead of taking a tile, draw 3 tiles from the bag, place 1, return the other 2.
- Cherry Blossom: end-of-game effect, never returned to the centre. Put the wheels' tiles back in the bag, draw 4, choose 1, replace a tile of your board with it (the replaced tile does not score). It can win the Paintbrush/a Parchment, it cannot lose them.

## End of the game
Triggered when an Artist places a tile on the highest row. Finish the round so that everyone has played the
same number of turns (if the trigger is the player to the right of the first player, the game ends immediately).

## Scoring
- Parchment (5/4/3), Paintbrush +2
- Objectives of the 5 Landscapes (cards A/B/C): points of each card in `docs/specs/02-end-and-scoring.md` ("Scoring"), checked against the printed French cards; texts in `app/public/translation/fr.json` (`help.objective.*`). Points settled by Damien (see `docs/publisher-questions.md`):
  - A group is at least 2 tiles (Village B, Water A: a single tile scores 0), except on Water C, where 1 Water is a group.
  - Bamboo A: 30 points at most, even with 6 groups. Bamboo B: 4 / 10 / 16, the French values.
  - Village A, Water C: the neighbours are the previous and the next Artist; at 2 players the opponent counts once.
  - Water B: the first and last spaces of rows 4 and 6 do not touch the edge of the board.
- Torii: sets of different colours, each Torii in one set only. 1→0, 2→2, 3→4, 4→7, 5→10.
- Tie: most Torii, then the owner of the Paintbrush, then a shared victory.

## Not in V1 (to confirm)
- Paper tiles variant.
- Solo mode (ghost opponent, SOLO side of the large wheel, bonus +30/+50/+70).
