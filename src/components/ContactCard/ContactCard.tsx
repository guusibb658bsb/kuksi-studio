import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail, Send, type LucideIcon } from 'lucide-react';
import { CONTACTS, type ContactChannel } from '../../config/site';
import { useI18n } from '../../i18n/I18nProvider';
import { copyToClipboard } from '../../utils/clipboard';
import { cn } from '../../utils/cn';
import { Button } from '../Button/Button';
import './ContactCard.css';

interface ContactCardProps {
  channel: ContactChannel;
  /** Compact cards are used inside the quick-contact modal. */
  variant?: 'card' | 'compact';
  className?: string;
}

const CHANNEL_ICONS: Record<ContactChannel, LucideIcon> = {
  telegram: Send,
  email: Mail,
};

type CopyState = 'idle' | 'copied' | 'error';

export function ContactCard({ channel, variant = 'card', className }: ContactCardProps) {
  const { t } = useI18n();
  const [copyState, setCopyState] = useState<CopyState>('idle');
  const resetTimer = useRef<number | null>(null);
  const data = CONTACTS[channel];
  const Icon = CHANNEL_ICONS[channel];

  const labels = {
    open: channel === 'telegram' ? t.common.buttons.openTelegram : t.common.buttons.sendEmail,
    copy: channel === 'telegram' ? t.common.buttons.copyTelegram : t.common.buttons.copyEmail,
  };

  useEffect(() => {
    return () => {
      if (resetTimer.current) window.clearTimeout(resetTimer.current);
    };
  }, []);

  const handleCopy = async () => {
    const ok = await copyToClipboard(data.handle);
    setCopyState(ok ? 'copied' : 'error');

    if (resetTimer.current) window.clearTimeout(resetTimer.current);
    if (ok) {
      resetTimer.current = window.setTimeout(() => setCopyState('idle'), 2400);
    }
  };

  const feedback =
    copyState === 'copied' ? t.common.buttons.copied : copyState === 'error' ? t.contact.copyError : '';

  return (
    <article className={cn('contact-card', variant === 'compact' && 'contact-card--compact', className)}>
      <div className="contact-card__head">
        <span className="contact-card__icon" aria-hidden="true">
          <Icon size={21} strokeWidth={1.7} />
        </span>
        <div className="contact-card__meta">
          <span className="contact-card__kind">{t.common.channels[channel]}</span>
          <h3 className="contact-card__value">{data.handle}</h3>
        </div>
      </div>

      <div className="contact-card__actions">
        <Button
          href={data.url}
          variant={variant === 'compact' ? 'outline' : 'primary'}
          size="sm"
          icon={ArrowUpRight}
          className="contact-card__open"
        >
          {labels.open}
        </Button>
        <Button
          onClick={() => {
            void handleCopy();
          }}
          variant="outline"
          size="sm"
          icon={copyState === 'copied' ? Check : Copy}
          ariaLabel={labels.copy}
          className="contact-card__copy"
        >
          {labels.copy}
        </Button>
      </div>

      <p className="contact-card__feedback" role="status" aria-live="polite">
        {feedback}
      </p>
    </article>
  );
}
