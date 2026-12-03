# DWNVRS Terminal HQ

Website resmi organisasi GitHub **DWNVRS (DAWNVERSE)** berbasis workspace terminal **tmux**, dibangun dengan Astro SSR, TypeScript, dan Pure CSS.

## Fitur Utama

- **6 Window Tmux Terintegrasi:** `0:home`, `1:members` (`htop` + `neofetch`), `2:repos` (`git log` + `tree` + live GitHub API), `3:about` (`README.md`), `4:showcase` (katalog proyek + lightbox `<dialog>`), dan `5:contribute` (`CONTRIBUTING.md` + `SECURITY.md`).
- **Navigasi Keyboard & Sentuh:** Prefix `Ctrl+B` (atau tombol `[ ^B ]`), split pane vertikal `%` / horizontal `"`, zoom `z`, pindah fokus `o`, tutup pane `x`, command palette `:`, dan panduan shortcut `?`.
- **6 Tema Terminal Terverifikasi WCAG AA:** `dwnvrs` (default), `dawn-light`, `tokyo-night`, `gruvbox`, `catppuccin`, dan `dracula`, lengkap dengan toggle CRT scanlines.
- **Sinkronisasi GitHub API:** Mengambil profil organisasi, daftar repo, member publik, serta dokumen `.github` secara server-side dengan TTL cache 5 menit dan fallback deterministik.

## Pengembangan Lokal

```bash
npm install
npm run dev
```

Buka `http://localhost:4321/` di browser.

## Variabel Lingkungan Opsional

Salin `.env.example` menjadi `.env` jika ingin mengustomisasi target organisasi atau menaikkan rate limit GitHub API:

```env
GITHUB_ORG=DWNVRS
GITHUB_TOKEN=
PUBLIC_SITE_URL=https://dwnvrs-website.vercel.app
```

## Verifikasi & Deploy Vercel

```bash
npx astro check
npm run build
```

Proyek memakai `@astrojs/vercel` (`output: 'server'`). Pasang `GITHUB_ORG`, `GITHUB_TOKEN` (opsional), dan `PUBLIC_SITE_URL` di **Vercel Project Settings -> Environment Variables** sebelum deploy produksi.
