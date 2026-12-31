# Torii Valley (Origames) on Game Park

This repository adapts **Torii Valley** (La Vallée des Torī, Origames) to the Game Park platform.

- **The `game-park` skill (`.claude/skills/game-park/`) is the main reference.** Load it for any work in this
  repository. This file only holds what the skill does not say.
- Personal preferences of each developer may be in `CLAUDE.local.md` (not versioned): read it if it exists.
- Official documentation: https://gamepark.github.io. To read a page, use its raw URL:
  `https://raw.githubusercontent.com/gamepark/gamepark.github.io/main/docs/[path]`.

| Topic | Path |
|-------|------|
| Core concepts | `concepts/core-concepts.md` |
| Items & locations | `concepts/items-and-locations.md` |
| Consequences | `concepts/consequences.md` |
| Hiding data | `concepts/hiding-data.md` |
| Item moves | `features/item-moves.md` |
| Rule moves / custom moves | `features/rule-moves.md`, `features/custom-moves.md` |
| Location strategies | `features/location-strategies.md` |
| Memory | `features/memory.md` |
| Game options | `features/game-options.md` |
| Adjacent groups | `tips/identify-adjacent-groups.md` |
| Bot | `features/tutorial-ai.md` |
| Step by step, checklist | `step-by-step-example/`, `step-by-step-example/checklist.md` |

## Project structure

```
rules/src/                      # Server-side game logic (@gamepark/rules-api)
  ├── material/                 # MaterialType, LocationType, LandscapeTile (tile designs and counts)
  ├── rules/                    # RuleId and one *Rule.ts per phase
  ├── scoring/                  # Score of the Artists: Objective cards, score lines, tie-breakers
  ├── testing/                  # Helpers shared by the unit tests (excluded from the build)
  ├── ToriiValleyRules.ts       # Main rules class
  ├── ToriiValleySetup.ts       # Initial game setup
  └── ToriiValleyOptions.ts     # OptionsSpecV2: option structure, no text
app/src/                        # Client-side React UI (@gamepark/react-game)
  ├── material/Material.ts      # Visual descriptions (sizes, images)
  ├── locators/                 # Positions on the table (anchors in layout/)
  ├── headers/                  # One header per RuleId
  ├── scoring/                  # Result dialog: score lines, their labels, the tie-break sentence
  ├── help/                     # Help dialog of each material, opened from its Description's `help`
  └── images/                   # Assets, lossless WebP (table/ holds the background and the bamboo mat)
app/public/
  ├── translation/*.json        # Game texts, one file per locale
  ├── options/*.json            # Option labels, one file per locale
  └── rules-fr.pdf, rules-en.pdf
docs/                           # Rules summary, specs, publisher questions
```

## Workflow

- Follow the skill's order (`SKILL.md` > The order that works).
- The developer approves at these checkpoints: the table layout, before any rule; the `RULE_ID` enum; the spec of
  each tricky batch.
- Write a spec only for a tricky batch (rules, Seals, end of the game), from `docs/specs/TEMPLATE.md`. A display
  tweak needs no spec.
- Every rule has unit tests, written from the spec and the rulebook.

## Lint

After changing code, run `yarn lint` at the root alongside the `tsc` check, once per batch of changes. It runs
**oxlint** (config in `.oxlintrc.json`). It catches what `tsc` cannot, chiefly the React hooks rules in `app/`
(`rules-of-hooks`, `exhaustive-deps`). Fix its warnings rather than silencing them; a disable comment needs a reason.

## Code standards

Damien, the lead developer, sets these standards. They override the `game-park` skill and the Game Park examples
where they differ (enums in PascalCase, a single `TableLayout.ts`). They apply to every file of `rules/` and `app/`. `yarn lint` checks
all the rules marked (lint); code review checks the others.

**Size and structure**
- One class, one component or one enum per file. Small helpers and constants that serve it stay in the same file.
- At most 150 lines per file, blank lines and comments not counted (lint: `max-lines`). There is no limit per function.
- One folder per domain: `material`, `locators` (positions on the table in `locators/layout/`), `rules`, `panels`,
  `headers`, `images`.
- Keep logic out of React components: computations go to plain functions in their own file.

**Readability**
- No magic numbers, except `0`, `1` and `-1` (lint: `no-magic-numbers`). Name every other value, centimetres included:
  a constant, or a property of a named object, such as `{ width: 22.5, height: 17 }`. Use `half()` from
  `locators/layout/Geometry.ts` to halve a length. Tests are the exception: their expected values are the point of the test.
- Explicit names, no commented-out code, no `any` (lint: `no-explicit-any`).
- Strict equality: `===` and `!==`. The only loose comparison allowed is `== null` / `!= null` (lint: `eqeqeq`).
- Semicolons at the end of statements (Prettier `semi: true`, checked by `yarn lint`).

**Naming** (lint: `lint/naming-plugin.mjs`)
- Enums and their members are in UPPER_SNAKE_CASE: `MATERIAL_TYPE.LANDSCAPE_TILE`.
- Module-level constants are in UPPER_SNAKE_CASE, except functions: `PAINT_BOARD_SIZE`, `WHEEL_NOTCH_LOCATOR`.
- Classes, components and types stay in PascalCase, functions and variables in camelCase.
- Names the platform reads stay as the platform expects them: the `ToriiValleyOptionsSpecV2` export of
  `rules/src/index.ts`, and the members inherited from the framework (`getCoordinates`, `rotateZ`…).
- Every class member has an explicit `public`, `protected` or `private` (lint: `explicit-member-accessibility`).
  Private members start with `_`: `private _setupCentre()`.

**Quality**
- Every rule has unit tests (vitest).
- Lint and typing are strict: `yarn lint` and `tsc` pass with no error and no warning.

## Game options

Options are declared in `rules/src/ToriiValleyOptions.ts` with `OptionsSpecV2`: **plain JSON, no functions
and no text**. The platform snapshots it when the bundle is prepared and reads it from its database.

Three things do **not** belong in it:

- **Texts** go to `app/public/options/{locale}.json`. Their keys follow a convention: `option.<option>`,
  `option.<option>.<value>`, `identities.<value>`, plus optional `.help` and `.warn` variants. Values are
  addressed by value, so `PLAYER_COLOR.BLUE = 1` gives `identities.1`.
- **`subscriberRequired`, `competitiveDisabled`, `competitivePlayers`** belong to the platform database.
- **`validate`** no longer exists. Express constraints instead as:
  - `playerCount`, on an option or on a value;
  - `requires`, on a value;
  - a `forbidden-combination` rule, whose `message` is a key in the options document.

Read `features/game-options.md` before changing this file: the platform depends on its exact shape. Never
reintroduce a v1 `OptionsSpec`.

## Backward compatibility

Saved games store enum values as numbers (`MaterialType`, `LocationType`, `RuleId`, `Memory`, ids…).
Check the `version` in `rules/package.json`:

- **Below 1.0.0**: the game is not in production. Consistent code comes before stable enum values: put a new
  value where it belongs, renumber freely, rename and restructure.
- **1.0.0 or above**: backward compatibility wins. Never shift existing values: append new ones at the end,
  and keep every game already started playable.

## Translations

Texts live in `app/public/translation/*.json` and `app/public/options/*.json` (`en`, `fr`, `de`, `es`, `it`, `ru`).
During development, write only `fr.json`. Translate into the other locales in a dedicated pass before release,
when asked (`references/texts.md` > Translation pass).

## Torii Valley specifics

- **Rules:** `app/public/rules-fr.pdf` is the authority (English version: `rules-en.pdf`). The working summary
  is in `docs/rules-summary.md`.
- **Specs and questions:** specs live in `docs/specs/`. Open questions and interpretation choices go to
  `docs/publisher-questions.md`, with no technical detail.
- **Names:** follow the English rulebook (Artist, Paint board, Landscape, Torii, Seal, Parchment, Paintbrush, wheel).
- **Landscape groups:** use `createAdjacentGroups`.
- **Reference games:** **panorama** (one tile per turn, bot) and **looot** (tile placement on a grid), on
  `github.com/gamepark/<name>`.
- **Table visuals:** the background `app/src/images/table/background.webp`, and the bamboo mat under the wheels
  `app/src/images/table/bamboo-mat.webp`. Both are approved.

## Conventions

- Everything in the repository is in English: code, docs and commit messages (gitmoji + English subject).
