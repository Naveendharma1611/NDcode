"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/layout/Navbar";
import { authGet } from "@/lib/apiClient";
import { clearSession } from "@/services/auth";

type Stats = {
  enrolled_courses: number;
  completed_lessons: number;
  problems_solved: number;
  current_streak: number;
  overall_progress: number;
};

type Dashboard = {
  user: { name: string; email: string };
  stats: Stats;
  continue_learning: {
    course_slug: string;
    course_title: string;
    lesson_slug: string;
    lesson_title: string;
  } | null;
  bookmark_count: number;
};

const labels: Record<keyof Stats, string> = {
  enrolled_courses: "Enrolled courses",
  completed_lessons: "Completed lessons",
  problems_solved: "Problems solved",
  current_streak: "Day streak",
  overall_progress: "Overall progress (%)",
};

export default function DashboardPage() {
  const router = useRouter();
  const [data, setData] = useState<Dashboard | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    authGet<Dashboard>("/api/student/dashboard/")
      .then(setData)
      .catch((err: Error) => {
        if (err.message === "UNAUTHORIZED") {
          clearSession();
          router.replace("/login");
        } else {
          setError(err.message);
        }
      });
  }, [router]);

  return (
    <>
      <Navbar />
      <main className="mx-auto w-[min(1120px,100%-2.5rem)] py-16">
        {error && <p role="alert" className="text-[#ff8a8a]">{error}</p>}
        {!data && !error && <p className="text-[#9aa4b8]">Loading your dashboard...</p>}

        {data && (
          <>
            <h1 className="font-display text-4xl font-bold tracking-tight">
              Welcome back, {data.user.name}!
            </h1>
            <p className="mt-2 text-[#9aa4b8]">{data.user.email}</p>

            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {(Object.keys(labels) as (keyof Stats)[]).map((key) => (
                <div key={key} className="rounded-xl border border-[#1e2638] bg-[#101522] p-5">
                  <p className="text-sm text-[#9aa4b8]">{labels[key]}</p>
                  <p className="mt-2 font-display text-3xl font-bold">{data.stats[key]}</p>
                </div>
              ))}
            </div>

            <section className="mt-12 rounded-xl border border-[#1e2638] bg-[#101522] p-8">
              <h2 className="font-display text-xl font-semibold">Continue learning</h2>
              {data.continue_learning ? (
                <>
                  <p className="mt-2 text-[#9aa4b8]">
                    {data.continue_learning.course_title}: {data.continue_learning.lesson_title}
                  </p>
                  <Link
                    href={`/courses/${data.continue_learning.course_slug}/${data.continue_learning.lesson_slug}`}
                    className="mt-4 inline-block text-[#6de4df] hover:underline"
                  >
                    Go to lesson
                  </Link>
                </>
              ) : (
                <p className="mt-2 text-[#9aa4b8]">
                  You haven't completed a lesson yet. <Link href="/courses" className="text-[#6de4df]">Browse courses</Link> to begin.
                </p>
              )}
            </section>

            <p className="mt-6 text-sm text-[#9aa4b8]">Saved lessons: {data.bookmark_count}</p>
          </>
        )}
      </main>
    </>
  );
}