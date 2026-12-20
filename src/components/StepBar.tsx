"use client";

import Link from "next/link";
import { steps } from "@/content/steps";
import { useDone } from "@/lib/progress";

/** Ten little segments: done steps are lime, the current one is white. */
export default function StepBar({ current }: { current: number }) {
  const { done } = useDone();
  return (
    <nav aria-label="Steps" className="flex gap-1">
      {steps.map((s) => (
        <Link
          key={s.n}
          href={`/step/${s.n}/`}
          title={`Step ${s.n}: ${s.title}`}
          aria-current={s.n === current ? "step" : undefined}
          className="group flex-1 py-2"
        >
          <span className={"block h-1.5 rounded-full transition " + (s.n === current ? "bg-white" : done.includes(s.n) ? "bg-lime-400" : "bg-zinc-800 group-hover:bg-zinc-600")} />
        </Link>
      ))}
    </nav>
  );
}
