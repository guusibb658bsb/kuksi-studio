import { ArrowLeft, ArrowUpRight, Info } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '../../components/Button/Button';
import { ProjectCover } from '../../components/ProjectCover/ProjectCover';
import { ProjectGallery } from '../../components/ProjectGallery/ProjectGallery';
import { Reveal } from '../../components/Reveal/Reveal';
import { RichText } from '../../components/RichText/RichText';
import { SectionHeading } from '../../components/SectionHeading/SectionHeading';
import { Seo } from '../../components/Seo/Seo';
import { getNextProject, getProject, projects } from '../../data/projects';
import { getProjectMedia } from '../../data/projectMedia';
import { useI18n } from '../../i18n/I18nProvider';
import type { ProjectSlug } from '../../types/content';
import { cn } from '../../utils/cn';
import './ProjectDetails.css';

interface ProjectDetailsProps {
  slug: ProjectSlug;
}

const TOTAL_PROJECTS = String(projects.length).padStart(2, '0');

const META_KEY: Record<ProjectSlug, 'projectGymnasium' | 'projectShafran' | 'projectIrbis'> = {
  'gymnasium-10': 'projectGymnasium',
  shafran: 'projectShafran',
  irbis: 'projectIrbis',
};

export default function ProjectDetails({ slug }: ProjectDetailsProps) {
  const { t } = useI18n();
  const project = getProject(slug);
  const copy = t.projects[slug];
  const meta = t.meta[META_KEY[slug]];
  const cover = getProjectMedia(slug, 'cover')[0];
  const gallery = getProjectMedia(slug, 'gallery');
  const nextProject = getNextProject(slug);
  const nextCopy = t.projects[nextProject.slug];

  if (!project) return null;

  return (
    <article className="page project-page">
      <Seo
        title={meta.title}
        description={meta.description}
        path={project.route}
        type="article"
        image={cover?.src}
      />

      {/* ============ HERO ============ */}
      <header className="project-hero">
        <div className="project-hero__bg" aria-hidden="true" />
        <div className="container">
          <Link to="/portfolio" className="project-hero__back">
            <ArrowLeft size={16} strokeWidth={2} aria-hidden="true" />
            {t.common.buttons.backToPortfolio}
          </Link>

          <div className="project-hero__meta">
            <span className="project-hero__case">
              {t.portfolio.labels.project} {project.number} / {TOTAL_PROJECTS}
            </span>
            <span className="tag tag--gold">{copy.category}</span>
          </div>

          <h1 className={cn('project-hero__title', slug === 'shafran' && 'project-hero__title--wide')}>{copy.title}</h1>
          <p className="project-hero__subtitle">{copy.subtitle}</p>

          <div className="project-hero__cover">
            <ProjectCover project={project} title={copy.title} cover={cover} variant="hero" priority />
          </div>

          {!cover && (
            <p className="project-hero__note">
              <Info size={16} strokeWidth={1.8} aria-hidden="true" />
              <span>{t.projects.common.coverNote}</span>
            </p>
          )}

          <dl className="project-hero__facts">
            <div>
              <dt>{t.projects.common.category}</dt>
              <dd>{copy.category}</dd>
            </div>
            <div>
              <dt>{t.portfolio.labels.project}</dt>
              <dd>
                {project.number} / {TOTAL_PROJECTS}
              </dd>
            </div>
            <div>
              <dt>{t.header.menuTitle}</dt>
              <dd>{t.common.brand}</dd>
            </div>
          </dl>
        </div>
      </header>

      {/* ============ OVERVIEW + GOALS ============ */}
      <section className="section project-body" aria-labelledby="project-overview-title">
        <div className="container project-body__grid">
          <div className="project-body__main">
            <Reveal>
              <p className="eyebrow">{t.projects.common.overview}</p>
              <h2 id="project-overview-title" className="project-section-title">
                <RichText text={copy.overviewTitle} />
              </h2>
              {copy.overview.map((paragraph) => (
                <p key={paragraph} className="project-body__text">
                  {paragraph}
                </p>
              ))}
            </Reveal>

            <Reveal>
              <div className="project-goals">
                <p className="eyebrow">{t.projects.common.goals}</p>
                <h2 className="project-section-title">{copy.goalsTitle}</h2>
                <p className="project-body__lead">{copy.goalsIntro}</p>
                <div className="project-goals__grid">
                  {copy.goals.map((goal, index) => (
                    <article key={goal.title} className="project-goal">
                      <span className="project-goal__num" aria-hidden="true">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <h3 className="project-goal__title">{goal.title}</h3>
                      <p className="project-goal__text">{goal.text}</p>
                    </article>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.1} className="project-body__aside">
            <aside className="project-aside">
              <span className="project-aside__num" aria-hidden="true">
                {project.number}
              </span>
              <p className="project-aside__label">{t.projects.common.scope}</p>
              <h2 className="project-aside__title">{copy.title}</h2>
              <ul className="project-aside__list">
                {copy.features.map((feature) => (
                  <li key={feature.title}>
                    <span className="dot" aria-hidden="true" />
                    {feature.title}
                  </li>
                ))}
              </ul>
              <Button to="/contact" variant="outline" size="sm" icon={ArrowUpRight} fullWidth>
                {t.portfolio.closing.button}
              </Button>
            </aside>
          </Reveal>
        </div>
      </section>

      {/* ============ FEATURES ============ */}
      <section className="section section--alt project-features" id="project-features" aria-labelledby="project-features-title">
        <div className="container">
          <Reveal>
            <SectionHeading
              id="project-features-title"
              eyebrow={t.projects.common.features}
              title={copy.featuresTitle}
            />
          </Reveal>
          <div className="project-features__grid">
            {copy.features.map((feature, index) => (
              <Reveal key={feature.title} delay={(index % 3) * 0.06}>
                <article className="feature-card">
                  <span className="feature-card__num" aria-hidden="true">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h3 className="feature-card__title">{feature.title}</h3>
                  <p className="feature-card__text">{feature.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============ GALLERY ============ */}
      <section className="section project-gallery-section" aria-labelledby="project-gallery-title">
        <div className="container">
          <Reveal>
            <SectionHeading
              id="project-gallery-title"
              eyebrow={t.projects.common.gallery}
              title={copy.galleryTitle}
              description={copy.galleryLead}
            />
          </Reveal>
          <Reveal>
            <ProjectGallery images={gallery} title={copy.title} />
          </Reveal>
        </div>
      </section>

      {/* ============ NEXT PROJECT ============ */}
      <section className="section project-next" aria-label={t.common.buttons.nextProject}>
        <div className="container">
          <Reveal>
            <Link to={nextProject.route} className="project-next__card">
              <div className="project-next__copy">
                <span className="project-next__label">{t.common.buttons.nextProject}</span>
                <h2 className="project-next__title">{nextCopy.title}</h2>
                <p className="project-next__text">{nextCopy.subtitle}</p>
              </div>
              <span className="project-next__arrow" aria-hidden="true">
                <ArrowUpRight size={26} strokeWidth={1.6} />
              </span>
            </Link>
          </Reveal>

          <div className="project-bottom-back">
            <Button to="/portfolio" variant="outline" icon={ArrowLeft} iconPosition="start">
              {t.common.buttons.backToPortfolio}
            </Button>
          </div>
        </div>
      </section>
    </article>
  );
}
