export default function CodeEditorPreview() {
  return (
    <figure className="overflow-hidden rounded-2xl border border-[#1e2638] bg-[#101522] shadow-2xl">
      <div className="flex items-center gap-2 border-b border-[#1e2638] px-4 py-3 font-mono text-xs text-[#9aa4b8]">
        <span className="h-2.5 w-2.5 rounded-full bg-[#2a3348]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#2a3348]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#2a3348]" />
        <span className="ml-2">fizzbuzz.py</span>
      </div>
      <pre className="overflow-x-auto p-5 font-mono text-sm leading-7">
        <span className="text-[#56607a]"># Print 1 to n, swapping multiples of 3 and 5</span>
        {"\n"}
        <span className="text-[#9b8cff]">def</span> <span className="text-[#6de4df]">fizzbuzz</span>(n):
        {"\n    "}
        <span className="text-[#9b8cff]">for</span> i <span className="text-[#9b8cff]">in</span>{" "}
        <span className="text-[#6de4df]">range</span>(<span className="text-[#f4a6c4]">1</span>, n + <span className="text-[#f4a6c4]">1</span>):
        {"\n        "}
        <span className="text-[#9b8cff]">if</span> i % <span className="text-[#f4a6c4]">15</span> =={" "}
        <span className="text-[#f4a6c4]">0</span>:
        {"\n            "}
        <span className="text-[#9b8cff]">yield</span> <span className="text-[#e9c98a]">"FizzBuzz"</span>
        {"\n        "}
        <span className="text-[#9b8cff]">elif</span> i % <span className="text-[#f4a6c4]">3</span> =={" "}
        <span className="text-[#f4a6c4]">0</span>:
        {"\n            "}
        <span className="text-[#9b8cff]">yield</span> <span className="text-[#e9c98a]">"Fizz"</span>
        {"\n        "}
        <span className="text-[#9b8cff]">elif</span> i % <span className="text-[#f4a6c4]">5</span> =={" "}
        <span className="text-[#f4a6c4]">0</span>:
        {"\n            "}
        <span className="text-[#9b8cff]">yield</span> <span className="text-[#e9c98a]">"Buzz"</span>
        {"\n        "}
        <span className="text-[#9b8cff]">else</span>:
        {"\n            "}
        <span className="text-[#9b8cff]">yield</span> <span className="text-[#6de4df]">str</span>(i)
        {"\n\n"}
        <span className="text-[#9b8cff]">print</span>(<span className="text-[#e9c98a]">", "</span>.join(
        <span className="text-[#6de4df]">fizzbuzz</span>(<span className="text-[#f4a6c4]">15</span>)))
      </pre>
      <div className="border-t border-[#1e2638] px-5 py-3 font-mono text-sm text-[#9aa4b8]">
        <span className="text-[#6de4df]">Run</span> &nbsp;1, 2, Fizz, 4, Buzz, Fizz, 7, 8, Fizz, Buzz, 11, Fizz, 13, 14, FizzBuzz
      </div>
    </figure>
  );
}