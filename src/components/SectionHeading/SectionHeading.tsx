import type { ReactNode } from 'react';
import { cn } from '../../utils/cn';
import { RichText } from '../RichText/RichText';

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  action?: ReactNode;
  as?: 'h1' | 'h2' | 'h3';
  className?: string;
  id?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  action,
  as: Heading = 'h2',
  className,
  id,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        'section-head',
        align === 'center' && 'section-head--center',
        action && 'section-head--row',
        className,
      )}
    >
      <div>
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <Heading id={id} className="section-head__title">
          <RichText text={title} />
        </Heading>
        {description && <p className="section-head__desc">{description}</p>}
      </div>
      {action && <div className="section-head__action">{action}</div>}
    </div>
  );
}
