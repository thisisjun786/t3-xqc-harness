# Authoring or modifying a skill

**You own the skill's voice.**

1. **Read the repository's own contract first.** Open its `AGENTS.md` and one neighboring skill. The repository's rules win over the defaults in step 2.
2. **Write the skill to the harness shape:**
   - `SKILL.md` frontmatter has `name` equal to the directory name, and a quoted, single-line `description` of at most 800 characters with no angle brackets. Say when to use the skill within its first 150 characters.
   - The body has one line on what the skill does, then `## Goal`, `## Workflow`, `## Rules`, and `## Verification`.
   - `agents/openai.yaml` has a `display_name` equal to `name`, a `short_description` of 25 to 64 characters, and a `default_prompt` that contains `$<name>`.
   - For a user-invoked skill, set `disable-model-invocation: true` in the frontmatter and `policy.allow_implicit_invocation: false` in the YAML together, and leave "Use when" out of the description.
   - Long detail goes in the skill's own `references/`, and repeatable mechanics in its own `scripts/`. Never link into another skill's folder. In `## Workflow`, call a sibling with an explicit Skill tool call by name, and keep those calls acyclic.
   - Leave no em dashes and no unfinished placeholders.
   - Keep upstream credit in `NOTICE` when adapting someone else's skill.
3. **Validate.** Run `npm run check` and fix every failure. The check reads `SKILL.md` and `agents/openai.yaml`, so confirm by hand that links inside `references/` resolve.
4. **Test cases if structural.** Run the skill on a real prompt that should trigger it and one that should not, using [eval](./eval.md) when the result decides whether it ships. Skip if subjective.
5. Run [opening-a-pr](./opening-a-pr.md).

When in doubt, delete. Keep only prose that changes a decision. Tell it to do the thing and skip the reason. Explain only when the rule is confusing without one. Match tone to scope. Point at structural sources such as types, READMEs, and config (the devkit `encode-lessons-in-structure` principle). Delegate to other skills by name. Don't restate them. If you keep hitting a workflow that no skill captures, propose a new one.

**Reply:** summary of the skill, key design decisions, validation notes with the check's output.
