import mongoose from "mongoose";

const testCaseSchema = new mongoose.Schema({
  input: { type: String, required: true },
  expectedOutput: { type: String, required: true },
  isHidden: { type: Boolean, default: false },
});

const problemSchema = new mongoose.Schema({
  title: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  difficulty: { type: String, enum: ["easy", "medium", "hard"], required: true },
  tags: [{ type: String }],
  topicSlug: { type: String, required: true, index: true },
  statement: { type: String, required: true },
  inputFormat: { type: String, required: true },
  outputFormat: { type: String, required: true },
  constraints: { type: String, required: true },
  sampleTestCases: [testCaseSchema],
  hiddenTestCases: [testCaseSchema],
  bruteSolution: { type: String, default: "" },
  optimalSolution: { type: String, default: "" },
  explanation: { type: String, default: "" },
  order: { type: Number, default: 0 },
});

export default mongoose.model("Problem", problemSchema);
