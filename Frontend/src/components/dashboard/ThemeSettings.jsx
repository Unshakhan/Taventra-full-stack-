import { useState } from 'react';
import { FIELDS, PRESETS, getTheme, themeVars, isHex, contrast } from '../../utils/theme';
import { updateStoreBranding } from '../../services/api';
import { useBusiness } from '../../context/BusinessContext';
import { useToast } from '../../context/ToastContext';
import Button from '../common/Button';

const TEXTS = {instagram: 'Instagram link (https://...)', tiktok: 'TikTok link (https://...)', facebook: 'Facebook link (https://...)', announcement: 'Announcements (separate with |)', story: 'Brand story', mission: 'Mission', vision: 'Vision', special: 'What makes your store special' };

export default function ThemeSettings({ business: b }) {
  const { refresh } = useBusiness();
  const { notify } = useToast();
  const [t, setT] = useState(() => getTheme(b.storeSettings));
  const [copy, setCopy] = useState(() => Object.fromEntries(Object.keys(TEXTS).map((k) => [k, b.storeSettings[k] || ''])));
  const valid = FIELDS.every((f) => isHex(t[f]));
  const save = async () => {
    try {
      await updateStoreBranding(b.id, { settings: { theme: t, brandColor: t.primary, ...copy } });
      await refresh();
      notify('Theme saved.');
    } catch (e) { notify(e.message, 'error'); }
  };
  return (
    <section className="card">
      <h2>Customize store theme</h2>
      <p>{Object.entries(PRESETS).map(([n, p]) => <Button key={n} type="button" variant="secondary" aria-pressed={FIELDS.every((f) => p[f] === t[f])} onClick={() => setT(p)}>{FIELDS.every((f) => p[f] === t[f]) ? '✓ ' : ''}{n}</Button>)}</p>
      {FIELDS.map((f) => (
        <div className="field" key={f}>
          <label htmlFor={`t-${f}`}>{f[0].toUpperCase() + f.slice(1)} color</label>
          <span style={{ display: 'flex', gap: 8 }}>
            <input type="color" aria-label={`${f} picker`} value={isHex(t[f]) ? t[f] : '#000000'} onChange={(e) => setT({ ...t, [f]: e.target.value })} />
            <input id={`t-${f}`} value={t[f]} maxLength={7} onChange={(e) => setT({ ...t, [f]: e.target.value })} />
          </span>
          {!isHex(t[f]) && <span role="alert">Use a code like #0f4c3a.</span>}
        </div>
      ))}
      {valid && contrast(t.text, t.background) < 4.5 && <p role="alert">Text may be hard to read on this background.</p>}
      {valid && (
        <div style={{ ...themeVars(t), background: t.background, color: t.text, border: '1px solid #ccc' }}>
          <div style={{ background: t.accent, color: 'var(--on-accent)', textAlign: 'center' }}>Announcement</div>
          <div style={{ background: t.primary, color: 'var(--brand-contrast)', padding: 12 }}>{b.name}</div>
          <div style={{ padding: 16 }}>Sample text <span style={{ color: t.accent }}>and a link</span></div>
          <div style={{ background: t.secondary, color: 'var(--on-second)', padding: 16 }}>Promotion banner</div>
        </div>
      )}
      {Object.entries(TEXTS).map(([k, label]) => <div className="field" key={k}><label htmlFor={k}>{label}</label><textarea id={k} rows="2" maxLength={600} value={copy[k]} onChange={(e) => setCopy({ ...copy, [k]: e.target.value })} /></div>)}
      <Button type="button" onClick={save} disabled={!valid}>Save theme</Button>{' '}
      <Button type="button" variant="secondary" onClick={() => setT(PRESETS['Forest & Ivory'])}>Reset to default</Button>
    </section>
  );
}
