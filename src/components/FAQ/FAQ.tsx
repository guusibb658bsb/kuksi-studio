import { useId, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import type { FaqId } from '../../types/content';
import { useI18n } from '../../i18n/I18nProvider';
import { cn } from '../../utils/cn';
import './FAQ.css';

interface FAQProps {
  items: FaqId[];
  /** Open the first item by default. */
  openFirst?: boolean;
  className?: string;
}

export function FAQ({ items, openFirst = false, className }: FAQProps) {
  const { t } = useI18n();
  const uid = useId();
  const [openId, setOpenId] = useState<FaqId | null>(openFirst ? (items[0] ?? null) : null);

  return (
    <div className={cn('faq', className)}>
      {items.map((id, index) => {
        const item = t.faq.items[id];
        const isOpen = openId === id;
        const buttonId = `${uid}-trigger-${id}`;
        const panelId = `${uid}-panel-${id}`;

        return (
          <div key={id} className={cn('faq__item', isOpen && 'is-open')}>
            <h3 className="faq__heading">
              <button
                type="button"
                id={buttonId}
                className="faq__trigger"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenId(isOpen ? null : id)}
              >
                <span className="faq__number" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="faq__question">{item.question}</span>
                <span className="faq__icon" aria-hidden="true">
                  <Plus size={20} strokeWidth={1.8} />
                </span>
              </button>
            </h3>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className="faq__panel"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="faq__answer">
                    <p>{item.answer}</p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
