import { BLOG_CATEGORIES, type ArticleMeta, type ArticleModule, type BlogCategory } from './types';

/**
 * Posts are discovered automatically. To publish a new article, add a module
 * under src/blog/articles that exports `meta` and `Content`; no registry edit
 * is required.
 */
const discovered = import.meta.glob<ArticleModule>('./articles/*.tsx', { eager: true });

const modules = Object.values(discovered);

export const articles: ArticleMeta[] = modules
  .map((module) => module.meta)
  .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime());

const moduleBySlug = new Map(modules.map((module) => [module.meta.slug, module]));

export const featuredArticle: ArticleMeta | undefined =
  articles.find((article) => article.featured) ?? articles[0];

export const blogCategories: BlogCategory[] = BLOG_CATEGORIES.filter((category) =>
  articles.some((article) => article.categories.includes(category)),
);

export function getArticleModule(slug: string): ArticleModule | undefined {
  return moduleBySlug.get(slug);
}

export function getArticle(slug: string): ArticleMeta | undefined {
  return articles.find((article) => article.slug === slug);
}

export function getRelated(article: ArticleMeta, limit = 3): ArticleMeta[] {
  return articles
    .filter((candidate) => candidate.slug !== article.slug)
    .map((candidate) => {
      const sharedCategories = candidate.categories.filter((category) =>
        article.categories.includes(category),
      ).length;
      const sharedTags = candidate.tags.filter((tag) => article.tags.includes(tag)).length;
      return { candidate, score: sharedCategories * 3 + sharedTags };
    })
    .filter(({ score }) => score > 0)
    .sort(
      (a, b) =>
        b.score - a.score ||
        new Date(b.candidate.publishedAt).getTime() - new Date(a.candidate.publishedAt).getTime(),
    )
    .slice(0, limit)
    .map(({ candidate }) => candidate);
}

export function getPrevNext(slug: string): {
  previous?: ArticleMeta;
  next?: ArticleMeta;
} {
  const index = articles.findIndex((article) => article.slug === slug);
  if (index === -1) return {};
  return {
    previous: articles[index + 1],
    next: articles[index - 1],
  };
}

function haystack(article: ArticleMeta): string {
  return [
    article.title,
    article.subtitle,
    article.excerpt,
    article.categories.join(' '),
    article.tags.join(' '),
    article.keywords.join(' '),
    article.author.name,
  ]
    .join(' ')
    .toLowerCase();
}

export function searchArticles(query: string, category: BlogCategory | 'All' = 'All'): ArticleMeta[] {
  const terms = query
    .toLowerCase()
    .split(/\s+/)
    .map((term) => term.trim())
    .filter(Boolean);

  return articles.filter((article) => {
    if (category !== 'All' && !article.categories.includes(category)) return false;
    if (terms.length === 0) return true;
    const text = haystack(article);
    return terms.every((term) => text.includes(term));
  });
}
