# Wonder Productions website

Dutch marketing site: Next.js App Router, React, TypeScript, Sass, on Cloudflare Workers.
`README.md` covers setup, content, environment variables and publishing. This file has the rules
that are easy to break.

## Commands

- Use Bun, never npm, yarn or pnpm: `bun install`, `bun add`, `bun run dev`.
- Check every change with `bun run typecheck` and `bun run build`. There are no tests or linter, so also
  look at the result in a browser.
- `bun run deploy` updates the live site. Only run it, commit or push when asked to.
- Deploy without `SITE_URL` until the owner says the site may be found by Google.

## Content

- Visible text is Dutch, informal ("je"). Code, comments and commit messages are English.
- Copy belongs in `src/content/site.ts` and `src/content/projects.ts`, not in components. The legal pages
  and form messages are the exceptions.
- Clients, projects and opening hours are fictional. Do not present them as real, and do not invent contact
  details such as a phone number or address.
- Give a project a `displayTitle` with a soft hyphen if its title has a long word. Use `title` for metadata.

## Styles

- Plain Sass with class names, one partial per section, loaded in `src/styles/main.scss`. No Tailwind or CSS modules.
- Font sizes: only the six `$text-*` variables. Spacing: `$section-space`, `$heading-space` and `$stack-space`.
  Colours, `$radius` and `$ease` also come from `_variables.scss`.
- The one main breakpoint is 800px: `$xs-max` for phones, `$sm-start` for everything wider.
- Text on phones is centred on the homepage and left-aligned in the footer, the mobile menu and all subpages.
- The hero and header together fill exactly one screen on load.
- The mobile menu must fit without scrolling. Its height rules are at the top of the menu part of `_menu.scss`;
  recheck short, tall and sideways phones after adding anything to it.

## Animations

- Headings: `Title` for homepage sections, `RevealHeading` elsewhere, or `RevealText` inside an element that
  already animates. They take plain text only.
- Other content: wrap each item in `FadeIn`. `revealQueue.ts` staggers items in page order, so do not add delays.
- At the top of a page, use `immediate` with a `delay`. It plays as CSS, without waiting for JavaScript.
- `data-reveal="hidden"` hides content until it is shown. Keep the reduced-motion and `<noscript>` fallbacks working.
- `PageTransition` catches clicks on internal links before React does. Use normal `Link` or `a` elements for
  navigation; `router.push` skips the wipe.
- These values must stay equal: `DURATION` in `MobileMenu.tsx` and `$menu-duration` in `_menu.scss`.

## Pages and SEO

- Give every page metadata through `pageMetadata` in `src/lib/seo.ts`, and add new pages to `src/app/sitemap.ts`.
- One `h1` per page.
- Pages are prerendered and the Worker has no database or storage. Avoid features that need a runtime cache,
  such as revalidation, without adding storage for them first.

## Check before finishing

- Widths 320, 375, 800, 801, 1024, 1440 and 1920px: no sideways scrolling, no cut-off words.
- Keyboard focus, and the page with reduced motion turned on.
- This repository is public: no secrets or personal data in code or commits.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
