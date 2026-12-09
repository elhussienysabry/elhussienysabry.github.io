import React from 'react';
import { ArrowUpRight, Clock3 } from 'lucide-react';
import { Link } from '@/lib/router';
import type { ArticleMeta } from '../types';

export const CATEGORY_COLORS: Record<string, string> = {
  'Data Engineering': '#2f55ff',
  'AI & Machine Learning': '#7357ff',
  'Data Infrastructure': '#0a7d5c',
  'Distributed Systems': '#00a6c4',
  'Cloud Computing': '#ff7a2f',
  'Engineering Research': '#e8478c',
};

export function categoryColor(category: string): string {
  return CATEGORY_COLORS[category] ?? '#2f55ff';
}

export function CategoryPill({ category }: { category: string }) {
  return (
    <span className="blog-category-pill" style={{ '--pill': categoryColor(category) } as React.CSSProperties}>
      <span aria-hidden="true" />
      {category}
    </span>
  );
}

export function ArticleCard({
  article,
  featured = false,
}: {
  article: ArticleMeta;
  featured?: boolean;
}) {
  return (
    <article className={`blog-card ${featured ? 'blog-card-featured' : ''}`}>
      <Link href={`/blog/${article.slug}`} className="blog-card-link">
        <div className="blog-card-media">
          <img
            src={article.cover.src}
            alt={article.cover.alt}
            width={article.cover.width}
            height={article.cover.height}
            loading={featured ? 'eager' : 'lazy'}
            decoding="async"
          />
          <span className="blog-card-media-tag">Research article</span>
        </div>
        <div className="blog-card-body">
          <div className="blog-card-kicker">
            <span>{article.categories[0]}</span>
            <span className="blog-card-dot" aria-hidden="true" />
            <time dateTime={article.publishedAt}>{article.displayDate}</time>
          </div>
          <h2>{article.title}</h2>
          <p>{article.excerpt}</p>
          <div className="blog-card-footer">
            <span className="blog-card-reading">
              <Clock3 size={13} aria-hidden="true" />
              {article.readingTime}
            </span>
            <span className="blog-card-cta">
              Read article
              <ArrowUpRight size={15} aria-hidden="true" />
            </span>
          </div>
        </div>
      </Link>
    </article>
  );
}
