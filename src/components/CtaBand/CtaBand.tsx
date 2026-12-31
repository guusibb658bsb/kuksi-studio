import { ArrowUpRight, Send } from 'lucide-react';
import { CONTACTS } from '../../config/site';
import { useI18n } from '../../i18n/I18nProvider';
import { Button } from '../Button/Button';
import { Reveal } from '../Reveal/Reveal';
import { RichText } from '../RichText/RichText';
import './CtaBand.css';

interface CtaBandProps {
  eyebrow: string;
  title: string;
  text: string;
  buttonLabel?: string;
  telegramLabel?: string;
}

/** Closing call-to-action used at the bottom of main pages. */
export function CtaBand({ eyebrow, title, text, buttonLabel, telegramLabel }: CtaBandProps) {
  const { t } = useI18n();

  return (
    <section className="cta-band">
      <div className="container">
        <Reveal>
          <div className="cta-band__panel">
            <span className="cta-band__ring cta-band__ring--one" aria-hidden="true" />
            <span className="cta-band__ring cta-band__ring--two" aria-hidden="true" />
            <span className="cta-band__glow" aria-hidden="true" />
            <div className="cta-band__content">
              <p className="eyebrow">{eyebrow}</p>
              <h2 className="cta-band__title">
                <RichText text={title} />
              </h2>
              <p className="cta-band__text">{text}</p>
              <div className="cta-band__actions">
                <Button to="/contact" variant="primary" size="lg" icon={ArrowUpRight}>
                  {buttonLabel ?? t.common.buttons.startProject}
                </Button>
                <Button href={CONTACTS.telegram.url} variant="outline" size="lg" icon={Send}>
                  {telegramLabel ?? t.common.buttons.writeTelegram}
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
