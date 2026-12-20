"use client";

import { useState } from "react";
import { useDone } from "@/lib/progress";

export default function Quiz({ n, q, options, answer, why }: { n: number; q: string; options: string[]; answer: number; why: string }) {
  const [picked, setPicked] = useState<number | null>(null);
  const { mark } = useDone();
  const right = picked === answer;

  return (
    <section className="mt-10 rounded-2xl border border-zinc-800 bg-zinc-900 p-5 sm:p-6" aria-labelledby={`quiz-${n}`}>
      <p className="font-mono text-xs font-semibold tracking-wider text-lime-400 uppercase">Quick check</p>
      <h2 id={`quiz-${n}`} className="mt-1 text-lg font-bold text-white">{q}</h2>
      <div className="mt-4 grid gap-2">
        {options.map((o, i) => {
          const chosen = picked === i;
          const style =
            picked === null
              ? "border-zinc-700 hover:border-zinc-500 hover:bg-zinc-800"
              : i === answer && right
                ? "border-lime-400 bg-lime-400/10 text-lime-200"
                : chosen
                  ? "border-rose-400 bg-rose-400/10 text-rose-200"
                  : "border-zinc-800 text-zinc-500";
          return (
            <button
              key={i}
              type="button"
              disabled={right}
              onClick={() => {
                setPicked(i);
                if (i === answer) mark(n);
              }}
              className={"rounded-xl border px-4 py-3 text-left text-zinc-200 transition " + style}
            >
              {o}
            </button>
          );
        })}
      </div>
      {picked !== null && (
        <p className={"mt-4 text-sm " + (right ? "text-lime-300" : "text-rose-300")} role="status">
          {right ? "✓ Right! " + why : "Not quite. Have another go."}
        </p>
      )}
    </section>
  );
}
