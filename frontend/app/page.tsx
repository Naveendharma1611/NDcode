import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CodeEditorPreview from "@/components/home/CodeEditorPreview";
import LanguageIndex from "@/components/home/LanguageIndex";
import LearningPath from "@/components/home/LearningPath";
import PracticeSection from "@/components/home/PracticeSection";
import InterviewTeaser from "@/components/home/InterviewTeaser";
import CtaBanner from "@/components/home/CtaBanner";

const section = "mx-auto w-[min(1120px,100%-2.5rem)] border-t border-[#1e2638] py-20";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <section className="mx-auto grid w-[min(1120px,100%-2.5rem)] items-center gap-12 py-20 lg:grid-cols-[1.05fr_1fr]">
          <div>
            <h1 className="font-display text-5xl font-bold leading-[0.98] tracking-tight md:text-6xl">
              Master Programming. <span className="text-[#9b8cff]">Build Your Future.</span>
            </h1>
            <p className="mt-5 max-w-md text-lg text-[#9aa4b8]">
              Learn programming from fundamentals to advanced concepts. Practice coding, solve challenges, and prepare for real-world developer jobs.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#languages" className="rounded-lg bg-[#9b8cff] px-5 py-3 font-semibold text-[#0a0c16]">Start learning</a>
              <a href="#practice" className="rounded-lg border border-[#1e2638] px-5 py-3">Practice coding</a>
            </div>
            <p className="mt-9 font-mono text-sm text-[#6de4df]">Learn. Practice. Build. Become a Developer.</p>
          </div>
          <CodeEditorPreview />
        </section>

        <section id="languages" className={section}>
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <h2 className="font-display text-4xl font-bold tracking-tight">Start with a language</h2>
            <p className="max-w-sm text-[#9aa4b8]">Each language has its own course path, with lessons, notes, practice problems and interview questions.</p>
          </div>
          <LanguageIndex />
        </section>

        <section id="path" className={section}>
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <h2 className="font-display text-4xl font-bold tracking-tight">A path from first line to first job</h2>
            <p className="max-w-sm text-[#9aa4b8]">Work through the stages in order, or jump to the part you need.</p>
          </div>
          <LearningPath />
        </section>

        <section id="practice" className={section}>
          <PracticeSection />
        </section>

        <section id="interview" className={section}>
          <InterviewTeaser />
        </section>

        <section id="projects" className={section}>
          <h2 className="font-display text-4xl font-bold tracking-tight">Projects you can finish</h2>
          <p className="mt-3 max-w-prose text-[#9aa4b8]">Each project lists its prerequisites, steps, expected output and the skills you will practise.</p>
        </section>

        <section className={section}>
          <CtaBanner />
        </section>
      </main>
      <Footer />
    </>
  );
}