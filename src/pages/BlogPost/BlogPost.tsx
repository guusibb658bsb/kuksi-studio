import { useParams } from 'react-router-dom';
import { ArrowLeft, Clock } from 'lucide-react';
import { Button } from '../../components/Button/Button';
import { CtaBand } from '../../components/CtaBand/CtaBand';
import { RichText } from '../../components/RichText/RichText';
import { Seo } from '../../components/Seo/Seo';
import { formatBlogDate, getBlogPost } from '../../data/blog';
import { useI18n } from '../../i18n/I18nProvider';
import '../Blog/Blog.css';

export default function BlogPost() {
  const { slug } = useParams();
  const { t, locale } = useI18n();
  const post = getBlogPost(slug);

  if (!post) {
    return (
      <div className="page blog-post">
        <Seo title={t.meta.notFound.title} description={t.meta.notFound.description} path={`/blog/${slug ?? ''}`} noIndex />
        <section className="section">
          <div className="container blog-post__missing">
            <p className="eyebrow">{t.blog.eyebrow}</p>
            <h1>{t.meta.notFound.title}</h1>
            <p className="blog-article__lead">{t.meta.notFound.description}</p>
            <Button to="/blog" variant="outline" icon={ArrowLeft} iconPosition="start">
              {t.blog.back}
            </Button>
          </div>
        </section>
      </div>
    );
  }

  const title = post.title[locale];

  return (
    <div className="page blog-post">
      <Seo
        title={`${title} — KUKSI STUDIO`}
        description={post.excerpt[locale]}
        path={`/blog/${post.slug}`}
        type="article"
      />

      <article className="blog-article">
        <div className="container blog-article__inner">
          <div className="blog-article__back">
            <Button to="/blog" variant="ghost" icon={ArrowLeft} iconPosition="start">
              {t.blog.back}
            </Button>
          </div>

          <p className="eyebrow">{t.blog.eyebrow}</p>
          <h1 className="blog-article__title">{title}</h1>
          <p className="blog-article__lead">{post.excerpt[locale]}</p>

          <div className="blog-card__meta blog-article__meta">
            <time dateTime={post.date}>
              {t.blog.published}: {formatBlogDate(post.date, locale)}
            </time>
            <span className="blog-card__time">
              <Clock size={14} strokeWidth={1.8} aria-hidden="true" />
              {post.readingMinutes} {t.blog.readingTime}
            </span>
          </div>

          <div className="blog-article__body">
            {post.sections.map((section) => (
              <section key={section.heading[locale]} className="blog-article__section">
                <h2>
                  <RichText text={section.heading[locale]} />
                </h2>
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph[locale]}>{paragraph[locale]}</p>
                ))}
                {section.list && (
                  <ul>
                    {section.list.map((item) => (
                      <li key={item[locale]}>{item[locale]}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          <div className="blog-article__foot">
            <Button to="/blog" variant="outline" icon={ArrowLeft} iconPosition="start">
              {t.blog.back}
            </Button>
          </div>
        </div>
      </article>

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
