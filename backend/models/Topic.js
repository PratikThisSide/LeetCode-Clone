import mongoose from "mongoose";

const topicSchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true },
  slug: { type: String, required: true, unique: true },
  level: { type: String, enum: ["basics", "intermediate", "advanced"], required: true },
  order: { type: Number, required: true },
  theory: {
    definition: { type: String, default: "" },
    analogy: { type: String, default: "" },
    javaCode: { type: String, default: "" },
    complexity: {
      time: { type: String, default: "" },
      space: { type: String, default: "" },
      reasoning: { type: String, default: "" },
    },
    edgeCases: [{ type: String }],
    dryRun: { type: String, default: "" },
    fullContent: { type: String, default: "" },
  },
  problemCount: { type: Number, default: 0 },
  icon: { type: String, default: "📘" },
});

export default mongoose.model("Topic", topicSchema);
