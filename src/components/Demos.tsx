"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type ReactNode } from "react";
import type { DemoKey } from "@/content/steps";
import type { Game } from "@/content/games";

const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

function Browser({ url, children }: { url: string; children: ReactNode }) {
  return (
    <div className="overflow-hidden rounded-xl border border-zinc-700 bg-white text-zinc-900 shadow-2xl shadow-black/40">
      <div className="flex items-center gap-2 border-b border-zinc-200 bg-zinc-100 px-3 py-2">
        <span className="flex gap-1.5" aria-hidden>
          <span className="size-2.5 rounded-full bg-rose-400" />
          <span className="size-2.5 rounded-full bg-amber-400" />
          <span className="size-2.5 rounded-full bg-emerald-400" />
        </span>
        <span className="ml-2 flex-1 truncate rounded-md bg-white px-3 py-1 font-mono text-xs text-zinc-500">{url}</span>
      </div>
      <div className="min-h-40">{children}</div>
    </div>
  );
}

function Terminal() {
  const lines: [string, string][] = [
    ["text-lime-400", "$ npx create-next-app@latest my-games"],
    ["text-zinc-300", "✔ Would you like to use TypeScript? … Yes"],
    ["text-zinc-300", "✔ Would you like to use Tailwind CSS? … Yes"],
    ["text-zinc-300", "✔ Would you like to use App Router? … Yes"],
    ["text-zinc-500", "Creating a new Next.js app in ./my-games"],
    ["text-lime-300", "Success! Created my-games"],
    ["text-lime-400", "$ cd my-games && npm run dev"],
    ["text-zinc-300", "  ▲ Next.js"],
    ["text-zinc-300", "  - Local: http://localhost:3000"],
    ["text-lime-300", " ✓ Ready in 1.2s"],
  ];
  return (
    <div className="overflow-x-auto rounded-xl border border-zinc-800 bg-black p-4 font-mono text-[13px] leading-6">
      {lines.map(([c, l], i) => (
        <div key={i} className={c + " whitespace-pre"}>{l}</div>
      ))}
    </div>
  );
}

function LayoutDemo() {
  const [page, setPage] = useState<"home" | "about">("home");
  return (
    <div>
      <div className="mb-3 flex gap-2">
        {(["home", "about"] as const).map((p) => (
          <button key={p} type="button" onClick={() => setPage(p)} className={"rounded-lg px-3 py-1.5 text-sm font-medium " + (page === p ? "bg-lime-400 text-zinc-950" : "bg-zinc-800 text-zinc-300 hover:bg-zinc-700")}>
            Go to {p === "home" ? "/" : "/about"}
          </button>
        ))}
      </div>
      <Browser url={`localhost:3000${page === "home" ? "/" : "/about"}`}>
        <header className="relative border-b border-dashed border-lime-500 bg-lime-50 p-3 font-bold">
          🎮 My games
          <span className="absolute top-2 right-2 rounded bg-lime-500 px-1.5 py-0.5 font-mono text-[10px] text-white">layout.tsx</span>
        </header>
        <div key={page} className="relative animate-[fade_.35s_ease] border-b border-dashed border-sky-400 bg-sky-50 p-6">
          <span className="absolute top-2 right-2 rounded bg-sky-500 px-1.5 py-0.5 font-mono text-[10px] text-white">{page === "home" ? "page.tsx" : "about/page.tsx"}</span>
          <h3 className="text-xl font-bold">{page === "home" ? "My games" : "About me"}</h3>
          <p className="text-sm text-zinc-600">{page === "home" ? "Welcome! This is my first Next.js page." : "I make small games for fun."}</p>
        </div>
        <footer className="relative bg-lime-50 p-3 text-xs text-zinc-500">Made with Next.js</footer>
      </Browser>
      <p className="mt-3 text-sm text-zinc-400">Switch pages and watch: only the blue part changes. The green layout stays put.</p>
    </div>
  );
}

function Counter() {
  const [likes, setLikes] = useState(0);
  return (
    <Browser url="localhost:3000/games/bin-catch">
      <div className="p-6">
        <h3 className="text-xl font-bold">🗑️ Bin Catch</h3>
        <p className="mb-4 text-sm text-zinc-600">This button is a real client component. Its state lives in your browser.</p>
        <button type="button" onClick={() => setLikes(likes + 1)} className="rounded-lg bg-pink-500 px-4 py-2 font-semibold text-white transition active:scale-95 hover:bg-pink-400">
          ♥ {likes}
        </button>
        {likes >= 5 && <p className="mt-3 text-sm text-pink-600">You really like this game! 💖</p>}
      </div>
    </Browser>
  );
}

function LoadingDemo() {
  const [state, setState] = useState<"idle" | "loading" | "done">("idle");
  const go = () => {
    setState("loading");
    window.setTimeout(() => setState("done"), 1400);
  };
  return (
    <div>
      <button type="button" onClick={go} disabled={state === "loading"} className="mb-3 rounded-lg bg-lime-400 px-4 py-2 text-sm font-semibold text-zinc-950 hover:bg-lime-300 disabled:opacity-60">
        {state === "idle" ? "Visit /games" : state === "loading" ? "Loading…" : "Visit again"}
      </button>
      <Browser url="localhost:3000/games">
        {state === "loading" ? (
          <div className="animate-pulse space-y-3 p-6">
            <div className="h-6 w-1/3 rounded bg-zinc-200" />
            <div className="h-4 rounded bg-zinc-200" />
            <div className="h-4 w-2/3 rounded bg-zinc-200" />
            <p className="pt-2 font-mono text-[11px] text-zinc-400">loading.tsx</p>
          </div>
        ) : state === "done" ? (
          <div className="p-6">
            <h3 className="text-xl font-bold">All games</h3>
            <p className="text-sm text-zinc-600">The data arrived, so page.tsx replaced the loading screen.</p>
          </div>
        ) : (
          <p className="p-6 text-sm text-zinc-500">Press the button to visit the page.</p>
        )}
      </Browser>
    </div>
  );
}

function Deploy() {
  const items = ["npm run build works with no errors", "Code is pushed to GitHub", "Deployed on Vercel or GitHub Pages", "Opened the live link on a phone", "Added it to Tinkerbin"];
  const [ticked, setTicked] = useState<boolean[]>(items.map(() => false));
  const all = ticked.every(Boolean);
  return (
    <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-5">
      <ul className="space-y-2">
        {items.map((it, i) => (
          <li key={it}>
            <label className="flex cursor-pointer items-center gap-3 text-zinc-200">
              <input type="checkbox" checked={ticked[i]} onChange={() => setTicked(ticked.map((t, j) => (j === i ? !t : t)))} className="size-5 accent-lime-400" />
              <span className={ticked[i] ? "text-zinc-500 line-through" : ""}>{it}</span>
            </label>
          </li>
        ))}
      </ul>
      {all && <p className="mt-4 font-semibold text-lime-300">🚀 You shipped it. Well done!</p>}
    </div>
  );
}

export default function Demo({ kind, games, builtAt }: { kind: DemoKey; games: Game[]; builtAt: string }) {
  switch (kind) {
    case "terminal":
      return <Terminal />;
    case "page":
      return (
        <Browser url="localhost:3000/">
          <main className="p-8">
            <h1 className="text-3xl font-bold">My games</h1>
            <p>Welcome! This is my first Next.js page.</p>
          </main>
        </Browser>
      );
    case "layout":
      return <LayoutDemo />;
    case "links":
    case "dynamic":
      return (
        <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-5">
          <p className="text-zinc-300">
            {kind === "links"
              ? "This site has a tiny demo app built with exactly the code from these steps. Its pages use Link, so moving around is instant."
              : "Each of these is the same page file, app/demo/games/[slug]/page.tsx, built once per game:"}
          </p>
          <div className="mt-4 grid gap-2 sm:grid-cols-2">
            {(kind === "links" ? games.slice(0, 2) : games).map((g) => (
              <Link key={g.slug} href={`/demo/games/${g.slug}/`} className="flex items-center gap-3 rounded-lg border border-zinc-700 px-3 py-2 text-zinc-200 hover:border-lime-400 hover:text-white">
                <span aria-hidden>{g.emoji}</span>
                <span className="font-mono text-sm">/games/{g.slug}</span>
              </Link>
            ))}
          </div>
          <Link href="/demo/games/" className="mt-4 inline-block rounded-lg bg-lime-400 px-4 py-2 text-sm font-semibold text-zinc-950 hover:bg-lime-300">Open the demo app →</Link>
        </div>
      );
    case "client":
      return <Counter />;
    case "data":
      return (
        <Browser url="localhost:3000/games">
          <div className="p-6">
            <h3 className="text-xl font-bold">All games</h3>
            <ul className="mt-2 divide-y divide-zinc-100 text-sm">
              {games.map((g) => (
                <li key={g.slug} className="flex justify-between py-1.5">
                  <span>{g.emoji} {g.name}</span>
                  <span className="text-zinc-500">{g.plays.toLocaleString("en-GB")} plays</span>
                </li>
              ))}
            </ul>
            <p className="mt-3 font-mono text-[11px] text-zinc-400">This list was loaded on the server when the site was built, at {builtAt}. The play counts are made up.</p>
          </div>
        </Browser>
      );
    case "image":
      return (
        <Browser url="localhost:3000/">
          <div className="flex items-center gap-6 p-6">
            <Image src={`${BASE}/rocket.svg`} alt="A cartoon rocket" width={120} height={120} priority />
            <div>
              <h3 className="text-xl font-bold">Ready for launch</h3>
              <p className="text-sm text-zinc-600">This picture is a real next/image, served from the public folder.</p>
            </div>
          </div>
        </Browser>
      );
    case "loading":
      return <LoadingDemo />;
    case "deploy":
      return <Deploy />;
  }
}
