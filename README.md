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
| Section spacing, header height, colours | `src/styles/_variables.scss` |
| Illustrations | `public/images/scenes` |
| Favicon and home-screen icon | `src/app/icon.svg`, `src/app/apple-icon.png` |

All copy, clients and projects are mock content. The cookie and privacy pages are placeholders.

## Contact form

Set `CONTACT_WEBHOOK_URL` to have submissions posted there as JSON (`name`, `email`, `message`).
Without it, `bun run dev` logs the message and shows the thank-you text; a production build
tells the visitor to send an e-mail instead.
