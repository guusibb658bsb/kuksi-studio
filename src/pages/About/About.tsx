import { Briefcase, Globe, Layers, MapPin, PenTool, Quote, Send, type LucideIcon } from 'lucide-react';
import { CONTACTS } from '../../config/site';
import { Button } from '../../components/Button/Button';
import { CtaBand } from '../../components/CtaBand/CtaBand';
import { PageHeader } from '../../components/PageHeader/PageHeader';
import { Reveal } from '../../components/Reveal/Reveal';
import { SectionHeading } from '../../components/SectionHeading/SectionHeading';
import { Seo } from '../../components/Seo/Seo';
import { useI18n } from '../../i18n/I18nProvider';
import './About.css';

const FOCUS_ICONS: LucideIcon[] = [Globe, PenTool, Layers, Briefcase];

export default function About() {
  const { t } = useI18n();
  const copy = t.about;

  return (
    <div className="page about">
      <Seo title={t.meta.about.title} description={t.meta.about.description} path="/about" />

      <PageHeader eyebrow={copy.hero.eyebrow} title={copy.hero.title} description={copy.hero.description} />

      {/* ============ STORY + FOUNDER ============ */}
      <section className="section about-story" aria-labelledby="about-story-title">
        <div className="container about-story__grid">
          <Reveal className="about-story__main">
            <SectionHeading id="about-story-title" eyebrow={copy.story.eyebrow} title={copy.story.title} />
            {copy.story.paragraphs.map((paragraph) => (
              <p key={paragraph} className="about-story__text">
                {paragraph}
              </p>
            ))}

            <blockquote className="about-quote">
              <Quote size={26} strokeWidth={1.4} className="about-quote__icon" aria-hidden="true" />
              <p className="about-quote__text">{copy.story.quote}</p>
              <footer className="about-quote__author">{copy.story.quoteAuthor}</footer>
            </blockquote>
          </Reveal>

          <Reveal delay={0.12} className="about-story__aside">
            <aside className="about-founder" aria-label={copy.founder.eyebrow}>
              <span className="about-founder__glow" aria-hidden="true" />
              <span className="about-founder__ring" aria-hidden="true" />
              <span className="about-founder__monogram" aria-hidden="true">
                T
              </span>
              <div className="about-founder__body">
                <p className="eyebrow eyebrow--plain">{copy.founder.eyebrow}</p>
                <h3 className="about-founder__name">{copy.founder.name}</h3>
                <p className="about-founder__role">{copy.founder.role}</p>
                <span className="about-founder__rule" aria-hidden="true" />
                <p className="about-founder__place">
                  <MapPin size={15} aria-hidden="true" />
                  {t.common.location}
                </p>
                <Button href={CONTACTS.telegram.url} variant="outline" size="sm" icon={Send}>
                  {copy.founder.telegram}
                </Button>
              </div>
            </aside>
          </Reveal>
        </div>
      </section>

      {/* ============ FOCUS ============ */}
      <section className="section section--alt about-focus" aria-labelledby="about-focus-title">
        <div className="container">
          <Reveal>
            <SectionHeading
              id="about-focus-title"
              eyebrow={copy.focus.eyebrow}
              title={copy.focus.title}
              description={copy.focus.description}
              align="center"
            />
          </Reveal>
          <div className="about-focus__grid">
            {copy.focus.items.map((item, index) => {
              const Icon = FOCUS_ICONS[index] ?? Globe;
              return (
                <Reveal key={item.title} delay={index * 0.07}>
                  <article className="about-focus__card">
                    <div className="about-focus__top">
                      <span className="about-focus__icon" aria-hidden="true">
                        <Icon size={24} strokeWidth={1.5} />
                      </span>
                      <span className="about-focus__num" aria-hidden="true">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                    </div>
                    <h3 className="about-focus__title">{item.title}</h3>
                    <p className="about-focus__text">{item.text}</p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============ TASKS ============ */}
      <section className="section about-tasks" aria-labelledby="about-tasks-title">
        <div className="container about-tasks__grid">
          <Reveal className="about-tasks__head">
            <SectionHeading id="about-tasks-title" eyebrow={copy.tasks.eyebrow} title={copy.tasks.title} />
          </Reveal>
          <ol className="about-list">
            {copy.tasks.items.map((item, index) => (
              <li key={item.title}>
                <Reveal delay={index * 0.05}>
                  <div className="about-list__item">
                    <span className="about-list__num" aria-hidden="true">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <div>
                      <h3 className="about-list__title">{item.title}</h3>
                      <p className="about-list__text">{item.text}</p>
                    </div>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ============ APPROACH ============ */}
      <section className="section section--alt about-approach" aria-labelledby="about-approach-title">
        <div className="container">
          <Reveal>
            <SectionHeading id="about-approach-title" eyebrow={copy.approach.eyebrow} title={copy.approach.title} />
          </Reveal>
          <div className="about-approach__grid">
            {copy.approach.items.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.06}>
                <article className="about-approach__item">
                  <span className="about-approach__num" aria-hidden="true">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h3 className="about-approach__title">{item.title}</h3>
                  <p className="about-approach__text">{item.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============ DESIGN ============ */}
      <section className="section about-design" aria-labelledby="about-design-title">
        <div className="container about-design__grid">
          <Reveal>
            <SectionHeading id="about-design-title" eyebrow={copy.design.eyebrow} title={copy.design.title} />
            {copy.design.paragraphs.map((paragraph) => (
              <p key={paragraph} className="about-design__text">
                {paragraph}
              </p>
            ))}
            <ul className="about-design__points">
              {copy.design.points.map((point) => (
                <li key={point}>
                  <span className="dot" aria-hidden="true" />
                  {point}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="type-specimen" aria-hidden="true">
              <div className="type-specimen__top">
                <span>KUKSI / TYPE SYSTEM</span>
                <span>2026</span>
              </div>
              <div className="type-specimen__display">
                <span className="type-specimen__aa">Aa</span>
                <div className="type-specimen__meta">
                  <span>Cormorant Garamond</span>
                  <span>Editorial display · italic</span>
                </div>
              </div>
              <div className="type-specimen__lines">
                <span style={{ width: '92%' }} />
                <span style={{ width: '78%' }} />
                <span style={{ width: '86%' }} />
                <span style={{ width: '54%' }} />
              </div>
              <div className="type-specimen__bottom">
                <div className="type-specimen__swatches">
                  <span style={{ background: '#F5F3EE' }} />
                  <span style={{ background: '#D9B46B' }} />
                  <span style={{ background: '#F0D18F' }} />
                  <span style={{ background: '#171B22' }} />
                </div>
                <div className="type-specimen__sans">
                  <span>Manrope</span>
                  <span>Interface &amp; body</span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============ HOW ============ */}
      <section className="section section--alt about-how" aria-labelledby="about-how-title">
        <div className="container">
          <Reveal>
            <SectionHeading
              id="about-how-title"
              eyebrow={copy.how.eyebrow}
              title={copy.how.title}
              description={copy.how.text}
              align="center"
            />
          </Reveal>
          <ol className="about-how__steps">
            {copy.how.steps.map((step, index) => (
              <li key={step.number}>
                <Reveal delay={index * 0.07}>
                  <div className="about-how__step">
                    <span className="about-how__num">{step.number}</span>
                    <h3 className="about-how__title">{step.title}</h3>
                    <p className="about-how__text">{step.text}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
          <Reveal>
            <div className="about-how__action">
              <Button to="/process" variant="ghost">
                {copy.how.link}
              </Button>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand eyebrow={copy.founder.eyebrow} title={copy.founder.title} text={copy.founder.text} />
    </div>
  );
}
