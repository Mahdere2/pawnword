# Pawnword roadmap

This page tracks direction. [The changelog](CHANGELOG.md) records what has landed. The stages below carry no release dates.

## Available on main

The browser prototype plays one public chess opening. It includes hints, keyboard input, pointer controls, reset and a welcome screen. It builds into one offline HTML file.

## First version

- Move shared logic and official packages into a [strict TypeScript monorepo](docs/decisions/013-packages.md) with pnpm workspaces.
- Make Chess the first official plugin. Keep the public opening as the shared example.
- Deliver a Web Component and a simple [text CLI](docs/decisions/012-interfaces.md) targeting Linux, Windows and macOS.
- Compare the same opening in both interfaces, including a wrong move, reset and completion. Document which platforms were tested.

The exact set of chess features and the contents of the convenience package remain open. [Input modes](docs/decisions/003-input.md), [comparison](docs/decisions/008-input-comparison.md), [length](docs/decisions/009-input-length.md), [editing](docs/decisions/010-input-controls.md) and [visual privacy](docs/decisions/011-visual-privacy.md) are design decisions. Each feature still needs implementation and testing.

## Following version and future work

The next interface is an interactive terminal board. Go is the second planned official plugin. Use it to check that the [plugin contract](docs/decisions/007-plugins.md) supports placing a stone as well as moving a piece. Prepare a public development kit and compatibility tests so an independent author can build a plugin outside the monorepo.

Standalone executables and [other games](IDEAS.md) remain ideas. To propose a change, see [Contributing](CONTRIBUTING.md).
