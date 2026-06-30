import Progress from "../models/Progress.js";

export async function getProgress(req, res) {
  try {
    let progress = await Progress.findOne({ sessionId: req.params.sessionId });
    if (!progress) {
      progress = await Progress.create({ sessionId: req.params.sessionId });
    }
    res.json(progress);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

export async function updateProgress(req, res) {
  try {
    const progress = await Progress.findOneAndUpdate(
      { sessionId: req.params.sessionId },
      { $set: req.body, lastUpdated: Date.now() },
      { upsert: true, new: true }
    );
    res.json(progress);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

export async function markSolved(req, res) {
  try {
    const { problemSlug, topicSlug } = req.body;
    let progress = await Progress.findOne({ sessionId: req.params.sessionId });
    if (!progress) {
      progress = await Progress.create({ sessionId: req.params.sessionId });
    }

    if (!progress.solvedProblems.includes(problemSlug)) {
      progress.solvedProblems.push(problemSlug);

      const current = progress.topicProgress.get(topicSlug) || { solved: 0, total: 0 };
      progress.topicProgress.set(topicSlug, {
        ...current,
        solved: current.solved + 1,
      });
    }

    const today = new Date().toISOString().split("T")[0];
    if (progress.dailyStreak.lastActiveDate !== today) {
      const yesterday = new Date(Date.now() - 86400000).toISOString().split("T")[0];
      if (progress.dailyStreak.lastActiveDate === yesterday) {
        progress.dailyStreak.currentStreak += 1;
      } else {
        progress.dailyStreak.currentStreak = 1;
      }
      progress.dailyStreak.lastActiveDate = today;
      progress.dailyStreak.totalActiveDays += 1;
    }

    progress.lastUpdated = Date.now();
    await progress.save();
    res.json(progress);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}
