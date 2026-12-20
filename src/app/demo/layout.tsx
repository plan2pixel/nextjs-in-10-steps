import Link from "next/link";

// The demo app gets its own light look, like a brand new project would.
export default function DemoLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto max-w-3xl px-4 pt-6 sm:px-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-lime-400/30 bg-lime-400/10 px-4 py-2 text-sm text-lime-200">
        <span>🧪 You're in the demo app, built with the code from the steps.</span>
        <Link href="/step/5/" className="font-semibold underline hover:text-white">← Back to the tutorial</Link>
      </div>
      <div className="overflow-hidden rounded-2xl bg-white text-zinc-900">
        <header className="flex items-center justify-between border-b border-zinc-200 p-4">
          <Link href="/demo/games/" className="font-bold">🎮 My games</Link>
          <nav className="flex gap-4 text-sm">
            <Link href="/demo/games/" className="hover:underline">Games</Link>
          </nav>
        </header>
        {children}
        <footer className="border-t border-zinc-100 p-4 text-xs text-zinc-500">Made with Next.js</footer>
      </div>
    </div>
  );
}
