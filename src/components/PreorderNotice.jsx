import Reveal from './Reveal.jsx';
import { useI18n } from '../context/I18nContext.jsx';

const steps = ['1', '2', '3'];

export default function PreorderNotice() {
  const { t } = useI18n();
  return (
    <section className="section" aria-labelledby="how-title">
      <div className="container">
        <h2 id="how-title" className="section__title">{t('how.title')}</h2>
        <ol className="steps">
          {steps.map((n, i) => (
            <Reveal as="li" key={n} delay={i * 120} className="steps__item">
              <span className="steps__num">0{n}</span>
              <h3>{t(`how.${n}.t`)}</h3>
              <p>{t(`how.${n}.d`)}</p>
            </Reveal>
          ))}
        </ol>
        <p className="fineprint">{t('how.fine')}</p>
      </div>
    </section>
  );
}
