import Link from "next/link";
import { games } from "@/content/games";

export const metadata = { title: "All games · Demo app" };

// app/games/page.tsx from step 7, with the data read from a local file.
export default async function GamesPage() {
  return (
    <main className="p-6 sm:p-8">
      <h1 className="text-3xl font-bold">All games</h1>
      <p className="mt-1 text-sm text-zinc-500">Sample data: the play counts are made up.</p>
      <ul className="mt-4 divide-y divide-zinc-100">
        {games.map((g) => (
          <li key={g.slug}>
            <Link href={`/demo/games/${g.slug}/`} className="flex items-center justify-between py-3 hover:text-lime-700">
              <span className="font-medium">{g.emoji} {g.name}</span>
              <span className="text-sm text-zinc-500">{g.plays.toLocaleString("en-GB")} plays →</span>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
