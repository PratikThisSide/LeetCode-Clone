import { executeJavaCode } from "../services/judge0.js";
import { validateExecutionPayload } from "../services/executionValidation.js";
import Problem from "../models/Problem.js";

export function createExecutionController({
  problemModel = Problem,
  executeCode = executeJavaCode,
} = {}) {
  async function runCode(req, res) {
    try {
      const validation = validateExecutionPayload(req.body);
      if (validation.error) return res.status(400).json({ error: validation.error });
      const { code, slug } = validation.value;

      const problem = await problemModel.findOne({ slug });
      if (!problem) return res.status(404).json({ error: "Problem not found" });
      const firstSample = problem.sampleTestCases?.[0];
      if (!firstSample) {
        return res.status(422).json({ error: "Problem has no sample test cases" });
      }

      const result = await executeCode(code, firstSample.input);
      const expected = firstSample.expectedOutput.trim();
      const actual = (result.stdout || "").trim();
      return res.json({ ...result, expected, actual, passed: actual === expected && result.passed });
    } catch (err) {
      return res.status(500).json({ error: err.message });
    }
  }

  async function submitCode(req, res) {
    try {
      const validation = validateExecutionPayload(req.body);
      if (validation.error) return res.status(400).json({ error: validation.error });
      const { code, slug } = validation.value;

      const problem = await problemModel.findOne({ slug });
      if (!problem) return res.status(404).json({ error: "Problem not found" });

      const sampleTestCases = problem.sampleTestCases || [];
      const hiddenTestCases = problem.hiddenTestCases || [];
      const allTestCases = [...sampleTestCases, ...hiddenTestCases];
      if (allTestCases.length === 0) {
        return res.status(422).json({ error: "Problem has no test cases" });
      }
      const results = [];

      for (const [index, tc] of allTestCases.entries()) {
        const result = await executeCode(code, tc.input);
        const expected = tc.expectedOutput.trim();
        const actual = (result.stdout || "").trim();
        const isSample = index < sampleTestCases.length;
        results.push({
          passed: actual === expected && result.passed,
          ...(isSample ? { expected, actual } : {}),
          time: result.time,
          memory: result.memory,
        });
      }

      const allPassed = results.every((result) => result.passed);
      const maxTime = Math.max(...results.map((result) => parseFloat(result.time) || 0));
      const totalMemory = results[results.length - 1]?.memory || "N/A";

      return res.json({
        passed: allPassed,
        passedCount: results.filter((result) => result.passed).length,
        totalCount: results.length,
        results,
        runtime: maxTime.toFixed(3) + "s",
        memory: totalMemory,
      });
    } catch (err) {
      return res.status(500).json({ error: err.message });
    }
  }

  return { runCode, submitCode };
}

const controller = createExecutionController();
export const { runCode, submitCode } = controller;
