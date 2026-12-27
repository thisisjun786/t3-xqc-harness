---
name: adjudicate
description: "Use when weighing already-collected independent reads or reviews from multiple models (such as Astra, Opus, and Neon) on one artifact or question. Classifies findings strictly by cited, verified evidence, never by majority vote, preserving originals."
---

Adjudicate multiple independent reads strictly by verified cited evidence, never by vote count, while preserving every original intact.

## Goal

Combine multi-model reviews or bakeoff evaluations without falling for majority-vote illusions ("3 models agreed so it must be true"). Verify every cited source and reproduction, classify each position solely by surviving evidence, and keep dissenting sourced views visible.

## Workflow

1. **Collect originals:** Receive independent round-0 reads with provenance (model/lens). Do not invent missing reads. When raw files exist on disk, preserve them byte-for-byte with `node <skill-dir>/scripts/segments.mjs pack <report> <round0-file>...` (exit `0` packed).
2. **Extract five-field records:** For each distinct assertion or abstention, record:
   - `source`: exact document/file/command supplying support (a model's assertion alone is never evidence);
   - `location`: exact file/line, passage, or claim;
   - `reproduction`: repeatable read-only command or lookup (mark unavailable/unsafe as missing);
   - `counterevidence`: what could defeat it, what was checked, and any counter-support found;
   - `independence`: external material, re-derivation from target, or assertion only (record model spread as coverage, never weight).
3. **Verify citations read-only:** Inspect each cited location and safe read-only reproduction. Reject citations that do not support the claim and record why.
4. **Classify by the assertion-then-evidence rule (strict order, surviving cited evidence only):**
   1. No position asserted or only `cannot-determine` -> `insufficient`
   2. Asserted with surviving cited support AND surviving cited counter-support -> `contested`
   3. Asserted with surviving cited support and no surviving counter-support -> `supported`
   4. Asserted with no surviving cited support -> `unsupported`
5. **Optional single evidence exchange (max 1 round):** If disputed citations remain, circulate ONLY the disputed citation, location, and reproduction (never another model's prose, confidence, or counts) for one independent check, then reclassify strictly by new evidence.
6. **Emit report:** Present flat final findings with class, five fields, `panel-split` provenance (separate from class), rejected citations, and unresolved questions. If packed with `segments.mjs`, verify with `node <skill-dir>/scripts/segments.mjs verify <report> <report>.index.json <round0-file>...` (require exit `0`).

## Rules

- Read-only: inspect targets and cited evidence; never edit the audited artifact or run mutating commands.
- Majority count, model spread, or agreement NEVER enters class, weight, rank, or tie-breaking.
- A sourced minority stays `supported` against unsourced majority opposition; annotate `panel-split` as provenance only.
- Never claim a finding is true merely because reviewers agreed.

## Verification

Before replying, confirm:

1. Every final finding carries all five fields; incomplete records remain explicit candidates, never `supported`.
2. Reapplying the four-step rule to surviving citations yields the exact reported classes with zero count/majority leakage.
3. If `segments.mjs` was used, `verify` exited `0`, and no audited target files were modified.
