# Opening a PR

Runs at the end of every playbook that ships code. If the user's agreed stopping point is earlier than a PR, stop there and report the branch and commits instead.

1. **Isolate.** Work from a git worktree off trunk, and keep unrelated work out of it. Use the thread's own worktree when it has one.
2. **Clean the history and diff.** Rebase into small, landable commits. Run `debloat` over the diff before the final commit.
3. **Write the title and body.** Title: `type(scope): subject`, naming a real symbol when one carries the change. Body: a one-minute briefing under 40 lines with these `##` headings in order, dropping empty ones:
   - `## Why`
   - `## What changed`
   - `## Scope`
   - `## Tradeoffs` (only rejected alternatives a reviewer would otherwise ask about)
   - `## Blast Radius` (use the `blast-radius` skill when the change reaches shared code)
   - `## Verification` (what you ran and what it showed)
4. **Open it ready.** Call `pull_request_create` with `title`, `body`, `base`, and `draft: false`. It pushes the branch and links the PR to the thread. Pass `head` when the branch lives in another worktree.
5. **Stack follow-ups by base branch.** Open bottom-up, setting each PR's `base` to its parent's branch.
6. **Link what the tool did not create.** For a PR you took over or pushed to, call `link_pull_request` with its full URL, or `link_pull_requests` for every layer of a stack. If linking fails, say so.

Opening a PR does not start a [babysit](./babysit.md).

**Reply:** each PR's URL, its base, and what verification its body cites.
