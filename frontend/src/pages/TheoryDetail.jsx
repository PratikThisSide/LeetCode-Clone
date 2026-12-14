import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { api } from "../services/api";

export default function TheoryDetail() {
  const { slug } = useParams();
  const [topic, setTopic] = useState(null);
  const [error, setError] = useState("");
  useEffect(() => {
    let active = true;
    api.getTopic(slug).then((value) => { if (active) setTopic(value); }).catch((err) => { if (active) setError(err.message); });
    return () => { active = false; };
  }, [slug]);
  const theory = topic?.theory;

  return <article className="mx-auto max-w-4xl space-y-5">
    <Link to={`/topic/${slug}`} className="text-sm text-accent-400">← Back to problems</Link>
    <h1 className="text-3xl font-bold text-white">{topic?.name || "Topic theory"}</h1>
    {error && <p role="alert" className="card text-red-300">{error}</p>}
    {theory ? <>
      {theory.definition && <section className="card"><h2 className="font-semibold text-white">Concept</h2><p className="mt-2 whitespace-pre-wrap text-gray-300">{theory.definition}</p></section>}
      {theory.analogy && <section className="card"><h2 className="font-semibold text-white">Analogy</h2><p className="mt-2 whitespace-pre-wrap text-gray-300">{theory.analogy}</p></section>}
      {theory.complexity && <section className="card"><h2 className="font-semibold text-white">Complexity</h2><p className="mt-2 text-gray-300">Time: {theory.complexity.time || "—"} · Space: {theory.complexity.space || "—"}</p><p className="mt-2 text-sm text-gray-400">{theory.complexity.reasoning}</p></section>}
      {theory.javaCode && <section className="card"><h2 className="font-semibold text-white">Java example</h2><pre className="mt-3 overflow-x-auto rounded-lg bg-dark-900 p-4 text-sm text-gray-200">{theory.javaCode}</pre></section>}
      {theory.dryRun && <section className="card"><h2 className="font-semibold text-white">Walkthrough</h2><pre className="mt-3 whitespace-pre-wrap text-sm text-gray-300">{theory.dryRun}</pre></section>}
      {theory.edgeCases?.length > 0 && <section className="card"><h2 className="font-semibold text-white">Edge cases</h2><ul className="mt-2 list-inside list-disc space-y-1 text-gray-300">{theory.edgeCases.map((item) => <li key={item}>{item}</li>)}</ul></section>}
      {theory.fullContent && <section className="card whitespace-pre-wrap text-gray-300">{theory.fullContent}</section>}
    </> : !error && <p className="card text-gray-400">Loading topic theory…</p>}
  </article>;
}
