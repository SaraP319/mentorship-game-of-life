# Architecture

How the code is organized and where a change belongs. The reasons and the rejected alternatives live in the decision records linked at the end.

> **Status:** target design. No application code exists yet, and the ESLint rules and CI described here still have to be set up.

## Structure

```text
src/
  simulation/      # board and generation rules
  game/            # the single store: board, running, speed
  features/
    board/         # draw the grid and edit its cells
    playback/      # play, pause, step, speed
    board-setup/   # randomize and reset
  app/             # mounts every feature
```

Dependencies go in one direction: `app → features → game → simulation`.

| Area | May import from |
| --- | --- |
| `simulation/` | nothing |
| `game/` | `simulation/` |
| `features/<name>/` | `game/`, `simulation/` |
| `app/` | all areas |

From outside an area or feature, import only its `index.ts`. ESLint checks these import rules in the pre-commit hook and in CI.

## Areas

### `simulation/`: the rules

Pure functions over an immutable board, free of DOM and timers. `nextGeneration(board)` returns a new board. Other code reads cells through functions such as `isAlive(board, cell)`, so the internal format can change without touching them.

### `game/`: the shared state

The only owner of the board, whether the game is running, and its speed. It offers named operations, such as `toggleCell`, `advance`, and `replaceBoard`, and lets features subscribe to changes. To learn what can change the board, read this area.

### `features/`: what the user sees

Each folder holds one capability with its UI, styles (CSS Modules), and tests. Controls use native DOM. Every feature exports the same kind of function:

```ts
export function mountPlayback(container: HTMLElement, game: Game): () => void
```

It renders into `container` and returns a function that unmounts it, removing its listeners, subscriptions, and timers.

- Features coordinate through `game/`. For example, any feature can pause the game there without knowing about `playback/`.
- `playback/` owns the timer and calls `game.advance()`.
- `board/` both draws and edits, because both need the mapping between Canvas and board coordinates.

### `app/`: composition

Creates the game and mounts each feature explicitly, so one file shows the whole application.

## Where does a change go?

| The change | Goes in |
| --- | --- |
| How cells live, die, or count neighbors | `simulation/` |
| State that several features read or change | `game/` |
| State that one feature needs, such as an open panel | that feature |
| A new user-facing capability | a new folder in `features/`, plus its mount line in `app/` |
| Code that two features need | `simulation/` if it is about the board, `game/` if it is about the current game |

## Working in parallel

1. Build the core first: `simulation/`, `game/`, and an empty `app/`.
2. Develop each feature in its own folder and branch. Branches should only meet in the mount lines of `app/`.
3. When a feature needs a change in `simulation/` or `game/`, merge that change into `main` on its own first, then continue the feature on top of it.

## Tests

Tests use Vitest and sit next to the code, as in `board.test.ts`.

- `simulation/` and `game/`: thorough coverage, including board edges and corners.
- `features/`: behavior of the controls, with a simulated DOM.
- Canvas drawing: automated state-to-render tests where the environment supports them, plus a browser check. There are no end-to-end browser tests for now.

The [MVP acceptance criteria](mvp-acceptance-criteria.md) define what each change must verify.

## Decisions

- [ADR-0001](decisions/adr/ADR-0001-use-typescript-vite-and-canvas-for-the-web-application.md): TypeScript, Vite, and Canvas, with the simulation independent of rendering.
- [ADR-0002](decisions/adr/ADR-0002-organize-code-as-a-shared-core-with-isolated-features.md): this structure, a shared core with isolated features.
- [DDR-0001](decisions/ddr/DDR-0001-treat-cells-beyond-the-finite-board-as-dead.md): finite board with a dead exterior.

Product values that are still undecided are listed under [open product parameters](mvp-acceptance-criteria.md#open-product-parameters). Whether reset pauses the game is also open.
