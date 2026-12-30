# Playbooks

Match the task to one row, open that file, and copy its steps into the todo list before starting. When two rows fit, pick the one whose deliverable matches what the user asked for. Large or cross-cutting work that fits no row goes to the `figure-it-out` skill.

## Core coding and evaluation

| Task type | Playbook |
|---|---|
| Something is broken and needs a root-caused fix | [bug-fix](./playbooks/bug-fix.md) |
| New behavior or capability | [feature](./playbooks/feature.md) |
| Structure changes, behavior stays the same | [refactoring](./playbooks/refactoring.md) |
| Read-only question, explanation, or recommendation | [investigation](./playbooks/investigation.md) |
| One-off slowness fix tied to a measurement | [perf-issue](./playbooks/perf-issue.md) |
| Sustained improvement of one metric against a target | [hillclimb](./playbooks/hillclimb.md) |
| Blinded comparison of a prompt, skill, or model variant | [eval](./playbooks/eval.md) |
| Throwaway build that settles a design or behavior fork | [prototype](./playbooks/prototype.md) |
| Diagnose a live process that spins, leaks, or glitches | [runtime-forensics](./playbooks/runtime-forensics.md) |
| Diagnose from an existing trace, profile, or heap capture | [trace-forensics](./playbooks/trace-forensics.md) |
| Pixel-exact UI migration or matching | [visual-parity](./playbooks/visual-parity.md) |
| Plan spanning several phases or PRs, no implementation | [multi-phase-plan](./playbooks/multi-phase-plan.md) |

## Run and session control

| Task type | Playbook |
|---|---|
| Finished work needs a PR | [opening-a-pr](./playbooks/opening-a-pr.md) |
| Unattended run driven to an exit condition | [autonomous-run](./playbooks/autonomous-run.md) |
| Resume work from a prior thread or branch | [session-pickup](./playbooks/session-pickup.md) |
| Explicit request to pause and leave a checkpoint | [pause-safely](./playbooks/pause-safely.md) |
| Create or change a skill | [authoring-a-skill](./playbooks/authoring-a-skill.md) |

## PR follow-through

| Task type | Playbook |
|---|---|
| Drive an open PR to merge-ready, or report its status | [babysit](./playbooks/babysit.md) |
| Land a verified PR or stack | [shipping](./playbooks/shipping.md) |

## Shared T3 Code conventions

These hold in every playbook.

- **Delegation.** "Delegate" means `delegate_task`. Use `isolation: "worktree"` for code edits and `isolation: "shared"` for read-only work. A worktree child starts from the parent commit, so commit what it needs first. Pick the model target per the `swarm` skill's routing.
- **Child briefs.** Give the goal, the owned paths, the boundaries, and a checkable done state. A child sees none of the parent's history.
- **Waiting.** Follow a running delegate's `next` and let its result wake the thread. Do not poll it.
- **When you are the delegate.** Own the assigned work directly and do not delegate again unless the brief allows it. Never watch a PR.
- **Ownership.** Review every delegate's diff and write your own summary. A delegate's self-report is not proof.
- **Matching surface (visual inspection mandatory for UI).** Verify where the user meets the change: `preview_*`, `html_render`, `aside-browser`, or a headless browser screenshot for a web page; `device_*` for a mobile app; the real command for a CLI. For any UI, frontend, layout, styling, or visual change, capture real screenshots of the affected states (and desktop + mobile viewports when responsive) and visually inspect the rendered images directly for layout, overlap, clipping, alignment, contrast, and broken states. Never treat build, typecheck, unit tests, HTTP 200, or DOM text assertions alone as visual proof; if rendering or capture is unavailable on the host, explicitly mark visual verification `UNVERIFIED` or delegate capture to a host that can.
- **Skills and principles.** Names such as `architect` or `tdd` are sibling skills. If one is not installed, do that step inline and say so. "The devkit `<name>` principle" is an entry in this skill's principles reference.
