# 006 — Swapping identical pieces

Accepted 2026-12-21 · Implementation pending

When [free movement and swaps](004-free-movement.md) are enabled, the host may allow two pieces of the same type and color on different squares to exchange places. The proposed setting `allowIdenticalSwap` defaults to `true`. It cannot enable swaps by itself.

Record the exchange as one step even though the board looks unchanged. Confirm it with a brief animation of both pieces when [animations](011-visual-privacy.md) are enabled and supported. Otherwise use a nonanimated acknowledgement. When the setting is false, attempting this exchange records no step. Other permitted swaps remain available.

## Acceptance examples

In [SEQUENCE mode](008-input-comparison.md), compare two attempts from the same starting board with white pawns on a2 and b2. The [direction setting](005-swap-direction.md) applies exactly as it does to other swaps.

| allowIdenticalSwap | swapDirectional | a2 → b2 compared with b2 → a2 |
| --- | --- | --- |
| true (default) | false (default) | Both record one step and match. |
| true | true | Both record one step and differ. |
| false | Either | Neither records a step. |

- Selecting a2 twice never counts as exchanging two pieces.
- A white pawn and a black pawn count as different pieces for this setting.
- When testing two consecutive identical swaps, expect two recorded steps even if the board looks unchanged throughout.
- Check both standard and Chess960 layouts. Confirm that a theme change cannot alter the comparison.
