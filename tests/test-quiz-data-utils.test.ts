import { test } from "vite-plus/test";
import assert from "node:assert/strict";
import {
  findOptionForAnswer,
  getOptionId,
  getOptionText,
} from "../assets/js/modules/utils/quiz-data-utils.ts";

test("finds an option by ansId", () => {
  const question = {
    options: [
      { ansId: "a", text: "A" },
      { ansId: "b", text: "B" },
    ],
  };
  assert.equal(findOptionForAnswer(question, "b")?.text, "B");
  assert.equal(findOptionForAnswer(question, "missing"), undefined);
});

test("gets option id and text fallbacks", () => {
  assert.equal(getOptionId({ ansId: "a" }, "fallback"), "a");
  assert.equal(getOptionId({}, "fallback"), "fallback");
  assert.equal(getOptionText({ text: "Text" }), "Text");
  assert.equal(getOptionText({ answer: "Answer" }), "Answer");
});
