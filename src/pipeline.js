import { handoff } from "./handoff.js";

// Settlements are processed in batches. Under load, large batches make the
// downstream confirm slow enough to time out, which retries the whole batch.
// handoff() is now idempotent (see src/handoff.js), so a retried batch can no
// longer double-post — that is the correctness guarantee. Keeping batches small
// is the other half: it stops the confirm step from timing out, so retries are
// not routinely triggered in the first place (APP-7734 acceptance criterion 3).
export const BATCH_SIZE = 50;

export const STEPS = ["validate", "screen", "debit", "convert", "handoff", "credit"];

/** @param {import("./ledger.js").Ledger} ledger */
export function settleBatch(ledger, instructions) {
  for (const instruction of instructions) handoff(ledger, instruction);
}
