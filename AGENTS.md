# AGENTS.md — goncalvesmarques.com

Guidance for anyone (human or AI agent) changing this repository.

## What this repo is

The static portfolio site at goncalvesmarques.com, built with Astro + TypeScript. CI builds it and publishes `dist/` to the `deploy` branch, which Hostinger serves.

## Hard rules

- **Never commit to `deploy` by hand.** It only receives build output from CI.
- **Public repository:** no secrets, tokens or personal data beyond what the site itself shows.
- **Static and readable without JavaScript:** content must be server-rendered HTML; scripts only enhance (theme toggle, command menu).
- **Every text exists in both languages:** add it to the `en` and `pt-br` blocks of `src/data/site.ts`; TypeScript fails the build if one is missing.
- **Keep the AI-readiness files current** when pages change: `public/llms.txt`, `public/robots.txt`, JSON-LD in `src/layouts/Base.astro`.
- **Pin everything:** GitHub Actions by full commit SHA, dependencies by exact version, downloaded binaries by checksum.

## Workflow

- Branch from `main` as `HOM-<number>-<short-description>`.
- Commit messages follow `type(HOM-<number>): summary`.
- Commits and PRs never mention AI assistance: no agent `Co-Authored-By` trailer and no `Generated with …` line.
- The `gate` check must be green before merge.

## Layout

```
src/data/site.ts      all content, one block per language (en, pt-br)
src/layouts/Base.astro  <head>: meta tags, JSON-LD, theme bootstrap
src/components/       one component per section, plus the command menu
public/               robots.txt, llms.txt, .htaccess, favicon
```
