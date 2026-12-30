"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { apiGet } from "@/lib/apiClient";

type LessonItem = {
  title: string;
  slug: string;
  order: number;
  completed: boolean;
};

type CourseDetail = {
  title: string;
  description: string;
  difficulty: string;
  language: string;
  lessons: LessonItem[];
};

function CourseDetailContent() {
  const { slug } = useParams<{ slug: string }>();

  const [course, setCourse] = useState<CourseDetail | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    apiGet<CourseDetail>(`/api/courses/${slug}/`)
      .then(setCourse)
      .catch((e: Error) =>
        setError(
          e.message === "NOT_FOUND"
            ? "This course doesn't exist yet."
            : e.message
        )
      );
  }, [slug]);

  return (
    <main className="mx-auto w-[min(1120px,100%-2.5rem)] py-16">
      {error && (
        <p role="alert" className="text-[#ff8a8a]">
          {error}
        </p>
      )}

      {!course && !error && (
        <p className="text-[#9aa4b8]">Loading course...</p>
      )}

      {course && (
        <>
          <p className="font-mono text-sm text-[#6de4df]">
            {course.language} · {course.difficulty}
          </p>

          <h1 className="mt-2 font-display text-4xl font-bold tracking-tight">
            {course.title}
          </h1>

          <p className="mt-3 max-w-prose text-[#9aa4b8]">
            {course.description}
          </p>

          {course.lessons.length === 0 ? (
            <p className="mt-10 text-[#9aa4b8]">
              Lessons for this course are being added.
            </p>
          ) : (
            <ol className="mt-10 divide-y divide-[#1e2638] border-y border-[#1e2638]">
              {course.lessons.map((lesson) => (
                <li key={lesson.slug}>
                  <Link
                    href={`/courses/${slug}/${lesson.slug}`}
                    className="flex items-center justify-between gap-4 py-4 hover:text-[#6de4df]"
                  >
                    <span>{lesson.title}</span>

                    {lesson.completed && (
                      <span className="text-sm text-[#6de4df]">
                        Completed
                      </span>
                    )}
                  </Link>
                </li>
              ))}
            </ol>
          )}
        </>
      )}
    </main>
  );
}

export default function CourseDetailPage() {
  return (
    <>
      <Navbar />

      <Suspense
        fallback={
          <main className="mx-auto w-[min(1120px,100%-2.5rem)] py-16">
            <p className="text-[#9aa4b8]">
              Loading course...
            </p>
          </main>
        }
      >
        <CourseDetailContent />
      </Suspense>

      <Footer />
    </>
  );
}