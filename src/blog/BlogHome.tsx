import React from 'react';
import { ArrowRight, BookOpen, Search, SlidersHorizontal, X } from 'lucide-react';
import { Link } from '@/lib/router';
import { BLOG_CATEGORIES, type BlogCategory } from './types';
import { articles, featuredArticle, searchArticles } from './registry';
import { ArticleCard, categoryColor } from './components/BlogCard';
import { SITE_URL, useSeo } from './Seo';

function HomeHero({ featured }: { featured?: (typeof articles)[number] }) {
  const sourceCount = featured?.references.length ?? 0;

  return (
    <header className="blog-home-hero">
      <div className="blog-home-hero-copy">
        <p className="blog-eyebrow">
          <span aria-hidden="true" />
          Engineering notebook
        </p>

        <h1 aria-label="Engineering Insights & Technical Research">
          Engineering Insights
          <span className="blog-hero-amp" aria-hidden="true">
            &amp;
          </span>
          Technical Research
        </h1>

        <p className="blog-home-subtitle">
          Exploring Data Engineering, AI Infrastructure, Distributed Systems, and the technologies
          shaping the future of data.
        </p>

        <div className="blog-home-actions">
          <a href="#archive" className="blog-button blog-button-primary">
            Browse the archive
            <ArrowRight size={16} aria-hidden="true" />
          </a>
          <Link href="/" className="blog-button blog-button-ghost">
            Back to portfolio
          </Link>
        </div>

        <p className="blog-home-note">
          Long-form technical writing with sourced claims, explicit evidence labels, and reproducible
          reasoning. No trend summaries dressed up as research.
        </p>
      </div>

      <aside className="blog-hero-panel" aria-label="Blog at a glance">
        <div className="blog-hero-panel-top">
          <span className="blog-panel-dot" aria-hidden="true" />
          <span>Editorial standard</span>
          <span className="blog-panel-code">v1.0</span>
        </div>

        <div className="blog-hero-panel-body">
          <p className="blog-panel-label">Currently publishing</p>
          <p className="blog-panel-title">
            {featured ? featured.title : 'Research articles for engineers who build data systems.'}
          </p>

          <div className="blog-panel-metrics">
            <div>
              <span>{String(articles.length).padStart(2, '0')}</span>
              <small>research {articles.length === 1 ? 'article' : 'articles'}</small>
            </div>
            <div>
              <span>{String(sourceCount).padStart(2, '0')}</span>
              <small>sources cited</small>
            </div>
            <div>
              <span>100%</span>
              <small>claims labeled</small>
            </div>
          </div>

          <div className="blog-panel-tags" aria-hidden="true">
            <span>primary source</span>
            <span>company-reported</span>
            <span>independent research</span>
            <span>analysis</span>
            <span>prediction</span>
          </div>
        </div>

        <div className="blog-hero-panel-foot">
          <BookOpen size={14} aria-hidden="true" />
          <span>Read time, sources, and limitations are part of every article.</span>
        </div>
      </aside>
    </header>
  );
}

function EditorialContract() {
  const items = [
    {
      index: '01',
      title: 'Evidence before narrative',
      body: 'Every external claim links to a source. The article separates primary documentation, company-reported results, independent research, analysis, and predictions.',
    },
    {
      index: '02',
      title: 'Reproducible over rhetorical',
      body: 'Pipelines, manifests, metrics, and evaluation assumptions are shown where they matter. A claim that cannot be checked is labeled as a hypothesis.',
    },
    {
      index: '03',
      title: 'Depth without hype',
      body: 'No “10x your AI” shortcuts. The writing focuses on mechanisms, trade-offs, failure modes, and the economics that decide whether an idea survives production.',
    },
  ];

  return (
    <section className="blog-contract" aria-labelledby="editorial-standard">
      <div className="blog-section-head">
        <div>
          <p className="blog-kicker">Editorial standard</p>
          <h2 id="editorial-standard">How this notebook is written</h2>
        </div>
        <p>
          The goal is not to publish more. It is to publish work that remains useful after the
          announcement cycle moves on.
        </p>
      </div>

      <div className="blog-contract-grid">
        {items.map((item) => (
          <div key={item.index} className="blog-contract-card">
            <span className="blog-contract-index">{item.index}</span>
            <h3>{item.title}</h3>
            <p>{item.body}</p>
          </div>
        ))}
      </div>
    </section>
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
  const visible = results;

  return (
    <section id="archive" className="blog-archive" aria-labelledby="archive-heading">
      <div className="blog-section-head">
        <div>
          <p className="blog-kicker">Archive</p>
          <h2 id="archive-heading">Research &amp; technical notes</h2>
        </div>
        <p>
          Filter by discipline or search titles, tags, and topics. New articles are discovered
          automatically from the content directory.
        </p>
      </div>

      <div className="blog-toolbar">
        <label className="blog-search">
          <Search size={17} aria-hidden="true" />
          <span className="sr-only">Search articles</span>
          <input
            type="search"
            value={query}
            onChange={(event) => onQuery(event.target.value)}
            placeholder="Search articles, topics, tags…"
            autoComplete="off"
          />
          {query && (
            <button type="button" onClick={() => onQuery('')} aria-label="Clear search">
              <X size={15} aria-hidden="true" />
            </button>
          )}
        </label>

        <div className="blog-filter-label" aria-hidden="true">
          <SlidersHorizontal size={15} />
          Filter
        </div>
      </div>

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

      <div className="blog-results-head">
        <p aria-live="polite">
          {filtered
            ? `${results.length} ${results.length === 1 ? 'article' : 'articles'} found`
            : `${visible.length} ${visible.length === 1 ? 'article' : 'articles'}`}
        </p>
        {filtered && (
          <button
            type="button"
            onClick={() => {
              onQuery('');
              onCategory('All');
            }}
          >
            Reset filters
          </button>
        )}
      </div>

      {visible.length > 0 ? (
        <div className="blog-grid">
          {visible.map((article) => (
            <ArticleCard key={article.slug} article={article} />
          ))}
        </div>
      ) : (
        <div className="blog-empty">
          <p className="blog-empty-code">404 / no match</p>
          <h3>No article matches those filters yet.</h3>
          <p>
            Try a broader term, or reset the filters to see the full archive. Empty categories are
            intentionally not filled with placeholder posts.
          </p>
          <button
            type="button"
            className="blog-button blog-button-primary"
            onClick={() => {
              onQuery('');
              onCategory('All');
            }}
          >
            Show all articles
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
        name: 'Engineering Insights & Technical Research',
        description:
          'Exploring Data Engineering, AI Infrastructure, Distributed Systems, and the technologies shaping the future of data.',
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
        name: 'Engineering Insights & Technical Research',
        isPartOf: { '@id': `${SITE_URL}/blog#blog` },
        inLanguage: 'en-US',
      },
    ],
    [],
  );

  useSeo({
    title: 'Engineering Insights & Technical Research | Elhussieny Sabry',
    description:
      'Technical research on Data Engineering, AI Infrastructure, Distributed Systems, synthetic data, data curation, and data-centric AI.',
    path: '/blog',
    structuredData,
    tags: ['Data Engineering', 'AI Infrastructure', 'Distributed Systems', 'Data-Centric AI'],
  });

  return (
    <div className="blog-shell">
      <main id="main-content" className="blog-home">
        <HomeHero featured={featuredArticle} />

        {featuredArticle && (
          <section className="blog-featured-section" aria-labelledby="featured-heading">
            <div className="blog-featured-label">
              <span>Featured research</span>
              <span className="blog-featured-line" aria-hidden="true" />
              <span>{featuredArticle.readingTime}</span>
            </div>
            <ArticleCard article={featuredArticle} featured />
          </section>
        )}

        <Archive
          query={query}
          category={category}
          onQuery={setQuery}
          onCategory={setCategory}
        />

        <EditorialContract />

        <section className="blog-home-cta" aria-labelledby="notebook-cta">
          <div>
            <p className="blog-kicker">Elsewhere</p>
            <h2 id="notebook-cta">The systems behind the writing</h2>
            <p>
              For project deep-dives, case studies, and the engineering roadmap, continue to the
              portfolio. The blog is where the research gets unpacked.
            </p>
          </div>
          <div className="blog-home-cta-actions">
            <Link href="/" className="blog-button blog-button-primary">
              Explore the portfolio
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <Link href="/#contact" className="blog-button blog-button-ghost">
              Get in touch
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}
