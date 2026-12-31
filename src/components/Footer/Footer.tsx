import { ArrowUp, Mail, MapPin, Send } from 'lucide-react';
import { Link } from 'react-router-dom';
import { CONTACTS } from '../../config/site';
import { mainNavigation } from '../../data/navigation';
import { services } from '../../data/services';
import { useI18n } from '../../i18n/I18nProvider';
import { prefersReducedMotion, scrollToTop } from '../../utils/scroll';
import { Logo } from '../Logo/Logo';
import './Footer.css';

const CONTACT_LINKS = [
  { key: 'telegram', icon: Send, ...CONTACTS.telegram },
  { key: 'email', icon: Mail, ...CONTACTS.email },
] as const;

export function Footer() {
  const { t } = useI18n();
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            <Logo size="lg" />
            <p className="footer__tagline">{t.common.tagline}</p>
            <p className="footer__blurb">{t.footer.blurb}</p>
            <dl className="footer__facts">
              <div>
                <dt>{t.common.founder}</dt>
                <dd>{t.common.founderName}</dd>
              </div>
              <div>
                <dt>{t.home.intro.cardRows[1]?.label ?? t.common.location}</dt>
                <dd>{t.common.location}</dd>
              </div>
            </dl>
          </div>

          <nav className="footer__col" aria-label={t.footer.studio}>
            <h2 className="footer__heading">{t.footer.studio}</h2>
            <ul className="footer__list">
              {mainNavigation
                .filter((item) => item.key !== 'services')
                .map((item) => (
                  <li key={item.key}>
                    <Link to={item.path} className="footer__link">
                      {t.nav[item.key]}
                    </Link>
                  </li>
                ))}
            </ul>
          </nav>

          <nav className="footer__col" aria-label={t.footer.services}>
            <h2 className="footer__heading">{t.footer.services}</h2>
            <ul className="footer__list footer__list--services">
              {services.map((service) => (
                <li key={service.id}>
                  <Link to={`/services#service-${service.id}`} className="footer__link">
                    {t.services.items[service.id].name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="footer__col footer__col--contacts">
            <h2 className="footer__heading">{t.footer.contacts}</h2>
            <ul className="footer__contact-list">
              {CONTACT_LINKS.map(({ key, icon: Icon, url, handle }) => {
                const isExternal = key !== 'email';
                return (
                  <li key={key}>
                    <a
                      href={url}
                      className="footer__contact"
                      {...(isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    >
                      <span className="footer__contact-icon" aria-hidden="true">
                        <Icon size={16} strokeWidth={1.8} />
                      </span>
                      <span className="footer__contact-text">
                        <span className="footer__contact-kind">{t.common.channels[key]}</span>
                        <span className="footer__contact-value">{handle}</span>
                      </span>
                    </a>
                  </li>
                );
              })}
            </ul>
            <p className="footer__location">
              <MapPin size={15} aria-hidden="true" />
              {t.common.location}
            </p>
            <p className="footer__founder">
              {t.common.founder}: <strong>{t.common.founderName}</strong>
            </p>
          </div>
        </div>

        <div className="footer__bottom">
          <p>
            © {year} KUKSI STUDIO. {t.footer.rights}
          </p>
          <p className="footer__made">{t.footer.made}</p>
          <button
            type="button"
            className="footer__top-btn"
            onClick={() => scrollToTop(prefersReducedMotion() ? 'auto' : 'smooth')}
          >
            {t.footer.backToTop}
            <ArrowUp size={15} strokeWidth={2} aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
