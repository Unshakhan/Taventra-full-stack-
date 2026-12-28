import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { stock } from '../../utils/theme';

export default function HeroCarousel({ business, products, base }) {
  const s = business.storeSettings;
  const own = products.filter((p) => p.image).slice(0, 2);
  const slides = [
    { title: business.name, text: s.tagline || business.description, img: s.banner || stock(`${business.slug}-1`) },
    { title: 'Explore our collection', text: `Browse everything from ${business.name}.`, img: own[0]?.image || stock(`${business.slug}-2`) },
    { title: 'New arrivals', text: 'See what was added most recently.', img: own[1]?.image || stock(`${business.slug}-3`) },
  ];
  const [i, setI] = useState(0);
  const go = (n) => setI((n + slides.length) % slides.length);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setTimeout(() => go(i + 1), 4000);
    return () => clearTimeout(t);
  }, [i]);

  return (
    <section className="carousel" aria-roledescription="carousel">
      {slides.map((x, n) => (
        <div key={n} className={`slide ${n === i ? 'on' : ''}`} style={{ backgroundImage: `linear-gradient(90deg,#000a,#0003),url("${x.img}")` }}>
          <div>
            <h2>{x.title}</h2>
            <p>{x.text}</p>
            <div className="hero__actions">
              <Link className="sf-btn sf-btn--light" to={`${base}/products`}>Shop now</Link>
              <Link className="sf-btn" to={`${base}/products?sort=newest`}>Explore collection</Link>
            </div>
          </div>
        </div>
      ))}
      <button className="arrow" style={{ left: 16 }} onClick={() => go(i - 1)} aria-label="Previous slide"><ChevronLeft /></button>
      <button className="arrow" style={{ right: 16 }} onClick={() => go(i + 1)} aria-label="Next slide"><ChevronRight /></button>
      <div className="dots">
        {slides.map((_, n) => <button key={n} className={n === i ? 'on' : ''} onClick={() => go(n)} aria-label={`Slide ${n + 1}`} />)}
      </div>
    </section>
  );
}