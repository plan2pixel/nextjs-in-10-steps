import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Code from "@/components/Code";
import Demo from "@/components/Demos";
import Quiz from "@/components/Quiz";
import { Rich } from "@/components/Rich";
import StepBar from "@/components/StepBar";
import Tree from "@/components/Tree";
import { games } from "@/content/games";
import { getStep, steps } from "@/content/steps";

export function generateStaticParams() {
  return steps.map((s) => ({ n: String(s.n) }));
}

export async function generateMetadata({ params }: { params: Promise<{ n: string }> }): Promise<Metadata> {
  const s = getStep(Number((await params).n));
  return { title: s ? `Step ${s.n}: ${s.title} · Next.js in 10 Steps` : "Next.js in 10 Steps" };
}

export default async function StepPage({ params }: { params: Promise<{ n: string }> }) {
  const step = getStep(Number((await params).n));
  if (!step) notFound();
  const prev = getStep(step.n - 1);
  const next = getStep(step.n + 1);
  // Worked out at build time: that's the point of the step 7 demo.
  const builtAt = new Date().toLocaleString("en-GB", { dateStyle: "medium", timeStyle: "short", timeZone: "Europe/London" });

  return (
    <main className="mx-auto max-w-3xl px-4 pt-6 sm:px-6">
      <StepBar current={step.n} />
      <p className="mt-8 font-mono text-sm text-lime-400">Step {step.n} of {steps.length}</p>
      <h1 className="mt-1 text-3xl font-black tracking-tight text-white sm:text-4xl">{step.title}</h1>
      <p className="mt-2 text-lg text-zinc-400">{step.goal}</p>

      <article className="mt-8 leading-7">
        {step.blocks.map((b, i) => {
          if (b.kind === "p") return <p key={i} className="my-4"><Rich text={b.text} /></p>;
          if (b.kind === "code") return <Code key={i} file={b.file} code={b.code} />;
          if (b.kind === "tree") return <Tree key={i} lines={b.lines} highlight={b.highlight} />;
          return (
            <p key={i} className="my-5 rounded-xl border-l-4 border-lime-400 bg-lime-400/5 px-4 py-3 text-zinc-200">
              💡 <Rich text={b.text} />
            </p>
          );
        })}
      </article>

      <section className="mt-10">
        <h2 className="mb-3 font-mono text-xs font-semibold tracking-wider text-zinc-500 uppercase">Live demo · {step.demoTitle}</h2>
        <Demo kind={step.demo} games={games} builtAt={builtAt} />
      </section>

      <Quiz n={step.n} {...step.quiz} />

      <nav className="mt-10 flex items-center justify-between gap-3">
        {prev ? (
          <Link href={`/step/${prev.n}/`} className="rounded-xl px-4 py-3 text-sm font-semibold text-zinc-300 ring-1 ring-zinc-700 hover:bg-zinc-900">← {prev.title}</Link>
        ) : <span />}
        {next ? (
          <Link href={`/step/${next.n}/`} className="rounded-xl bg-lime-400 px-4 py-3 text-sm font-bold text-zinc-950 hover:bg-lime-300">Step {next.n}: {next.title} →</Link>
        ) : (
          <Link href="/" className="rounded-xl bg-lime-400 px-4 py-3 text-sm font-bold text-zinc-950 hover:bg-lime-300">Finish 🎉</Link>
        )}
      </nav>
    </main>
  );
}
