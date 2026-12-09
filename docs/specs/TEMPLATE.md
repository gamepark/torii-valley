# NN - <Topic>

Write a spec only for a tricky batch (rules, Seals, end of the game…), not for each display tweak.
Copy this file to `docs/specs/NN-<topic>.md`. Keep it short. Before any code, it is reviewed
and then Damien approves it.

## Goal
What the player can do once the batch is delivered.

## Rules involved
The rulebook paragraphs involved, with their page (`app/public/rules-fr.pdf`).

## Model
New values of `MaterialType`, `LocationType`, `RuleId`, `Memory`, item ids and location strategies.
Prefer moving material to a `CustomMove`.

## Flow
For each `RuleId`: the active player, the legal moves, the consequences in the order a player would do them at
the table, and the next rule.

## Display
What changes on the table: headers, buttons, help.

## Edge cases
The cases the tests must cover.

## Open questions
Everything the rulebook does not settle. Do not guess: these go to Damien, and to `docs/publisher-questions.md`
once they are confirmed as ambiguities.
