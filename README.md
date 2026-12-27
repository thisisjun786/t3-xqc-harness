# t3-xqc-harness

A lightweight, always-on prompt harness and 4-skill playbook pack for **T3 Code** cross-provider multi-agent orchestration.

Instead of forcing you to memorize slash commands or model names on every turn, this setup splits responsibilities cleanly:

1. **Always-On Global Rules (`rules/AGENTS.md`)** — Core behavioral principles loaded on every turn: intent-first decoding, bones-before-polish execution, autonomous delegation & live worker steering, and zero-excuse critique absorption.
2. **4 Lean On-Demand Playbooks (`skills/`)** — Loaded by the agent only when a phase actually needs them, keeping baseline context small and avoiding trigger collisions.

## Architecture

```text
User (raw intent, no magic keywords needed)
  │
  ▼
Always-On Global Rules (AGENTS.md / CLAUDE.md / work-guidelines.mdc)
  ├─ Trivial 1–2 line edit or question ──▶ handle directly
  └─ Non-trivial work ──▶ Orchestrator (e.g. Gemini Neon) loads playbooks on demand:
       ├─ t3-swarm-playbook
       │    ├─ Scout:           claudeAgent / claude-haiku-5-5
       │    ├─ Parallel Swarm:  codex / gpt-6-luna + antigravity / gemini-helium (xhigh)
       │    ├─ Large Features:  claudeAgent / claude-opus-5-6 (worktree)
       │    ├─ Pinpoint & QA:   codex / gpt-6.3-astra (xhigh–max)
       │    └─ Live Steering:   t3_thread_read(view:"activity") -> steer / task_cancel
       ├─ cook-mode         (core loop first, anti-overcooking, clean revert)
       ├─ good-cop-bad-cop  (numbered variants, blunt verdicts, rule generalization)
       └─ translator        (decode rough/colloquial intent into sharp specs)
```

## Included Skills (4)

| Skill | Purpose |
| :--- | :--- |
| [`t3-swarm-playbook`](skills/t3-swarm-playbook/SKILL.md) | T3 Code `delegate_task` routing, `worktree` isolation, worker contracts, live `activity` supervision (`steer`/`cancel`), and Astra blind review convergence (max 2 rounds). |
| [`cook-mode`](skills/cook-mode/SKILL.md) | Iterative prototyping loop: shrink to the core loop, build bones before polish, checkpoint before bold refactors, revert cleanly if worse, and trim unrequested complexity. |
| [`good-cop-bad-cop`](skills/good-cop-bad-cop/SKILL.md) | Blunt review loop: line up variants cleanly, apply `keep`/`tweak`/`redo`/`kill` verdicts with zero defensiveness, redo misses from a fresh angle, and generalize critiques into lasting rules. |
| [`translator`](skills/translator/SKILL.md) | Decode messy, colloquial, or symptom-based prompts into precise domain terminology and checkable acceptance criteria without interrogating the user. |

## Install

### 1. Install the 4 skills across local agent runtimes

```bash
git clone https://github.com/thisisjun786/t3-xqc-harness.git
cd t3-xqc-harness
./install.sh
```

By default, `install.sh` copies the 4 skills to:
- `~/.gemini/config/skills/` (Antigravity)
- `~/.claude/skills/` (Claude Code)
- `~/.codex/skills/` (Codex)
- `~/.agents/skills/` (Shared / Grok Build)
- `~/.cursor/skills/` (Cursor, if the directory exists)

Useful flags:
```bash
./install.sh --dry-run     # Preview changes
./install.sh --uninstall   # Remove the 4 skills
```

### 2. Add the always-on rules

Append or merge [`rules/AGENTS.md`](rules/AGENTS.md) into your global rule files so the orchestrator applies these behaviors automatically without manual trigger words:

- Antigravity: `~/.gemini/config/AGENTS.md`
- Claude Code: `~/.claude/CLAUDE.md`
- Codex: `~/.codex/AGENTS.md`
- Cursor / Grok Build: `~/.cursor/rules/work-guidelines.mdc` (with `alwaysApply: true`)

Start a new T3 Code thread afterward so your runtimes pick up the updated rules and skills.

## Validate

```bash
python3 scripts/validate.py
bash -n install.sh
./install.sh --dry-run
```

## Acknowledgements

`cook-mode`, `good-cop-bad-cop`, and `translator` are adapted from the MIT-licensed [`lucifertrj/xqcstack`](https://github.com/lucifertrj/xqcstack) skill collection and refactored for intent-driven, always-on T3 Code orchestration.

## License

[MIT](LICENSE)
