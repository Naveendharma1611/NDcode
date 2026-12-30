export default function Disclosure({ question, answer, defaultOpen = false }: { question: string; answer: string; defaultOpen?: boolean }) {
  return (
    <details open={defaultOpen} className="group border-b border-[#1e2638] py-5 first:border-t">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-lg font-semibold">
        {question}
        <span className="font-mono text-2xl leading-none text-[#9aa4b8] group-open:text-[#6de4df]">
          <span className="group-open:hidden">+</span>
          <span className="hidden group-open:inline">–</span>
        </span>
      </summary>
      <p className="mt-3 max-w-prose text-[#9aa4b8]">{answer}</p>
    </details>
  );
}