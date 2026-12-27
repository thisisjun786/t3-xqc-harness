---
name: multiview
description: "Use when checking whether the current direction suffers from session tunnel vision, or when a decision needs fresh unframed perspectives. Strips session framing, fans out 2 to 5 read-only T3 delegates, and reports divergence first without treating agreement as proof."
---

Strip session framing, fan out fresh independent reads via T3 `delegate_task`, and report where they diverge first.

## Goal

Surface framing blind spots before committing deeper effort. Divergence is the real signal; convergence is reassurance only and never proves correctness. Optionally supports a macro re-read (boundary, higher purpose, stakeholders, time horizon) when asked to zoom out on a decision.

## Workflow

1. **Name the current direction:** State the choice or path the session is leaning toward.
2. **Strip the bait:** Restate the underlying problem using only its real goal, hard constraints, and verified facts. Remove the session's examples, suggested answer, preferred naming, and leading framing.
3. **Fan out fresh reads:** Launch 2 to 5 (default 3) read-only `delegate_task` subagents (`role: "research"`, `isolation: "shared"`) with only the stripped problem statement.
4. **Classify verbatim reads** against the current direction without nudging them back:
   - `divergent-incompatible`: challenges a load-bearing premise of the current direction.
   - `divergent-compatible`: adds a useful angle or reframing without breaking the direction.
   - `convergent`: independently lands near the current direction.
5. **Cluster by root:** Group divergences sharing one root cause into one finding with verbatim quotes beneath it. Report `divergent-incompatible` first, then `divergent-compatible`, then `convergent` (labeled reassurance only).
6. **Macro zoom-out (when asked to zoom out):** Examine problem boundary, higher purpose, stakeholders, time horizon, session-assumed constraints vs fixed constraints, new options unlocked by moving the boundary, and the cheapest next observation to confirm or break each expansion (`assumes X; at this scale X fails, changing Y`).

## Rules

- Divergence first: the strongest `divergent-incompatible` root is always the lead output.
- Never use majority vote, averaging, or consensus wording to declare a direction "proved" or "validated".
- Read-only and advisory: never mutate files or silently adopt an alternative; return control to the caller.
- Never leak the session's preferred answer into the stripped prompt.

## Verification

Before replying, confirm:

1. The fan-out prompt stripped session bait while keeping real constraints intact.
2. Every read was classified cleanly, clustered by root, and reported with `divergent-incompatible` first.
3. Convergence was labeled reassurance only, never proof, and no files were edited.
