import Problem from "../models/Problem.js";

export async function getProblemsByTopic(req, res) {
  try {
    const problems = await Problem.find({ topicSlug: req.params.topicSlug })
      .select("-hiddenTestCases -bruteSolution -optimalSolution")
      .sort({ order: 1 });
    res.json(problems);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

export async function getProblemBySlug(req, res) {
  try {
    const problem = await Problem.findOne({ slug: req.params.slug });
    if (!problem) return res.status(404).json({ error: "Problem not found" });
    const { hiddenTestCases, ...rest } = problem.toObject();
    res.json({ ...rest, hiddenTestCount: hiddenTestCases.length });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

export async function getSolution(req, res) {
  try {
    const problem = await Problem.findOne({ slug: req.params.slug });
    if (!problem) return res.status(404).json({ error: "Problem not found" });
    res.json({
      bruteSolution: problem.bruteSolution,
      optimalSolution: problem.optimalSolution,
      explanation: problem.explanation,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}
