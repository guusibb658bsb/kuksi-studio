import { useCallback, useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Moon, Sun } from 'lucide-react';
import { useI18n } from '../../i18n/I18nProvider';
import { useTheme } from '../../theme/ThemeProvider';
import { useLockBodyScroll } from '../../hooks/useLockBodyScroll';
import { cn } from '../../utils/cn';
import { Button } from '../Button/Button';
import { LanguageSwitcher } from '../LanguageSwitcher/LanguageSwitcher';
import { Logo } from '../Logo/Logo';
import { Navigation } from '../Navigation/Navigation';
import './Header.css';

export function Header() {
  const { t } = useI18n();
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useLockBodyScroll(menuOpen);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const closeMenu = useCallback(() => setMenuOpen(false), []);

  return (
    <>
      <header className={cn('header', scrolled && 'is-scrolled', menuOpen && 'is-open')}>
        <div className="container header__inner">
          <Logo onClick={closeMenu} />

          <nav className="header__nav" aria-label={t.header.menuTitle}>
            <Navigation variant="desktop" />
          </nav>

          <div className="header__actions">
            <button
              type="button"
              className="theme-toggle"
              onClick={toggleTheme}
              aria-label={t.common.themeToggle}
              title={t.common.themeToggle}
            >
              {theme === 'dark' ? (
                <Sun size={16} strokeWidth={1.9} aria-hidden="true" />
              ) : (
                <Moon size={16} strokeWidth={1.9} aria-hidden="true" />
              )}
            </button>
            <LanguageSwitcher className="header__lang" />
            <Button
              to="/contact"
              variant="primary"
              size="sm"
              icon={ArrowUpRight}
              className="header__cta"
              onClick={closeMenu}
            >
              {t.header.cta}
            </Button>
            <button
              type="button"
              className={cn('burger', menuOpen && 'is-open')}
              onClick={() => setMenuOpen((value) => !value)}
              aria-label={menuOpen ? t.common.buttons.closeMenu : t.common.buttons.openMenu}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
            >
              <span className="burger__line" aria-hidden="true" />
              <span className="burger__line" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            className="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
          >
            <div className="mobile-menu__backdrop" onClick={closeMenu} aria-hidden="true" />
            <motion.aside
              className="mobile-menu__panel"
              role="dialog"
              aria-modal="true"
              aria-label={t.header.menuTitle}
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="mobile-menu__head">
                <span className="mobile-menu__caption">{t.header.menuTitle}</span>
                <button type="button" className="mobile-menu__close" onClick={closeMenu} aria-label={t.common.buttons.closeMenu}>
                  <span aria-hidden="true" />
                  <span aria-hidden="true" />
                </button>
              </div>

              <nav className="mobile-menu__nav" aria-label={t.header.menuTitle}>
                <Navigation variant="mobile" onNavigate={closeMenu} />
              </nav>

              <div className="mobile-menu__footer">
                <LanguageSwitcher block />
                <Button to="/contact" variant="primary" icon={ArrowUpRight} fullWidth onClick={closeMenu}>
                  {t.header.cta}
                </Button>
                <div className="mobile-menu__direct">
                  <span className="mobile-menu__caption">{t.header.menuContact}</span>
                  <a href="https://t.me/kuksihub" target="_blank" rel="noopener noreferrer">
                    Telegram <span>@kuksihub</span>
                  </a>
                </div>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
