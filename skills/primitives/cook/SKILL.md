---
name: cook
description: "Use when prototyping, vibe-coding fast, starting a new feature, or when the user says let me cook, cook it, lock in, rotify, bones first, overcooking, undercooked, keep the mistake, or if it sucks revert it. Ships tiny working slices fast."
---

> "Let me cook now. Execution is everything here."

Shrink the idea to its core loop, ship a runnable bones-first slice, checkpoint before bold tries, revert cleanly if worse, and cut overcooking immediately.

## Goal

Turn rapid, raw ideas into working builds in small visible steps without drowning in premature abstractions or endless patching. Execute the technical work yourself and prove every slice runs before moving on.

## Workflow

1. **Rotify:** State the core loop in one sentence, name the smallest playable or runnable first slice, and park every extra idea on a `later` list.
2. **Bones first:** Build working data flow, structure, and layout zone by zone before polish, styling, or speculative abstractions. Apply numeric tweaks literally.
3. **Checkpoint, try, revert:** Create a clean git checkpoint before bold changes, run and verify something working right away, and revert cleanly if an attempt is worse instead of layering broken patches.
4. **Respond to cues:**
   - `let me cook` / `let him cook`: capture full intent first; do not interrupt productive momentum.
   - `lock in`: focus on one single target until it lands cleanly.
   - `overcooking`: cut unasked abstractions, wrappers, and extra flags immediately.
   - `undercooked`: scrap the weak approach and redo from scratch instead of micro-patching.
   - `keep the mistake`: preserve the happy accident and build on it.
5. **Trim:** Delete unused helpers, unasked options, and speculative edits before reporting done.

## Rules

- Latest user direction always overrides earlier ones.
- Run and verify the build or feature yourself before claiming it works; label anything unverified explicitly.
- Never hand technical chores back to the user that you can execute directly.
- Cut scope before adding complexity; never pad a working first slice with unrequested future-proofing.

## Verification

Before reporting done, confirm:

1. The reply leads with the one-sentence core loop, active slice shipped, parked `later` list, and how to run or verify what just landed.
2. The build or test ran directly and its real output was observed.
3. Unasked abstractions and dead code were trimmed.
