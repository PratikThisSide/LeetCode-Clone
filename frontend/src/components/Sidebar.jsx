import { Link, NavLink } from "react-router-dom";

export default function Sidebar({ topics, progress, isOpen, onToggle }) {
  const solved = new Set(progress.solvedProblems || []);
  return (
    <aside className={`${isOpen ? "w-64" : "w-16"} hidden shrink-0 flex-col border-r border-dark-600 bg-dark-800 transition-all md:flex`}>
      <div className="flex h-16 items-center justify-between border-b border-dark-600 px-4">
        {isOpen && <Link to="/" className="font-bold text-accent-400">DSA Mastery</Link>}
        <button className="text-gray-300" onClick={onToggle} aria-label="Toggle sidebar">{isOpen ? "‹" : "›"}</button>
      </div>
      {isOpen && <nav className="space-y-1 overflow-y-auto p-3">
        <p className="px-2 pb-1 text-xs font-semibold uppercase tracking-wide text-gray-500">Topics</p>
        {topics.map((topic) => {
          const topicState = progress.topicProgress?.[topic.slug];
          const count = topicState?.solved || 0;
          return <NavLink key={topic.slug} to={`/topic/${topic.slug}`} className={({ isActive }) => `flex items-center justify-between rounded-lg px-3 py-2 text-sm ${isActive ? "bg-dark-600 text-white" : "text-gray-300 hover:bg-dark-700"}`}>
            <span className="truncate">{topic.icon || "📘"} {topic.name}</span>
            <span className="ml-2 text-xs text-gray-500">{count}</span>
          </NavLink>;
        })}
        <p className="px-3 pt-3 text-xs text-gray-500">{solved.size} solved</p>
      </nav>}
    </aside>
  );
}
