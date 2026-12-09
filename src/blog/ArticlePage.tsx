import React from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Clock3,
  Copy,
  Link2,
  List,
  Share2,
} from 'lucide-react';
import { Link, useLocation } from '@/lib/router';
import type { ArticleMeta, ArticleModule } from './types';
import { getPrevNext, getRelated } from './registry';
import { CitationProvider } from './components/BlogUI';
import { ArticleCard, CategoryPill } from './components/BlogCard';
import { SITE_URL, articleStructuredData, useSeo } from './Seo';

interface TocItem {
  id: string;
  text: string;
  level: number;
}

function useActiveHeading(ids: string[]): string {
  const [active, setActive] = React.useState(ids[0] ?? '');

  React.useEffect(() => {
    setActive(ids[0] ?? '');
    let frame = 0;
    const update = () => {
      frame = 0;
      let current = ids[0] ?? '';
      for (const id of ids) {
        const element = document.getElementById(id);
        if (!element) continue;
        if (element.getBoundingClientRect().top <= 150) current = id;
      }
      setActive(current);
    };
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [ids]);

  return active;
}

/**
 * Reading progress bar. It writes `transform` straight to the DOM inside one
 * animation frame, so a long article is not re-rendered while the reader scrolls.
 */
function ReadingProgress({ target }: { target: React.RefObject<HTMLElement | null> }) {
  const barRef = React.useRef<HTMLSpanElement>(null);

  React.useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const bar = barRef.current;
      const element = target.current;
      if (!bar || !element) return;
      const start = element.offsetTop;
      const total = element.offsetHeight - window.innerHeight * 0.6;
      const current = window.scrollY - start + 120;
      const next = total > 0 ? Math.min(1, Math.max(0, current / total)) : 0;
      bar.style.transform = `scaleX(${next})`;
    };
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [target]);

  return (
    <div className="blog-toc-progress" aria-hidden="true">
      <span ref={barRef} />
    </div>
  );
}

function ArticleToc({ items, active }: { items: TocItem[]; active: string }) {
  if (items.length === 0) return null;

  return (
    <nav className="blog-toc-nav" aria-label="Table of contents">
      <p className="blog-toc-title">
        <List size={14} aria-hidden="true" />
        On this page
      </p>
      <ol>
        {items.map((item) => (
          <li key={item.id} className={item.level > 2 ? 'blog-toc-sub' : undefined}>
            <a href={`#${item.id}`} className={active === item.id ? 'is-active' : undefined}>
              <span aria-hidden="true" />
              {item.text}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

function ArticleHeading({ article }: { article: ArticleMeta }) {
  return (
    <header className="blog-article-header">
      <Link href="/blog" className="blog-back-link">
        <ArrowLeft size={15} aria-hidden="true" />
        All research
      </Link>

      <div className="blog-article-categories">
        {article.categories.map((category) => (
          <CategoryPill key={category} category={category} />
        ))}
      </div>

      <h1>{article.title}</h1>
      <p className="blog-article-subtitle">{article.subtitle}</p>

      <div className="blog-article-byline">
        <img
          src={article.author.avatar}
          alt=""
          width="46"
          height="46"
          className="blog-author-avatar"
          loading="eager"
        />
        <div className="blog-byline-copy">
          <p>
            <strong>{article.author.name}</strong>
            <span>{article.author.role}</span>
          </p>
          <p>
            <time dateTime={article.publishedAt}>{article.displayDate}</time>
            <span aria-hidden="true">·</span>
            <span className="blog-byline-reading">
              <Clock3 size={13} aria-hidden="true" />
              {article.readingTime}
            </span>
            {article.updatedAt && article.updatedAt !== article.publishedAt && (
              <>
                <span aria-hidden="true">·</span>
                <span>Updated {article.updatedAt}</span>
              </>
            )}
          </p>
        </div>
      </div>

      <div className="blog-source-legend" aria-label="Source labeling key">
        <span>Evidence labels used in this article:</span>
        <span className="blog-legend-item blog-legend-verified">primary source</span>
        <span className="blog-legend-item blog-legend-company">company-reported</span>
        <span className="blog-legend-item blog-legend-research">independent research</span>
        <span className="blog-legend-item blog-legend-analysis">analysis</span>
        <span className="blog-legend-item blog-legend-prediction">prediction</span>
      </div>
    </header>
  );
}

function ArticleCover({ article }: { article: ArticleMeta }) {
  return (
    <figure className="blog-article-cover">
      <img
        src={article.cover.src}
        alt={article.cover.alt}
        width={article.cover.width}
        height={article.cover.height}
        loading="eager"
        decoding="async"
      />
      {article.cover.caption && <figcaption>{article.cover.caption}</figcaption>}
    </figure>
  );
}

function ShareRow({ article }: { article: ArticleMeta }) {
  const [copied, setCopied] = React.useState(false);
  const url = `${SITE_URL}/blog/${article.slug}`;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="blog-share">
      <span>
        <Share2 size={14} aria-hidden="true" />
        Share
      </span>
      <button type="button" onClick={copy} aria-label="Copy article link">
        {copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
        {copied ? 'Copied' : 'Copy link'}
      </button>
      <a
        href={`https://x.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(article.title)}`}
        target="_blank"
        rel="noopener noreferrer"
      >
        <Link2 size={14} aria-hidden="true" />
        X
      </a>
      <a
        href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`}
        target="_blank"
        rel="noopener noreferrer"
      >
        <Link2 size={14} aria-hidden="true" />
        LinkedIn
      </a>
    </div>
  );
}

function ArticleFooter({
  article,
  previous,
  next,
  related,
}: {
  article: ArticleMeta;
  previous?: ArticleMeta;
  next?: ArticleMeta;
  related: ArticleMeta[];
}) {
  return (
    <div className="blog-article-after">
      <div className="blog-author-card">
        <img src={article.author.avatar} alt="" width="58" height="58" loading="lazy" />
        <div>
          <p className="blog-kicker">About the author</p>
          <h2>{article.author.name}</h2>
          <p>{article.author.bio}</p>
          <Link href="/#contact" className="blog-text-link">
            Discuss this research
            <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </div>
      </div>

      {(previous || next) && (
        <nav className="blog-pagination" aria-label="Article navigation">
          {previous ? (
            <Link href={`/blog/${previous.slug}`} className="blog-pagination-link">
              <span>
                <ArrowLeft size={14} aria-hidden="true" />
                Previous
              </span>
              <strong>{previous.title}</strong>
            </Link>
          ) : (
            <span />
          )}
          {next ? (
            <Link href={`/blog/${next.slug}`} className="blog-pagination-link blog-pagination-next">
              <span>
                Next
                <ArrowRight size={14} aria-hidden="true" />
              </span>
              <strong>{next.title}</strong>
            </Link>
          ) : (
            <span />
          )}
        </nav>
      )}

      {related.length > 0 && (
        <section className="blog-related" aria-labelledby="related-heading">
          <div className="blog-section-head">
            <div>
              <p className="blog-kicker">Continue reading</p>
              <h2 id="related-heading">Related research</h2>
            </div>
          </div>
          <div className="blog-grid blog-grid-compact">
            {related.map((item) => (
              <ArticleCard key={item.slug} article={item} />
            ))}
          </div>
        </section>
      )}

      <div className="blog-article-return">
        <Link href="/blog" className="blog-button blog-button-primary">
          <ArrowLeft size={16} aria-hidden="true" />
          Back to all research
        </Link>
        <Link href="/" className="blog-button blog-button-ghost">
          Portfolio home
        </Link>
      </div>
    </div>
  );
}

function ArticleBody({ module, article }: { module: ArticleModule; article: ArticleMeta }) {
  const articleRef = React.useRef<HTMLElement>(null);
  const [toc, setToc] = React.useState<TocItem[]>([]);
  const ids = React.useMemo(() => toc.map((item) => item.id), [toc]);
  const active = useActiveHeading(ids);
  const { hash } = useLocation();

  React.useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      const root = articleRef.current;
      if (!root) return;
      const headings = Array.from(root.querySelectorAll<HTMLElement>('[data-toc="true"]'));
      setToc(
        headings.map((heading) => ({
          id: heading.id,
          text: heading.textContent?.replace(/^#/, '').trim() ?? '',
          level: heading.tagName === 'H3' ? 3 : 2,
        })),
      );
    });
    return () => window.cancelAnimationFrame(frame);
  }, [article.slug]);

  React.useEffect(() => {
    if (!hash) return;
    const id = decodeURIComponent(hash.replace('#', ''));
    const scroll = () => {
      const element = document.getElementById(id);
      if (element) element.scrollIntoView({ behavior: 'auto', block: 'start' });
    };
    const frame = window.requestAnimationFrame(scroll);
    const timer = window.setTimeout(scroll, 80);
    return () => {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(timer);
    };
  }, [hash]);

  const Content = module.Content;

  return (
    <>
      <details className="blog-mobile-toc">
        <summary>
          <List size={15} aria-hidden="true" />
          On this page
        </summary>
        <ArticleToc items={toc} active={active} />
      </details>

      <div className="blog-article-layout">
        <article ref={articleRef} className="blog-prose" id="article-body">
          <CitationProvider references={article.references}>
            <Content />
          </CitationProvider>
        </article>

        <aside className="blog-toc" aria-label="Article navigation">
          <div className="blog-toc-sticky">
            <ReadingProgress target={articleRef} />
            <ArticleToc items={toc} active={active} />
            <ShareRow article={article} />
          </div>
        </aside>
      </div>
    </>
  );
}

export function ArticlePage({
  module,
  article,
}: {
  module: ArticleModule;
  article: ArticleMeta;
}) {
  const structuredData = React.useMemo(() => articleStructuredData(article), [article]);
  const related = React.useMemo(() => getRelated(article), [article]);
  const { previous, next } = React.useMemo(() => getPrevNext(article.slug), [article.slug]);

  useSeo({
    title: `${article.seo.title} | Elhussieny Sabry`,
    description: article.seo.description,
    path: `/blog/${article.slug}`,
    image: article.cover.src,
    imageAlt: article.cover.alt,
    kind: 'article',
    publishedTime: article.publishedAt,
    modifiedTime: article.updatedAt ?? article.publishedAt,
    author: article.author.name,
    section: article.categories[0],
    tags: article.tags,
    structuredData,
  });

  return (
    <div className="blog-shell">
      <main id="main-content" className="blog-article-page">
        <ArticleHeading article={article} />
        <ArticleCover article={article} />

        <ArticleBody module={module} article={article} />
        <ArticleFooter article={article} previous={previous} next={next} related={related} />
      </main>
    </div>
  );
}

export function BlogNotFound() {
  useSeo({
    title: 'Article not found | Elhussieny Sabry',
    description: 'The requested research article could not be found.',
    path: '/blog',
  });

  return (
    <div className="blog-shell">
      <main id="main-content" className="blog-not-found">
        <p className="blog-eyebrow">
          <span aria-hidden="true" />
          404 / research note
        </p>
        <h1>That article is not in the notebook.</h1>
        <p>
          The link may be outdated, or the article may not exist yet. The archive lists every
          published research note.
        </p>
        <Link href="/blog" className="blog-button blog-button-primary">
          <ArrowLeft size={16} aria-hidden="true" />
          Back to all research
        </Link>
      </main>
    </div>
  );
}
