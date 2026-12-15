import { Link } from 'react-router-dom';
import Reveal from './Reveal.jsx';
import { useI18n } from '../context/I18nContext.jsx';

// Photo + copy split banner (skater in mid-air).
export default function StreetBanner() {
  const { t } = useI18n();
  return (
    <section className="section street" aria-labelledby="street-title">
      <div className="container street__inner">
        <Reveal className="street__copy">
          <p className="eyebrow">{t('street.eyebrow')}</p>
          <h2 id="street-title" className="street__title">{t('street.title')}</h2>
          <p className="street__text">{t('street.text')}</p>
          <Link to="/shop" className="btn btn--primary">{t('street.cta')}</Link>
        </Reveal>
        <Reveal className="street__photo" delay={150}>
          <img src="/images/lifestyle/street.jpg" alt={t('street.alt')} width="1000" height="1250" loading="lazy" decoding="async" />
        </Reveal>
      </div>
    </section>
  );
}
