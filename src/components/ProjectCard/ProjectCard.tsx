import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import type { ProjectMeta } from '../../data/projects';
import { getProjectMedia } from '../../data/projectMedia';
import { useI18n } from '../../i18n/I18nProvider';
import { cn } from '../../utils/cn';
import { Button } from '../Button/Button';
import { ProjectCover } from '../ProjectCover/ProjectCover';
import { Reveal } from '../Reveal/Reveal';
import './ProjectCard.css';

interface ProjectCardProps {
  project: ProjectMeta;
  index?: number;
}

export function ProjectCard({ project, index = 0 }: ProjectCardProps) {
  const { t } = useI18n();
  const copy = t.projects[project.slug];
  const cover = getProjectMedia(project.slug, 'cover')[0];

  return (
    <Reveal delay={index * 0.1} className={cn('project-card-wrap', index % 2 === 1 && 'project-card-wrap--offset')}>
      <article className="project-card">
        <Link to={project.route} className="project-card__cover" aria-label={`${t.portfolio.labels.viewCase}: ${copy.title}`}>
          <ProjectCover project={project} title={copy.title} cover={cover} />
        </Link>

        <div className="project-card__body">
          <div className="project-card__meta">
            <span className="project-card__number">
              {t.portfolio.labels.project} {project.number}
            </span>
            <span className="tag tag--gold">{copy.category}</span>
          </div>

          <h3 className="project-card__title">
            <Link to={project.route}>{copy.title}</Link>
          </h3>
          <p className="project-card__text">{copy.subtitle}</p>

          <div className="project-card__foot">
            <Button to={project.route} variant="ghost" icon={ArrowUpRight}>
              {t.common.buttons.viewProject}
            </Button>
          </div>
        </div>
      </article>
    </Reveal>
  );
}
