import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import Reveal from './Reveal.jsx';
import { useI18n } from '../context/I18nContext.jsx';

const TILES = ['1', '2', '3', '4'];

// Four portrait photos in a grid. A tap opens the full photo in a lightbox (Esc closes, arrows move between photos).
export default function Lookbook() {
  const { t } = useI18n();
  const [open, setOpen] = useState(null); // index of the open photo, or null
  const lastTile = useRef(null);
  const closeBtn = useRef(null);

  const close = useCallback(() => { setOpen(null); if (lastTile.current) lastTile.current.focus(); }, []);
  const step = useCallback((d) => setOpen((i) => (i === null ? i : (i + d + TILES.length) % TILES.length)), []);

  useEffect(() => {
    if (open === null) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    };
    document.addEventListener('keydown', onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    if (closeBtn.current) closeBtn.current.focus();
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = prevOverflow; };
  }, [open, close, step]);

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
              <button type="button" className="look__tile" aria-label={t('look.open', { name: t(`look.${n}.label`) })}
                onClick={(e) => { lastTile.current = e.currentTarget; setOpen(i); }}>
                <img src={`/images/lifestyle/look-${n}.jpg`} alt={t(`look.${n}.alt`)} width="800" height="1000" loading="lazy" decoding="async" />
                <span className="look__label">{t(`look.${n}.label`)}</span>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {open !== null && createPortal(
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={t(`look.${TILES[open]}.label`)} onClick={close}>
          <button type="button" ref={closeBtn} className="lightbox__btn lightbox__close" onClick={close} aria-label={t('look.close')}>&times;</button>
          <button type="button" className="lightbox__btn lightbox__prev" onClick={(e) => { e.stopPropagation(); step(-1); }} aria-label={t('look.prev')}>&larr;</button>
          <figure className="lightbox__fig" onClick={(e) => e.stopPropagation()}>
            <img key={open} src={`/images/lifestyle/look-${TILES[open]}-lg.jpg`} alt={t(`look.${TILES[open]}.alt`)} />
            <figcaption>{t(`look.${TILES[open]}.label`)} <span>{open + 1} / {TILES.length}</span></figcaption>
          </figure>
          <button type="button" className="lightbox__btn lightbox__next" onClick={(e) => { e.stopPropagation(); step(1); }} aria-label={t('look.next')}>&rarr;</button>
        </div>,
        document.body
      )}
    </section>
  );
}
