import Reveal from './Reveal.jsx';
import { STORE } from '../config/store.js';
import { useI18n } from '../context/I18nContext.jsx';

// "Can't find your pair?" banner over a black-and-white photo of a sneaker wall.
export default function SourcingBanner() {
  const { t } = useI18n();
  const mail = `mailto:${STORE.email}?subject=${encodeURIComponent(t('source.subject'))}`;
  return (
    <section className="source" aria-labelledby="source-title">
      <img className="source__bg" src="/images/lifestyle/wall.jpg" alt="" width="1800" height="787" loading="lazy" decoding="async" />
      <div className="container source__inner">
        <Reveal>
          <h2 id="source-title" className="source__title">{t('source.title')}</h2>
          <p className="source__text">{t('source.text')}</p>
          <a href={mail} className="btn btn--primary">{t('source.cta')}</a>
        </Reveal>
      </div>
    </section>
  );
}
