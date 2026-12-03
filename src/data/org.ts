export interface TmuxWindowDef {
  index: number;
  key: string;
  path: string;
  label: string;
  command: string;
  summary: string;
}

export interface OrgMember {
  pid: number;
  handle: string;
  name: string;
  role: string;
  location: string;
  bio: string;
  avatarUrl: string;
  githubUrl: string;
  websiteUrl: string;
  stack: string[];
  shell: string;
  editor: string;
  os: string;
  publicRepos: number;
  followers: number;
  source: 'live' | 'curated';
}

export interface OrgRepo {
  name: string;
  fullName: string;
  description: string;
  htmlUrl: string;
  homepageUrl: string | null;
  language: string;
  stargazersCount: number;
  forksCount: number;
  updatedAt: string;
  topics: string[];
  scope: 'org' | 'ecosystem' | 'bootstrap';
}

export interface ShowcaseItem {
  id: string;
  num: string;
  title: string;
  category: 'web' | 'systems' | 'design';
  summary: string;
  stack: string[];
  diagramId: 'tmux-hq' | 'portfolio' | 'tokens' | 'github-sync';
  url?: string;
  urlLabel?: string;
}

export const TMUX_WINDOWS: TmuxWindowDef[] = [
  {
    index: 0,
    key: '0:home',
    path: '/',
    label: 'Home',
    command: 'ssh hq@dwnvrs.org',
    summary: 'Ringkasan organisasi, status live GitHub, dan navigasi cepat',
  },
  {
    index: 1,
    key: '1:members',
    path: '/members',
    label: 'Members',
    command: 'htop -u dwnvrs-team',
    summary: 'Daftar maintainer dan kontributor DWNVRS bergaya htop dan neofetch',
  },
  {
    index: 2,
    key: '2:repos',
    path: '/repos',
    label: 'Repos',
    command: 'git log --oneline --org=DWNVRS',
    summary: 'Repositori publik live dari github.com/DWNVRS dan ekosistem DAWNVERSE',
  },
  {
    index: 3,
    key: '3:about',
    path: '/about',
    label: 'About',
    command: 'cat README.md',
    summary: 'Tentang DWNVRS (DAWNVERSE), arsitektur, dan stack utama',
  },
  {
    index: 4,
    key: '4:showcase',
    path: '/showcase',
    label: 'Showcase',
    command: 'ls -la ~/showcase',
    summary: 'Katalog antarmuka, sistem desain, dan proyek aktif DAWNVERSE',
  },
  {
    index: 5,
    key: '5:contribute',
    path: '/contribute',
    label: 'Contribute',
    command: 'cat .github/CONTRIBUTING.md',
    summary: 'Panduan kontribusi PR, aturan repo, dan kebijakan keamanan',
  },
];

export const ORG_CONFIG = {
  login: 'DWNVRS',
  name: 'DWNVRS',
  fullName: 'DAWNVERSE',
  githubUrl: 'https://github.com/DWNVRS',
  websiteUrl: 'https://dawnverse.my.id',
  location: 'Indonesia',
  founded: '2026-12-03',
  defaultBranch: 'main',
  stackSummary: 'Astro + TypeScript',
} as const;

export const CURATED_MEMBERS: OrgMember[] = [
  {
    pid: 1001,
    handle: 'Dawnistrator',
    name: 'Dawn',
    role: 'Founder & Maintainer',
    location: 'Indonesia',
    bio: 'Just do what I can. Full-Stack Web Developer building apps, websites, and developer tools under DWNVRS.',
    avatarUrl: 'https://avatars.githubusercontent.com/u/352307439?v=4',
    githubUrl: 'https://github.com/Dawnistrator',
    websiteUrl: 'https://dawnverse.my.id',
    stack: ['Astro', 'Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Supabase', 'PostgreSQL'],
    shell: 'tmux / PowerShell',
    editor: 'ORCA ADE / Antigravity',
    os: 'Windows 11',
    publicRepos: 4,
    followers: 0,
    source: 'curated',
  },
];

export const ECOSYSTEM_REPOS: OrgRepo[] = [
  {
    name: 'dwnvrs',
    fullName: 'Dawnistrator/dwnvrs',
    description: 'Portfolio personal Dawn (DWNVRS) dengan Astro SSR, Material Design 3, Supabase RLS, dan Last.fm live scrobble.',
    htmlUrl: 'https://github.com/Dawnistrator/dwnvrs',
    homepageUrl: 'https://dawnverse.my.id',
    language: 'Astro / TypeScript',
    stargazersCount: 0,
    forksCount: 0,
    updatedAt: '2026-11-21T00:00:00Z',
    topics: ['astro', 'typescript', 'material-design-3', 'supabase'],
    scope: 'ecosystem',
  },
  {
    name: 'website',
    fullName: 'DWNVRS/website',
    description: 'Workspace terminal tmux untuk portal organisasi GitHub DWNVRS (DAWNVERSE) dengan Astro SSR, Pure CSS, dan 6 tema WCAG-AA.',
    htmlUrl: 'https://github.com/DWNVRS/website',
    homepageUrl: 'https://dwnvrs-website.vercel.app',
    language: 'Astro / Pure CSS',
    stargazersCount: 0,
    forksCount: 0,
    updatedAt: '2026-12-03T04:41:07Z',
    topics: ['astro', 'tmux', 'terminal-ui', 'open-source'],
    scope: 'bootstrap',
  },
];

export const SHOWCASE_ITEMS: ShowcaseItem[] = [
  {
    id: 'tmux-hq',
    num: '01',
    title: 'DWNVRS Org Terminal HQ',
    category: 'systems',
    summary: 'Workspace terminal tmux full-viewport dengan 6 window, split pane horizontal/vertikal, command palette (:), dan 6 tema WCAG AA.',
    stack: ['Astro SSR', 'TypeScript', 'Pure CSS', 'Native Dialog API'],
    diagramId: 'tmux-hq',
    url: 'https://github.com/DWNVRS/website',
    urlLabel: 'github.com/DWNVRS/website',
  },
  {
    id: 'dwnvrs-portfolio',
    num: '02',
    title: 'DAWNVERSE Personal Portfolio',
    category: 'web',
    summary: 'Situs personal di dawnverse.my.id berbasis Astro, Supabase Postgres + Row Level Security, dan tema Material Design 3 Expressive.',
    stack: ['Astro', 'Supabase', 'Material 3', 'Last.fm API'],
    diagramId: 'portfolio',
    url: 'https://dawnverse.my.id',
    urlLabel: 'Buka dawnverse.my.id',
  },
  {
    id: 'dawn-tokens',
    num: '03',
    title: 'Dawn Violet Token Architecture',
    category: 'design',
    summary: 'Arsitektur 6 tema terminal (dwnvrs, dawn-light, tokyo-night, gruvbox, catppuccin, dracula) teruji rasio kontras 4.5:1 teks dan 3:1 batas UI.',
    stack: ['CSS Custom Properties', 'WCAG AA', 'IBM Plex Mono'],
    diagramId: 'tokens',
  },
  {
    id: 'github-sync',
    num: '04',
    title: 'GitHub Live Sync & Fallback Cache',
    category: 'systems',
    summary: 'Modul sinkronisasi API GitHub server-side dengan timeout 5 detik, cache memori TTL 5 menit, dan fallback deterministik saat rate-limit.',
    stack: ['GitHub REST API', 'TTL Cache', 'TypeScript'],
    diagramId: 'github-sync',
    url: '/api/github.json',
    urlLabel: 'Lihat endpoint JSON',
  },
];

export const DEFAULT_DOCS = {
  README: [
    '# DWNVRS (DAWNVERSE)',
    '',
    'DWNVRS adalah organisasi GitHub yang dibangun oleh Dawn dari Indonesia untuk mengembangkan aplikasi web full-stack, sistem desain, dan perkakas pengembang berbasis web modern serta workflow AI-assisted.',
    '',
    '## Fokus Pengembangan',
    '',
    '- **Arsitektur Server-First**: Memindahkan pengambilan data, validasi, dan caching ke server dengan Astro SSR serta TypeScript yang ketat.',
    '- **Antarmuka Cepat & Aksesibel**: Menggunakan HTML semantik, navigasi keyboard penuh, dan kontras warna terverifikasi WCAG AA di setiap tema.',
    '- **Transparansi Source Terbuka**: Menyiapkan repositori publik, dokumentasi kontributor, serta kebijakan keamanan yang jelas sejak hari pertama.',
    '',
    '## Navigasi Cepat Workspace',
    '',
    'Gunakan tab status bar di bawah, shortcut `Ctrl+B` diikuti angka `0` sampai `5`, atau tekan `:` untuk membuka command palette.',
  ].join('\n'),

  CONTRIBUTING: [
    '# Panduan Kontribusi DWNVRS',
    '',
    'Terima kasih sudah tertarik berkontribusi di ekosistem DWNVRS (DAWNVERSE). Semua kontribusi kode, perbaikan aksesibilitas, dokumentasi, dan tema terminal sangat diterima.',
    '',
    '## Alur Kerja Pull Request',
    '',
    '1. Fork repositori target di organisasi `github.com/DWNVRS` dan buat branch baru dari `main`.',
    '2. Jalankan pemeriksaan tipe dan build produksi secara lokal sebelum membuat commit.',
    '3. Gunakan format commit yang ringkas dan jelas, misalnya `feat:`, `fix:`, `docs:`, atau `refactor:`.',
    '4. Jelaskan perubahan yang dilakukan, cara verifikasi, dan screenshot UI jika menyentuh tampilan.',
    '',
    '## Standar Kode & Kualitas',
    '',
    '- Pastikan `npx astro check` dan `npm run build` selesai tanpa error.',
    '- Jaga kontras minimal 4.5:1 untuk teks dan 3:1 untuk batas elemen interaktif di semua tema.',
    '- Pastikan seluruh komponen dapat diakses lewat keyboard (`Tab`, `Enter`, `Escape`) serta bebas horizontal overflow di layar mobile.',
  ].join('\n'),

  SECURITY: [
    '# Kebijakan Keamanan DWNVRS',
    '',
    'Keamanan pengguna dan integritas repositori di `github.com/DWNVRS` adalah prioritas utama.',
    '',
    '## Melaporkan Kerentanan Secara Privat',
    '',
    'Jangan membuka Issue publik untuk laporan kerentanan keamanan.',
    '',
    'Gunakan fitur pelaporan privat GitHub pada repositori terkait: buka tab **Security**, lalu pilih **Report a vulnerability** (Private Security Advisory).',
    '',
    'Sertakan informasi berikut agar tim maintainer dapat segera mereproduksi dan menanganinya:',
    '',
    '- Versi atau commit yang terdampak beserta URL/route terkait.',
    '- Langkah reproduksi secara bertahap dan dampak potensial.',
    '- Saran mitigasi apabila Anda sudah memilikinya.',
    '',
    '## Versi yang Didukung',
    '',
    'Perbaikan keamanan hanya diterapkan pada branch `main` dan rilis produksi terbaru setiap repositori.',
  ].join('\n'),
} as const;
