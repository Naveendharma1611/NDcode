"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import Navbar from "@/components/layout/Navbar";
import { loginUser, saveSession } from "@/services/auth";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const tokens = await loginUser(email, password);
      saveSession(tokens);
      router.push("/dashboard");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login failed.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <Navbar />
      <main className="mx-auto w-[min(440px,100%-2.5rem)] py-20">
        <h1 className="font-display text-4xl font-bold tracking-tight">Log in</h1>
        <p className="mt-2 text-[#9aa4b8]">Welcome back. Pick up where you left off.</p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          <label className="block">
            <span className="text-sm text-[#9aa4b8]">Email</span>
            <input
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1 w-full rounded-lg border border-[#1e2638] bg-[#101522] px-4 py-3 outline-none focus:border-[#6de4df]"
            />
          </label>
          <label className="block">
            <span className="text-sm text-[#9aa4b8]">Password</span>
            <input
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1 w-full rounded-lg border border-[#1e2638] bg-[#101522] px-4 py-3 outline-none focus:border-[#6de4df]"
            />
          </label>

          {error && <p role="alert" className="text-sm text-[#ff8a8a]">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-[#9b8cff] px-5 py-3 font-semibold text-[#0a0c16] disabled:opacity-60"
          >
            {loading ? "Logging in..." : "Log in"}
          </button>
        </form>

        <p className="mt-6 text-sm text-[#9aa4b8]">
          New to NDCode? <Link href="/register" className="text-[#6de4df]">Create an account</Link>
        </p>
      </main>
    </>
  );
}