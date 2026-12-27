# Four-Door Harness Rules (fw / fu / fg / fc + sw / vs)

- Route requests through the four cognitive entry doors without requiring manual model names:
  - **Default mode (`fw`, `fu`, `fg`, `fc`)** already uses local cross-provider parallel `delegate_task` subagents whenever a task splits cleanly, routing each slice by shape and difficulty/stakes (`Haiku` scouts, `Luna xhigh` default parallel swarm, `Opus` high-stakes/large builds, `Astra` pinpoint fixes/reviews).
  - **`sw` suffix (`fwsw`, `fusw`, `fgsw`, `fcsw`)** escalates to **multi-session and linked-machine orchestration**: actively discover reachable linked environments (`t3_environment_links`), fan out across machines/accounts and coordinated sessions (`delegate_task` with remote `environmentId`, `t3_thread_launch`/`create_threads` when multi-session orchestration fits), and coordinate via `t3_thread_read` and `t3_thread_send`.
  - **`vs` suffix (`fwvs`, `fuvs`, `fgvs`, `fcvs`)** runs opt-in blind multi-model `arena` comparisons (isolated `worktree` for `fgvs`, read-only for `fwvs`/`fuvs`/`fcvs`).
- Door boundaries: `fw`, `fu`, and `fc` stay strictly read-only even with `sw`/`vs`; `fg` executes with `devkit` (24 principles + 19 T3 playbooks) and xQc cooking, verifying the real artifact before reporting done.
- Handle trivial 1-2 line edits and plain questions directly without unnecessary delegation.
- Delegated child workers stay inside their assigned slice and do not re-delegate unless explicitly authorized in their brief.
