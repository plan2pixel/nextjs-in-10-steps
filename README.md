# Next.js in 10 Steps

A hands-on Next.js tutorial. Ten short steps take you from `npx create-next-app` to a live website, building a little game catalogue on the way.

![Next.js in 10 Steps](docs/screenshot.png)

## The steps

1. Create your app
2. Your first page
3. Layouts
4. Links and navigation
5. Dynamic routes
6. Server and client components
7. Loading data
8. Images and fonts
9. Loading and not found screens
10. Put it online

Each step shows the exact files to write, has a live demo you can try, and ends with a one-question check. Steps you pass are ticked off and saved in your browser with `localStorage`.

The site is itself a Next.js 16 app, and the demo app at `/demo/games/` is built with the same code the steps teach: a layout, `Link`, a dynamic `[slug]` route with `generateStaticParams`, and a client component.

## Run it yourself

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static site in ./out
```

It's a static export deployed to GitHub Pages by `.github/workflows/pages.yml`. The workflow sets `BASE_PATH` to the repo name so links work under `plan2pixel.github.io/nextjs-in-10-steps/`.

Made with AI (Claude) for [Tinkerbin](https://tinkerbin.co.uk). Not affiliated with Vercel.

## Licence

MIT
