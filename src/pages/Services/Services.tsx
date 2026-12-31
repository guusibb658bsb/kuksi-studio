import { CtaBand } from '../../components/CtaBand/CtaBand';
import { PageHeader } from '../../components/PageHeader/PageHeader';
import { Reveal } from '../../components/Reveal/Reveal';
import { Seo } from '../../components/Seo/Seo';
import { ServiceCard } from '../../components/ServiceCard/ServiceCard';
import { services } from '../../data/services';
import { useI18n } from '../../i18n/I18nProvider';
import './Services.css';

export default function Services() {
  const { t } = useI18n();
  const copy = t.services;

  return (
    <div className="page services-page">
      <Seo title={t.meta.services.title} description={t.meta.services.description} path="/services" />

      <PageHeader eyebrow={copy.hero.eyebrow} title={copy.hero.title} description={copy.hero.description}>
        <p className="services-note">
          <span className="dot" aria-hidden="true" />
          <span>{copy.hero.note}</span>
        </p>
        <p className="services-note services-note--price">
          <span className="dot" aria-hidden="true" />
          <span>{copy.hero.priceNote}</span>
        </p>
      </PageHeader>

      <section className="section services-list" aria-label={t.nav.services}>
        <div className="container">
          <nav className="services-index" aria-label={t.nav.services}>
            {services.map((service) => (
              <a key={service.id} href={`#service-${service.id}`} className="services-index__link">
                <span>{service.number}</span>
                {t.services.items[service.id].name}
              </a>
            ))}
          </nav>

          <div className="services-list__items">
            {services.map((service) => (
              <Reveal key={service.id}>
                <ServiceCard service={service} variant="detail" />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow={copy.closing.eyebrow}
        title={copy.closing.title}
        text={copy.closing.text}
        buttonLabel={copy.closing.button}
        telegramLabel={copy.closing.telegram}
      />
    </div>
  );
}
