export interface ProductValidationIssue {
  path: readonly PropertyKey[];
  message: string;
}

export interface ProductValidationErrorResponse {
  error: string;
  fieldErrors: Record<string, string[]>;
}

export function formatProductValidationIssues(
  issues: readonly ProductValidationIssue[],
  fallback: string
): ProductValidationErrorResponse {
  const fieldErrors: Record<string, string[]> = {};

  for (const issue of issues) {
    const field = issue.path.length > 0 ? issue.path.map(String).join('.') : 'product';
    const messages = fieldErrors[field] ?? [];
    if (!messages.includes(issue.message)) messages.push(issue.message);
    fieldErrors[field] = messages;
  }

  const error = Object.entries(fieldErrors)
    .map(([field, messages]) => `${field}: ${messages.join(', ')}`)
    .join('; ');

  return { error: error || fallback, fieldErrors };
}
