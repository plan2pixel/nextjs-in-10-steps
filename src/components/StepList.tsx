"use client";

import Link from "next/link";
import { steps } from "@/content/steps";
import { useDone } from "@/lib/progress";

export default function StepList() {
  const { done, reset } = useDone();
  return (
    <>
      {done.length > 0 && (
        <p className="mt-2 text-sm text-lime-300">
          {done.length} of {steps.length} steps done.{" "}
          <button type="button" onClick={reset} className="text-zinc-500 underline hover:text-zinc-300">Start over</button>
        </p>
      )}
      <ol className="mt-5 grid gap-3 sm:grid-cols-2">
        {steps.map((s) => {
          const ok = done.includes(s.n);
          return (
            <li key={s.n}>
              <Link href={`/step/${s.n}/`} className="group flex h-full gap-4 rounded-2xl border border-zinc-800 bg-zinc-900/60 p-4 transition hover:border-zinc-600 hover:bg-zinc-900">
                <span className={"grid size-10 shrink-0 place-items-center rounded-xl font-mono font-bold " + (ok ? "bg-lime-400 text-zinc-950" : "bg-zinc-800 text-zinc-300")}>
                  {ok ? "✓" : s.n}
                </span>
                <span>
                  <span className="block font-semibold text-white group-hover:text-lime-300">{s.title}</span>
                  <span className="block text-sm text-zinc-400">{s.goal}</span>
                </span>
              </Link>
            </li>
          );
        })}
      </ol>
    </>
  );
}
