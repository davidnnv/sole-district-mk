import Hero from '../components/Hero.jsx';
import ProductSection from '../components/ProductSection.jsx';
import Marquee from '../components/Marquee.jsx';
import Showcase3D from '../components/Showcase3D.jsx';
import PreorderNotice from '../components/PreorderNotice.jsx';
import StreetBanner from '../components/StreetBanner.jsx';
import Lookbook from '../components/Lookbook.jsx';
import SourcingBanner from '../components/SourcingBanner.jsx';
import { featuredProducts, newArrivals, bestSellers, inStockProducts } from '../data/products.js';
import { useI18n } from '../context/I18nContext.jsx';

export default function HomePage() {
  const { t } = useI18n();
  return (
    <>
      <Hero />
      <Marquee />
      <ProductSection id="stock" title={t('home.stock')} subtitle={t('home.stockSub')}
        products={inStockProducts.slice(0, 4)} linkTo="/shop?avail=stock" linkLabel={t('home.shopAll')} />
      <ProductSection id="featured" title={t('home.featured')} subtitle={t('home.featuredSub')}
        products={featuredProducts.slice(0, 4)} linkTo="/shop" linkLabel={t('home.shopAll')} />
      <StreetBanner />
      <Showcase3D />
      <ProductSection id="new" title={t('home.new')} subtitle={t('home.newSub')}
        products={newArrivals.slice(0, 4)} linkTo="/new-arrivals" muted />
      <Lookbook />
      <ProductSection id="best" title={t('home.best')} subtitle={t('home.bestSub')}
        products={bestSellers.slice(0, 4)} linkTo="/shop" linkLabel={t('home.shopAll')} />
      <SourcingBanner />
      <PreorderNotice />
    </>
  );
}
