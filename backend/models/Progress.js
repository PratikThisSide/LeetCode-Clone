import mongoose from "mongoose";

const progressSchema = new mongoose.Schema({
  sessionId: { type: String, required: true, unique: true },
  solvedProblems: [{ type: String }],
  topicProgress: {
    type: Map,
    of: {
      solved: { type: Number, default: 0 },
      total: { type: Number, default: 0 },
    },
    default: {},
  },
  dailyStreak: {
    currentStreak: { type: Number, default: 0 },
    lastActiveDate: { type: String, default: "" },
    totalActiveDays: { type: Number, default: 0 },
  },
  lastUpdated: { type: Date, default: Date.now },
});

export default mongoose.model("Progress", progressSchema);
