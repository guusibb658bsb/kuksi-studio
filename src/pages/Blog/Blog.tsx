import { Link } from 'react-router-dom';
import { ArrowUpRight, Clock } from 'lucide-react';
import { Button } from '../../components/Button/Button';
import { CtaBand } from '../../components/CtaBand/CtaBand';
import { PageHeader } from '../../components/PageHeader/PageHeader';
import { Reveal } from '../../components/Reveal/Reveal';
import { Seo } from '../../components/Seo/Seo';
import { blogPosts, formatBlogDate } from '../../data/blog';
import { useI18n } from '../../i18n/I18nProvider';
import './Blog.css';

export default function Blog() {
  const { t, locale } = useI18n();

  return (
    <div className="page blog">
      <Seo title={t.meta.blog.title} description={t.meta.blog.description} path="/blog" />

      <PageHeader eyebrow={t.blog.eyebrow} title={t.blog.title} description={t.blog.description} />

      <section className="section blog-list" aria-label={t.blog.eyebrow}>
        <div className="container blog-list__grid">
          {blogPosts.map((post, index) => (
            <Reveal key={post.slug} delay={index * 0.08}>
              <article className="blog-card">
                <div className="blog-card__meta">
                  <time dateTime={post.date}>{formatBlogDate(post.date, locale)}</time>
                  <span className="blog-card__time">
                    <Clock size={14} strokeWidth={1.8} aria-hidden="true" />
                    {post.readingMinutes} {t.blog.readingTime}
                  </span>
                </div>
                <h2 className="blog-card__title">
                  <Link to={`/blog/${post.slug}`}>{post.title[locale]}</Link>
                </h2>
                <p className="blog-card__excerpt">{post.excerpt[locale]}</p>
                <div className="blog-card__foot">
                  <Button to={`/blog/${post.slug}`} variant="ghost" icon={ArrowUpRight}>
                    {t.blog.readMore}
                  </Button>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <CtaBand
        eyebrow={t.blog.cta.eyebrow}
        title={t.blog.cta.title}
        text={t.blog.cta.text}
        buttonLabel={t.blog.cta.button}
        telegramLabel={t.home.contact.telegram}
      />
    </div>
  );
}
