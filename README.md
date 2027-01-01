# t3-xqc-harness

> **Archived — Merged into [`thisisjun786/t3-daedalus`](https://github.com/thisisjun786/t3-daedalus) (Daedalus for T3).** Active development of all 40 agent skills, doors, and primitives now lives in [`thisisjun786/t3-daedalus`](https://github.com/thisisjun786/t3-daedalus). This repository is preserved read-only for historical reference.

Four cognitive entry doors (`fw`, `fu`, `fg`, `fc`, each supporting `sw` parallel swarm and `vs` opt-in blind arena suffixes) routing **35 shared primitives** combining **xQc prompting loops**, **Paperthin verification skills**, and **Lauren Tan's pstack engineering kit** (25 principles + 19 T3-adapted playbooks) in **T3 Code**.

## Architecture

```text
skills/
├── doors/        fw · fu · fg · fc   (4 entry points, supporting sw and vs suffixes)
└── primitives/   35 shared, door-agnostic skills called via the Skill tool (acyclic DAG)
                  └── devkit/references/{principles.md, principles/*.md, playbooks.md, playbooks/*.md}
```

Every skill follows Paperthin's cross-runtime authoring contract enforced by `npm run check`:
- 4-section `SKILL.md` (`Goal`, `Workflow`, `Rules`, `Verification`)
- Paired `agents/openai.yaml` (`display_name`, 25-64 char `short_description`, `$<name>` prompt)
- YAML 1.1/1.2-safe quoted `description`, 150-char `WHEN_WINDOW`, zero angle brackets, zero `../` links, zero em dashes, cycle-checked Skill tool DAG.

## The 4 Doors

| Door | Suffixes | Role | Read-only |
| :--- | :--- | :--- | :---: |
| **[fw](skills/doors/fw/SKILL.md)** | `fwsw`, `fwvs` | Inspect real source and explain how or why plainly | Yes |
| **[fu](skills/doors/fu/SKILL.md)** | `fusw`, `fuvs` | Decode messy slop, sharpen depth, and lock specs | Yes |
| **[fg](skills/doors/fg/SKILL.md)** | `fgsw`, `fgvs` | Cook, apply devkit playbooks, swarm across T3 models, verify delivery | |
| **[fc](skills/doors/fc/SKILL.md)** | `fcsw`, `fcvs` | Verify real artifacts, interrogate with repros, run blunt verdicts | Yes |

## The 35 Shared Primitives (`skills/primitives/`)

Any door calls whichever primitives fit the job:

- **Swarm & Arena:** [`swarm`](skills/primitives/swarm/SKILL.md) (stakes-aware T3 routing: `DeepSeek` standard default swarm, `Luna` light tasks, `Opus`, `Astra`; `fullsend` uncensored refusal fallback), [`fre`](skills/primitives/fre/SKILL.md) (reference reports, design docs, and reimplementations derived from an app, game, binary, or shipped artifact, always on the uncensored lane; depends on the externally installed REA `reverse-engineer-anything` skill), [`arena`](skills/primitives/arena/SKILL.md)
- **Engineering Devkit:** [`devkit`](skills/primitives/devkit/SKILL.md) ([25 principles](skills/primitives/devkit/references/principles.md) + [19 T3 playbooks](skills/primitives/devkit/references/playbooks.md)), [`architect`](skills/primitives/architect/SKILL.md), [`tdd`](skills/primitives/tdd/SKILL.md), [`harden`](skills/primitives/harden/SKILL.md) (10x-100x speedup, safe code deletion, past bug fixes -> property tests, implicit invariant proofs/counterexamples, and replacing enforceable prose with code/types/lints/tests), [`figure-it-out`](skills/primitives/figure-it-out/SKILL.md), [`show-me-your-work`](skills/primitives/show-me-your-work/SKILL.md)
- **Intent, Framing & Scope:** [`decode`](skills/primitives/decode/SKILL.md), [`sharpen`](skills/primitives/sharpen/SKILL.md), [`reframe`](skills/primitives/reframe/SKILL.md), [`readback`](skills/primitives/readback/SKILL.md), [`aim`](skills/primitives/aim/SKILL.md), [`trim`](skills/primitives/trim/SKILL.md)
- **Build, Clean & Learn:** [`cook`](skills/primitives/cook/SKILL.md), [`fullsend`](skills/primitives/fullsend/SKILL.md), [`clean-v0`](skills/primitives/clean-v0/SKILL.md), [`debloat`](skills/primitives/debloat/SKILL.md), [`backprop`](skills/primitives/backprop/SKILL.md)
- **Investigate, Verify & Critique:** [`why`](skills/primitives/why/SKILL.md), [`teach`](skills/primitives/teach/SKILL.md), [`factcheck`](skills/primitives/factcheck/SKILL.md), [`multiview`](skills/primitives/multiview/SKILL.md), [`blast-radius`](skills/primitives/blast-radius/SKILL.md), [`interrogate`](skills/primitives/interrogate/SKILL.md), [`benchmark-checklist`](skills/primitives/benchmark-checklist/SKILL.md), [`verdict`](skills/primitives/verdict/SKILL.md), [`aura`](skills/primitives/aura/SKILL.md), [`narrate`](skills/primitives/narrate/SKILL.md), [`redteam`](skills/primitives/redteam/SKILL.md), [`coldread`](skills/primitives/coldread/SKILL.md), [`demock`](skills/primitives/demock/SKILL.md), [`evalcheck`](skills/primitives/evalcheck/SKILL.md), [`adjudicate`](skills/primitives/adjudicate/SKILL.md)

## Check & Install

```bash
npm run check              # Strict gate across all 39 skills
./install.sh --dry-run     # Preview install across local runtimes
./install.sh               # Install doors + primitives
./install.sh --uninstall   # Remove installed skills
npx rea-agents@latest setup # Install the external REA dependency (reverse-engineer-anything + tools) used by fre
```

### Always-On Global Rules per Runtime

`rules/AGENTS.md` contains the always-on rules template. Install it where each runtime loads global rules:
- **Claude Code:** `~/.claude/CLAUDE.md`
- **Codex:** `~/.codex/AGENTS.md`
- **Antigravity (Gemini):** Must be packaged as a global plugin at `~/.gemini/config/plugins/t3-xqc-harness/{plugin.json,rules/AGENTS.md}` (a standalone `~/.gemini/config/AGENTS.md` is not auto-loaded globally by Antigravity). In T3 Code, also add `{"entries":[{"path":"<HOME>/.gemini/config/plugins"}]}` to `~/.t3/userdata/providers/antigravity/<provider-id>/config/plugins.json` so T3's isolated `--gemini-dir` discovers the global plugin.
- **Cursor / Grok Build:** `~/.cursor/rules/work-guidelines.mdc` (`alwaysApply: true`).

## Credits & License

MIT. Adapted from [`lucifertrj/xqcstack`](https://github.com/lucifertrj/xqcstack) (MIT), [`LilMGenius/paperthin`](https://github.com/LilMGenius/paperthin) (MIT), and Lauren Tan's [`cursor/plugins/pstack`](https://github.com/cursor/plugins/tree/main/pstack) (MIT). The `fre` primitive depends on the externally installed [`morluto/rea`](https://github.com/morluto/rea) skill (MIT, not vendored here). See [NOTICE](./NOTICE) and [LICENSE](./LICENSE).
