export const FIELDS = ['primary', 'secondary', 'accent', 'background', 'text'];
const make = (...c) => Object.fromEntries(FIELDS.map((f, i) => [f, c[i]]));
export const PRESETS = {
  'Forest & Ivory': make('#0f4c3a', '#efe8da', '#9a7328', '#fdfbf6', '#17201c'),
  'Black & Beige': make('#161616', '#e9dfd0', '#8a6a48', '#ffffff', '#1f1c19'),
  'Soft Rose': make('#8f4257', '#f8e4e8', '#b0705f', '#fffafa', '#33232a'),
  'Black & Gold': make('#111111', '#f1e9d6', '#8c6d1f', '#fcf9f0', '#1c1a14'),
};
export const isHex = (v) => /^#[0-9a-f]{6}$/i.test(v || '');
export function getTheme(s = {}) {
  const t = { ...PRESETS['Forest & Ivory'], ...(isHex(s.brandColor) && { primary: s.brandColor }) };
  FIELDS.forEach((f) => { if (isHex(s.theme?.[f])) t[f] = s.theme[f]; });
  return t;
}
const lum = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255)
  .map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4))
  .reduce((s, c, i) => s + c * [0.2126, 0.7152, 0.0722][i], 0);
export const contrast = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m); return (x + 0.05) / (y + 0.05); };
const on = (c) => (contrast(c, '#ffffff') >= contrast(c, '#000000') ? '#ffffff' : '#000000');
export const themeVars = (t) => ({
  '--brand': t.primary, '--brand-contrast': on(t.primary), '--second': t.secondary, '--on-second': on(t.secondary),
  '--accent': t.accent, '--on-accent': on(t.accent), '--bg': t.background, '--ink': t.text,
});
export const stock = (seed, w = 1600, h = 900) => `https://picsum.photos/seed/${encodeURIComponent(seed)}/${w}/${h}`;
