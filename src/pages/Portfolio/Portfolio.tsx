import { Info } from 'lucide-react';
import { CtaBand } from '../../components/CtaBand/CtaBand';
import { PageHeader } from '../../components/PageHeader/PageHeader';
import { ProjectCard } from '../../components/ProjectCard/ProjectCard';
import { Reveal } from '../../components/Reveal/Reveal';
import { Seo } from '../../components/Seo/Seo';
import { projects } from '../../data/projects';
import { useI18n } from '../../i18n/I18nProvider';
import './Portfolio.css';

export default function Portfolio() {
  const { t } = useI18n();
  const copy = t.portfolio;

  return (
    <div className="page portfolio">
      <Seo title={t.meta.portfolio.title} description={t.meta.portfolio.description} path="/portfolio" />

      <PageHeader eyebrow={copy.hero.eyebrow} title={copy.hero.title} description={copy.hero.description}>
        <p className="portfolio-note">
          <Info size={17} strokeWidth={1.8} aria-hidden="true" />
          <span>{copy.hero.note}</span>
        </p>
      </PageHeader>

      <section className="section portfolio-work" aria-labelledby="portfolio-work-title">
        <div className="container">
          <Reveal>
            <div className="portfolio-work__head">
              <h2 id="portfolio-work-title" className="portfolio-work__label">
                {copy.labels.cases}
              </h2>
              <span className="portfolio-work__count" aria-hidden="true">
                ({String(projects.length).padStart(2, '0')})
              </span>
              <span className="portfolio-work__line" aria-hidden="true" />
            </div>
          </Reveal>

          <div className="portfolio-work__grid">
            {projects.map((project, index) => (
              <ProjectCard key={project.slug} project={project} index={index} />
            ))}
          </div>
        </div>
      </section>

      <CtaBand eyebrow={copy.closing.eyebrow} title={copy.closing.title} text={copy.closing.text} buttonLabel={copy.closing.button} />
    </div>
  );
}
