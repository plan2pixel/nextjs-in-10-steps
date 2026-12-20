import type { Metadata, Viewport } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Next.js in 10 Steps",
  description: "A hands-on Next.js tutorial: ten short steps from npx create-next-app to a live website.",
  icons: { icon: `${process.env.NEXT_PUBLIC_BASE_PATH}/favicon.svg` },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#09090b" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB">
      <body className="min-h-screen font-sans text-zinc-300 antialiased">
        <header className="sticky top-0 z-20 border-b border-zinc-800 bg-zinc-950/85 backdrop-blur">
          <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3 sm:px-6">
            <Link href="/" className="flex items-center gap-2 font-black tracking-tight text-white">
              <span className="grid size-8 place-items-center rounded-lg bg-lime-400 text-sm text-zinc-950">10</span>
              Next.js in 10 Steps
            </Link>
            <Link href="/step/1/" className="rounded-lg px-3 py-1.5 text-sm font-medium text-zinc-300 hover:bg-zinc-800 hover:text-white">Step 1</Link>
          </div>
        </header>
        {children}
        <footer className="mt-16 border-t border-zinc-800">
          <p className="mx-auto max-w-5xl px-4 py-8 text-sm text-zinc-500 sm:px-6">
            Made with AI (Claude) for Tinkerbin. This site is itself a Next.js 16 app, exported as static files and hosted on GitHub Pages. Not affiliated with Vercel.
          </p>
        </footer>
      </body>
    </html>
  );
}
