import Link from "next/link";

export default function CtaBanner() {
  return (
    <div className="flex flex-wrap items-center justify-between gap-6 rounded-2xl border border-[#1e2638] bg-[#101522] p-8 md:p-12">
      <div>
        <h2 className="max-w-[18ch] font-display text-4xl font-bold tracking-tight">Start with the first lesson today.</h2>
        <p className="mt-3 text-[#9aa4b8]">Create a free account, pick a language, and write your first program.</p>
      </div>
      <div className="flex flex-wrap gap-3">
        <Link href="/register" className="rounded-lg bg-[#9b8cff] px-5 py-3 font-semibold text-[#0a0c16]">Get started</Link>
        <a href="#languages" className="rounded-lg border border-[#1e2638] px-5 py-3">Browse languages</a>
      </div>
    </div>
  );
}