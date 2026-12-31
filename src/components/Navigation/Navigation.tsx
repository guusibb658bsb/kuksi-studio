import { NavLink } from 'react-router-dom';
import { mainNavigation } from '../../data/navigation';
import { useI18n } from '../../i18n/I18nProvider';
import { cn } from '../../utils/cn';
import './Navigation.css';

interface NavigationProps {
  variant?: 'desktop' | 'mobile';
  onNavigate?: () => void;
}

export function Navigation({ variant = 'desktop', onNavigate }: NavigationProps) {
  const { t } = useI18n();

  return (
    <ul className={cn('nav', `nav--${variant}`)}>
      {mainNavigation.map((item, index) => (
        <li key={item.key} className="nav__item">
          <NavLink
            to={item.path}
            end={item.path === '/'}
            onClick={onNavigate}
            className={({ isActive }) => cn('nav__link', isActive && 'is-active')}
          >
            <span className="nav__num" aria-hidden="true">
              {String(index + 1).padStart(2, '0')}
            </span>
            <span className="nav__label">{t.nav[item.key]}</span>
          </NavLink>
        </li>
      ))}
    </ul>
  );
}
