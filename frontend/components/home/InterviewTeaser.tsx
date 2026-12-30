export default function InterviewTeaser() {
  return (
    <div>
      <h2 className="font-display text-4xl font-bold tracking-tight">Interview preparation</h2>
      <p className="mt-3 max-w-prose text-[#9aa4b8]">Questions grouped by language and topic, with explanations, example code and difficulty filters.</p>
      <div className="mt-8 grid gap-8 text-[#9aa4b8] md:grid-cols-2">
        <p>Search questions, bookmark the ones you miss, and take mock quizzes to see where you stand before the real interview.</p>
        <p>Topics include Python, C, C++, Java, SQL, JavaScript, HTML and CSS, data structures, and machine learning.</p>
      </div>
    </div>
  );
}