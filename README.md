# Wonder Productions website

Website for Wonder Productions, a (fictional) producer of fairytale-like events and shows.
It is a Next.js rebuild of the [WordPress (Timber) theme](https://github.com/jonahkalkman/wonder-productions-theme).

**Live:** https://wonder-productions.jonahkalkman.workers.dev (hidden from search engines for now)

Built with Next.js (App Router), React, TypeScript and Sass. Hosted on Cloudflare Workers.
The site is in Dutch. All clients, projects, opening hours and legal texts are mock content.

## Getting started

You need [Bun](https://bun.sh) to install packages and run the scripts, and Node.js 22 or newer,
which Next.js itself runs on.

```bash
bun install
bun run dev
```

The site runs at http://localhost:3000. No environment variables are needed for development.

| Command | What it does |
| --- | --- |
| `bun run dev` | Development server |
| `bun run build` | Production build |
| `bun run start` | Serve the production build |
| `bun run typecheck` | Check the TypeScript types |
| `bun run preview` | Build and run the Cloudflare Worker locally |
| `bun run deploy` | Build and publish to Cloudflare |

There is no test suite or linter. Use `bun add <package>` to add a dependency, and commit `bun.lock` with it.

## Pages

| Address | File |
| --- | --- |
| `/` | `src/app/page.tsx`, with one component per section |
| `/projecten` | `src/app/projecten/page.tsx` |
| `/projecten/<slug>` | `src/app/projecten/[slug]/page.tsx` |
| `/cookiebeleid`, `/privacy-policy` | `src/app/cookiebeleid/page.tsx`, `src/app/privacy-policy/page.tsx` |
| 404 | `src/app/not-found.tsx` |

## Changing content

| What | Where |
| --- | --- |
| Homepage text, navigation, clients, mobile menu, footer | `src/content/site.ts` |
| Projects | `src/content/projects.ts` |
| Cookie and privacy texts | the two page files above |
| Illustrations | `public/images/scenes` |
| Images for shared links, 1200 x 630 | `public/images/share` |
| Favicon and home-screen icon | `src/app/icon.svg`, `src/app/apple-icon.png` |

To add a project, add an entry to `src/content/projects.ts`. It then appears on the homepage, on
`/projecten` and in the sitemap, and gets its own page. The first two projects are also featured in
the mobile menu, and the first three in the footer.

## Design

| What | Where |
| --- | --- |
| Colours, font sizes, spacing, header height, breakpoint | `src/styles/_variables.scss` |
| Styles per section | `src/styles/_<section>.scss`, loaded by `main.scss` |
| Fonts | `src/fonts` |

- **Font sizes:** all text uses one of six sizes, `$text-h1` to `$text-small`.
- **Spacing:** every section uses `$section-space` above and below its content.
- **Breakpoint:** up to 800px wide is the phone layout, with the full-screen menu.

## Animations

| What | Where |
| --- | --- |
| Headings that slide in word by word | `RevealText.tsx`, `RevealHeading.tsx`, `Title.tsx` |
| Content that fades in, one item after another | `FadeIn.tsx`, timed by `src/lib/revealQueue.ts` |
| Blue wipe between pages | `PageTransition.tsx` |
| Mobile menu | `MobileMenu.tsx` |

The components are in `src/components`; their styles are in `_reveal.scss`, `_wipe.scss` and `_menu.scss`.
Visitors who have reduced motion turned on see everything straight away.

## Environment variables

All are optional.

| Name | Read when | What it does |
| --- | --- | --- |
| `SITE_URL` | Building | Public address, for example `https://www.example.nl`. Opens the site to search engines |
| `GOOGLE_SITE_VERIFICATION` | Building | Code from Google Search Console |
| `CONTACT_WEBHOOK_URL` | Running | Receives contact form messages as JSON (`name`, `email`, `message`) |

For local use, put them in `.env.local`, or in `.dev.vars` for `bun run preview`. Git ignores both.
This repository is public, so never commit real values.

Without `CONTACT_WEBHOOK_URL`, `bun run dev` logs the message and shows the thank-you text. A production
build asks the visitor to send an e-mail instead.

## Publishing

The site runs as one Cloudflare Worker, built with [OpenNext](https://opennext.js.org/cloudflare).
Settings are in `wrangler.jsonc` and `open-next.config.ts`. Pushing to GitHub does not publish anything.

```bash
bunx wrangler login   # once per computer
bun run deploy
```

To deliver contact form messages on the live site, store the address as a secret:

```bash
bunx wrangler secret put CONTACT_WEBHOOK_URL
```

## Search engines

Without `SITE_URL`, every page carries `noindex` so the mock content stays out of Google. Images for shared
links then point to localhost, so link previews do not work either.

| What | Where |
| --- | --- |
| Titles, canonicals, share cards, structured data | `src/lib/seo.ts` |
| Search title and description per page | `seoTitle` and `seoDescription` in `src/content` |
| Sitemap and robots.txt | `src/app/sitemap.ts`, `src/app/robots.ts` |

## Before the real launch

1. Replace the mock clients, projects and opening hours.
2. Write the real cookie and privacy texts, then remove `noindex: true` from those two pages.
3. Set `CONTACT_WEBHOOK_URL` and send a test message.
4. Publish with the final address: `SITE_URL=https://www.example.nl bun run deploy`.
5. Add the site to Google Search Console and submit `/sitemap.xml`.
