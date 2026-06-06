# settlement-service (demo)

A deliberately small settlement pipeline used to demo **Capacitor** — shared
memory for coding agents — in "Two Surfaces, One Substrate."

It ships **broken on purpose**: a Sev-1 duplicate-posting bug
(`docs/ISSUE-duplicate-posting.md`) and a red regression test. The demo follows
one change — fixing it — through five Capacitor beats:
**Recall -> Switch -> Share -> Review -> Improve.**

## Run
    npm test      # one test is RED until the bug is fixed

## Layout
- `src/handoff.js` — the buggy step (non-idempotent post)
- `src/debit.js` — the idempotent reference the fix should mirror
- `src/pipeline.js` — batch processing; `BATCH_SIZE = 500`
- `src/ledger.js` — in-memory ledger
- `test/handoff.test.js` — includes the double-post regression test
- `docs/ISSUE-duplicate-posting.md` — the ticket the demo picks up
- `evals/rubric.md` — how sessions are scored (Improve beat)
- `CLAUDE.md` — repo guidance; scored lessons get appended here

See `SETUP.md` to push to GitHub and connect Capacitor.
