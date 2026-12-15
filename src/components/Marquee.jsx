import { useI18n } from '../context/I18nContext.jsx';

// Endless scrolling strip of brand words. Purely decorative.
export default function Marquee() {
  const { t } = useI18n();
  const words = ['SOLE DISTRICT', t('marquee.1'), 'NIKE', 'JORDAN', 'NEW BALANCE', t('marquee.2'), t('marquee.3')];
  const row = (k) => (
    <ul className="marquee__row" key={k}>
      {words.map((w) => <li key={w}>{w}<span className="marquee__dot" /></li>)}
    </ul>
  );
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__track">{row('a')}{row('b')}</div>
    </div>
  );
}
