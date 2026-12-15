const PLACEHOLDER_REVIEW_PATTERN =
  /\b(?:placeholder|lorem ipsum|dummy(?:\s+(?:review|comment|text))?|sample\s+(?:review|comment|text)|test\s+(?:review|comment|text)|your review here|no comment)\b/i;

export function isDisplayableReviewComment(comment: unknown): comment is string {
  if (typeof comment !== 'string') return false;
  const normalized = comment.trim();
  return normalized.length >= 15 && !PLACEHOLDER_REVIEW_PATTERN.test(normalized);
}
