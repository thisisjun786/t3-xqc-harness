# Invocation and Skill Dependencies

## Invocation Lanes

Every skill under `skills/` is either **model-invoked** (default) or **user-invoked**:

- **Model-invoked (default):** Omit `disable-model-invocation` from `SKILL.md` and omit `policy` from `agents/openai.yaml`. Both the human and other skills (via the Skill tool) can invoke it. Put when to use it within the first 150 characters of `description`.
- **User-invoked (selective):** Use only when a skill must never fire autonomously. Set `disable-model-invocation: true` in `SKILL.md` and `policy.allow_implicit_invocation: false` in `agents/openai.yaml` together. Drop `"Use when"` trigger lists from `description`. No other skill may call a user-invoked skill via the Skill tool.

## Calling Sibling Skills

- Express operative dependencies as an explicit Skill tool call: `Call the Skill tool with "xqc-cook"`.
- Never link across skill folders with relative paths (`../other-skill/...`). Each skill must stay self-contained when installed alone.
- When calling two skills in one step, state two separate calls (`Call the Skill tool twice, for "xqc-demock" and "xqc-mandela"`).
- Never form a call cycle across `## Workflow` sections. Boundary mentions ("do not call X here") belong under `## Rules`, not under `## Workflow`.
- External skill dependencies: an externally installed skill (installed by its own installer, not shipped here) is declared in the caller frontmatter as `metadata: "requires=<kebab-name>"` and called with the normal `Call the Skill tool with "<name>"` phrasing. The gate accepts declared external targets and rejects undeclared ones. The caller must degrade gracefully when the dependency is absent.
- Doors (`fw`, `fu`, `fg`, `fc`) degrade gracefully: if an internal `xqc-*` skill is not installed, skip it and state what was skipped rather than failing.
