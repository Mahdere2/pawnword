# 008 — What makes two entries match?

Accepted 2026-12-21 · Implementation pending

Each [plugin](007-plugins.md) declares which comparison modes it supports and which of those it uses by default. Chess defaults to `SEQUENCE`. The host can select another supported mode. Compare entries using the mode and settings chosen at enrollment.

| Mode | What must match |
| --- | --- |
| `SEQUENCE` | All accepted actions in order, using the plugin's action comparison rules. |
| `STATE` | The final game state as defined by the plugin. Different paths to that state are equivalent. |
| `HYBRID` | Every configured intermediate state and the selected parts of the action sequence. |

Before comparison, both entries must satisfy the plugin rules and the [configured action count](009-input-length.md). A theme or choice of input device does not change the comparison. The exact representation of game state and the configuration format for hybrid comparisons remain design work.

## Example for acceptance tests

Play these legal openings from the same standard chess position. Count each side's move as one action.

- A — `1. Nf3 Nf6 2. Nc3 Nc6`
- B — `1. Nc3 Nf6 2. Nf3 Nc6`

The white knights move in opposite orders. Both games reach the same position after action 3 and finish with the same black knight move.

| Configuration | Expected comparison of A and B |
| --- | --- |
| Chess default | Different. The first actions differ. |
| STATE | Match. The final positions agree. |
| HYBRID with the state after action 3 and action 4 | Match. Both checks agree. |
| HYBRID with the state after action 1 and action 4 | Different. The first checkpoint differs. |

## Free movement

An allowed [swap of identical pieces](006-identical-swaps.md) always counts as one action. In SEQUENCE, [swap direction](005-swap-direction.md) determines whether reversing the gesture changes the entry. In STATE, exchanging two white pawns leaves the same arrangement. A plugin comparing only piece type, color and square cannot distinguish that exchange from another action that leaves the same arrangement. HYBRID can check the swap explicitly if it is among the selected actions.
