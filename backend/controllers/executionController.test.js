import test from "node:test";
import assert from "node:assert/strict";
import { createExecutionController } from "./executionController.js";

function createResponse() {
  return {
    statusCode: 200,
    body: undefined,
    status(code) {
      this.statusCode = code;
      return this;
    },
    json(body) {
      this.body = body;
      return this;
    },
  };
}

test("runCode executes only the first sample and checks its expected output", async () => {
  const inputs = [];
  const controller = createExecutionController({
    problemModel: {
      findOne: async () => ({
        sampleTestCases: [
          { input: "first input", expectedOutput: "answer\n" },
          { input: "second input", expectedOutput: "other" },
        ],
      }),
    },
    executeCode: async (source, input) => {
      inputs.push({ source, input });
      return { stdout: "answer\n", passed: true };
    },
  });
  const response = createResponse();

  await controller.runCode({ body: { code: "class Main {}", slug: "two-sum" } }, response);

  assert.deepEqual(inputs, [{ source: "class Main {}", input: "first input" }]);
  assert.equal(response.body.passed, true);
  assert.equal(response.body.expected, "answer");
  assert.equal(response.body.actual, "answer");
});

test("submitCode reports hidden case outcomes without exposing hidden input or output", async () => {
  const inputs = [];
  const controller = createExecutionController({
    problemModel: {
      findOne: async () => ({
        sampleTestCases: [{ input: "public input", expectedOutput: "public answer" }],
        hiddenTestCases: [{ input: "private input", expectedOutput: "private answer" }],
      }),
    },
    executeCode: async (_source, input) => {
      inputs.push(input);
      return {
        stdout: input === "public input" ? "public answer" : "private answer",
        passed: true,
        time: "0.02",
        memory: 1024,
      };
    },
  });
  const response = createResponse();

  await controller.submitCode({ body: { code: "class Main {}", slug: "two-sum" } }, response);

  assert.deepEqual(inputs, ["public input", "private input"]);
  assert.equal(response.body.passed, true);
  assert.equal(response.body.totalCount, 2);
  assert.equal(response.body.results[0].expected, "public answer");
  assert.equal(response.body.results[0].actual, "public answer");
  assert.equal(response.body.results[1].passed, true);
  assert.equal("expected" in response.body.results[1], false);
  assert.equal("actual" in response.body.results[1], false);
  assert.doesNotMatch(JSON.stringify(response.body), /private input|private answer/);
});

test("submitCode accepts a problem without hidden test cases", async () => {
  const controller = createExecutionController({
    problemModel: {
      findOne: async () => ({ sampleTestCases: [{ input: "x", expectedOutput: "x" }] }),
    },
    executeCode: async () => ({ stdout: "x", passed: true, time: "0.01", memory: 512 }),
  });
  const response = createResponse();

  await controller.submitCode({ body: { code: "class Main {}", slug: "one" } }, response);

  assert.equal(response.statusCode, 200);
  assert.equal(response.body.passedCount, 1);
});
