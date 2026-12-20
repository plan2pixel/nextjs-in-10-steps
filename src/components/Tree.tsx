export default function Tree({ lines, highlight }: { lines: string[]; highlight?: string }) {
  return (
    <pre className="my-5 overflow-x-auto rounded-xl border border-dashed border-zinc-700 bg-zinc-900/50 p-4 font-mono text-[13px] leading-6 text-zinc-300">
      {lines.map((l, i) => (
        <span key={i} className={"block " + (highlight && l.includes(highlight) ? "text-lime-300" : "")}>
          {l.split("→").map((part, j) => (j ? <span key={j} className="text-zinc-500">→{part}</span> : part))}
        </span>
      ))}
    </pre>
  );
}
