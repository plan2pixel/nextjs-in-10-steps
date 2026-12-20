import type { ReactNode } from "react";

/** Renders `inline code` and **bold** inside lesson text. */
export function Rich({ text }: { text: string }) {
  const out: ReactNode[] = [];
  text.split(/(`[^`]+`|\*\*[^*]+\*\*)/g).forEach((part, i) => {
    if (part.startsWith("`")) out.push(<code key={i} className="rounded bg-zinc-800 px-1.5 py-0.5 font-mono text-[0.9em] text-lime-300">{part.slice(1, -1)}</code>);
    else if (part.startsWith("**")) out.push(<strong key={i} className="font-semibold text-white">{part.slice(2, -2)}</strong>);
    else if (part) out.push(part);
  });
  return <>{out}</>;
}
