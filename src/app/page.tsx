import Link from "next/link";
import StepList from "@/components/StepList";

export default function Home() {
  return (
    <main className="mx-auto max-w-5xl px-4 sm:px-6">
      <section className="py-14 sm:py-20">
        <p className="font-mono text-sm text-lime-400">A hands-on tutorial · about an hour</p>
        <h1 className="mt-3 max-w-3xl text-4xl font-black tracking-tight text-balance text-white sm:text-6xl">
          Learn Next.js in <span className="text-lime-400">10 steps</span>
        </h1>
        <p className="mt-5 max-w-2xl text-lg text-zinc-400">
          Build a little game catalogue from scratch. Each step is short, shows the exact files to write, has a live demo
          you can poke at, and ends with a one-question check.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/step/1/" className="rounded-xl bg-lime-400 px-6 py-3 font-bold text-zinc-950 hover:bg-lime-300">Start step 1 →</Link>
          <Link href="/demo/games/" className="rounded-xl px-6 py-3 font-semibold text-zinc-200 ring-1 ring-zinc-700 hover:bg-zinc-900">See what you'll build</Link>
        </div>
      </section>
      <section>
        <h2 className="text-xl font-bold text-white">The steps</h2>
        <StepList />
      </section>
    </main>
  );
}
