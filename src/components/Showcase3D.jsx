import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import ProductImage from './ProductImage.jsx';
import Reveal from './Reveal.jsx';
import { displayName, formatPrice, products } from '../data/products.js';
import { useI18n } from '../context/I18nContext.jsx';

const RING = products.slice(0, 8); // newest pairs (the ring has 8 slots)
const STEP = 360 / RING.length;
const AUTO_SPEED = 7; // degrees per second while idle
const norm = (a) => ((((a + 180) % 360) + 360) % 360) - 180; // -> [-180, 180)

// "Sneaker orbit": a 3D ring you can drag, flick, or step through with the arrows.
// The pair at the front is lit and enlarged, the others fade into the background.
// All per-frame work (rotation, depth, opacity) is written straight to the DOM, so React only re-renders when the front pair changes.
export default function Showcase3D() {
  const { t } = useI18n();
  const [front, setFront] = useState(0);
  const stage = useRef(null);
  const spin = useRef(null);
  const items = useRef([]);
  const st = useRef({ rot: 0, vel: 0, target: null, dragging: false, lastX: 0, moved: 0, idle: 0, tiltX: 0, tiltT: 0, front: 0, reduce: false });

  const rotateTo = useCallback((index) => {
    const s = st.current;
    s.target = s.rot + norm(index * STEP - s.rot);
    s.vel = 0;
    s.idle = 0;
  }, []);

  useEffect(() => {
    const s = st.current;
    s.reduce = typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf = 0;
    let last = performance.now();
    let visible = true;
    const io = typeof IntersectionObserver === 'function'
      ? new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, { rootMargin: '120px' })
      : null;
    if (io && stage.current) io.observe(stage.current);

    const frame = (now) => {
      raf = requestAnimationFrame(frame);
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!visible || !spin.current) return;
      if (!s.dragging) {
        if (s.target !== null) {
          s.rot += (s.target - s.rot) * Math.min(1, dt * 7);
          if (Math.abs(s.target - s.rot) < 0.05) { s.rot = s.target; s.target = null; }
        } else {
          s.rot += s.vel * dt;
          s.vel *= Math.pow(0.04, dt); // friction
          s.idle += dt;
          if (!s.reduce && s.idle > 2.2 && Math.abs(s.vel) < 4) s.rot += AUTO_SPEED * dt; // resume the slow spin
        }
      }
      s.tiltX += (s.tiltT - s.tiltX) * Math.min(1, dt * 4);
      spin.current.style.transform = `rotateX(${-9 + s.tiltX}deg) rotateY(${-s.rot}deg)`;
      let best = 0; let bestF = -2;
      items.current.forEach((el, i) => {
        if (!el) return;
        const f = Math.cos(((i * STEP - s.rot) * Math.PI) / 180);
        el.style.setProperty('--d', ((f + 1) / 2).toFixed(3));
        if (f > bestF) { bestF = f; best = i; }
      });
      if (best !== s.front) { s.front = best; setFront(best); }
    };
    raf = requestAnimationFrame(frame);
    return () => { cancelAnimationFrame(raf); if (io) io.disconnect(); };
  }, []);

  const onDown = (e) => {
    const s = st.current;
    s.dragging = true; s.lastX = e.clientX; s.moved = 0; s.vel = 0; s.target = null; s.idle = 0;
    try { e.currentTarget.setPointerCapture(e.pointerId); } catch { /* not supported */ }
  };
  const onMove = (e) => {
    const s = st.current;
    const box = stage.current.getBoundingClientRect();
    s.tiltT = ((e.clientY - box.top) / box.height - 0.5) * -10; // a little parallax with the pointer
    if (!s.dragging) return;
    const dx = e.clientX - s.lastX;
    s.lastX = e.clientX;
    s.moved += Math.abs(dx);
    s.rot -= dx * 0.32;
    s.vel = -dx * 0.32 * 60 * 0.6 + s.vel * 0.4; // degrees per second, smoothed
  };
  const onUp = () => { st.current.dragging = false; };
  const onLeave = () => { st.current.tiltT = 0; };
  // A tap on the front pair opens it; a tap on any other pair brings it to the front; a drag never opens anything.
  const onLink = (e, i) => {
    if (st.current.moved > 6) { e.preventDefault(); return; }
    if (i !== st.current.front) { e.preventDefault(); rotateTo(i); }
  };
  const onKey = (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); rotateTo((st.current.front + 1) % RING.length); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); rotateTo((st.current.front - 1 + RING.length) % RING.length); }
  };

  const p = RING[front];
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
      <div className="orbit" ref={stage} onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp} onPointerCancel={onUp} onPointerLeave={onLeave} onKeyDown={onKey}>
        <span className="orbit__mark" aria-hidden="true" />
        <span className="orbit__spot" aria-hidden="true" />
        <span className="orbit__floor" aria-hidden="true" />
        <div className="orbit__ring" role="list" aria-label={t('showcase.aria')}>
          <div className="orbit__spin" ref={spin}>
            {RING.map((item, i) => (
              <Link key={item.id} to={`/product/${item.id}`} role="listitem" ref={(el) => { items.current[i] = el; }}
                className={`orbit__item${i === front ? ' is-front' : ''}`} style={{ '--i': i }} draggable="false" onClick={(e) => onLink(e, i)}>
                <span className="orbit__img"><ProductImage src={item.images[0]} alt={displayName(item)} /></span>
              </Link>
            ))}
          </div>
        </div>
      </div>
      <div className="orbit__panel">
        <button type="button" className="orbit__btn" onClick={() => rotateTo((front - 1 + RING.length) % RING.length)} aria-label={t('showcase.prev')}>&larr;</button>
        <div className="orbit__info" aria-live="polite">
          <p className="orbit__brand">{p.brand}</p>
          <p className="orbit__name">{p.name}</p>
          <p className="orbit__price">
            {formatPrice(p.price)}
            {p.oldPrice && <s className="price-old">{formatPrice(p.oldPrice)}</s>}
          </p>
          <Link to={`/product/${p.id}`} className="btn btn--primary orbit__cta">{t('showcase.view')}</Link>
        </div>
        <button type="button" className="orbit__btn" onClick={() => rotateTo((front + 1) % RING.length)} aria-label={t('showcase.next')}>&rarr;</button>
      </div>
      <ol className="orbit__dots" aria-hidden="true">
        {RING.map((item, i) => <li key={item.id} className={i === front ? 'is-on' : ''} />)}
      </ol>
    </section>
  );
}
