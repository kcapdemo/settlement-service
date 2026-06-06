# Duplicate posting on handoff retry (APP-7734)

**Severity:** Sev-1 (financial) · **Account:** Sarah Chen — APP-7734

## What happened
A $2,000,000 settlement was credited to the beneficiary **twice**. The confirm
step timed out under load; the pipeline retried the handoff; the beneficiary
was credited a second time.

## Suspected root cause
`handoff()` posts unconditionally — no idempotency — so a retry re-posts. Large
batches (`BATCH_SIZE = 500`) make the confirm step slow enough to time out,
which is what triggers the retry under load.

## Acceptance criteria
- A retried handoff for the same instruction credits the beneficiary **once**.
- `npm test` passes, including the double-post regression test.
- Batch sizing under load is addressed so retries are not routinely triggered.

## Before you start
We made the **debit** step (`src/debit.js`) idempotent a while back; the handoff
step never got that treatment. Check past sessions — has anyone solved
idempotent posting here before?
