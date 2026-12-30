const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://127.0.0.1:8000";

function authHeaders(): Record<string, string> {
  const token = typeof window !== "undefined" ? localStorage.getItem("ndcode_access") : null;
  return token ? { Authorization: `Bearer ${token}` } : {};
}

export async function apiGet<T>(path: string): Promise<T> {
  const res = await fetch(`${API_URL}${path}`, { headers: authHeaders() });
  if (res.status === 404) throw new Error("NOT_FOUND");
  if (!res.ok) throw new Error("Could not load this content. Please try again.");
  return res.json() as Promise<T>;
}

export async function authPost<T>(path: string): Promise<T> {
  const token = localStorage.getItem("ndcode_access");
  if (!token) throw new Error("LOGIN_REQUIRED");
  const res = await fetch(`${API_URL}${path}`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}` },
  });
  if (res.status === 401) throw new Error("LOGIN_REQUIRED");
  if (!res.ok) throw new Error("Could not save your progress. Please try again.");
  return res.json() as Promise<T>;
}

export async function authGet<T>(path: string): Promise<T> {
  const token =
    typeof window !== "undefined"
      ? localStorage.getItem("ndcode_access")
      : null;

  if (!token) throw new Error("LOGIN_REQUIRED");

  const res = await fetch(`${API_URL}${path}`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (res.status === 401) {
    throw new Error("LOGIN_REQUIRED");
  }

  if (!res.ok) {
    throw new Error("Could not load dashboard.");
  }

  return res.json() as Promise<T>;
}