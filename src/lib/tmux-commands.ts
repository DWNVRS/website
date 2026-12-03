export type TmuxThemeId =
  | 'dwnvrs'
  | 'dawn-light'
  | 'tokyo-night'
  | 'gruvbox'
  | 'catppuccin'
  | 'dracula';

export interface TmuxThemeMeta {
  id: TmuxThemeId;
  label: string;
  scheme: 'dark' | 'light';
  themeColor: string;
}

export const TMUX_THEMES: TmuxThemeMeta[] = [
  { id: 'dwnvrs', label: 'DWNVRS Violet (Default)', scheme: 'dark', themeColor: '#0d0b14' },
  { id: 'dawn-light', label: 'Dawn Light', scheme: 'light', themeColor: '#ffffff' },
  { id: 'tokyo-night', label: 'Tokyo Night', scheme: 'dark', themeColor: '#1a1b26' },
  { id: 'gruvbox', label: 'Gruvbox Dark', scheme: 'dark', themeColor: '#282828' },
  { id: 'catppuccin', label: 'Catppuccin Mocha', scheme: 'dark', themeColor: '#1e1e2e' },
  { id: 'dracula', label: 'Dracula', scheme: 'dark', themeColor: '#222430' },
];

export interface CommandEntry {
  cmd: string;
  desc: string;
  keywords: string[];
}

export const COMMAND_CATALOG: CommandEntry[] = [
  { cmd: ':0', desc: 'Pindah ke 0:home', keywords: ['home', 'beranda', '0'] },
  { cmd: ':1', desc: 'Pindah ke 1:members (htop)', keywords: ['members', 'tim', 'htop', '1'] },
  { cmd: ':2', desc: 'Pindah ke 2:repos (git log)', keywords: ['repos', 'github', 'git', '2'] },
  { cmd: ':3', desc: 'Pindah ke 3:about (README)', keywords: ['about', 'readme', '3'] },
  { cmd: ':4', desc: 'Pindah ke 4:showcase (katalog)', keywords: ['showcase', 'gallery', 'proyek', '4'] },
  { cmd: ':5', desc: 'Pindah ke 5:contribute (CONTRIBUTING)', keywords: ['contribute', 'pr', 'security', '5'] },
  { cmd: ':security', desc: 'Buka kebijakan keamanan (SECURITY.md)', keywords: ['security', 'kerentanan'] },
  { cmd: ':vsplit', desc: 'Bagi layar kiri-kanan (Ctrl+B %)', keywords: ['split', 'vsplit', 'pane', '%'] },
  { cmd: ':hsplit', desc: 'Bagi layar atas-bawah (Ctrl+B ")', keywords: ['hsplit', 'split', 'pane', '"'] },
  { cmd: ':zoom', desc: 'Toggle zoom pane aktif (Ctrl+B z)', keywords: ['zoom', 'maximize', 'z'] },
  { cmd: ':close', desc: 'Tutup pane sekunder (Ctrl+B x)', keywords: ['close', 'tutup', 'x'] },
  { cmd: ':theme', desc: 'Ganti ke tema berikutnya', keywords: ['theme', 'tema', 'warna'] },
  { cmd: ':theme dwnvrs', desc: 'Tema default Dawn Violet Dark', keywords: ['theme', 'dwnvrs', 'dark'] },
  { cmd: ':theme dawn-light', desc: 'Tema terang Dawn Light', keywords: ['theme', 'light', 'terang'] },
  { cmd: ':theme tokyo-night', desc: 'Tema Tokyo Night', keywords: ['theme', 'tokyo'] },
  { cmd: ':theme gruvbox', desc: 'Tema Gruvbox Dark', keywords: ['theme', 'gruvbox'] },
  { cmd: ':theme catppuccin', desc: 'Tema Catppuccin Mocha', keywords: ['theme', 'catppuccin'] },
  { cmd: ':theme dracula', desc: 'Tema Dracula', keywords: ['theme', 'dracula'] },
  { cmd: ':crt', desc: 'Toggle overlay scanlines CRT', keywords: ['crt', 'scanline'] },
  { cmd: ':refresh', desc: 'Muat ulang data live GitHub API', keywords: ['refresh', 'sync', 'reload'] },
  { cmd: ':whoami', desc: 'Tampilkan identitas sesi aktif', keywords: ['whoami', 'info'] },
  { cmd: ':github', desc: 'Buka github.com/DWNVRS di tab baru', keywords: ['github', 'org'] },
  { cmd: ':help', desc: 'Buka panduan keybinding dan tema (?)', keywords: ['help', 'bantuan', 'shortcut'] },
  { cmd: ':q!', desc: 'Keluar darurat ala vim (peringatan santai)', keywords: ['quit', 'q', 'vim'] },
];

export type ParsedCommand =
  | { type: 'navigate'; path: string; label: string }
  | { type: 'theme'; themeId?: TmuxThemeId }
  | { type: 'split'; direction: 'lr' | 'tb' }
  | { type: 'focusPane' }
  | { type: 'zoomPane' }
  | { type: 'closePane' }
  | { type: 'toggleCrt' }
  | { type: 'refresh' }
  | { type: 'help' }
  | { type: 'external'; url: string; label: string }
  | { type: 'message'; text: string; tone?: 'ok' | 'warn' | 'danger' };

const ROUTE_MAP: Record<string, { path: string; label: string }> = {
  '0': { path: '/', label: '0:home' },
  home: { path: '/', label: '0:home' },
  '1': { path: '/members', label: '1:members' },
  members: { path: '/members', label: '1:members' },
  '2': { path: '/repos', label: '2:repos' },
  repos: { path: '/repos', label: '2:repos' },
  '3': { path: '/about', label: '3:about' },
  about: { path: '/about', label: '3:about' },
  '4': { path: '/showcase', label: '4:showcase' },
  showcase: { path: '/showcase', label: '4:showcase' },
  gallery: { path: '/showcase', label: '4:showcase' },
  '5': { path: '/contribute', label: '5:contribute' },
  contribute: { path: '/contribute', label: '5:contribute' },
  security: { path: '/security', label: 'SECURITY.md' },
};

export function parseTmuxCommand(rawInput: string): ParsedCommand {
  const cleaned = rawInput.trim().replace(/^:/, '').toLowerCase();
  if (!cleaned) {
    return { type: 'message', text: 'Ketik perintah (mis. :theme, :repos, :vsplit, :help).', tone: 'warn' };
  }

  if (ROUTE_MAP[cleaned]) {
    const dest = ROUTE_MAP[cleaned];
    return { type: 'navigate', path: dest.path, label: dest.label };
  }

  if (cleaned === 'theme') {
    return { type: 'theme' };
  }

  if (cleaned.startsWith('theme ')) {
    const arg = cleaned.slice(6).trim() as TmuxThemeId;
    const match = TMUX_THEMES.find((t) => t.id === arg);
    if (!match) {
      return {
        type: 'message',
        text: `Tema "${arg}" tidak dikenal. Pilihan: ${TMUX_THEMES.map((t) => t.id).join(', ')}.`,
        tone: 'danger',
      };
    }
    return { type: 'theme', themeId: match.id };
  }

  if (cleaned === 'vsplit' || cleaned === 'split' || cleaned === '%') {
    return { type: 'split', direction: 'lr' };
  }
  if (cleaned === 'hsplit' || cleaned === '"') {
    return { type: 'split', direction: 'tb' };
  }
  if (cleaned === 'o' || cleaned === 'focus' || cleaned === 'next-pane') {
    return { type: 'focusPane' };
  }
  if (cleaned === 'z' || cleaned === 'zoom') {
    return { type: 'zoomPane' };
  }
  if (cleaned === 'x' || cleaned === 'close') {
    return { type: 'closePane' };
  }
  if (cleaned === 'crt') {
    return { type: 'toggleCrt' };
  }
  if (cleaned === 'refresh' || cleaned === 'sync') {
    return { type: 'refresh' };
  }
  if (cleaned === 'help' || cleaned === '?') {
    return { type: 'help' };
  }
  if (cleaned === 'whoami') {
    return { type: 'message', text: 'guest@dwnvrs (session [dwnvrs], org github.com/DWNVRS)', tone: 'ok' };
  }
  if (cleaned === 'github' || cleaned === 'org') {
    return { type: 'external', url: 'https://github.com/DWNVRS', label: 'github.com/DWNVRS' };
  }
  if (cleaned === 'q' || cleaned === 'q!' || cleaned === 'wq') {
    return { type: 'message', text: 'Sesi [dwnvrs] tetap berjalan. Pakai tab window atau Ctrl+B 0..5.', tone: 'warn' };
  }

  return {
    type: 'message',
    text: `Perintah ":${cleaned}" tidak ditemukan. Coba :help atau pilih dari daftar.`,
    tone: 'danger',
  };
}

export function filterCommands(query: string): CommandEntry[] {
  const q = query.trim().replace(/^:/, '').toLowerCase();
  if (!q) return COMMAND_CATALOG;
  return COMMAND_CATALOG.filter(
    (item) =>
      item.cmd.toLowerCase().includes(q) ||
      item.desc.toLowerCase().includes(q) ||
      item.keywords.some((kw) => kw.includes(q)),
  );
}
