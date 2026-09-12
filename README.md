# Personal site & blog

A trilingual (EN / KO / RU) personal portfolio and blog, built with Next.js 16 (App Router), TypeScript, Tailwind CSS, and Framer Motion. It has a small real backend (SQLite via `better-sqlite3`) powering a blog like/view counter and a public guestbook.

## Running it

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — it redirects to `/en`, `/ko`, or `/ru` based on your browser's language.

```bash
npm run build && npm run start   # production build
```

The SQLite database is created automatically at `data/blog.db` on first run (gitignored).

## Before you publish or send this out

Everything below is placeholder content, clearly marked so it can't be mistaken for real information. Replace it before attaching this anywhere:

1. **[`src/content/profile.ts`](src/content/profile.ts)** — your name, role, bio, `about` paragraphs, work/education history, skills, social links, and contact email. Every field that needs a real answer is marked `TODO`.
2. **[`src/content/blog/`](src/content/blog/)** — two starter posts (`hello-world`, `how-this-site-works`) already written in all three languages. Add your own posts as `.mdx` files under `en/`, `ko/`, `ru/` (same filename = same post across languages; if a translation is missing, the site falls back to the English version automatically).
3. **[`src/dictionaries/{en,ko,ru}.json`](src/dictionaries)** — UI copy (nav labels, buttons, section headings). Only touch these if you want to change wording, not content.
4. The Korean and Russian copy throughout (dictionaries, profile, blog posts) was written by Claude. It reads naturally, but if you're a native speaker of either, it's worth a proofreading pass before this goes in front of employers.
5. Swap the placeholder favicon/OG image if you want one (not set up yet).

## How it's put together

- **i18n**: `src/app/[locale]/...` routing (`en` / `ko` / `ru`), locale detection + redirect in `src/proxy.ts`, UI strings from `src/dictionaries/*.json` via `getDictionary()`.
- **Blog**: MDX files parsed with `gray-matter`, rendered with `next-mdx-remote/rsc` as a Server Component (`src/lib/posts.ts`, `src/components/MDXContent.tsx`).
- **Backend**: `src/lib/db.ts` (SQLite) + route handlers under `src/app/api/` power the per-post view/like counters and the guestbook. See [`src/app/[locale]/blog/[slug]/how-this-site-works.mdx`](src/content/blog/en/how-this-site-works.mdx) — it's a real walkthrough of the stack, written about itself.
- **Design**: dark, motion-forward theme (Framer Motion scroll reveals, magnetic buttons, tilt cards, an animated node-network hero). Light/dark toggle persists via `localStorage`; color tokens live in `src/app/globals.css`.

## Deploying

Any Node.js host works (the guestbook/counters need a persistent filesystem for the SQLite file, so serverless/static-export platforms like plain Vercel static hosting won't keep that data — a Vercel deployment with the Node runtime, Railway, Render, or a small VPS all work fine). Static export (`next export`) is not compatible with the API routes or proxy.
