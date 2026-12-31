import type { ReactNode } from 'react';
import { cn } from '../../utils/cn';
import { RichText } from '../RichText/RichText';
import './PageHeader.css';

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  children?: ReactNode;
  className?: string;
}

/** Shared editorial intro block for all inner pages. */
export function PageHeader({ eyebrow, title, description, children, className }: PageHeaderProps) {
  return (
    <header className={cn('page-header', className)}>
      <div className="page-header__decor" aria-hidden="true">
        <span className="page-header__orbit" />
        <span className="page-header__orbit page-header__orbit--inner" />
        <span className="page-header__spark" />
      </div>
      <div className="container page-header__inner">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="page-header__title">
          <RichText text={title} />
        </h1>
        {description && <p className="page-header__desc">{description}</p>}
        {children && <div className="page-header__extra">{children}</div>}
      </div>
    </header>
  );
}
