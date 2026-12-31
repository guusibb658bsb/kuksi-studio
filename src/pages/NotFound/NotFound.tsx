import { ArrowLeft, ArrowUpRight, Send } from 'lucide-react';
import { Button } from '../../components/Button/Button';
import { RichText } from '../../components/RichText/RichText';
import { Seo } from '../../components/Seo/Seo';
import { CONTACTS } from '../../config/site';
import { useI18n } from '../../i18n/I18nProvider';
import './NotFound.css';

export default function NotFound() {
  const { t } = useI18n();
  const copy = t.notFound;

  return (
    <div className="page not-found-page">
      <Seo title={t.meta.notFound.title} description={t.meta.notFound.description} path="/404" noIndex />

      <section className="not-found" aria-labelledby="not-found-title">
        <div className="not-found__bg" aria-hidden="true">
          <span className="not-found__grid" />
          <span className="not-found__glow" />
        </div>

        <div className="container not-found__inner">
          <span className="not-found__code" aria-hidden="true">
            404
          </span>
          <p className="eyebrow eyebrow--plain">{copy.eyebrow}</p>
          <h1 id="not-found-title" className="not-found__title">
            <RichText text={copy.title} />
          </h1>
          <p className="not-found__text">{copy.description}</p>

          <div className="not-found__actions">
            <Button to="/" variant="primary" size="lg" icon={ArrowLeft} iconPosition="start">
              {copy.home}
            </Button>
            <Button to="/portfolio" variant="outline" size="lg" icon={ArrowUpRight}>
              {copy.portfolio}
            </Button>
            <Button href={CONTACTS.telegram.url} variant="ghost" size="lg" icon={Send}>
              {copy.telegram}
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
