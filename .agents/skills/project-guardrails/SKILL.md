---
name: project-guardrails
description: >
  Project-wide guardrails for this repository: pointers to the commit and
  language rules, plus the decision-record draft rule and how both are
  enforced by git hooks.
  TRIGGER when: about to commit, or asked about this repository's guardrails.
---

## Guardrails

This project enforces three rules. Each lives in a single place; this skill
only names them and owns the one rule that has no other home, plus the
mechanical enforcement shared by all of them.

1. **Commit messages** — see the `commit-conventions` skill.
2. **Language** — see the `auto-language-contract` skill.
3. **No unresolved decision-record drafts** — never commit while any file
   remains under the configured decision-records drafts directory (default
   `docs/decisions/drafts`). Resolve each draft first with the
   `decision-records` skill: `accept`, `supersede`, or `retire` it, then
   remove the original draft file (the CLI does not delete it automatically).

## Mechanical enforcement

Rules 1 and 3 are checked by git hooks committed in [`.githooks/`](../../../.githooks),
invoking the scripts bundled in [`scripts/`](scripts):

- `.githooks/pre-commit` runs [`check-no-draft-decisions.mjs`](scripts/check-no-draft-decisions.mjs),
  then `pnpm typecheck`, `pnpm lint`, `pnpm format:check`, and `pnpm test`.
- `.githooks/commit-msg` runs [`check-commit-message.mjs`](scripts/check-commit-message.mjs).

Rule 2 (language) is a reasoning/response rule and has no mechanical check:
a git hook cannot reliably detect the language of a diff or message.

Git does not read hooks from `.githooks/` by default. Each clone must run,
once:

```sh
git config core.hooksPath .githooks
```

This is documented in the development setup section of `CONTRIBUTING.md`. Both hooks can
be bypassed with `git commit --no-verify`; that is git's standard escape
hatch and is not worked around here.

Run the tests with:

```sh
node --test .agents/skills/project-guardrails/tests/project-guardrails.test.mjs
```
