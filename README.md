# t3-xqc-harness

Four cognitive entry doors (`fw`, `fu`, `fg`, `fc`, each supporting `sw` parallel swarm and `vs` opt-in blind arena suffixes) routing 21 shared xQc-style and Paperthin-grade primitive skills in **T3 Code**.

## Architecture

```text
skills/
├── doors/        fw · fu · fg · fc   (4 entry points, supporting sw and vs suffixes)
└── primitives/   21 shared, door-agnostic skills called via the Skill tool (acyclic DAG)
```

Every skill follows Paperthin's cross-runtime authoring contract enforced by `npm run check`:
- 4-section `SKILL.md` (`Goal`, `Workflow`, `Rules`, `Verification`)
- Paired `agents/openai.yaml` (`display_name`, 25-64 char `short_description`, `$<name>` prompt)
- YAML 1.1/1.2-safe quoted `description`, 150-char `WHEN_WINDOW`, zero angle brackets, zero `../` links, zero em dashes, cycle-checked Skill tool DAG.

## The 4 Doors

| Door | Suffixes | Role | Read-only |
| :--- | :--- | :--- | :---: |
| **[fw](skills/doors/fw/SKILL.md)** | `fwsw`, `fwvs` | Inspect real source and explain how or why plainly | Yes |
| **[fu](skills/doors/fu/SKILL.md)** | `fusw`, `fuvs` | Decode messy slop into sharp domain terms and locked specs | Yes |
| **[fg](skills/doors/fg/SKILL.md)** | `fgsw`, `fgvs` | Cook, swarm across T3 models, run bakeoffs, and verify delivery | |
| **[fc](skills/doors/fc/SKILL.md)** | `fcsw`, `fcvs` | Verify real artifacts, run blind reviews and blunt verdicts | Yes |

## The 21 Shared Primitives (`skills/primitives/`)

Any door calls whichever primitives fit the job:

- **Multi-Agent Swarm & Arena:** [`swarm`](skills/primitives/swarm/SKILL.md), [`arena`](skills/primitives/arena/SKILL.md)
- **Intent & Scope:** [`decode`](skills/primitives/decode/SKILL.md), [`readback`](skills/primitives/readback/SKILL.md), [`aim`](skills/primitives/aim/SKILL.md), [`trim`](skills/primitives/trim/SKILL.md)
- **Build, Clean & Learn:** [`cook`](skills/primitives/cook/SKILL.md), [`fullsend`](skills/primitives/fullsend/SKILL.md), [`clean-v0`](skills/primitives/clean-v0/SKILL.md), [`debloat`](skills/primitives/debloat/SKILL.md), [`backprop`](skills/primitives/backprop/SKILL.md)
- **Investigate, Verify & Critique:** [`factcheck`](skills/primitives/factcheck/SKILL.md), [`multiview`](skills/primitives/multiview/SKILL.md), [`verdict`](skills/primitives/verdict/SKILL.md), [`aura`](skills/primitives/aura/SKILL.md), [`narrate`](skills/primitives/narrate/SKILL.md), [`redteam`](skills/primitives/redteam/SKILL.md), [`coldread`](skills/primitives/coldread/SKILL.md), [`demock`](skills/primitives/demock/SKILL.md), [`evalcheck`](skills/primitives/evalcheck/SKILL.md), [`adjudicate`](skills/primitives/adjudicate/SKILL.md)

## Check & Install

```bash
npm run check            # Strict gate across all 25 skills
./install.sh --dry-run   # Preview install across local runtimes
./install.sh             # Install doors + primitives
./install.sh --uninstall # Remove installed skills
```

## Credits & License

MIT. Adapted from [`lucifertrj/xqcstack`](https://github.com/lucifertrj/xqcstack) (MIT) and [`LilMGenius/paperthin`](https://github.com/LilMGenius/paperthin) (MIT). See [NOTICE](./NOTICE) and [LICENSE](./LICENSE).
