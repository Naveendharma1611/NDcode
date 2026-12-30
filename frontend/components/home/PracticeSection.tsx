import Disclosure from "@/components/ui/Disclosure";

const faqs = [
  { q: "Who is NDCode for?", a: "Students in BCA, MCA, BSc, BE and BTech programs, freshers, job seekers, and developers moving into Python, data science or AI/ML.", open: true },
  { q: "Is it free to start?", a: "You can create an account and start learning right away. Pricing for advanced features will be shown on the account page before you pay for anything." },
  { q: "Can I track my progress?", a: "Yes. Mark lessons complete, bookmark topics, and follow your progress on the student dashboard." },
  { q: "Where are the lessons written?", a: "Course content is added and updated by NDCode administrators through the content management system, so lessons stay current." },
];

export default function PracticeSection() {
  return (
    <div className="grid gap-12 lg:grid-cols-[1fr_1.3fr]">
      <div>
        <h2 className="font-display text-4xl font-bold tracking-tight">Practice that checks your work</h2>
        <div className="mt-6 space-y-4 max-w-[46ch] text-[#9aa4b8]">
          <p>Every problem has visible sample tests and hidden tests. Your submission is run in an isolated environment, and you see which cases passed, failed or timed out.</p>
          <p><strong className="font-semibold text-[#f4f6fb]">Python, C, C++, Java and JavaScript</strong> are supported in the coding practice editor and in the online compiler.</p>
          <p>Your submission history stays with your profile, so you can see how a solution improved over time.</p>
        </div>
      </div>
      <div>
        {faqs.map((f) => (
          <Disclosure key={f.q} question={f.q} answer={f.a} defaultOpen={f.open} />
        ))}
      </div>
    </div>
  );
}