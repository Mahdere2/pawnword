# 005 — Configurable swap direction

Accepted 2026-12-21 · Implementation pending

When [free movement with swaps](004-free-movement.md) is enabled, the host can choose whether swap direction matters. The default is **false**.

| Setting | g1 → f1 compared with f1 → g1 from the same starting board |
| --- | --- |
| Omitted or false | Same input. Compare the two squares as an unordered pair. |
| True | Different inputs. Compare the source and destination in order. |

The setting applies only to a swap of two occupied squares. Moves to empty squares remain directional. These comparisons apply to actions in [SEQUENCE mode and selected actions in HYBRID mode](008-input-comparison.md). STATE ignores swap direction when both gestures produce the same final state. Swapping twice still records two steps even when the board returns to its starting position.

## Acceptance checks

- Enter a sequence and replay it from the same board with only one swap reversed. It matches by default and with the setting explicitly disabled. It differs when the setting is enabled.
- Apply the same comparison to keyboard, touch and mouse input on standard and Chess960 layouts.
- Preserve the chosen setting for repeat entry. Changing the host default must not reinterpret an existing sequence.
- This setting alone cannot enable swaps or bypass chess legality checks.

[Decision 006](006-identical-swaps.md) applies the same direction setting to swaps of identical pieces.
