---
name: show-me-your-work
description: "Use when keeping a reviewable TSV decision trail for long-running, multi-phase, or unattended work: logs one row per decision (what, why, evidence, result), audits it against the T3 thread transcript, and runs a cross-provider review before handback."
---

Keep one append-only, single-line TSV decision trail with verifiable evidence pointers and a cross-provider end-of-run review.

## Goal

Give any reviewer who stepped away a compact, trustworthy record of what was decided, why, what concrete evidence proves it, and what outcome occurred, audited against the real T3 thread history and reviewed by a different model provider before handback.

## Workflow

1. **Choose the log location:** Default to an untracked working file (`decisions.tsv` in the work directory, or `.audit/<task-slug>.tsv` when several efforts run concurrently). Commit the log only when the work is ambitious enough that reviewers need the trail in the PR to trust the result.
2. **Initialize or mark run start:** Before appending to an existing log, read its last rows to see whether another T3 thread/run wrote since. One run is one T3 thread conversation (including later turns and compaction summaries); a pickup, replacement agent, or new thread is a new run.
   - Start a fresh log with the exact 6-column header row:

```tsv
ts	phase	decision	why	evidence	result
```

   - When continuing an existing log (or after another run's `start` row), write a first row with phase `start`, naming the `ts` range of prior rows not written by this run and putting this run's T3 thread id in `evidence`. Use phase `start` for nothing else.
3. **Append one row per decision or checkpoint:** Log forks chosen, completed units with verification results, pivots or reverts with their trigger, surfaced blockers, gate fixes, and one row per loop iteration. Skip trivial, self-evident actions. Write plain words a teammate reads at a glance, with single-line cells and pointer-only `evidence` (commit SHA, PR number, `file:line`, artifact/screenshot path, or thread/task id). Use an outcome token for `result` (for example `tests green`, `reverted`, `pixel-diff 0`, `INCONCLUSIVE`, `open`). Append safely using `>>`, stripping tabs/newlines/CR, and prefixing formula-leading cells (`=`, `+`, `-`, `@`) with a single quote:

```bash
log_decision() {
  local logfile="$1"; shift
  local dir; dir="$(dirname "$logfile")"
  [ -n "$dir" ] && [ "$dir" != "." ] && [ ! -d "$dir" ] && mkdir -p "$dir"
  [ ! -s "$logfile" ] && printf 'ts\tphase\tdecision\twhy\tevidence\tresult\n' >> "$logfile"
  local ts; ts="$(date -u +%Y-%m-%dT%H:%M:%SZ)"
  clean() {
    local v; v="$(printf '%s' "$1" | tr '\t\n\r' '   ')"
    case "$v" in =*|+*|-*|@*) printf "'%s" "$v" ;; *) printf '%s' "$v" ;; esac
  }
  printf '%s\t%s\t%s\t%s\t%s\t%s\n' \
    "$ts" "$(clean "$1")" "$(clean "$2")" "$(clean "$3")" "$(clean "$4")" "$(clean "$5")" >> "$logfile"
}
```

   Example entries:

```tsv
ts	phase	decision	why	evidence	result
2026-05-24T09:02:00Z	frame	counted 100 components, roughly 75 hours	needed size before committing to a long run	commit 3a9f1c2	found 5 blockers to resolve
2026-05-24T11:15:00Z	widget	moved widget styles with no behavior change	keep the diff small and behavior identical	commit 7c21e0a, pixel-diff 0	tests green
2026-05-24T12:30:00Z	widget	reverted worker output after blank screenshots	inspected real files instead of trusting summary	worktree reset	reverted, tightened brief
```

4. **Audit the log against the T3 transcript:** Before handing back, inspect this run's history with `t3_thread_read` and walk every row stretch written by this run (from its `start` row, or row 1 if it created the log, to the next `start` row of another run).
   - Confirm every row maps to a real decision or action.
   - Confirm every evidence pointer resolves and proves what the row claims.
   - Append rows for any unlogged fork, pivot, or abandoned approach that shaped the work.
   - If a row is wrong or invented, append a superseding row stating what actually happened with a resolving pointer. Outside stretches are checked only if this run's work proves a row wrong, in which case supersede it.
5. **Run a cross-provider review:** Call `orchestrator_capabilities` once per thread, then dispatch one read-only `delegate_task` (`isolation: "shared"`) on a different provider than the model that performed the work (for example, cross-pair `gpt-6.3-astra`, `claude-opus-5-6`, or `gemini-4-neon`). Self-review is never a substitute. Have the reviewer read the TSV log and this run's `t3_thread_read` history (without redoing the work) and flag:
   - Decisions with weak or missing evidence.
   - Verification steps skipped or claimed without proof.
   - Risky choices in hindsight (premature, scope-creeping, papering over a symptom).
   - Gaps a reviewer would miss on a casual skim.
6. **Hand back with `Attention`:** End the final reply with an `Attention` section whose first line is `reviewed by <model>`, followed by each flag pointing to specific rows or moments. `No flags` is valid; omitting the reviewer model is not. Reviewers can inspect the file directly with `column -s$'\t' -t decisions.tsv` or as a rendered GitHub table.

## Rules

- Append-only: never edit or delete historical rows; supersede mistakes with a new row.
- Never overwrite the log with `>`; always append with `>>` and sanitize tabs, newlines, CR, and spreadsheet formula prefixes (`=`, `+`, `-`, `@`).
- Inspect only this run's thread via `t3_thread_read`; never scan unrelated threads or foreign transcript directories.
- Prefer evidence produced by committed scripts or tests over ad-hoc manual notes.
- Other skills route their trail here rather than inventing parallel log formats or restating these columns.

## Verification

Before finishing, confirm:

1. Every row has exactly 6 tab-separated columns, single-line cells, ISO8601 UTC `ts`, and formula-safe cell prefixes.
2. Every evidence pointer in this run's stretch resolves against the real repo, artifacts, or `t3_thread_read` history.
3. A different-provider `delegate_task` reviewed the trail, and the reply ends with `Attention` leading with `reviewed by <model>`.
