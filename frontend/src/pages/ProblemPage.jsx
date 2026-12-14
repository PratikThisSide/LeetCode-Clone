import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { api } from "../services/api";

export default function ProblemPage({ onSolve }) {
  const { slug } = useParams();
  const [problem, setProblem] = useState(null);
  const [code, setCode] = useState("public class Main {\n    public static void main(String[] args) {\n        // Write your solution here\n    }\n}");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    let active = true;
    setError("");
    setResult(null);
    api.getProblem(slug).then((value) => { if (active) setProblem(value); }).catch((err) => { if (active) setError(err.message); });
    return () => { active = false; };
  }, [slug]);

  async function execute(action) {
    setBusy(true);
    setError("");
    setResult(null);
    try {
      const value = await api[action](code, slug);
      setResult(value);
      if (action === "submit" && value.passed) onSolve(slug, problem.topicSlug);
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  return <div className="mx-auto grid max-w-6xl gap-5 lg:grid-cols-2">
    <section className="space-y-4">
      <div><Link to={problem ? `/topic/${problem.topicSlug}` : "/"} className="text-sm text-accent-400">← Back to topic</Link><div className="mt-2 flex items-center gap-3"><h1 className="text-2xl font-bold text-white">{problem?.title || "Problem"}</h1>{problem?.difficulty && <span className="text-xs uppercase text-gray-400">{problem.difficulty}</span>}</div></div>
      {error && <p role="alert" className="card text-red-300">{error}</p>}
      {problem ? <>
        <section className="card whitespace-pre-wrap text-gray-300">{problem.statement}</section>
        {problem.inputFormat && <section className="card"><h2 className="font-semibold text-white">Input and output</h2><p className="mt-2 whitespace-pre-wrap text-sm text-gray-300">{problem.inputFormat}{problem.outputFormat ? `\n\n${problem.outputFormat}` : ""}</p></section>}
        {problem.constraints && <section className="card"><h2 className="font-semibold text-white">Constraints</h2><p className="mt-2 whitespace-pre-wrap text-sm text-gray-300">{problem.constraints}</p></section>}
        {problem.sampleTestCases?.map((sample, index) => <section key={index} className="card"><h2 className="font-semibold text-white">Example {index + 1}</h2><pre className="mt-2 whitespace-pre-wrap text-sm text-gray-300">Input: {sample.input}{`\n`}Output: {sample.expectedOutput}</pre></section>)}
      </> : !error && <p className="card text-gray-400">Loading problem…</p>}
    </section>
    <section className="space-y-3">
      <label htmlFor="solution-code" className="font-semibold text-white">Java solution</label>
      <textarea id="solution-code" value={code} onChange={(event) => setCode(event.target.value)} spellCheck="false" className="input min-h-[380px] w-full resize-y font-mono text-sm" />
      <div className="flex gap-3"><button className="btn-secondary" onClick={() => execute("run")} disabled={busy}>{busy ? "Running…" : "Run sample"}</button><button className="btn-primary" onClick={() => execute("submit")} disabled={busy}>{busy ? "Checking…" : "Submit"}</button></div>
      {result && <section aria-live="polite" className="card space-y-3"><h2 className={`font-semibold ${result.passed ? "text-emerald-400" : "text-amber-300"}`}>{result.passed ? "Accepted" : result.status || "Some tests failed"}</h2>
        {typeof result.passedCount === "number" && <p className="text-sm text-gray-300">{result.passedCount} / {result.totalCount} test cases passed</p>}
        {result.results?.map((item, index) => <div key={index} className="border-t border-dark-600 pt-2 text-sm"><p className={item.passed ? "text-emerald-400" : "text-red-300"}>Case {index + 1}: {item.passed ? "Passed" : "Failed"}</p>{"expected" in item && <p className="mt-1 text-gray-400">Expected: {item.expected} · Received: {item.actual}</p>}</div>)}
        {result.stdout && <pre className="whitespace-pre-wrap rounded bg-dark-900 p-3 text-sm text-gray-300">{result.stdout}</pre>}
      </section>}
    </section>
  </div>;
}
