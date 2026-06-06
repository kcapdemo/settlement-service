// In-memory settlement ledger. A posting credits (+) or debits (-) an account.
// The naive ledger has no dedup of its own; idempotency is the caller's job.
export class Ledger {
  constructor() {
    /** @type {Array<{key:string, account:string, amountCents:number}>} */
    this.postings = [];
  }

  post({ key, account, amountCents }) {
    this.postings.push({ key, account, amountCents });
  }

  hasPosted(key) {
    return this.postings.some((p) => p.key === key);
  }

  totalCredited(account) {
    return this.postings
      .filter((p) => p.account === account)
      .reduce((sum, p) => sum + p.amountCents, 0);
  }
}
