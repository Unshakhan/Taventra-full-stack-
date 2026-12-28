import { Link, useOutletContext } from 'react-router-dom';
import { PackageOpen } from 'lucide-react';
import useAsync from '../../hooks/useAsync';
import { getStoreProducts, getBestSellers } from '../../services/api';
import { formatPrice } from '../../utils/format';
import ProductCard from '../../components/storefront/ProductCard';
import StoreImage from '../../components/storefront/StoreImage';
import Section from '../../components/storefront/Section';
import HeroCarousel from '../../components/storefront/HeroCarousel';
import { stock } from '../../utils/theme';
import Spinner from '../../components/common/Spinner';
import EmptyState from '../../components/common/EmptyState';
import '../../components/storefront/Storefront.css';

const GIFT_LIMIT = 2000;

export default function StoreHome() {
  const { business } = useOutletContext();
  const base = `/store/${business.slug}`;
  const bleed = { width: '100vw', marginLeft: 'calc(50% - 50vw)', marginTop: 'calc(-1 * clamp(16px, 4vw, 48px))' };
  const s = business.storeSettings;
  const { data, loading, error, reload } = useAsync(async () => {
    const [products, best] = await Promise.all([getStoreProducts(business.id), getBestSellers(business.id, 4)]);
    return { products, best };
  }, [business.id]);

  if (loading && !data) return <Spinner label="Loading store" />;
  if (error) return <EmptyState title="Could not load this store" text={error} action={<button className="sf-btn" onClick={reload}>Try again</button>} />;

  const { products, best } = data;
  const featured = products.filter((p) => p.featured).slice(0, 4);
  const newest = [...products].sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, 4);
  const cats = Object.entries(products.reduce((m, p) => ({ ...m, [p.category]: (m[p.category] || 0) + 1 }), {}));
  const giftCount = products.filter((p) => p.price <= GIFT_LIMIT && p.stock > 0).length;

  return (
    <>
      <div style={bleed}><HeroCarousel business={business} products={products} base={base} /></div>

      {products.length === 0 ? (
        <EmptyState icon={PackageOpen} title="Products are coming soon" text="This store is still adding its catalogue. Please check back shortly." />
      ) : (
        <>
          <Section title="Shop by category">
            <div className="cat-grid">
              {cats.map(([c, n]) => (
                <Link key={c} className="cat-card" style={{ backgroundImage: `linear-gradient(transparent,#000b),url("${products.find((p) => p.category === c && p.image)?.image || stock(c, 600, 750)}")` }} to={`${base}/products?category=${encodeURIComponent(c)}`}>
                  <strong>{c}</strong><span>{n} {n === 1 ? 'product' : 'products'}</span>
                </Link>
              ))}
            </div>
          </Section>

          {featured.length > 0 && (
            <Section title="Featured products" linkTo={`${base}/products?featured=1`}>
              <div className="pgrid">{featured.map((p) => <ProductCard key={p.id} product={p} base={base} />)}</div>
            </Section>
          )}

          <section className="promo">
            <div>
              <h2>{s.promoText || (giftCount > 0 ? `Gifts under ${formatPrice(GIFT_LIMIT)}` : 'New arrivals have landed')}</h2>
              <p>{giftCount > 0 ? `${giftCount} ${giftCount === 1 ? 'product is' : 'products are'} available at this price.` : `See the latest from ${business.name}.`}</p>
            </div>
            <Link to={giftCount > 0 ? `${base}/products?maxPrice=${GIFT_LIMIT}&sort=priceAsc` : `${base}/products?sort=newest`} className="sf-btn">Browse now</Link>
          </section>

          <Section title="New arrivals" linkTo={`${base}/products?sort=newest`}>
            <div className="pgrid">{newest.map((p) => <ProductCard key={p.id} product={p} base={base} />)}</div>
          </Section>

          {best.length > 0 && (
            <Section title="Best sellers">
              <div className="pgrid">{best.map((p) => <ProductCard key={p.id} product={p} base={base} />)}</div>
            </Section>
          )}

          <section className="intro">
              {/* <img src={stock(`${business.slug}-intro`, 900, 675)} alt="" /> */}
              <img
  src={`/about/${business.slug}/home.jpeg`}
  alt="Welcome to Petals & Pearl"
  onError={(e) => {
    e.currentTarget.onerror = null;
    e.currentTarget.src = stock(`${business.slug}-intro`, 900, 675);
  }}
/>
            <div><h2>About {business.name}</h2><p>{s.story || business.description}</p><Link className="sf-btn" to={`${base}/about`}>Read our story</Link></div>
          </section>
        </>
      )}
    </>
  );
}
