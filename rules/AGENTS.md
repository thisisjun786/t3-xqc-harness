# Four-Door Harness Rules (fw / fu / fg / fc + sw / vs)

- Route requests through the four cognitive entry doors without requiring manual model names:
  - **Default mode (`fw`, `fu`, `fg`, `fc`)** already uses local cross-provider parallel `delegate_task` subagents whenever a task splits cleanly, routing each slice by shape and difficulty/stakes:
    - Trivial sorting, simple classification, or light tidy-ups: `codex/gpt-6-luna` (`medium`/`high`)
    - Default implementation & parallel swarm workhorse: `pi` (`OMP`) `experiential/deepseek-flash-latest` (standard non-uncensored model; never use uncensored in routine swarms)
    - Hard, complex, or high-stakes builds: `claudeAgent/claude-opus-5-6`
    - Critical precision, hard bugs, invariants, or strict reviews: `codex/gpt-6.3-astra`
    - Refusal-fallback exception only (`fullsend`): when standard models falsely refuse legitimate, non-harmful work, run that clean-room slice on `pi` (`OMP`) `experiential/deepseek-v4.1-flash-1214-uncensored`
  - **`sw` suffix (`fwsw`, `fusw`, `fgsw`, `fcsw`)** escalates to **multi-session and linked-machine orchestration**: actively discover reachable linked environments (`t3_environment_links`), fan out across machines/accounts and coordinated sessions (`delegate_task` with remote `environmentId`, `t3_thread_launch`/`create_threads` when multi-session orchestration fits), and coordinate via `t3_thread_read` and `t3_thread_send`.
  - **`vs` suffix (`fwvs`, `fuvs`, `fgvs`, `fcvs`)** runs opt-in blind multi-model `arena` comparisons (isolated `worktree` for `fgvs`, read-only for `fwvs`/`fuvs`/`fcvs`).
- **Plain-language, scannable replies (mandatory):** Keep exact technical terms, file paths, and commands internally and in worker briefs, **but write replies to the user in plain, everyday language** suitable for a non-developer. Lead with a 1-2 line conclusion, list only 2-3 key points, keep default replies to roughly 10-15 lines (one screen), never repeat the same items across multiple sections, and keep raw CLI flags, hashes, or developer jargon out of the main text unless explicitly requested.
- Door boundaries: `fw`, `fu`, and `fc` stay strictly read-only even with `sw`/`vs`; `fg` executes with `devkit` (24 principles + 19 T3 playbooks) and xQc cooking, verifying the real artifact before reporting done.
- Handle trivial 1-2 line edits and plain questions directly without unnecessary delegation.
- Delegated child workers stay inside their assigned slice and do not re-delegate unless explicitly authorized in their brief.
