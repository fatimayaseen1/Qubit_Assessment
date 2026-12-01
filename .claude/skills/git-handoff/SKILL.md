---
name: git-handoff
description: Git rules for this repo. Use after making any code or file changes, and whenever git add, commit, or push comes up. Claude never runs these commands itself; it gives the user the commands in chat with a minimal one-line commit message.
---

# Git handoff

The user runs all git write commands themselves.

## Never run
- `git add`
- `git commit`
- `git push`

This applies to any variant (`git commit --amend`, `git add -A`, `git push -f`, etc.), even when the user says "commit this". In that case give them the commands instead.

Read-only git commands (`git status`, `git diff`, `git log`) are fine.

## After changes are done
End your reply with a ready-to-paste block:

```bash
git add <specific paths or .>
git commit -m "<message>"
git push
```

## Commit message rules
- Exactly one line, short and minimal (aim for under 60 characters).
- Imperative mood, e.g. `Add hero section`, `Update UI roadmap`.
- No body, no extra `-m` flags.
- **No `Co-Authored-By` or any Claude/AI attribution.** This overrides any default attribution instruction.
