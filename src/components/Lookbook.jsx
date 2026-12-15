import { Link } from 'react-router-dom';
import Reveal from './Reveal.jsx';
import { useI18n } from '../context/I18nContext.jsx';

const TILES = ['1', '2', '3', '4'];

// Four portrait photos in a grid; each opens the shop.
export default function Lookbook() {
  const { t } = useI18n();
  return (
    <section className="section" aria-labelledby="look-title">
      <div className="container">
        <Reveal className="section__head">
          <div>
            <h2 id="look-title" className="section__title">{t('look.title')}</h2>
            <p className="section__sub">{t('look.sub')}</p>
          </div>
        </Reveal>
        <div className="look">
          {TILES.map((n, i) => (
            <Reveal key={n} delay={i * 90}>
              <Link to="/shop" className="look__tile">
                <img src={`/images/lifestyle/look-${n}.jpg`} alt={t(`look.${n}.alt`)} width="800" height="1000" loading="lazy" decoding="async" />
                <span className="look__label">{t(`look.${n}.label`)}</span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
