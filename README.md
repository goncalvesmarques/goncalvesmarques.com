# goncalvesmarques.com

Source of [goncalvesmarques.com](https://goncalvesmarques.com), the portfolio of Victor Gonçalves, backend engineer.

Built with [Astro](https://astro.build) and TypeScript as a fully static site: no client framework, light/dark theme that follows the system, a `⌘K` command menu, and content readable by search engines and AI agents (sitemap, `robots.txt`, `llms.txt`, JSON-LD).

## Development

```bash
npm ci
npm run dev      # http://localhost:4321
npm run check    # type and template checks
npm run build    # static output in dist/
```

Content lives in [`src/data/site.ts`](src/data/site.ts), one block per language. Values in `[brackets]` are placeholders.

## Languages

- English at `/` and Brazilian Portuguese at `/pt-br/`, linked with `hreflang` and listed in the sitemap.
- On a first visit to `/`, a browser whose preferred language is Portuguese is sent to `/pt-br/`. Crawlers and AI agents do not run that script, so they index the English page.
- A banner, written in the suggested language, offers the other version until the visitor picks one; the header `EN`/`PT` switch and the command menu also change it. The choice is kept in `localStorage`.

## Delivery

```mermaid
flowchart LR
  pr[Pull request] --> ci[CI: check, build, gitleaks → gate]
  ci -->|merge to main| build[Build dist/]
  build -->|commit| deploy[deploy branch]
  deploy -->|Git auto-deploy| host[Hostinger public_html]
```

- `main` holds the source and is protected (pull request and the `gate` check required).
- On every push to `main`, CI publishes the contents of `dist/` to the `deploy` branch. Hostinger watches `deploy` and serves it from `public_html`.
- Security headers, HTTPS redirect and caching live in [`public/.htaccess`](public/.htaccess).

## Conventions

- Branches: `HOM-<number>-<short-description>`.
- Commits: `type(HOM-<number>): summary`.
- Commits and PRs never mention AI assistance: no agent `Co-Authored-By` trailer and no `Generated with …` line.
