export const MAX_SOURCE_CODE_LENGTH = 50_000;

export function validateExecutionPayload(body) {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return { error: "Request body must be a JSON object" };
  }

  const { code, slug } = body;
  if (typeof code !== "string" || code.trim().length === 0) {
    return { error: "Code must be a non-empty string" };
  }
  if (code.length > MAX_SOURCE_CODE_LENGTH) {
    return { error: `Code must be ${MAX_SOURCE_CODE_LENGTH} characters or fewer` };
  }
  if (typeof slug !== "string" || !/^[a-zA-Z0-9]+(?:[-_][a-zA-Z0-9]+)*$/.test(slug)) {
    return { error: "A valid problem slug is required" };
  }

  return { value: { code, slug } };
}
