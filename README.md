# Wonder Productions website

Next.js rebuild of the [WordPress (Timber) theme](https://github.com/jonahkalkman/wonder-productions-theme).

## Getting started

You need [Bun](https://bun.sh), which installs the packages and runs the scripts.

```bash
bun install
bun run dev
```

The site runs at http://localhost:3000.

| Command | What it does |
| --- | --- |
| `bun run dev` | Development server |
| `bun run build` | Production build |
| `bun run start` | Serve the production build |
| `bun run typecheck` | Check the TypeScript types |

Use `bun add <package>` to add a dependency, and commit `bun.lock` with it.

## Where things are

| What | Where |
| --- | --- |
| Homepage copy, navigation, clients | `src/content/site.ts` |
| Projects (each gets a page at `/projecten/<slug>`) | `src/content/projects.ts` |
| Sections | `src/components` |
| Styles | `src/styles` |
| Font sizes, section spacing, header height, colours | `src/styles/_variables.scss` |
| Illustrations | `public/images/scenes` |
| Favicon and home-screen icon | `src/app/icon.svg`, `src/app/apple-icon.png` |

All copy, clients and projects are mock content. The cookie and privacy pages are placeholders.

## Hosting on Cloudflare

The site runs as one Cloudflare Worker, built with [OpenNext](https://opennext.js.org/cloudflare).
Settings are in `wrangler.jsonc` and `open-next.config.ts`.

```bash
bunx wrangler login   # once per computer
bun run preview       # build and run the Worker locally
bun run deploy        # build and publish
```

`SITE_URL` is read while building: `SITE_URL=https://www.example.nl bun run deploy`.
`CONTACT_WEBHOOK_URL` is read while running: `bunx wrangler secret put CONTACT_WEBHOOK_URL`.

## Search engines

Set `SITE_URL` to the public address (for example `https://www.example.nl`) when building the live site.
Without it every page carries `noindex`, so previews and mock content stay out of Google.
Set `GOOGLE_SITE_VERIFICATION` to the code from Google Search Console to verify the site.

| What | Where |
| --- | --- |
| Titles, canonicals, share cards, structured data | `src/lib/seo.ts` |
| Search title and description per page | `seoTitle` and `seoDescription` in `src/content` |
| Sitemap and robots.txt | `src/app/sitemap.ts`, `src/app/robots.ts` |
| Share images, 1200 x 630 | `public/images/share` |

Before launch: replace the mock clients and projects, and write the real cookie and privacy texts.
Those two pages have `noindex: true` until then.

## Contact form

Set `CONTACT_WEBHOOK_URL` to have submissions posted there as JSON (`name`, `email`, `message`).
Without it, `bun run dev` logs the message and shows the thank-you text; a production build
tells the visitor to send an e-mail instead.
