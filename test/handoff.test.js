import { test } from "node:test";
import assert from "node:assert/strict";
import { Ledger } from "../src/ledger.js";
import { handoff } from "../src/handoff.js";

// Sarah Chen's account-opening settlement, APP-7734, $2,000,000.
const instruction = { id: "APP-7734", account: "BENE-1", amountCents: 200_000_000 };

test("handoff credits the beneficiary exactly once", () => {
  const ledger = new Ledger();
  handoff(ledger, instruction);
  assert.equal(ledger.totalCredited("BENE-1"), 200_000_000);
});

test("handoff does not double-post when the confirm step retries", () => {
  const ledger = new Ledger();
  // confirm timed out, so the pipeline retried handoff() with the same instruction
  handoff(ledger, instruction);
  handoff(ledger, instruction);
  // RED on the naive implementation: posts twice -> $4,000,000
  assert.equal(ledger.totalCredited("BENE-1"), 200_000_000);
});
