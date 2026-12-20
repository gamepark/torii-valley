# Images

Every image is a lossless WebP at **100 px per cm** of the physical piece, made from the publisher's
600 dpi PNG files (scale 254 / 600).

| Folder                   | Content                                                                | Size (px)                       |
| ------------------------ | ---------------------------------------------------------------------- | ------------------------------- |
| `boards/`                | 4 player boards, opaque                                                | 2250 × 1700                     |
| `cards/fr/`, `cards/en/` | 15 Objective cards and the Torii scoring reminder per language, opaque | 630 × 880                       |
| `cards/back/`            | 6 card backs (no text, taken from the French files), opaque            | 630 × 880                       |
| `tiles/`                 | 22 landscape tile designs                                              | 420 × 300 + margin              |
| `tiles/paper/`           | 4 paper tiles (variant)                                                | 420 × 300 + margin              |
| `tokens/`                | scrolls 3 / 4 / 5, first player token, brush                           | 367², 397², 1265 × 187 + margin |
| `tokens/seals/`          | 5 seal tokens                                                          | 370 × 510 + margin              |
| `wheels/`                | large and small wheel                                                  | 1381 × 1374, 881 × 870 + margin |

## Recipe

- **Boards and cards** are rectangles: flattened to RGB and resized (Lanczos), no transparency.
- **Punchboard pieces** (tiles, tokens, seals, wheels, brush) are cut from the sheets by the mask of
  their own connected shape, never by a rectangle, then resized with premultiplied alpha.
- Tiles are turned to **reading direction** (arc on top, point at the bottom). The village and water
  seals are turned a quarter clockwise, to stand like the three others.
- Transparent pieces get the cardboard shadow of the Game Park skill:
  `python scripts/shadow.py piece.png out.webp --kind cardboard`. It grows the canvas by **20 px on
  every side**: the sizes above are the piece alone, so the file is 40 px wider and taller
  (a tile file is 460 × 340).

## One image, several copies

Each design has a single image. The number of copies was given by the publisher (the rulebook does not
list it):

| Landscape | Plain | Red Torii | Yellow Torii | Green Torii | Blue Torii | Purple Torii | Brush | Total   |
| --------- | ----- | --------- | ------------ | ----------- | ---------- | ------------ | ----- | ------- |
| Bamboo    | 10    | 4         | 2            | 1           | –          | –            | 7     | 24      |
| Cherry    | 17    | 1         | –            | 2           | –          | 4            | –     | 24      |
| Mountain  | 17    | 1         | 4            | –           | 2          | –            | –     | 24      |
| Water     | 17    | 1         | –            | –           | 4          | 2            | –     | 24      |
| Village   | 5     | –         | 1            | 4           | 1          | 1            | –     | 12      |
| **Total** | 66    | 7         | 7            | 7           | 7          | 7            | 7     | **108** |

- These counts live in the code as `LANDSCAPE_TILE_COUNT` in `rules/src/material/LandscapeTile.ts`.
- Scroll tokens: 4 in the box, valued 5, 4, 4 and 3. `Scroll4.webp` is used twice.
- Paper tiles: 24 in the box, 6 of each color (orange, blue, green, pink).

## Missing from the publisher's files

- The SOLO side of the large wheel.
- The backs of the tiles and tokens, if they are printed.
- Box, cover and icon artwork for `app/public`.
