import { test } from "vite-plus/test";
import assert from "node:assert/strict";
import {
  getPersonalityType,
  findDominantTrait,
  accumulateTraitScores,
} from "../assets/js/modules/utils/scoring.ts";
import type { TraitScores } from "../assets/js/modules/types.ts";

test("gets personality type from explicit type or highest vals", () => {
  assert.strictEqual(getPersonalityType({ type: "Analytical" }), "Analytical");
  assert.strictEqual(getPersonalityType({ vals: { logical: 4, empathic: 2 } }), "logical");
  assert.strictEqual(getPersonalityType(null), "Unknown");
});

test("finds dominant and tied traits", () => {
  assert.deepEqual(findDominantTrait({ logical: 7, empathic: 3 }), {
    overall: "logical",
    winners: ["logical"],
  });
  assert.deepEqual(findDominantTrait({ logical: 4, empathic: 4 }), {
    overall: "Balanced",
    winners: ["logical", "empathic"],
  });
});

test("accumulates vals or one type score", () => {
  const scores: TraitScores = {};
  accumulateTraitScores(scores, { vals: { logical: 3, empathic: 1 } });
  accumulateTraitScores(scores, { type: "Analytical" });
  assert.deepEqual(scores, { logical: 3, empathic: 1, Analytical: 1 });
});
