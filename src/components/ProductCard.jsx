import { Link } from 'react-router-dom';
import ProductImage from './ProductImage.jsx';
import { displayName, formatPrice } from '../data/products.js';
import { useI18n } from '../context/I18nContext.jsx';
import { useTilt } from '../hooks/useTilt.js';

export default function ProductCard({ product }) {
  const { t } = useI18n();
  const tilt = useTilt(9);
  const { id, name, brand, price, oldPrice, discount, images, sizes, isNew, inStock } = product;
  return (
    <article className="card">
      <Link to={`/product/${id}`} className="card__link">
        <div className="card__media" ref={tilt.ref} onPointerMove={tilt.onPointerMove} onPointerLeave={tilt.onPointerLeave}>
          {isNew && <span className="badge">{t('card.new')}</span>}
          {inStock && <span className="badge badge--stock">{t('card.stock')}</span>}
          {discount && <span className="badge badge--sale">{t('card.sale', { n: discount })}</span>}
          <ProductImage src={images[0]} alt={displayName(product)} />
          <span className="tilt-glare" aria-hidden="true" />
        </div>
        <div className="card__body">
          <p className="card__brand">{brand}</p>
          <h3 className="card__name">{name}</h3>
          <p className="card__sizes">EU {sizes[0]}–{sizes[sizes.length - 1]}</p>
          <p className="card__price">
            {formatPrice(price)}
            {oldPrice && <s className="price-old" aria-label={t('card.was', { price: formatPrice(oldPrice) })}>{formatPrice(oldPrice)}</s>}
          </p>
        </div>
      </Link>
    </article>
  );
}
