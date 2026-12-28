import { useState } from 'react';
import { updateStoreBranding } from '../../services/api';
import { useBusiness } from '../../context/BusinessContext';
import { useToast } from '../../context/ToastContext';
import { prepareImage } from '../../utils/image';
import Button from '../common/Button';

const TITLES = ['Our story', 'Our mission', 'Our vision', 'What makes us special'];

export default function AboutSettings({ business: b }) {
  const { refresh } = useBusiness();
  const { notify } = useToast();
  const [rows, setRows] = useState(() => TITLES.map((t, n) => ({ title: b.storeSettings.about?.[n]?.title || t, image: b.storeSettings.about?.[n]?.image || '' })));
  const change = (n, patch) => setRows((r) => r.map((row, i) => (i === n ? { ...row, ...patch } : row)));

  const pick = async (n, file) => {
    if (!file) return;
    try {
      change(n, { image: await prepareImage(file, { maxSide: 900, mime: 'image/jpeg', quality: 0.8 }) });
    } catch (e) { notify(e.message, 'error'); }
  };

  const save = async () => {
    try {
      await updateStoreBranding(b.id, { settings: { about: rows } });
      await refresh();
      notify('About page saved.');
    } catch (e) { notify(e.message, 'error'); }
  };

  return (
    <section className="card">
      <h2>About page headings and images</h2>
      {rows.map((row, n) => (
        <div className="field" key={TITLES[n]}>
          <label htmlFor={`about-title-${n}`}>Section {n + 1} heading</label>
          <input id={`about-title-${n}`} value={row.title} maxLength={60} onChange={(e) => change(n, { title: e.target.value })} />
          <input type="file" accept="image/*" aria-label={`Section ${n + 1} image`} onChange={(e) => pick(n, e.target.files[0])} />
          {row.image && (
            <>
              <img src={row.image} alt="" style={{ width: 160, borderRadius: 8 }} />
              <Button type="button" variant="secondary" onClick={() => change(n, { image: '' })}>Remove image</Button>
            </>
          )}
        </div>
      ))}
      <Button type="button" onClick={save}>Save About page</Button>
    </section>
  );
}