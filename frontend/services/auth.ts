import { apiPost } from "@/lib/api";

type Tokens = { access: string; refresh: string };

export type RegisterInput = {
  full_name: string;
  email: string;
  password: string;
  confirm_password: string;
};

export const registerUser = (data: RegisterInput) =>
  apiPost<Tokens>("/api/auth/register/", data);

export const loginUser = (email: string, password: string) =>
  apiPost<Tokens>("/api/auth/login/", { username: email, password });

export function saveSession(tokens: Tokens) {
  localStorage.setItem("ndcode_access", tokens.access);
  localStorage.setItem("ndcode_refresh", tokens.refresh);
}

export function clearSession() {
  localStorage.removeItem("ndcode_access");
  localStorage.removeItem("ndcode_refresh");
}