# 004 — Free movement and optional swaps

Accepted product direction · 2026-12-21 · Implementation pending

[Decision 003](003-input.md) separates the initial position from chess legality. Free movement applies to both standard and Chess960 layouts when chess rules are disabled.

## Agreed behavior

- The user can choose either color on every step. The same piece may move repeatedly.
- Any piece can move to an empty square regardless of its usual movement, intervening pieces or check. Free movement has no captures, promotion or special chess moves.
- The host can optionally allow swaps. With swaps enabled, moving onto a different occupied square exchanges the two pieces in one step. The pieces can be of the same color.
- With swaps disabled, an occupied destination does not record a move. Selecting the source again does not count as a swap.
- A swap preserves all 32 pieces. Replay uses the same starting arrangement and swap setting as the original input. Enabling chess rules leaves ordinary and Chess960 move legality intact.

## Examples to test on the standard board

| Input from the initial position | Swaps off | Swaps on |
| --- | --- | --- |
| e2 → e5 | Move the white pawn | Move the white pawn |
| e2 → e7 | No move | Exchange the white and black pawns |
| g1 → f1 | No move | Exchange the white knight and bishop |
| g1 → g1 | No move | No move |

## Next decision — Does the direction of a swap matter?

Dragging g1 to f1 and dragging f1 to g1 produce the same board. The two gestures can be recorded as distinct ordered pairs or as one unordered pair. Decide before defining the input format. Swapping two visually identical pieces also needs feedback because the board looks unchanged.

With swaps off, each step has 32 × 32 = 1,024 choices. If every pair of distinct occupied squares is eligible, directional swaps add 32 × 31 = 992 choices. Ignoring direction adds 496 instead. These counts describe possible inputs per step, not distinct resulting positions.
