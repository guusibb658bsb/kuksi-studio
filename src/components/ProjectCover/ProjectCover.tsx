import type { CSSProperties } from 'react';
import type { ProjectMeta } from '../../data/projects';
import type { ProjectMediaItem } from '../../types/content';
import { useI18n } from '../../i18n/I18nProvider';
import { cn } from '../../utils/cn';
import './ProjectCover.css';

interface ProjectCoverProps {
  project: ProjectMeta;
  /** Localized project title. */
  title: string;
  /** Real cover screenshot. When absent, an honest typographic preview is shown. */
  cover?: ProjectMediaItem;
  variant?: 'card' | 'hero';
  priority?: boolean;
  className?: string;
}

export function ProjectCover({ project, title, cover, variant = 'card', priority = false, className }: ProjectCoverProps) {
  const { t } = useI18n();

  if (cover) {
    return (
      <figure className={cn('project-cover', `project-cover--${variant}`, 'project-cover--image', className)}>
        <img
          src={cover.src}
          alt={`${title} — ${t.projects.common.imageAlt}`}
          width={1600}
          height={1000}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          fetchPriority={priority ? 'high' : 'auto'}
          sizes={variant === 'hero' ? '(max-width: 767px) 100vw, 1320px' : '(max-width: 767px) 100vw, (max-width: 1100px) 50vw, 640px'}
        />
      </figure>
    );
  }

  const style = { '--cover-accent': project.accent } as CSSProperties;

  return (
    <div
      className={cn('project-cover', `project-cover--${variant}`, 'project-cover--placeholder', className)}
      style={style}
      role="img"
      aria-label={`${title} — ${t.projects.common.coverPreview}`}
    >
      <span className="project-cover__grid" aria-hidden="true" />
      <span className="project-cover__glow" aria-hidden="true" />
      <span className="project-cover__ring project-cover__ring--outer" aria-hidden="true" />
      <span className="project-cover__ring project-cover__ring--inner" aria-hidden="true" />

      <div className="project-cover__top" aria-hidden="true">
        <span className="project-cover__brand">KUKSI® / CASE {project.number}</span>
        <span className="project-cover__category">{t.portfolio.labels[project.categoryKey]}</span>
      </div>

      <div className="project-cover__center" aria-hidden="true">
        <span className="project-cover__ghost">{project.number}</span>
        <span className={cn('project-cover__title', project.slug === 'shafran' && 'project-cover__title--wide')}>
          {project.slug === 'shafran' ? project.coverLabel : title}
        </span>
        <span className="project-cover__rule" />
      </div>

      <div className="project-cover__bottom" aria-hidden="true">
        <span className="project-cover__pill">
          <span className="dot" />
          {t.projects.common.coverPreview}
        </span>
        <span className="project-cover__pending">{t.portfolio.labels.screenshotsSoon}</span>
      </div>
    </div>
  );
}
