const BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

async function request<T>(path: string, options?: any): Promise<T> {
  const { rawResponse, ...fetchOptions } = options || {};
  const res = await fetch(`${BASE_URL}${path}`, {
    ...fetchOptions,
    headers: {
      "Content-Type": "application/json",
      ...fetchOptions?.headers,
    },
  });
  if (rawResponse) {
    return res as unknown as T;
  }
  if (!res.ok) {
    throw new Error(`HTTP ${res.status}`);
  }
  return res.json();
}

export const http = {
  get: <T>(path: string, options?: any) => request<T>(path, { ...options, method: "GET" }),
  post: <T>(path: string, body?: unknown, options?: any) =>
    request<T>(path, { ...options, method: "POST", body: body ? JSON.stringify(body) : undefined }),
  put: <T>(path: string, body?: unknown, options?: any) =>
    request<T>(path, { ...options, method: "PUT", body: body ? JSON.stringify(body) : undefined }),
  delete: <T>(path: string, options?: any) => request<T>(path, { ...options, method: "DELETE" }),
};
