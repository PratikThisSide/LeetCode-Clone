import { Link } from "react-router-dom";

export default function Home({ topics, progress }) {
  const solved = new Set(progress.solvedProblems || []);
  return <section className="mx-auto max-w-5xl space-y-6">
    <div><p className="text-sm font-semibold uppercase tracking-wider text-accent-400">Your practice workspace</p><h1 className="mt-2 text-3xl font-bold text-white">Build problem-solving skills</h1><p className="mt-2 text-gray-400">Choose a topic, study the concepts, then run and submit your Java solutions.</p></div>
    {topics.length === 0 ? <div className="card text-gray-400">No topics are available yet. Start the backend and load the problem set to begin.</div> : <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {topics.map((topic) => <Link key={topic.slug} to={`/topic/${topic.slug}`} className="card block transition hover:border-accent-500">
        <div className="flex items-center justify-between"><span className="text-2xl">{topic.icon || "📘"}</span><span className="text-xs uppercase text-gray-500">{topic.level}</span></div>
        <h2 className="mt-4 font-semibold text-white">{topic.name}</h2>
        <p className="mt-1 text-sm text-gray-400">{progress.topicProgress?.[topic.slug]?.solved || 0} solved · {topic.problemCount || 0} problems</p>
      </Link>)}
    </div>}
    <div className="card flex flex-wrap items-center justify-between gap-3"><div><h2 className="font-semibold text-white">Keep your progress with you</h2><p className="text-sm text-gray-400">Your solved list and streak are saved in this browser.</p></div><span className="text-sm text-accent-400">{solved.size} problems completed</span></div>
  </section>;
}
