---
name: demock
description: "Use when auditing code, diffs, configs, or deployments for mocks, stubs, fakes, swallowed errors, development defaults, or placeholders on a real path where a success report is false. Runs the bundled scanner and classifies findings honestly."
---

Scan the named real-path scope for test doubles, swallowed failures, development defaults, and placeholders, and report real-dependency or honest-failure fixes.

## Goal

Guarantee that real execution paths actually execute what they claim: success means the work truly happened, and failure surfaces with its real cause. Separate test paths from real entry points, run the bundled scanner (`scripts/scan.mjs`), classify every hit honestly, and never swap one fake for another.

## Workflow

1. **Separate real paths from tests:** Identify test directories and conventions first. Trace real code reached from entry points (CLI, handlers, exports, build outputs); note unreachable code separately as dead code.
2. **Run bundled scanner:** From the repository root, run `node <skill-dir>/scripts/scan.mjs <paths...> [--test-glob <glob>]... [--json]` over source paths (or `--deployed` over served/built static folders). Exit `0` = no candidates, `3` = candidates found, `2`/`4` = fix command/globs and rerun. Treat matches as leads, never automatic verdicts.
3. **Check configs and linters:** Inspect environment configs/manifests to confirm whether fallback defaults (`localhost`, sample secrets, debug flags) are actually reachable on real paths. Run existing repo lint rules for swallowed errors if already configured (install nothing new).
4. **Classify every real-path hit:**
   - **(a) Test double on real path:** dummy, stub, spy, mock, or fake wired into production code.
   - **(b) False success / silent fallback:** `catch` returning empty/`true`/`None`, hidden fallback indistinguishable from real output, reachable dev default, or fail-open auth/spend gate when config is missing.
   - **(c) Placeholder:** `NotImplementedError`, stubbed `TODO` return, or no-op reporting success.
   - **(d) Intended seam (not a defect):** documented visible degradation or explicit runtime DI seam; report apart with evidence.
5. **Propose honest fixes:** For every `(a)`, `(b)`, and `(c)`, propose either wiring the real dependency or failing loudly (fail-closed for gates, startup error naming missing env vars). Stop and report under read-only doors (`fc`); apply fixes only when explicitly approved, starting with a failing test per item.

## Rules

- Stay strictly inside the named scope; leave test doubles inside test files untouched.
- A log followed by a rethrow at a boundary is an honest failure and stays.
- Never replace one fake with another fake.
- Under read-only invocation (`fc`), modify zero files; propose findings and wait for approval.

## Verification

Before replying, confirm:

1. `scripts/scan.mjs` ran cleanly on the named scope (or note why it could not run).
2. Every `(a)`, `(b)`, and `(c)` finding cites exact file/line, real-path reach evidence (or `unverified`), class, and honest fix proposal.
3. No file changed without explicit approval.
