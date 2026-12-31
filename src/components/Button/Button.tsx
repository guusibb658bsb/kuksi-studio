import type { MouseEventHandler, ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, type LucideIcon } from 'lucide-react';
import { cn } from '../../utils/cn';
import './Button.css';

type ButtonVariant = 'primary' | 'outline' | 'ghost';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps {
  children?: ReactNode;
  /** Internal route. Renders a React Router link. */
  to?: string;
  /** External link, mailto or tel. Renders an anchor. */
  href?: string;
  onClick?: MouseEventHandler<HTMLElement>;
  variant?: ButtonVariant;
  size?: ButtonSize;
  icon?: LucideIcon | null;
  iconPosition?: 'end' | 'start';
  type?: 'button' | 'submit';
  disabled?: boolean;
  fullWidth?: boolean;
  className?: string;
  ariaLabel?: string;
  /** Whether an external link opens in a new tab. Defaults to true for http(s). */
  newTab?: boolean;
}

export function Button({
  children,
  to,
  href,
  onClick,
  variant = 'primary',
  size = 'md',
  icon,
  iconPosition = 'end',
  type = 'button',
  disabled = false,
  fullWidth = false,
  className,
  ariaLabel,
  newTab,
}: ButtonProps) {
  const isExternal = Boolean(href && /^https?:\/\//i.test(href));
  const opensNewTab = newTab ?? isExternal;
  const Icon = icon === null ? null : (icon ?? (isExternal ? ArrowUpRight : ArrowRight));

  const classes = cn(
    'btn',
    `btn--${variant}`,
    `btn--${size}`,
    fullWidth && 'btn--full',
    !children && 'btn--icon-only',
    className,
  );

  const content = (
    <>
      {Icon && iconPosition === 'start' && (
        <span className="btn__icon btn__icon--start">
          <Icon size={16} strokeWidth={2} aria-hidden="true" />
        </span>
      )}
      {children && <span className="btn__label">{children}</span>}
      {Icon && iconPosition === 'end' && (
        <span className="btn__icon">
          <Icon size={16} strokeWidth={2} aria-hidden="true" />
        </span>
      )}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={classes} onClick={onClick} aria-label={ariaLabel}>
        {content}
      </Link>
    );
  }

  if (href) {
    return (
      <a
        href={href}
        className={classes}
        onClick={onClick}
        aria-label={ariaLabel}
        {...(opensNewTab ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type={type}
      className={classes}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
    >
      {content}
    </button>
  );
}
