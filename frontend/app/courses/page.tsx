"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { apiGet } from "@/lib/apiClient";

type CourseSummary = { title: string; slug: string; description: string; difficulty: string; language: string };

export default function CoursesPage() {
  const [courses, setCourses] = useState<CourseSummary[] | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    apiGet<CourseSummary[]>("/api/courses/").then(setCourses).catch((e: Error) => setError(e.message));
  }, []);

  return (
    <>
      <Navbar />
      <main className="mx-auto w-[min(1120px,100%-2.5rem)] py-16">
        <h1 className="font-display text-4xl font-bold tracking-tight">Courses</h1>
        {error && <p role="alert" className="mt-6 text-[#ff8a8a]">{error}</p>}
        {!courses && !error && <p className="mt-6 text-[#9aa4b8]">Loading courses...</p>}
        {courses && courses.length === 0 && (
          <p className="mt-6 text-[#9aa4b8]">No courses are published yet.</p>
        )}
        {courses && courses.length > 0 && (
          <ul className="mt-8 divide-y divide-[#1e2638] border-y border-[#1e2638]">
            {courses.map((c) => (
              <li key={c.slug} className="flex flex-wrap items-center justify-between gap-4 py-5">
                <div>
                  <Link href={`/courses/${c.slug}`} className="font-display text-xl font-semibold hover:text-[#6de4df]">
                    {c.title}
                  </Link>
                  <p className="mt-1 text-sm text-[#9aa4b8]">{c.description}</p>
                </div>
                <span className="font-mono text-xs text-[#9b8cff]">{c.difficulty}</span>
              </li>
            ))}
          </ul>
        )}
      </main>
      <Footer />
    </>
  );
}
