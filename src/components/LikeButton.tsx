"use client";
import { useState } from "react";

// The client component from step 6.
export default function LikeButton() {
  const [likes, setLikes] = useState(0);
  return (
    <button onClick={() => setLikes(likes + 1)} className="rounded bg-pink-500 px-4 py-2 font-semibold text-white hover:bg-pink-400">
      ♥ {likes}
    </button>
  );
}
