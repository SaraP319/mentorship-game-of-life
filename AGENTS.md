# Repository instructions

## Language

Use English as the default language for all documentation and code in this repository: identifiers, comments, commit messages, and Markdown files (README, ADRs, DDRs, and any other docs). Only deviate from English when a task explicitly requires another language.

## Project context

See [README.md](README.md) for the project context and game rules. Before
implementing a change, read the ADR and DDR indexes and the relevant accepted
records:

- [ADR index](docs/decisions/adr/index.md)
- [DDR index](docs/decisions/ddr/index.md)

Accepted decisions are authoritative when the README or a task leaves a detail
unspecified. Do not treat silence in the README as permission to choose a
behavior that conflicts with an accepted decision. If a task requests a
conflicting behavior, do not implement that conflict without explicit user
authorization to change the decision.

The documented MVP scope and its acceptance criteria are in
[docs/mvp-acceptance-criteria.md](docs/mvp-acceptance-criteria.md).

## Technology direction

- Use TypeScript, Vite, and HTML Canvas for the web application.
- Keep the simulation as DOM- and rendering-independent TypeScript logic. To compute a generation, read the entire previous generation's state before producing the new state.
- Use Canvas to render the grid; keep the automaton's rules out of the drawing layer.
- Follow [DDR-0001](docs/decisions/ddr/DDR-0001-treat-cells-beyond-the-finite-board-as-dead.md): the board is finite and rectangular, positions beyond its edges are dead, and opposite edges do not wrap or connect.
- Follow [ADR-0001](docs/decisions/adr/ADR-0001-use-typescript-vite-and-canvas-for-the-web-application.md) for the selected application architecture and simulation/rendering boundary.
- Read [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) before adding, moving, or importing code in `src/`, and before splitting work into parallel branches: it defines the module boundaries and where each change belongs.
- Preserve existing dependencies and conventions. Add tools or features only when the requirements justify it.

## Guardrails

Follow the `project-guardrails` skill before committing: it names the commit
message rules, the language rule, and the decision-record draft rule, and
describes how they are enforced.
