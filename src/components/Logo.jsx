import { Link } from 'react-router-dom';
import { useI18n } from '../context/I18nContext.jsx';

// Header: SD monogram + wordmark. Footer (inverted): the full lockup.
export default function Logo({ inverted = false }) {
  const { t } = useI18n();
  return (
    <Link to="/" className={`logo${inverted ? ' logo--inverted' : ''}`} aria-label={t('a11y.homeLink')}>
      {inverted ? (
        <img src="/images/logo-full.png" alt="" className="logo__img" width="1200" height="473" />
      ) : (
        <>
          <span className="logo__mark" aria-hidden="true">
            <img src="/images/logo-mark.png" alt="" className="logo__img" width="600" height="226" />
          </span>
          <span className="logo__word" aria-hidden="true">Sole District</span>
        </>
      )}
    </Link>
  );
}
