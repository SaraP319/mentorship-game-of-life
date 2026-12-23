# Repository instructions

## Language

Write all code and documentation in English, including comments and commit messages, unless a task explicitly requires another language.

## What to read

- [README.md](README.md): project context and game rules.
- [CONTRIBUTING.md](CONTRIBUTING.md): development setup, before installing dependencies or running project commands.
- [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md): read before adding, moving, or importing code in `src/`, and before splitting work into parallel branches.
- [ADR index](docs/decisions/adr/index.md) and [DDR index](docs/decisions/ddr/index.md): read before implementing a change, then open the records relevant to it.

## Working rules

- Accepted decisions are authoritative when the README or a task leaves a detail unspecified. If a task conflicts with one, do not implement the conflict without explicit user authorization to change the decision.
- When neither the task nor an accepted decision defines a product value or behavior you need, ask the user instead of choosing one.
- Change decision records and their indexes only through the `decision-records` skill.
- Preserve existing dependencies and conventions. Add tools or features only when the requirements justify it.
- Before committing, follow the `project-guardrails` skill.

## Definition of Done

A task is done when:

- Everything the task asked for is done, and its acceptance criteria are met.
- Changed behavior has automated tests, and the relevant tests pass.
- The configured format, lint, type-check, and build commands that apply to the change pass.
- UI changes have been checked in a browser, at the viewport sizes you report.
- The documentation reflects the change, including a new ADR or DDR when the `decision-records` skill calls for one.
- The documentation as a whole is consistent and free of duplicates: each fact lives in one place, other documents link to it, and the links work. Report which sources you checked and any inconsistency you could not resolve.
- Changes that could affect decision records pass decision-record validation.
- The pre-commit hook passes (see the `project-guardrails` skill).

In the final report, list the commands and checks you ran with their results, any check you could not run and why, and any unresolved decision or blocker.
