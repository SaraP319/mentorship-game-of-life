# MVP Scope, Acceptance Criteria, and Definition of Done

## Scope basis

The MVP scope documented in accepted ADR-0001 is a minimal, responsive browser
experience with direct cell editing, random board generation, and controls to
play, pause, step, reset, and adjust simulation speed. The README defines the
Game of Life rules. Accepted ADR-0001 and DDR-0001 define the technology and
board-boundary decisions; consult the [ADR index](./decisions/adr/index.md) and
[DDR index](./decisions/ddr/index.md) before implementation.

This document makes that existing scope verifiable. It does not approve
additional features or choose values and interaction details that remain open.

## MVP acceptance criteria

| ID | Criterion | Verification |
| --- | --- | --- |
| AC-1 | Each generation applies the README's four rules to all cells using the complete previous generation, including diagonal neighbors. | Automated simulation tests cover underpopulation, survival, overpopulation, reproduction, diagonals, and synchronous updates. |
| AC-2 | The board is finite and rectangular. Positions outside the board contribute zero live neighbors; opposite edges are not connected. | Automated tests cover edges and corners and prove that the simulation does not wrap. |
| AC-3 | The Canvas display represents the current cell state and updates when that state changes. | Automated tests cover state-to-render integration where supported; the agent reports a browser check of the rendered board. |
| AC-4 | A user can directly edit individual cells on the board. | The agent reports a browser check that editing a cell changes its state and the displayed result. |
| AC-5 | A user can generate a random board using the density selected for the product. | Automated tests use controlled random input to verify the configured density behavior; the agent reports a browser check. The density is not selected by this document. |
| AC-6 | The user can play, pause, advance exactly one generation with step, reset the board, and adjust simulation speed. | Automated tests cover each control's behavior, including that step advances one generation and does not start continuous play. The agent reports a browser check. Reset target and speed limits must be specified before their exact outcomes can be accepted. |
| AC-7 | The experience is responsive at the supported viewport sizes selected for the product. | The agent reports browser checks at the agreed viewport sizes. The viewport set and any numeric breakpoints are not selected by this document. |

For any criterion whose exact value or behavior depends on an open item below,
verify only the behavior already defined and leave value-specific acceptance
pending until the user supplies that requirement. Do not invent a default.

## Definition of Done

Apply this Definition of Done to each task contributing to the MVP. A task is
not done while an applicable acceptance criterion is unmet or an unresolved
decision is being silently assumed.

### Automatically verifiable

- Relevant automated tests pass, including tests for changed behavior.
- For simulation changes, tests cover the affected Conway rules and the
  finite-board boundary semantics in DDR-0001.
- Run the repository's configured formatting, lint, type-check, and build
  commands that apply to the change; report failures explicitly. Do not add
  tooling solely to satisfy this list.
- Documentation changes pass applicable Markdown/link checks. Run decision
  record validation when work could affect decision records, indexes, or their
  state; do not edit accepted records or generated indexes outside the
  authorized decision-record workflow.

### Agent-reported checks

- Report the exact validation commands run and their outcomes.
- For every documentation change, cross-check the changed statements against
  the README, applicable accepted decisions, agent instructions, and related
  documentation. Resolve inconsistencies or report them as blockers, and name
  the sources checked and the result.
- Report manual browser checks relevant to the change, including the tested
  viewport sizes for responsive UI work.
- For Canvas cell editing, report the deliberate accessibility approach for
  the canvas interaction and surrounding controls, as required by ADR-0001's
  consequences.
- Identify checks that could not be run and explain why; do not imply they
  passed.
- List unresolved decisions or blockers and state whether any acceptance
  criterion remains pending because of them.

## Open product parameters

The following items are not decided by the README or accepted records. Do not
choose them without user direction:

- Board dimensions, including rows and columns; user-facing resizing behavior
  is also unspecified.
- Random board density.
- Simulation speed range and the values or increments exposed by its control.
- Supported responsive viewport sizes and any numeric layout breakpoints.
- Reset target state and any other control details not determined by the
  documented actions.
- The specific direct-edit interaction method.

Resolve an item only when the task depends on it. If necessary, ask the user
before fixing its value or behavior. These open parameters do not authorize
new features or changes to accepted decisions.
