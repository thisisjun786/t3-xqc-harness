# t3-xqc-harness

Four cognitive entry doors (`fw`, `fu`, `fg`, `fc`) routing xQc-style prompting loops and Paperthin-grade verification skills in **T3 Code**.

## Design

- **4 Cognitive Doors (`skills/doors/`):** Remember only `fw`, `fu`, `fg`, and `fc`. Each door selects and calls the relevant internal `xqc-*` skills via the Skill tool and degrades gracefully if any sibling is missing.
- **Paperthin Authoring Standard:** Every skill ships a 4-section `SKILL.md` (`Goal`, `Workflow`, `Rules`, `Verification`) plus `agents/openai.yaml`, YAML 1.1/1.2-safe quoted descriptions, 150-character `WHEN_WINDOW` triggers, zero `../` cross-folder links, and cycle-checked Skill tool graphs enforced by `npm run check`.
- **Collision-Free Internal Namespace (`skills/internal/xqc-*`):** Internal skills use the `xqc-` prefix so they coexist cleanly alongside upstream `paperthin` or `xqcstack`.

## The 4 Doors

| Door | Role | Read-only | Routes To (`skills/internal/`) |
| :--- | :--- | :---: | :--- |
| **[fw](skills/doors/fw/SKILL.md)** | Inspect real source and explain how or why plainly | Yes | `xqc-factchk`, `xqc-macrothink` |
| **[fu](skills/doors/fu/SKILL.md)** | Decode messy slop into domain terms and locked specs | Yes | `xqc-aim`, `xqc-slop-decode`, `xqc-readback`, `xqc-cut-scope` |
| **[fg](skills/doors/fg/SKILL.md)** | Cook, swarm across T3 models, and verify delivery | | `xqc-cook`, `xqc-swarm`, `xqc-fullsend`, `xqc-re0`, `xqc-debloat`, `xqc-backprop` |
| **[fc](skills/doors/fc/SKILL.md)** | Verify real artifacts, run blind reviews and verdicts | Yes | `xqc-verdict`, `xqc-aura`, `xqc-narrate`, `xqc-hate`, `xqc-fresh-eyes`, `xqc-demock`, `xqc-mandela`, `xqc-multithink` |

## Check & Install

```bash
npm run check            # Strict gate: YAML 1.1/1.2, openai.yaml, 4 sections, links, cycles
./install.sh --dry-run   # Preview installation across local agent runtimes
./install.sh             # Install doors + internal skills
./install.sh --uninstall # Remove installed skills
```

## Credits & License

MIT. Adapted from and inspired by [`lucifertrj/xqcstack`](https://github.com/lucifertrj/xqcstack) (MIT) and [`LilMGenius/paperthin`](https://github.com/LilMGenius/paperthin) (MIT). See [NOTICE](./NOTICE) and [LICENSE](./LICENSE).
