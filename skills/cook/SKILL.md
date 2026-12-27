---
name: cook
description: >-
  xQc-style iterative build loop: rotify the idea to its core loop, ship small runnable slices
  with bones before polish, checkpoint before bold changes, revert cleanly if worse, and cut
  overcooking immediately. Use when prototyping, building fast, or when the user says 'let me cook',
  'lock in', 'overcooking', or 'bones first'. Skip for isolated one-line fixes.
---

# Cook

> "Let me cook now. Execution is everything here."

Turn rapid, raw ideas into working builds in small visible steps. Execute the technical work yourself; never hand chores back to the user.

Read [references/anti-overcook.md](./references/anti-overcook.md) for revert triggers, xQc cook cues, and scope-trim checks.

## Steps

1. **Rotify:** Compress the idea to a one-sentence core loop, pick the smallest runnable first slice, and park everything else on a `later` list.
2. **Bones First:** Nail working data flow, structure, and feel before styling, abstractions, or micro-optimizations. Apply numeric tweaks literally.
3. **Try, Verify, Revert:** Checkpoint via git before bold changes, prove the build runs yourself, and revert cleanly if worse instead of layering broken patches.
4. **Don't Overcook:** Delete unasked wrappers, extra flags, and speculative edits before reporting done.

## Output

Lead with: one-sentence core loop, active slice shipped, exact verification proof, and parked `later` list.
