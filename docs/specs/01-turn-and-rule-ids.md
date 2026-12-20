# 01 - The turn and the rule ids

## Goal

Fix the whole `RULE_ID` enum and the legal moves of every rule, so that the rules can then be coded batch by batch:

1. the base turn: take an available tile around a wheel, place it on your Paint board, refill an empty wheel, end the
   game when a top-row space is filled;
2. the Paintbrush and the Parchment;
3. the Seals, one by one;
4. the end of the game and the scoring (the Objectives get their own spec, once the cards are transcribed).

The wheels never turn: taking a tile leaves its notch empty, and an empty wheel is refilled.

## Rules involved

`app/public/rules-fr.pdf`:

- p. 3, "Mise en place": the starting state (already coded).
- p. 4, "Déroulement d'un tour de jeu", "Les roues": available tiles, refilling a wheel.
- p. 5, "Règles de pose des tuiles", "Le Pinceau".
- p. 6, "Les emplacements des plateaux Tableau", "Les jetons Parchemin", "Les jetons Sceau".
- p. 7, "Effets des Sceaux", "Fin de partie", "Décompte des points".

## The Paint board

Checked on the board image (`app/src/images/boards/`):

- 8 rows, `y` = 1 (bottom) to 8 (top, darker). Odd rows have 4 spaces (`x` = 0 to 3), even rows 3 (`x` = 0 to 2),
  staggered: 28 spaces.
- **Supports.** A space of row 1 needs none. Any other space has 2 supports:
  - even row `(x, y)`: `(x, y - 1)` and `(x + 1, y - 1)`;
  - odd row, middle `(1, y)` and `(2, y)`: `(x - 1, y - 1)` and `(x, y - 1)`;
  - odd row, edges: the side of the board replaces the missing diagonal, and the tile 2 rows below in the same column
    becomes the second support (p. 5, note and its illustration): `(0, y)` rests on `(0, y - 1)` and `(0, y - 2)`,
    `(3, y)` on `(2, y - 1)` and `(3, y - 2)`.
  
  Without the Bamboo Seal, `(x, y - 2)` is always there when `(x, y - 1)` is, so the edges only need the tile above them
  diagonally. The difference matters with the Bamboo Seal only.
- **Seal rows:** rows 2 and 4 (the 3 spaces marked ≠).
- **Parchment space:** row 6, `x = 1`.
- **Top row:** row 8. A tile there triggers the end of the game.

## Model

- `RULE_ID` (replaces `THE_FIRST_STEP`):

| Value | Active player | What happens |
|-------|---------------|--------------|
| `PLACE_TILE = 1` | the Artist whose turn it is | Take a tile and place it (the whole turn, see Flow) |
| `VILLAGE_SEAL` | the Artist whose turn it is | Place 1 of the 3 tiles drawn from the bag |
| `MOUNTAIN_SEAL` | the owner of the Mountain Seal | After a refill, reserve a tile or pass |
| `CHOOSE_SEAL` | the Artist whose turn it is | Choose a Seal after completing a Seal row |
| `END_OF_TURN` | the Artist whose turn it is | Confirm the end of the turn (undo is still possible until then) |
| `CHERRY_SEAL` | the owner of the Cherry Seal | Replace a tile of their board with 1 of 4 drawn tiles |

- `LOCATION_TYPE`, new values:
  - `DRAWN_TILES`: the tiles drawn by the Village or the Cherry Seal. `player`: who drew them; `x`: their order
    (`PositiveSequenceStrategy`). Visible to everyone (open question 7).
  - `ON_SEAL`: the tile reserved with the Mountain Seal, with `parent` = the Seal item (the tile lies on the Seal).
- Existing locations used as they are: the Paintbrush of an Artist is `PLAYER_PAINTBRUSH` with
  `id = PAINTBRUSH_PLACE.ON_BOARD` or `BESIDE_BOARD`; the free Paintbrush is `PAINTBRUSH_SPACE`.
- `Memory`, written only for the time it is needed, then deleted:
  - `TURN_ARTIST`: the Artist whose turn it is, while `MOUNTAIN_SEAL` interrupts their turn;
  - `SEAL_ROW`: the Seal row the placed tile completed, until `CHOOSE_SEAL` is resolved.
  - `EMPTIED_WHEEL`: the wheel whose last tile was placed: only that wheel is refilled (p. 4). Written when the tile is
    placed, kept until `MOUNTAIN_SEAL` is resolved (its arrow tiles are the ones it can reserve), otherwise deleted
    with the refill.
  
  Everything else is computed from the state: the available tiles, the open spaces, the end of the game.
- **Random draws.** The bag is hidden; a tile is drawn at random. The bag is shuffled after any tile goes back into it
  (Village, Cherry), so that the next draw cannot be guessed. A move that draws from the bag cannot be undone.

## Flow

### `PLACE_TILE`

On start: if the Artist's Paintbrush is `ON_BOARD`, it goes `BESIDE_BOARD` (the left of their board). It has been
protected for a whole round; they still own it and can still use it, but another Artist can now take it with a
Paintbrush tile (Damien's ruling, open question 1).

Legal moves: `moveItem` of a Landscape tile onto an open space of the Artist's board (one click on the tile, then one
on the space). The tile can come from:

- a notch of a wheel, if it is available: the notch an arrow points at (`x = 0` or the last one), or a notch next to an
  empty notch;
- any notch, if the Artist owns the Paintbrush (`ON_BOARD` or `BESIDE_BOARD`): its use is deduced from the tile, no
  extra move;
- `ON_SEAL`, the tile the Artist reserved with the Mountain Seal.

The centre tile of the large wheel is never available, even with the Paintbrush ("autour d'une roue", p. 5).

An open space is empty, and all its supports are present. With the Bamboo Seal, one support may be missing, never both
(on an edge, either the diagonal tile or the tile 2 rows below: Damien's ruling, see `docs/publisher-questions.md`),
and never on the top row ("vous ne pouvez pas mettre fin à la partie de cette façon", p. 7). These spaces are offered
only once the Artist turned the Seal on with "Use" (Damien's playtest ruling, see `docs/publisher-questions.md`); its use
is then deduced from the space.

Other moves of the same rule:

- **"Use" on the Water or Bamboo Seal** (Damien's playtest ruling): the Seal is rotated, offered only if it would do
  something. It stands straight again when the tile is placed; a Seal turned on and not used is kept.
- **Water Seal**, once turned on and before the tile is taken: `moveItem` of a wheel tile onto another tile of the same
  wheel; the 2 tiles swap. The Seal goes back to `SEAL_SUPPLY`, and the rule stays `PLACE_TILE`.
- **Village Seal**: `moveItem` of the Seal to `SEAL_SUPPLY`, then `VILLAGE_SEAL`.

Consequences of the placement, all triggered by the move itself, in this order:

1. **Paintbrush used:** if the tile could only be taken with it, the Paintbrush goes back to `PAINTBRUSH_SPACE` (the
   mat), whether it was on or beside the board.
2. **Seals used:** the Bamboo Seal (one support missing) and the Mountain Seal (reserved tile placed) go back to
   `SEAL_SUPPLY`.
3. **Parchment:** a tile of the Landscape of the large wheel's centre tile on the Parchment space takes the top Parchment
   of the stack, if any is left.
4. **Paintbrush tile:** a Bamboo tile with a Paintbrush takes the Paintbrush `ON_BOARD` for the Artist, from the mat
   or from beside any board (theirs included), unless it is `ON_BOARD` for another Artist. This comes after step 1, so
   a Paintbrush tile taken with the Paintbrush gets it back.
5. **Seal row:** if the tile fills row 2 or 4 with 3 different Landscapes, write `SEAL_ROW`.
6. **Refill** (`TurnFlow`): if `EMPTIED_WHEEL` is written, draw tiles from the bag one by one into its notches, from
   `x = 0` clockwise ("remplissez immédiatement", p. 4). If anything was refilled, an Artist owns the Mountain Seal and
   no tile lies on it, write `TURN_ARTIST` and go to `MOUNTAIN_SEAL`. With an empty bag nothing is refilled, so
   `MOUNTAIN_SEAL` is skipped and `EMPTIED_WHEEL` is deleted.
7. Otherwise go to `CHOOSE_SEAL` if `SEAL_ROW` is written, else to `END_OF_TURN`.

### `VILLAGE_SEAL`

On start: draw 3 tiles from the bag to `DRAWN_TILES`. Legal moves: `moveItem` of one of them onto an open space. The 2
others go back to the bag, then the consequences 1 to 5 of `PLACE_TILE` (no wheel was touched) and step 7.

### `MOUNTAIN_SEAL`

Legal moves: `moveItem` of one of the 2 arrow tiles of the refilled wheel to `ON_SEAL`, or a "pass" custom move. Then
`TURN_ARTIST` and `EMPTIED_WHEEL` are deleted, and step 7 of `PLACE_TILE` resumes for that Artist. A Mountain Seal won in the same turn, after
the refill, comes too late to reserve.

### `CHOOSE_SEAL`

Legal moves: `moveItem` of a Seal of one of the 3 Landscapes of `SEAL_ROW` from `SEAL_SUPPLY` to `PLAYER_SEALS`, or a
"pass" custom move, even when only one Seal fits ("vous pouvez", p. 6). Passing is final: that row gives no Seal later.
With no fitting Seal, the rule is skipped. Then `SEAL_ROW` is deleted and `END_OF_TURN`.

### `END_OF_TURN`

Legal move: an "end my turn" custom move, played automatically by the app after about 10 s ("Terminer mon tour"). Until
then the Artist can undo the moves of their turn, except a move that drew from the bag. Then, if a tile is on the top
row of any board and the next Artist holds the starting token, the game ends: `CHERRY_SEAL` if an Artist owns the
Cherry Seal, otherwise `endGame`. Otherwise the next Artist, clockwise, starts `PLACE_TILE`.

### `CHERRY_SEAL`

On start: the tiles of the notches go back to the bag (the centre tile and a tile `ON_SEAL` stay), then 4 tiles are
drawn to `DRAWN_TILES`. Legal moves: `moveItem` of a drawn tile onto a tile of the owner's board. The replaced tile and
the 3 others are deleted (they do not score). The new tile wins the Parchment only if the Artist has none yet and the
stack is not empty; it wins the Paintbrush if it is on the mat or beside any board, not `ON_BOARD` for another Artist (open question 6). The Artist loses neither. Then
`endGame`.

## Display

- One header per `RULE_ID`, for the active Artist and for the others: "Choisissez une tuile" / "X choisit une tuile";
  "Choisissez une des 3 tuiles" / "X choisit une des 3 tuiles"; "Réservez une tuile ou passez" / "X peut réserver une
  tuile"; "Choisissez un Sceau" / "X choisit un Sceau"; "Remplacez une tuile de votre Tableau" / "X remplace une tuile";
  "Terminer mon tour" button with its countdown / "X termine son tour".
- Clicks only, no drag and drop (playtest): a click selects a tile, its targets are highlighted, a click on one plays
  it; with the Water Seal on, a click on another tile of the wheel swaps them. A "Utiliser" button beside the Water and
  Bamboo Seals; the Paintbrush and Mountain Seals need none. A "Passer" button for the Mountain Seal and for the choice
  of a Seal.
- `giveTime`: about 10 s for `MOUNTAIN_SEAL`, played out of turn.
- Help dialogs: a later step, after the rules.

## Edge cases

- First tile: only row 1 is open.
- Available tiles: a full wheel (2 tiles), a wheel with holes (the neighbours of each empty notch), a wheel with 1 tile;
  the centre tile never.
- Supports: even row, odd row in the middle and on the edges; a missing support closes the space. With the Bamboo Seal:
  one missing support is fine, two are not; an edge space over a hole left 2 rows below; never the top row.
- Paintbrush: taken with a Paintbrush tile; protected `ON_BOARD` until the owner's next turn starts, then `BESIDE_BOARD`;
  used from the board or from beside it, it goes back to the mat; taken from beside another board, never from another
  Artist's board; a Paintbrush tile placed by the owner while it is beside their board puts it back on it; a Paintbrush
  tile taken with the Paintbrush gets it back.
- Refill: the last tile of a wheel taken, the other wheel not refilled; the bag too small to refill, to draw 3 (Village)
  or 4 (Cherry); a wheel left empty while the other one still has tiles (open question 8).
- Parchment: right Landscape, wrong Landscape, empty stack.
- Seal rows: 2 identical Landscapes, no fitting Seal left, one fitting Seal, passing, the second Seal row; a Seal row
  completed by a Village or a reserved tile.
- Mountain Seal: owned by the active Artist or by another one; won in the turn of a refill; a reserved tile never placed
  does not score.
- End: the trigger by the Artist before the first player ends at once; otherwise the round is finished; triggered by a
  Village or a reserved tile.
- Cherry Seal: the replaced tile was on the Parchment space; the Artist already has a Parchment.

## Open questions

For Damien; once confirmed as ambiguities, they go to `docs/publisher-questions.md`. Settled by the rulebook: the board
geometry, the supports on the edges and the Bamboo Seal (p. 5, illustration: at least 1 of the 2 supports), reserving
with the Mountain Seal out of turn (only Water, Bamboo and Village say "à votre tour").

1. **Paintbrush timing. Settled by Damien:** taken with a Paintbrush tile, it stays protected on the board for one
   round. At the start of the owner's next turn it goes to the left of the board: still owned and usable, but another
   Artist can take it with a Paintbrush tile. Used on the owner's turn, on or beside the board, it goes back to the mat.
2. **Refusing a Seal. Settled by Damien:** a "Passer" button, even when only one Seal fits; passing is final.
3. **A Seal row with no fitting Seal left. Settled by Damien:** it gives nothing, even if a Seal comes back later.
4. **Water Seal. Settled by Damien:** it swaps 2 tiles of the same wheel, never the centre tile. A tile cannot be moved
   onto an empty notch: that would not be a swap of 2 tiles.
5. **Mountain Seal. Settled by Damien:** one of the 2 arrow tiles of the refilled wheel only, also during another
   Artist's turn.
6. **Cherry Seal, "le Pinceau s'il est disponible". Settled by Damien:** on the mat or beside any board, as for a
   Paintbrush tile. The 3 tiles not chosen are deleted (no effect, the bag is no longer used).
7. **Drawn tiles** (Village, Cherry). **Settled by Damien:** visible to everyone.
8. **Empty bag. Settled by counting:** the game can never run out of tiles to take. 107 tiles can be taken (108 minus
   the centre one). A board holds 25 tiles below the top row, so an Artist places at most 26 tiles, the 26th on the top
   row: at most 104 placements at 4 players. But the bag (89 tiles after the setup) can run dry near the end of a
   4-player game: a wheel is then refilled with what is left, or stays empty, and the tiles are taken from the other
   wheel. The Village Seal draws what is left and cannot be used with an empty bag.
9. **Several Seals in one turn. Settled by Damien:** Village and a reserved tile replace the choice of a tile, so they
   exclude each other and the Paintbrush. Water then Bamboo, Paintbrush with Bamboo, Village with Bamboo, reserved tile
   with Bamboo: allowed.
10. **End-of-turn confirmation. Settled by Damien:** as the Game Park guide recommends, a "Terminer mon tour" step,
    validated automatically after about 10 s, so that a wrong drop can be undone. A placement that refilled a wheel
    can never be undone (it revealed tiles from the bag).
