/**
 * Exercise 1: replace `unknown` with a safe implementation.
 * Goal: return a normalized incident short description or a useful fallback.
 */
export function normalizeShortDescription(value: unknown): string {
  if (typeof value !== "string") {
    return "No short description provided";
  }

  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : "No short description provided";
}
