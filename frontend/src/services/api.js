const API_BASE = import.meta.env.VITE_API_BASE || "/api";

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers: {
      ...(options.body ? { "Content-Type": "application/json" } : {}),
      ...options.headers,
    },
  });
  const data = await response.json().catch(() => null);

  if (!response.ok) {
    throw new Error(data?.error || data?.message || `Request failed (${response.status})`);
  }
  return data;
}

function post(path, body) {
  return request(path, { method: "POST", body: JSON.stringify(body) });
}

export const api = {
  getTopics: () => request("/topics"),
  getTopic: (slug) => request(`/topics/${encodeURIComponent(slug)}`),
  getTopicTheory: (slug) => request(`/topics/${encodeURIComponent(slug)}/theory`),
  getProblems: (topicSlug) => request(`/problems/topic/${encodeURIComponent(topicSlug)}`),
  getProblem: (slug) => request(`/problems/${encodeURIComponent(slug)}`),
  run: (code, slug) => post("/execute/run", { code, slug }),
  submit: (code, slug) => post("/execute/submit", { code, slug }),
};
