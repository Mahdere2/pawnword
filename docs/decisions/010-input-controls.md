# 010 — Editing and confirming an entry

Accepted 2026-12-21 · Implementation pending

The host can configure these controls for each input flow.

| Option | Default | Effect |
| --- | --- | --- |
| `allowUndo` | `true` | Take back the last accepted action. |
| `allowRedo` | `true` | Restore one previously undone action. |
| `allowReset` | `true` | Return to the original setup and start the entry over. |
| `allowReplay` | `false` | Animate the actions in the current entry on request. |
| `autoSubmit` | `false` | Automatically confirm when a FIXED entry reaches its required count. |

Replay can help a person learn a sequence during enrollment. Enable it explicitly for that flow. Keep it off by default during sign-in because a bystander can watch the sequence.

## Interaction with other decisions

Undo and Redo restore the full game state, including the side to move, any plugin-specific rights, the [action count](009-input-length.md) and the [HYBRID checkpoints](008-input-comparison.md). The controls themselves do not count as game actions. Replay shows the active sequence without changing history or submitting an entry. RANGE and VARIABLE use explicit confirmation.

## Acceptance examples

- Set a checkpoint at action 3 and enter three actions. Undo leaves two actions and removes the third checkpoint from the active entry. Redo restores the third action and its checkpoint exactly.
- Undo an allowed swap of two identical white pawns. The action count decreases even though the board looks unchanged. Redo restores the count.
- After Undo, replay only the remaining actions. Confirm that the same actions and checkpoints remain active and Redo is still available.
- Reset a Chess960 entry and verify the original layout returns with zero actions and no active checkpoints.
- With FIXED set to 6, verify that the default waits for confirmation after six actions. Enable auto-submit and verify the sixth accepted action submits once. Replay must never trigger a second submission.

The scripted demo's welcome screen is local feedback. The prototype Undo branch demonstrates stepping back through that line. It does not implement the general controls above or reverse an operation already submitted to a host.
