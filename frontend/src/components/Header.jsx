import { Link } from "react-router-dom";

export default function Header({ streak, solvedCount, onMenuToggle }) {
  return <header className="flex h-16 shrink-0 items-center justify-between border-b border-dark-600 bg-dark-800 px-5">
    <div className="flex items-center gap-3">
      <button className="text-gray-300 md:hidden" onClick={onMenuToggle} aria-label="Toggle menu">☰</button>
      <Link to="/" className="font-semibold text-gray-100 md:hidden">DSA Mastery</Link>
      <span className="hidden text-sm text-gray-400 md:block">Practice • Learn • Improve</span>
    </div>
    <div className="flex gap-4 text-sm text-gray-300"><span>🔥 {streak} day streak</span><span>✓ {solvedCount} solved</span></div>
  </header>;
}
