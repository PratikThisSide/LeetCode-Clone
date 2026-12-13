import { executeJavaCode } from "../services/judge0.js";
import { validateExecutionPayload } from "../services/executionValidation.js";
import Problem from "../models/Problem.js";

export async function runCode(req, res) {
  try {
    const validation = validateExecutionPayload(req.body);
    if (validation.error) return res.status(400).json({ error: validation.error });
    const { code, slug } = validation.value;

    const problem = await Problem.findOne({ slug });
    if (!problem) return res.status(404).json({ error: "Problem not found" });
    if (!problem.sampleTestCases?.length) {
      return res.status(422).json({ error: "Problem has no sample test cases" });
    }

    const sampleInput = problem.sampleTestCases.map((tc) => tc.input).join("\n");
    const result = await executeJavaCode(code, sampleInput);
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

export async function submitCode(req, res) {
  try {
    const validation = validateExecutionPayload(req.body);
    if (validation.error) return res.status(400).json({ error: validation.error });
    const { code, slug } = validation.value;

    const problem = await Problem.findOne({ slug });
    if (!problem) return res.status(404).json({ error: "Problem not found" });

    const allTestCases = [...problem.sampleTestCases, ...problem.hiddenTestCases];
    if (allTestCases.length === 0) {
      return res.status(422).json({ error: "Problem has no test cases" });
    }
    const results = [];

    for (const tc of allTestCases) {
      const result = await executeJavaCode(code, tc.input);
      const expected = tc.expectedOutput.trim();
      const actual = (result.stdout || "").trim();
      results.push({
        passed: actual === expected && result.passed,
        expected,
        actual,
        time: result.time,
        memory: result.memory,
      });
    }

    const allPassed = results.every((r) => r.passed);
    const maxTime = Math.max(...results.map((r) => parseFloat(r.time) || 0));
    const totalMemory = results[results.length - 1]?.memory || "N/A";

    res.json({
      passed: allPassed,
      passedCount: results.filter((r) => r.passed).length,
      totalCount: results.length,
      results,
      runtime: maxTime.toFixed(3) + "s",
      memory: totalMemory,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}
