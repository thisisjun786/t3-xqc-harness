# Encode Lessons in Structure

Audit unstructured agent-facing text (`AGENTS.md`, skills, cursor rules, architecture and spec markdown) and replace as much of it as possible with executable code, types, lints, and tests. Once enforced structurally, delete the redundant prose rule.

Only keep unstructured text for genuine judgment calls that cannot be encoded, and treat every kept line as renting context window: prove empirically (via `eval` or real task probes) that removing it degrades outcomes, or cut it. When a judgment rule must remain in text, make it crisp and pair it with one concrete failure example.

**Corollary:** If the fix is structural, only use the structural fix. The prose instruction is the symptom.
