"use client";

import { useRef, useState, type ReactNode } from "react";

const KEYWORDS = /^(import|from|export|default|function|return|const|let|async|await|if|type|new|true|false)$/;

/** A very small highlighter for TSX: comments, strings, keywords and JSX tags. */
function highlight(code: string): ReactNode[] {
  const out: ReactNode[] = [];
  const re = /(\/\/[^\n]*)|("[^"\n]*"|'[^'\n]*'|`[^`]*`)|(<\/?[A-Za-z][\w.]*|\/?>)|(\b[A-Za-z_]\w*\b)/g;
  let last = 0;
  let k = 0;
  for (const m of code.matchAll(re)) {
    if (m.index! > last) out.push(code.slice(last, m.index));
    const [t, comment, str, tag, word] = m;
    if (comment) out.push(<span key={k++} className="text-zinc-500 italic">{t}</span>);
    else if (str) out.push(<span key={k++} className="text-amber-300">{t}</span>);
    else if (tag) out.push(<span key={k++} className="text-sky-300">{t}</span>);
    else if (word && KEYWORDS.test(word)) out.push(<span key={k++} className="text-fuchsia-400">{t}</span>);
    else out.push(t);
    last = m.index! + t.length;
  }
  out.push(code.slice(last));
  return out;
}

export default function Code({ file, code }: { file: string; code: string }) {
  const [msg, setMsg] = useState("");
  const ref = useRef<HTMLPreElement>(null);
  const terminal = file === "Terminal";

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setMsg("Copied!");
    } catch {
      const sel = window.getSelection();
      if (sel && ref.current) {
        const r = document.createRange();
        r.selectNodeContents(ref.current);
        sel.removeAllRanges();
        sel.addRange(r);
      }
      setMsg("Selected. Press Ctrl+C (⌘C on a Mac) to copy.");
    }
    window.setTimeout(() => setMsg(""), 3000);
  };

  return (
    <div className="my-5 overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900">
      <div className="flex items-center justify-between border-b border-zinc-800 px-4 py-2">
        <span className="flex items-center gap-2 font-mono text-xs text-zinc-400">
          <span aria-hidden>{terminal ? "▸_" : "📄"}</span> {file}
        </span>
        <span className="flex items-center gap-3">
          {msg && <span className="text-xs text-lime-300" role="status">{msg}</span>}
          <button type="button" onClick={copy} className="rounded-md px-2 py-1 text-xs font-medium text-zinc-400 hover:bg-zinc-800 hover:text-white">Copy</button>
        </span>
      </div>
      <pre ref={ref} className="overflow-x-auto p-4 font-mono text-[13px] leading-6 text-zinc-200">
        <code>{terminal ? code.split("\n").map((l, i) => <span key={i} className="block"><span className="text-lime-400 select-none">$ </span>{l}</span>) : highlight(code)}</code>
      </pre>
    </div>
  );
}
