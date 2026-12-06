export const MAX_QUERY = 300;

/** Checks the question before sending (docs/frontend.md §5.4: required, at most 300 characters).
 * Returns an error message, or null when the query is fine. The backend is the real validator. */
export function validateQuery(query: string): string | null {
  if (query.trim().length === 0) return "Type a question to start.";
  if (query.length > MAX_QUERY) return `Keep your question under ${MAX_QUERY} characters.`;
  return null;
}
