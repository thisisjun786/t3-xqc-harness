# t3-xqc-harness Authoring Guide

This repository pairs four cognitive entry doors (`fw`, `fu`, `fg`, `fc`, each supporting `sw` parallel swarm and `vs` opt-in blind arena suffixes) with 34 shared, door-agnostic primitives adapted from `xqcstack`, `paperthin`, and Lauren Tan's `pstack` for T3 Code.

## Layout

```text
skills/
├── doors/        4 cognitive entry points (fw, fu, fg, fc)
└── primitives/   34 shared skills callable by any door in a DAG (including devkit with 24 principles + 19 playbooks)
```

Every skill directory contains:
- `SKILL.md`
- `agents/openai.yaml`
- Optional `references/` and `scripts/` local to that skill only (never `../` links into another skill).

## SKILL.md Format

```markdown
---
name: <kebab-name>
description: "<quoted single string, <= 800 chars, no angle brackets>"
# disable-model-invocation: true   (only for user-invoked skills)
---

<one line: what the skill does>

## Goal
## Workflow
## Rules
## Verification
```

Rules enforced by `npm run check`:
1. Frontmatter parses safely across YAML 1.1 (Codex) and YAML 1.2 (Claude): always quote `description`, never use `<` or `>`, and use only allowed keys (`name`, `description`, `license`, `allowed-tools`, `metadata`, `disable-model-invocation`).
2. `name` matches the directory name (kebab-case, <= 64 chars) and is unique across all groups.
3. Model-invoked descriptions state when to use the skill within the first 150 characters (`WHEN_WINDOW`).
4. Every skill ships `agents/openai.yaml` with `display_name === name`, `short_description` of 25 to 64 characters, `default_prompt` containing `$<name>`, and `policy.allow_implicit_invocation: false` paired 1:1 with `disable-model-invocation: true`.
5. Every `SKILL.md` contains `## Goal`, `## Workflow`, `## Rules`, and `## Verification`, with no `../` links, no `[TODO:` placeholders, and no em dashes.
6. Calls across `## Workflow` form an acyclic graph and never target a user-invoked skill or an unshipped skill.
7. Skills may depend on externally installed skills declared in frontmatter as `metadata: "requires=<kebab-name>"` (for example `fre` requires REA's `reverse-engineer-anything`). The gate accepts declared external call targets, never undeclared ones; skills still never copy or relative-link another folder, and must degrade gracefully when the dependency is absent.

## Attribution

Keep upstream MIT credits accurate in [NOTICE](./NOTICE). Never strip attribution when adapting upstream skills, principles, playbooks, or scripts.
