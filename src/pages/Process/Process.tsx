import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { Check } from 'lucide-react';
import { CtaBand } from '../../components/CtaBand/CtaBand';
import { PageHeader } from '../../components/PageHeader/PageHeader';
import { ProcessIllustration } from '../../components/ProcessIllustration/ProcessIllustration';
import { Reveal } from '../../components/Reveal/Reveal';
import { Seo } from '../../components/Seo/Seo';
import { processSteps } from '../../data/process';
import { useI18n } from '../../i18n/I18nProvider';
import { cn } from '../../utils/cn';
import './Process.css';

export default function Process() {
  const { t } = useI18n();
  const copy = t.process;
  const timelineRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 62%', 'end 68%'],
  });
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 26, restDelta: 0.001 });

  return (
    <div className="page process-page">
      <Seo title={t.meta.process.title} description={t.meta.process.description} path="/process" />

      <PageHeader eyebrow={copy.hero.eyebrow} title={copy.hero.title} description={copy.hero.description}>
        <p className="process-note">
          <span className="dot" aria-hidden="true" />
          <span>{copy.hero.note}</span>
        </p>
      </PageHeader>

      <section className="section process-timeline" aria-label={copy.hero.eyebrow}>
        <div className="container">
          <div className="process-timeline__inner" ref={timelineRef}>
            <span className="process-timeline__rail" aria-hidden="true" />
            <motion.span
              className="process-timeline__progress"
              style={{ scaleY: reduceMotion ? 1 : progress }}
              aria-hidden="true"
            />

            <ol className="process-timeline__list">
              {processSteps.map((step, index) => {
                const stage = copy.stages[index];
                const Icon = step.icon;

                return (
                  <li key={step.id} className={cn('process-step', index % 2 === 1 && 'process-step--reverse')}>
                    <Reveal className="process-step__art">
                      <div className="process-step__art-panel">
                        <ProcessIllustration step={step.id} />
                      </div>
                    </Reveal>

                    <span className="process-step__node" aria-hidden="true">
                      <Icon size={19} strokeWidth={1.7} />
                    </span>

                    <Reveal className="process-step__content" delay={0.08}>
                      <span className="process-step__num" aria-hidden="true">
                        {step.number}
                      </span>
                      <h2 className="process-step__title">{stage.title}</h2>
                      <p className="process-step__short">{stage.short}</p>
                      <p className="process-step__desc">{stage.description}</p>

                      <div className="process-step__outcome">
                        <h3 className="process-step__outcome-label">{copy.outcomeLabel}</h3>
                        <ul className="process-step__deliverables">
                          {stage.deliverables.map((item) => (
                            <li key={item}>
                              <span className="process-step__check" aria-hidden="true">
                                <Check size={13} strokeWidth={2.4} />
                              </span>
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </Reveal>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </section>

      <CtaBand eyebrow={copy.closing.eyebrow} title={copy.closing.title} text={copy.closing.text} buttonLabel={copy.closing.button} />
    </div>
  );
}
