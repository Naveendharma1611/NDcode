"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { apiGet, authPost } from "@/lib/apiClient";

type LessonDetail = {
  course: string;
  course_title: string;
  title: string;
  slug: string;
  content: string;
  completed: boolean;
  bookmarked: boolean;
  previous: string | null;
  next: string | null;
};

function LessonContent() {
  const { slug, lesson } = useParams<{
    slug: string;
    lesson: string;
  }>();

  const [data, setData] = useState<LessonDetail | null>(null);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    setData(null);
    setError("");
    setMessage("");

    apiGet<LessonDetail>(
      `/api/courses/${slug}/lessons/${lesson}/`
    )
      .then(setData)
      .catch((e: Error) =>
        setError(
          e.message === "NOT_FOUND"
            ? "This lesson doesn't exist yet."
            : e.message
        )
      );
  }, [slug, lesson]);

  function loginMessage(e: unknown, fallback: string) {
    const text = e instanceof Error ? e.message : "";

    return text === "LOGIN_REQUIRED"
      ? "Log in to save your progress."
      : fallback;
  }

  async function markComplete() {
    setSaving(true);
    setMessage("");

    try {
      await authPost(
        `/api/courses/${slug}/lessons/${lesson}/complete/`
      );

      setData((d) => (d ? { ...d, completed: true } : d));
      setMessage("Lesson marked as complete.");
    } catch (e) {
      setMessage(
        loginMessage(
          e,
          "Could not save your progress. Please try again."
        )
      );
    } finally {
      setSaving(false);
    }
  }

  async function toggleBookmark() {
    setMessage("");

    try {
      const res = await authPost<{ bookmarked: boolean }>(
        `/api/courses/${slug}/lessons/${lesson}/bookmark/`
      );

      setData((d) =>
        d ? { ...d, bookmarked: res.bookmarked } : d
      );

      setMessage(
        res.bookmarked
          ? "Saved to your bookmarks."
          : "Removed from your bookmarks."
      );
    } catch (e) {
      setMessage(
        loginMessage(
          e,
          "Could not update your bookmark. Please try again."
        )
      );
    }
  }

  return (
    <main className="mx-auto w-[min(760px,100%-2.5rem)] py-16">
      {error && (
        <p role="alert" className="text-[#ff8a8a]">
          {error}
        </p>
      )}

      {!data && !error && (
        <p className="text-[#9aa4b8]">Loading lesson...</p>
      )}

      {data && (
        <>
          <Link
            href={`/courses/${slug}`}
            className="text-sm text-[#9aa4b8] hover:text-[#f4f6fb]"
          >
            {data.course_title}
          </Link>

          <h1 className="mt-3 font-display text-4xl font-bold tracking-tight">
            {data.title}
          </h1>

          <div className="mt-8 whitespace-pre-wrap leading-7 text-[#f4f6fb]">
            {data.content}
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-3">
            <button
              onClick={markComplete}
              disabled={saving || data.completed}
              className="rounded-lg bg-[#9b8cff] px-5 py-3 font-semibold text-[#0a0c16] disabled:opacity-60"
            >
              {data.completed
                ? "Completed"
                : saving
                ? "Saving..."
                : "Mark as complete"}
            </button>

            <button
              onClick={toggleBookmark}
              className="rounded-lg border border-[#1e2638] px-5 py-3 hover:border-[#6de4df]"
            >
              {data.bookmarked ? "Bookmarked" : "Bookmark"}
            </button>

            {message && (
              <p className="w-full text-sm text-[#9aa4b8]">
                {message}
              </p>
            )}
          </div>

          <nav className="mt-12 flex justify-between gap-4 border-t border-[#1e2638] pt-6">
            {data.previous ? (
              <Link
                href={`/courses/${slug}/${data.previous}`}
                className="hover:text-[#6de4df]"
              >
                Previous lesson
              </Link>
            ) : (
              <span />
            )}

            {data.next ? (
              <Link
                href={`/courses/${slug}/${data.next}`}
                className="hover:text-[#6de4df]"
              >
                Next lesson
              </Link>
            ) : (
              <span />
            )}
          </nav>
        </>
      )}
    </main>
  );
}

export default function LessonPage() {
  return (
    <>
      <Navbar />

      <Suspense
        fallback={
          <main className="mx-auto w-[min(760px,100%-2.5rem)] py-16">
            <p className="text-[#9aa4b8]">
              Loading lesson...
            </p>
          </main>
        }
      >
        <LessonContent />
      </Suspense>

      <Footer />
    </>
  );
}