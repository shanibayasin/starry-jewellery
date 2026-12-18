export interface ApiErrorPayload {
  error?: unknown;
  fieldErrors?: Record<string, unknown>;
}

export function getApiErrorMessage(payload: ApiErrorPayload, fallback: string): string {
  if (typeof payload.error === 'string' && payload.error.trim()) {
    return payload.error;
  }

  const fieldMessages = Object.entries(payload.fieldErrors ?? {}).flatMap(([field, messages]) => {
    const values = Array.isArray(messages) ? messages : [messages];
    return values
      .filter((message): message is string => typeof message === 'string' && Boolean(message.trim()))
      .map((message) => `${field}: ${message}`);
  });
  return fieldMessages.length > 0 ? fieldMessages.join('; ') : fallback;
}
