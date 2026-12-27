# t3-xqc-harness

Always-on orchestration rules and **4 concise, progressive-disclosure Agent Skills** for **T3 Code** cross-provider multi-agent workflows.

Designed around the Agent Skills 3-tier loading spec:
- **Level 1 (Metadata):** Crisp third-person `name` + `description` with non-overlapping `Use when...` boundaries.
- **Level 2 (`SKILL.md`):** Short, procedural runbooks (<= 40 lines each) with zero filler.
- **Level 3 (`references/*.md`):** Detailed routing tables, contracts, rubrics, and checklists loaded only on demand.

## The 4 Invocable Skills

Call them explicitly when you want a specific mode, or let the always-on rules invoke them automatically:

| Skill | Invoke (Antigravity·Claude / Codex) | Purpose | Reference |
| :--- | :--- | :--- | :--- |
| [`swarm`](skills/swarm/SKILL.md) | `/swarm` (`$swarm`) | Cross-provider parallel delegation (Haiku, Luna, Helium `xhigh`, Opus, Astra), `worktree` isolation, live `activity` steering & `task_cancel`. | [`routing.md`](skills/swarm/references/routing.md) |
| [`cook`](skills/cook/SKILL.md) | `/cook` (`$cook`) | Bones-first prototyping, small runnable slices, git checkpoints, clean reverts, and anti-overcooking trims. | [`anti-overcook.md`](skills/cook/references/anti-overcook.md) |
| [`review`](skills/review/SKILL.md) | `/review` (`$review`) | Blind `gpt-6.3-astra (max)` defect/over-engineering audits + `keep`/`tweak`/`redo`/`kill` verdict loops (max 2 rounds). | [`rubric.md`](skills/review/references/rubric.md) |
| [`spec`](skills/spec/SKILL.md) | `/spec` (`$spec`) | Decode rough/colloquial requests into domain terminology, scope locks, and checkable acceptance criteria. | [`domain-swaps.md`](skills/spec/references/domain-swaps.md) |

## Install

### 1. Install the 4 skills

```bash
git clone https://github.com/thisisjun786/t3-xqc-harness.git
cd t3-xqc-harness
./install.sh
```

Installs to `~/.gemini/config/skills`, `~/.claude/skills`, `~/.codex/skills`, `~/.agents/skills`, and `~/.cursor/skills` (if present).

```bash
./install.sh --dry-run
./install.sh --uninstall
```

### 2. Add always-on rules (optional, recommended)

Merge [`rules/AGENTS.md`](rules/AGENTS.md) into your global rules (`~/.gemini/config/AGENTS.md`, `~/.claude/CLAUDE.md`, `~/.codex/AGENTS.md`, `~/.cursor/rules/work-guidelines.mdc`) so the orchestrator routes and supervises automatically even when you don't call a slash command.

## Validate

```bash
python3 scripts/validate.py
bash -n install.sh
./install.sh --dry-run
```

## Acknowledgements

`cook`, `review`, and `spec` draw inspiration from the MIT-licensed [`lucifertrj/xqcstack`](https://github.com/lucifertrj/xqcstack) workflow concepts, restructured into 4 progressive-disclosure skills tailored for T3 Code.

## License

[MIT](LICENSE)
