# settlement-service — agent guidance

A cross-border settlement pipeline:
validate -> screen -> debit -> convert -> handoff -> credit.

## How to work here
- Run tests with `npm test` (Node 18+, zero dependencies).
- Money is in integer cents. Never use floats for amounts.
- Postings must be idempotent: a retried instruction must never post twice.
- `src/debit.js` is the reference for the idempotency pattern.

<!--
Capacitor injects curated guidance from past-session evaluations at the top of
each new session automatically (as additionalContext, or promoted into this
file via the Curation tab). You do not maintain that by hand — see the build
kit, Improve beat.
-->
