import React from 'react';
import { ArrowLeft, ArrowUpRight, Clock3, Search, X } from 'lucide-react';
import { Link } from '@/lib/router';
import { BLOG_CATEGORIES, type ArticleMeta, type BlogCategory } from './types';
import { articles, searchArticles } from './registry';
import { SITE_URL, useSeo } from './Seo';

const YEAR_GROUPS = ['2027', '2026', '2025', '2024', '2023', '2022', '2021', '2020', '2019', '2018', '2017', '2016', '2015'];

function yearGroup(article: ArticleMeta): string {
  return article.publishedAt.slice(0, 4);
}

function splitTitle(title: string): { heading: string; sub?: string } {
  const at = title.indexOf(': ');
  if (at === -1) return { heading: title };
  return { heading: title.slice(0, at), sub: title.slice(at + 2) };
}

function scrollToId(id: string) {
  const target = document.getElementById(id);
  if (target) target.scrollIntoView({ behavior: 'auto', block: 'center' });
}

/** The newest post, set out as the cover note of the notebook. */
function CoverNote({ article }: { article: ArticleMeta }) {
  const { heading, sub } = splitTitle(article.title);

  return (
    <article className="nb-cover">
      <span className="nb-cover-tape" aria-hidden="true" />
      <Link href={`/blog/${article.slug}`} className="nb-cover-link">
        <div className="nb-cover-art">
          <img
            src={article.cover.src}
            alt={article.cover.alt}
            width={article.cover.width}
            height={article.cover.height}
            loading="eager"
            decoding="async"
          />
        </div>

        <div className="nb-cover-copy">
          <p className="nb-cover-kicker">
            <span>Cover article</span>
            <i aria-hidden="true">·</i>
            {article.categories[0]}
            <i aria-hidden="true">·</i>
            <time dateTime={article.publishedAt}>{article.displayDate}</time>
          </p>

          <h2 className="nb-cover-title">{heading}</h2>
          {sub && <p className="nb-cover-sub">{sub}</p>}
          <p className="nb-cover-excerpt">{article.excerpt}</p>

          <div className="nb-cover-tags" aria-hidden="true">
            {article.tags.slice(0, 4).map((tag) => (
              <i key={tag}>{tag}</i>
            ))}
          </div>

          <div className="nb-cover-foot">
            <span className="nb-cover-by">
              {article.author.name}
              <i>·</i>
              <Clock3 size={13} aria-hidden="true" />
              {article.readingTime}
            </span>
            <span className="nb-cover-cta">
              Read the article
              <ArrowUpRight size={16} aria-hidden="true" />
            </span>
          </div>
        </div>
      </Link>
    </article>
  );
}

function Row({ article, index }: { article: ArticleMeta; index: number }) {
  return (
    <li className="nb-row">
      <Link href={`/blog/${article.slug}`} className="nb-row-link">
        <span className="nb-row-num" aria-hidden="true">
          {String(index).padStart(2, '0')}
        </span>
        <span className="nb-row-body">
          <span className="nb-row-kicker">
            {article.categories[0]}
            <i aria-hidden="true">·</i>
            <time dateTime={article.publishedAt}>{article.displayDate}</time>
          </span>
          <span className="nb-row-title">{article.title}</span>
          <span className="nb-row-excerpt">{article.excerpt}</span>
        </span>
        <span className="nb-row-meta">
          {article.readingTime}
          <ArrowUpRight size={15} aria-hidden="true" />
        </span>
      </Link>
    </li>
  );
}

function Archive({
  query,
  category,
  onQuery,
  onCategory,
}: {
  query: string;
  category: BlogCategory | 'All';
  onQuery: (value: string) => void;
  onCategory: (value: BlogCategory | 'All') => void;
}) {
  const results = searchArticles(query, category);
  const filtered = query.trim().length > 0 || category !== 'All';
  const cover = filtered ? undefined : results[0];
  const rest = cover ? results.slice(1) : results;

  const grouped: Record<string, ArticleMeta[]> = {};
  for (const article of rest) {
    const year = yearGroup(article);
    grouped[year] ??= [];
    grouped[year].push(article);
  }

  return (
    <section
      id="archive"
      className="nb-archive"
      aria-labelledby="archive-heading"
      ref={(node) => {
        if (node && window.location.hash === '#archive') {
          window.requestAnimationFrame(() => scrollToId('archive'));
        }
      }}
    >
      <div className="nb-archive-head">
        <div>
          <p className="nb-kicker">The shelf</p>
          <h2 id="archive-heading" className="nb-archive-title">
            All posts
          </h2>
        </div>
        <p className="nb-archive-note">
          {articles.length} post{articles.length === 1 ? '' : 's'}, newest first. Search the titles,
          topics and tags, or pick a subject.
        </p>
      </div>

      <div className="nb-toolbar">
        <label className="nb-search">
          <Search size={16} aria-hidden="true" />
          <span className="sr-only">Search articles</span>
          <input
            type="search"
            value={query}
            onChange={(event) => onQuery(event.target.value)}
            placeholder="Search posts, topics, tags…"
            autoComplete="off"
            aria-describedby="archive-desc"
          />
          {query && (
            <button type="button" onClick={() => onQuery('')} aria-label="Clear search" className="nb-search-clear">
              <X size={14} aria-hidden="true" />
            </button>
          )}
        </label>

        <div className="nb-chips" role="group" aria-label="Filter by category">
          <button
            type="button"
            className={`nb-chip ${category === 'All' ? 'is-on' : ''}`}
            onClick={() => onCategory('All')}
            aria-pressed={category === 'All'}
          >
            All
            <span>{articles.length}</span>
          </button>
          {BLOG_CATEGORIES.map((item) => {
            const count = articles.filter((article) => article.categories.includes(item)).length;
            return (
              <button
                key={item}
                type="button"
                className={`nb-chip ${category === item ? 'is-on' : ''}`}
                onClick={() => onCategory(item)}
                aria-pressed={category === item}
              >
                {item}
                <span>{count}</span>
              </button>
            );
          })}
        </div>
      </div>

      <p id="archive-desc" className="nb-desc">
        {filtered
          ? `${results.length} ${results.length === 1 ? 'post' : 'posts'} found.`
          : 'Grouped by year, newest first.'}
        {filtered && (
          <button
            type="button"
            className="nb-reset"
            onClick={() => {
              onQuery('');
              onCategory('All');
            }}
          >
            Reset filters
          </button>
        )}
      </p>

      {cover && (
        <>
          <CoverNote article={cover} />
          <ol className="nb-list" aria-label="Past posts">
            {YEAR_GROUPS.map((year) => {
              const posts = grouped[year];
              if (!posts) return null;
              return (
                <li key={year} className="nb-year">
                  <button
                    type="button"
                    className="nb-year-head"
                    onClick={() => scrollToId(`archive-${year}`)}
                    aria-expanded="false"
                    aria-controls={`archive-${year}`}
                    id={`archive-head-${year}`}
                  >
                    <span className="nb-year-label">{year}</span>
                    <span className="nb-year-count">
                      {posts.length} post{posts.length === 1 ? '' : 's'}
                    </span>
                    <span className="nb-year-line" aria-hidden="true" />
                  </button>

                  <ol
                    id={`archive-${year}`}
                    className="nb-list"
                    aria-labelledby={`archive-head-${year}`}
                  >
                    {posts.map((article, index) => (
                      <Row key={article.slug} article={article} index={index + 2} />
                    ))}
                  </ol>
                </li>
              );
            })}
          </ol>
        </>
      )}

      {filtered && results.length > 0 && (
        <ol className="nb-list" aria-label="Search results">
          {results.map((article, index) => (
            <Row key={article.slug} article={article} index={index + 1} />
          ))}
        </ol>
      )}

      {results.length === 0 && (
        <div className="nb-empty">
          <p>No post matches those filters yet.</p>
          <button
            type="button"
            className="nb-chip is-on"
            onClick={() => {
              onQuery('');
              onCategory('All');
            }}
          >
            Show all posts
          </button>
        </div>
      )}
    </section>
  );
}

export function BlogHome() {
  const [query, setQuery] = React.useState('');
  const [category, setCategory] = React.useState<BlogCategory | 'All'>('All');

  const structuredData = React.useMemo(
    () => [
      {
        '@type': 'Blog',
        '@id': `${SITE_URL}/blog#blog`,
        url: `${SITE_URL}/blog`,
        name: 'Research Notebook',
        description:
          'Technical research on Data Engineering, AI Infrastructure, Distributed Systems, synthetic data, data curation, and data-centric AI.',
        publisher: { '@id': `${SITE_URL}/#person` },
        blogPost: articles.map((article) => ({
          '@type': 'BlogPosting',
          headline: article.title,
          url: `${SITE_URL}/blog/${article.slug}`,
          datePublished: article.publishedAt,
          author: { '@type': 'Person', name: article.author.name },
        })),
      },
      {
        '@type': 'CollectionPage',
        '@id': `${SITE_URL}/blog#webpage`,
        url: `${SITE_URL}/blog`,
        name: 'Research Notebook',
        isPartOf: { '@id': `${SITE_URL}/blog#blog` },
        inLanguage: 'en-US',
      },
    ],
    [],
  );

  useSeo({
    title: 'Research Notebook | Elhussieny Sabry',
    description:
      'Technical research on Data Engineering, AI Infrastructure, Distributed Systems, synthetic data, data curation, and data-centric AI.',
    path: '/blog',
    structuredData,
    tags: ['Data Engineering', 'AI Infrastructure', 'Distributed Systems', 'Data-Centric AI'],
  });

  const oldest = articles[articles.length - 1];

  return (
    <div className="blog-shell">
      <main id="main-content" className="blog-home nb-home">
        <header className="nb-head">
          <Link href="/" className="nb-back">
            <ArrowLeft size={14} aria-hidden="true" />
            Back to the portfolio
          </Link>

          <div className="nb-head-grid">
            <div>
              <p className="nb-kicker">Research notebook · archive 04</p>
              <h1 className="nb-title">
                Notes from <em>the data desk.</em>
              </h1>
              <p className="nb-lede">
                Long-form notes on pipelines, synthetic data and the systems under them. Every claim
                carries a source label, and the drawings are mine.
              </p>
            </div>

            <p className="nb-head-meta">
              <b>
                {String(articles.length).padStart(2, '0')} post{articles.length === 1 ? '' : 's'}
              </b>
              <br />
              {articles[0]?.readingTime ?? '—'}
              <br />
              since {oldest?.displayDate ?? '—'}
            </p>
          </div>
        </header>

        <Archive query={query} category={category} onQuery={setQuery} onCategory={setCategory} />
      </main>
    </div>
  );
}
