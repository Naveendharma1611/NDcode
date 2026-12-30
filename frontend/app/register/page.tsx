"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import Navbar from "@/components/layout/Navbar";
import { registerUser, saveSession } from "@/services/auth";

export default function RegisterPage() {
  const router = useRouter();
  const [form, setForm] = useState({ full_name: "", email: "", password: "", confirm_password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const update = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm({ ...form, [key]: e.target.value });

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const tokens = await registerUser(form);
      saveSession(tokens);
      router.push("/dashboard");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Registration failed.");
    } finally {
      setLoading(false);
    }
  }

  const fields: { key: keyof typeof form; label: string; type: string; auto: string }[] = [
    { key: "full_name", label: "Full name", type: "text", auto: "name" },
    { key: "email", label: "Email", type: "email", auto: "email" },
    { key: "password", label: "Password", type: "password", auto: "new-password" },
    { key: "confirm_password", label: "Confirm password", type: "password", auto: "new-password" },
  ];

  return (
    <>
      <Navbar />
      <main className="mx-auto w-[min(440px,100%-2.5rem)] py-20">
        <h1 className="font-display text-4xl font-bold tracking-tight">Create your account</h1>
        <p className="mt-2 text-[#9aa4b8]">Start learning in under a minute.</p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          {fields.map((f) => (
            <label key={f.key} className="block">
              <span className="text-sm text-[#9aa4b8]">{f.label}</span>
              <input
                type={f.type}
                required
                autoComplete={f.auto}
                value={form[f.key]}
                onChange={update(f.key)}
                className="mt-1 w-full rounded-lg border border-[#1e2638] bg-[#101522] px-4 py-3 outline-none focus:border-[#6de4df]"
              />
            </label>
          ))}

          {error && <p role="alert" className="text-sm text-[#ff8a8a]">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-[#9b8cff] px-5 py-3 font-semibold text-[#0a0c16] disabled:opacity-60"
          >
            {loading ? "Creating account..." : "Create account"}
          </button>
        </form>

        <p className="mt-6 text-sm text-[#9aa4b8]">
          Already have an account? <Link href="/login" className="text-[#6de4df]">Log in</Link>
        </p>
      </main>
    </>
  );
}