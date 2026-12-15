import { Link } from 'react-router-dom';
import ProductImage from './ProductImage.jsx';
import Reveal from './Reveal.jsx';
import { displayName, products } from '../data/products.js';
import { useI18n } from '../context/I18nContext.jsx';

const RING = products.slice(0, 8); // newest pairs (the ring has 8 slots)

// A rotating 3D carousel built with CSS 3D transforms (no libraries).
export default function Showcase3D() {
  const { t } = useI18n();
  return (
    <section className="section showcase" aria-labelledby="showcase-title">
      <div className="container">
        <Reveal className="section__head">
          <div>
            <h2 id="showcase-title" className="section__title">{t('home.showcase')}</h2>
            <p className="section__sub">{t('home.showcaseSub')}</p>
          </div>
        </Reveal>
      </div>
      <div className="ring" role="list" aria-label={t('showcase.aria')}>
        <div className="ring__spin">
          {RING.map((p, i) => (
            <Link key={p.id} to={`/product/${p.id}`} role="listitem" className="ring__item" style={{ '--i': i }}>
              <span className="ring__img"><ProductImage src={p.images[0]} alt={displayName(p)} /></span>
              <span className="ring__name">{p.name}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
