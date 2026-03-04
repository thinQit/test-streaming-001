type ApiOptions = RequestInit & { params?: Record<string, string | number> };

const baseUrl = process.env.NEXT_PUBLIC_API_URL || '';

function buildUrl(path: string, params?: Record<string, string | number>) {
  const url = new URL(path, baseUrl || 'http://localhost:3000');
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      url.searchParams.set(key, String(value));
    });
  }
  return baseUrl ? url.toString() : url.pathname + url.search;
}

async function request<T>(method: string, path: string, options: ApiOptions = {}) {
  const { params, ...init } = options;
  const response = await fetch(buildUrl(path, params), {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...(init.headers || {})
    },
    ...init
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(error || 'Request failed');
  }

  return (await response.json()) as T;
}

export const api = {
  get: <T>(path: string, options?: ApiOptions) => request<T>('GET', path, options),
  post: <T>(path: string, body?: unknown, options?: ApiOptions) =>
    request<T>('POST', path, { ...options, body: JSON.stringify(body) }),
  put: <T>(path: string, body?: unknown, options?: ApiOptions) =>
    request<T>('PUT', path, { ...options, body: JSON.stringify(body) }),
  patch: <T>(path: string, body?: unknown, options?: ApiOptions) =>
    request<T>('PATCH', path, { ...options, body: JSON.stringify(body) }),
  delete: <T>(path: string, options?: ApiOptions) =>
    request<T>('DELETE', path, options)
};

export default api;
