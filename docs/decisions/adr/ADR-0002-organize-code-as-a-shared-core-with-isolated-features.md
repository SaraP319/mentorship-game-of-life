---
type: "ADR"
title: "Organize code as a shared core with isolated features"
summary: "Build a small pure simulation and a single game store as the shared core, put each feature in its own isolated folder on top, and enforce the import boundaries with ESLint."
supersedes: []
related: ["ADR-0001","DDR-0001"]
id: "ADR-0002"
date: "2026-12-16"
status: "accepted"
superseded-by: []
approval: "Explicit user approval ('Apruebo el ADR') in the Claude Code architecture grilling session, 2026-12-16"
content-sha256: "9193fe3c2d8ab328c2d10252eba469cd748c5c306adf37e36fe9c37f6eaad75b"
retirement-reason: ""
retirement-approval: ""
---

# ADR-0002: Organize code as a shared core with isolated features

## Context

ADR-0001 selects TypeScript, Vite, and Canvas and separates the simulation from rendering, but it leaves module organization open. No application code exists yet.

Two goals drive the organization. The code must be readable by someone in a mentoring context who opens the repository for the first time. It must also let people and coding agents build two to four features at the same time on separate branches. Agents working in parallel do not warn each other about overlapping changes, so boundaries must be visible in the folders and checked automatically.

The initial features all act on the same board: drawing, cell editing, playback, random generation, and reset. Moderate growth is expected, but no later feature has been chosen.

## Decision

Organize `src/` into four areas with dependencies in one direction:

| Area | Responsibility | May import from |
| --- | --- | --- |
| `simulation/` | Board and generation rules, as pure functions over immutable data | nothing |
| `game/` | The single store: board, running state, speed, and the named operations that change them | `simulation/` |
| `features/<name>/` | One user-facing capability, with its UI, styles, and tests | `game/`, `simulation/` |
| `app/` | Composition: mounts every feature explicitly | all areas |

The following constraints apply:

- A feature never imports from another feature. Features coordinate through `game/`.
- Each area and each feature exposes only its `index.ts`; its other files are private.
- Each feature exports a mount function that receives its container and the game, and returns a function that unmounts it. Controls use native DOM, without a UI framework.
- Shared state changes only through operations of `game/`. State that matters to a single feature stays in that feature.
- The board is immutable and its internal format is hidden behind functions of `simulation/`. Computing a generation returns a new board.
- `game/` holds whether the game is running and its speed. The playback feature owns the timer and asks `game/` to advance.
- Drawing the board and editing its cells form a single feature, because both depend on the mapping between Canvas and board coordinates.
- ESLint enforces the import direction, the feature isolation, and the `index.ts` entry points, in the pre-commit hook and in CI.
- Changes to `simulation/` or `game/` are merged into `main` separately, before the feature that needs them.

## Alternatives

- **Layers as the main axis (`domain/`, `application/`, `ui/`):** Familiar and explicit about dependencies. Every feature touches every layer, so parallel branches collide and one capability is spread across folders.
- **Independent features without a shared core:** Gives the strongest isolation. The rules and the board have no natural owner, so features would duplicate them or import from each other.
- **Features that own their state and communicate through an event bus:** Decouples features at the code level. The flow of a change is spread across publishers and subscribers, which makes it hard for a newcomer to find what can modify the board.
- **A mutable board with two swapped buffers:** Avoids allocating a board per generation. It allows one module to modify a board that another is reading.
- **Packages in a monorepo:** Enforces boundaries through package resolution, with tooling overhead that the size of this project does not justify.
- **Boundaries by convention only:** Needs no tooling, but erodes unnoticed when several branches progress in parallel.

## Consequences

- Once the core exists, features can be built in parallel and normally meet only in the mount lines of `app/`.
- Reading the operations of `game/` is enough to know what can change shared state.
- The simulation and the store can be tested without a browser or timers.
- The core must be built first, in sequence, before parallel feature work starts.
- `simulation/` and `game/` are shared by everyone. They must stay small, because each change to them can affect every feature and requires a separate merge.
- The mount function is a project convention that contributors must learn, and each feature must update its own DOM.
- Creating a board per generation has an allocation cost. Hiding the board format allows optimizing it later without changing features.
- ESLint, its boundary rules, and a CI workflow have to be added; the repository has none of them yet. The pre-commit hook can be bypassed, so CI is the effective guarantee.
- ESLint checks only the import rules. The state ownership, mount, and merge-order rules depend on review.
- Later features, board dimensions, random density, speed range, and the exact meaning of reset remain open.

## Eligibility

### Cost of reversal

Once features exist, changing the main axis or the state ownership requires moving every module, rewriting how features connect to the store and to `app/`, and updating their tests and the ESLint rules. Branches in progress would conflict with that move.

### Surprise without context

A contributor could reasonably import a helper from a neighboring feature, keep the running state next to the timer, or split drawing and editing into two features. Without this record, the rules against those choices would look arbitrary.

### Trade-off

The decision favors parallel work and a readable flow of changes over minimal ceremony. It sacrifices the freedom to share code directly between features, adds a separate merge for core changes, and replaces a UI framework's conventions with one of its own.
