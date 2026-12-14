const STORAGE_KEY = "dsa-mastery-progress";

const emptyProgress = () => ({
  solvedProblems: [],
  topicProgress: {},
  dailyStreak: { currentStreak: 0, lastActiveDate: "", totalActiveDays: 0 },
});

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
    if (saved && Array.isArray(saved.solvedProblems)) {
      return { ...emptyProgress(), ...saved };
    }
  } catch {
    // Use clean local progress if stored JSON is invalid.
  }
  return emptyProgress();
}

function save(progress) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
}

function markSolved(problemSlug, topicSlug) {
  const progress = load();
  const today = new Date().toISOString().slice(0, 10);

  if (!progress.solvedProblems.includes(problemSlug)) {
    progress.solvedProblems.push(problemSlug);
    const topic = progress.topicProgress[topicSlug] || { solved: 0, total: 0 };
    progress.topicProgress[topicSlug] = { ...topic, solved: topic.solved + 1 };
  }

  if (progress.dailyStreak.lastActiveDate !== today) {
    const yesterday = new Date(`${today}T00:00:00.000Z`);
    yesterday.setUTCDate(yesterday.getUTCDate() - 1);
    progress.dailyStreak.currentStreak = progress.dailyStreak.lastActiveDate === yesterday.toISOString().slice(0, 10)
      ? progress.dailyStreak.currentStreak + 1
      : 1;
    progress.dailyStreak.lastActiveDate = today;
    progress.dailyStreak.totalActiveDays += 1;
  }

  save(progress);
  return progress;
}

export const progressService = { load, save, markSolved };
