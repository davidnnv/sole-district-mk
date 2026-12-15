import { Link } from 'react-router-dom';
import ProductImage from './ProductImage.jsx';
import { displayName, formatPrice, getProductById } from '../data/products.js';
import { useI18n } from '../context/I18nContext.jsx';
import { useTilt } from '../hooks/useTilt.js';

const heroProduct = getProductById('air-jordan-4-sb-pine-green');

export default function Hero() {
  const { t } = useI18n();
  const tilt = useTilt(12);
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero__bg" aria-hidden="true">
        <img className="hero__photo" src="/images/lifestyle/hero-shop.jpg" alt="" width="1800" height="787" decoding="async" />
        <div className="hero__grid" />
        <span className="hero__orb hero__orb--a" />
        <span className="hero__orb hero__orb--b" />
        <div className="hero__mark"><img src="/images/logo-mark.png" alt="" /></div>
      </div>
      <div className="container hero__inner">
        <div className="hero__copy">
          <p className="eyebrow hero__eyebrow">{t('hero.eyebrow')}</p>
          <h1 id="hero-title" className="hero__title">
            <span className="hero__line"><span>{t('hero.title1')}</span></span>
            <span className="hero__line hero__line--accent"><span>{t('hero.title2')}</span></span>
          </h1>
          <p className="hero__text">{t('hero.text')}</p>
          <div className="hero__actions">
            <Link to="/shop" className="btn btn--primary">{t('hero.shop')}</Link>
            <Link to="/new-arrivals" className="btn btn--ghost">{t('hero.new')}</Link>
          </div>
        </div>
        <div className="hero__stage" ref={tilt.ref} onPointerMove={tilt.onPointerMove} onPointerLeave={tilt.onPointerLeave}>
          <Link to={`/product/${heroProduct.id}`} className="hero__card" aria-label={displayName(heroProduct)}>
            <ProductImage src={heroProduct.images[0]} alt={displayName(heroProduct)} eager />
            <span className="hero__glare" />
          </Link>
          <span className="hero__chip hero__chip--tl">{t('hero.chipNew')}</span>
          <span className="hero__chip hero__chip--br">{heroProduct.name} · {formatPrice(heroProduct.price)}</span>
        </div>
      </div>
    </section>
  );
}
