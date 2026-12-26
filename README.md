# Wonder Productions website

Next.js rebuild of the [WordPress (Timber) theme](https://github.com/jonahkalkman/wonder-productions-theme).

```bash
npm install
npm run dev
```

| What | Where |
| --- | --- |
| Homepage copy, navigation, clients | `src/content/site.ts` |
| Projects (each gets a page at `/projecten/<slug>`) | `src/content/projects.ts` |
| Sections | `src/components` |
| Styles, ported from the theme's Sass | `src/styles` |
| Illustrations | `public/images/scenes` |

All copy, clients and projects are mock content. The cookie and privacy pages are placeholders.

## Contact form

Set `CONTACT_WEBHOOK_URL` to have submissions posted there as JSON (`name`, `email`, `message`).
Without it, `npm run dev` logs the message and shows the thank-you text; a production build
tells the visitor to send an e-mail instead.
