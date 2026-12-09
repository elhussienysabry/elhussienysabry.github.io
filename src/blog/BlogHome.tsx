import React from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import { Link } from '@/lib/router';
import { BLOG_CATEGORIES, type BlogCategory } from './types';
import { articles, searchArticles } from './registry';
import { ArticleCard, categoryColor } from './components/BlogCard';
import { SITE_URL, useSeo } from './Seo';

const YEAR_GROUPS = ['2027', '2026', '2025', '2024', '2023', '2022', '2021', '2020', '2019', '2018', '2017', '2016', '2015'];

function yearGroup(article: (typeof articles)[number]): string {
  return article.publishedAt.slice(0, 4);
}

function scrollToId(id: string) {
  const target = document.getElementById(id);
  if (target) target.scrollIntoView({ behavior: 'auto', block: 'center' });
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

  const grouped: Record<string, (typeof articles)[number][]> = {};
  for (const article of results) {
    const year = yearGroup(article);
    grouped[year] ??= [];
    grouped[year].push(article);
  }

  const visibleYears = Object.keys(grouped);
  const count = results.length;

  return (
    <section
      id="archive"
      className="blog-archive"
      aria-labelledby="archive-heading"
      ref={(node) => {
        if (node && window.location.hash === '#archive') {
          window.requestAnimationFrame(() => scrollToId('archive'));
        }
      }}
    >
      <div className="blog-section-head">
        <div>
          <p className="blog-eyebrow">
            <span aria-hidden="true" />
            Research notebook
          </p>
          <h2 id="archive-heading">All posts</h2>
        </div>
        <p>
          {articles.length} post{articles.length === 1 ? '' : 's'} since {articles[articles.length - 1].displayDate}.
        </p>
      </div>

      <div className="blog-toolbar">
        <label className="blog-search">
          <Search size={16} aria-hidden="true" />
          <span className="sr-only">Search articles</span>
          <input
            type="search"
            value={query}
            onChange={(event) => onQuery(event.target.value)}
            onFocus={(event) => {
              const tb = document.activeElement?.tagName === 'INPUT';
              if (tb) return;
              event.currentTarget.focus();
            }}
            placeholder="Search posts, topics, tags…"
            autoComplete="off"
            aria-describedby={query ? undefined : 'archive-desc'}
          />
          {query && (
            <button
              type="button"
              onClick={() => onQuery('')}
              aria-label="Clear search"
              className="blog-search-clear"
            >
              <X size={14} aria-hidden="true" />
            </button>
          )}
        </label>

        <div className="blog-filters" role="group" aria-label="Filter by category">
          <button
            type="button"
            className={`blog-filter ${category === 'All' ? 'is-active' : ''}`}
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
                className={`blog-filter ${category === item ? 'is-active' : ''}`}
                onClick={() => onCategory(item)}
                aria-pressed={category === item}
                style={{ '--filter-color': categoryColor(item) } as React.CSSProperties}
              >
                <span className="blog-filter-dot" aria-hidden="true" />
                {item}
                <span>{count}</span>
              </button>
            );
          })}
        </div>
      </div>

      <p id="archive-desc" className="blog-archive-desc">
        Grouped by year, newest first. Use the search box or category buttons to narrow the list.
      </p>

      <div className="blog-results-head">
        <p aria-live="polite">
          {filtered
            ? `${count} ${count === 1 ? 'post' : 'posts'} found`
            : `${count} ${count === 1 ? 'post' : 'posts'}`}
        </p>
        {filtered && (
          <button
            type="button"
            onClick={() => {
              onQuery('');
              onCategory('All');
            }}
            className="blog-reset"
          >
            Reset filters
          </button>
        )}
      </div>

      {count > 0 ? (
        <ol className="blog-archive-list" aria-label="Archived posts">
          {YEAR_GROUPS.map((year) => {
            const posts = grouped[year];
            if (!posts) return null;
            return (
              <li key={year} className="blog-year">
                <button
                  type="button"
                  className="blog-year-head"
                  onClick={() => scrollToId(`archive-${year}`)}
                  aria-expanded="false"
                  aria-controls={`archive-${year}`}
                  id={`archive-head-${year}`}
                >
                  <span className="blog-year-label">{year}</span>
                  <span className="blog-year-count">{posts.length}</span>
                  <span className="blog-year-line" aria-hidden="true" />
                </button>

                <ol
                  id={`archive-${year}`}
                  className="blog-year-list"
                  aria-labelledby={`archive-head-${year}`}
                  data-updated={posts[0].publishedAt}
                >
                  {posts.map((article, index) => (
                    <li key={article.slug} className="blog-post">
                      <span className="blog-post-num" aria-hidden="true">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <ArticleCard article={article} />
                    </li>
                  ))}
                </ol>
              </li>
            );
          })}
        </ol>
      ) : (
        <div className="blog-empty">
          <p>No post matches those filters yet.</p>
          <button
            type="button"
            className="blog-button blog-button-primary"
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

  return (
    <div className="blog-shell">
      <main id="main-content" className="blog-home">
        <Archive
          query={query}
          category={category}
          onQuery={setQuery}
          onCategory={setCategory}
        />

        <footer className="blog-home-foot">
          <p className="blog-kicker">Elsewhere</p>
          <Link href="/" className="blog-home-foot-link">
            Back to portfolio
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </footer>
      </main>
    </div>
  );
}
