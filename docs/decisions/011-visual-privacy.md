# 011 — Visual privacy during entry

Accepted 2026-12-21 · Implementation pending

The host chooses which visual cues to show. Each game plugin declares the options it supports. The selected [interface](012-interfaces.md) determines which cues it can render. A plain text prompt has different capabilities from a board in a browser.

| Option | Default | Effect when enabled |
| --- | --- | --- |
| `showHistory` | `false` | Display previous actions in the current entry. |
| `showProgress` | `true` | Display the number of actions entered. |
| `highlightLastMove` | `false` | Highlight the most recent move. |
| `showLegalMoves` | `false` | Indicate legal destinations or actions. |
| `animateMoves` | `true` | Animate an individual move. |
| `randomOrientation` | `false` | Choose a supported board orientation at the start of each entry. |
| `randomTheme` | `false` | Choose a supported theme at the start of each entry. |

These settings can reduce visible clues. A person watching the screen may still observe the entry. Hiding a history panel does not clear a terminal's scrollback.

## Interactions to test

- Enter the same logical actions with the board rotated and the theme changed. The action coordinates, [comparison result](008-input-comparison.md) and initial game position must agree. A new orientation must not redraw a new Chess960 arrangement.
- Keep the chosen presentation stable during the entry. Verify that keyboard and pointer input refer to the same squares.
- Showing progress with hidden history reveals a count without listing moves. Undo and Redo update the count.
- An animated move does not grant permission to [replay the whole entry](010-input-controls.md). Replay remains off by default.
- When animation is off, an [identical swap](006-identical-swaps.md) still counts once. A brief acknowledgement can confirm it without showing the source and destination.
