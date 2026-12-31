import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import { useI18n } from '../../i18n/I18nProvider';
import { prefersReducedMotion, scrollToTop } from '../../utils/scroll';
import './ScrollToTop.css';

const VISIBILITY_OFFSET = 560;

/**
 * Two jobs in one small component:
 * 1. Resets scroll (or jumps to an anchor) when the route changes.
 * 2. Shows a floating "back to top" control with a reading-progress ring.
 */
export function ScrollToTop() {
  const { pathname, hash } = useLocation();
  const { t } = useI18n();
  const [visible, setVisible] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!hash) {
      scrollToTop('auto');
      return;
    }

    // Anchor links can point to a lazily loaded page that mounts after the
    // route transition. Poll briefly until the target exists, then scroll.
    const id = decodeURIComponent(hash.slice(1));
    let attempts = 0;
    let timer = 0;

    const tryScroll = () => {
      const target = document.getElementById(id);
      if (target) {
        const top = target.getBoundingClientRect().top + window.scrollY - 96;
        window.scrollTo({ top, left: 0, behavior: 'auto' });
        return;
      }
      attempts += 1;
      if (attempts === 1) scrollToTop('auto');
      if (attempts < 45) timer = window.setTimeout(tryScroll, 80);
    };

    const frame = window.requestAnimationFrame(tryScroll);

    return () => {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(timer);
    };
  }, [pathname, hash]);

  useEffect(() => {
    let ticking = false;

    const update = () => {
      ticking = false;
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      setVisible(window.scrollY > VISIBILITY_OFFSET);
      setProgress(scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0);
    };

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const handleClick = () => {
    scrollToTop(prefersReducedMotion() ? 'auto' : 'smooth');
  };

  const degrees = Math.round(progress * 360);

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          className="to-top"
          onClick={handleClick}
          aria-label={t.common.buttons.backToTop}
          title={t.common.buttons.backToTop}
          initial={{ opacity: 0, y: 16, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.9 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        >
          <span
            className="to-top__ring"
            style={{ background: `conic-gradient(var(--gold) ${degrees}deg, rgba(245, 243, 238, 0.12) 0deg)` }}
            aria-hidden="true"
          />
          <span className="to-top__core" aria-hidden="true">
            <ArrowUp size={17} strokeWidth={2} />
          </span>
        </motion.button>
      )}
    </AnimatePresence>
  );
}
