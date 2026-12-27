# Runtime forensics

**You own the diagnosis. Instrument the live process, don't theorize from source.** The deliverable is a cited diagnosis, not a fix.

1. Capture the live signal on the matching surface: a CPU profile for a spinning process, a heap snapshot for a leak, a browser trace for a visual glitch. A real artifact, not a guess.
2. Reduce the artifact to the smoking gun: the function on the hot path, the retainer chain from the leaked object to a GC root, the loop firing without input. Parse large artifacts in a read-only delegate (`delegate_task`, `isolation: "shared"`) given the artifact's absolute path, and keep only the reduced finding in the main thread (the devkit `guard-the-context-window` principle).
3. Prove the mechanism before believing it. Inject instrumentation into the running process through its debugger or inspector protocol, or `preview_evaluate` for a page open in the T3 browser, or hotfix the live code without reloading, to confirm the hypothesis cheaply. Do this only on a process you may disturb. Remove the instrumentation afterwards.
4. Map the finding back to source: file, symbol, the line that allocates or schedules.
5. Keep the throughput checkpoint to one line: `throughput checkpoint: n/a, read-only forensics`.

When the capture already exists and the process is gone, use [trace-forensics](./trace-forensics.md).

**Reply:** the signal captured, the reduced finding, how you proved the mechanism, the source location, artifact paths. No fix unless asked. Hand back to [bug-fix](./bug-fix.md) or [perf-issue](./perf-issue.md) once the cause is known.
