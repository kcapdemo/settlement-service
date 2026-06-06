// Step 3: debit the originator.
//
// This step IS idempotent — it dedupes on the instruction id before posting,
// so a retry never double-debits. The handoff step (step 5) was written before
// this pattern existed and never got it. That asymmetry is the whole bug.
//
/** @param {import("./ledger.js").Ledger} ledger */
export function debit(ledger, instruction) {
  const key = instruction.id + ":debit";
  if (ledger.hasPosted(key)) return { posted: false, deduped: true };
  ledger.post({ key, account: instruction.account, amountCents: -instruction.amountCents });
  return { posted: true };
}
