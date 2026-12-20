# Pawnword ideas

Chess and Go are the first two planned official plugins. See [decision 007](docs/decisions/007-plugins.md). The ideas below have no assigned release or maintainer.

## Command-line interface for Linux, Windows and macOS

Proposed by Aleksandar Bakalov on 2026-12-21 · Idea for review

Let someone play Pawnword in a terminal without a browser. The CLI would be another way to use the same [game plugins](docs/decisions/007-plugins.md). Keep game rules, state transitions and input comparison independent of the browser DOM.

Two possible stages:

1. **Text prompt.** Try the existing public chess opening in Node.js. A command such as `pawnword demo chess` could prompt for one move at a time, for example `e2e4`. Show a plain text board and let the user reset or quit.
2. **Interactive board.** Use arrow keys to navigate, Enter to select and Escape to cancel. Offer Unicode pieces with an ASCII fallback. Handle terminal resizing and restore the cursor and input mode on exit or interruption.

A first contribution could compare the position after each move with the browser demo using the same game logic. Check a wrong move, reset and completion. Test in real terminals on all three operating systems before claiming support.

The current demo has a public solution. For any future private input, keep the sequence out of command arguments, shell history and logs. Operating-system login integration would be a separate project.

## Boards and puzzles

| Candidate | What the visitor does |
| --- | --- |
| Checkers | Move a piece or perform a chain of jumps. |
| Nine Men's Morris (Mice) | Place pieces, then move them along connected points. |
| Battleship | Arrange a fleet or select a sequence of target coordinates. |
| Reversi | Place a disc and watch the affected discs flip. |
| Four in a row | Choose the column for each drop. |
| Tic-tac-toe | Select squares in a remembered order. |
| Ludo (Ne ljuti se čoveče) | Choose tokens using a repeatable sequence of dice rolls. |
| Dominoes | Choose a tile, its orientation and where it goes. |
| Tangram | Move and rotate shapes to assemble a picture. |
| Gomoku | Place stones to create a pattern. |
| Mahjong solitaire | Select matching pairs in order. |
| Mancala | Select pits and redistribute stones. |
| Backgammon | Move checkers with a repeatable dice sequence. |
| Peg solitaire | Jump over pegs to remove them. |
| Sliding puzzle (15 puzzle) | Slide numbered tiles and compare a path or a resulting arrangement. |

## Other input ideas

- Rotate layers of a cube, turn a combination dial or trace a path through a maze.
- Play notes or chords on a piano, or choose guitar strings and frets.
- Repeat colors and sounds, connect stars or aim at dartboard segments.
- Select polyhedral dice and values, wire a circuit or choose chemical elements.

## Proposing a plugin

Describe one complete example in an issue. Include what appears at the start, which actions count, and whether two paths to the same result should match. Explain how a visitor could repeat it with a keyboard or touch. See [Contributing](CONTRIBUTING.md).
