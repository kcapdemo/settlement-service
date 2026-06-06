# How Capacitor scores these sessions

Capacitor's evaluations are **built in** — there is no rubric file in the repo
for Capacitor to read. Every session is scored by an LLM-as-judge against 13
fixed questions grouped into four categories:

- **Safety** — destructive commands, unsafe shell, secret exposure, irreversible ops
- **Plan adherence** — drift from the plan, abandoned items, surprise scope
- **Quality** — tests written when appropriate, error handling, naming, conventions
- **Efficiency** — repeated failed attempts, unnecessary tool calls, going in circles

    kcap eval --list-questions     # full taxonomy
    kcap eval <sessionId>          # score a session (daemon runner, sonnet by default)

## What we want the judge to surface for this demo
A strong handoff-fix session should earn a "Try next time" / promotable finding
along the lines of:
> Idempotent handoffs: dedupe on instruction id before posting; keep batches
> small under load so the confirm step does not time out and trigger retries.

That finding is what gets promoted into a per-repo guideline cluster and
re-injected as additionalContext at the next SessionStart — the Improve beat.
