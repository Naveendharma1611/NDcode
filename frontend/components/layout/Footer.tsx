import Link from "next/link";

const links = [
  { href: "/about", label: "About us" },
  { href: "/contact", label: "Contact" },
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
];

export default function Footer() {
  return (
    <footer className="border-t border-[#1e2638] py-10 text-sm text-[#9aa4b8]">
      <div className="mx-auto flex w-[min(1120px,100%-2.5rem)] flex-wrap justify-between gap-4">
        <span className="font-display text-base text-[#f4f6fb]">
          ND<span className="text-[#6de4df]">Code</span> · ndcode.live
        </span>
        <ul className="flex flex-wrap gap-5">
          {links.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="hover:text-[#f4f6fb]">{l.label}</Link>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}