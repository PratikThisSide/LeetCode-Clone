import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { api } from "../services/api";

export default function TopicPage({ topics, progress }) {
  const { slug } = useParams();
  const topic = topics.find((item) => item.slug === slug);
  const [problems, setProblems] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    setError("");
    api.getProblems(slug).then((items) => { if (active) setProblems(items); }).catch((err) => { if (active) setError(err.message); });
    return () => { active = false; };
  }, [slug]);

  return <section className="mx-auto max-w-5xl space-y-5">
    <div className="flex flex-wrap items-end justify-between gap-3"><div><Link to="/" className="text-sm text-accent-400">← All topics</Link><h1 className="mt-2 text-3xl font-bold text-white">{topic?.name || "Topic"}</h1><p className="mt-1 text-gray-400">{topic?.level || ""} · {problems.length} problems</p></div><Link className="btn-secondary" to={`/topic/${slug}/theory`}>Review theory</Link></div>
    {error && <p role="alert" className="card text-red-300">{error}</p>}
    {problems.length === 0 && !error && <p className="card text-gray-400">No problems are available for this topic yet.</p>}
    <div className="space-y-2">{problems.map((problem, index) => <Link key={problem.slug} to={`/problem/${problem.slug}`} className="card flex items-center justify-between gap-4 transition hover:border-accent-500">
      <div className="flex min-w-0 items-center gap-3"><span className="text-sm text-gray-500">{index + 1}.</span><div className="truncate"><h2 className="truncate font-medium text-white">{problem.title}</h2><p className="mt-1 text-xs text-gray-500">{problem.tags?.join(" · ") || "Practice problem"}</p></div></div>
      <div className="flex shrink-0 items-center gap-3"><span className="text-xs text-gray-400">{problem.difficulty}</span>{progress.solvedProblems?.includes(problem.slug) && <span className="text-sm text-emerald-400">Solved</span>}</div>
    </Link>)}</div>
  </section>;
}
