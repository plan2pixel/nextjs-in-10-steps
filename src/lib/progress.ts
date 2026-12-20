"use client";

import { useEffect, useState } from "react";

const KEY = "nextjs-in-10-steps:done";

function read(): number[] {
  try {
    const v = JSON.parse(localStorage.getItem(KEY) ?? "[]");
    return Array.isArray(v) ? v : [];
  } catch {
    return [];
  }
}

/** Steps whose quiz has been answered correctly, saved in localStorage. */
export function useDone() {
  const [done, setDone] = useState<number[]>([]);
  useEffect(() => {
    const sync = () => setDone(read());
    sync();
    window.addEventListener("n10-progress", sync);
    return () => window.removeEventListener("n10-progress", sync);
  }, []);
  const mark = (n: number) => {
    const list = read();
    if (list.includes(n)) return;
    try {
      localStorage.setItem(KEY, JSON.stringify([...list, n]));
    } catch {
      // Storage may be blocked in some frames. Progress just won't be saved.
    }
    window.dispatchEvent(new Event("n10-progress"));
  };
  const reset = () => {
    try {
      localStorage.removeItem(KEY);
    } catch {}
    window.dispatchEvent(new Event("n10-progress"));
  };
  return { done, mark, reset };
}
