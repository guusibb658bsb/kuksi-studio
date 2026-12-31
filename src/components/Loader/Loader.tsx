import { AnimatePresence, motion } from 'framer-motion';
import { useI18n } from '../../i18n/I18nProvider';
import './Loader.css';

interface LoaderProps {
  visible: boolean;
}

/** Short brand intro shown on the first visit while fonts and the bundle settle. */
export function Loader({ visible }: LoaderProps) {
  const { t } = useI18n();

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="loader"
          role="status"
          aria-live="polite"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.55, ease: 'easeInOut' } }}
        >
          <div className="loader__inner">
            <span className="loader__mark" aria-hidden="true">
              K
            </span>
            <span className="loader__name" aria-hidden="true">
              KUKSI <i>STUDIO</i>
            </span>
            <span className="loader__bar" aria-hidden="true">
              <span />
            </span>
            <span className="sr-only">{t.common.loading}…</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
