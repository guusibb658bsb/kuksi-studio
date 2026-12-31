import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Check, Crosshair, MessagesSquare, PenTool, ShieldCheck, type LucideIcon } from 'lucide-react';
import { cn } from '../../utils/cn';
import { Seo } from '../../components/Seo/Seo';
import { SectionHeading } from '../../components/SectionHeading/SectionHeading';
import { Button } from '../../components/Button/Button';
import { HeroVisual } from '../../components/HeroVisual/HeroVisual';
import { Reveal } from '../../components/Reveal/Reveal';
import { ProjectCard } from '../../components/ProjectCard/ProjectCard';
import { ServiceCard } from '../../components/ServiceCard/ServiceCard';
import { FAQ } from '../../components/FAQ/FAQ';
import { CtaBand } from '../../components/CtaBand/CtaBand';
import { projects } from '../../data/projects';
import { services } from '../../data/services';
import { processSteps } from '../../data/process';
import { homeFaqIds } from '../../data/faq';
import { useI18n } from '../../i18n/I18nProvider';
import { RichText } from '../../components/RichText/RichText';
import './Home.css';

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const ADVANTAGE_ICONS: LucideIcon[] = [Crosshair, PenTool, MessagesSquare, ShieldCheck];

export default function Home() {
  const { t } = useI18n();
  const reduceMotion = useReducedMotion();
  const tickerItems = [...t.home.ticker, ...t.home.ticker];

  const fadeUp = (delay: number) =>
    reduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 26 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.75, delay, ease: EASE },
        };

  return (
    <div className="page home">
      <Seo title={t.meta.home.title} description={t.meta.home.description} path="/" />

      {/* ============ HERO ============ */}
      <section className="home-hero" aria-labelledby="home-hero-title">
        <div className="home-hero__bg" aria-hidden="true">
          <span className="home-hero__grid" />
          <span className="home-hero__glow home-hero__glow--one" />
          <span className="home-hero__glow home-hero__glow--two" />
        </div>

        <div className="container home-hero__inner">
          <div className="home-hero__copy">
            <motion.p className="home-hero__eyebrow" {...fadeUp(0.05)}>
              <span className="home-hero__pulse" aria-hidden="true" />
              {t.home.hero.eyebrow}
            </motion.p>

            <motion.h1 id="home-hero-title" className="home-hero__title" {...fadeUp(0.14)}>
              <RichText text={t.home.hero.title} />
            </motion.h1>

            <motion.p className="home-hero__desc" {...fadeUp(0.24)}>
              {t.home.hero.description}
            </motion.p>

            <motion.div className="home-hero__actions" {...fadeUp(0.34)}>
              <Button to="/portfolio" variant="primary" size="lg" icon={ArrowUpRight}>
                {t.home.hero.primary}
              </Button>
              <Button to="/contact" variant="outline" size="lg">
                {t.home.hero.secondary}
              </Button>
            </motion.div>

            <motion.p className="home-hero__status" {...fadeUp(0.44)}>
              <span className="dot" aria-hidden="true" />
              {t.home.hero.status}
            </motion.p>
          </div>

          <motion.div
            className="home-hero__visual"
            initial={reduceMotion ? false : { opacity: 0, scale: 0.95 }}
            animate={reduceMotion ? undefined : { opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2, ease: EASE }}
          >
            <HeroVisual />
          </motion.div>
        </div>
      </section>

      {/* ============ TICKER ============ */}
      <div className="home-ticker" aria-hidden="true">
        <div className="home-ticker__track">
          {tickerItems.map((item, index) => (
            <span key={`${item}-${index}`} className="home-ticker__item">
              {item}
              <span className="home-ticker__star">✦</span>
            </span>
          ))}
        </div>
      </div>

      {/* ============ INTRO ============ */}
      <section className="section home-intro" id="home-intro" aria-labelledby="home-intro-title">
        <div className="container home-intro__grid">
          <Reveal>
            <SectionHeading
              id="home-intro-title"
              eyebrow={t.home.intro.eyebrow}
              title={t.home.intro.title}
            />
            <p className="home-intro__lead">{t.home.intro.lead}</p>
            <p className="home-intro__text">{t.home.intro.text}</p>
            <div className="home-intro__link">
              <Button to="/about" variant="ghost" icon={ArrowUpRight}>
                {t.home.intro.link}
              </Button>
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="home-intro__card">
              <span className="home-intro__card-watermark" aria-hidden="true">
                K
              </span>
              <p className="home-intro__card-title">{t.home.intro.cardTitle}</p>
              <dl className="home-intro__rows">
                {t.home.intro.cardRows.map((row) => (
                  <div key={row.label} className="home-intro__row">
                    <dt>{row.label}</dt>
                    <dd>{row.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============ STATS ============ */}
      <section className="section section--tight section--alt home-stats" aria-labelledby="home-stats-title">
        <div className="container">
          <Reveal>
            <SectionHeading
              id="home-stats-title"
              eyebrow={t.home.stats.eyebrow}
              title={t.home.stats.title}
              className="home-stats__head"
            />
          </Reveal>
          <div className="home-stats__grid">
            {t.home.stats.items.map((item, index) => (
              <Reveal key={item.label} delay={index * 0.07}>
                <div className="home-stats__item">
                  <span className="home-stats__value">{item.value}</span>
                  <h3 className="home-stats__label">{item.label}</h3>
                  <p className="home-stats__note">{item.note}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============ ADVANTAGES ============ */}
      <section className="section home-advantages" aria-labelledby="home-advantages-title">
        <div className="container">
          <Reveal>
            <SectionHeading
              id="home-advantages-title"
              eyebrow={t.home.advantages.eyebrow}
              title={t.home.advantages.title}
            />
          </Reveal>
          <div className="home-advantages__grid">
            {t.home.advantages.items.map((item, index) => {
              const Icon = ADVANTAGE_ICONS[index] ?? Crosshair;
              return (
                <Reveal key={item.title} delay={index * 0.07}>
                  <article className="advantage-card">
                    <div className="advantage-card__top">
                      <span className="advantage-card__icon" aria-hidden="true">
                        <Icon size={23} strokeWidth={1.6} />
                      </span>
                      <span className="advantage-card__num" aria-hidden="true">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                    </div>
                    <h3 className="advantage-card__title">{item.title}</h3>
                    <p className="advantage-card__text">{item.text}</p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============ SELECTED WORK ============ */}
      <section className="section section--alt home-work" aria-labelledby="home-work-title">
        <div className="container">
          <Reveal>
            <SectionHeading
              id="home-work-title"
              eyebrow={t.home.work.eyebrow}
              title={t.home.work.title}
              description={t.home.work.description}
              action={
                <Button to="/portfolio" variant="ghost" icon={ArrowUpRight}>
                  {t.home.work.link}
                </Button>
              }
            />
          </Reveal>
          <div className="home-work__grid">
            {projects.map((project, index) => (
              <ProjectCard key={project.slug} project={project} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* ============ SERVICES PREVIEW ============ */}
      <section className="section home-services" aria-labelledby="home-services-title">
        <div className="container">
          <Reveal>
            <SectionHeading
              id="home-services-title"
              eyebrow={t.home.services.eyebrow}
              title={t.home.services.title}
              description={t.home.services.description}
              action={
                <Button to="/services" variant="ghost" icon={ArrowUpRight}>
                  {t.home.services.link}
                </Button>
              }
            />
          </Reveal>
          <div className="home-services__grid">
            {services.map((service, index) => (
              <Reveal key={service.id} delay={(index % 4) * 0.06}>
                <ServiceCard service={service} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============ PRICING ============ */}
      <section className="section home-pricing" aria-labelledby="home-pricing-title">
        <div className="container">
          <Reveal>
            <SectionHeading
              id="home-pricing-title"
              eyebrow={t.home.pricing.eyebrow}
              title={t.home.pricing.title}
              description={t.home.pricing.description}
            />
          </Reveal>
          <div className="home-pricing__grid">
            {t.home.pricing.plans.map((plan, index) => (
              <Reveal key={plan.name} delay={index * 0.08}>
                <article className={cn('price-card', index === 1 && 'price-card--featured')}>
                  {index === 1 && <span className="price-card__badge">{t.home.pricing.popular}</span>}
                  <h3 className="price-card__name">{plan.name}</h3>
                  <p className="price-card__price">{plan.price}</p>
                  <p className="price-card__term">{plan.term}</p>
                  <ul className="price-card__features">
                    {plan.features.map((feature) => (
                      <li key={feature}>
                        <span className="price-card__check" aria-hidden="true">
                          <Check size={14} strokeWidth={2.2} />
                        </span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <div className="price-card__cta">
                    <Button to="/contact" variant={index === 1 ? 'primary' : 'outline'} icon={ArrowUpRight} fullWidth>
                      {t.home.hero.secondary}
                    </Button>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
          <p className="home-pricing__note">{t.home.pricing.note}</p>
        </div>
      </section>

      {/* ============ PROCESS PREVIEW ============ */}
      <section className="section section--alt home-process" aria-labelledby="home-process-title">
        <div className="container">
          <Reveal>
            <SectionHeading
              id="home-process-title"
              eyebrow={t.home.process.eyebrow}
              title={t.home.process.title}
              description={t.home.process.description}
              action={
                <Button to="/process" variant="ghost" icon={ArrowUpRight}>
                  {t.home.process.link}
                </Button>
              }
            />
          </Reveal>
          <ol className="home-process__grid">
            {processSteps.map((step, index) => {
              const copy = t.process.stages[index];
              return (
                <li key={step.id}>
                  <Reveal delay={(index % 3) * 0.07}>
                    <div className="home-process__step">
                      <span className="home-process__num">{step.number}</span>
                      <h3 className="home-process__title">{copy.title}</h3>
                      <p className="home-process__text">{copy.short}</p>
                    </div>
                  </Reveal>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* ============ FAQ PREVIEW ============ */}
      <section className="section home-faq" aria-labelledby="home-faq-title">
        <div className="container home-faq__grid">
          <Reveal>
            <SectionHeading
              id="home-faq-title"
              eyebrow={t.home.faq.eyebrow}
              title={t.home.faq.title}
              action={
                <Button to="/contact#contact-faq" variant="ghost" icon={ArrowUpRight}>
                  {t.home.faq.link}
                </Button>
              }
            />
          </Reveal>
          <Reveal delay={0.1}>
            <FAQ items={homeFaqIds} openFirst />
          </Reveal>
        </div>
      </section>

      {/* ============ CONTACT CTA ============ */}
      <CtaBand
        eyebrow={t.home.contact.eyebrow}
        title={t.home.contact.title}
        text={t.home.contact.description}
        buttonLabel={t.home.contact.primary}
        telegramLabel={t.home.contact.telegram}
      />

      <span className="sr-only">
        <RichText text={t.common.tagline} />
      </span>
    </div>
  );
}
