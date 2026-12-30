const stages = [
  { label: "Stage 1", title: "Learn", desc: "Read short lessons with examples, output and common mistakes.", color: "border-[#9b8cff]" },
  { label: "Stage 2", title: "Practice", desc: "Solve problems in an editor that checks your code against test cases.", color: "border-[#7c7fd9]" },
  { label: "Stage 3", title: "Prepare", desc: "Work through interview questions and timed multiple-choice tests.", color: "border-[#5fbfc0]" },
  { label: "Stage 4", title: "Build", desc: "Ship guided projects that you can add to your portfolio.", color: "border-[#6de4df]" },
];

export default function LearningPath() {
  return (
    <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
      {stages.map((s) => (
        <li key={s.title} className={`border-t-2 ${s.color} pt-6 pr-6`}>
          <span className="font-mono text-sm text-[#9aa4b8]">{s.label}</span>
          <h3 className="mt-2 font-display text-xl font-semibold">{s.title}</h3>
          <p className="mt-2 text-sm text-[#9aa4b8]">{s.desc}</p>
        </li>
      ))}
    </ol>
  );
}