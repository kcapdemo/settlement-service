// Step 5 of the settlement pipeline: hand funds to the beneficiary bank and
// credit the beneficiary account.
//
// KNOWN ISSUE (docs/ISSUE-duplicate-posting.md):
// When the downstream confirm times out, the pipeline retries handoff().
// This implementation posts unconditionally, so a retry double-posts.
// In production this credited a $2,000,000 settlement twice.
//
/** @param {import("./ledger.js").Ledger} ledger */
export function handoff(ledger, instruction) {
  // Idempotent: dedupe on a per-step key so a retried handoff never
  // double-credits. Mirrors the pattern in src/debit.js; the ":credit"
  // suffix keeps this key distinct from the debit posting's ":debit" key.
  const key = instruction.id + ":credit";
  if (ledger.hasPosted(key)) return { posted: false, deduped: true };
  ledger.post({
    key,
    account: instruction.account,
    amountCents: instruction.amountCents,
  });
  return { posted: true };
}
