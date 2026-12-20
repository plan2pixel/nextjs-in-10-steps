// The ten lessons. Text may use `backticks` for inline code.

export type Block =
  | { kind: "p"; text: string }
  | { kind: "code"; file: string; code: string }
  | { kind: "tree"; lines: string[]; highlight?: string }
  | { kind: "note"; text: string };

export type DemoKey = "terminal" | "page" | "layout" | "links" | "dynamic" | "client" | "data" | "image" | "loading" | "deploy";

export type Step = {
  n: number;
  title: string;
  goal: string;
  blocks: Block[];
  demo: DemoKey;
  demoTitle: string;
  quiz: { q: string; options: string[]; answer: number; why: string };
};

const d = (s: string) => {
  const lines = s.replace(/^\n/, "").replace(/\s+$/, "").split("\n");
  const indent = Math.min(...lines.filter((l) => l.trim()).map((l) => l.match(/^ */)![0].length));
  return lines.map((l) => l.slice(indent)).join("\n");
};

export const steps: Step[] = [
  {
    n: 1,
    title: "Create your app",
    goal: "Get a working Next.js project on your computer with one command.",
    blocks: [
      { kind: "p", text: "Next.js is a framework built on top of React. React draws your interface, and Next.js adds the rest: pages, routing, data loading and a fast build for the web." },
      { kind: "p", text: "You need Node.js installed (version 20 or newer). Then open a terminal and run:" },
      { kind: "code", file: "Terminal", code: "npx create-next-app@latest my-games" },
      { kind: "p", text: "It asks a few questions. Say yes to TypeScript, ESLint, Tailwind CSS and the App Router. When it finishes, start the development server:" },
      { kind: "code", file: "Terminal", code: "cd my-games\nnpm run dev" },
      { kind: "p", text: "Open `http://localhost:3000` and you'll see the starter page. Leave the server running. Every time you save a file, the page updates by itself." },
      { kind: "tree", lines: ["my-games/", "├─ app/", "│  ├─ layout.tsx", "│  ├─ page.tsx", "│  └─ globals.css", "├─ public/", "├─ package.json", "└─ next.config.ts"] },
      { kind: "note", text: "The `app` folder is where almost all of your work happens. Its folders become the pages of your site." },
    ],
    demo: "terminal",
    demoTitle: "What you'll see in the terminal",
    quiz: {
      q: "Which command starts the development server?",
      options: ["npx create-next-app", "npm run dev", "npm run build"],
      answer: 1,
      why: "npm run dev starts the server at localhost:3000 and reloads the page when you save. create-next-app makes the project, and build makes the finished version.",
    },
  },
  {
    n: 2,
    title: "Your first page",
    goal: "Learn how a file in the app folder becomes a page.",
    blocks: [
      { kind: "p", text: "In the App Router, a page is a file called `page.tsx`. The folder it sits in decides its address. `app/page.tsx` is the home page, at `/`." },
      { kind: "p", text: "Replace everything in `app/page.tsx` with this:" },
      {
        kind: "code",
        file: "app/page.tsx",
        code: d(`
          export default function Home() {
            return (
              <main className="p-8">
                <h1 className="text-3xl font-bold">My games</h1>
                <p>Welcome! This is my first Next.js page.</p>
              </main>
            );
          }
        `),
      },
      { kind: "p", text: "A page is just a React component: a function that returns some JSX, which looks like HTML. It has to be the `default` export of the file." },
      { kind: "p", text: "Now make a second page. Create a folder called `about` with a `page.tsx` inside it:" },
      {
        kind: "code",
        file: "app/about/page.tsx",
        code: d(`
          export default function About() {
            return <h1 className="p-8 text-3xl font-bold">About me</h1>;
          }
        `),
      },
      { kind: "tree", lines: ["app/", "├─ page.tsx          →  /", "└─ about/", "   └─ page.tsx       →  /about"], highlight: "about/" },
      { kind: "note", text: "No router setup and no config. Make a folder, put a page.tsx in it, and the address exists." },
    ],
    demo: "page",
    demoTitle: "Your page in the browser",
    quiz: {
      q: "Where would you put the page for the address /contact?",
      options: ["app/contact.tsx", "app/contact/page.tsx", "pages/contact/index.html"],
      answer: 1,
      why: "The folder name makes the address, and the file inside must be called page.tsx.",
    },
  },
  {
    n: 3,
    title: "Layouts",
    goal: "Share a header and footer across every page without repeating yourself.",
    blocks: [
      { kind: "p", text: "`app/layout.tsx` wraps every page. Whatever page you're on gets passed in as `children`, so anything around `{children}` shows on every page." },
      {
        kind: "code",
        file: "app/layout.tsx",
        code: d(`
          import "./globals.css";

          export const metadata = { title: "My games" };

          export default function RootLayout({ children }: { children: React.ReactNode }) {
            return (
              <html lang="en">
                <body>
                  <header className="border-b p-4 font-bold">🎮 My games</header>
                  {children}
                  <footer className="p-4 text-sm text-gray-500">Made with Next.js</footer>
                </body>
              </html>
            );
          }
        `),
      },
      { kind: "p", text: "When you move between pages, the layout stays put and only the page part changes. That makes navigation feel instant." },
      { kind: "p", text: "You can also add a `layout.tsx` inside any folder. It wraps only the pages in that folder, inside the root layout. That's handy for things like a sidebar that only the settings pages have." },
      { kind: "note", text: "The `metadata` export sets the page title in the browser tab. Any page or layout can export its own." },
    ],
    demo: "layout",
    demoTitle: "The header stays, the page changes",
    quiz: {
      q: "What does the root layout receive as children?",
      options: ["The current page", "Every page at once", "The header and footer"],
      answer: 0,
      why: "The layout wraps whichever page you're on. Next.js passes that page in as children.",
    },
  },
  {
    n: 4,
    title: "Links and navigation",
    goal: "Move between pages without a full reload.",
    blocks: [
      { kind: "p", text: "Use the `Link` component instead of a plain `<a>` tag. It swaps just the page part and keeps the layout, and it loads the next page in the background before you even click." },
      {
        kind: "code",
        file: "app/layout.tsx",
        code: d(`
          import Link from "next/link";

          // ...inside <body>
          <nav className="flex gap-4 p-4">
            <Link href="/">Home</Link>
            <Link href="/games">Games</Link>
            <Link href="/about">About</Link>
          </nav>
        `),
      },
      { kind: "p", text: "To show which link is active, use the `usePathname` hook. Hooks only work in client components, which you'll meet in step 6." },
      {
        kind: "code",
        file: "app/nav-link.tsx",
        code: d(`
          "use client";
          import Link from "next/link";
          import { usePathname } from "next/navigation";

          export function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
            const active = usePathname() === href;
            return (
              <Link href={href} className={active ? "font-bold underline" : ""}>
                {children}
              </Link>
            );
          }
        `),
      },
      { kind: "note", text: "This whole site is built with Next.js, and every button that moves between steps is a Link. Notice how the page never flashes white?" },
    ],
    demo: "links",
    demoTitle: "Try the demo app",
    quiz: {
      q: "Why use Link instead of a plain <a> tag?",
      options: ["Plain links don't work in Next.js", "Link swaps only the page and preloads it, so navigation is faster", "Link opens pages in a new tab"],
      answer: 1,
      why: "A plain <a> still works, but it reloads everything. Link keeps the layout and loads the next page ahead of time.",
    },
  },
  {
    n: 5,
    title: "Dynamic routes",
    goal: "Make one page file that works for lots of addresses, like /games/snake and /games/golf.",
    blocks: [
      { kind: "p", text: "Put square brackets around a folder name and it becomes a placeholder. `app/games/[slug]/page.tsx` matches `/games/anything`, and the matched part arrives in `params`." },
      {
        kind: "code",
        file: "app/games/[slug]/page.tsx",
        code: d(`
          import { games } from "@/data/games";
          import { notFound } from "next/navigation";

          export default async function GamePage({ params }: { params: Promise<{ slug: string }> }) {
            const { slug } = await params;
            const game = games.find((g) => g.slug === slug);
            if (!game) notFound();

            return (
              <main className="p-8">
                <h1 className="text-3xl font-bold">{game.emoji} {game.name}</h1>
                <p>{game.description}</p>
              </main>
            );
          }
        `),
      },
      { kind: "p", text: "`params` is a Promise in current versions of Next.js, so you `await` it. That's why the component is `async`." },
      { kind: "p", text: "To build every game page ahead of time, list the slugs with `generateStaticParams`:" },
      {
        kind: "code",
        file: "app/games/[slug]/page.tsx",
        code: d(`
          export function generateStaticParams() {
            return games.map((g) => ({ slug: g.slug }));
          }
        `),
      },
      { kind: "tree", lines: ["app/", "└─ games/", "   ├─ page.tsx           →  /games", "   └─ [slug]/", "      └─ page.tsx        →  /games/snake, /games/golf, ..."], highlight: "[slug]/" },
    ],
    demo: "dynamic",
    demoTitle: "One file, many pages",
    quiz: {
      q: "Which folder name makes a dynamic route?",
      options: ["app/games/:slug", "app/games/[slug]", "app/games/{slug}"],
      answer: 1,
      why: "Square brackets mark a dynamic part of the address in the App Router.",
    },
  },
  {
    n: 6,
    title: "Server and client components",
    goal: "Know when your code runs on the server and when it runs in the browser.",
    blocks: [
      { kind: "p", text: "By default every component is a server component. It runs on the server (or at build time) and sends plain HTML to the browser. That keeps pages fast, because no JavaScript for it is downloaded." },
      { kind: "p", text: "Anything interactive, like clicks, typing, `useState` or `useEffect`, needs to run in the browser. Put `\"use client\"` at the top of the file to make it a client component." },
      {
        kind: "code",
        file: "app/like-button.tsx",
        code: d(`
          "use client";
          import { useState } from "react";

          export function LikeButton() {
            const [likes, setLikes] = useState(0);
            return (
              <button onClick={() => setLikes(likes + 1)} className="rounded bg-pink-500 px-4 py-2 text-white">
                ♥ {likes}
              </button>
            );
          }
        `),
      },
      { kind: "p", text: "A server page can use a client component like any other. Only the client part is sent to the browser as JavaScript." },
      {
        kind: "code",
        file: "app/games/[slug]/page.tsx",
        code: d(`
          import { LikeButton } from "@/app/like-button";

          // ...in the returned JSX
          <LikeButton />
        `),
      },
      { kind: "note", text: "A good rule: keep components on the server unless they need to react to the user. Push \"use client\" as far down the tree as you can." },
    ],
    demo: "client",
    demoTitle: "A real client component",
    quiz: {
      q: "Which component needs \"use client\"?",
      options: ["A page that shows a list of games", "A button that counts clicks with useState", "A layout with a header"],
      answer: 1,
      why: "useState and onClick only work in the browser, so that component must be a client component. The others can stay on the server.",
    },
  },
  {
    n: 7,
    title: "Loading data",
    goal: "Fetch data right inside a server component, with no extra libraries.",
    blocks: [
      { kind: "p", text: "Server components can be `async`, so you can `await` data at the top of the component. It could come from a file, a database or an API." },
      {
        kind: "code",
        file: "app/games/page.tsx",
        code: d(`
          import Link from "next/link";

          type Game = { slug: string; name: string; plays: number };

          async function getGames(): Promise<Game[]> {
            const res = await fetch("https://example.com/api/games");
            return res.json();
          }

          export default async function GamesPage() {
            const games = await getGames();
            return (
              <ul>
                {games.map((g) => (
                  <li key={g.slug}>
                    <Link href={\`/games/\${g.slug}\`}>{g.name}</Link> · {g.plays} plays
                  </li>
                ))}
              </ul>
            );
          }
        `),
      },
      { kind: "p", text: "The fetch happens on the server, so API keys stay secret and the browser just gets the finished HTML." },
      { kind: "p", text: "For a static site (like this one on GitHub Pages) the data is loaded once, when you run `npm run build`. On a server host like Vercel, you can choose to refresh it on every visit or every few minutes." },
      { kind: "note", text: "No useEffect, no loading flags, no API route. That's the biggest change from older React apps." },
    ],
    demo: "data",
    demoTitle: "Data loaded on the server",
    quiz: {
      q: "Where does await fetch(...) run in a server component?",
      options: ["In the visitor's browser", "On the server or at build time", "In a web worker"],
      answer: 1,
      why: "Server components run on the server (or during the build for a static site), so the browser only receives the result.",
    },
  },
  {
    n: 8,
    title: "Images and fonts",
    goal: "Add pictures and a custom font that load fast and don't make the page jump.",
    blocks: [
      { kind: "p", text: "Put image files in the `public` folder. Then use the `Image` component, which sizes, lazy loads and (on a server host) resizes them for you." },
      {
        kind: "code",
        file: "app/page.tsx",
        code: d(`
          import Image from "next/image";

          <Image src="/rocket.svg" alt="A rocket" width={160} height={160} />
        `),
      },
      { kind: "p", text: "Giving it a `width` and `height` saves space for the image before it loads, so the text below doesn't jump down." },
      { kind: "p", text: "`next/font` downloads Google Fonts when you build and serves them from your own site, so there's no flash of the wrong font:" },
      {
        kind: "code",
        file: "app/layout.tsx",
        code: d(`
          import { Fredoka } from "next/font/google";

          const fredoka = Fredoka({ subsets: ["latin"] });

          // ...
          <body className={fredoka.className}>
        `),
      },
      { kind: "note", text: "For a static export, set images: { unoptimized: true } in next.config.ts, because there's no server to resize images." },
    ],
    demo: "image",
    demoTitle: "An Image in action",
    quiz: {
      q: "Why give an Image a width and height?",
      options: ["It's needed to make it a link", "It saves the space so the page doesn't jump while it loads", "It makes the file smaller"],
      answer: 1,
      why: "The browser can reserve the right amount of room before the picture arrives, which stops the layout shifting.",
    },
  },
  {
    n: 9,
    title: "Loading and not found screens",
    goal: "Show something friendly while a page loads, or when it doesn't exist.",
    blocks: [
      { kind: "p", text: "Add a `loading.tsx` next to a page and Next.js shows it straight away while the page's data loads. When the data is ready, the real page replaces it." },
      {
        kind: "code",
        file: "app/games/loading.tsx",
        code: d(`
          export default function Loading() {
            return (
              <div className="animate-pulse space-y-3 p-8">
                <div className="h-6 w-1/3 rounded bg-gray-200" />
                <div className="h-4 rounded bg-gray-200" />
                <div className="h-4 w-2/3 rounded bg-gray-200" />
              </div>
            );
          }
        `),
      },
      { kind: "p", text: "In step 5 the game page called `notFound()` when the slug didn't match. That shows your `not-found.tsx`:" },
      {
        kind: "code",
        file: "app/not-found.tsx",
        code: d(`
          import Link from "next/link";

          export default function NotFound() {
            return (
              <main className="p-8 text-center">
                <h1 className="text-2xl font-bold">That game wandered off 🙈</h1>
                <Link href="/games">See all games</Link>
              </main>
            );
          }
        `),
      },
      { kind: "note", text: "There's also error.tsx for when something breaks. It must be a client component so it can offer a Try again button." },
    ],
    demo: "loading",
    demoTitle: "Loading, then loaded",
    quiz: {
      q: "Which file shows while a page's data is still loading?",
      options: ["loading.tsx", "spinner.tsx", "suspense.tsx"],
      answer: 0,
      why: "Next.js looks for a file called loading.tsx next to the page and shows it instantly.",
    },
  },
  {
    n: 10,
    title: "Put it online",
    goal: "Share your app with the world, for free.",
    blocks: [
      { kind: "p", text: "First check that it builds without errors. This makes the fast, finished version of your site:" },
      { kind: "code", file: "Terminal", code: "npm run build\nnpm start" },
      { kind: "p", text: "Then push your code to a GitHub repo. From there you have two easy choices." },
      { kind: "p", text: "**Vercel** is made by the team behind Next.js. Sign in with GitHub, import the repo and press Deploy. Every push after that goes live by itself. The free Hobby plan is for personal, non-commercial projects." },
      { kind: "p", text: "**GitHub Pages** is free for public repos, but it only serves static files. Turn on static export, then deploy the `out` folder with a GitHub Action:" },
      {
        kind: "code",
        file: "next.config.ts",
        code: d(`
          const config = {
            output: "export",            // build plain HTML files into ./out
            basePath: "/my-games",       // the repo name, for user.github.io/my-games
            images: { unoptimized: true },
          };
          export default config;
        `),
      },
      { kind: "p", text: "Static export can't do anything that needs a server on each visit, like reading cookies or refreshing data per request. Everything else in this tutorial works, which is exactly how this site is hosted." },
      { kind: "note", text: "Once it's live, add it to Tinkerbin so people can find it and try it. 🎉" },
    ],
    demo: "deploy",
    demoTitle: "Your launch checklist",
    quiz: {
      q: "What does output: \"export\" do?",
      options: ["Uploads your site to Vercel", "Builds plain HTML files that any static host can serve", "Exports your code as a zip"],
      answer: 1,
      why: "Static export writes the whole site as HTML, CSS and JS files into the out folder, ready for hosts like GitHub Pages.",
    },
  },
];

export const getStep = (n: number) => steps.find((s) => s.n === n);
