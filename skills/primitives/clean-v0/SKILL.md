---
name: clean-v0
description: "Use when an artifact, doc, rule, or file has grown messy from repeated patches and needs to be refreshed into its cleanest current v0 without changelog traces, stale deltas, or patch residue."
---

Refresh a patched-over artifact so it reads as if it were written cleanly from scratch as v0.

## Goal

Eliminate accumulated patch scars, duplicated process noise, deprecated history, and bolted-on clauses. Leave the artifact lighter, current, and immediately clear to a fresh reader without losing any durable truth or behavior.

## Workflow

1. Identify the target artifact from the request or active work and read it end to end before editing.
2. Check directly related artifacts that must stay aligned.
3. Remove scaffolding residue, stale deltas, deprecated notes, and over-specific history.
4. Fold durable lessons into the exact section where they belonged from day one instead of appending footnotes.
5. Rewrite touched passages cleanly rather than bolting on parenthetical clauses; preserve useful voice and structure.
6. Verify every local link and reference resolves cleanly.
7. Re-read cold as a stranger and cut one more round of residue.

## Rules

- Convert "what changed" into "what is true now" unless the file is explicitly a changelog.
- A pass that finds nothing genuinely improved changes nothing.
- Prefer editing existing sections over creating extra files or parallel copies.
- Report an unsourced claim as an observation; never invent a source or silently delete load-bearing facts.
- Edit safely: verify target paths exist before mutating and preserve UTF-8 encoding.

## Verification

Before reporting done, confirm:

1. A reader with zero prior context sees a clean v0 with no traces of earlier patches.
2. No load-bearing rule, link, or behavior was dropped during cleanup.
3. Report the noise removed and durable truth preserved (or state that no change was needed).
