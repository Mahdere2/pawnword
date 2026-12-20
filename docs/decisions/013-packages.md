# 013 — Monorepo and independent packages

Accepted 2026-12-21 · Implementation pending

Develop the official packages in one GitHub repository with pnpm workspaces and TypeScript strict mode. Share Issues, pull requests and Discussions across packages. Version each package independently using Semantic Versioning.

## Package responsibilities

The names below are proposals. The table describes the intended packages without promising a publication date or ownership of an npm scope.

| Proposed name | Responsibility |
| --- | --- |
| `@pawnword/core` | Shared logic and public contracts for applications and plugins |
| `@pawnword/chess` | Chess rules, actions and configuration |
| `@pawnword/go` | Go rules, actions and configuration |
| `@pawnword/web` | Web Component and browser interaction |
| `@pawnword/cli` | Text input and output for Linux, Windows and macOS |
| `@pawnword/tui` | Interactive terminal board in a later version |
| `@pawnword/testing` | Public compatibility tests for plugin authors |
| `pawnword` | Convenient installation for common use cases |

The [interface plan](012-interfaces.md) calls for Web and text CLI first. The [plugin plan](007-plugins.md) calls for Chess first and Go second. The exact contents of the convenience package remain open. Hosts can install individual packages, including a game with a custom interface.

## Independent contributions

Publish the development kit and compatibility tests so an external author can implement, test and distribute a plugin from their own repository. Official and third-party plugins use the same public contracts.

For example, a Shogi author should be able to create a separate project, implement the documented interface, run the compatibility tests and let a host load the plugin without editing Pawnword or importing private files.

## Checks for implementation

- Build all official workspaces with strict type checking.
- Verify that a host using only the core and Go can run without Chess, the browser or either terminal package.
- Exercise a plugin from a project outside the workspace using only public package entry points.
- For a CLI-only fix that leaves shared contracts and other packages unchanged, verify that the CLI can receive a patch release independently.
