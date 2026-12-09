import type React from 'react';

export const BLOG_CATEGORIES = [
  'Data Engineering',
  'AI & Machine Learning',
  'Data Infrastructure',
  'Distributed Systems',
  'Cloud Computing',
  'Engineering Research',
] as const;

export type BlogCategory = (typeof BLOG_CATEGORIES)[number];

/**
 * Every factual source in a post carries one of these labels so readers can
 * distinguish primary evidence from vendor claims and author analysis.
 */
export type SourceType = 'verified' | 'company' | 'research' | 'analysis' | 'prediction';

export interface Reference {
  /** Stable key used by <Cite id="..." />. */
  id: string;
  title: string;
  publisher: string;
  url: string;
  date?: string;
  type: SourceType;
  note?: string;
}

export interface ArticleMeta {
  slug: string;
  title: string;
  subtitle: string;
  excerpt: string;
  author: {
    name: string;
    role: string;
    avatar: string;
    bio: string;
  };
  /** ISO date used for sorting and structured data. */
  publishedAt: string;
  displayDate: string;
  updatedAt?: string;
  readingTime: string;
  categories: BlogCategory[];
  tags: string[];
  /** Extra terms used by the archive search. */
  keywords: string[];
  featured: boolean;
  cover: {
    src: string;
    alt: string;
    width: number;
    height: number;
    caption?: string;
  };
  seo: {
    title: string;
    description: string;
  };
  references: Reference[];
}

/**
 * A post is a single module exporting `meta` and `Content`. The registry uses
 * Vite's import.meta.glob, so adding a file under ./articles is the only step
 * required to publish it.
 */
export interface ArticleModule {
  meta: ArticleMeta;
  Content: React.ComponentType;
}
