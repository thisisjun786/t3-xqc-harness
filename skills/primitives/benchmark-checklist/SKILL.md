---
name: benchmark-checklist
description: "Use when running a benchmark, comparing performance options, or reporting a measured speedup or regression. Vets the limiter, tuning, physical limits, errors, repeatability, end-to-end relevance, and proof that the work actually executed before you act on a number."
---

Vet every performance measurement across seven evidence-backed checks before reporting or acting on a number.

## Goal

Prevent bogus speedups, untuned comparisons, noisy single runs, and dead-code benchmarks from distorting PRs, regression claims, optimization loops, or library/config choices. Answer every check with run evidence rather than code intuition.

## Workflow

1. **Prep before running:**
   - Write down the exact claim in shippable words (for example, "export is 30% faster at p50 on the 60k-row dataset"); the seven checks test that sentence.
   - Read the measurement script end to end and note what it times, counts, and ignores.
   - Check host load and CPU count (`uptime`, and `sysctl -n hw.ncpu` on macOS or `nproc` on Linux). If busy, identify what is running; if you cannot stop it, interleave sides so both experience the same noise and note the noise in the report.
   - For bulk LLM benchmarks or batch evaluations (paid, daily-credit, and subscription models alike), run a tiny 3-5 item pilot first to measure tokens/cost per item, disclose the exact 1-line run config before full launch (`model, route/gateway, max_tokens, safety cap, concurrency, comparator`), and keep a sensible default safety cap (lift the cap to full-power only when the user explicitly asks). For long runs, report concise 1-line progress updates around 25%, 50%, and 75% (`done/total, interim score, ETA`).
   - For a quick ballpark requested by the user, one run is acceptable, still checking items 4 and 7 below, explicitly noting it is a single run, and skipping the rest unless the result looks suspicious. A choice between options is never a ballpark.
2. **Run all seven vetting checks:**
   1. **Why not double? (Limiter):** Name the limiter from a separate unreported profiling run (profilers/tracers perturb timing). Inspect CPU per process (`top`, `pidstat`), runtime profilers (`node --cpu-prof`, `py-spy`, `perf`, or macOS `sample`), I/O wait, and syscall counts (`strace -c` on Linux), then map the hot spot to source. Watch the load generator too: if it saturates first, you measured the load generator. If a change did not move the number, find the limiter before calling it useless.
   2. **Was it tuned?** Run every side as production runs it: release builds, production flags and env, batching/transactions, connection pools, realistic cache warmth, and matching versions and data. Leaving one side on defaults compares configurations, not implementations. If the limiter is a setting (commit per row, debug build, missing index), tune it and re-measure before picking a winner. If you cannot tune it, do not pick a winner from that run; narrowing an adoption choice to "as it ships today" does not fix it because callers adopt the option, not today's defaults.
   3. **Did it break limits?** Do the arithmetic: bytes/s vs disk and network bandwidth, ops/s times cost/op vs core count, and saved time vs the time spent in the changed piece (removing a 10% piece yields at most about 11% speedup). A result past a physical or arithmetic ceiling measured something else (cache hit, no-op, or bug).
   4. **Did it error?** Count failures and non-success responses, and verify outputs are correct, not just present. Rejections are often artificially fast; timeouts and retries are artificially slow. In execute mode (`fg`), add error counting to the script if missing; in read-only mode (`fc`/`fw`), flag missing error counting as an `inconclusive` gap without editing files.
   5. **Does it reproduce?** Run each side at least 5 times, alternating (`A, B, A, B, ...`) so warmup, lazy init, caches, and drift favor neither. Report median and range. A gap smaller than run-to-run variation is `no measurable difference`. For close calls, use a rank-sum test or harness statistics.
   6. **Does it matter?** Pair any microbenchmark with the end-to-end path a user waits on, using realistic data sizes and concurrency, and report the micro result as a share of the whole (a 1% helper caps end-to-end speedup at 1%).
   7. **Did it even happen?** Confirm real work executed inside the timed region: request reached server, rows written, bytes read, and result consumed. Lazy code (uniterated generators, unawaited promises, dead-code elimination by the JIT) and timeouts produce numbers for work that never ran.
3. **Report the verdict:**
   - Lead with the evaluation class (`official public benchmark (%)`, `internal synthetic diagnostic`, or `speed microbenchmark`), exact sample size, and comparator alongside the verdict (`faster`, `slower`, `no measurable difference`, or `inconclusive`) so synthetic smoke checks are never mistaken for official benchmark scores.
   - Give the metric with its unit, run count, range, and named limiter (for example, "p50 41 ms to 33 ms, median of 7 runs per side, range 32 to 35 ms after, bound by JSON parsing on one core").
   - Call the verdict `inconclusive` whenever a claimed difference lacks a named limiter, a side ran untuned, or checks 4 or 7 could not be verified, and name the gap.
   - Keep a PR title and headline summary to one primary **realistic-scale end-to-end metric with absolute times** (never headline isolated in-memory or no-op micro-multipliers as full-system speedups; place micro details in the PR body), commit the reproducible benchmark script/command instead of leaving it in `/tmp`, and re-measure on the final rebased/merged head.
   - For perf investigations, vet the baseline before planning from it; for hillclimb harnesses, vet the harness before freezing it so error and work counts run automatically on every keep or revert.

## Rules

- Never pick a winner from an untuned run or treat a single-run ballpark as an option comparison.
- Never report numbers from an instrumented/profiling run as the benchmark headline.
- Never headline isolated in-memory micro-multipliers in PR titles as full-system speedups, never leave the benchmark harness uncommitted in `/tmp`, and never claim a speedup without re-measuring on the final head.
- Never omit error counts, correctness verification, or proof that timed work actually executed.
- Respect read-only callers (`fc`, `fw`): never edit benchmark scripts or repo files during a read-only audit; report missing instrumentation as a gap.
- Answer every check from measured run evidence, not guesswork from reading source.

## Verification

Before publishing a performance claim, confirm:

1. All seven checks have run-backed answers (or items 4 and 7 only for an explicitly labeled single-run ballpark).
2. Alternating repeat runs (>= 5 per side) produced median and range, and any gap smaller than noise is reported as `no measurable difference`.
3. Verdict is `inconclusive` if the limiter, tuning parity, error count, or work execution remains unverified.
