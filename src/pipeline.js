import { handoff } from "./handoff.js";

// Settlements are processed in batches. Under load, large batches make the
// downstream confirm slow enough to time out, which retries the whole batch.
// Combined with the non-idempotent handoff, that is how a batch double-posts.
// Tuning BATCH_SIZE is half the fix; idempotency is the other half.
export const BATCH_SIZE = 500;

export const STEPS = ["validate", "screen", "debit", "convert", "handoff", "credit"];

/** @param {import("./ledger.js").Ledger} ledger */
export function settleBatch(ledger, instructions) {
  for (const instruction of instructions) handoff(ledger, instruction);
}
