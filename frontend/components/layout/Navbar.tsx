import Link from "next/link";

const links = [
  { href: "/#languages", label: "Learn" },
  { href: "/#practice", label: "Practice" },
  { href: "/#path", label: "Roadmaps" },
  { href: "/#interview", label: "Interview prep" },
  { href: "/#projects", label: "Projects" },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-20 border-b border-[#1e2638] bg-[#080b13]/85 backdrop-blur">
      <div className="mx-auto flex min-h-16 w-[min(1120px,100%-2.5rem)] items-center gap-6">
        <Link href="/" className="font-display text-xl font-bold">
          ND<span className="text-[#6de4df]">Code</span>
        </Link>
        <nav aria-label="Main" className="ml-auto hidden md:block">
          <ul className="flex gap-5">
            {links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-sm text-[#9aa4b8] hover:text-[#f4f6fb]">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="ml-auto flex items-center gap-3 md:ml-0">
          <Link href="/login" className="rounded-lg border border-[#1e2638] px-4 py-2 text-sm">
            Login
          </Link>
          <Link href="/register" className="rounded-lg bg-[#9b8cff] px-4 py-2 text-sm font-semibold text-[#0a0c16]">
            Get started
          </Link>
        </div>
      </div>
    </header>
  );
}