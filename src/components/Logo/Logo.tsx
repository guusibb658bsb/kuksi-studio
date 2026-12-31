import { Link } from 'react-router-dom';
import './Logo.css';

interface LogoProps {
  /** Visual size of the logo mark and wordmark. */
  size?: 'md' | 'lg';
  /** Optional click handler, e.g. to close a mobile menu. */
  onClick?: () => void;
  /** Inverts colours for use on gold surfaces. */
  tone?: 'light' | 'dark';
  className?: string;
}

export function Logo({ size = 'md', onClick, tone = 'light', className }: LogoProps) {
  return (
    <Link
      to="/"
      onClick={onClick}
      className={`logo logo--${size} logo--${tone}${className ? ` ${className}` : ''}`}
      aria-label="KUKSI STUDIO — home"
    >
      <svg className="logo__mark" viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <rect x="1.25" y="1.25" width="45.5" height="45.5" rx="13" stroke="currentColor" strokeOpacity="0.38" strokeWidth="1.5" />
        <path d="M15 13.5V34.5M15 24L26 13.5M15 24L27 34.5" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="35.5" cy="14.5" r="3" fill="#D9B46B" />
      </svg>
      <span className="logo__type" aria-hidden="true">
        <span className="logo__word">KUKSI</span>
        <span className="logo__sub">STUDIO</span>
      </span>
    </Link>
  );
}
