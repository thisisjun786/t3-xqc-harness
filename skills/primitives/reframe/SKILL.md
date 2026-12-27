---
name: reframe
description: "Use when an operator's description may hide the actual technical problem or would benefit from precise terms from neighboring fields."
---
Translate an operator's description into precise domain language that changes what an agent can build.

## Goal

Teach the expert terms for what the operator is building, connect the problem to neighboring fields, and rewrite the description with useful terminology grounded in confirmed sources.

## Workflow

1. Start from the user's own files, code, and description. Do not rely on a summary when primary material is available.
2. If the description could refer to multiple problems, list two or three candidates. Give each its identifying term and the observable sign that would distinguish it. Pick the most likely one and explain why.
3. Give 8 to 12 terms ranked by how much each could change the implementation. For each, define it in one plain sentence, connect it to the user's description, cite a real project, paper, or system that uses it that way, and state what it lets the user ask an agent to do.
4. Pick two or three neighboring fields that solved a similar problem under different names. Explain what transfers, where the analogy breaks, and which terms are useful.
5. Name relevant concerns the user's description leaves out, then rewrite the description using the best fitting terms.
6. Open each cited source and confirm that it uses the term as claimed. Use the `factcheck` skill when reality-grounded claims need a second verification pass. Remove any citation that cannot be confirmed.

## Rules

- Rank terms by likely effect on the work, not by novelty or jargon value.
- Prefer primary sources and concrete examples. Do not invent citations or claim a source says more than it does.
- Keep definitions plain and specific. Avoid padding the list to reach a count when evidence is insufficient; state the limitation.
- Preserve the user's intent when rewriting the description.

## Verification

Confirm that each retained citation was opened and supports its term, each neighboring-field analogy states its limit, and the rewrite names the likely problem without changing the user's intended outcome.
