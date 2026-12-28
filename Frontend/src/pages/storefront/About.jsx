import { Link, useOutletContext } from 'react-router-dom';

export default function About() {
  const { business: b } = useOutletContext();
  const s = b.storeSettings;
  const sections = [
    ['Our story', s.story || b.description],
    ['Our mission', s.mission],
    ['Our vision', s.vision],
    ['What makes us special', s.special],
  ];

  return sections.map(([fallback, text], n) => {
    const { title, image } = s.about?.[n] || {};
    return text && (
      <section className="intro" key={fallback} style={image ? undefined : { gridTemplateColumns: '1fr', textAlign: 'center' }}>
        <div style={{ order: n % 2 }}>
          <h2>{title || fallback}</h2>
          <p>{text}</p>
          {n === 0 && <Link className="sf-btn" to={`/store/${b.slug}/products`}>Shop now</Link>}
        </div>
        {image && <img src={image} alt={title || fallback} />}
      </section>
    );
  });
}