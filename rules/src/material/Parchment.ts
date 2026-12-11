/**
 * The Parchments used for each player count, from the bottom of the stack to the top (rulebook page 3, step 3).
 * The id of a Parchment is its value.
 */
export const parchmentStacks: Record<number, number[]> = {
  2: [3, 5],
  3: [3, 4, 5],
  4: [3, 4, 4, 5]
}
