import { ArrowUpRight, Check, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { ServiceMeta } from '../../data/services';
import { useI18n } from '../../i18n/I18nProvider';
import { Button } from '../Button/Button';
import './ServiceCard.css';

interface ServiceCardProps {
  service: ServiceMeta;
  variant?: 'compact' | 'detail';
}

export function ServiceCard({ service, variant = 'compact' }: ServiceCardProps) {
  const { t } = useI18n();
  const copy = t.services.items[service.id];
  const Icon = service.icon;

  if (variant === 'detail') {
    return (
      <article id={`service-${service.id}`} className="service-detail">
        <div className="service-detail__aside">
          <span className="service-detail__num" aria-hidden="true">
            {service.number}
          </span>
          <span className="service-detail__icon" aria-hidden="true">
            <Icon size={26} strokeWidth={1.5} />
          </span>
          <span className="service-detail__kind">{t.services.labels.service}</span>
        </div>

        <div className="service-detail__main">
          <div className="service-detail__head">
            <h3 className="service-detail__title">{copy.name}</h3>
            <p className="service-detail__short">{copy.short}</p>
            <p className="service-detail__price">
              <span>{t.services.labels.price}</span>
              <strong>{copy.price}</strong>
            </p>
          </div>

          <p className="service-detail__desc">{copy.description}</p>

          <div className="service-detail__included">
            <h4>{t.services.labels.deliverables}</h4>
            <ul>
              {copy.deliverables.map((item) => (
                <li key={item}>
                  <Check size={15} strokeWidth={2.2} aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="service-detail__grid">
            <div>
              <h4>{t.services.labels.benefits}</h4>
              <ul>
                {copy.benefits.map((item) => (
                  <li key={item}>
                    <Sparkles size={14} strokeWidth={1.8} aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4>{t.services.labels.audience}</h4>
              <p>{copy.audience}</p>
            </div>
          </div>

          <div className="service-detail__cta">
            <Button to={`/contact?service=${service.id}`} icon={ArrowUpRight}>
              {t.common.buttons.discussService}
            </Button>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="service-card">
      <div className="service-card__top">
        <span className="service-card__icon" aria-hidden="true">
          <Icon size={23} strokeWidth={1.6} />
        </span>
        <span className="service-card__num" aria-hidden="true">
          {service.number}
        </span>
      </div>
      <h3 className="service-card__title">{copy.name}</h3>
      <p className="service-card__short">{copy.short}</p>
      <Link to={`/services#service-${service.id}`} className="link-arrow service-card__link">
        {t.common.buttons.learnMore}
        <ArrowUpRight size={16} strokeWidth={2} aria-hidden="true" />
      </Link>
    </article>
  );
}
