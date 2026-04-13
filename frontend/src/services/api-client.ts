const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:3000";

export interface ApiRequestOptions extends Omit<RequestInit, "body"> {
  body?: unknown;
}

export async function apiRequest<T>(path: string, options: ApiRequestOptions = {}): Promise<T> {
  const response = await fetch(`${API_URL}${path}`, {
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      ...(options.headers ?? {})
    },
    ...options,
    body: options.body === undefined ? undefined : JSON.stringify(options.body)
  });

  if (!response.ok) {
    const rawBody = await response.text();

    if (rawBody) {
      let parsedMessage: string | null = null;

      try {
        const parsedBody = JSON.parse(rawBody) as { message?: string };
        parsedMessage = parsedBody.message ?? null;
      } catch {
        parsedMessage = null;
      }

      throw new Error(parsedMessage || rawBody);
    }

    throw new Error(`API request failed with status ${response.status}`);
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return (await response.json()) as T;
}
