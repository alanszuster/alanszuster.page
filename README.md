# Alan Szuster - Personal Website

**Live:** [www.alanszuster.dev](https://www.alanszuster.dev)

Personal portfolio website with a live AI playground :)

<p align="center">
  <img src="docs/website.jpg" alt="The website" width="760">
</p>

## How it works

- **Site:** a Next.js app (TypeScript) with Home, Experience, Projects, Skills and an AI/ML Playground section, plus a page for each project. Available in English (`/`) and Polish (`/pl`).
- **Languages:** the texts live in two typed dictionaries (`src/i18n/dictionaries`), the pages under `app/[lang]`. English has no URL prefix: `src/proxy.ts` serves it from `/en` internally and redirects `/en` to the clean URL. Each page has its own `<html lang>`, canonical URL and `hreflang` alternates, and both languages are in the sitemap.
- **AI Playground:** you draw on a canvas, the sketch is cropped and redrawn to match the model's training data and sent to the site's own API routes, which call [doodleai](https://github.com/alanszuster/doodleai) server-side. Credentials never reach the browser: Vercel issues short-lived tokens, so there is no shared secret to store. The playground also shows whether the API is up and which version is running.
- **Abuse protection:** rate limiting and bot detection at the edge, input validation in the API routes.
- **Delivery:** changes reach `main` through pull requests, where GitHub Actions runs lint, type check, tests and a dependency audit. Vercel's Git integration builds a preview for each pull request and deploys `main` to production.

## Tech stack

- Next.js, React, TypeScript, CSS Modules
- Jest, React Testing Library, ESLint
- Vercel, GitHub Actions
- Node.js 26 (LTS)

## Development

```bash
npm install
npm run dev
npm test
```

## License

The code is [MIT](LICENSE) licensed. The content (texts, photo and CV) is © Alan Szuster, all rights reserved, and is not covered by that license.
