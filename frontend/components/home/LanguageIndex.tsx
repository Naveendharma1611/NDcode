import Link from "next/link";

const languages = [
  { name: "Python", slug: "python", level: "Beginner", icon: "Py", desc: "Syntax, data structures, functions, OOP and small real projects." },
  { name: "C Programming", slug: "c", level: "Beginner", icon: "C", desc: "Memory, pointers and the logic behind how programs run." },
  { name: "C++", slug: "cpp", level: "Intermediate", icon: "C++", desc: "Classes, templates and the STL for performance-focused code." },
  { name: "Java", slug: "java", level: "Intermediate", icon: "Jv", desc: "Object-oriented design, collections and exception handling." },
  { name: "JavaScript", slug: "javascript", level: "Beginner", icon: "JS", desc: "The language of the browser, from DOM basics to async code." },
  { name: "SQL", slug: "sql", level: "Beginner", icon: "SQL", desc: "Querying, joins, aggregation and database design." },
  { name: "HTML", slug: "html", level: "Beginner", icon: "</>", desc: "Structure and semantics for every page you will build." },
  { name: "CSS", slug: "css", level: "Beginner", icon: "CSS", desc: "Layout, responsive design and modern styling techniques." },
  { name: "React", slug: "react", level: "Intermediate", icon: "Re", desc: "Components, state and building interactive interfaces." },
  { name: "Django", slug: "django", level: "Intermediate", icon: "Dj", desc: "Models, views and REST APIs for production backends." },
  { name: "Data Structures and Algorithms", slug: "dsa", level: "Advanced", icon: "DS", desc: "Arrays, trees, graphs and the reasoning behind efficient solutions." },
  { name: "Machine Learning", slug: "machine-learning", level: "Advanced", icon: "ML", desc: "Models, evaluation and practical workflows with Python." },
];

export default function LanguageIndex() {
  return (
    <div className="divide-y divide-[#1e2638] border-y border-[#1e2638]">
      {languages.map((lang) => (
        <div key={lang.slug} className="grid grid-cols-[2.5rem_1fr] items-center gap-x-4 gap-y-1 py-4 md:grid-cols-[2.5rem_minmax(9rem,1.1fr)_2fr_7.5rem_auto]">
          <span className="grid h-10 w-10 place-items-center rounded-lg border border-[#1e2638] bg-[#101522] font-mono text-xs text-[#6de4df]">
            {lang.icon}
          </span>
          <h3 className="font-display text-lg font-semibold">{lang.name}</h3>
          <p className="col-span-2 text-sm text-[#9aa4b8] md:col-span-1">{lang.desc}</p>
          <span className="font-mono text-xs text-[#9b8cff]">{lang.level}</span>
          <Link href={`/courses/${lang.slug}`} className="justify-self-start whitespace-nowrap border-b border-[#1e2638] text-sm hover:border-[#6de4df] hover:text-[#6de4df] md:justify-self-end">
            Explore
          </Link>
        </div>
      ))}
    </div>
  );
}