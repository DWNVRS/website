# DWNVRS Terminal HQ

Official portal for the **DWNVRS (DAWNVERSE)** GitHub organization, built as a `tmux` terminal workspace with Astro SSR, TypeScript, and Pure CSS.

## Key Features

- **Six Tmux Windows:** `0:home`, `1:members` (`htop` + `neofetch`), `2:repos` (`git log` + `tree` + live GitHub API), `3:about` (`README.md`), `4:showcase` (project catalog + `<dialog>` lightbox), and `5:contribute` (`CONTRIBUTING.md` + `SECURITY.md`).
- **Keyboard & Touch Controls:** `Ctrl+B` prefix (or `[ ^B ]` button), vertical `%` and horizontal `"` split panes, zoom `z`, focus cycle `o`, close `x`, command palette `:`, and shortcut guide `?`.
- **Six WCAG-AA Terminal Themes:** `dwnvrs` (default), `dawn-light`, `tokyo-night`, `gruvbox`, `catppuccin`, and `dracula`, with a CRT scanlines toggle.
- **GitHub API Sync:** Server-side fetching for organization metadata, public repositories, public members, and `.github` community files with a 5-minute TTL cache and deterministic fallback.

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:4321/` in your browser.

## Optional Environment Variables

Copy `.env.example` to `.env` to customize the target organization or increase GitHub API rate limits:

```env
GITHUB_ORG=DWNVRS
GITHUB_TOKEN=
PUBLIC_SITE_URL=https://dwnvrsorg.vercel.app
```

## Verification & Vercel Deployment

```bash
npx astro check
npm run build
```

This project uses `@astrojs/vercel` (`output: 'server'`). Set `GITHUB_ORG`, `GITHUB_TOKEN` (optional), and `PUBLIC_SITE_URL` in **Vercel Project Settings -> Environment Variables** before deploying to production.
