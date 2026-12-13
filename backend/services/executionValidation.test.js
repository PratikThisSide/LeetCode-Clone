import test from "node:test";
import assert from "node:assert/strict";
import { MAX_SOURCE_CODE_LENGTH, validateExecutionPayload } from "./executionValidation.js";

test("accepts source code with a valid hyphenated problem slug", () => {
  const payload = { code: "public class Main {}", slug: "two-sum" };
  assert.deepEqual(validateExecutionPayload(payload), { value: payload });
});

test("rejects missing, blank, and non-string code", () => {
  for (const code of [undefined, "  ", 17, { source: "x" }]) {
    assert.match(validateExecutionPayload({ code, slug: "two-sum" }).error, /Code/);
  }
});

test("rejects source that exceeds the execution limit", () => {
  const result = validateExecutionPayload({
    code: "x".repeat(MAX_SOURCE_CODE_LENGTH + 1),
    slug: "two-sum",
  });
  assert.match(result.error, /characters or fewer/);
});

test("rejects invalid request objects and problem slugs", () => {
  assert.match(validateExecutionPayload(null).error, /JSON object/);
  for (const slug of ["", "../two-sum", "two sum", "two--sum", 42]) {
    assert.match(validateExecutionPayload({ code: "class Main {}", slug }).error, /slug/);
  }
});
