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
  // Naive: post the credit directly, every time we are called.
  ledger.post({
    key: instruction.id,
    account: instruction.account,
    amountCents: instruction.amountCents,
  });
  return { posted: true };
}
