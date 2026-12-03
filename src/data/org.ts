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
    summary: 'Organization overview, live GitHub status, and quick navigation',
  },
  {
    index: 1,
    key: '1:members',
    path: '/members',
    label: 'Members',
    command: 'htop -u dwnvrs-team',
    summary: 'DWNVRS maintainers and contributors in htop and neofetch views',
  },
  {
    index: 2,
    key: '2:repos',
    path: '/repos',
    label: 'Repos',
    command: 'git log --oneline --org=DWNVRS',
    summary: 'Live public repositories from github.com/DWNVRS and the DAWNVERSE ecosystem',
  },
  {
    index: 3,
    key: '3:about',
    path: '/about',
    label: 'About',
    command: 'cat README.md',
    summary: 'About DWNVRS (DAWNVERSE), architecture, and core stack',
  },
  {
    index: 4,
    key: '4:showcase',
    path: '/showcase',
    label: 'Showcase',
    command: 'ls -la ~/showcase',
    summary: 'Catalog of interfaces, design systems, and active DAWNVERSE projects',
  },
  {
    index: 5,
    key: '5:contribute',
    path: '/contribute',
    label: 'Contribute',
    command: 'cat .github/CONTRIBUTING.md',
    summary: 'Pull request guidelines, repository standards, and security policy',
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
    description: 'Personal portfolio for Dawn (DWNVRS) built with Astro SSR, Material Design 3, Supabase RLS, and Last.fm live scrobbling.',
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
    description: 'Tmux-style terminal workspace for the DWNVRS (DAWNVERSE) GitHub organization built with Astro SSR, Pure CSS, and 6 WCAG-AA themes.',
    htmlUrl: 'https://github.com/DWNVRS/website',
    homepageUrl: 'https://dwnvrsorg.vercel.app',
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
    summary: 'Full-viewport tmux terminal workspace with 6 windows, horizontal and vertical split panes, a command palette (:), and 6 WCAG-AA themes.',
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
    summary: 'Personal site at dawnverse.my.id built with Astro, Supabase Postgres with Row Level Security, and Material Design 3 Expressive theming.',
    stack: ['Astro', 'Supabase', 'Material 3', 'Last.fm API'],
    diagramId: 'portfolio',
    url: 'https://dawnverse.my.id',
    urlLabel: 'Visit dawnverse.my.id',
  },
  {
    id: 'dawn-tokens',
    num: '03',
    title: 'Dawn Violet Token Architecture',
    category: 'design',
    summary: 'Six terminal themes (dwnvrs, dawn-light, tokyo-night, gruvbox, catppuccin, dracula) verified at 4.5:1 text contrast and 3:1 UI boundary contrast.',
    stack: ['CSS Custom Properties', 'WCAG AA', 'IBM Plex Mono'],
    diagramId: 'tokens',
  },
  {
    id: 'github-sync',
    num: '04',
    title: 'GitHub Live Sync & Fallback Cache',
    category: 'systems',
    summary: 'Server-side GitHub API sync module with a 5-second timeout, 5-minute in-memory TTL cache, and deterministic fallback during rate limits.',
    stack: ['GitHub REST API', 'TTL Cache', 'TypeScript'],
    diagramId: 'github-sync',
    url: '/api/github.json',
    urlLabel: 'View JSON endpoint',
  },
];

export const DEFAULT_DOCS = {
  README: [
    '# DWNVRS (DAWNVERSE)',
    '',
    'DWNVRS is a GitHub organization started by Dawn in Indonesia to build full-stack web applications, design systems, and developer tools with modern web standards and AI-assisted workflows.',
    '',
    '## Engineering Focus',
    '',
    '- **Server-First Architecture**: Keep data fetching, validation, and caching on the server with Astro SSR and strict TypeScript.',
    '- **Fast, Accessible Interfaces**: Use semantic HTML, full keyboard navigation, and WCAG AA verified color contrast across every theme.',
    '- **Open-Source Transparency**: Maintain public repositories, clear contribution guidelines, and a documented security policy from day one.',
    '',
    '## Workspace Quick Navigation',
    '',
    'Use the window tabs in the bottom bar, press `Ctrl+B` followed by `0` through `5`, or press `:` to open the command palette.',
  ].join('\n'),

  CONTRIBUTING: [
    '# DWNVRS Contribution Guide',
    '',
    'Thank you for contributing to the DWNVRS (DAWNVERSE) ecosystem. Code improvements, accessibility fixes, documentation updates, and new terminal themes are welcome.',
    '',
    '## Pull Request Workflow',
    '',
    '1. Fork the target repository under `github.com/DWNVRS` and create a new branch from `main`.',
    '2. Run local type checks and the production build before committing.',
    '3. Keep commit messages concise with clear prefixes such as `feat:`, `fix:`, `docs:`, or `refactor:`.',
    '4. Describe what changed, how you verified it, and attach UI screenshots when modifying visual layout.',
    '',
    '## Code and Quality Standards',
    '',
    '- Ensure `npx astro check` and `npm run build` pass with zero errors.',
    '- Maintain at least 4.5:1 contrast for text and 3:1 for interactive boundaries across all themes.',
    '- Verify full keyboard accessibility (`Tab`, `Enter`, `Escape`) and zero horizontal overflow on mobile viewports.',
  ].join('\n'),

  SECURITY: [
    '# DWNVRS Security Policy',
    '',
    'User safety and repository integrity across `github.com/DWNVRS` come first.',
    '',
    '## Private Vulnerability Reporting',
    '',
    'Do not open a public Issue to report a security vulnerability.',
    '',
    'Use GitHub private reporting on the affected repository: open the **Security** tab and select **Report a vulnerability** (Private Security Advisory).',
    '',
    'Include the following details so maintainers can reproduce and resolve the issue quickly:',
    '',
    '- Affected version or commit along with the relevant URL or route.',
    '- Step-by-step reproduction instructions and potential impact.',
    '- Suggested mitigation if you already have one.',
    '',
    '## Supported Versions',
    '',
    'Security fixes are applied only to the `main` branch and the latest production release of each repository.',
  ].join('\n'),
} as const;
