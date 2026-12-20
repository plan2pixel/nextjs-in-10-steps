import Link from "next/link";
import { notFound } from "next/navigation";
import { games } from "@/content/games";
import LikeButton from "@/components/LikeButton";

export function generateStaticParams() {
  return games.map((g) => ({ slug: g.slug }));
}

// app/games/[slug]/page.tsx from step 5.
export default async function GamePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const game = games.find((g) => g.slug === slug);
  if (!game) notFound();

  return (
    <main className="p-6 sm:p-8">
      <p className="font-mono text-xs text-zinc-400">/games/{game.slug}</p>
      <h1 className="mt-1 text-3xl font-bold">{game.emoji} {game.name}</h1>
      <p className="mt-2 text-zinc-600">{game.description}</p>
      <p className="mt-1 text-sm text-zinc-500">{game.plays.toLocaleString("en-GB")} plays</p>
      <div className="mt-5 flex items-center gap-4">
        <LikeButton />
        <Link href="/demo/games/" className="text-sm font-medium text-zinc-600 hover:underline">← All games</Link>
      </div>
    </main>
  );
}
