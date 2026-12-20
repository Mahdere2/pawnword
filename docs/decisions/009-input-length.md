# 009 — Input length and completion

Accepted 2026-12-21 · Implementation pending

The host configures how many actions a person can enter. The plugin defines an action. The core imposes no arbitrary limit shared across games.

| Mode | Length requirement | Completion |
| --- | --- | --- |
| `FIXED` | Exactly the configured number of actions | Confirmation is manual by default. [Auto-submit](010-input-controls.md) can complete the entry on the last accepted action. |
| `RANGE` | From the configured minimum through the maximum, inclusive | The user can confirm within the range. No additional action is accepted beyond the maximum. |
| `VARIABLE` | No preset count in the core | The user explicitly confirms when finished, subject to plugin rules. |

Count accepted game actions. A click to select a piece, a canceled drag, a rejected move and pressing Confirm add nothing. A chess move by one side counts once. Castling and an allowed [swap of identical pieces](006-identical-swaps.md) each count once as well.

## Acceptance examples

- With FIXED set to 6, the three full moves in the current chess demo supply exactly six actions. If automatic completion is enabled, the sixth accepted action completes the entry once.
- With RANGE set to 4–12, three actions are insufficient. Four and twelve are valid counts. A thirteenth action leaves the entry unchanged.
- With VARIABLE, reaching six actions alone does not complete the entry. The user can keep playing where the plugin permits.
- Verify that the same action entered by keyboard, touch or mouse contributes the same count.

## Interaction with comparison

Check length before applying [the comparison mode](008-input-comparison.md). In free movement, consider two paths from the same starting board.

- A moves the white pawn directly from e2 to e4.
- B moves it from e2 to e3, then from e3 to e4.

Both leave the same arrangement. With FIXED set to 2, only B satisfies the length requirement. With RANGE set to 1–2, both qualify. If STATE compares piece placement, the two entries then match. SEQUENCE distinguishes them. A HYBRID entry still needs all required checkpoints and selected actions.
